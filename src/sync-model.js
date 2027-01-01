// The account layer only exchanges validated training data. Appearance, language,
// active clocks, sound, login state and authorization credentials stay local.
const journalLimit=12_800_000;
const cloudTag='tempo-journal/1';
const cloudIdPattern=/^[a-f0-9]{32}$/;
const cloudNamePattern=/^Tempo-v1-(\d{12})\.json$/;
function journalCopy(value){
  const clean=decode(encodeState(value));
  const out={format:'temp-5',rules:clean.rules,days:clean.days,custom:clean.custom,hero:clean.hero,rest:60,sound:true};
  for(const key of ['weeklyGoals','equipment','templates'])if(clean[key]!==undefined)out[key]=clean[key];
  return out;
}
function adoptJournal(snapshot,current){
  return decode(encodeState({...journalCopy(snapshot),rest:current.rest,sound:current.sound}));
}
function journalInfo(source){
  let days=0,sets=0;
  for(const record of Object.values(source.days)){
    const count=sum(Object.values(record).map(row=>row.length));
    if(count){days++;sets+=count;}
  }
  return {days,sets};
}
function samePart(a,b){
  if(a===b)return true;
  if(Array.isArray(a))return Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>samePart(v,b[i]));
  if(!object(a)||!object(b))return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&samePart(a[k],b[k]));
}
function sameJournal(a,b){return samePart(journalCopy(a),journalCopy(b));}
function syncFault(kind){
  const error=new Error(kind);
  error.syncKind=kind;
  return error;
}
function revisionName(revision){
  if(!whole(revision,999999999999))throw syncFault('invalid');
  return 'Tempo-v1-'+String(revision).padStart(12,'0')+'.json';
}
function journalVersion(file){
  const fields=typeof file==='string'&&file.match(cloudNamePattern);
  return fields&&Number(fields[1])||0;
}
function writeCloudJournal(value,account,revision,commit,previous,now){
  if(!cloudIdPattern.test(account)||!cloudIdPattern.test(commit)||
    (revision===1?previous!==null:!cloudIdPattern.test(previous))||
    !Number.isSafeInteger(now)||now<=0)throw syncFault('invalid');
  const file=revisionName(revision);
  // Each file is also a regular backup that can be imported in Tempo 3.6+.
  const body=encodeState({...journalCopy(value),sync:{type:cloudTag,account,revision,commit,previous,saved:now}});
  if(new TextEncoder().encode(body).byteLength>journalLimit)throw syncFault('large');
  return {file,body};
}
function readCloudJournal(file,raw){
  if(typeof raw!=='string'||new TextEncoder().encode(raw).byteLength>journalLimit)throw syncFault('invalid');
  try{
    const revision=journalVersion(file);
    const packet=JSON.parse(raw);
    const meta=packet.sync;
    check(revision>0&&packet.format==='temp-5'&&object(meta)&&meta.type===cloudTag);
    check(meta.revision===revision&&cloudIdPattern.test(meta.account)&&cloudIdPattern.test(meta.commit));
    check(revision===1?meta.previous===null:cloudIdPattern.test(meta.previous));
    check(Number.isSafeInteger(meta.saved)&&meta.saved>0);
    const data=journalCopy(decode(raw));
    // Reject unrecognized future data before an older client can re-save it.
    delete packet.sync;
    check(samePart(packet,JSON.parse(encodeState(data))));
    return {account:meta.account,commit:meta.commit,previous:meta.previous,revision,saved:meta.saved,data};
  }catch{throw syncFault('invalid');}
}

// Three-way reconciliation. Work on copies so that a conflict, network failure
// or a cancelled preview can never modify a running workout.
function mergeJournal(ancestor,device,disk,preference=null){
  const base=journalCopy(ancestor),local=journalCopy(device),remote=journalCopy(disk);
  const conflicts=[];
  const select=(path,old,l,r)=>{
    if(samePart(l,r)||samePart(old,r))return l;
    if(samePart(old,l))return r;
    conflicts.push({path,local:l,disk:r});
    const choice=typeof preference==='string'?preference:preference?.[JSON.stringify(path)];
    return choice==='disk'?r:l;
  };
  function dictionary(path,a,l,r,fn=select){
    const result={};
    const keys=new Set([...Object.keys(a||{}),...Object.keys(l||{}),...Object.keys(r||{})]);
    for(const k of keys){
      const v=fn([...path,k],a?.[k],l?.[k],r?.[k]);
      if(v!==undefined)result[k]=v;
    }
    return result;
  }
  function sets(path,old,l,r){
    if(samePart(l,r)||samePart(old,l)||samePart(old,r))return select(path,old,l,r);
    // Deleting/reordering sets can change their ordinal meaning. Compare whole
    // rows only on deletion. Otherwise resolve each differing set separately.
    if(!l||!r||l.length<(old?.length||0)||r.length<(old?.length||0))return select(path,old,l,r);
    const row=[];
    for(let i=0;i<Math.max(l.length,r.length);i++){
      row.push(select([...path,i],old?.[i],l[i],r[i]));
    }
    return row;
  }
  const result=journalCopy(makeState());
  result.custom=dictionary(['custom'],base.custom,local.custom,remote.custom);
  result.rules=dictionary(['rules'],base.rules,local.rules,remote.rules,(path,a,l,r)=>{
    const value=dictionary(path,a,l,r);
    return Object.keys(value).length?value:undefined;
  });
  result.days=dictionary(['days'],base.days,local.days,remote.days,(path,a,l,r)=>{
    const value=dictionary(path,a,l,r,sets);
    return Object.keys(value).length?value:undefined;
  });
  for(const key of ['weeklyGoals','templates']){
    const value=dictionary([key],base[key],local[key],remote[key]);
    if(Object.keys(value).length)result[key]=value;
  }
  const equipment=select(['equipment'],base.equipment,local.equipment,remote.equipment);
  if(equipment!==undefined)result.equipment=equipment;
  const profile=s=>({name:s.hero.name,named:s.hero.named});
  result.hero={...select(['hero','name'],profile(base),profile(local),profile(remote)),
    look:select(['hero','look'],base.hero.look,local.hero.look,remote.hero.look)};
  try{
    const data=journalCopy(result);
    return {data,conflicts,whole:false};
  }catch{
    // A change to a plan on one device can invalidate a set recorded on the
    // other. Only allow a complete, valid copy after an explicit choice.
    const useDisk=preference==='disk'||preference?.['["all"]']==='disk';
    return {data:useDisk?remote:local,conflicts:[{path:['all']}],whole:true};
  }
}
