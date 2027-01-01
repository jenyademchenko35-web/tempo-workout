today='2027-01-01';
const eq=(a,b,reason)=>assert.ok(samePart(a,b),reason||JSON.stringify([a,b]));
const rejects=async (work,kind)=>assert.rejects(work,err=>err.syncKind===kind);
const guest=makeState();
guest.hero={name:'Темп',named:false,look:'newyear'};
guest.sound=false;guest.rest=90;
guest.days[today]={push:[20,20],abs:[10,10]};
const clean=journalCopy(guest);
assert.equal(clean.sound,true);
assert.equal(clean.rest,60);
assert.equal(clean.hero.look,'newyear');
eq(adoptJournal(clean,guest),{...guest,format:'temp-5'});
const account=syncRandom(),commit=syncRandom();
const first=writeCloudJournal(clean,account,1,commit,null,1);
assert.equal(first.file,'Tempo-v1-000000000001.json');
eq(readCloudJournal(first.file,first.body).data,clean);
eq(journalCopy(decode(first.body)),clean,'direct backup import');
assert.ok(!first.body.includes('access_token'));
for(const bad of ['{}','{','null',first.body.replace('tempo-journal/1','next'),first.body.replace('temp-5','temp-6')])
  assert.throws(()=>readCloudJournal(first.file,bad));
assert.throws(()=>readCloudJournal(revisionName(2),first.body));
assert.throws(()=>readReceipt('{"mistake":true}'));
const legacy=decode(JSON.stringify({format:'temp-1',rest:60,days:{[today]:[[20],[10]]},plans:{}}));
assert.equal(journalInfo(journalCopy(legacy)).sets,2);
console.log('PASS backup formats, validated revisions and exclusion of device settings');
const left=copy(clean),right=copy(clean);
left.days[today].push[0]=18;
right.days[today].push[1]=16;
left.hero.name='Sun';left.hero.named=true;
right.hero.look='base';
left.weeklyGoals={'2026-12-28':{days:3,sets:10}};
right.days['2026-12-27']={push:[20]};
let m=mergeJournal(clean,left,right);
eq(m.conflicts,[]);
eq(m.data.days[today].push,[18,16]);
eq(m.data.hero,{name:'Sun',look:'base',named:true});
eq(m.data.weeklyGoals,left.weeklyGoals);
assert.equal(m.data.days['2026-12-27'].push[0],20);
eq(m.data,mergeJournal(clean,right,left).data,'commutative changes');
const changed=copy(right);changed.days[today].push[0]=16;
m=mergeJournal(clean,left,changed);
assert.equal(m.conflicts.length,1);
eq(m.conflicts[0].path,['days',today,'push',0]);
eq(mergeJournal(clean,left,changed,'disk').data.days[today].push,[16,16]);
eq(mergeJournal(clean,left,changed,'local').data.days[today].push,[18,16]);
const weighted=copy(clean),gymA=copy(clean),gymB=copy(clean);
weighted.days[today].push=[{qty:8,kg:100},{qty:6,kg:110},{qty:5,kg:115}];
gymA.days[today].push=[{qty:8,kg:105},{qty:7,kg:110},{qty:5,kg:115}];
gymB.days[today].push=[{qty:9,kg:100},{qty:6,kg:110},{qty:5,kg:120}];
const combined=mergeJournal(weighted,gymA,gymB,'local');
eq(combined.data.days[today].push,[{qty:8,kg:105},{qty:7,kg:110},{qty:5,kg:120}]);
assert.equal(combined.conflicts.length,1);
const deleted=copy(clean);delete deleted.days[today].push;
assert.equal(mergeJournal(clean,deleted,left).conflicts.length,1);
assert.equal(mergeJournal(clean,deleted,clean).data.days[today].push,undefined);
const a=copy(clean),b=copy(clean);
a.rules[today]={[weekIndex(today)]:{...stock(),off:true}};
delete a.days[today];b.days[today].push.push(20);
const invalidMix=mergeJournal(clean,a,b,'disk');
assert.equal(invalidMix.whole,true);
eq(invalidMix.data,b);
console.log('PASS changed repetitions, deleted sets, customized hero, incompatible plans and independent edits');

