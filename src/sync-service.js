// The synchronization boundary is separate from the UI and the particular
// transport. Revision receipt = last *common* journal on this device.
function readReceipt(raw){
  if(!raw)return null;
  try{
    const item=JSON.parse(raw);
    check(item.type===cloudTag&&typeof item.account==='string'&&cloudIdPattern.test(item.account));
    check(typeof item.commit==='string'&&cloudIdPattern.test(item.commit));
    check(whole(item.revision,999999999999)&&Number.isSafeInteger(item.saved));
    const receipt={...item,data:journalCopy(item.data)};
    if(item.pendingBase)receipt.pendingBase=journalCopy(item.pendingBase);
    return receipt;
  }catch{throw syncFault('receipt');}
}
function encodeReceipt(head,pendingBase=null){
  const {account,revision,commit,saved,data}=head;
  const entry={type:cloudTag,account,commit,revision,saved,data:journalCopy(data)};
  if(pendingBase)entry.pendingBase=journalCopy(pendingBase);
  return JSON.stringify(entry);
}
function reconcileJournal(last,local,remote,choices=null){
  const blank=journalCopy(makeState());
  const fromThisAccount=last&&remote&&last.account===remote.account;
  const prior=fromThisAccount?(last.pendingBase||last.data):blank;
  if(fromThisAccount&&(remote.revision<last.revision||
    (last.revision===remote.revision&&(last.commit!==remote.commit||!sameJournal(last.data,remote.data)))||
    (last.revision+1===remote.revision&&last.commit!==remote.previous)))throw syncFault('outdated');
  if(!remote)return {data:journalCopy(local),conflicts:[],whole:false};
  if(sameJournal(local,remote.data))return {data:remote.data,conflicts:[],whole:false};
  return mergeJournal(prior,local,remote.data,choices);
}
// The sign-in button explains that sync starts on success. Never choose
// between different non-empty, unrelated journals or accounts implicitly.
function canStartSync(review){
  const {current,last,before,view}=review;
  if(view.conflicts.length||(last&&last.account!==current?.account))return false;
  return !current||!!last||sameJournal(before,current.data)||sameJournal(before,makeState())||
    sameJournal(current.data,makeState());
}
function accountSession({remote,cache,getLocal,applyLocal,ready,canApply=()=>true}){
  let connected=null,epoch=0,busy=false,head=null;
  const snapshot=()=>journalCopy(getLocal());
  function assertEpoch(active){if(active!==epoch)throw syncFault('cancel');}
  function checkCurrent(active,before,background=false){
    assertEpoch(active);
    if(!ready(background)||!sameJournal(before,getLocal()))throw syncFault('changed');
  }
  async function begin({join=false,background=false}={}){
    const active=epoch;
    if(!join&&!connected)throw syncFault('expired');
    let before=snapshot();
    const last=readReceipt(await cache.get('receipt'));
    assertEpoch(active);
    if(!join&&last?.account!==connected)throw syncFault('accountChanged');
    const current=await remote.fetchHead(join?null:head);
    // If a set was logged during the read, include that latest edit in the
    // outgoing snapshot. Dialogs requiring user confirmation stay immutable.
    if(background&&!join)before=snapshot();
    checkCurrent(active,before,background);
    // Missing files, rollback, expired sessions and a new Yandex account must
    // never turn a background check into an upload or a silent reset.
    if(!join&&current?.account!==connected)throw syncFault('accountChanged');
    const view=reconcileJournal(last,before,current);
    return {active,last,before,current,view,join};
  }
  async function apply(review,choices={},mode='merge',background=false){
    const {active,last,before,current,join}=review;
    checkCurrent(active,before,background);
    if(!join&&current?.account!==connected)throw syncFault('accountChanged');
    const match=reconcileJournal(last,before,current,choices);
    if(!['merge','disk'].includes(mode)||(!current&&mode==='disk'))throw syncFault('invalid');
    const unanswered=match.conflicts.some(part=>!['local','disk'].includes(choices[JSON.stringify(part.path)]));
    if(mode==='merge'&&unanswered)return {...review,view:match};
    const next=mode==='disk'?current.data:match.data;
    const replaceLocal=!sameJournal(before,next);
    // While a user is comparing two versions either device can keep training.
    if(join||review.view.conflicts.length||mode==='disk'){
      const latest=await remote.fetchHead();
      checkCurrent(active,before);
      if((latest?.commit??null)!==(current?.commit??null)||
        (latest&&(!sameJournal(latest.data,current.data)||latest.account!==current.account)))throw syncFault('changed');
    }
    if(replaceLocal&&(join||mode==='disk'||match.conflicts.length)){
      await cache.put('backup',encodeState(getLocal()));
      checkCurrent(active,before);
    }
    const result=(!current||!sameJournal(next,current.data))?await remote.append(current,next):current;
    assertEpoch(active);
    if(!background)checkCurrent(active,before);
    // Uploading is safe while the coach is running or the planner is open.
    // Preserve the active editor/timer, and remember the local side of this
    // merge separately so later changes can still be reconciled after a restart.
    const deferred=replaceLocal&&background&&(!canApply()||!sameJournal(before,getLocal()));
    if(replaceLocal&&!deferred)applyLocal(adoptJournal(next,getLocal()));
    const pending=deferred?before:null;
    if(!last||last.commit!==result.commit||last.account!==result.account||!samePart(last.pendingBase||null,pending))
      await cache.put('receipt',encodeReceipt(result,pending));
    assertEpoch(active);
    head=result;connected=result.account;
    return {done:true,head:result,changed:replaceLocal&&!deferred,deferred,
      more:!sameJournal(getLocal(),deferred?before:next)};
  }
  async function once({join=false,review=null,choices={},mode='merge',resume=false,background=false,autoStart=false}={}){
    if(busy)throw syncFault('busy');
    busy=true;
    try{
      if(!ready(background))throw syncFault('blocked');
      if(resume){
        const last=readReceipt(await cache.get('receipt'));
        if(!last)throw syncFault('expired');
        connected=last.account;
      }
      if(review)return await apply(review,choices,mode);
      for(let attempt=0;attempt<2;attempt++){
        try{
          const check=await begin({join,background});
          if(check.view.conflicts.length||(join&&(!autoStart||!canStartSync(check))))return check;
          return await apply(check,{},'merge',background);
        }catch(err){if(err.syncKind!=='race'||join||attempt>0)throw err;}
      }
    }finally{busy=false;}
  }
  function disconnect(){epoch++;connected=null;head=null;}
  return {once,disconnect,get active(){return connected;},get busy(){return busy;}};
}
