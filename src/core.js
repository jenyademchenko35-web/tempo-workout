const storeKey='temp.workout.v2';
const macSave=window.webkit?.messageHandlers?.tempoSave;
let nativeData=window.tempoSeed??null;
let lastStored=null, storageBlocked=false, outgoingNotice=0;
let journalSaved=()=>{};
function icon(name){
  const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
  el.setAttribute('class','icon');el.setAttribute('aria-hidden','true');
  el.setAttribute('focusable','false');
  const use=document.createElementNS(el.namespaceURI,'use');
  use.setAttribute('href','#i-'+name);
  el.append(use);
  return el;
}
function iconTo(btn,name){
  btn.querySelector('use')?.setAttribute('href','#i-'+name);
}
function exerciseArt(art){
  return $('art-'+art).content.firstElementChild.cloneNode(true);
}
function labelButton(el,name){el.setAttribute('aria-label',name);el.title=name;}
function notify(text,millis=3000){
  clearTimeout(outgoingNotice);
  $('snack').textContent=text;
  $('snack').hidden=false;
  outgoingNotice=setTimeout(()=>{$('snack').hidden=true;},millis);
}
function message(el,text){el.textContent=text;el.hidden=!text;}
function openPanel(id){
  const el=$(id);
  if(!el.open)el.showModal();
  el.scrollTop=0;
}
function animate(el,name='pulse'){
  if(!el)return;
  el.classList.remove(name);void el.offsetWidth;el.classList.add(name);
}
function storageIssue(readError=false){
  storageBlocked=true;
  $('storage-warning').dataset.reason=readError?'read':'write';
  message($('storage-warning'),t(readError?'readError':'saveError'));
}
function readStorage(){
  if(storageBlocked)return false;
  let raw;
  try {raw=macSave?nativeData:localStorage.getItem(storeKey);}
  catch{storageIssue();return false;}
  if(raw===lastStored)return false;
  try{
    state=raw===null?makeState():decode(raw);
    lastStored=raw;undoStack=[];invalidateSummary();
    return true;
  }catch{storageIssue(true);return false;}
}
function persist(fromDisk=false){
  invalidateSummary();
  if(storageBlocked)return false;
  try{
    const raw=encodeState(state);
    if(macSave){macSave.postMessage(raw);nativeData=raw;}
    else localStorage.setItem(storeKey,raw);
    lastStored=raw;
    if(!fromDisk)queueMicrotask(journalSaved);
    return true;
  }catch{storageIssue();return false;}
}
if(macSave){
  document.documentElement.classList.add('mac');
  $('location-note').textContent=t('macNote');
  if(window.tempoReadError)storageIssue(true);
  addEventListener('tempo-save-error',()=>storageIssue());
}
readStorage();
if(!macSave && !lastStored && !storageBlocked){
  try{
    const original=localStorage.getItem('temp.workout.v1');
    if(original){state=classic(original);persist();}
  }catch{ /* A separate first-generation app may be unavailable in this browser. */ }
}