const storage=new Map();
let online=true,hook=null;
const mock=async (op,options)=>{
  if(!online)throw syncFault('network');
  const {file,body}=options;
  if(op==='list'){
    const items=Array.from(storage,([name,raw])=>({name,type:'file',size:raw.length})).reverse();
    return {_embedded:{items,total:items.length}};
  }
  if(!journalVersion(file))throw Error('unexpected file');
  if(op==='read'){if(!storage.has(file))throw syncFault('race');return storage.get(file);}
  assert.equal(op,'write');
  if(hook){const cb=hook;hook=null;await cb();}
  if(storage.has(file))throw syncFault('race');
  storage.set(file,body);
};
storage.set('notes.txt','untouched');
const device=(data=makeState())=>{
  const values=new Map();
  const d={state:copy(data),values,ready:true};
  const cache={get:key=>values.get(key),put:(key,raw)=>values.set(key,raw)};
  d.link=accountSession({remote:journalRemote(mock),cache,getLocal:()=>d.state,applyLocal:data=>d.state=data,ready:()=>d.ready});
  d.sync=opts=>d.link.once(opts);
  d.join=()=>d.sync({join:true});
  d.accept=(review,opts={})=>d.sync({review,...opts});
  return d;
};
const mac=device(guest),phone=device();
let review=await mac.join();
assert.equal(storage.size,1,'approval before first upload');assert.equal(review.current,null);
let saved=await mac.accept(review);
assert.equal(saved.head.revision,1);
review=await phone.join();
assert.equal(journalInfo(phone.state).sets,0,'approval before importing');
saved=await phone.accept(review);
assert.equal(saved.head.revision,1);
eq(phone.state.days,mac.state.days);
assert.equal(phone.state.sound,true);assert.equal(mac.state.sound,false);
assert.equal(phone.state.rest,60);assert.equal(mac.state.rest,90);
online=false;
mac.state.days[today].push.push(21);phone.state.days[today].abs.push(9);
await rejects(mac.sync(),'network');
await rejects(phone.sync(),'network');
online=true;
await mac.sync();
await phone.sync();
await mac.sync();
eq(mac.state.days,phone.state.days);
eq(mac.state.days[today],{push:[20,20,21],abs:[10,10,9]});
const len=storage.size;
await phone.sync();await mac.sync();
assert.equal(storage.size,len,'no extra upload for unchanged journal');
assert.equal(storage.get('notes.txt'),'untouched');
console.log('PASS first login consent, offline edits, two devices converge without duplicated sets or uploads');

mac.state.days[today].push[0]=14;phone.state.days[today].push[0]=16;
mac.state.days[today].abs.push(5);phone.state.days['2026-12-24']={abs:[10]};
await mac.sync();
const round=await phone.sync();
assert.equal(round.view.conflicts.length,1);
assert.equal(phone.state.days[today].push[0],16,'no automatic conflict overwrite');
const choice=JSON.stringify(['days',today,'push',0]);
saved=await phone.accept(round,{choices:{[choice]:'disk'}});
assert.ok(saved.done);
eq(phone.state.days[today],{push:[14,20,21],abs:[10,10,9,5]});
eq(phone.state.days['2026-12-24'],{abs:[10]});
assert.equal(decode(phone.values.get('backup')).days[today].push[0],16);
await mac.sync();
eq(mac.state.days,phone.state.days);
mac.state.days['2026-12-19']={abs:[7]};
phone.state.days[today].push.push(17);
hook=()=>phone.sync();
await mac.sync();
await phone.sync();
eq(mac.state.days,phone.state.days);
eq(mac.state.days[today].push,[14,20,21,17]);
eq(mac.state.days['2026-12-19'],{abs:[7]});
console.log('PASS manual conflict choice, backup before replacing and competing writes');

