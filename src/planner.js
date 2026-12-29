let draft=null, editingMove=null, changingDay=null, arranging=false, chosenDays=new Set();
const nextDate=day=>shift(today,(day-weekIndex(today)+7)%7);
const regularPlan=day=>planOn(day===weekIndex(today)?shift(today,7):nextDate(day));
function startDraft(day){
  draft={day,plan:copy(regularPlan(day)),custom:copy(state.custom),changed:false};
  arranging=false;
  openPlanner();
}
function selectDay(day){
  if(day===draft?.day)return;
  if(draft?.changed){changingDay=day;openPanel('discard');return;}
  startDraft(day);
}
function draftItem(id){return defaults[id]||draft.custom[id];}
function describeSchedule(option,routine,daysName){
  const varied=routine.items.some(it=>it.targets);
  const count=plannedTotal(routine);
  const desc=routine.off?t('off'):roundsLabel(scheduledRounds(routine))+', '+movesLabel(routine.items.length)+(varied?', '+setsLabel(count):'');
  const more=option.querySelector('small');
  more.classList.toggle('varied',varied&&!routine.off);
  if(varied&&!routine.off){
    const compact=make('span','short-total');
    compact.append(icon('list'),number(count));
    more.replaceChildren(make('span','full-total',setsLabel(count)),compact);
  }else more.textContent=routine.off?t('rest'):routine.items.length+' × '+routine.rounds;
  option.title=daysName+', '+desc;
  option.setAttribute('aria-description',option.title);
}
function markDraft(){
  draft.changed=true;$('choose-days').textContent=t('savePlan');$('choose-days').append(icon('arrow'));
}
function openPlanner(day){
  if(!draft){startDraft(day??weekIndex(today));return;}
  if(Number.isInteger(day)&&day!==draft.day){selectDay(day);return;}
  const plan=draft.plan;
  const nodes=shortWeek.map((abbr,d)=>{
    const option=make('button','schedule-day');
    const routine=d===draft.day?plan:regularPlan(d);
    option.dataset.weekday=d;
    option.setAttribute('aria-pressed',String(d===draft.day));
    if(routine.off)option.classList.add('off');
    if(d===weekIndex(today))option.classList.add('is-today');
    const dayName=make('span','day-name',daysFull[d]);
    const short=make('span','day-short',abbr);
    option.append(dayName,short,make('small'));
    describeSchedule(option,routine,daysFull[d]);
    option.addEventListener('click',()=>selectDay(d));return option;
  });
  $('schedule-days').replaceChildren(...nodes);
  $('editing-day').textContent=daysFull[draft.day];
  $('plan-off').checked=plan.off;
  $('routine').hidden=plan.off;
  $('off-message').hidden=!plan.off;
  const allIndividual=plan.items.length>0&&plan.items.every(it=>it.targets);
  if(allIndividual)plan.rounds=scheduledRounds(plan);
  $('plan-rounds').disabled=allIndividual;
  $('plan-rounds').value=plan.rounds??'';
  $('plan-rest').value=plan.rest??'';
  $('choose-days').textContent=draft.changed?t('savePlan'):t('applyTo');
  $('choose-days').append(icon('arrow'));
  renderRoutine();reviewDraft();
}
function reviewDraft(){
  const p=draft.plan;
  let error='';
  if(!p.off){
    if(!whole(p.rounds,MAX_ROUNDS))error=t('invalidRounds');
    else if(!whole(p.rest,600,0))error=t('invalidRest');
    else if(!p.items.length)error=t('emptyPlan');
  }
  $$('[data-field]').forEach(btn=>{
    const f=$('plan-'+btn.dataset.field),dir=Number(btn.dataset.delta);
    btn.disabled=f.disabled||(dir<0?f.valueAsNumber<=Number(f.min):f.valueAsNumber>=Number(f.max));
  });
  message($('edit-error'),error);
  $('routine-size').textContent=p.off?t('restDay'):error?'':t('setsDay',{sets:setsLabel(plannedTotal(p))});
  const active=$('schedule-days').querySelector('[aria-pressed=true]');
  if(!error&&active)describeSchedule(active,p,daysFull[draft.day]);
  $('choose-days').disabled=!!error;
  $('share-plan').disabled=!!error||p.off;
  return !error;
}
function renderRoutine(){
  const rows=draft.plan.items;
  if(rows.length<2)arranging=false;
  $('sort-items').hidden=rows.length<2;
  $('sort-items').setAttribute('aria-pressed',String(arranging));
  $('sort-items').replaceChildren(icon(arranging?'check':'sort'),arranging?t('done'):t('order'));
  $('new-item').hidden=arranging||rows.length>=MAX_ITEMS;
  $('custom-count-note').hidden=!rows.some(it=>it.targets);
  const blocks=rows.map((entry,index)=>{
    const {id,kg,targets}=entry;
    const item=draftItem(id),row=make('div','edit-row');
    const btn=make('button','routine-item');
    btn.dataset.move=id;
    btn.classList.toggle('has-kg',kg!=null||!!targets);
    btn.append(exerciseArt(item.art),make('strong','',item.name),make('span','',goalsLabel(entry,item.unit)));
    btn.disabled=arranging;
    row.append(btn);
    if(!arranging){
      btn.append(icon('edit'));
      btn.addEventListener('click',()=>editMove(id,true));
    }else{
      const reorder=make('div','reorder');
      for(const delta of [-1,1]){
        const step=make('button','action-small'),to=index+delta;
        const arrow=delta===1?'down':'up';
        step.append(icon(arrow));
        labelButton(step,item.name+', '+t(delta===1?'moveDown':'moveUp'));
        step.disabled=to<0||to>=rows.length;
        step.addEventListener('click',()=>{
          [rows[index],rows[to]]=[rows[to],rows[index]];markDraft();renderRoutine();
          const controls=$$('.edit-row')[to].querySelectorAll('button.action-small');
          const preferred=controls[delta===1?1:0];
          (preferred.disabled?controls[delta===1?0:1]:preferred).focus({preventScroll:true});
        });
        reorder.append(step);
      }
      row.append(reorder);
    }
    return row;
  });
  $('routine-items').replaceChildren(...blocks);
}
function drawOverview(){
  const list=[];
  for(let n=0;n<7;n++){
    const date=shift(today,n),p=planOn(date);
    const piece=make('button','preview-day');
    const info=make('span');
    const day=daysFull[weekIndex(date)]+', '+dateOnly(date,true);
    const moves=p.off?t('off'):p.items.map(it=>namesOf(it.id).name+' '+goalsLabel(it,namesOf(it.id).unit)).join(' · ');
    info.append(make('strong','',day),make('small','',moves));
    piece.append(info,make('span','preview-n',p.off?'':roundsLabel(scheduledRounds(p))),icon('next'));
    piece.addEventListener('click',()=>{$('overview').close();selectDay(weekIndex(date));});
    list.push(piece);
  }
  $('week-overview').replaceChildren(...list);
  openPanel('overview');
}
function openLibrary(){
  const ids=draft.plan.items.map(row=>row.id), all={...draft.custom,...defaults};
  const cards=[];
  for(const [id,exercise] of Object.entries(all)){
    const row=make('button','library-item');
    row.dataset.library=id; row.disabled=ids.includes(id);
    if(exercise.strength||exercise.kg!=null||exercise.unit==='rep'&&
       (defaults[exercise.art]?.strength||exercise.art==='dumbbell'))row.dataset.strength='true';
    const caption=make('span');
    caption.append(make('strong','',exercise.name),make('small','',row.disabled?t('already'):setLabel(exercise.qty,exercise.unit,exercise.kg)));
    row.append(exerciseArt(exercise.art),caption,icon(row.disabled?'check':'plus'));
    row.addEventListener('click',()=>editMove(id,false));
    cards.push(row);
  }
  $('library-options').replaceChildren(...cards);
  filterLibrary('all');
  openPanel('library');
}
function filterLibrary(category){
  for(const button of $$('#library-filter button'))
    button.setAttribute('aria-pressed',String(button.dataset.equipment===category));
  for(const row of $$('#library-options button'))
    row.hidden=category==='weights'&&!row.dataset.strength;
}
const nextUid=()=> 'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function editMove(id,inPlan){
  const creating=!id, native=Object.hasOwn(defaults,id);
  const existing=creating?{name:'',art:'dumbbell',qty:10,unit:'rep'}:draftItem(id);
  const selected=draft.plan.items.find(it=>it.id===id);
  editingMove={...existing,id,inPlan,creating,native,individual:!!selected?.targets};
  $('target-list').replaceChildren();
  if(selected?.targets)fillSetTargets(selected.targets.map(s=>({qty:String(s.qty),kg:kgInput(s.kg)})));
  $('move-title').textContent=creating?t('custom'):existing.name;
  $('own-fields').hidden=native;
  $('custom-name').value=existing.name;
  $('custom-art').value=existing.art;
  $('item-qty').value=selected?.qty??existing.qty;
  $('item-qty').removeAttribute('aria-invalid');
  $('item-kg').value=kgInput(selected?selected.kg:existing.kg);
  $('item-kg').removeAttribute('aria-invalid');
  $('save-move').textContent=inPlan?t('done'):t('add');
  $('remove-move').hidden=!inPlan;
  message($('move-note'),!creating && !native && state.custom[id]?t('moveNote'):'');
  message($('move-error'),'');
  updateMove();
  openPanel('move');
}
function updateMove(){
  const {id,art,unit}=editingMove;
  $('move-preview').replaceChildren(exerciseArt(art));
  const unitTitle=unit==='rep'?t('repsSet'):t('secsSet');
  $('qty-label').textContent=unitTitle;
  showTargetMode();
  $('item-qty').max=String(qtyMax(unit));
  for (const btn of $$('button[data-unit]')){
    const checked=unit===btn.dataset.unit;
    btn.setAttribute('aria-pressed',String(checked));
    btn.disabled=!!state.custom[id] && !checked;
  }
  qtyBounds();
}
function qtyBounds(){
  $('qty-minus').disabled=$('item-qty').valueAsNumber<=1;
  $('qty-plus').disabled=$('item-qty').valueAsNumber>=Number($('item-qty').max);
}
function showTargetMode(){
  const rep=editingMove.unit==='rep',individual=editingMove.individual;
  $('target-unit').textContent=t(rep?'reps':'seconds');
  $('target-hint').textContent=t(rep?'separateCount':'timedTargets');
  $('target-weight').hidden=!rep;
  $('target-editor').classList.toggle('timed',!rep);
  for(const [i,row] of $$('#target-list .target-row').entries()){
    const qty=row.querySelector('.target-qty'),kg=row.querySelector('.target-kg');
    qty.max=String(qtyMax(editingMove.unit));
    qty.setAttribute('aria-label',t('setIndex',{n:i+1,total:$('target-list').childElementCount})+', '+t(rep?'reps':'seconds'));
    kg.hidden=!rep;kg.disabled=!rep;
  }
  $('target-editor').hidden=!individual;
  $('uniform-qty').hidden=individual;
  $('item-qty').disabled=individual;
  $('move-load').hidden=!rep||individual;
  $('item-kg').disabled=!rep||individual;
  $('move').classList.toggle('individual-sets',individual);
  for(const button of $$('#target-mode button'))
    button.setAttribute('aria-pressed',String((button.dataset.targetMode==='each')===individual));
}
function rawSetTargets(){
  return $$('#target-list .target-row').map(row=>({
    qty:row.querySelector('.target-qty').value,kg:row.querySelector('.target-kg').value
  }));
}
function fillSetTargets(goals){
  $('target-list').replaceChildren(...goals.map((goal,i)=>{
    const row=make('div','target-row'),which=t('setIndex',{n:i+1,total:goals.length});
    const qty=make('input','target-qty'),kg=make('input','target-kg');
    qty.type='number';qty.min='1';qty.max=String(qtyMax('rep'));qty.step='1';
    qty.inputMode='numeric';qty.value=goal.qty;qty.required=true;
    kg.type='text';kg.inputMode='decimal';kg.value=goal.kg;kg.placeholder='—';
    for(const input of [qty,kg]){
      input.autocomplete='off';
      input.setAttribute('aria-label',which+', '+t(input===qty?'reps':'weightKg'));
      input.setAttribute('aria-describedby','move-error');
      input.addEventListener('focus',()=>input.select());
      input.addEventListener('input',()=>{
        input.removeAttribute('aria-invalid');message($('move-error'),'');
      });
    }
    const remove=make('button','remove-target');remove.type='button';
    labelButton(remove,t('removeSet')+' '+(i+1));remove.append(icon('minus'));
    remove.disabled=goals.length===1;
    remove.addEventListener('click',()=>{
      const current=rawSetTargets();current.splice(i,1);fillSetTargets(current);
      $$('#target-list .remove-target')[Math.min(i,current.length-1)].focus();
    });
    row.append(make('strong','',number(i+1)),qty,kg,remove);
    return row;
  }));
  $('target-add').disabled=goals.length>=MAX_ROUNDS;
  showTargetMode();
  message($('move-error'),'');
}
function readSetTargets(item){
  const multi=item.individual;
  const rows=multi?$$('#target-list .target-row').map(row=>[
    row.querySelector('.target-qty'),item.unit==='rep'?row.querySelector('.target-kg'):null
  ]):[[$('item-qty'),item.unit==='rep'?$('item-kg'):null]];
  const invalid=(el,error)=>{
    el.setAttribute('aria-invalid','true');message($('move-error'),error);el.focus();
    el.scrollIntoView({block:'center'});return null;
  };
  const result=[];
  for(const [quantity,mass] of rows){
    const qty=quantity.valueAsNumber,max=qtyMax(item.unit);
    if(!whole(qty,max))return invalid(quantity,t('badQty',{max}));
    const kg=mass?readKg(mass.value):undefined;
    if(kg!==undefined && !validKg(kg))return invalid(mass,t('badWeight'));
    result.push(kg==null?{qty}:{qty,kg});
  }
  return result.length?result:null;
}
function bindTargets(){
  for(const button of $$('#target-mode button'))button.addEventListener('click',()=>{
    const each=button.dataset.targetMode==='each';
    if(editingMove.individual===each)return;
    if(each&&!$('target-list').childElementCount){
      const count=whole(draft.plan.rounds,MAX_ROUNDS)?draft.plan.rounds:1;
      fillSetTargets(Array.from({length:count},()=>({qty:$('item-qty').value,kg:$('item-kg').value})));
    }
    if(!each){
      const [first]=rawSetTargets();$('item-qty').value=first.qty;$('item-kg').value=first.kg;qtyBounds();
    }
    message($('move-error'),'');editingMove.individual=each;showTargetMode();
  });
  $('target-add').addEventListener('click',()=>{
    const rows=rawSetTargets();if(!rows.length||rows.length>=MAX_ROUNDS)return;
    fillSetTargets([...rows,rows.at(-1)]);
    const field=$$(editingMove.unit==='s'?'#target-list .target-qty':'#target-list .target-kg').at(-1);field.focus();field.scrollIntoView({block:'center'});
  });
}
function acceptMove(e){
  e.preventDefault();
  const item=editingMove;
  const name=$('custom-name').value.trim().replace(/\s+/g,' ');
  if(!item.native && !tidyText(name,36)){
    message($('move-error'),t('needName'));$('custom-name').focus();return;
  }
  if(!item.native && (item.creating||item.name!==name) && Object.entries({...defaults,...draft.custom}).some(([id,it])=>id!==item.id && it.name.toLocaleLowerCase(tag)===name.toLocaleLowerCase(tag))){
    message($('move-error'),t('duplicate'));return;
  }
  const goals=readSetTargets(item);
  if(!goals)return;
  const id=item.id||nextUid(),goal=goals[0];
  if(!item.native)draft.custom[id]={name,unit:item.unit,art:item.art,...goal};
  const entry={id,...goal};
  if(item.individual)entry.targets=goals;
  if(item.inPlan)draft.plan.items[draft.plan.items.findIndex(it=>it.id===id)]=entry;
  else draft.plan.items.push(entry);
  markDraft();openPlanner();
  $('move').close();$('library').close();
}
function compatible(day,plan){
  if(!day.sets)return true;
  return !plan.off && day.items.every(it=>!it.n || plan.items.some(v=>it.id===v.id && it.n<=plannedSets(v,plan)));
}
function needsDelay(){
  return chosenDays.has(weekIndex(today)) && !compatible(stats(today),draft.plan);
}
function refreshApply(){
  for(const btn of $$('#apply-days button'))btn.setAttribute('aria-pressed',String(chosenDays.has(Number(btn.dataset.target))));
  const p=draft.plan;
  $('plan-save').disabled=!chosenDays.size;
  $('apply-summary').textContent=p.off?t('off'):roundsLabel(scheduledRounds(p))+' · '+movesLabel(p.items.length)+' · '+(p.rest?t('restFor',{time:durationText(p.rest)}):t('noRest'));
  $('apply-note').textContent=!chosenDays.size?t('pickDay')
    :needsDelay()?t('defer')
    :chosenDays.has(weekIndex(today))&&stats(today).sets?t('todayPlan')
    :t('weeklyNote');
}
function chooseTargets(){
  if(!reviewDraft())return;
  chosenDays=new Set([draft.day]);
  $('only-current').textContent=t('onlyDay',{day:shortWeek[draft.day]});
  const buttons=shortWeek.map((day,i)=>{
    const btn=make('button','',day);btn.dataset.target=i;
    btn.title=daysFull[i];
    btn.addEventListener('click',()=>{if(chosenDays.has(i))chosenDays.delete(i);else chosenDays.add(i);refreshApply();});
    return btn;
  });
  $('apply-days').replaceChildren(...buttons);refreshApply();openPanel('apply-plan');
}
function applyDraft(){
  if(!chosenDays.size || !draft || !reviewDraft())return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay())return;
  const rule=copy(draft.plan),dow=weekIndex(today),deferToday=needsDelay();
  if(rule.off && (!whole(rule.rounds,MAX_ROUNDS)||!whole(rule.rest,600,0)||!rule.items.length)){
    const base=regularPlan(draft.day);
    Object.assign(rule,copy(base),{off:true});
  }
  const rules=copy(state.rules),tomorrow=shift(today,1);
  for(const index of chosenDays){
    const from=index===dow && deferToday?tomorrow:today;
    if(rules[tomorrow]?.[index] && from===today){
      delete rules[tomorrow][index];
      if(!Object.keys(rules[tomorrow]).length)delete rules[tomorrow];
    }
    (rules[from]??={})[index]=copy(rule);
  }
  const candidate={...state,rules,custom:copy(draft.custom)};
  try{state=decode(JSON.stringify(candidate));}
  catch{message($('apply-note'),t('invalidPlan'));return;}
  const day=draft.day;
  const affectsToday=chosenDays.has(dow)&&!deferToday;
  if(affectsToday){undoStack=[];endSession();}
  const saved=persist();
  $('apply-plan').close();
  startDraft(day);
  draw();
  notify(!saved?t('tempPlan'):deferToday?t('savedDelay'):t('planSaved'));
}
function updateArtSelect(){
  const select=$('custom-art');
  const was=select.value;select.replaceChildren();
  const artLabels={dumbbell:t('dumbbell'),stopwatch:t('stopwatch'),...Object.fromEntries(Object.entries(defaults).map(([id,it])=>[id,it.name]))};
  for(const [id,label] of Object.entries(artLabels))$('custom-art').add(new Option(label,id));
  if(was)select.value=was;
}
function bindPlanner(){
  bindTargets();
  updateArtSelect();
  $('plan-off').addEventListener('change',()=>{
    draft.plan.off=$('plan-off').checked;markDraft();openPlanner();
  });
  for(const key of ['rounds','rest']){
    const el=$('plan-'+key);
    el.addEventListener('input',()=>{
      draft.plan[key]=Number.isFinite(el.valueAsNumber)?el.valueAsNumber:null;markDraft();reviewDraft();
    });
  }
  for(const btn of $$('[data-field]')){
    btn.addEventListener('click',()=>{
      const key=btn.dataset.field,field=$('plan-'+key);
      const n=Number(field.value)||0;
      field.value=clamp(Math.round(n)+Number(btn.dataset.delta),Number(field.min),Number(field.max));
      field.dispatchEvent(new Event('input'));
    });
  }
  $('sort-items').addEventListener('click',()=>{arranging=!arranging;renderRoutine();});
  $('open-overview').addEventListener('click',drawOverview);
  $('new-item').addEventListener('click',openLibrary);
  for(const filter of $$('#library-filter button'))
    filter.addEventListener('click',()=>filterLibrary(filter.dataset.equipment));
  $('create-own').addEventListener('click',()=>editMove(null,false));
  $('custom-art').addEventListener('change',e=>{editingMove.art=e.target.value;updateMove();});
  for(const btn of $$('[data-unit]'))btn.addEventListener('click',()=>{
    const auto=editingMove.art==='dumbbell'||editingMove.art==='stopwatch';
    editingMove.unit=btn.dataset.unit;
    if(auto){editingMove.art=editingMove.unit==='s'?'stopwatch':'dumbbell';$('custom-art').value=editingMove.art;}
    updateMove();
  });
  for (const n of [-1,1])$(n>0?'qty-plus':'qty-minus').addEventListener('click',()=>{
    const field=$('item-qty'),step=editingMove.unit==='s'?5:1;
    field.value=clamp(Math.round(Number(field.value))+n*step,1,Number(field.max));qtyBounds();
  });
  $('item-qty').addEventListener('input',()=>{
    qtyBounds();$('item-qty').removeAttribute('aria-invalid');message($('move-error'),'');
  });
  $('item-kg').addEventListener('input',()=>{if($('item-kg').hasAttribute('aria-invalid')){
    $('item-kg').removeAttribute('aria-invalid');message($('move-error'),'');
  }});
  $('move-form').addEventListener('submit',acceptMove);
  $('remove-move').addEventListener('click',()=>{
    draft.plan.items=draft.plan.items.filter(it=>it.id!==editingMove.id);
    markDraft();openPlanner();$('move').close();
  });
  $('drop-edits').addEventListener('click',()=>{$('discard').close();startDraft(changingDay);});
  $('choose-days').addEventListener('click',chooseTargets);
  $('all-days').addEventListener('click',()=>{chosenDays=new Set([0,1,2,3,4,5,6]);refreshApply();});
  $('weekdays').addEventListener('click',()=>{chosenDays=new Set([0,1,2,3,4]);refreshApply();});
  $('only-current').addEventListener('click',()=>{chosenDays=new Set([draft.day]);refreshApply();});
  $('plan-save').addEventListener('click',applyDraft);
}
