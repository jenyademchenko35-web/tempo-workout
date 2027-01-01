// Training tools use the same journal, editor and day picker as the regular plan.
// Opening a template or a recorded set never changes a saved training day.
let starterKind='home',starterDrafts=null,historyView=null,goalView=null;

function updateStartHint(day){
  $('start-hint').hidden=day.key!==today||day.off||milestones().activeDays>0||Object.keys(state.rules).length>0;
}
function syncStepper(field){
  const n=field.valueAsNumber;
  for(const button of $$('[data-step-for="'+field.id+'"]')){
    button.disabled=Number.isFinite(n)&&(Number(button.dataset.amount)<0?n<=Number(field.min):n>=Number(field.max));
  }
}
function openStarter(){
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  starterDrafts={home:starterPlan('home'),gym:starterPlan('gym'),custom:starterPlan('custom')};
  $('starter-warning').hidden=!draft?.changed;
  drawStarter('home');openPanel('starter');
}
function readStarter(){
  const plan=starterDrafts[starterKind];
  plan.rounds=$('starter-rounds').valueAsNumber;
  plan.rest=$('starter-rest').valueAsNumber;
  for(const input of $$('#starter-moves input'))plan.items[Number(input.dataset.index)].qty=input.valueAsNumber;
  return plan;
}
function drawStarter(kind){
  starterKind=kind;
  const plan=starterDrafts[kind],custom=kind==='custom';
  for(const button of $$('[data-starter]'))button.setAttribute('aria-pressed',String(button.dataset.starter===kind));
  $('starter-moves').replaceChildren(...plan.items.map((item,i)=>{
    const meta=defaults[item.id];
    const row=make('label','starter-move');
    const input=make('input');
    input.type='number';input.min='1';input.max=String(qtyMax(meta.unit));input.step='1';
    input.inputMode='numeric';input.required=true;input.dataset.index=i;input.value=Number.isNaN(item.qty)?'':item.qty;
    labelButton(input,meta.name+' · '+t('repsSet'));
    row.append(exerciseArt(meta.art),make('span','',meta.name),input);
    return row;
  }));
  $('starter-fields').hidden=custom;
  $('starter-tip').textContent=t(custom?'customHint':'roundHelp');
  $('start-plan').querySelector('span').textContent=t(custom?'addMove':'openInPlan');
  for(const key of ['rounds','rest']){
    const field=$('starter-'+key);
    field.value=Number.isNaN(plan[key])?'':plan[key];
    syncStepper(field);
  }
  message($('starter-error'),'');
}
function useStarter(){
  if(!starterDrafts||!$('starter').open)return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const plan=readStarter();
  for(const field of $$('#starter input')){
    if(!field.validity.valid){
      const label=field.id==='starter-rounds'?t('invalidRounds'):field.id==='starter-rest'?t('invalidRest'):t('badQty',{max:field.max});
      message($('starter-error'),label);field.focus();return;
    }
  }
  const day=currentView==='plan'&&draft?draft.day:weekIndex(today);
  draft={day,plan:copy(plan),custom:copy(state.custom),changed:true};
  arranging=false;
  $('starter').close();
  changeView('plan');
  if(!plan.items.length)openLibrary();
  else notify(t('chooseAfterImport'));
}

