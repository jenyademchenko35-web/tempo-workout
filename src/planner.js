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
function markDraft(){
  draft.changed=true;$('choose-days').textContent='Сохранить план';$('choose-days').append(icon('arrow'));
}
function openPlanner(day){
  if(!draft){startDraft(day??weekIndex(today));return;}
  if(Number.isInteger(day)&&day!==draft.day){selectDay(day);return;}
  const plan=draft.plan;
  const nodes=shortWeek.map((abbr,d)=>{
    const option=make('button','schedule-day');
    const routine=d===draft.day?plan:regularPlan(d);
    const desc=routine.off?'Выходной':roundsLabel(routine.rounds)+', '+movesLabel(routine.items.length);
    option.dataset.weekday=d;
    option.setAttribute('aria-pressed',String(d===draft.day));
    if(routine.off)option.classList.add('off');
    if(d===weekIndex(today))option.classList.add('is-today');
    const dayName=make('span','day-name',weekdays[d]);
    const short=make('span','day-short',abbr);
    const more=make('small','',routine.off?'Отдых':routine.items.length+' × '+routine.rounds);
    option.append(dayName,short,more);
    option.title=weekdays[d]+', '+desc;
    option.setAttribute('aria-description',option.title);
    option.addEventListener('click',()=>selectDay(d));return option;
  });
  $('schedule-days').replaceChildren(...nodes);
  $('editing-day').textContent=weekdays[draft.day];
  $('plan-off').checked=plan.off;
  $('routine').hidden=plan.off;
  $('off-message').hidden=!plan.off;
  $('plan-rounds').value=plan.rounds??'';
  $('plan-rest').value=plan.rest??'';
  $('choose-days').textContent=draft.changed?'Сохранить план':'Применить к дням';
  $('choose-days').append(icon('arrow'));
  renderRoutine();reviewDraft();
}
function reviewDraft(){
  const p=draft.plan;
  let error='';
  if(!p.off){
    if(!whole(p.rounds,MAX_ROUNDS))error='Укажи от 1 до 20 целых кругов.';
    else if(!whole(p.rest,600,0))error='Укажи целое число секунд от 0 до 600. Для тренировки без пауз поставь 0.';
    else if(!p.items.length)error='Добавь хотя бы одно упражнение или выбери выходной.';
  }
  $$('[data-field]').forEach(btn=>{
    const f=$('plan-'+btn.dataset.field),dir=Number(btn.dataset.delta);
    btn.disabled=dir<0?f.valueAsNumber<=Number(f.min):f.valueAsNumber>=Number(f.max);
  });
  message($('edit-error'),error);
  $('routine-size').textContent=p.off?'День отдыха':error?'':setsLabel(p.items.length*p.rounds)+' за день';
  $('choose-days').disabled=!!error;
  return !error;
}
function renderRoutine(){
  const rows=draft.plan.items;
  if(rows.length<2)arranging=false;
  $('sort-items').hidden=rows.length<2;
  $('sort-items').setAttribute('aria-pressed',String(arranging));
  $('sort-items').replaceChildren(icon(arranging?'check':'sort'),arranging?'Готово':'Порядок');
  $('new-item').hidden=arranging||rows.length>=MAX_ITEMS;
  const blocks=rows.map(({id,qty},index)=>{
    const item=draftItem(id),row=make('div','edit-row');
    const btn=make('button','routine-item');
    btn.dataset.move=id;
    btn.append(exerciseArt(item.art),make('strong','',item.name),make('span','',qtyLabel(qty,item.unit,true)));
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
        labelButton(step,item.name+(delta===1?', переместить вниз':', переместить вверх'));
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
    const day=weekdays[weekIndex(date)]+', '+dateOnly(date,true);
    const moves=p.off?'Выходной':p.items.map(it=>namesOf(it.id).name+' '+qtyLabel(it.qty,namesOf(it.id).unit)).join(' · ');
    info.append(make('strong','',day),make('small','',moves));
    piece.append(info,make('span','preview-n',p.off?'':roundsLabel(p.rounds)),icon('next'));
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
    const caption=make('span');
    caption.append(make('strong','',exercise.name),make('small','',row.disabled?'Уже в плане':qtyLabel(exercise.qty,exercise.unit,true)));
    row.append(exerciseArt(exercise.art),caption,icon(row.disabled?'check':'plus'));
    row.addEventListener('click',()=>editMove(id,false));
    cards.push(row);
  }
  $('library-options').replaceChildren(...cards);
  openPanel('library');
}
const nextUid=()=> 'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function editMove(id,inPlan){
  const creating=!id, native=Object.hasOwn(defaults,id);
  const existing=creating?{name:'',art:'dumbbell',qty:10,unit:'rep'}:draftItem(id);
  const selected=draft.plan.items.find(it=>it.id===id);
  editingMove={...existing,id,inPlan,creating,native};
  $('move-title').textContent=creating?'Своё упражнение':existing.name;
  $('own-fields').hidden=native;
  $('custom-name').value=existing.name;
  $('custom-art').value=existing.art;
  $('item-qty').value=selected?.qty??existing.qty;
  $('save-move').textContent=inPlan?'Готово':'Добавить';
  $('remove-move').hidden=!inPlan;
  message($('move-note'),!creating && !native && state.custom[id]?'Имя и рисунок изменятся во всех днях. Количество относится к выбранному плану.':'');
  message($('move-error'),'');
  updateMove();
  openPanel('move');
}
function updateMove(){
  const {id,art,unit}=editingMove;
  $('move-preview').replaceChildren(exerciseArt(art));
  const unitTitle=unit==='rep'?'Повторов за подход':'Секунд за подход';
  $('qty-label').textContent=unitTitle;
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
function acceptMove(e){
  e.preventDefault();
  const item=editingMove,amount=$('item-qty').valueAsNumber;
  const name=$('custom-name').value.trim().replace(/\s+/g,' ');
  if(!item.native && !tidyText(name,36)){
    message($('move-error'),'Введи название упражнения.');$('custom-name').focus();return;
  }
  if(!item.native && Object.entries({...defaults,...draft.custom}).some(([id,it])=>id!==item.id && it.name.toLocaleLowerCase('ru')===name.toLocaleLowerCase('ru'))){
    message($('move-error'),'Такое упражнение уже есть. Выбери его в списке или измени название.');return;
  }
  if(!whole(amount,qtyMax(item.unit))){
    message($('move-error'),'Укажи целое число от 1 до '+qtyMax(item.unit)+'.');$('item-qty').focus();return;
  }
  const id=item.id||nextUid();
  if(!item.native)draft.custom[id]={name,unit:item.unit,art:item.art,qty:amount};
  if(item.inPlan)draft.plan.items.find(it=>it.id===id).qty=amount;
  else draft.plan.items.push({id,qty:amount});
  markDraft();renderRoutine();reviewDraft();
  $('move').close();$('library').close();
}
function compatible(day,plan){
  if(!day.sets)return true;
  return !plan.off && day.items.every(it=>!it.n || (it.n<=plan.rounds && plan.items.some(v=>it.id===v.id)));
}
function needsDelay(){
  return chosenDays.has(weekIndex(today)) && !compatible(stats(today),draft.plan);
}
function refreshApply(){
  for(const btn of $$('#apply-days button'))btn.setAttribute('aria-pressed',String(chosenDays.has(Number(btn.dataset.target))));
  const p=draft.plan;
  $('plan-save').disabled=!chosenDays.size;
  $('apply-summary').textContent=p.off?'Выходной':roundsLabel(p.rounds)+' · '+movesLabel(p.items.length)+' · '+(p.rest?durationText(p.rest).trim()+' отдыха':'без пауз');
  $('apply-note').textContent=!chosenDays.size?'Выбери хотя бы один день.'
    :needsDelay()?'Сегодня уже есть отметки. Для сегодняшнего дня изменения начнут действовать со следующей недели. Остальные выбранные дни обновятся сразу.'
    :chosenDays.has(weekIndex(today))&&stats(today).sets?'План изменится с сегодняшнего дня. Сделанные повторения сохранятся, объём оставшихся подходов обновится.'
    :'Это расписание будет повторяться каждую неделю. Прошлые тренировки сохранятся.';
}
function chooseTargets(){
  if(!reviewDraft())return;
  chosenDays=new Set([draft.day]);
  $('only-current').textContent='Только '+shortWeek[draft.day].toLowerCase();
  const buttons=shortWeek.map((day,i)=>{
    const btn=make('button','',day);btn.dataset.target=i;
    btn.title=weekdays[i];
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
  catch{message($('apply-note'),'План не сохранён. Проверь упражнения и количество подходов. Твои отметки не изменились.');return;}
  const day=draft.day;
  const affectsToday=chosenDays.has(dow)&&!deferToday;
  if(affectsToday){undoStack=[];endSession();}
  const saved=persist();
  $('apply-plan').close();
  startDraft(day);
  draw();
  notify(!saved?'План изменён на эту сессию':deferToday?'План сохранён. Сегодняшние отметки на месте':'План сохранён');
}
function bindPlanner(){
  const artLabels={dumbbell:'Гантель',stopwatch:'Секундомер',...Object.fromEntries(Object.entries(defaults).map(([id,it])=>[id,it.name]))};
  for(const [id,label] of Object.entries(artLabels))$('custom-art').add(new Option(label,id));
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
  $('item-qty').addEventListener('input',qtyBounds);
  $('move-form').addEventListener('submit',acceptMove);
  $('remove-move').addEventListener('click',()=>{
    draft.plan.items=draft.plan.items.filter(it=>it.id!==editingMove.id);
    markDraft();renderRoutine();reviewDraft();$('move').close();
  });
  $('drop-edits').addEventListener('click',()=>{$('discard').close();startDraft(changingDay);});
  $('choose-days').addEventListener('click',chooseTargets);
  $('all-days').addEventListener('click',()=>{chosenDays=new Set([0,1,2,3,4,5,6]);refreshApply();});
  $('weekdays').addEventListener('click',()=>{chosenDays=new Set([0,1,2,3,4]);refreshApply();});
  $('only-current').addEventListener('click',()=>{chosenDays=new Set([draft.day]);refreshApply();});
  $('plan-save').addEventListener('click',applyDraft);
}
