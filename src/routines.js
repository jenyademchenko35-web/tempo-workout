// Compare by exercise and set position. A missing set on a more recent day
// must not substitute set 1 for set 4 or accidentally compare with the future.
function previousSet(key,id,index,source=state){
  let date='';
  for(const d of Object.keys(source.days)){
    if(d<key&&d>date&&source.days[d][id]?.[index]!==undefined)date=d;
  }
  if(!date)return null;
  const entry=source.days[date][id][index];
  return {date,qty:setQty(entry),kg:setWeight(entry)};
}
function recordedRoutine(key,source=state){
  const day=stats(key,source);
  check(day.sets>0);
  const items=day.items.filter(it=>it.n).map(it=>{
    const targets=it.row.map((qty,i)=>it.loads[i]==null?{qty}:{qty,kg:it.loads[i]});
    return {id:it.id,...targets[0],targets};
  });
  return {off:false,rest:day.plan.rest,rounds:Math.max(...items.map(it=>it.targets.length)),items};
}

// The share format carries a single routine. Local IDs, account information,
// workout dates, completed sets, saved equipment and other plans never enter it.
// [version, rounds, rest, [[exercise, individual, [quantity, optional kg], ...], ...]]
function packRoutine(plan,custom){
  const clean=validatePlan(plan,{custom});
  check(!clean.off);
  return [1,clean.rounds,clean.rest,clean.items.map(item=>{
    const meta=custom[item.id];
    const identity=meta?[meta.name,meta.art,meta.unit]:item.id;
    const values=(item.targets||[item]).map(v=>v.kg==null?[v.qty]:[v.qty,v.kg]);
    return [identity,item.targets?1:0,...values];
  })];
}
function routineName(name){
  return name.trim().replace(/\s+/g,' ').toLowerCase();
}
function unpackRoutine(packet,local={},newId){
  check(Array.isArray(packet)&&packet.length===4&&packet[0]===1);
  const [,rounds,rest,rows]=packet;
  check(whole(rounds,MAX_ROUNDS)&&whole(rest,600,0)&&Array.isArray(rows)&&whole(rows.length,MAX_ITEMS));
  const custom=copy(local),used=new Set();
  const names=new Map(Object.entries(newId?{...defaults,...local}:local).map(([id,it])=>[routineName(it.name),id]));
  const items=rows.map((row,i)=>{
    check(Array.isArray(row)&&whole(row.length,MAX_ROUNDS+2,3));
    const [identity,each,...sets]=row;
    check(each===1||(each===0&&sets.length===1));
    let id=identity,unit,meta=null;
    if(typeof identity==='string'){
      check(Object.hasOwn(defaults,id));
      unit=defaults[id].unit;
    }else{
      check(Array.isArray(identity)&&identity.length===3);
      let [name,art,type]=identity;
      check(tidyText(name,36)&&validArt(art)&&['rep','s'].includes(type));
      name=name.trim();
      unit=type;
      const key=routineName(name);
      check(!used.has(key));
      used.add(key);
      const match=names.get(key);
      if(match&&custom[match]?.unit===unit)id=match;
      else{
        // A shared name must not rename an unrelated local exercise.
        let n=2;
        const original=name;
        while(names.has(routineName(name))){
          const suffix=' ('+(n++)+')';
          name=original.slice(0,36-suffix.length).trimEnd()+suffix;
        }
        id=newId?newId():'uplanxx'+i;
        check(validCustomId(id)&&!Object.hasOwn(custom,id));
        meta={name,art,unit};
        names.set(routineName(name),id);
      }
    }
    const targets=sets.map(s=>{
      check(Array.isArray(s)&&(s.length===1||s.length===2));
      return readPlanItem({qty:s[0],kg:s[1]},unit);
    });
    if(meta)custom[id]={...meta,...targets[0]};
    return {id,...targets[0],...(each?{targets}:{})};
  });
  return {plan:validatePlan({rounds,rest,off:false,items},{custom}),custom};
}
function encodeRoutine(packet){
  const chars=new TextEncoder().encode(JSON.stringify(packet));
  return btoa(String.fromCharCode(...chars)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeRoutine(code){
  check(typeof code==='string'&&code.length<=16384&&/^[\w-]+$/.test(code));
  const bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),ch=>ch.charCodeAt(0));
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}

