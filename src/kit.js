// Compare the current entry with the same numbered set on a previous date.
function lastSetText(last,unit){
  return t('previousSet')+' · '+dateOnly(last.date,true,last.date.slice(0,4)!==today.slice(0,4))+
    ' · '+setLabel(last.qty,unit,last.kg);
}
function appendSetTools(row,inputs,item,last){
  const qty=inputs.querySelector('input'),weight=inputs.querySelector('input[type=text]');
  if(last){
    const box=make('div','last-record'),fill=make('button','last-fill');
    fill.type='button';
    fill.append(make('span','',lastSetText(last,item.unit)),icon('undo'));
    labelButton(fill,t('usePrevious')+' · '+lastSetText(last,item.unit));
    const delta=make('small','last-delta');
    delta.setAttribute('aria-live','polite');
    const compare=()=>{
      const q=qty.valueAsNumber,kg=weight?readKg(weight.value):undefined;
      const changes=[];
      if(whole(q,qtyMax(item.unit))&&q!==last.qty){
        changes.push((q>last.qty?'+':'−')+qtyLabel(Math.abs(q-last.qty),item.unit,true));
      }
      if(validKg(kg)&&last.kg!=null&&kg!==last.kg){
        changes.push((kg>last.kg?'+':'−')+kgLabel(Math.abs(Math.round(kg*100)-Math.round(last.kg*100))/100));
      }
      message(delta,changes.join('  ·  '));
    };
    fill.addEventListener('click',()=>{
      qty.value=last.qty;
      if(weight)weight.value=kgInput(last.kg);
      for(const field of inputs.querySelectorAll('input'))field.dispatchEvent(new Event('input',{bubbles:true}));
    });
    inputs.addEventListener('input',compare);
    compare();box.append(fill,delta);
    row.insertBefore(box,inputs);
  }
  if(weight){
    const button=make('button','tiny-link load-calc');
    button.type='button';button.append(icon('plates'),t('platesTitle'));
    button.setAttribute('aria-haspopup','dialog');
    button.addEventListener('click',()=>openPlates(weight));
    row.append(button);
  }
}