function goalCaption(goal){
  if(!goal)return t('setWeeklyGoal');
  const parts=goal.items.map(item=>number(item.value)+'\u00a0/\u00a0'+(item.key==='days'?daysLabel(item.target):setsLabel(item.target)));
  return (goal.achieved?'✓ ':'')+parts.join(' · ');
}
function drawGoalBrief(){
  const {goal,start,end}=goalProgress(today);
  const button=$('open-goals');
  const range=recapDates({start,end});
  const earlierWeek=period==='week'&&mondayOf(periodFocus)!==start;
  $('goal-brief').textContent=(earlierWeek?range+' · ':'')+goalCaption(goal);
  button.classList.toggle('achieved',!!goal?.achieved);
  iconTo(button.querySelector('.recap-icon'),goal?.achieved?'check':'target');
  button.title=t('goalWeek')+' · '+range;
}
function openGoal(){
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  goalView=goalProgress(today);
  const rule=weeklyGoalFor(today);
  $('goal-days').value=rule?.days??3;
  $('goal-sets').value=rule?.sets??0;
  for(const b of $$('#goal-dialog [data-step-for]')){
    const subject=b.dataset.stepFor==='goal-days'?'activeDays':'sets';
    labelButton(b,t(Number(b.dataset.amount)>0?'more':'less')+' · '+t(subject));
  }
  $('clear-goal').hidden=!rule;
  previewGoal();openPanel('goal-dialog');
}
function readGoal(){
  const days=$('goal-days').valueAsNumber,sets=$('goal-sets').valueAsNumber;
  return whole(days,7,0)&&whole(sets,7*MAX_ITEMS*MAX_ROUNDS,0)?{days,sets}:null;
}
function previewGoal(){
  if(!goalView)return;
  const value=readGoal(),{total,start,end}=goalView;
  const goal=assessGoal(value,total);
  const root=$('goal-preview');
  root.replaceChildren(make('small','',recapDates({start,end})));
  for(const field of [$('goal-days'),$('goal-sets')])syncStepper(field);
  for(const item of goal?.items||[]){
    const title=t(item.key==='days'?'activeDays':'sets');
    const caption=make('div','goal-line');
    caption.append(make('span','',title),make('strong','',number(item.value)+' / '+number(item.target)));
    const meter=make('progress');
    meter.max=item.target;meter.value=Math.min(item.value,item.target);
    meter.setAttribute('aria-label',title);
    root.append(caption,meter);
  }
  if(goal?.achieved)root.append(make('b','goal-won','✓ '+t('goalDone')));
  else if(!goal)root.append(make('div','goal-line',t(value?'setWeeklyGoal':'goalBounds')));
  message($('goal-error'),'');
  $('save-goal').disabled=!goal;
}
function saveGoal(clear=false){
  if(!goalView||!$('goal-dialog').open)return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay()||goalView.start!==mondayOf(today))return;
  const value=clear?{days:0,sets:0}:readGoal();
  if(!value||(!clear&&!value.days&&!value.sets))return;
  const previous=state;
  state=changeGoal(state,today,value.days,value.sets);
  if(!persist()){
    state=previous;invalidateSummary();message($('goal-error'),t('saveError'));return;
  }
  $('goal-dialog').close();drawGoalBrief();
  notify(t(clear?'goalCleared':'goalSaved'));
}