const third=device();
review=await third.join();third.state.days[today]={push:[99]};
await rejects(third.accept(review),'changed');
eq(third.state.days[today],{push:[99]});
third.link.disconnect();await rejects(third.accept(review),'cancel');
const old=await third.join();
phone.state.days[today].push[0]=4;await phone.sync();
await rejects(third.accept(old,{mode:'disk'}),'changed');
const newer=await third.join();await third.accept(newer,{mode:'disk'});
eq(third.state.days,phone.state.days);
const aux=copy(third.state);third.ready=false;
await rejects(third.sync(),'blocked');
third.ready=true;eq(third.state,aux);
const snapshot=new Map(storage);storage.clear();
await rejects(phone.sync(),'accountChanged');assert.equal(storage.size,0);
const other=device();await other.accept(await other.join());
await rejects(mac.sync(),'accountChanged');
assert.equal(storage.size,1);
const randomKey=Array.from(storage.keys())[0];
storage.set(randomKey,'{}');
await rejects(other.sync(),'invalid');
eq(other.state.days,{});
storage.clear();for(const [key,v] of snapshot)storage.set(key,v);
console.log('PASS cancelled or outdated review, offline session protection, switched account and missing cloud data');

const authorization=await prepareAuthorization(false);
const u=new URL(authorization.url);
assert.equal(u.origin,'https://oauth.yandex.ru');
assert.equal(u.searchParams.get('scope'),'cloud_api:disk.app_folder');
assert.equal(u.searchParams.get('redirect_uri'),authReturn);
assert.equal(u.searchParams.get('code_challenge_method'),'S256');
assert.equal(u.searchParams.get('code_challenge').length,43);
assert.ok(!authorization.url.includes(authorization.verifier));
const manual=await prepareAuthorization(true);
assert.equal(new URL(manual.url).searchParams.get('redirect_uri'),manualReturn);
assert.notEqual(authorization.nonce,manual.nonce);
const popup={};authorization.popup=popup;
const exampleCode='ExaMPLe4Qr8TZ29v';
const event={origin:tempoOrigin,source:popup,data:{channel:'tempo.auth.v1',code:exampleCode,state:authorization.nonce}};
eq(authMessage(event,authorization),{code:exampleCode});
eq(authMessage(event,manual),null);
for(const sample of ['1234567',exampleCode,'Example78dDEFGH9cX+Ow/_-~=', '0031Cz']){
  assert.equal(validAuthCode(sample),true);
  eq(authMessage({...event,data:{...event.data,code:sample}},authorization),{code:sample});
}
const native=await prepareAuthorization(false,nativeReturn);
assert.equal(new URL(native.url).searchParams.get('redirect_uri'),nativeReturn);
assert.equal(native.manual,false);
const webLocal=await prepareAuthorization(false,localReturn);
assert.equal(new URL(webLocal.url).searchParams.get('redirect_uri'),localReturn);
webLocal.popup=popup;
eq(authMessage({origin:localOrigin,source:popup,data:{...event.data,state:webLocal.nonce}},webLocal),{code:exampleCode});
console.log('PASS automatic app, website and localhost return, exact case and alphanumeric fallback');