function routineDetails(plan){
  return movesLabel(plan.items.length)+' · '+setsLabel(plannedTotal(plan))+' · '+t('rest')+' '+durationText(plan.rest);
}
function routineRow(item,plan,custom){
  const meta=namesOf(item.id,{custom});
  const result=make('div','preview-item'),info=make('div'),values=make('div','preview-targets');
  if(item.targets){
    for(const goal of item.targets)values.append(make('span','',setLabel(goal.qty,meta.unit,goal.kg,true)));
  }else{
    values.append(make('span','',setsLabel(plan.rounds)+' · '+setLabel(item.qty,meta.unit,item.kg,true)));
  }
  info.append(make('strong','',meta.name),values);
  result.append(exerciseArt(meta.art),info);
  return result;
}
let nextRoutine=null;
function previewRoutine(data,title,about,mode='load',slot=''){
  const {plan,custom}=data,sharing=mode==='share',saving=mode==='save';
  nextRoutine={...data,mode,slot,day:data.day??(currentView==='plan'&&draft?draft.day:weekIndex(today))};
  $('preview-title').textContent=title;
  $('preview-about').textContent=about;
  $('preview-details').textContent=routineDetails(plan);
  $('preview-list').replaceChildren(...plan.items.map(item=>routineRow(item,plan,custom)));
  $('export-routine').hidden=!sharing;
  $('use-routine').hidden=sharing;
  $('preview-warning').hidden=saving||!draft?.changed;
  $('apply-routine').querySelector('span').textContent=saving?t('replacePreset'):t('openInPlan');
  message($('preview-error'),'');
  message($('link-feedback'),'');
  if(sharing){
    $('routine-link').value=publicBase+'plan/?lang='+lang+'#plan='+encodeRoutine(packRoutine(plan,custom));
    $('send-routine').hidden=macSave||!navigator.share;
  }
  openPanel('routine-preview');
}
function readPlanLink(value){
  const link=new URL(value);
  check(link.origin===new URL(publicBase).origin&&link.pathname.startsWith(new URL(publicBase).pathname));
  check(link.hash.startsWith('#plan='));
  return unpackRoutine(decodeRoutine(link.hash.slice(6)),state.custom,nextUid);
}
function incomingRoutine(){
  if(!location.hash.startsWith('#plan='))return;
  const code=location.hash.slice(6);
  const clean=appRoot&&document.documentElement.hasAttribute('data-plan-share')?
    new URL(lang+'/',appRoot):location.href.split('#')[0];
  try{history.replaceState(null,'',clean);}catch{}
  // Leave an open form untouched. The full link can also be pasted in My plans.
  if(document.querySelector('dialog[open]')){notify(t('pasteLinkInstead'),6000);return;}
  try{
    const data=unpackRoutine(decodeRoutine(code),state.custom,nextUid);
    previewRoutine(data,t('fromFriend'),t('checkRoutine'));
  }catch{notify(t('badRoutine'),6000);}
}
function applyRoutine(){
  if(!nextRoutine||!$('routine-preview').open||nextRoutine.mode==='share')return;
  if(readStorage()){onDataChange();return;}
  if(refreshDay()){$('routine-preview').close();return;}
  const {plan,custom,day,mode,slot}=nextRoutine;
  if(mode==='save'){
    if(savePreset(slot))$('routine-preview').close();
    else message($('preview-error'),t('saveError'));
    return;
  }
  // Import is a draft only. The existing weekday picker and compatibility
  // checks are the only path that changes the user's training schedule.
  for(const id of ['routine-preview','routine-paste','presets','exercise-history','starter'])$(id).close();
  draft={day,plan:copy(plan),custom:copy(custom),changed:true};
  arranging=false;
  changeView('plan');
  notify(t('chooseAfterImport'));
}
function savePreset(slot){
  if(readStorage()){onDataChange();return false;}
  if(!draft||draft.plan.off||!reviewDraft())return false;
  const before=state;
  const templates={...state.templates,[slot]:packRoutine(draft.plan,draft.custom)};
  state={...state,templates,format:state.format==='temp-5'?'temp-5':'temp-4'};
  if(!persist()){
    state=before;message($('slot-feedback'),t('saveError'));return false;
  }
  renderPresets();
  message($('slot-feedback'),t('presetSaved',{name:t(slot)}));
  return true;
}
function renderPresets(){
  const allowed=!draft.plan.off&&reviewDraft();
  message($('presets-about'),allowed?t('slotHelp',{day:daysFull[draft.day]}):t('noTemplateDay'));
  message($('slot-feedback'),'');
  $('routine-slots').replaceChildren(...['home','gym'].map(slot=>{
    const packet=state.templates?.[slot];
    const data=packet?unpackRoutine(packet,state.custom,nextUid):null;
    const card=make('section','slot-card'),name=make('h3');
    name.append(icon(slot==='home'?'home':'plates'),t(slot));
    const summary=data?data.plan.items.map(it=>namesOf(it.id,data).name).join(' · '):t('emptySlot');
    const actions=make('div','kit-actions'),save=make('button','secondary');
    save.dataset.saveSlot=slot;
    save.textContent=packet?t('replacePreset'):t('saveHere');
    save.disabled=!allowed;
    labelButton(save,save.textContent+' · '+t(slot));
    save.addEventListener('click',()=>{
      if(packet)previewRoutine(draft,t('replaceSlot',{name:t(slot)}),t('replaceHint'),'save',slot);
      else savePreset(slot);
    });
    if(data){
      const load=make('button','dark',t('open'));
      load.dataset.loadSlot=slot;labelButton(load,t('open')+' · '+t(slot));
      load.addEventListener('click',()=>previewRoutine(data,t(slot),t('checkRoutine')));
      actions.append(load);
    }
    actions.append(save);
    card.append(name,make('p','',summary),actions);
    return card;
  }));
}
function pasteExample(){
  const order=$('paste-order').value;
  return t('bench')+': '+(order==='kg'?'100×10, 110×8, 115×6, 120×4':order==='rep'?'10×100, 8×110, 6×115, 4×120':'4×10')+
    '\n'+t('push')+': 20, 20, 15\n'+t('plank')+': 30 '+t('sec')+', 45 '+t('sec');
}
function checkPaste(){
  const raw=$('paste-text').value.trim();
  message($('paste-error'),'');
  try{
    const data=/^https?:\/\//i.test(raw)?readPlanLink(raw):unpackRoutine(
      parseRoutineText(raw,$('paste-order').value,whole(draft?.plan.rest,600,0)?draft.plan.rest:60,state.custom),
      state.custom,nextUid);
    previewRoutine(data,t('previewRoutine'),t('checkRoutine'));
  }catch(err){
    message($('paste-error'),err.line?t('lineError',{n:err.line}):t('badRoutine'));
  }
}
function bindRoutines(){
  $('repeat-day').addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    if(selected>=today||!stats(selected).sets)return;
    previewRoutine({plan:recordedRoutine(selected),custom:state.custom},t('repeatWorkout'),
      t('repeatHelp',{date:dateOnly(selected,false,selected.slice(0,4)!==today.slice(0,4))}));
  });
  $('open-presets').addEventListener('click',()=>{renderPresets();openPanel('presets');});
  $('share-plan').addEventListener('click',()=>{
    if(!draft||draft.plan.off||!reviewDraft())return;
    previewRoutine(draft,t('sendRoutine'),t('publicPlanInfo'),'share');
  });
  $('open-paste').addEventListener('click',()=>{
    message($('paste-error'),'');$('paste-text').placeholder=pasteExample();
    $('fill-example').hidden=!!$('paste-text').value;
    openPanel('routine-paste');
  });
  $('paste-order').addEventListener('change',()=>{$('paste-text').placeholder=pasteExample();});
  $('fill-example').addEventListener('click',()=>{
    $('paste-text').value=pasteExample();$('fill-example').hidden=true;
    message($('paste-error'),'');$('paste-text').focus();
  });
  $('paste-text').addEventListener('input',()=>{
    message($('paste-error'),'');$('fill-example').hidden=!!$('paste-text').value;
  });
  $('check-paste').addEventListener('click',checkPaste);
  $('apply-routine').addEventListener('click',applyRoutine);
  $('routine-preview').addEventListener('close',()=>{
    if($('routine-preview').open)return;
    nextRoutine=null;
    $('routine-link').value='';$('preview-list').replaceChildren();
  });
  $('copy-routine').addEventListener('click',async()=>{
    const field=$('routine-link');
    try{
      await navigator.clipboard.writeText(field.value);
      message($('link-feedback'),t('copied'));
    }catch{field.focus();field.select();message($('link-feedback'),t('copySelected'));}
  });
  $('routine-link').addEventListener('click',e=>e.target.select());
  $('send-routine').addEventListener('click',async()=>{
    try{await navigator.share({title:t('brand'),url:$('routine-link').value});}
    catch(e){if(e.name!=='AbortError')$('copy-routine').click();}
  });
  addEventListener('hashchange',incomingRoutine);
  incomingRoutine();
}