// Exercise history stays read-only until the user explicitly opens a draft.
function openMoveHistory(id,anchor=today){
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const journal=milestones();
  const ids=new Set([...(id?[id]:[]),...Object.keys(journal.best),...stats(today).items.map(i=>i.id),
    ...Object.keys(state.custom),...Object.keys(defaults)]);
  const pick=$('history-exercise');
  pick.replaceChildren(...[...ids].map(key=>{
    const option=make('option','',namesOf(key).name);option.value=key;return option;
  }));
  pick.value=id||pick.options[0].value;
  chooseHistory(pick.value,anchor);
  openPanel('exercise-history');
}
function chooseHistory(id,anchor=today){
  const meta=namesOf(id);
  const sessions=exerciseSessions(id);
  $('history-art').replaceChildren(exerciseArt(meta.art));
  message($('history-error'),'');
  $('history-empty').hidden=!!sessions.length;
  $('history-data').hidden=!sessions.length;
  historyView=null;
  if(!sessions.length)return;
  let index=sessions.length-1;
  while(index>0&&sessions[index].date>anchor)index--;
  const fields=[['amount',t('dailyTotal')],['best',t('bestSet')]];
  if(sessions.some(s=>s.peak!==null))fields.unshift(['peak',t('maxLoad')],['volume',t('volume')]);
  $('history-field').replaceChildren(...fields.map(([key,label])=>{
    const option=make('option','',label);option.value=key;return option;
  }));
  historyView={sessions,index,id,unit:meta.unit};
  setHistoryField(sessions[index].peak!==null?'peak':'amount');
}
function setHistoryField(field){
  if(!historyView)return;
  $('history-field').value=field;
  historyView.field=field;
  historyView.trend=sessionRecords(historyView.sessions,field);
  drawSession(historyView.index);
}
function historyValue(n,field,unit,verbose=true){
  if(n===null)return '—';
  return field==='peak'||field==='volume'?kgLabel(n/100):qtyLabel(n,unit,verbose);
}
function signedResult(n,field,unit,verbose=false){
  if(n===null)return '—';
  if(n===0)return '=';
  return (n>0?'+':'−')+historyValue(Math.abs(n),field,unit,verbose);
}
function drawRecordChart(){
  const {trend,field,unit,index}=historyView;
  const root=$('history-plot'),total=trend.length,count=Math.min(7,total);
  const offset=clamp(index-Math.floor(count/2),0,total-count);
  const shown=trend.slice(offset,offset+count);
  const peak=Math.max(1,...shown.map(point=>point.best??0));
  const short=new Intl.DateTimeFormat(tag,{day:'2-digit',month:'2-digit'});
  const paths=[];
  // The step line keeps the record from earlier pages, including when a
  // session has no logged weight. A missing measurement is never a zero.
  const children=shown.map(({key,value,best,improved},i)=>{
    const idx=offset+i,button=make('button','history-point');
    button.dataset.idx=idx;button.setAttribute('aria-pressed',String(idx===index));
    labelButton(button,dateOnly(key,false,true)+' · '+historyValue(value,field,unit)+(improved?' · '+t('recordLine'):''));
    const slot=make('span','record-rail');
    const fill=make('span','record-fill');
    if(value!==null)fill.style.height=Math.max(2,value*100/peak)+'%';
    else fill.classList.add('no-value');
    slot.append(fill);
    if(best!==null){
      const x=(i+.5)*100/count,y=100-best*100/peak;
      if(!paths.length)paths.push('M'+(i*100/count)+' '+y);
      paths.push('H'+x,'V'+y);
      if(i===count-1)paths.push('H100');
      if(improved){
        const node=make('i');node.style.bottom=(100-y)+'%';slot.append(node);
      }
    }
    const caption=short.format(asDate(key)).replace(/[.\/]$/,'');
    button.append(slot,make('span','record-date',caption));
    button.addEventListener('click',()=>{
      drawSession(idx);
      root.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    });
    return button;
  });
  root.style.setProperty('--points',count);
  const ns='http://www.w3.org/2000/svg',line=document.createElementNS(ns,'svg');
  line.setAttribute('viewBox','0 0 100 100');line.setAttribute('preserveAspectRatio','none');
  line.setAttribute('aria-hidden','true');
  const path=document.createElementNS(ns,'path');
  path.setAttribute('d',paths.join(' '));path.setAttribute('vector-effect','non-scaling-stroke');
  line.append(path);
  root.replaceChildren(...children,line);
}
function drawSetComparison(current,prior){
  $('set-comparison').closest('table').classList.toggle('unpaired',!prior);
  $('before-heading').textContent=prior?dateOnly(prior.date,true,prior.date.slice(0,4)!==current.date.slice(0,4)):t('weekBefore');
  $('now-heading').textContent=dateOnly(current.date,true);
  const format=set=>set?setLabel(set.qty,current.unit,set.kg,false):'—';
  const rows=compareSets(current,prior).map(({index,old,now,qty,kg,extra})=>{
    const row=make('tr'),num=make('th','',String(index+1)+(extra?'+':''));
    num.scope='row';
    if(extra)num.title=t('extraSet');
    const delta=make('td');
    const items=[];
    if(qty!==null&&qty!==0)items.push(signedResult(qty,'amount',current.unit,true));
    if(kg!==null&&kg!==0)items.push(signedResult(kg,'peak',current.unit));
    if(items.length)delta.append(...items.map(item=>make('span','',item)));
    else delta.textContent=now&&old&&((now.kg==null)===(old.kg==null))?'=':'—';
    row.append(num,make('td','',format(old)),make('td','',format(now)),delta);
    return row;
  });
  $('set-comparison').replaceChildren(...rows);
  const notes=[];
  if(historyView.sessions.length===1)notes.push(t('firstComparison'));
  if(current.sets.length>current.planned)notes.push(t('aboveGoal',{n:current.sets.length-current.planned}));
  const tip=$('history-tip');
  tip.replaceChildren(...notes.map(note=>make('span','',note)));
  tip.hidden=!notes.length;
}
function drawSession(index){
  if(!historyView||index<0||index>=historyView.sessions.length)return;
  historyView.index=index;
  const {trend,field,unit,sessions}=historyView;
  const current=sessions[index],prior=sessions[index-1];
  const single=sessions.length===1;
  $('history-data').classList.toggle('single-session',single);
  const record=trend[trend.length-1],value=trend[index].value;
  const prev=index>0?trend[index-1].value:null;
  const best=$('history-best');
  best.querySelector('span').textContent=historyValue(record.best,field,unit,false);
  labelButton(best,t('openRecord')+' · '+historyValue(record.best,field,unit)+' · '+dateOnly(trend[record.at].key,true,true));
  $('history-value').textContent=historyValue(value,field,unit);
  const change=$('history-change');
  change.textContent=single?setsLabel(current.sets.length):value===null?t('noLoad'):prev===null?t('noBaseline'):signedResult(value-prev,field,unit,true);
  change.title=prior?t('comparedWith',{period:dateOnly(prior.date)}):'';
  change.classList.toggle('rise',prev!==null&&value!==null&&value>prev);
  $('history-volume').hidden=field!=='volume';
  $('history-older').disabled=index===0;
  $('history-newer').disabled=index===sessions.length-1;
  const day=$('history-day');
  day.replaceChildren(make('span','',dateOnly(current.date,false,true)),icon('external'));
  labelButton(day,t('openDay')+' · '+displayDay(current.date));
  if(single)$('history-plot').replaceChildren();
  else drawRecordChart();
  drawSetComparison(current,prior);
  message($('history-error'),'');
}
function openRepeatMove(){
  if(!historyView||!$('exercise-history').open)return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const {id,sessions,index}=historyView;
  const date=sessions[index].date;
  const base=draft?.changed?draft:{day:weekIndex(today),plan:regularPlan(weekIndex(today)),custom:state.custom};
  if(!base.plan.off&&base.plan.items.length>=MAX_ITEMS&&!base.plan.items.some(it=>it.id===id)){
    message($('history-error'),t('tooManyMoves'));return;
  }
  try{
    const plan=repeatExercise(date,id,base.plan,{...state,custom:base.custom});
    previewRoutine({plan,custom:base.custom,day:base.day},t('repeatExercise'),
      t('repeatMoveHint',{name:namesOf(id).name,date:dateOnly(date,true,true),day:daysFull[base.day]}));
  }catch{message($('history-error'),t('invalidPlan'));}
}

