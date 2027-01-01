let period='week',periodFocus=today,metric='rounds',selectedBucket=null,metricChosen=false;
function rangeFor(key,span){
  if(span==='week'){const start=mondayOf(key);return [start,shift(start,6)];}
  if(span==='month')return [firstOf(key),lastOf(key)];
  return [key.slice(0,4)+'-01-01',key.slice(0,4)+'-12-31'];
}
const minDay=(a,b)=>a<b?a:b;
function bucketsFor(start,end){
  const sections=[];
  let key=start;
  while(key<=end){
    let last=key;
    if(period==='month')last=minDay(shift(mondayOf(key),6),end);
    if(period==='year')last=lastOf(key);
    const startNum=Number(key.slice(-2)),endNum=Number(last.slice(-2));
    const label=period==='week'?shortWeek[weekIndex(key)]:period==='year'?tinyMonths[Number(key.slice(5,7))-1]:
      key===last?String(startNum):startNum+'–'+endNum;
    const tag=period==='week'?dateOnly(key):period==='year'?displayMonth(key):dateOnly(key,true)+(key===last?'':' – '+dateOnly(last,true));
    sections.push({start:key,end:last,label,tag,value:0,planned:0,done:0,sets:0,active:0,counts:{}});
    key=shift(last,1);
  }
  return sections;
}
function periodName(start,end){
  if(period==='year')return start.slice(0,4);
  if(period==='month')return displayMonth(start);
  const sameMonth=start.slice(0,7)===end.slice(0,7);
  const otherYear=end.slice(0,4)!==today.slice(0,4);
  if(lang==='en' && sameMonth){
    return dateOnly(start,true)+'–'+Number(end.slice(-2))+(otherYear?', '+end.slice(0,4):'');
  }
  const first=sameMonth?Number(start.slice(-2))+(lang==='de'?'.':''):dateOnly(start,true);
  return first+' – '+dateOnly(end,true,otherYear);
}
function changePeriod(by){
  const [start]=rangeFor(periodFocus,period);
  let next=period==='week'?shift(start,by*7):addMonth(start,by*(period==='month'?1:12));
  if(next>today||next<firstDay)return;
  periodFocus=next;selectedBucket=null;drawProgress();
}
const loadMetric=key=>key==='volume'||key.startsWith('peak:');
function fitChartNumbers(){
  const plot=$('plot');
  if(!plot.clientWidth)return;
  plot.classList.remove('hide-values');
  const crowded=$$('.bucket-tip',plot).some(el=>el.scrollWidth>el.parentElement.clientWidth-5);
  // The detail button and each bar's accessible description keep the exact value.
  if(crowded)plot.classList.add('hide-values');
}
function metricUnit(count){
  if(loadMetric(metric))return ' '+t('kg');
  if(metric==='rounds')return roundWord(count);
  if(metric==='sets')return noun('setsN',count);
  return namesOf(metric).unit==='s'?'':' '+noun('repetitionsN',count);
}
function metricValue(value){
  if(loadMetric(metric))return kgLabel(value/100);
  if(metric==='rounds')return roundsLabel(value);
  if(metric==='sets')return setsLabel(value);
  return qtyLabel(value,namesOf(metric).unit,true);
}
function drawProgress(){
  const score=milestones(),[start,end]=rangeFor(periodFocus,period);
  drawRecapButton(period==='week'?start:mondayOf(today));
  drawGoalBrief();
  const volumes={};
  const groups=bucketsFor(start,end),totals={},ids=new Set();
  for(const g of groups){
    g.volume=0;
    for(let d=g.start;d<=g.end;d=shift(d,1)){
      const day=stats(d);
      if(!day.off)g.planned++;
      for(const row of day.items)ids.add(row.id);
      if(d>today)continue;
      if(day.sets)g.active++;
      g.done+=day.done;g.sets+=day.sets;
      for(const item of day.items){
        g.volume+=item.volume;
        volumes[item.id]=(volumes[item.id]||0)+item.volume;
        if(item.hasLoads){
          const key='peak:'+item.id;
          g.counts[key]=Math.max(g.counts[key]||0,...item.loads.map(v=>Math.round((v??0)*100)));
        }
        g.counts[item.id]=(g.counts[item.id]||0)+item.amount;
        totals[item.id]=(totals[item.id]||0)+item.amount;
      }
    }
  }
  for(const key of Object.keys(score.best))ids.add(key);
  const variants=[['rounds',t('rounds')],['sets',t('sets')],...[...ids].map(id=>[id,namesOf(id).name])];
  if(Object.keys(score.heaviest).length)variants.splice(2,0,['volume',t('volume')+' · '+t('kg')]);
  for(const id of ids)if(score.heaviest[id])variants.push(['peak:'+id,namesOf(id).name+' · '+t('maxLoad')]);
  if(!variants.some(([key])=>key===metric))metricChosen=false;
  // A complete round may require many different exercises. Show logged work
  // immediately, even before the first full round, until a metric is chosen.
  if(!metricChosen)metric=groups.some(g=>g.sets)&&!groups.some(g=>g.done)?'sets':'rounds';
  const selector=$('metric');
  selector.replaceChildren(...variants.map(([id,text])=>new Option(text,id)));
  selector.value=metric;
  const timed=metric!=='rounds' && metric!=='sets' && !loadMetric(metric) && namesOf(metric).unit==='s';
  for(const s of groups)s.value=metric==='rounds'?s.done:metric==='sets'?s.sets:metric==='volume'?s.volume:s.counts[metric]||0;
  const maximum=Math.max(1,...groups.map(g=>g.value));
  const total=metric.startsWith('peak:')?Math.max(0,...groups.map(g=>g.value)):sum(groups.map(g=>g.value));
  $('period-label').textContent=periodName(start,end);
  $('chart-prev').disabled=start<=firstDay;
  $('chart-next').disabled=end>=today;
  $('period-today').hidden=end>=today;
  $('metric-total').textContent=timed?durationText(total).trim():number(loadMetric(metric)?total/100:total);
  $('metric-total').classList.toggle('volume-number',loadMetric(metric));
  $('metric-total').classList.toggle('is-long',String($('metric-total').textContent).length>6);
  $('metric-unit').textContent=metricUnit(total);
  $('plot').dataset.period=period;
  const current=groups.find(g=>g.start===selectedBucket)||groups.find(g=>g.start<=today && g.end>=today)||
    groups.slice().reverse().find(g=>g.value>0)||groups[0];
  const choose=group=>{
    selectedBucket=group.start;
    const range=group.start===today?t('today'):group.tag;
    const detail=$('chart-detail');
    detail.querySelector('span').textContent=range+' · '+(!group.planned?t('off'):metricValue(group.value));
    detail.title=period==='week'?t('openDay'):period==='year'?t('openMonth'):t('openWeek');
    detail.onclick=()=>{
      if(period==='week')changeView('day',{key:group.start});
      else{
        period=period==='year'?'month':'week';
        periodFocus=group.start;selectedBucket=null;drawProgress();
      }
    };
    $$('#plot button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.bucket===selectedBucket)));
  };
  const bars=groups.map(g=>{
    const col=make('button','bucket');
    const rail=make('span','bar-rail'),bar=make('span','bar-part');
    const display=loadMetric(metric)?compactLoad(g.value):timed ? g.value>=60?Math.round(g.value/60)+'′':g.value+'″':g.value>9999?(g.value/1000).toFixed(1)+'k':g.value;
    const label=make('span','bucket-label',g.label);
    const val=make('span','bucket-tip',g.value?display:'');
    bar.style.height=String(Math.max(g.value>0?4:0,g.value/maximum*100))+'%';
    rail.append(bar);col.append(val,rail,label);
    col.dataset.bucket=g.start;
    col.disabled=g.start>today;
    if(!g.planned)col.classList.add('no-plan');
    col.title=g.tag+' · '+metricValue(g.value);
    col.setAttribute('aria-description',g.tag+' · '+(g.planned?metricValue(g.value):t('off')));
    col.addEventListener('click',()=>choose(g));return col;
  });
  $('plot').replaceChildren(...bars);choose(current);
  fitChartNumbers();
  for(const btn of $$('button[data-period]'))btn.setAttribute('aria-pressed',String(btn.dataset.period===period));
  $('best-chain').textContent=daysLabel(score.bestStreak);
  $('best-day').textContent=number(score.bestRounds);
  $('full-total').textContent=number(score.fullDays);
  $('stats-awards').textContent=t('awards')+' · '+Object.keys(score.unlocked).length+' / '+awardCatalog.length;
  $('period-moves').textContent=t('exercise');
  $('total-label').textContent=period==='week'?t('thisWeek'):period==='month'?t('thisMonth'):t('thisYear');
  const rows=[];
  for(const id of ids){
    const it=namesOf(id);
    const row=make('div','move-columns move-stats');
    const name=make('button','move-name');
    name.append(exerciseArt(it.art),make('strong','',it.name));
    name.title=t('showChart');
    name.addEventListener('click',()=>{metricChosen=true;metric=id;drawProgress();$('metric').focus({preventScroll:true});$('view-progress').scrollIntoView({block:'start'});});
    const best=make('button','best-record');
    best.disabled=!score.best[id];
    best.append(make('strong','',qtyLabel(score.best[id]||0,it.unit)));
    if(score.best[id]){
      best.append(make('small','',dateOnly(score.dates[id],true,score.dates[id].slice(0,4)!==today.slice(0,4))));
      best.title=t('openRecord');
      best.addEventListener('click',()=>changeView('day',{key:score.dates[id]}));
    }
    const currentPeriod=make('strong','period-value',qtyLabel(totals[id]||0,it.unit));
    row.append(name,currentPeriod,best,make('span','all-value',qtyLabel(score.totals[id]||0,it.unit)));
    rows.push(row);
    const peak=score.heaviest[id];
    if(peak){
      const info=make('div','load-stats'),weight=make('button','max-load');
      weight.append(icon('chart'),make('strong','',t('maxLoad')+' · '+kgLabel(peak.kg)));
      weight.dataset.peak=id;
      labelButton(weight,it.name+' · '+t('showChart')+' · '+t('maxLoad'));
      weight.addEventListener('click',()=>{metricChosen=true;metric='peak:'+id;drawProgress();$('metric').focus({preventScroll:true});$('view-progress').scrollIntoView({block:'start'});});
      const date=make('button','max-load');
      date.append(make('span','',dateOnly(peak.date,true,peak.date.slice(0,4)!==today.slice(0,4))),icon('next'));
      labelButton(date,it.name+' · '+t('openRecord')+' · '+date.textContent);
      date.addEventListener('click',()=>changeView('day',{key:peak.date}));
      info.append(make('span','',t('volume')+' · '+kgLabel((volumes[id]||0)/100)),weight,date);
      rows.push(info);
    }
  }
  if(!rows.length)rows.push(make('p','no-exercises',t('noPlan')));
  $('progress-items').replaceChildren(...rows);
}
function drawMonth(){
  const start=activeMonth,last=lastOf(start);
  $('history-month').textContent=displayMonth(start);
  $('prev-month').disabled=start<=firstDay;
  $('next-month').disabled=start>=firstOf(today);
  const days=[];
  let rounds=0,sets=0,sessions=0;
  for(let key=start;key<=last;key=shift(key,1)){
    const btn=simpleDayButton(key);
    if(key===start)btn.style.gridColumnStart=String(weekIndex(start)+1);
    days.push(btn);
    if(key<=today && state.days[key]){
      const day=stats(key);
      rounds+=day.done;sets+=day.sets;
      if(day.sets)sessions++;
    }
  }
  $('calendar').replaceChildren(...days);
  $('month-stats').replaceChildren(...[[t('activeDays'),sessions],[t('rounds'),rounds],[t('sets'),sets]].map(([label,n])=>{
    const el=make('div');el.append(make('dt','',label),make('dd','',number(n)));return el;
  }));
  $('history-today').hidden=currentView==='day' && selected===today && start===firstOf(today);
}
function bindProgress(){
  window.addEventListener('resize',()=>{if(currentView==='progress')fitChartNumbers()});
  document.fonts?.ready.then(()=>{if(currentView==='progress')fitChartNumbers()});
  for(const btn of $$('[data-period]'))btn.addEventListener('click',()=>{
    if(btn.dataset.period===period)return;
    const [start,end]=rangeFor(periodFocus,period);
    periodFocus=today>=start && today<=end?today:selectedBucket||periodFocus;
    period=btn.dataset.period;selectedBucket=null;drawProgress();
  });
  $('metric').addEventListener('change',e=>{metricChosen=true;metric=e.target.value;drawProgress();});
  $('chart-prev').addEventListener('click',()=>changePeriod(-1));
  $('chart-next').addEventListener('click',()=>changePeriod(1));
  $('period-today').addEventListener('click',()=>{periodFocus=today;selectedBucket=null;drawProgress();});
  $('stats-to-hero').addEventListener('click',()=>changeView('hero',{awards:true}));
  $('open-history').addEventListener('click',()=>{
    sync();
    activeMonth=currentView==='progress'?firstOf(minDay(today,periodFocus)):currentView==='day'?firstOf(selected):firstOf(today);
    drawMonth();openPanel('history');
  });
  for (const [id,by] of [['prev-month',-1],['next-month',1]])$(id).addEventListener('click',()=>{
    const month=addMonth(activeMonth,by);
    if(month>=firstDay && month<=today){activeMonth=month;drawMonth();}
  });
  $('calendar').addEventListener('click',e=>{
    const button=e.target.closest('button[data-day]');
    if(button&&!button.disabled){$('history').close();changeView('day',{key:button.dataset.day});}
  });
  $('history-today').addEventListener('click',()=>{$('history').close();changeView('day');});
}