// Exercise the HTTP adapter entirely in memory, including the two-hop transfer.
const calls=[],mockFiles=new Map();
const transport=browserDisk(async(url,options)=>{
  const target=new URL(url);
  calls.push([target.hostname,options.method||'GET']);
  assert.equal(options.credentials,'omit');
  assert.equal(options.referrerPolicy,'no-referrer');
  const reply=v=>new Response(JSON.stringify(v),{status:200});
  if(target.hostname==='oauth.yandex.ru'){
    assert.equal(options.redirect,'error');
    const form=new URLSearchParams(options.body);
    assert.equal(form.get('client_id'),yandexClient);assert.equal(form.get('code_verifier'),manual.verifier);
    assert.equal(form.get('code'),exampleCode+'+/=');
    assert.equal(form.get('client_secret'),null);
    return reply({access_token:'SYNTHETIC_TEST_ONLY',scope:diskScope});
  }
  if(target.hostname==='cloud-api.yandex.net'){
    assert.equal(options.redirect,'error');
    const path=target.searchParams.get('path');
    assert.equal(options.headers.Authorization,'OAuth SYNTHETIC_TEST_ONLY');
    if(path==='app:/'){
      if(!mockFiles.size)return reply({type:'dir'});
      const items=Array.from(mockFiles.keys(),name=>({type:'file',name}));
      return reply({type:'dir',_embedded:{items,total:items.length}});
    }
    assert.ok(path.startsWith('app:/Tempo-v1-'));
    const upload=target.pathname.endsWith('/upload');
    if(upload)assert.equal(target.searchParams.get('overwrite'),'false');
    return reply({href:'https://storage.yandex.net/'+path.slice(5),method:upload?'PUT':'GET',templated:false});
  }
  assert.equal(target.hostname,'storage.yandex.net');
  assert.equal(options.headers?.Authorization,undefined);
  const key=target.pathname.slice(1);
  if(options.method==='PUT'){
    assert.equal(options.redirect,'error');
    mockFiles.set(key,options.body);return new Response(null,{status:201});
  }
  assert.equal(options.redirect,'follow');
  assert.equal(options.method,'GET');
  const download=new Response(mockFiles.get(key),{status:200});
  Object.defineProperties(download,{
    redirected:{value:true},url:{value:'https://sample.storage.yandex.net/rdisk/object'}
  });
  return download;
});
assert.equal(await transport('resume'),false);
assert.equal(calls.length,0);
await transport('exchange',{code:exampleCode+'+/=',verifier:manual.verifier});
const api=journalRemote(transport);
assert.equal(await api.fetchHead(),null);
const upload=await api.append(null,guest);
eq((await api.fetchHead()).data,clean);
eq(upload.data,clean);
assert.equal(calls.filter(pair=>pair[1]==='PUT').length,1);
await transport('forget');
await rejects(api.fetchHead(),'expired');
console.log('PASS synthetic two-hop Yandex Disk transfer, empty folder, version confirmation and logout');

// The upload was committed, but the user lost connectivity on the read-back.
// A second confirmation must reuse that revision without another upload.
const lostReceipt=new Map();
let upCount=0,failRead=true;
const acknowledged=journalRemote(async(op,{file,body})=>{
  if(op==='list')return {type:'dir',_embedded:{
    total:lostReceipt.size,items:Array.from(lostReceipt.keys(),name=>({type:'file',name}))}};
  if(op==='write'){lostReceipt.set(file,body);upCount++;return true;}
  if(failRead){failRead=false;throw syncFault('network');}
  return lostReceipt.get(file);
});
const localValues=new Map();
const localCache={get:k=>localValues.get(k),put:(k,v)=>localValues.set(k,v)};
let offlineExample=copy(guest);
const openLink=()=>accountSession({getLocal:()=>offlineExample,applyLocal:v=>offlineExample=v,
  ready:()=>true,cache:localCache,remote:acknowledged});
const v371=openLink();
const consent=await v371.once({join:true});
await rejects(v371.once({review:consent}),'verify');
assert.equal(upCount,1);assert.equal(localValues.has('receipt'),false);
const v372=openLink();
const fresh=await v372.once({join:true});
assert.equal(fresh.current.revision,1);
eq(fresh.current.data,clean);
const recovery=await v372.once({review:fresh});
assert.ok(recovery.done);assert.equal(recovery.head.revision,1);
assert.equal(upCount,1);eq(offlineExample,guest);
assert.equal(requestIssue(503).syncKind,'http503');
console.log('PASS read after successful upload with no acknowledgement: recovered original journal without a second write');

