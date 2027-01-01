// Session history only uses exercises that were actually logged. An unweighted
// set is different from an explicitly recorded zero kilograms.
function exerciseSessions(id,through=today,source=state){
  check(Object.hasOwn(defaults,id)||Object.hasOwn(source.custom,id));
  const unit=namesOf(id,source).unit;
  const sessions=[];
  for(const date of Object.keys(source.days).sort()){
    if(date>through)break;
    const entries=source.days[date][id];
    if(!entries?.length)continue;
    const sets=entries.map(e=>({qty:setQty(e),kg:setWeight(e)}));
    const amount=sum(sets.map(s=>s.qty)),best=Math.max(...sets.map(s=>s.qty));
    const weighted=sets.filter(s=>s.kg!=null);
    const peak=weighted.length?Math.max(...weighted.map(s=>Math.round(s.kg*100))):null;
    const volume=weighted.length?sum(weighted.map(s=>Math.round(s.kg*100)*s.qty)):null;
    const goal=planOn(date,source);
    const item=goal.items.find(it=>it.id===id);
    sessions.push({date,id,sets,amount,best,peak,volume,unit,planned:plannedSets(item,goal)});
  }
  return sessions;
}
function sessionRecords(sessions,field){
  check(['peak','volume','amount','best'].includes(field));
  let best=null,at=null;
  return sessions.map((session,index)=>{
    const value=session[field];
    const improved=value!==null&&(best===null||value>best);
    if(improved){best=value;at=index;}
    return {key:session.date,value,best,at,improved};
  });
}
function compareSets(current,prior){
  const previous=prior?.sets||[];
  return Array.from({length:Math.max(current.sets.length,previous.length)},(_,i)=>{
    const now=current.sets[i]??null,old=previous[i]??null;
    const qty=now&&old?now.qty-old.qty:null;
    const kg=now?.kg!=null&&old?.kg!=null?Math.round(now.kg*100)-Math.round(old.kg*100):null;
    return {index:i,now,old,qty,kg,extra:i>=current.planned&&!!now};
  });
}
function repeatExercise(sourceDay,id,base,source=state){
  const origin=recordedRoutine(sourceDay,source);
  const move=origin.items.find(item=>item.id===id);
  check(move);
  const plan=copy(base);
  if(plan.off){plan.items=[];plan.off=false;}
  const index=plan.items.findIndex(item=>item.id===id);
  if(index<0)plan.items.push(move);else plan.items[index]=move;
  if(plan.items.every(item=>item.targets))plan.rounds=scheduledRounds(plan);
  return validatePlan(plan,source);
}
function starterPlan(kind){
  check(['home','gym','custom'].includes(kind));
  if(kind==='home')return stock();
  const ids=kind==='gym'?['bench','squat','curl']:[];
  return {rounds:3,rest:60,off:false,items:ids.map(id=>({id,qty:defaults[id].qty}))};
}
// A change takes effect on Monday of the current week and carries forward.
// Explicit zeroes stop a goal without altering historical weeks.
function weeklyGoalFor(anchor,source=state){
  const monday=mondayOf(anchor);
  let start='';
  for(const key of Object.keys(source.weeklyGoals||{}))if(key<=monday&&key>start)start=key;
  const rule=start?source.weeklyGoals[start]:null;
  return rule&&(rule.days||rule.sets)?{days:rule.days,sets:rule.sets}:null;
}
function assessGoal(goal,actual){
  if(!goal)return null;
  const items=[['days',actual.active],['sets',actual.sets]].filter(([key])=>goal[key]>0)
    .map(([key,value])=>({key,value,target:goal[key],fraction:Math.min(1,value/goal[key])}));
  return items.length?{items,achieved:items.every(item=>item.value>=item.target)}:null;
}
function changeGoal(data,anchor,days,sets){
  check(validDay(anchor)&&whole(days,7,0)&&whole(sets,MAX_ROUNDS*MAX_ITEMS*7,0));
  const weeklyGoals={...data.weeklyGoals,[mondayOf(anchor)]:{days,sets}};
  return {...data,weeklyGoals,format:'temp-5'};
}
function goalProgress(anchor,source=state){
  const start=mondayOf(anchor),end=shift(start,6);
  const total=weekTotals(start,end<today?end:today,source);
  return {start,end,total,goal:assessGoal(weeklyGoalFor(anchor,source),total)};
}
function shareSummary(report){
  const w=report.current;
  // Keep the image export separate from the optional exercise details in the
  // Telegram text. Never include exercise names, profile, loads or backups.
  return {start:w.start,end:w.end,active:w.active,sets:w.sets,reps:w.reps,
    seconds:w.seconds,xp:w.xp,days:w.days.map(n=>n===null?null:n>0)};
}
