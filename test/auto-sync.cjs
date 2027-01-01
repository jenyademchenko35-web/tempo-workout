// Deterministic scheduler checks using the app's real session and sync code.
// No operating-system UI, web requests, or saved credentials.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=['i18n','model','routines','challenge','trends','sync-model','yandex','sync-service','account']
  .map(name=>fs.readFileSync('src/'+name+'.js','utf8')).join('\n');
const locale=Object.fromEntries(fs.readFileSync('src/locales/ru.lang','utf8').trim().split('\n').map(line=>line.split('=')));
const program=source.replace('__TEMPO_TRANSLATIONS__',JSON.stringify({ru:locale}));
const settle=async()=>{for(let i=0;i<3;i++)await new Promise(resolve=>setImmediate(resolve));};

async function scenario({native=false,remembered=false,link=false,working=false,expired=false}={}){
  let next=0;
  const jobs=new Map(),events={},fields={};
  const on=(key,callback)=>{(events[key]??=[]).push(callback);};
  const fire=key=>events[key]?.forEach(fn=>fn());
  const timers={setTimeout(fn,ms){const id=++next;jobs.set(id,{fn,ms});return id;},clearTimeout(id){jobs.delete(id);}};
  const el=id=>{
    if(id==='android-about')return null;
    return fields[id]??={open:false,checked:false,toggleAttribute(){},addEventListener(){}};
  };
  const env={...timers,URL,URLSearchParams,TextDecoder,TextEncoder,AbortController,btoa,atob,console,
    navigator:{onLine:true},location:new URL('https://jenyademchenko35-web.github.io/tempo-workout/'),
    assert,queueMicrotask,crypto:require('node:crypto').webcrypto,addEventListener:on,el,
    isNative:native,storageBlocked:false,remembered,working,expired,macSave:native,
    lastStored:null,nativeData:null,storeKey:'test',localStorage:{getItem:()=>null},
    notify:()=>{},readStorage:()=>false,refreshDay:()=>false,openPanel:id=>{el(id).open=true;},
    draft:null,session:null,document:{hidden:false,addEventListener:on,querySelectorAll:()=>[],querySelector:()=>link?{}:null,
      documentElement:{dataset:{entry:'ru'},matches:()=>false,hasAttribute:()=>link},getElementById:el}};
  vm.createContext(env);
  const run=s=>vm.runInContext(s,env);
  // Install the simulated web transport before journalRemote captures it.
  // test/sync.cjs separately exercises browserDisk's request adapter.
  run(program.replace('const webDisk=browserDisk();','const webDisk=(op,args)=>channel(op,args);'));
  run('updateAccountUI=()=>{};');
  run('session=working?{}:null;');
  run('const samples=new Map(); const testCache=new Map(); let calls=0,putCount=0;');
  run('localSyncData=async(key,value)=>{if(value!==undefined)testCache.set(key,value);return testCache.get(key)}');
  run('const seed=writeCloudJournal(state,syncRandom(),1,syncRandom(),null,Date.now()); samples.set(seed.file,seed.body);');
  if(remembered)run("testCache.set('receipt',encodeReceipt(readCloudJournal(seed.file,seed.body)))");
  run("const channel=async(op,args)=>{ if(op==='resume')return remembered;if(op==='forget')return true;calls++;if(expired)throw syncFault('expired'); if(op==='list')return {_embedded:{total:samples.size,items:[...samples.keys()].reverse().map(name=>({name,type:'file'}))}};if(op==='read')return samples.get(args.file); if(op==='write'){putCount++;samples.set(args.file,args.body);return true;}throw Error(op);}");
  run("if(isNative)nativeDisk=channel;bindAccount()");
  if(native)await run('resumeAccount()');
  await settle();
  const flush=async()=>{
    const jobsNow=[...jobs].filter(([,job])=>job.ms===0);
    for(const [id,job] of jobsNow){
      if(!jobs.delete(id))continue;
      job.fn();
      await settle();
    }
  };
  return {run,fire,flush,env,tasks:()=>[...jobs.values()].map(j=>j.ms),prompt:()=>el('account').open};
}
(async()=>{
  for(const native of [true,false]){
    const guest=await scenario({native});
    assert.equal(guest.prompt(),true,'first launch offers sign-in');
    guest.env.el('account').open=false;
    guest.fire('focus');guest.fire('visibilitychange');
    assert.equal(guest.prompt(),false,'guest choice is kept during the session');
    assert.equal(guest.run('calls'),0);
    guest.run('dirtyJournal()');
    assert.deepEqual(guest.tasks(),[]);
  }
  for(const seed of [{link:true},{working:true},{native:true,working:true}]){
    assert.equal((await scenario(seed)).prompt(),false,'no modal over a workout or an incoming link');
  }
  const resumed=await scenario({native:true,remembered:true});
  assert.equal(resumed.prompt(),false);
  assert.equal(resumed.run('syncStatus'),'ready');
  assert.equal((await scenario({native:true,remembered:true,expired:true})).prompt(),true,'expired login prompts again');
  console.log('PASS startup prompt, guest, restored login, expired login and uninterrupted sessions');
  resumed.run('session={phase:"move"};state.days[today]={push:[20]};journalSaved()');
  assert.deepEqual(resumed.tasks(),[0],'no debounce in the coach');
  await resumed.flush();
  assert.equal(resumed.run('putCount'),1);
  resumed.run('state.days[today].abs=[10];journalSaved()');
  resumed.fire('focus');
  assert.deepEqual(resumed.tasks(),[0],'a focus event cannot delay a write');
  await resumed.flush();
  assert.equal(resumed.run('putCount'),2);
  resumed.run('state=changeGoal(state,today,3,10);journalSaved()');
  await resumed.flush();
  assert.equal(resumed.run('putCount'),3);
  resumed.run('state.hero.name="Demo";state.hero.named=true;journalSaved()');
  await resumed.flush();
  assert.equal(resumed.run('putCount'),4);
  console.log('PASS instant set, goal and hero save events, including in guided mode');
  const web=await scenario();
  await web.run("document.getElementById('account').open=false;hasConnection=true;performSync({join:true})");
  web.env.navigator.onLine=false;
  web.run('state.days[today]={push:[15]};journalSaved()');
  await web.flush();
  assert.equal(web.run('putCount'),0);
  web.env.navigator.onLine=true;web.fire('online');
  assert.deepEqual(web.tasks(),[0]);
  await web.flush();
  assert.equal(web.run('putCount'),1);
  assert.equal(web.run('syncStatus'),'ready');
  await web.run('disconnectAccount()');
  web.run('state.days[today].push.push(16);journalSaved()');
  await web.flush();
  assert.equal(web.run('putCount'),1,'sign-out stops sync');
  console.log('PASS immediate reconnect and no network writes after sign-out');
})().catch(err=>{console.error(err);process.exitCode=1;});
