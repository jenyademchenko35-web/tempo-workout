let incoming=null,dayAlarm=0;
function saveCopy(){
  if(readStorage())onDataChange();
  const text=JSON.stringify(state,null,2),name='Темп-2-'+today+'.json';
  if(window.webkit?.messageHandlers?.tempoBackup){
    window.webkit.messageHandlers.tempoBackup.postMessage({text,name});return;
  }
  const link=make('a');
  const url=URL.createObjectURL(new Blob([text],{type:'application/json;charset=utf-8'}));
  link.href=url;link.download=name;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),20000);
}
function bindSettings(){
  $('open-settings').addEventListener('click',()=>{
    sync();soundUI();message($('file-error'),'');openPanel('settings');
  });
  $('settings-plan').addEventListener('click',()=>{$('settings').close();changeView('plan');});
  $('timer-audio').addEventListener('change',e=>setSound(e.target.checked));
  $('export').addEventListener('click',saveCopy);$('export-before').addEventListener('click',saveCopy);
  $('import').addEventListener('click',()=>$('file').click());
  $('file').addEventListener('change',async e=>{
    const file=e.target.files[0];e.target.value='';
    message($('file-error'),'');
    if(!file)return;
    try{
      check(file.size<=12800000);
      const data=decode(await file.text());
      if(!$('settings').open)return;
      incoming=data;
      const n=Object.keys(data.days).length;
      $('restore-count').textContent='В копии '+daysLabel(n)+' с записями.';
      openPanel('restore');
    }catch{message($('file-error'),'Не удалось прочитать копию. Выбери JSON, сохранённый в «Темпе».');}
  });
  $('restore').addEventListener('close',()=>{incoming=null;});
  $('confirm-load').addEventListener('click',()=>{
    if(!incoming)return;
    state=incoming;incoming=null;
    endSession();storageBlocked=false;message($('storage-warning'),'');
    const saved=persist();
    undoStack=[];draft=null;
    resetSolo();periodFocus=today;period='week';metric='rounds';selectedBucket=null;
    $('restore').close();$('settings').close();changeView('day');
    notify(saved?'План и история восстановлены':'Данные открыты на эту сессию');
  });
}
function nextMidnight(){
  clearTimeout(dayAlarm);
  const next=new Date();next.setHours(24,0,0,25);
  dayAlarm=setTimeout(()=>{if(!refreshDay())nextMidnight();},Math.max(1,next-Date.now()));
}
function refreshDay(){
  const actual=newDay();
  if(actual===today)return false;
  const old=today;
  today=actual;
  if(selected===old||selected>today){selected=today;undoStack=[];}
  if(periodFocus===old||periodFocus>today){periodFocus=today;selectedBucket=null;}
  if(activeMonth===firstOf(old)||activeMonth>today)activeMonth=firstOf(today);
  if($('apply-plan').open)$('apply-plan').close();
  if(!draft?.changed)draft=null;
  endSession();invalidateSummary();rerender();nextMidnight();
  notify('Новый день · '+dateOnly(today));
  return true;
}
function onDataChange(){
  endSession();undoStack=[];draft=null;
  for(const panel of $$('dialog[open]'))if(panel.id!=='history')panel.close();
  resetSolo();rerender();
  notify('Обновлено в другом окне');
}
function sync(){
  if(readStorage())onDataChange();
  refreshDay();tick();
}
for(const panel of $$('dialog')){
  for(const cls of $$('[data-close]',panel))cls.addEventListener('click',()=>panel.close());
  let outside=false;
  panel.addEventListener('pointerdown',e=>{outside=e.target===panel;});
  panel.addEventListener('click',e=>{if(outside && e.target===panel)panel.close();outside=false;});
  panel.addEventListener('close',()=>{outside=false;});
}
for(const btn of $$('.tabs button[data-view]'))btn.addEventListener('click',()=>{sync();changeView(btn.dataset.view);});
$('week').addEventListener('click',event=>{
  const btn=event.target.closest('button[data-day]');if(btn&&!btn.disabled)showDay(btn.dataset.day);
});
$('go-today').addEventListener('click',()=>changeView('day'));
$('add-round').addEventListener('click',()=>mark('round'));
$('undo').addEventListener('click',()=>mark('undo',-1));
$('off-to-plan').addEventListener('click',()=>changeView('plan',{weekday:weekIndex(today)}));
bindWorkout();bindPlanner();bindProgress();bindProfile();bindSettings();
restoreTime();draw();tick();nextMidnight();
addEventListener('storage',e=>{if(e.key===storeKey||e.key===null)sync();});
addEventListener('pageshow',sync);
addEventListener('focus',sync);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')sync();});
