const $ = id=> document.getElementById(id);
const $$ = (selector,root=document)=>[...root.querySelectorAll(selector)];
const make = (name,cls,value) => {
  const el=document.createElement(name);
  if (cls) el.className=cls;
  if (value!==undefined) el.textContent=value;
  return el;
};
const copy = value=>JSON.parse(JSON.stringify(value));
const clamp = (x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const two = n=>String(n).padStart(2,'0');
const dayKey = date=>[date.getFullYear(),two(date.getMonth()+1),two(date.getDate())].join('-');
const newDay = ()=>dayKey(new Date());
const asDate = key=>{
  const [y,m,d]=key.split('-').map(Number);
  return new Date(y,m-1,d,12);
};
const shift = (key,n)=>{
  const d=asDate(key); d.setDate(d.getDate()+n);return dayKey(d);
};
const weekIndex = key=>(asDate(key).getDay()+6)%7;
const mondayOf = key=>shift(key,-weekIndex(key));
const firstOf = key=>key.slice(0,7)+'-01';
const addMonth = (key,step)=>{
  const date=asDate(firstOf(key)); date.setMonth(date.getMonth()+step); return dayKey(date);
};
const lastOf = key=>shift(addMonth(key,1),-1);
const cap = str=>str[0].toUpperCase()+str.slice(1);
const dateOnly=(key,short=false,includeYear=false)=>{
  const fmt=calendarFormats[(short?2:0)+(includeYear?1:0)];
  return fmt.format(asDate(key)).replace(/\s+[гр]\.$/u,'').replace(/\.$/,'');
};
const displayDay=(key,withYear=true)=>daysFull[weekIndex(key)]+', '+dateOnly(key,false,withYear);
const displayMonth=key=>months[Number(key.slice(5,7))-1]+' '+key.slice(0,4);
const number=n=>countFormatter.format(n);
const setsLabel=n=>number(n)+' '+noun('setsN',n);
const roundWord=n=>noun('roundsN',n);
const roundsLabel=n=>number(n)+' '+roundWord(n);
const daysLabel=n=>number(n)+' '+noun('daysN',n);
const movesLabel=n=>number(n)+' '+noun('movesN',n);
const timeText=s=>two(Math.floor(s/60))+':'+two(s%60);
const durationText=s=>[
  [Math.floor(s/3600),t('hour')],[Math.floor(s%3600/60),t('min')],[s%60,t('sec')]
].filter(pair=>pair[0]).map(([v,u])=>v+' '+u).join(' ')||'0 '+t('sec');
const qtyLabel=(n,unit,verbose=false)=>unit==='s'?durationText(n):number(n)+(verbose?' '+noun('repsN',n):'');
// Weight is optional. Leave it absent when the user has not recorded a load.
const validKg=kg=>Number.isFinite(kg)&&kg>=0&&kg<=9999.99&&Math.round(kg*100)/100===kg;
function readKg(value){
  const raw=value.trim();
  if(!raw)return undefined;
  if(!/^(?:\d+(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(raw))return NaN;
  const kg=Number(raw.replace(',','.'));
  return validKg(kg)?kg:NaN;
}
const kgLabel=kg=>number(kg)+' '+t('kg');
const kgInput=kg=>kg==null?'':kg.toLocaleString(tag,{useGrouping:false,maximumFractionDigits:2});
const setLabel=(qty,unit,kg,verbose=true)=>kg==null?qtyLabel(qty,unit,verbose):number(qty)+' × '+kgLabel(kg);
const makeSet=(qty,kg)=>kg==null?qty:{qty,kg};
const setQty=value=>typeof value==='number'?value:value.qty;
const setWeight=value=>typeof value==='number'?undefined:value.kg;
const plannedSets=(item,plan)=>item.targets?.length??plan.rounds;
const scheduledRounds=plan=>Math.max(0,...plan.items.map(item=>plannedSets(item,plan)));
const plannedTotal=plan=>plan.items.reduce((total,it)=>total+plannedSets(it,plan),0);
const targetAt=(item,index)=>item.targets?.[Math.min(index,item.targets.length-1)]??item;
function goalsLabel(item,unit){
  if(!item.targets)return setLabel(item.qty,unit,item.kg);
  const weights=item.targets.map(s=>s.kg).filter(w=>w!=null);
  if(!weights.length)return setsLabel(item.targets.length);
  const min=Math.min(...weights),max=Math.max(...weights);
  return setsLabel(item.targets.length)+' · '+(min===max?'':number(min)+'–')+kgLabel(max);
}
const sum = row=>row.reduce((a,b)=>a+b,0);
const firstDay='1900-01-01';
const MAX_ITEMS=12, MAX_ROUNDS=20;
const defaults={
  push:{get name(){return t('push')},art:'push',unit:'rep',qty:20},
  abs:{get name(){return t('abs')},art:'abs',unit:'rep',qty:10},
  squat:{get name(){return t('squat')},art:'squat',unit:'rep',qty:15},
  plank:{get name(){return t('plank')},art:'plank',unit:'s',qty:30},
  lunge:{get name(){return t('lunge')},art:'lunge',unit:'rep',qty:12},
  pull:{get name(){return t('pull')},art:'pull',unit:'rep',qty:5},
  jack:{get name(){return t('jack')},art:'jack',unit:'s',qty:30},
  bridge:{get name(){return t('bridge')},art:'bridge',unit:'rep',qty:15},
  bench:{get name(){return t('bench')},art:'bench',unit:'rep',qty:10,strength:true},
  overhead:{get name(){return t('overhead')},art:'overhead',unit:'rep',qty:10,strength:true},
  deadlift:{get name(){return t('deadlift')},art:'deadlift',unit:'rep',qty:10,strength:true},
  curl:{get name(){return t('curl')},art:'curl',unit:'rep',qty:10,strength:true}
};
const arts=[...Object.keys(defaults),'dumbbell','stopwatch'];
const looks=[
  {id:'base',get title(){return t('look_base')},level:1,color:'#c1fa58',trim:'#fdfefa'},
  {id:'sky',get title(){return t('look_sky')},level:1,color:'#72deff',trim:'#fcffff'},
  {id:'speed',get title(){return t('look_speed')},level:2,color:'#ffae59',trim:'#fffaf3'},
  {id:'phones',get title(){return t('look_phones')},level:3,color:'#c5a6ff',trim:'#ffffff'},
  {id:'cap',get title(){return t('look_cap')},level:5,color:'#96efcc',trim:'#fffefa'},
  {id:'crown',get title(){return t('look_crown')},level:8,color:'#ffde54',trim:'#fff9da'},
  {id:'cosmos',get title(){return t('look_cosmos')},level:12,color:'#ffa3da',trim:'#fffefa'},
  {id:'neon',get title(){return t('look_neon')},challenge:true,color:'#57f7cd',trim:'#fffefa'},
  {id:'newyear',get title(){return t('look_newyear')},challenge:true,color:'#78ffda',trim:'#f9ffff'}
];
const stock=(n=5,p=20,a=10,rest=60)=>({rounds:n,rest,off:false,items:[{id:'push',qty:p},{id:'abs',qty:a}]});
const standard=stock();
const makeState=()=>({format:'temp-2',rules:{},days:{},custom:{},hero:{name:'Темп',look:'auto',named:false},rest:60,sound:true});
let state=makeState();
let today=newDay(), selected=today, currentView='day', activeMonth=firstOf(today);
let undoStack=[];
const namesOf=(id,source=state)=>Object.hasOwn(defaults,id)?defaults[id]:source.custom[id];
const qtyMax=unit=>unit==='s'?3600:999;
const scheduleCache=new WeakMap();
function timeline(source){
  if (!scheduleCache.has(source.rules)){
    const index=Array.from({length:7},()=>[]);
    for (const date of Object.keys(source.rules).sort()){
      for(const [d,plan] of Object.entries(source.rules[date])) index[Number(d)].push({date,plan});
    }
    scheduleCache.set(source.rules,index);
  }
  return scheduleCache.get(source.rules);
}
function planOn(key,source=state,weekday=weekIndex(key)){
  const changes=timeline(source)[weekday];
  let low=0, high=changes.length;
  while(low<high){
    const mid=(low+high)>>>1;
    if(changes[mid].date<=key) low=mid+1; else high=mid;
  }
  return low ? changes[low-1].plan : standard;
}
function stats(key,source=state){
  const plan=planOn(key,source),record=source.days[key]||{};
  const items=plan.off?[]:plan.items.map(goal=>{
    const {id,targets}=goal,goalN=plannedSets(goal,plan);
    const meta=namesOf(id,source),entries=record[id]||[],row=entries.map(setQty);
    const n=row.length,amount=sum(row);
    const {qty,kg}=targetAt(goal,n);
    const loads=entries.map(setWeight),hasLoads=loads.some(v=>v!=null);
    // Sum integer hundredths of kg so 3 × 1.15 kg is exactly 3.45 kg.
    const volume=loads.reduce((total,v,i)=>total+(v==null?0:Math.round(v*100)*row[i]),0);
    const trackWeight=meta.unit==='rep' && (!!targets||meta.strength||kg!=null||hasLoads||!!defaults[meta.art]?.strength);
    const extra=Math.max(0,n-goalN),inPlan=n-extra;
    const limit=targets?sum(targets.map(s=>s.qty)):trackWeight?goalN*qty:
      sum(row.slice(0,inPlan))+(goalN-inPlan)*qty;
    return {...meta,id,qty,kg,targets,goalN,row,loads,hasLoads,volume,trackWeight,n,inPlan,extra,amount,limit};
  });
  const n=plan.off?0:scheduledRounds(plan);
  const counts=items.map(item=>item.n);
  const sets=sum(counts),total=plan.off?0:plannedTotal(plan);
  // Extra work earns XP and contributes to volume, but cannot stand in for a
  // planned set of a different exercise or award a second completion bonus.
  const plannedDone=sum(items.map(it=>it.inPlan)),extra=sets-plannedDone;
  const finished=!!total && plannedDone===total;
  // A shorter exercise drops out after its own last set.
  const done=items.reduce((round,it)=>it.n<it.goalN?Math.min(round,it.n):round,n);
  const pending=items.filter(item=>item.n===done&&item.n<item.goalN);
  const percent=finished?100:total?Math.min(99,Math.round(100*plannedDone/total)):0;
  return {key,plan,record,items,n,counts,sets,plannedDone,extra,total,finished,done,pending,percent,off:plan.off};
}
const validDay=key=>/^\d{4}-\d{2}-\d{2}$/.test(key) && key>=firstDay && dayKey(asDate(key))===key;
const whole=(v,max,min=1)=>Number.isInteger(v) && v>=min && v<=max;
const object=v=>!!v && typeof v==='object' && !Array.isArray(v);
const tidyText=(s,max)=>typeof s==='string' && s.trim().length>0 && s.length<=max && !/[\x00-\x1f\x7f]/.test(s);
const validArt=art=>arts.includes(art);
const validCustomId=id=>/^u[a-z0-9]{6,30}$/.test(id);
function validSet(value,unit){
  if(typeof value==='number')return whole(value,qtyMax(unit));
  return unit==='rep'&&object(value)&&whole(value.qty,qtyMax('rep'))&&validKg(value.kg);
}
function readPlanItem(item,unit){
  check(whole(item.qty,qtyMax(unit)));
  if(item.kg===undefined)return {qty:item.qty};
  check(unit==='rep'&&validKg(item.kg));
  return {qty:item.qty,kg:item.kg};
}
function check(ok){if(!ok) throw Error('Invalid backup');}
function classic(raw){
  const legacy=JSON.parse(raw);
  check(legacy.format==='temp-1' && object(legacy.plans) && object(legacy.days) && [30,60,90,120].includes(legacy.rest));
  const result=makeState();
  result.rest=legacy.rest;
  for(const [date,values] of Object.entries(legacy.plans)){
    check(validDay(date) && Array.isArray(values) && values.length===3 && values.every((v,i)=>whole(v,i?999:20)));
    const day=stock(...values,legacy.rest);
    result.rules[date]=Object.fromEntries(shortWeek.map((_,i)=>[i,copy(day)]));
  }
  for(const [key,record] of Object.entries(legacy.days)){
    check(validDay(key) && Array.isArray(record) && record.length===2);
    const plan=planOn(key,result);
    check(record.every(r=>Array.isArray(r) && r.length<=plan.rounds && r.every(v=>whole(v,999))));
    const [push,abs]=record;
    if(push.length||abs.length)result.days[key]={...(push.length?{push}:{}),...(abs.length?{abs}:{})};
  }
  return result;
}
function validatePlan(plan,source){
  check(object(plan) && whole(plan.rounds,MAX_ROUNDS) && whole(plan.rest,600,0) && typeof plan.off==='boolean' &&
        Array.isArray(plan.items) && whole(plan.items.length,MAX_ITEMS));
  const used=new Set();
  const items=plan.items.map(item=>{
    check(object(item) && typeof item.id==='string' && (Object.hasOwn(defaults,item.id)||Object.hasOwn(source.custom,item.id)));
    check(!used.has(item.id));
    used.add(item.id);
    const unit=namesOf(item.id,source).unit;
    if(item.targets!==undefined){
      check(Array.isArray(item.targets) && whole(item.targets.length,MAX_ROUNDS));
      const targets=item.targets.map(target=>{
        check(object(target));return readPlanItem(target,unit);
      });
      return {id:item.id,...targets[0],targets};
    }
    return {id:item.id,...readPlanItem(item,unit)};
  });
  return {rounds:plan.rounds,off:plan.off,rest:plan.rest,items};
}
// A 3.1 tab or a 3.1 backup reader can still open the log and show the base Neon look.
function encodeState(data,space){
  if(data.hero.look!=='newyear')return JSON.stringify(data,null,space);
  return JSON.stringify({...data,hero:{...data.hero,look:'neon',variant:'newyear'}},null,space);
}
function decode(raw){
  const file=JSON.parse(raw);
  check(object(file));
  if (file.format==='temp-1') return classic(raw);
  check(['temp-2','temp-3','temp-4','temp-5'].includes(file.format) && object(file.rules) && object(file.days) && object(file.custom) && object(file.hero));
  check([30,60,90,120].includes(file.rest) && typeof file.sound==='boolean' && tidyText(file.hero.name,24));
  check(file.hero.look==='auto'||looks.some(l=>l.id===file.hero.look));
  const data=makeState();
  data.format=file.format;
  data.hero={name:file.hero.name.trim(),look:file.hero.look,named:file.hero.named===true||file.hero.name!=='Темп'};data.sound=file.sound;data.rest=file.rest;
  if(file.hero.look==='neon' && file.hero.variant==='newyear')data.hero.look='newyear';
  for(const [id,item] of Object.entries(file.custom)){
    check(validCustomId(id) && object(item) && tidyText(item.name,36) && validArt(item.art) &&
      ['rep','s'].includes(item.unit) && whole(item.qty,qtyMax(item.unit)));
    data.custom[id]={name:item.name.trim(),art:item.art,unit:item.unit,...readPlanItem(item,item.unit)};
    if(item.kg!==undefined||defaults[item.art]?.strength)data.format='temp-3';
  }
  let advanced=file.format==='temp-4';
  const extended=file.format==='temp-5';
  if(file.weeklyGoals!==undefined){
    check(extended&&object(file.weeklyGoals));
    data.weeklyGoals={};
    for(const [date,g] of Object.entries(file.weeklyGoals)){
      check(validDay(date)&&weekIndex(date)===0&&object(g)&&whole(g.days,7,0)&&whole(g.sets,7*MAX_ITEMS*MAX_ROUNDS,0));
      data.weeklyGoals[date]={days:g.days,sets:g.sets};
    }
  }
  if(file.templates!==undefined){
    check(object(file.templates));
    data.templates={};
    for(const [slot,packet] of Object.entries(file.templates)){
      check(slot==='home'||slot==='gym');
      const {plan,custom}=unpackRoutine(packet);
      data.templates[slot]=packRoutine(plan,custom);
    }
    advanced=true;
  }
  if(file.equipment!==undefined){
    data.equipment=readEquipment(file.equipment);
    advanced=true;
  }
  for(const [key,changes] of Object.entries(file.rules)){
    check(validDay(key) && object(changes));
    data.rules[key]={};
    for(const [index,plan] of Object.entries(changes)){
      check(/^[0-6]$/.test(index));
      const clean=validatePlan(plan,data);
      data.rules[key][index]=clean;
      if(clean.items.some(it=>it.targets||it.kg!==undefined||defaults[it.id]?.strength))data.format='temp-3';
      if(clean.items.some(it=>it.targets&&namesOf(it.id,data).unit==='s'))advanced=true;
    }
  }
  for(const [key,record] of Object.entries(file.days)){
    check(validDay(key) && object(record));
    const plan=planOn(key,data);
    check(!plan.off);
    const newRecord={};
    for(const [id,row] of Object.entries(record)){
      const item=plan.items.find(it=>it.id===id);
      check(item && Array.isArray(row) && row.length<=(extended?MAX_ROUNDS:plannedSets(item,plan)));
      const unit=namesOf(id,data).unit;
      check(row.every(v=>validSet(v,unit)));
      if(row.length)newRecord[id]=row.map(v=>{
        if(typeof v==='number')return v;
        data.format='temp-3';
        return makeSet(v.qty,v.kg);
      });
    }
    if(Object.keys(newRecord).length)data.days[key]=newRecord;
  }
  if(extended)data.format='temp-5';
  else if(advanced)data.format='temp-4';
  return data;
}
// Experience is derived from saved sets. Correcting a mistake never awards duplicate points.
const baseXP=level=>100*(level-1)+25*(level-1)*(level-2)/2;
function levelFor(xp){
  let level=1;
  while(baseXP(level+1)<=xp)level++;
  return level;
}
const awardCatalog=[
  {id:'go',get name(){return t('award_go')},get desc(){return t('goal_go')},goal:1,key:'sets',icon:'bolt'},
  {id:'done',get name(){return t('award_done')},get desc(){return t('goal_done')},goal:1,key:'fullDays',icon:'flag'},
  {id:'five',get name(){return t('award_five')},get desc(){return t('goal_five')},goal:5,key:'rounds',icon:'hand'},
  {id:'mix',get name(){return t('award_mix')},get desc(){return t('goal_mix')},goal:3,key:'variety',icon:'mix'},
  {id:'chain',get name(){return t('award_chain')},get desc(){return t('goal_chain')},goal:3,key:'bestStreak',icon:'fire'},
  {id:'hundred',get name(){return t('award_hundred')},get desc(){return t('goal_hundred')},goal:100,key:'reps',icon:'hundred'},
  {id:'week',get name(){return t('award_week')},get desc(){return t('goal_week')},goal:7,key:'fullDays',icon:'medal'},
  {id:'orbit',get name(){return t('award_orbit')},get desc(){return t('goal_orbit')},goal:50,key:'rounds',icon:'planet'},
  {id:'champ',get name(){return t('award_champ')},get desc(){return t('goal_champ')},goal:30,key:'fullDays',icon:'cup'}
];
function hasTraining(from,before){
  if(!from||from>=before) return false;
  for(let key=from;key<before;key=shift(key,1)) if(!planOn(key).off) return true;
  return false;
}
let summaryMemo=null;
function invalidateSummary(){summaryMemo=null;}
function milestones(){
  if(summaryMemo && summaryMemo.date===today)return summaryMemo;
  const score={date:today,sets:0,rounds:0,reps:0,seconds:0,fullDays:0,activeDays:0,variety:0,streak:0,bestStreak:0,bestRounds:0,
    days:[],totals:{},best:{},dates:{},heaviest:{},unlocked:{},xp:0};
  let lastWin=null;
  for(const key of Object.keys(state.days).sort()){
    if(key>today) break;
    const day=stats(key);
    if(!day.sets)continue;
    score.days.push(key);
    score.activeDays++;
    score.sets+=day.sets;
    score.rounds+=day.done;
    if(day.done>score.bestRounds){score.bestRounds=day.done;score.dates.rounds=key;}
    for(const it of day.items){
      if(!it.amount)continue;
      score.totals[it.id]=(score.totals[it.id]||0)+it.amount;
      if(it.unit==='s')score.seconds+=it.amount;
      else score.reps+=it.amount;
      if(it.amount>(score.best[it.id]||0)){score.best[it.id]=it.amount;score.dates[it.id]=key;}
      it.loads.forEach((kg,i)=>{
        const best=score.heaviest[it.id];
        if(kg!=null&&(!best||kg>best.kg||kg===best.kg&&it.row[i]>best.qty))
          score.heaviest[it.id]={kg,qty:it.row[i],date:key};
      });
    }
    score.variety=Object.keys(score.totals).length;
    if(day.finished){
      score.fullDays++;
      score.streak=lastWin && !hasTraining(shift(lastWin,1),key)?score.streak+1:1;
      lastWin=key;
      if(score.streak>score.bestStreak){score.bestStreak=score.streak;score.dates.streak=key;}
    }
    for(const a of awardCatalog) if(!score.unlocked[a.id] && score[a.key]>=a.goal)score.unlocked[a.id]=key;
  }
  if(lastWin && hasTraining(shift(lastWin,1),today))score.streak=0;
  score.xp=score.sets*10+score.fullDays*25;
  score.level=levelFor(score.xp);
  score.week=challengeWeek(score.days,today);
  score.look=[...looks].reverse().find(l=>(l.challenge?!!score.week.earned:l.level<=score.level) && (state.hero.look===l.id ||
    (state.hero.look==='auto' && !l.challenge && l.id!=='sky')))||looks[0];
  return summaryMemo=score;
}