// A line describes one exercise. Only accept explicit numbers. Space after
// a comma separates sets, while 82,5 remains a valid decimal weight.
function parseRoutineText(raw,order,rest,local={}){
  check(typeof raw==='string'&&raw.length<=12000&&['kg','rep','count'].includes(order));
  const rows=[],used=new Set();
  const nativeNames=new Map();
  for(const id of Object.keys(defaults)){
    for(const dict of Object.values(translations))nativeNames.set(routineName(dict[id]).replace(/ё/g,'е'),id);
  }
  const lines=raw.split(/\r?\n/);
  let max=0;
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(!line)continue;
    try{
      check(rows.length<MAX_ITEMS);
      const parts=line.match(/^(.+?)\s*[:：]\s*(.+)$/);
      check(parts);
      const name=parts[1].trim().replace(/\s+/g,' '),key=routineName(name);
      check(tidyText(name,36));
      const known=Object.values(local).find(it=>routineName(it.name)===key);
      const id=known?null:nativeNames.get(key.replace(/ё/g,'е'));
      check(!used.has(id||key));
      used.add(id||key);
      const original=known||defaults[id];
      const timed=original?.unit==='s'||/(?:\d|\s)(?:с|s|sec|сек)\s*$/iu.test(parts[2]);
      const unit=timed?'s':'rep';
      check(!original||original.unit===unit);
      const identity=id||[known?.name||name,known?.art||(timed?'stopwatch':'dumbbell'),unit];
      const targets=[];
      const entries=parts[2].split(/[,;|]\s+|[;|]|,(?=\d)/g);
      // Preserve comma decimals for weighted sets even without a kg suffix.
      const values=/[xх×*]/iu.test(parts[2])?parts[2].split(/,\s+|[;|]/):entries;
      for(let value of values){
        value=value.trim().toLowerCase().replace(/\s+/g,'');
        if(timed)value=value.replace(/(?:с|s|sec|сек)$/u,'');
        const pair=value.split(/[xх×*]/u);
        check(pair.length<=2);
        let qty,mass,count=1;
        if(pair.length===1)qty=pair[0];
        else if(order==='count'){
          check(/^\d+$/.test(pair[0]));
          count=Number(pair[0]);qty=pair[1];
        }else{
          check(!timed);
          const kgFirst=/(?:kg|кг)$/.test(pair[0])||(!/(?:kg|кг)$/.test(pair[1])&&order==='kg');
          qty=pair[kgFirst?1:0];
          mass=readKg(pair[kgFirst?0:1].replace(/(?:kg|кг)$/,''));
          check(validKg(mass));
        }
        check(/^\d+$/.test(qty)&&whole(Number(qty),qtyMax(unit))&&whole(count,MAX_ROUNDS-targets.length));
        for(let j=0;j<count;j++)targets.push(mass==null?[Number(qty)]:[Number(qty),mass]);
      }
      max=Math.max(max,targets.length);
      rows.push([identity,1,...targets]);
    }catch{throw Object.assign(Error('Invalid exercise'),{line:i+1});}
  }
  check(rows.length);
  return [1,max,rest,rows];
}

function readEquipment(value){
  check(object(value)&&validKg(value.bar)&&Array.isArray(value.pairs)&&whole(value.pairs.length,12));
  const weights=new Set();
  const pairs=value.pairs.map(row=>{
    check(Array.isArray(row)&&row.length===2);
    const [kg,count]=row;
    check(validKg(kg)&&kg>0&&!weights.has(kg)&&whole(count,12,0));
    weights.add(kg);
    return [kg,count];
  });
  return {bar:value.bar,pairs};
}
// Bounded change-making on one side of the bar. Work in hundredths of kg,
// shrink by the common divisor, and choose the fewest plates at the heaviest
// reachable weight at or below the requested total.
function plateLoad(total,equipment){
  const {bar,pairs}=readEquipment(equipment);
  check(validKg(total)&&total>=bar);
  const cents=kg=>Math.round(kg*100);
  const limit=Math.floor((cents(total)-cents(bar))/2);
  const parts=pairs.filter(([kg,n])=>n&&cents(kg)<=limit).sort((a,b)=>b[0]-a[0]);
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const unit=parts.reduce((u,[kg])=>gcd(u,cents(kg)),0)||1;
  const max=Math.min(Math.floor(limit/unit),sum(parts.map(([kg,n])=>cents(kg)/unit*n)));
  const dp=new Uint8Array(max+1).fill(255);
  dp[0]=0;
  let bound=0;
  const picks=parts.map(([kg,n])=>{
    const cost=cents(kg)/unit,used=new Uint8Array(max+1);
    for(let i=0;i<n;i++){
      bound=Math.min(max,bound+cost);
      for(let v=bound;v>=cost;v--){
        if(dp[v-cost]+1<dp[v]){
          dp[v]=dp[v-cost]+1;
          used[v]=used[v-cost]+1;
        }
      }
    }
    return used;
  });
  let remaining=max;
  while(dp[remaining]===255)remaining--;
  const side=remaining*unit,load=[];
  for(let i=parts.length-1;i>=0;i--){
    const n=picks[i][remaining],kg=parts[i][0];
    if(n){load.unshift([kg,n]);remaining-=n*cents(kg)/unit;}
  }
  const weight=(cents(bar)+2*side)/100;
  return {weight,each:side/100,exact:weight===total,load};
}