// The calculator is a separate tool. Opening it never records a workout.
const starterEquipment={bar:20,pairs:[[25,1],[20,2],[15,1],[10,1],[5,1],[2.5,1],[1.25,1],[0.5,0]]};
let massField=null,plateSuggestion=null;
function openPlates(field=null){
  massField=field;
  const equipment=state.equipment||starterEquipment;
  $('plate-bar').value=kgInput(equipment.bar);
  const kg=field?readKg(field.value):undefined;
  const planned=draft?.plan.items.find(it=>it.kg!=null)?.kg;
  $('plate-total').value=kgInput(validKg(kg)?kg:field?undefined:(planned??100));
  $('plate-total').placeholder='100';
  $('inventory').open=false;
  $('inventory-rows').replaceChildren(...equipment.pairs.map(([weight,n])=>inventoryRow(weight,n)));
  $('use-mass').hidden=!field;
  paintPlates();openPanel('plate-calc');
}
function inventoryRow(weight,n){
  const row=make('div','pair-row'),value=make('input','pair-weight'),count=make('input','pair-count');
  value.type='text';value.inputMode='decimal';value.value=kgInput(weight);value.autocomplete='off';
  value.placeholder='—';value.setAttribute('aria-label',t('weightKg'));
  count.type='number';count.inputMode='numeric';count.min=0;count.max=12;count.step=1;count.value=n;
  count.setAttribute('aria-label',t('pairCount'));
  const step=amount=>{
    const button=make('button','action-small');
    button.append(icon(amount===1?'plus':'minus'));
    labelButton(button,t(amount===1?'more':'less')+' · '+t('pairCount'));
    button.addEventListener('click',()=>{
      count.value=clamp(Math.round(Number(count.value))+amount,0,12);
      paintPlates();
    });
    return button;
  };
  const remove=make('button','delete-pair');
  remove.append(icon('bin'));labelButton(remove,t('removePlate'));
  remove.addEventListener('click',()=>{
    row.remove();paintPlates();$('add-pair').focus({preventScroll:true});
  });
  const label=make('label','pair-kg');
  label.append(value,make('span','',t('kg')));
  row.append(label,step(-1),count,step(1),remove);
  return row;
}
function currentEquipment(){
  return readEquipment({bar:readKg($('plate-bar').value),pairs:$$('.pair-row').map(row=>[
    readKg(row.querySelector('.pair-weight').value),row.querySelector('.pair-count').valueAsNumber
  ])});
}
function paintBar(load){
  const arm=make('div','bar-sleeve');
  for(const [kg,n] of load){
    for(let i=0;i<n;i++){
      const plate=make('i');
      plate.style.setProperty('--diameter',Math.round(28+Math.min(1,Math.sqrt(kg/25))*72)+'%');
      plate.dataset.size=kg>=20?'large':kg>=10?'medium':'small';
      arm.prepend(plate);
    }
  }
  $('loaded-bar').replaceChildren(arm,make('i','bar-grip'),arm.cloneNode(true));
}
function paintPlates(){
  plateSuggestion=null;
  $('use-mass').disabled=true;
  $('use-mass').textContent=t('useWeight');
  $('plate-result').hidden=true;
  message($('plate-error'),'');message($('pairs-feedback'),'');
  $('plate-error').classList.remove('hint');
  const rows=$$('.pair-row');
  $('add-pair').disabled=rows.length>=12;
  for(const row of rows)row.querySelector('.delete-pair').disabled=rows.length<=1;
  $('keep-pairs').disabled=true;
  let equipment;
  try{equipment=currentEquipment();}
  catch{message($('plate-error'),t('badEquipment'));return;}
  $('keep-pairs').disabled=false;
  const total=readKg($('plate-total').value);
  $('plate-error').classList.toggle('hint',total===undefined);
  if(total===undefined){
    message($('plate-error'),t('enterTotal'));return;
  }
  if(!validKg(total)){message($('plate-error'),t('badWeight'));return;}
  if(total<equipment.bar){message($('plate-error'),t('underBar'));return;}
  const result=plateLoad(total,equipment);
  $('plate-result').hidden=false;
  $('plate-result').classList.toggle('approximate',!result.exact);
  $('plate-status').textContent=result.exact?t('plateExact'):
    t('nearestBelow')+' (−'+kgLabel((Math.round(total*100)-Math.round(result.weight*100))/100)+')';
  $('plate-weight').textContent=kgLabel(result.weight);
  $('plate-each').textContent=kgLabel(result.each);
  paintBar(result.load);
  $('plate-recipe').replaceChildren(...result.load.map(([kg,n])=>make('span','',number(n)+' × '+kgLabel(kg))));
  if(!result.load.length)$('plate-recipe').append(make('span','',t('bareBar')));
  plateSuggestion=result.weight;
  $('use-mass').disabled=false;
  $('use-mass').textContent=t('useWeight')+' · '+kgLabel(plateSuggestion);
}
function bindKit(){
  bindRoutines();
  $('open-plates').addEventListener('click',()=>openPlates());
  $('plate-calc').addEventListener('input',paintPlates);
  $('plate-calc').addEventListener('close',()=>{
    if(!$('plate-calc').open){massField=null;plateSuggestion=null;}
  });
  $('add-pair').addEventListener('click',()=>{
    if($$('.pair-row').length>=12)return;
    const row=inventoryRow(undefined,1);
    $('inventory-rows').append(row);paintPlates();row.querySelector('input').focus();
  });
  $('keep-pairs').addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    let equipment;
    try{equipment=currentEquipment();}catch{paintPlates();return;}
    const before=state;
    state={...state,equipment,format:state.format==='temp-5'?'temp-5':'temp-4'};
    const saved=persist();
    if(!saved)state=before;
    message($('pairs-feedback'),t(saved?'pairsSaved':'saveError'));
  });
  $('use-mass').addEventListener('click',()=>{
    if(!massField?.isConnected||!validKg(plateSuggestion))return;
    massField.value=kgInput(plateSuggestion);
    massField.dispatchEvent(new Event('input',{bubbles:true}));
    $('plate-calc').close();
  });
}
