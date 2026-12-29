const newClock=seconds=>({length:seconds*1000,left:seconds*1000,until:0,status:'idle'});
const clockSeconds=clock=>Math.max(0,Math.ceil(clock.left/1000));
let solo=newClock(state.rest),session=null,heartbeat=0,ringTimeout=0,signal=null;
const clockStorage='temp.session.v2';
function armSignal(){
  if(!state.sound)return;
  try{
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return;
    if(!signal)signal=new Ctx();
    if(signal.state==='suspended')signal.resume().catch(()=>{});
  }catch{}
}
function ding(){
  if(!state.sound||!signal||signal.state!=='running')return;
  try{
    const tone=signal.createOscillator(),gain=signal.createGain(),now=signal.currentTime;
    tone.type='sine';tone.frequency.value=820;
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.14,now+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.48);
    tone.connect(gain);gain.connect(signal.destination);tone.start();tone.stop(now+.5);
  }catch{}
}
function runClock(clock){
  if(clock.status==='ended')clock.left=clock.length;
  clock.until=Date.now()+clock.left;clock.status='running';
}
function pauseClock(clock){
  if(clock.status!=='running')return;
  clock.left=Math.max(0,clock.until-Date.now());
  clock.status=clock.left>0?'paused':'ended';
}
function toggleClock(clock){
  armSignal();
  if(clock.status==='running')pauseClock(clock);
  else runClock(clock);
  rememberTime();tick();
}
function fingerprint(day=stats(today)){return JSON.stringify([day.key,day.plan,day.record]);}
function rememberTime(){
  try{
    if(!session && (solo.status==='idle'||solo.status==='ended')){
      sessionStorage.removeItem(clockStorage);return;
    }
    const saved=session&&session.phase!=='end'?{...session,canUndo:false}:null;
    sessionStorage.setItem(clockStorage,JSON.stringify({solo,saved,signature:saved?fingerprint():null}));
  }catch{}
}
function validClock(t){
  return object(t) && whole(t.length,7200000) && whole(t.left,t.length,0) && Number.isFinite(t.until) &&
    ['running','paused','idle','ended'].includes(t.status);
}
function restoreTime(){
  try{
    const data=JSON.parse(sessionStorage.getItem(clockStorage));
    if(!object(data))return;
    if(validClock(data.solo)&&data.solo.length===state.rest*1000)solo=data.solo;
    const pending=data.saved,day=stats(today);
    if(pending&&pending.day===today&&data.signature===fingerprint(day)&&day.pending.length&&['rest','move'].includes(pending.phase)){
      const needsClock=pending.phase==='rest'||day.pending[0].unit==='s';
      if(needsClock?validClock(pending.timer):!pending.timer){
        session={day:today,phase:pending.phase,canUndo:false,timer:pending.timer,startingXP:Math.min(milestones().xp,Number(pending.startingXP)||0)};
      }
    }
  }catch{}
}
function paintClock(){
  const time=timeText(clockSeconds(solo));
  $('timer-display').textContent=time;
  $('countdown').style.strokeDashoffset=String(100-100*solo.left/solo.length);
  $('timer-start').textContent=({running:'Пауза',paused:'Продолжить',ended:'Ещё раз',idle:'Старт'})[solo.status];
  for(const btn of $$('.time-picks [data-seconds]'))btn.setAttribute('aria-pressed',String(Number(btn.dataset.seconds)===state.rest));
  const launch=$('open-timer'),label=$('timer-label');
  const current=session?session.timer:solo;
  const on=current?.status==='running'||current?.status==='paused';
  const end=current?.status==='ended';
  launch.classList.toggle('ticking',on||!!session);
  launch.classList.toggle('rang',end);
  launch.classList.toggle('paused',current?.status==='paused');
  const main=session?'Тренировка':'Таймер отдыха';
  const value=on?timeText(clockSeconds(current)):end?'Готово':session?'Вернуться':'Таймер';
  label.textContent=value;
  labelButton(launch,on?main+', '+value+(current.status==='paused'?', пауза':''):end?'Время вышло':main);
  if(!session||!current)return;
  const remaining=timeText(clockSeconds(current)),running=current.status==='running';
  if(session.phase==='rest'){
    $('rest-value').textContent=remaining;
    $('rest-ring').style.strokeDashoffset=String(100-100*current.left/current.length);
    iconTo($('rest-toggle'),running?'pause':'play');
    $('rest-toggle').querySelector('span').textContent=running?'Пауза':'Продолжить';
    $('rest-add').disabled=current.length>=600000;
  }else if(session.phase==='move'){
    $('coach-amount').textContent=remaining;
    $('coach-amount').classList.toggle('time-over',end);
    $('timed-toggle').querySelector('span').textContent=running?'Пауза':current.status==='paused'?'Продолжить':end?'Повторить':'Запустить таймер';
    iconTo($('timed-toggle'),running?'pause':'play');
    if(end)$('coach-done').querySelector('span').textContent='Засчитать подход';
  }
}
function tick(){
  clearTimeout(heartbeat);
  const c=session?session.timer:solo;
  if(c && c.status==='running'){
    c.left=clamp(c.until-Date.now(),0,c.length);
    if(c.left<=0){
      c.status='ended';
      ding();
      if(session && session.phase==='rest'){
        prepareMove();
        $('status').textContent='Отдых закончен. '+stats(today).pending[0].name;
        if(!$('coach').open)notify('Отдых закончен · '+stats(today).pending[0].name);
        return;
      }
      if(session){
        $('status').textContent='Время вышло. Подтверди подход.';
        if(!$('coach').open)notify('Время вышло · подтверди подход');
      }else{
        $('status').textContent='Отдых закончен';
        if(!$('timer').open)notify('Отдых закончен');
        clearTimeout(ringTimeout);
        ringTimeout=setTimeout(()=>{if(solo.status==='ended'&&!$('timer').open)resetSolo();},12000);
      }
      rememberTime();
    }else heartbeat=setTimeout(tick,Math.min(200,c.left));
  }
  paintClock();
}
function resetSolo(){
  clearTimeout(ringTimeout);solo=newClock(state.rest);rememberTime();tick();
}
function soundUI(){
  $('timer-audio').checked=state.sound;
  iconTo($('coach-sound'),state.sound?'sound':'muted');
  labelButton($('coach-sound'),state.sound?'Выключить сигнал таймера':'Включить сигнал таймера');
  $('coach-sound').setAttribute('aria-pressed',String(state.sound));
}
function setSound(enabled){
  if(readStorage()){onDataChange();return;}
  state.sound=enabled;persist();soundUI();
  if(enabled)armSignal();
}
function endSession(){
  if(!session)return;
  session=null;
  $('coach').close();
  rememberTime();tick();
}
function prepareMove(){
  if(!session)return;
  const day=stats(today),item=day.pending[0];
  if(!item){endSession();draw();return;}
  session.phase='move';
  session.timer=item.unit==='s'?newClock(item.qty):null;
  rememberTime();paintCoach();tick();
}
function paintCoach(){
  if(!session)return;
  const day=stats(today),mode=session.phase,item=day.pending[0];
  $('coach').dataset.phase=mode;
  $('coach-title').textContent=mode==='rest'?'Отдых':mode==='end'?'Финиш':'Круг '+(day.done+1)+' из '+day.n;
  for(const phase of ['move','rest','end'])$('coach-'+phase).hidden=mode!==phase;
  $('session-foot').hidden=mode==='end';
  $('coach-undo').hidden=!session.canUndo||!undoStack.length;
  const track=$('coach-track');
  track.style.setProperty('--done',day.percent+'%');
  track.setAttribute('aria-valuenow',String(day.sets));track.setAttribute('aria-valuemax',String(day.total));
  if(mode==='end'){
    const result=milestones();
    drawRunner($('end-art'),result.look);animate($('coach-celebrate'));
    $('coach-result').textContent=roundsLabel(day.done)+' · '+setsLabel(day.sets);
    const earned=day.sets*10+25;
    $('coach-reward').textContent='+'+number(earned)+' XP за день · Уровень '+result.level;
  }else if(mode==='rest'){
    $('rest-art').replaceChildren(exerciseArt(item.art));
    $('rest-next').textContent=item.name+' · '+qtyLabel(item.qty,item.unit,true);
  }else{
    const next=day.pending[1]||(day.done+1<day.n?day.items.find(it=>it.id===item.id||it.n===day.done+1):null);
    $('exercise-figure').replaceChildren(exerciseArt(item.art));
    $('coach-set').textContent='Подход '+(day.sets+1)+' из '+day.total;
    $('coach-name').textContent=item.name;
    $('coach-amount').classList.remove('time-over');
    $('coach-amount').textContent=item.unit==='s'?timeText(item.qty):qtyLabel(item.qty,'rep',true);
    $('coach-next').textContent=next?'Дальше · '+next.name+' · '+qtyLabel(next.qty,next.unit,true):'Последний подход';
    $('timed-controls').hidden=item.unit!=='s';
    $('coach-done').querySelector('span').textContent=item.unit==='s'?'Подход выполнен':'Готово · +'+item.qty;
  }
  soundUI();paintClock();
  $('coach').scrollTop=0;
}
function startSession(){
  sync();
  if(stats(today).finished){changeView('hero',{awards:true});return;}
  if(stats(today).off)return;
  if(currentView!=='day'||selected!==today)changeView('day');
  armSignal();
  if(!session){
    if(solo.status==='running')pauseClock(solo);
    session={day:today,phase:'move',startingXP:milestones().xp,canUndo:false,timer:null};
    prepareMove();
  }else paintCoach();
  draw();
  openPanel('coach');
}
function logGuided(){
  if(!session||session.phase!=='move'||session.day!==today||selected!==today)return;
  const item=stats(today).pending[0];
  if(!item)return;
  const result=mark(item.id,1,true);
  if(!result||!session)return;
  session.canUndo=true;
  const day=result.after;
  if(day.finished){
    session.phase='end';session.timer=null;
  }else if(day.plan.rest){
    session.phase='rest';session.timer=newClock(day.plan.rest);
    runClock(session.timer);
  }else {prepareMove();return;}
  rememberTime();paintCoach();tick();
}
function bindWorkout(){
  $('open-timer').addEventListener('click',()=>{
    tick();
    if(session){startSession();return;}
    openPanel('timer');
  });
  $('timer').addEventListener('close',()=>{if(solo.status==='ended')resetSolo();});
  for(const btn of $$('button[data-seconds]'))btn.addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    const seconds=Number(btn.dataset.seconds);
    if(seconds===state.rest)return;
    state.rest=seconds;persist();resetSolo();
  });
  $('timer-start').addEventListener('click',()=>toggleClock(solo));
  $('timer-reset').addEventListener('click',resetSolo);
  $('start-workout').addEventListener('click',startSession);
  $('coach-done').addEventListener('click',logGuided);
  $('coach').addEventListener('close',()=>{
    if(session?.phase==='end')endSession();
    draw();
  });
  $('coach-undo').addEventListener('click',()=>{
    if(!session?.canUndo)return;
    const result=mark('undo',-1,true);
    if(!result||!session)return;
    session.canUndo=false;prepareMove();
  });
  $('coach-exit').addEventListener('click',()=>{endSession();draw();});
  $('coach-stats').addEventListener('click',()=>{endSession();period='week';periodFocus=today;selectedBucket=null;changeView('progress');});
  $('coach-sound').addEventListener('click',()=>setSound(!state.sound));
  $('rest-skip').addEventListener('click',prepareMove);
  $('rest-toggle').addEventListener('click',()=>{if(session?.phase==='rest')toggleClock(session.timer);});
  $('rest-add').addEventListener('click',()=>{
    if(session?.phase!=='rest')return;
    const c=session.timer,add=Math.min(15000,600000-c.length);
    c.length+=add;c.left+=add;
    if(c.status==='running')c.until+=add;
    rememberTime();tick();
  });
  $('timed-toggle').addEventListener('click',()=>{if(session?.phase==='move' && session.timer)toggleClock(session.timer);});
  $('timed-reset').addEventListener('click',prepareMove);
}
