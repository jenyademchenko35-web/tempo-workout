// Compare calendar weeks through the same weekday. All dates use the local day.
function weekTotals(start,end,source=state){
  const total={start,end,active:0,rounds:0,sets:0,reps:0,seconds:0,volume:0,loaded:0,xp:0,moves:{},days:[]};
  for(let i=0;i<7;i++){
    const date=shift(start,i);
    if(date>end){total.days.push(null);continue;}
    const day=stats(date,source);
    total.days.push(day.sets);
    if(!day.sets)continue;
    total.active++;total.rounds+=day.done;total.sets+=day.sets;
    total.xp+=day.sets*10+(day.finished?25:0);
    for(const it of day.items){
      if(!it.n)continue;
      if(it.unit==='s')total.seconds+=it.amount;
      else total.reps+=it.amount;
      total.volume+=it.volume;
      const move=total.moves[it.id]??={id:it.id,name:it.name,unit:it.unit,sets:0,amount:0,volume:0,peak:null};
      move.sets+=it.n;move.amount+=it.amount;move.volume+=it.volume;
      it.loads.forEach((kg,n)=>{
        if(kg==null)return;
        total.loaded++;
        const qty=it.row[n];
        if(!move.peak||kg>move.peak.kg||(kg===move.peak.kg&&qty>move.peak.qty))
          move.peak={kg,qty,date};
      });
    }
  }
  return total;
}
function compareWeek(anchor,now=today,source=state){
  const start=mondayOf(anchor>now?now:anchor),last=shift(start,6);
  const end=now<last?now:last;
  const current=weekTotals(start,end,source);
  const previous=weekTotals(shift(start,-7),shift(end,-7),source);
  return {current,previous};
}
function recapDates(span){
  const showYear=span.start.slice(0,4)!==today.slice(0,4)||span.end.slice(0,4)!==today.slice(0,4);
  const from=dateOnly(span.start,true,showYear);
  return span.start===span.end?from:from+' – '+dateOnly(span.end,true,showYear);
}
function compactLoad(cents){
  const kg=cents/100;
  if(kg>=1000){
    const scale=kg>=1e9?1e9:kg>=1e6?1e6:1e3;
    return number(Math.round(kg/scale*10)/10)+(scale===1e9?'B':scale===1e6?'M':'k');
  }
  return number(kg);
}
function recapMetrics({current,previous}){
  const fields=[['active','activeDays'],['sets','sets'],['rounds','rounds'],['reps','reps']];
  if(current.seconds||previous.seconds)fields.push(['seconds','exerciseTime']);
  if(current.loaded||previous.loaded)fields.push(['volume','volume']);
  fields.push(['xp','XP']);
  return fields.map(([key,label])=>{
    const format=v=>key==='volume'?kgLabel(v/100):key==='seconds'?durationText(v):number(v);
    const diff=current[key]-previous[key];
    const hasPrev=!!previous.active&&(key!=='volume'||previous.loaded>0);
    const hasNow=key!=='volume'||current.loaded>0;
    const canCompare=hasPrev&&hasNow;
    return {key,label:label==='XP'?label:t(label),
      value:hasNow?format(current[key]):'—',before:hasPrev?format(previous[key]):'—',
      diff:canCompare?diff:null,
      delta:canCompare?(diff>0?'+':diff<0?'−':'')+format(Math.abs(diff)):'—'};
  });
}
function rankedMoves(week){
  return Object.values(week.moves).sort((a,b)=>Number(!!b.peak)-Number(!!a.peak)||b.sets-a.sets);
}
function recapText(report,includeMoves=false){
  const {current,previous}=report;
  const lines=[t('brand')+' · '+t('weekRecap'),recapDates(current),''];
  for(const m of recapMetrics(report)){
    if(m.value==='—')continue;
    lines.push(m.label+' · '+m.value+(m.diff!==null&&m.diff!==0?' ('+m.delta+')':''));
  }
  if(previous.active)lines.push(t('comparedWith',{period:recapDates(previous)}));
  if(includeMoves){
    lines.push('');
    for(const move of rankedMoves(current).slice(0,5)){
      const best=move.peak;
      const data=best?t('maxLoad')+' '+setLabel(best.qty,'rep',best.kg):qtyLabel(move.amount,move.unit,true);
      lines.push(move.name+' · '+data);
    }
  }
  return lines.join('\n');
}
function recapLink(text){
  return 'https://t.me/share/url?url='+encodeURIComponent(publicBase+lang+'/')+'&text='+encodeURIComponent(text);
}
let weeklyReport=null;
function drawRecapButton(start){
  const end=shift(start,6);
  const week=weekTotals(start,end<today?end:today);
  $('week-recap').dataset.from=start;
  $('recap-brief').textContent=recapDates(week)+' · '+setsLabel(week.sets)+(week.loaded?' · '+kgLabel(week.volume/100):'');
}
function drawRecap(anchor){
  weeklyReport=compareWeek(anchor);
  const {current,previous}=weeklyReport;
  $('recap-dates').textContent=recapDates(current);
  $('recap-prev').disabled=current.start<=firstDay;
  $('recap-next').disabled=shift(current.start,7)>today;
  $('recap-days').textContent=number(current.active)+' / '+number(current.days.filter(d=>d!==null).length);
  $('recap-xp').textContent=number(current.xp)+' XP';
  const goal=assessGoal(weeklyGoalFor(current.start),current);
  message($('weekly-goal-report'),goal?t('goalWeek')+' · '+goalCaption(goal):'');
  $('recap-calendar').replaceChildren(...current.days.map((n,i)=>{
    const date=shift(current.start,i),el=make('span','recap-day');
    el.classList.toggle('has-sets',!!n);
    el.classList.toggle('ahead',n===null);
    if(date===today)el.setAttribute('aria-current','date');
    const caption=displayDay(date)+(n===null?'':' · '+setsLabel(n));
    el.setAttribute('role','img');el.setAttribute('aria-label',caption);el.title=caption;
    el.append(make('small','',shortWeek[i]),n?icon('check'):make('b','',Number(date.slice(-2))));
    return el;
  }));
  $('recap-vs').textContent=t('comparedWith',{period:recapDates(previous)})+
    (previous.active?'':' · '+t('noBaseline'));
  $('recap-values').replaceChildren(...recapMetrics(weeklyReport).map(m=>{
    const load=m.key==='volume';
    const format=value=>load?value.replace(' '+t('kg'),''):value;
    const tr=make('tr'),heading=make('th','',load?m.label+', '+t('kg'):m.label);
    heading.scope='row';tr.dataset.metric=m.key;
    tr.append(heading,make('td','before',format(m.before)),make('td','now',format(m.value)),
      make('td',m.diff>0?'gain':'diff',format(m.delta)));
    return tr;
  }));
  $('volume-note').hidden=!current.loaded&&!previous.loaded;
  const moves=rankedMoves(current);
  $('recap-movements').hidden=!moves.length;
  $('recap-exercises').replaceChildren(...moves.map(move=>{
    const row=make('div','recap-move'),old=previous.moves[move.id];
    const total=make('div','movement-top');
    total.append(make('strong','',move.name),make('span','',setsLabel(move.sets)+' · '+qtyLabel(move.amount,move.unit,true)));
    row.append(total);
    if(move.peak){
      const format=p=>setLabel(p.qty,'rep',p.kg);
      row.append(make('small','',t('maxLoad')+' · '+(old?.peak?format(old.peak)+' → ':'')+format(move.peak)));
      row.append(make('small','',t('volume')+' · '+(old?.peak?kgLabel(old.volume/100)+' → ':'')+kgLabel(move.volume/100)));
    }else if(old){
      row.append(make('small','',t(move.unit==='s'?'exerciseTime':'reps')+' · '+
        qtyLabel(old.amount,move.unit)+' → '+qtyLabel(move.amount,move.unit)));
    }
    return row;
  }));
  $('recap-empty').hidden=current.active!==0;
  $('recap-preview').disabled=!current.active;
  $('recap').scrollTop=0;
}
function drawShareText(){
  const text=recapText(weeklyReport,$('share-exercises').checked);
  $('week-copy-text').value=publicBase+lang+'/\n'+text;
  $('week-copy-text').scrollTop=0;
  $('week-telegram').href=recapLink(text);
  message($('shared-feedback'),'');
}
function bindRecap(){
  $('week-recap').addEventListener('click',()=>{
    sync();
    drawRecap($('week-recap').dataset.from);
    openPanel('recap');
  });
  for(const [id,n] of [['recap-prev',-7],['recap-next',7]])
    $(id).addEventListener('click',()=>drawRecap(shift(weeklyReport.current.start,n)));
  $('recap-preview').addEventListener('click',()=>{
    if(!weeklyReport?.current.active)return;
    $('share-exercises').checked=false;switchReport('text');drawShareText();openPanel('week-share');
  });
  $('share-exercises').addEventListener('change',drawShareText);
  $('week-share').addEventListener('close',()=>{
    if($('week-share').open)return;
    $('week-telegram').removeAttribute('href');
    resetPoster();
    $('week-copy-text').value='';$('share-exercises').checked=false;
  });
  $('week-copy').addEventListener('click',async()=>{
    const field=$('week-copy-text');
    try{
      await navigator.clipboard.writeText(field.value);
      message($('shared-feedback'),t('reportCopied'));
    }catch{field.focus();field.select();message($('shared-feedback'),t('copySelected'));}
  });
}