function bindTraining(){
  $('quick-plan').addEventListener('click',openStarter);
  $('start-hint').addEventListener('click',openStarter);
  for(const button of $$('[data-starter]'))button.addEventListener('click',()=>{
    readStarter();drawStarter(button.dataset.starter);
  });
  for(const button of $$('[data-step-for]'))button.addEventListener('click',()=>{
    const target=$(button.dataset.stepFor),min=Number(target.min),max=Number(target.max);
    target.value=clamp((target.valueAsNumber||0)+Number(button.dataset.amount),min,max);
    target.dispatchEvent(new Event('input',{bubbles:true}));
  });
  $('starter').addEventListener('input',event=>{
    if(event.target.id)syncStepper(event.target);
    message($('starter-error'),'');
  });
  $('start-plan').addEventListener('click',useStarter);
  $('starter-paste').addEventListener('click',()=>$('open-paste').click());
  $('open-goals').addEventListener('click',openGoal);
  $('goal-dialog').addEventListener('input',previewGoal);
  $('save-goal').addEventListener('click',()=>saveGoal());
  $('clear-goal').addEventListener('click',()=>saveGoal(true));
  $('all-move-history').addEventListener('click',()=>openMoveHistory());
  $('history-exercise').addEventListener('change',e=>chooseHistory(e.target.value));
  $('history-field').addEventListener('change',e=>setHistoryField(e.target.value));
  $('history-older').addEventListener('click',()=>drawSession(historyView.index-1));
  $('history-newer').addEventListener('click',()=>drawSession(historyView.index+1));
  $('history-best').addEventListener('click',()=>drawSession(historyView.trend[historyView.trend.length-1].at));
  $('history-day').addEventListener('click',()=>{
    if(!historyView)return;
    const key=historyView.sessions[historyView.index].date;
    $('exercise-history').close();changeView('day',{key});
  });
  $('repeat-exercise').addEventListener('click',openRepeatMove);
  for(const [id,clear] of [['starter',()=>{starterDrafts=null;}],['goal-dialog',()=>{goalView=null;}],
    ['exercise-history',()=>{historyView=null;$('set-comparison').replaceChildren();$('history-plot').replaceChildren();}]]){
    $(id).addEventListener('close',()=>{if(!$(id).open)clear();});
  }
}