function simpleDayButton(key,inWeek=false){
  const day=make('button'), result=stats(key);
  const title=displayDay(key);
  const progress=result.off?', '+t('off'):result.finished?', '+t('complete'):result.percent?', '+t('dayPercent',{n:result.percent}):'';
  day.type='button';day.dataset.day=key;
  day.setAttribute(inWeek?'aria-description':'aria-label',title+progress);
  day.title=title+progress;
  if(key===today)day.setAttribute('aria-current','date');
  if(key>today||key<firstDay)day.disabled=true;
  if(result.finished)day.classList.add('full');
  else if(result.percent)day.classList.add('some');
  else if(result.off)day.classList.add('rest-day');
  const num=Number(key.slice(-2));
  if(inWeek){
    day.classList.add('week-day');
    day.setAttribute('aria-pressed',String(key===selected));
    day.append(make('small','',shortWeek[weekIndex(key)]),' ',make('b','',num));
  }else day.textContent=num;
  return day;
}
function segments(el,fractions,now,max,label){
  const n=fractions.length;
  if(el.childElementCount!==n){
    el.replaceChildren(...Array.from({length:n},()=>make('i')));
    el.classList.toggle('dense',n>7);
    el.classList.toggle('narrow',n>13);
  }
  Array.from(el.children).forEach((part,i)=>part.style.setProperty('--fraction',String(fractions[i])));
  el.setAttribute('aria-valuemax',String(max||1));
  el.setAttribute('aria-valuenow',String(now));
  el.setAttribute('aria-valuetext',label);
}
function drawHeading(){
  $('day-heading').textContent=selected===today?t('today'):selected===shift(today,-1)?t('yesterday'):t('workout');
  $('go-today').hidden=selected===today;
  document.querySelector('.date-block').classList.toggle('past',selected!==today);
  $('full-date').dateTime=selected;
  $('full-date').textContent=displayDay(selected,selected.slice(0,4)!==today.slice(0,4));
  const focused=$('week').contains(document.activeElement)?document.activeElement.dataset.day:'';
  const monday=mondayOf(selected);
  $('week').replaceChildren(...Array.from({length:7},(_,i)=>simpleDayButton(shift(monday,i),true)));
  if(focused)$('week').querySelector('[data-day="'+focused+'"]')?.focus({preventScroll:true});
}
function cardFor(it){
  const box=make('div');
  box.innerHTML=$('card-template').innerHTML.replaceAll('@@',it.id);
  const card=box.firstElementChild;
  card.querySelector('.exercise-top').append(exerciseArt(it.art));
  const detail=make('button','move-history');
  detail.type='button';detail.id=it.id+'-history';
  detail.append(make('span','',it.name),icon('chart'));
  detail.setAttribute('aria-haspopup','dialog');
  labelButton(detail,t('moveHistory')+' · '+it.name);
  detail.addEventListener('click',()=>openMoveHistory(it.id,selected));
  card.querySelector('h2').append(detail);
  card.querySelector('.segments').setAttribute('aria-label',it.name);
  card.dataset.key=it.id;
  card.querySelector('.subtract').addEventListener('click',()=>mark(it.id,-1));
  card.querySelector('.add').addEventListener('click',()=>startLog(it.id));
  card.querySelector('.add-extra').addEventListener('click',()=>openSetLog(it.id,'extra'));
  card.querySelector('.edit-sets').addEventListener('click',()=>openSetLog(it.id));
  card.querySelector('.logged-load').addEventListener('click',()=>openSetLog(it.id,'history'));
  return card;
}
function drawCards(day){
  const sig=lang+JSON.stringify(day.items.map(it=>[it.id,it.name,it.art]));
  if($('exercises').dataset.structure!==sig){
    $('exercises').dataset.structure=sig;
    $('exercises').replaceChildren(...day.items.map(cardFor));
  }
  $('exercises').hidden=day.off;
  $('exercises').classList.toggle('solo',day.items.length===1);
  for(const item of day.items){
    const {id,n,qty,unit,amount,limit,row}=item;
    const complete=n>=item.goalN,mixed=row.some(value=>value!==qty),qtyText=unit==='s'?qty+' '+t('sec'):qty;
    $(id+'-caption').textContent=mixed
      ? complete?setsLabel(n)+' · '+t('done'):t('setsLeft',{sets:setsLabel(item.goalN-n),qty:qtyText})
      : t('setsOf',{sets:setsLabel(item.goalN),qty:qtyText});
    if(item.targets){
      $(id+'-caption').textContent=complete?setsLabel(n)+' · '+t('done'):
        t('setIndex',{n:n+1,total:item.goalN})+' · '+setLabel(qty,unit,item.kg);
    }else if(item.kg!=null)$(id+'-caption').textContent+=' · '+kgLabel(item.kg);
    if(item.extra)$(id+'-caption').textContent=setsLabel(n)+' · '+t('aboveGoal',{n:item.extra});
    labelButton($(id+'-sets'),item.name+' · '+$(id+'-caption').textContent+' · '+t('editSets'));
    const logged=$(id+'-load');
    logged.hidden=!(item.hasLoads||item.trackWeight&&n);
    if(!logged.hidden){
      const last=setLabel(row[n-1],unit,item.loads[n-1]),summary=make('span','load-summary');
      const vary=item.hasLoads&&item.loads.every(v=>v!=null)&&new Set(item.loads).size>1;
      const list=item.loads.map(v=>v==null?'—':number(v));
      const progression=(list.length>5?[list[0],'…',...list.slice(-3)]:list).join(' → ')+' '+t('kg');
      summary.append(make('strong','',vary?progression:t('lastSetLogged')+' · '+last));
      if(item.hasLoads)summary.append(make('span','',t('volume')+' · '+kgLabel(item.volume/100)));
      logged.replaceChildren(summary,icon('next'));
      labelButton(logged,item.name+' · '+t('editSets')+' · '+Array.from(summary.children,part=>part.textContent).join(', '));
    }
    const displayed=val=>unit==='s' && limit>=600 ? timeText(val):String(val);
    const v=displayed(amount),goal=displayed(limit);
    $(id+'-count').textContent=v;
    $(id+'-limit').textContent=goal+(unit==='s' && limit<600?' '+t('sec'):'');
    const length=v.length+goal.length+(unit==='s'&&limit<600?1:0);
    const totals=$(id+'-count').parentElement;
    totals.classList.toggle('long',length>6);
    totals.classList.toggle('longer',length>8);
    totals.classList.toggle('extra',length>10);
    $(id+'-card').classList.toggle('wide-numbers',length>6||qty>99||unit==='s');
    $(id+'-card').classList.toggle('timed-card',unit==='s');
    const minus=$(id+'-minus'),plus=$(id+'-plus');
    minus.disabled=n===0;
    labelButton(minus,item.name+', '+t('removeSet')+(n?' ('+setLabel(row[n-1],unit,item.loads[n-1],false)+')':''));
    const extra=$(id+'-extra');
    extra.hidden=!complete||n>=MAX_ROUNDS;
    extra.querySelector('span').textContent=t('oneMore');
    labelButton(extra,item.name+' · '+t('extraSet'));
    plus.disabled=complete;plus.hidden=!extra.hidden;
    iconTo(plus,complete?'check':'plus');
    plus.querySelector('span').textContent=complete?'':unit==='s'&&qty>=600?timeText(qty):qtyText;
    labelButton(plus,item.name+', '+(complete?t('complete'):t('addSet')+', '+setLabel(qty,unit,item.kg)));
    const label=t('setIndex',{n:item.inPlan,total:item.goalN})+', '+fractionText(qtyLabel(amount,unit),qtyLabel(limit,unit))+
      (item.extra?', '+t('aboveGoal',{n:item.extra}):'');
    const asSets=!!item.targets||item.trackWeight||!!item.extra;
    segments($(id+'-segments'),Array.from({length:item.goalN},(_,i)=>i<n?1:0),asSets?item.inPlan:amount,asSets?item.goalN:limit,label);
  }
}
function scoreText(day){
  return day.off?t('restDay'):(t('roundIndex',{n:day.done,total:day.n})+'. '+day.items.map(it=>it.name+' '+fractionText(qtyLabel(it.amount,it.unit),qtyLabel(it.limit,it.unit))).join('. ')+'.');
}
function draw(){
  drawHeading();
  const day=stats(selected),uneven=day.items.some(it=>it.goalN>day.done&&it.n>day.done);
  const hero=$('hero');
  hero.classList.toggle('complete',day.finished);
  hero.classList.toggle('off',day.off);
  $('goal-name').textContent=day.off?t('offTitle'):day.finished?t('great'):t('dayProgress');
  iconTo(document.querySelector('.goal-name'),day.off?'rest':day.finished?'star':'target');
  $('day-off').hidden=!day.off;
  $('off-to-plan').hidden=selected!==today;
  for(const id of ['big-score','day-meter','day-actions'])$(id).hidden=day.off;
  $('rounds-done').textContent=day.done;
  $('rounds-goal').textContent=day.n;
  $('rounds-unit').textContent=roundWord(day.n);
  $('big-score').classList.toggle('double',day.n>9);
  $('percentage').textContent=day.percent+'%';
  segments($('all-segments'),Array.from({length:day.n},(_,i)=>day.items.filter(it=>it.inPlan>i).length/day.items.filter(it=>it.goalN>i).length),day.percent,100,day.percent+'%. '+scoreText(day));
  $('add-round').disabled=day.finished||day.off;
  $('round-text').textContent=day.finished?t('planDone'):uneven?t('finishRound'):t('logRound');
  const desc=day.finished?t('allDone'):day.pending.map(it=>it.name+' · '+setLabel(it.qty,it.unit,it.kg)).join(', ');
  $('add-round').title=desc;
  $('add-round').setAttribute('aria-description',desc);
  $('undo').hidden=undoStack.length===0;
  $('start-workout').hidden=selected!==today;
  $('repeat-day').hidden=selected>=today||!day.sets;
  const toProfile=day.finished;
  iconTo($('start-workout'),toProfile?'star':'play');
  $('start-label').textContent=toProfile?t('rewards'):session && session.day===today?t('resume'):t('workout');
  $('start-workout').title=toProfile?t('heroAwards'):t('guided');
  $('start-workout').setAttribute('aria-haspopup',String(!toProfile));
  drawRunner($('day-hero'),milestones().look);
  drawCards(day);
  updateStartHint(day);
  const promoButton=$('day-challenge');
  const winter=featuredReward(today)==='newyear';
  promoButton.classList.toggle('winter',winter);
  iconTo(promoButton,winter?'snow':'bolt');
  promoButton.classList.toggle('achieved',!!milestones().week.earned);
  labelButton(promoButton,t('inviteIntro')+' · '+milestones().week.completed.size+' / 3');
  if($('challenge').open)drawChallenge();
}
function showDay(key,announce=true){
  if(key>today||key<firstDay)return;
  if(key!==selected)undoStack=[];
  selected=key;$('hero').classList.remove('pulse');
  draw();
  if(announce)$('status').textContent=displayDay(selected)+'. '+scoreText(stats(selected));
}
function changeView(view,settings={}){
  if(!['day','progress','plan','hero'].includes(view))return;
  currentView=view;
  for(const btn of $$('.tabs button[data-view]')){
    const chosen=btn.dataset.view===view;
    $('view-'+btn.dataset.view).hidden=!chosen;
    if(chosen)btn.setAttribute('aria-current','page');
    else btn.removeAttribute('aria-current');
  }
  document.title=view==='day'?t('seoTitle'):t('brand')+' — '+$('nav-'+view).textContent.trim();
  if(view==='day')showDay(settings.key||today,false);
  if(view==='progress')drawProgress();
  if(view==='plan')openPlanner(settings.weekday);
  if(view==='hero'){
    $('nav-hero').querySelector('.new-badge').hidden=true;
    drawProfile();
  }
  window.scrollTo({top:0,behavior:'instant'});
  document.querySelector('main').scrollTop=0;
  if(settings.awards)requestAnimationFrame(()=>$('trophies').scrollIntoView({block:'start'}));
}
function rerender(){
  draw();
  if(currentView==='progress')drawProgress();
  if(currentView==='hero')drawProfile();
  if(currentView==='plan')openPlanner();
  if($('history').open)drawMonth();
}
function mark(kind,step=1,fromGuide=false,actual=null){
  if(readStorage()){onDataChange();return null;}
  if(refreshDay())return null;
  if(selected>today)return null;
  const before=stats(selected);
  if(before.off)return null;
  const old=milestones();
  let next=copy(before.record);
  if(kind==='undo'){
    if(!undoStack.length)return null;
    next=undoStack.pop();
  }else{
    if(kind==='round'){
      if(before.finished)return null;
      for(const item of before.pending){
        const value=actual?actual.values[item.id]:makeSet(item.qty,item.kg);
        if(!validSet(value,item.unit))return null;
        (next[item.id]??=[]).push(value);
      }
    }else{
      const item=before.items.find(it=>it.id===kind);
      if(!item)return null;
      const row=next[kind]??=[];
      if(step<0 && row.length)row.pop();
      else if(step>0){
        const value=actual?actual.values[kind]:makeSet(item.qty,item.kg);
        if(!validSet(value,item.unit))return null;
        if(actual?.index!=null){
          if(!whole(actual.index,row.length-1,0))return null;
          row[actual.index]=value;
        }else if(row.length<item.goalN||(actual?.extra===true&&row.length<MAX_ROUNDS))row.push(value);
        else return null;
      }else return null;
      if(!row.length)delete next[kind];
    }
    undoStack.push(copy(before.record));
    if(undoStack.length>300)undoStack.shift();
  }
  if(Object.keys(next).length)state.days[selected]=next;else delete state.days[selected];
  if(before.items.some(it=>(next[it.id]?.length||0)>it.goalN))state.format='temp-5';
  if(state.format==='temp-2'&&Object.values(next).some(row=>row.some(v=>typeof v!=='number')))state.format='temp-3';
  if(!fromGuide && selected===today && session)endSession();
  persist();
  draw();
  const after=stats(selected),now=milestones();
  const fresh=awardCatalog.filter(a=>now.unlocked[a.id]&&!old.unlocked[a.id]);
  if(kind!=='undo' && step>0){
    animate($('hero'));
    const won=!old.week.earned && now.week.earned;
    if(fresh.length || old.level<now.level || won){
      $('nav-hero').querySelector('.new-badge').hidden=false;
      if(!fromGuide){
        if(won)notify(t('neonEarned'));
        else if(now.level>old.level)notify(t('newLevel',{n:now.level})+' · '+number(now.xp)+' XP');
        else notify(t('unlocked',{name:fresh[0].name})+(fresh.length>1?' '+t('moreAwards',{n:fresh.length-1}):''));
      }
    }
  }
  after.items.forEach((it,i)=>{if(it.amount!==before.items[i].amount)animate($(it.id+'-count'),'bump');});
  $('status').textContent=(kind==='undo'?t('undone')+'. ':after.finished?t('planComplete')+' ':'')+scoreText(after);
  return {before,after,old,now,fresh};
}
