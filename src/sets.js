// The same editor records individual sets, incomplete rounds and guided sets.
let setDraft=null;
function startLog(kind){
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const day=stats(selected);
  const items=kind==='round'?day.pending:day.items.filter(it=>it.id===kind);
  if(items.some(it=>it.trackWeight))openSetLog(kind);
  else mark(kind);
}
function openSetLog(kind,mode='single'){
  if(readStorage()){onDataChange();return;}
  if(refreshDay()||selected>today)return;
  const day=stats(selected),isRound=kind==='round';
  const items=isRound?day.pending:day.items.filter(it=>it.id===kind);
  if(!items.length||day.off)return;
  const item=items[0];
  if(mode==='extra'&&(isRound||item.n<item.goalN||item.n>=MAX_ROUNDS))return;
  const editing=!isRound&&mode!=='guide'&&mode!=='extra'&&item.n&&(item.n>=item.goalN||mode==='history');
  setDraft={day,kind,mode:isRound?'round':mode,items,index:editing?item.n-1:null,stamp:fingerprint(day)};
  $('log-date').textContent=displayDay(selected,selected.slice(0,4)!==today.slice(0,4));
  $('set-log').classList.toggle('round-log',isRound);
  renderSetLog();
  openPanel('set-log');
  revealLogChoice();
}
function logInput(item,kind,label,value){
  const wrapper=make('label','set-input'),input=make('input');
  input.id='log-'+kind+'-'+item.id;
  input.autocomplete='off';
  input.setAttribute('aria-describedby','log-error');
  if(kind==='kg'){
    input.type='text';input.inputMode='decimal';input.placeholder='—';input.value=kgInput(value);
  }else{
    input.type='number';input.inputMode='numeric';input.step='1';input.min='1';
    input.max=String(qtyMax(item.unit));input.required=true;input.value=String(value);
  }
  input.addEventListener('focus',()=>input.select());
  input.addEventListener('input',()=>{
    input.removeAttribute('aria-invalid');
    message($('log-error'),'');
  });
  wrapper.append(make('span','',label),input);
  return wrapper;
}
function renderSetLog(){
  if(!setDraft)return;
  const {items,mode,index,day}=setDraft,first=items[0],isRound=mode==='round';
  const editing=index!==null;
  const title=isRound?t('roundIndex',{n:day.done+1,total:day.n}):first.name;
  $('log-title').textContent=title;
  const extra=!isRound&&!editing&&first.n>=first.goalN;
  $('save-set').textContent=editing?t('save'):isRound?t('logRound'):t('logSet');
  message($('log-error'),'');
  const log=$('logged-sets');
  log.hidden=isRound||mode==='guide'||first.n===0;
  log.replaceChildren();
  if(!log.hidden){
    const selectSet=(i,caption)=>{
      const button=make('button','log-pick');
      button.type='button';
      button.dataset.index=i===null?'new':String(i);
      button.setAttribute('aria-pressed',String(i===index));
      if(i===null)button.append(icon('plus'));
      else button.append(make('small','',String(i+1)));
      button.append(make('span','',caption));
      button.addEventListener('click',()=>{
        if(!setDraft||i===setDraft.index)return;
        setDraft.index=i;renderSetLog();
        $('logged-sets').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
      });
      return button;
    };
    first.row.forEach((v,i)=>log.append(selectSet(i,setLabel(v,first.unit,first.loads[i]))));
    if(first.n<MAX_ROUNDS)log.append(selectSet(null,t(first.n>=first.goalN?'extraSet':'newSet')));
  }
  $('log-fields').replaceChildren(...items.map(item=>{
    const row=make('fieldset','log-row');
    const which=editing?index+1:item.n+1;
    const goal=targetAt(item,which-1);
    const hint=setLabel(goal.qty,item.unit,goal.kg);
    const above=which>item.goalN;
    const legend=make('legend','',isRound?item.name:above?t('extraNumber',{n:which}):t('setIndex',{n:which,total:item.goalN}));
    const target=make('p','log-goal',above?t('extraHint'):t('setTarget',{goal:hint}));
    const inputs=make('div','set-inputs');
    const qty=editing?item.row[index]:extra?item.row.at(-1):item.qty;
    const kg=editing?item.loads[index]:extra?item.loads.at(-1):item.targets?item.kg:(item.kg??item.loads.at(-1));
    inputs.append(logInput(item,'qty',t(item.unit==='s'?'seconds':'reps'),qty));
    if(item.unit==='rep')inputs.append(logInput(item,'kg',t('weightKg'),kg));
    row.append(legend,target,inputs);
    appendSetTools(row,inputs,item,previousSet(day.key,item.id,which-1));
    return row;
  }));
  $('log-help').hidden=!items.some(it=>it.unit==='rep');
  revealLogChoice();
}
function revealLogChoice(){
  const log=$('logged-sets'),active=log.querySelector('[aria-pressed=true]');
  if(active&&!log.hidden)log.scrollTop=active.offsetTop+active.offsetHeight-log.clientHeight;
}
function bindSetLog(){
  const panel=$('set-log');
  panel.addEventListener('close',()=>{if(!panel.open)setDraft=null});
  $('log-form').addEventListener('submit',e=>{
    e.preventDefault();
    if(!setDraft||!panel.open)return;
    if(readStorage()){onDataChange();return;}
    if(refreshDay())return;
    const {day,kind,mode,items,index,stamp}=setDraft;
    if(selected!==day.key || stamp!==fingerprint(stats(selected)) ||
       (mode==='guide'&&(!session||session.phase!=='move'||stats(today).pending[0]?.id!==kind))){
      panel.close();notify(t('synced'));return;
    }
    const values={};
    const invalid=(field,reason)=>{
      field.setAttribute('aria-invalid','true');message($('log-error'),reason);field.focus();
    };
    for(const item of items){
      const qtyEl=$('log-qty-'+item.id),mass=$('log-kg-'+item.id);
      const qty=qtyEl.valueAsNumber,max=qtyMax(item.unit),kg=mass?readKg(mass.value):undefined;
      if(!whole(qty,max))return invalid(qtyEl,t('badQty',{max}));
      if(kg!==undefined&&!validKg(kg))return invalid(mass,t('badWeight'));
      values[item.id]=makeSet(qty,kg);
    }
    panel.close();
    if(mode==='guide')logGuided({values,index});
    else mark(kind,1,false,{values,index,extra:mode!=='round'&&index===null&&items[0].n>=items[0].goalN});
  });
}
