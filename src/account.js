// Guest workouts remain fully usable with no Yandex connection.
let localJournalDB=null,syncTimer=null,syncNotice='',authRequest=null;
let syncScreen='start',syncStatus='guest',syncReview=null,syncChoices={},syncChecked=null;
let syncVersion=0,diskBusy=false,hasConnection=false,keepSignedIn=false,syncRetry=0;
let nativeSyncBackup=null;
let welcomePending=false,scheduledAt=Infinity,nextSyncRequested=false,sendPending=false,incomingDeferred=false;
const isPublicTracker=location.origin===tempoOrigin&&location.pathname.startsWith('/tempo-workout/');
const isLoopbackTracker=location.origin===localOrigin;
function openLocalJournalDB(){
  if(!localJournalDB)localJournalDB=new Promise((resolve,reject)=>{
    const request=indexedDB.open('tempo.sync.v1',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('journal');
    request.onerror=request.onblocked=()=>reject(syncFault('receipt'));
    request.onsuccess=()=>resolve(request.result);
  }).catch(()=>{localJournalDB=null;throw syncFault('receipt');});
  return localJournalDB;
}
async function localSyncData(key,raw){
  if(!['receipt','backup'].includes(key))throw syncFault('receipt');
  if(nativeDisk&&macSave)return raw===undefined?diskCall('cacheGet',{key}):diskCall('cachePut',{key,raw});
  try{
    const db=await openLocalJournalDB();
    return await new Promise((resolve,reject)=>{
      const transaction=db.transaction('journal',raw===undefined?'readonly':'readwrite');
      const store=transaction.objectStore('journal');
      const request=raw===undefined?store.get(key):store.put(raw,key);
      transaction.oncomplete=()=>resolve(request.result);
      transaction.onabort=transaction.onerror=()=>reject(syncFault('receipt'));
    });
  }catch{throw syncFault('receipt');}
}
function localCanSync(){
  if(storageBlocked||session||draft?.changed||document.hidden)return false;
  if($$('dialog[open]').some(panel=>!['account','settings'].includes(panel.id)))return false;
  if(readStorage()){onDataChange();return false;}
  return !storageBlocked;
}
function replaceJournal(record){
  const before=state;
  state=record;
  if(!persist(true)){state=before;invalidateSummary();throw syncFault('receipt');}
  undoStack=[];draft=null;selectedBucket=null;
  rerender();
}
function readyForSync(background){
  if(!background)return localCanSync();
  if(storageBlocked)return false;
  // Publishing a saved set must not close the coach, reset a live timer or
  // drop an unsaved plan. Never upload stale state from a different tab.
  try{return (macSave?nativeData:localStorage.getItem(storeKey))===lastStored;}
  catch{return false;}
}
const syncSession=accountSession({remote:journalRemote(),
  cache:{get:key=>localSyncData(key),put:(key,value)=>localSyncData(key,value)},
  getLocal:()=>state,applyLocal:replaceJournal,ready:readyForSync,canApply:localCanSync});

function syncLabel(){
  if(diskBusy)return t('syncBusy');
  if(syncStatus==='error')return t('syncCheck');
  if(syncStatus==='review')return t('syncChoose');
  if(syncStatus==='pending')return t('syncPending');
  if(syncStatus==='ready')return t('syncReady');
  return t('loginYandex');
}
function updateAccountUI(){
  const onDisk=syncSession.active;
  const status=diskBusy?'busy':syncStatus;
  $('account').dataset.state=status;
  $('account-brand').dataset.state=status;
  $('settings-account').dataset.state=status;
  $('account-state').textContent=syncLabel();
  iconTo($('settings-account').querySelector('.account-avatar'),onDisk?'check':syncStatus==='review'?'restart':'person');
  $('open-settings').classList.toggle('sync-alert',['review','error'].includes(status)&&!!(onDisk||hasConnection));
  $('open-settings').classList.toggle('sync-pending',!!(sendPending||incomingDeferred));
  for(const name of ['start','code','preview','active'])$('account-'+name).hidden=name!==syncScreen;
  $('sync-working').hidden=!diskBusy;
  $('account-login').disabled=diskBusy;
  $('use-code').hidden=$('account').hasAttribute('data-welcome')||!(isPublicTracker||isLoopbackTracker||nativeDisk)||diskBusy;
  $('restart-login').disabled=diskBusy;
  $('sync-retry').hidden=diskBusy||!hasConnection||!syncNotice||syncScreen==='active';
  $('sync-now').disabled=diskBusy;
  $('sync-cancel').disabled=diskBusy;
  $('sync-use-disk').disabled=diskBusy;
  $('account-logout').disabled=diskBusy;
  $('exchange-code').disabled=diskBusy||!validAuthCode($('yandex-code').value.trim());
  $('yandex-code').disabled=diskBusy;
  $('remember-choice').hidden=!nativeDisk;
  $('remember-device').disabled=diskBusy;
  $('account-guest').hidden=!$('account').hasAttribute('data-welcome')||hasConnection;
  $('sync-duration').textContent=t(keepSignedIn?'syncRemembered':'syncSessionOnly');
  $('sync-live').textContent=syncLabel();
  $('sync-time').textContent=syncChecked?t('lastSync',{time:new Intl.DateTimeFormat(tag,
    {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(syncChecked)}):'';
  const tally=journalInfo(state);
  $('sync-tally').textContent=daysLabel(tally.days)+' · '+setsLabel(tally.sets);
  const http=/^http([45]\d\d)$/.exec(syncNotice);
  message($('sync-error'),http?t('diskHttpError',{code:http[1]}):syncNotice?t(syncNotice):'');
  if(syncReview&&syncScreen==='preview')renderComparison();
}
function offerSignIn(){
  if(!welcomePending||document.hidden)return;
  welcomePending=false;
  if(hasConnection||authRequest||syncSession.active||diskBusy||session||draft?.changed||
     document.querySelector('dialog[open]')||document.documentElement.hasAttribute('data-plan-share')||
     document.documentElement.hasAttribute('data-challenge')||storageBlocked)return;
  showAccount(true);
}
function showAccount(welcome=false){
  welcomePending=false;
  $('account').toggleAttribute('data-welcome',welcome===true);
  if(readStorage())onDataChange();
  if(refreshDay())return;
  if(syncReview&&!sameJournal(syncReview.before,state)){
    syncReview=null;syncChoices={};syncNotice='syncChanged';
    syncScreen=syncSession.active?'active':'start';
    syncStatus='pending';
  }
  $('sync-about').open=false;
  $('sync-backup').hidden=true;
  updateAccountUI();openPanel('account');
  localSyncData('backup').then(raw=>{$('sync-backup').hidden=!raw;}).catch(()=>{});
}
function syncFieldLabel(path,review){
  const [kind,key,id]=path;
  const label=code=>namesOf(code,review.before)?.name||namesOf(code,review.current.data)?.name||t('exercise');
  if(kind==='days'){
    const index=path[3];
    const total=Math.max(review.before.days[key]?.[id]?.length||0,review.current.data.days[key]?.[id]?.length||0);
    const row=index==null?'':' · '+t('setIndex',{n:index+1,total});
    return dateOnly(key,true,true)+' · '+label(id)+row;
  }
  if(kind==='rules')return dateOnly(key,true,true)+' · '+daysFull[Number(id)];
  if(kind==='weeklyGoals')return t('goalWeek')+' · '+dateOnly(key,true,true);
  if(kind==='custom')return label(key);
  if(kind==='templates')return t('myRoutines')+' · '+t(key);
  if(kind==='hero')return t('hero');
  if(kind==='equipment')return t('plateShort');
  return t('syncWhole');
}
function syncFieldText(path,v,source){
  const kind=path[0];
  if(kind==='all'){const info=journalInfo(source);return daysLabel(info.days)+' · '+setsLabel(info.sets);}
  if(v===undefined)return t('syncNoEntry');
  if(kind==='days')return (Array.isArray(v)?v:[v]).map(entry=>
    setLabel(setQty(entry),namesOf(path[2],source).unit,setWeight(entry))).join(' · ');
  if(kind==='weeklyGoals')return daysLabel(v.days)+' · '+setsLabel(v.sets);
  if(kind==='hero')return path[1]==='name'?v.name:looks.find(l=>l.id===v)?.title||t('automatic');
  if(kind==='custom')return v.name+' · '+setLabel(v.qty,v.unit,v.kg);
  if(kind==='equipment')return kgLabel(v.bar)+' · '+v.pairs.map(pair=>pair[1]+' × '+kgLabel(pair[0])).join(', ');
  if(kind==='rules'||kind==='templates'){
    const {plan,custom}=kind==='rules'?{plan:v,custom:source.custom}:unpackRoutine(v);
    if(plan.off)return t('restDay');
    return plan.items.map(it=>{
      const move=namesOf(it.id,{custom});
      return move.name+' · '+(it.targets?it.targets.map(row=>setLabel(row.qty,move.unit,row.kg,false)).join(', '):
        plan.rounds+' × '+setLabel(it.qty,move.unit,it.kg,false));
    }).join('\n')+'\n'+t('rest')+' · '+durationText(plan.rest);
  }
  return t('plan');
}
function renderComparison(){
  const {view,current,before,last}=syncReview;
  const conflict=view.conflicts.length>0;
  const switched=!!last&&last.account!==current?.account;
  const blank=sameJournal(before,makeState()),matched=!!current&&sameJournal(before,current.data);
  $('match-title').textContent=t(conflict?'syncChoose':current?'syncCompare':'firstUpload');
  $('match-summary').textContent=t(switched?'differentDisk':conflict?view.whole?'syncFullChoice':'syncPickHint':current?'reviewHint':'uploadHint');
  for(const [id,data] of [['device',before],['disk',current?.data]]){
    const info=journalInfo(data||makeState());
    $('match-'+id).textContent=data?daysLabel(info.days):t('emptyDisk');
    $('match-'+id+'-sets').textContent=data?setsLabel(info.sets):'—';
  }
  $('sync-conflicts').replaceChildren(...view.conflicts.map(part=>{
    const box=make('div','sync-conflict');
    const label=syncFieldLabel(part.path,syncReview);
    const row=make('div','choice-pair');
    row.setAttribute('role','group');row.setAttribute('aria-label',label);
    const key=JSON.stringify(part.path);
    for(const side of ['local','disk']){
      const option=make('button'),local=side==='local';
      option.type='button';option.disabled=diskBusy;
      option.setAttribute('aria-pressed',String(syncChoices[key]===side));
      option.append(make('small','',t(local?'onDevice':'onDisk')),
        make('span','',syncFieldText(part.path,part[side],local?before:current.data)));
      option.addEventListener('click',()=>{
        syncChoices[key]=side;
        for(const node of row.children)node.setAttribute('aria-pressed',String(node===option));
        $('sync-accept').disabled=!canAcceptSync();
      });
      row.append(option);
    }
    box.append(make('h4','',label),row);return box;
  }));
  $('sync-accept').textContent=t(conflict?'confirmSyncChoices':blank&&current?'downloadJournal':
    !current||matched?'enableSync':'mergeJournals');
  $('sync-accept').disabled=!canAcceptSync();
  $('sync-use-disk').hidden=!current||blank||matched||view.whole||!syncReview.join;
  $('match-notice').textContent=t(current?'syncSafeCopy':'syncNewNote');
}
function canAcceptSync(){
  return !diskBusy&&syncReview&&syncReview.view.conflicts.every(c=>syncChoices[JSON.stringify(c.path)]);
}

function stopAuthorization(){
  authRequest?.channel?.close();
  clearTimeout(authRequest?.alarm);
  if(authRequest?.popup){
    try{authRequest.popup.close();}catch{}
  }
  authRequest=null;$('yandex-code').value='';
}
function syncErrorMessage(error){
  if(/^http[45]\d\d$/.test(error?.syncKind))return error.syncKind;
  return ({expired:'syncExpired',permissions:'diskPermission',invalid:'diskUnreadable',accountChanged:'differentDisk',
    invalidCode:'invalidCode',outdated:'diskOutdated',large:'diskSpace',receipt:'syncStorage',
    blocked:'finishEditing',changed:'syncChanged',race:'syncChanged',limit:'syncLimit',
    unsupported:'syncUnsupported',exchange:'exchangeFailed',remember:'rememberFailed',
    network:'syncOffline',redirect:'diskRedirect',verify:'diskVerify',
    cancelled:'syncCancelled',cancel:'syncCancelled'})[error?.syncKind]||'syncUnexpected';
}
function clearSchedule(){
  clearTimeout(syncTimer);syncTimer=null;scheduledAt=Infinity;
}
function scheduleSync(ms=0){
  if((!syncSession.active&&!keepSignedIn)||syncReview||!hasConnection||(document.hidden&&!sendPending))return;
  const at=Date.now()+ms;
  if(syncTimer!==null&&at>=scheduledAt)return;
  clearSchedule();
  scheduledAt=at;
  syncTimer=setTimeout(()=>{
    syncTimer=null;scheduledAt=Infinity;
    if((!syncSession.active&&!keepSignedIn)||!hasConnection||syncReview)return;
    if(diskBusy){nextSyncRequested=true;return;}
    if(document.hidden&&!sendPending)return;
    if(!nativeDisk&&navigator.onLine===false){
      syncStatus='pending';updateAccountUI();scheduleSync(30000);return;
    }
    void performSync({background:true,resume:!syncSession.active&&keepSignedIn});
  },ms);
}
function dirtyJournal(){
  if((!syncSession.active&&!keepSignedIn)||!hasConnection)return;
  sendPending=true;
  syncStatus=syncReview?'review':'pending';
  updateAccountUI();
  if(diskBusy)nextSyncRequested=true;
  else scheduleSync();
}
function resetAccount(){
  syncVersion++;clearSchedule();
  nextSyncRequested=sendPending=incomingDeferred=false;
  syncSession.disconnect();stopAuthorization();
  hasConnection=false;keepSignedIn=false;
  syncChoices={};syncReview=null;syncChecked=null;
  diskBusy=false;syncStatus='guest';syncScreen='start';syncNotice='';syncRetry=0;
  $('remember-device').checked=false;
}
async function disconnectAccount(note=''){
  resetAccount();const saved=syncVersion;
  diskBusy=true;updateAccountUI();
  try{await diskCall('forget');}
  catch{note='forgetFailed';}
  if(saved!==syncVersion)return;
  syncNotice=note;diskBusy=false;updateAccountUI();
  if(note==='syncExpired'&&!$('account').open){welcomePending=true;offerSignIn();}
}
function pauseForImport(){
  if(hasConnection||authRequest||diskBusy)void disconnectAccount();
}
function syncError(err,background=false){
  if(['expired','permissions','accountChanged','outdated'].includes(err.syncKind)){
    void disconnectAccount(syncErrorMessage(err));return;
  }
  if(['changed','race'].includes(err.syncKind)){syncChoices={};syncReview=null;}
  if(hasConnection)syncScreen=syncReview?'preview':syncSession.active||keepSignedIn?'active':'start';
  syncNotice=syncErrorMessage(err);
  syncStatus=background&&err.syncKind==='blocked'?'pending':'error';
  if((syncSession.active||keepSignedIn)&&!syncReview&&
    (['network','limit','race','changed','blocked','verify'].includes(err.syncKind)||/^http5\d\d$/.test(err.syncKind))){
    syncRetry=Math.min(syncRetry+1,6);scheduleSync(Math.min(300000,5000*2**syncRetry));
  }
}
async function performSync(options={}){
  if(diskBusy||!hasConnection)return;
  const epoch=syncVersion;
  const manual=options.join||options.review?.join;
  clearSchedule();nextSyncRequested=false;
  diskBusy=true;syncNotice='';updateAccountUI();
  try{
    const result=await syncSession.once({...options,autoStart:!!options.join});
    if(epoch!==syncVersion)return;
    if(!result.done){
      syncReview=result;syncChoices={};syncScreen='preview';syncStatus='review';
      if(!$('account').open)notify(t('reviewSettings'),5000);
      else $('account').scrollTop=0;
      return;
    }
    incomingDeferred=!!result.deferred;
    sendPending=result.more;
    syncStatus=sendPending||incomingDeferred?'pending':'ready';syncScreen='active';syncReview=null;syncChoices={};
    syncRetry=0;syncChecked=Date.now();
    if(manual&&nativeDisk&&$('remember-device').checked){
      try{keepSignedIn=!!await diskCall('remember');}
      catch{keepSignedIn=false;}
      if(!keepSignedIn)syncNotice='rememberFailed';
    }
    if(epoch!==syncVersion)return;
    if(result.changed&&!$('account').open)notify(t('syncUpdated'));
    if((incomingDeferred&&nextSyncRequested)||(!incomingDeferred&&!sameJournal(state,result.head.data)))sendPending=true;
    if(sendPending){syncStatus='pending';scheduleSync();}
    else if(incomingDeferred)scheduleSync(15000);
    else scheduleSync(75000);
    if($('account').open)localSyncData('backup').then(raw=>{$('sync-backup').hidden=!raw;}).catch(()=>{});
  }catch(err){
    if(epoch===syncVersion)syncError(err,options.background);
  }finally{
    if(epoch===syncVersion){
      diskBusy=false;updateAccountUI();
      if(nextSyncRequested&&!syncReview&&syncStatus!=='error'&&sendPending)scheduleSync();
      nextSyncRequested=false;
    }
  }
}
function queueAuthorizationReply(reply,nonce){
  const req=authRequest;
  if(!req||req.manual||req.nonce!==nonce||!$('account').open||req.redeeming||req.reply)return;
  req.reply=reply;
  finishAuthorizationReturn();
}
function nativeAuthorizationReturn(nonce,allowed){
  if(!nativeDisk||authRequest?.redirect!==nativeReturn)return;
  queueAuthorizationReply(allowed?{native:true}:{error:true},nonce);
}
function finishAuthorizationReturn(){
  const req=authRequest;
  if(!req?.reply||diskBusy||req.redeeming||document.hidden||!$('account').open)return;
  if(req.reply.error){
    stopAuthorization();syncScreen='start';syncNotice='syncCancelled';updateAccountUI();return;
  }
  req.redeeming=true;
  void redeemCode(req.reply.native?null:req.reply.code);
}
async function startAuthorization(manual=!(nativeDisk||isPublicTracker||isLoopbackTracker)){
  if(diskBusy)return;
  if(!localCanSync()){syncNotice=storageBlocked?'syncStorage':'finishEditing';updateAccountUI();return;}
  if(navigator.onLine===false&&!nativeDisk){syncNotice='syncOffline';updateAccountUI();return;}
  const epoch=++syncVersion;
  stopAuthorization();syncReview=null;syncChoices={};syncNotice='';
  const popup=nativeDisk?null:window.open('about:blank','_blank');
  if(!nativeDisk&&!popup){syncNotice='allowPopup';updateAccountUI();return;}
  diskBusy=true;updateAccountUI();
  try{
    if(hasConnection){await diskCall('forget');hasConnection=false;}
    const req=await prepareAuthorization(manual,nativeDisk?nativeReturn:isLoopbackTracker?localReturn:authReturn);
    if(epoch!==syncVersion||!$('account').open){popup?.close();return;}
    req.popup=popup;authRequest=req;
    req.alarm=setTimeout(()=>{
      if(authRequest!==req||req.redeeming||diskBusy)return;
      stopAuthorization();syncScreen='start';syncNotice='invalidCode';updateAccountUI();
    },600000);
    if(nativeDisk)await diskCall('launch',{url:req.url});
    else{
      if(manual)popup.opener=null;
      else if('BroadcastChannel' in window){
        req.channel=new BroadcastChannel('tempo.auth.'+req.nonce);
        req.channel.onmessage=event=>{
          if(event.origin!==location.origin||event.data?.channel!=='tempo.auth.v1'||event.data.state!==req.nonce)return;
          queueAuthorizationReply(event.data,req.nonce);
        };
      }
      popup.location.replace(req.url);
    }
    if(epoch!==syncVersion)return;
    $('code-form').hidden=!manual;
    $('manual-tip').hidden=!manual;
    $('return-tip').hidden=manual;
    $('restart-login').textContent=t(manual?'newYandexCode':'loginCodeInstead');
    syncScreen='code';
  }catch(err){
    if(epoch===syncVersion){
      stopAuthorization();popup?.close();syncScreen='start';
      syncNotice=syncErrorMessage(err);
    }
  }finally{if(epoch===syncVersion){diskBusy=false;updateAccountUI();finishAuthorizationReturn();}}
}
async function redeemCode(code){
  if(!authRequest||diskBusy||!$('account').open)return;
  const fromNative=code===null&&nativeDisk&&authRequest.redirect===nativeReturn&&authRequest.reply?.native;
  if(!fromNative&&!validAuthCode(code)){syncNotice='invalidCode';updateAccountUI();return;}
  if(authRequest.expires<Date.now()){syncNotice='invalidCode';updateAccountUI();return;}
  const {verifier}=authRequest,epoch=syncVersion;
  $('yandex-code').value='';
  diskBusy=true;syncNotice='';updateAccountUI();
  try{
    await diskCall('exchange',fromNative?{nonce:authRequest.nonce,verifier}:{code,verifier});
    if(epoch!==syncVersion)return;
    stopAuthorization();hasConnection=true;syncScreen='start';
    diskBusy=false;await performSync({join:true});
  }catch(err){
    if(epoch===syncVersion){
      if(!authRequest?.manual){stopAuthorization();syncScreen='start';}
      syncNotice=syncErrorMessage(err);
    }
  }finally{if(epoch===syncVersion){diskBusy=false;updateAccountUI();}}
}
async function resumeAccount(){
  if(!nativeDisk||hasConnection||diskBusy||syncVersion!==0)return;
  const epoch=syncVersion;
  try{
    if(!await diskCall('resume')||epoch!==syncVersion)return;
    keepSignedIn=true;hasConnection=true;syncScreen='active';
    await performSync({resume:true,background:true});
  }catch{if(epoch===syncVersion){syncNotice='rememberFailed';updateAccountUI();}}
  finally{
    if(epoch===syncVersion&&!hasConnection){welcomePending=true;offerSignIn();}
  }
}
function bindAccount(){
  journalSaved=dirtyJournal;
  $('settings-account').addEventListener('click',()=>showAccount(false));
  $('account-login').addEventListener('click',()=>startAuthorization());
  $('use-code').addEventListener('click',()=>startAuthorization(true));
  $('restart-login').addEventListener('click',()=>startAuthorization(true));
  $('yandex-code').addEventListener('input',e=>{
    $('exchange-code').disabled=diskBusy||!validAuthCode(e.target.value.trim());
  });
  $('code-form').addEventListener('submit',event=>{
    event.preventDefault();
    if(authRequest?.manual)void redeemCode($('yandex-code').value.trim());
  });
  addEventListener('message',event=>{
    const reply=authMessage(event,authRequest);
    if(!reply||!$('account').open)return;
    queueAuthorizationReply(reply,authRequest.nonce);
  });
  addEventListener('focus',finishAuthorizationReturn);
  document.addEventListener('visibilitychange',finishAuthorizationReturn);
  $('sync-accept').addEventListener('click',()=>{
    if(canAcceptSync())void performSync({review:syncReview,choices:syncChoices});
  });
  $('sync-use-disk').addEventListener('click',()=>{
    if(syncReview?.current&&!diskBusy)openPanel('sync-replace');
  });
  $('sync-replace-yes').addEventListener('click',()=>{
    if(!$('sync-replace').open||!syncReview?.current||diskBusy)return;
    $('sync-replace').close();
    void performSync({review:syncReview,mode:'disk'});
  });
  $('sync-retry').addEventListener('click',()=>performSync({join:!syncSession.active}));
  $('sync-now').addEventListener('click',()=>performSync({resume:!syncSession.active&&keepSignedIn}));
  for(const id of ['account-logout','sync-cancel'])$(id).addEventListener('click',async()=>{
    await disconnectAccount();if(!syncNotice)notify(t('syncSignedOut'));
  });
  $('account').addEventListener('close',()=>{
    if($('account').open)return;
    $('yandex-code').value='';
    if(authRequest||(hasConnection&&!syncSession.active&&!keepSignedIn&&!diskBusy))void disconnectAccount();
    else if(syncSession.active||keepSignedIn)scheduleSync(syncStatus==='pending'?0:75000);
  });
  $('sync-backup').addEventListener('click',async()=>{
    try{
      const backup=decode(await localSyncData('backup'));
      if(nativeSyncBackup)nativeSyncBackup(encodeState(backup,2));
      else exportJournal(backup);
    }catch{syncNotice='syncStorage';updateAccountUI();}
  });
  addEventListener('online',()=>scheduleSync());
  addEventListener('focus',()=>{offerSignIn();scheduleSync();});
  addEventListener('storage',e=>{if(e.key===storeKey)scheduleSync();});
  document.addEventListener('close',()=>{
    if(incomingDeferred&&!document.hidden&&localCanSync())scheduleSync();
  },true);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(!sendPending)clearSchedule();}
    else{offerSignIn();scheduleSync();}
  });
  updateAccountUI();
  if(!$('android-about')&&!macSave){
    queueMicrotask(()=>{if(!nativeDisk){welcomePending=true;offerSignIn();}});
  }
}