// Once the person explicitly selects sign-in with sync, identical journals,
// a new Disk and a clean device do not require another button press.
storage.clear();
const joinNow=d=>d.sync({join:true,autoStart:true});
const freshMac=device(guest),freshPhone=device();
assert.equal((await joinNow(freshMac)).done,true);
assert.equal((await joinNow(freshPhone)).done,true);
eq(freshPhone.state.days,freshMac.state.days);
assert.equal(storage.size,1);
assert.equal((await joinNow(device(guest))).done,true);
const unrelated=device({...makeState(),days:{'2026-12-20':{abs:[20]}}});
assert.ok(!(await joinNow(unrelated)).done,'review different populated journals');
assert.ok(!unrelated.link.active);
const otherDisk=device();
otherDisk.values.set('receipt',encodeReceipt({...recovery.head,account:syncRandom()}));
assert.ok(!(await joinNow(otherDisk)).done,'no implicit account switch');
console.log('PASS immediate first sync, empty second device, identical journals and review for distinct accounts');

// Simulate two fast edits while the network is already handling an earlier
// upload. The newer edits and undo must survive the delayed acknowledgement.
freshMac.state.days[today].push.push(11);
hook=()=>{freshMac.state.days[today].push.push(12);freshMac.state.days[today].abs.push(6);};
const pendingUpload=await freshMac.sync({background:true});
assert.equal(pendingUpload.more,true);
eq(freshMac.state.days[today].push,[20,20,11,12]);
const nextUpload=await freshMac.sync({background:true});
assert.equal(nextUpload.more,false);
await freshPhone.sync({background:true});
eq(freshPhone.state.days,freshMac.state.days);
freshPhone.state.days[today].push.push(13);
hook=()=>{freshPhone.state.days[today].push.pop();};
assert.equal((await freshPhone.sync({background:true})).more,true);
await freshPhone.sync({background:true});
await freshMac.sync({background:true});
eq(freshMac.state.days[today].push,[20,20,11,12]);
console.log('PASS fast consecutive changes and undo during a pending upload');

// Keep incoming work out of a live coach or dirty plan. A checkpoint stores
// the deferred base separately, including across a restart of the client.
let liveCoach=true;
const sessionLink=()=>accountSession({remote:journalRemote(mock),
  cache:{get:key=>freshMac.values.get(key),put:(key,value)=>freshMac.values.set(key,value)},
  getLocal:()=>freshMac.state,applyLocal:value=>freshMac.state=value,
  ready:background=>background||!liveCoach,canApply:()=>!liveCoach});
let coaching=sessionLink();
freshPhone.state.days[today].abs.push(7);
await freshPhone.sync({background:true});
freshMac.state.days[today].push.push(14);
const during=await coaching.once({resume:true,background:true});
assert.equal(during.deferred,true);
assert.equal(during.more,false);
eq(freshMac.state.days[today].abs,[10,10,6]);
eq(during.head.data.days[today].abs,[10,10,6,7]);
eq(during.head.data.days[today].push,[20,20,11,12,14]);
coaching=sessionLink();
freshMac.state.format='temp-5'; // Same promotion as mark() when adding set 6.
freshMac.state.days[today].push.push(15);
const following=await coaching.once({resume:true,background:true});
assert.equal(following.deferred,true);
liveCoach=false;
assert.equal((await coaching.once({background:true})).deferred,false);
assert.ok(!readReceipt(freshMac.values.get('receipt')).pendingBase);
await freshPhone.sync({background:true});
eq(freshMac.state.days,freshPhone.state.days);
eq(freshMac.state.days[today].push,[20,20,11,12,14,15]);
eq(freshMac.state.days[today].abs,[10,10,6,7]);
console.log('PASS coach and editor protection, immediate push and delayed incoming updates across reopen');
