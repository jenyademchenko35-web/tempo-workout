const storeKey='temp.workout.v2';
const macSave=window.webkit?.messageHandlers?.tempoSave;
let nativeData=window.tempoSeed??null;
let lastStored=null, storageBlocked=false, outgoingNotice=0;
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
  message($('storage-warning'),readError
    ? 'Не удалось прочитать файл с историей. Прежние записи не изменены. Новые можно сохранить как копию в настройках.'
    : 'Не удалось сохранить изменения. Перед закрытием сохрани копию в настройках.');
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
function persist(){
  invalidateSummary();
  if(storageBlocked)return false;
  try{
    const raw=JSON.stringify(state);
    if(macSave){macSave.postMessage(raw);nativeData=raw;}
    else localStorage.setItem(storeKey,raw);
    lastStored=raw;return true;
  }catch{storageIssue();return false;}
}
if(macSave){
  document.documentElement.classList.add('mac');
  $('location-note').textContent='История и герой хранятся на этом Mac. Сохрани копию, чтобы перенести их на другое устройство или в браузер.';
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
  const progress=result.off?', выходной':result.finished?', цель достигнута':result.percent?', выполнено '+result.percent+'%':'';
  day.type='button';day.dataset.day=key;
  day.setAttribute('aria-label',(inWeek?shortWeek[weekIndex(key)]+' '+dateOnly(key,false,true):title)+progress);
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
  $('day-heading').textContent=selected===today?'Сегодня':selected===shift(today,-1)?'Вчера':'Тренировка';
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
  card.querySelector('h2').textContent=it.name;
  card.querySelector('.segments').setAttribute('aria-label',it.name);
  card.dataset.key=it.id;
  card.querySelector('.subtract').addEventListener('click',()=>mark(it.id,-1));
  card.querySelector('.add').addEventListener('click',()=>mark(it.id,1));
  return card;
}
function drawCards(day){
  const sig=JSON.stringify(day.items.map(it=>[it.id,it.name,it.art]));
  if($('exercises').dataset.structure!==sig){
    $('exercises').dataset.structure=sig;
    $('exercises').replaceChildren(...day.items.map(cardFor));
  }
  $('exercises').hidden=day.off;
  $('exercises').classList.toggle('solo',day.items.length===1);
  for(const item of day.items){
    const {id,n,qty,unit,amount,limit,row}=item;
    const complete=n>=day.n,mixed=row.some(value=>value!==qty),qtyText=unit==='s'?qty+' с':qty;
    $(id+'-caption').textContent=mixed
      ? complete?setsLabel(n)+' · готово':'Ещё '+setsLabel(day.n-n)+' по '+qtyText
      : setsLabel(day.n)+' по '+qtyText;
    const displayed=val=>unit==='s' && limit>=600 ? timeText(val):String(val);
    const v=displayed(amount),goal=displayed(limit);
    $(id+'-count').textContent=v;
    $(id+'-limit').textContent=goal+(unit==='s' && limit<600?' с':'');
    const length=v.length+goal.length+(unit==='s'&&limit<600?1:0);
    const totals=$(id+'-count').parentElement;
    totals.classList.toggle('long',length>6);
    totals.classList.toggle('longer',length>8);
    totals.classList.toggle('extra',length>10);
    $(id+'-card').classList.toggle('wide-numbers',length>6||qty>99||unit==='s');
    $(id+'-card').classList.toggle('timed-card',unit==='s');
    const minus=$(id+'-minus'),plus=$(id+'-plus');
    minus.disabled=n===0;
    labelButton(minus,item.name+', убрать подход'+(n?' ('+qtyLabel(row[n-1],unit)+')':''));
    plus.disabled=complete;
    iconTo(plus,complete?'check':'plus');
    plus.querySelector('span').textContent=complete?'':unit==='s'&&qty>=600?timeText(qty):qtyText;
    labelButton(plus,item.name+', '+(complete?'цель достигнута':'добавить подход, '+qtyLabel(qty,unit,true)));
    const label='Подходов '+n+' из '+day.n+', '+qtyLabel(amount,unit)+' из '+qtyLabel(limit,unit);
    segments($(id+'-segments'),Array.from({length:day.n},(_,i)=>i<n?1:0),amount,limit,label);
  }
}
function scoreText(day){
  return day.off?'День отдыха':('Кругов '+day.done+' из '+day.n+'. '+day.items.map(it=>it.name+' '+qtyLabel(it.amount,it.unit)+' из '+qtyLabel(it.limit,it.unit)).join('. ')+'.');
}
function draw(){
  drawHeading();
  const day=stats(selected),uneven=day.pending.length<day.items.length;
  const hero=$('hero');
  hero.classList.toggle('complete',day.finished);
  hero.classList.toggle('off',day.off);
  $('goal-name').textContent=day.off?'Сегодня по плану':day.finished?'Отличная работа!':'Прогресс дня';
  iconTo(document.querySelector('.goal-name'),day.off?'rest':day.finished?'star':'target');
  $('day-off').hidden=!day.off;
  $('off-to-plan').hidden=selected!==today;
  for(const id of ['big-score','day-meter','day-actions'])$(id).hidden=day.off;
  $('rounds-done').textContent=day.done;
  $('rounds-goal').textContent=day.n;
  $('rounds-unit').textContent=roundWord(day.n);
  $('big-score').classList.toggle('double',day.n>9);
  $('percentage').textContent=day.percent+'%';
  segments($('all-segments'),Array.from({length:day.n},(_,i)=>day.counts.filter(n=>n>i).length/day.counts.length),day.percent,100,day.percent+'%. '+scoreText(day));
  $('add-round').disabled=day.finished||day.off;
  $('round-text').textContent=day.finished?'План выполнен':uneven?'Завершить круг':'Отметить круг';
  const desc=day.finished?'Все круги выполнены':day.pending.map(it=>it.name+' · '+qtyLabel(it.qty,it.unit,true)).join(', ');
  $('add-round').title=desc;
  $('add-round').setAttribute('aria-description',desc);
  $('undo').hidden=undoStack.length===0;
  $('start-workout').hidden=selected!==today;
  const toProfile=day.finished;
  iconTo($('start-workout'),toProfile?'star':'play');
  $('start-label').textContent=toProfile?'Награды':session && session.day===today?'Продолжить':'Тренировка';
  $('start-workout').title=toProfile?'Герой и достижения':'Тренировка по шагам с таймером отдыха';
  $('start-workout').setAttribute('aria-haspopup',String(!toProfile));
  drawRunner($('day-hero'),milestones().look);
  drawCards(day);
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
  document.title='Темп — '+$('nav-'+view).textContent.trim();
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
function mark(kind,step=1,fromGuide=false){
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
      for(const item of before.pending)(next[item.id]??=[]).push(item.qty);
    }else{
      const item=before.items.find(it=>it.id===kind);
      if(!item)return null;
      const row=next[kind]??=[];
      if(step<0 && row.length)row.pop();
      else if(step>0 && row.length<before.n)row.push(item.qty);
      else return null;
      if(!row.length)delete next[kind];
    }
    undoStack.push(copy(before.record));
    if(undoStack.length>300)undoStack.shift();
  }
  if(Object.keys(next).length)state.days[selected]=next;else delete state.days[selected];
  if(!fromGuide && selected===today && session)endSession();
  persist();
  draw();
  const after=stats(selected),now=milestones();
  const fresh=awardCatalog.filter(a=>now.unlocked[a.id]&&!old.unlocked[a.id]);
  if(kind!=='undo' && step>0){
    animate($('hero'));
    if(fresh.length || old.level<now.level){
      $('nav-hero').querySelector('.new-badge').hidden=false;
      if(!fromGuide){
        if(now.level>old.level)notify('Новый уровень '+now.level+' · '+number(now.xp)+' XP');
        else notify('Достижение «'+fresh[0].name+'»'+(fresh.length>1?' и ещё '+(fresh.length-1):''));
      }
    }
  }
  after.items.forEach((it,i)=>{if(it.amount!==before.items[i].amount)animate($(it.id+'-count'),'bump');});
  $('status').textContent=(kind==='undo'?'Отменено. ':after.finished?'План выполнен! ':'')+scoreText(after);
  return {before,after,old,now,fresh};
}
