// Runs in the tracker model context. No browser, storage or current user's data.
const same=(actual,expected,label='')=>assert.equal(JSON.stringify(actual),JSON.stringify(expected),label+' '+JSON.stringify(actual));
const roundTrip=s=>decode(encodeState(s));
const invalid=(source,alter)=>{const data=copy(source);alter(data);assert.throws(()=>roundTrip(data));};
today='2027-01-01';
const previousDay=shift(today,-2),monday=mondayOf(today);
same(monday,'2026-12-28');
const nextMonday=shift(monday,7);
same(starterPlan('home'),stock(5,20,10,60));
same(starterPlan('gym').items.map(x=>x.id),['bench','squat','curl']);
same(starterPlan('custom').items,[]);
assert.throws(()=>starterPlan('other'));
const plan=starterPlan('home');plan.items[0].qty=4;
assert.equal(starterPlan('home').items[0].qty,20);
const goalsOnly=changeGoal(makeState(),today,3,15);
assert.equal(goalsOnly.format,'temp-5');
same(weeklyGoalFor(shift(monday,-1),goalsOnly),null);
same(weeklyGoalFor(monday,goalsOnly),{days:3,sets:15});
same(weeklyGoalFor(nextMonday,goalsOnly),{days:3,sets:15});
const changed=changeGoal(goalsOnly,shift(today,5),0,10);
const removed=changeGoal(changed,shift(today,12),0,0);
same(weeklyGoalFor(today,removed),{days:3,sets:15});
same(weeklyGoalFor(nextMonday,removed),{days:0,sets:10});
same(weeklyGoalFor(shift(nextMonday,14),removed),null);
same(roundTrip(removed).weeklyGoals,removed.weeklyGoals);
same(weeklyGoalFor(nextMonday,goalsOnly),{days:3,sets:15},'immutable');
assert.ok(!assessGoal({days:3,sets:7},{active:2,sets:20}).achieved);
assert.ok(!assessGoal({days:3,sets:7},{active:3,sets:6}).achieved);
assert.ok(assessGoal({days:3,sets:7},{active:3,sets:8}).achieved);
assert.ok(assessGoal({days:0,sets:7},{active:1,sets:8}).achieved);
same(assessGoal({days:0,sets:0},{active:2,sets:6}),null);
assert.equal(assessGoal({days:1,sets:0},{active:3,sets:8}).items[0].fraction,1);
for(const pair of [[8,0],[0,1681],['0',1],[1,2.5],[-1,1],[1,-1],[NaN,1],[0,null]]){
  assert.throws(()=>changeGoal(makeState(),today,...pair));
  invalid(removed,s=>s.weeklyGoals[monday]={days:pair[0],sets:pair[1]});
}
for(const key of ['bad',today,'2027-02-29'])invalid(removed,s=>s.weeklyGoals[key]={days:1,sets:1});
invalid(removed,s=>s.weeklyGoals=[]);
invalid(removed,s=>s.format='temp-4');
console.log('PASS weekly targets across New Year, off and one-metric variants, bounds, presets and backup validation');

state=changeGoal(makeState(),today,3,10);
state.days[today]={push:[20,20,20,20,20,20],abs:[10,10,10,10]};
let d=stats(today);
same([d.sets,d.plannedDone,d.extra,d.total,d.done,d.percent,d.finished],[10,9,1,10,4,90,false]);
same(d.pending.map(it=>it.id),['abs']);
same([d.items[0].amount,d.items[0].limit,d.items[0].inPlan],[120,100,5]);
invalidateSummary();assert.equal(milestones().xp,100);
assert.equal(goalProgress(today).goal.achieved,false);
state.days[today].abs.push(10);
invalidateSummary();d=stats(today);assert.equal(milestones().xp,135);
same([d.done,d.percent,d.finished,d.pending.length],[5,100,true,0]);
state.days[today].push.push(15);invalidateSummary();
assert.equal(milestones().xp,145,'single completion bonus');
assert.equal(weekTotals(monday,today).xp,145);
same(roundTrip(state).days,state.days);
for(const fmt of ['temp-2','temp-3','temp-4'])invalid(state,s=>{delete s.weeklyGoals;s.format=fmt;});
invalid(state,s=>s.days[today].squat=[10]);
invalid(state,s=>s.days[today].push=Array(21).fill(1));
const limit=copy(state);limit.days[today].push=Array(20).fill(1);
assert.equal(recordedRoutine(today,roundTrip(limit)).items[0].targets.length,20);
state.days[monday]={abs:[10]};state.days[previousDay]={push:[12]};
state.days[shift(today,1)]={push:[10,10,10]};invalidateSummary();
const g=goalProgress(today);
same([g.goal.achieved,g.total.active,g.total.sets,g.total.reps,g.total.seconds],[true,3,14,207,0]);
same(g.total.days,[1,0,1,0,12,null,null]);
same(shareSummary(compareWeek(today)),{start:monday,end:today,active:3,sets:14,reps:207,seconds:0,xp:165,days:[true,false,true,false,true,null,null]});
same(exerciseSessions('push').map(s=>s.date),[previousDay,today]);
same(exerciseSessions('push',previousDay).map(s=>s.date),[previousDay]);
same(exerciseSessions('curl'),[]);
assert.throws(()=>exerciseSessions('missing'));
console.log('PASS extra sets contribute to totals, XP and weekly goals only, with 20-set cap and no early completion');

state=changeGoal(makeState(),today,2,5);
state.hero={name:'PrivateAthlete',named:true,look:'newyear'};
state.custom.u234567={name:'PrivateMove',unit:'rep',qty:5,art:'push'};
const uneven={rounds:3,rest:60,off:false,items:[
  {id:'bench',qty:8,kg:100,targets:[{qty:8,kg:100},{qty:7,kg:110},{qty:6,kg:112.5},{qty:5,kg:115}]},
  {id:'plank',qty:30,targets:[{qty:30},{qty:45}]},
  {id:'u234567',qty:5,targets:[{qty:5}]}
]};
state.rules[monday]=Object.fromEntries([0,1,2,3,4].map(i=>[i,copy(uneven)]));
state.days={
 [today]:{bench:[makeSet(8,100),makeSet(7,110),makeSet(6,112.5),makeSet(5,115),makeSet(4,117.5)],plank:[30,45,21],u234567:[6]},
 [monday]:{bench:[makeSet(12,91.15),makeSet(9,98.4)],plank:[20]},
 [shift(monday,1)]:{bench:[8]},
 [previousDay]:{bench:[makeSet(10,97.5),makeSet(7,110),makeSet(5,112.5),makeSet(5,112.5)],plank:[21,45]},
 [shift(today,-1)]:{u234567:[11]}
};
state=roundTrip(state);invalidateSummary();
assert.equal(state.hero.look,'newyear');
assert.equal(state.format,'temp-5');
d=stats(today);
same([d.sets,d.total,d.done,d.plannedDone,d.extra,d.finished],[9,7,4,7,2,true]);
const presses=exerciseSessions('bench');
same(presses.map(s=>s.date),[monday,shift(monday,1),previousDay,today]);
same(presses.map(s=>s.peak),[9840,null,11250,11750]);
same(presses.map(s=>s.best),[12,8,10,8]);
same(presses.map(s=>s.volume),[197940,null,287000,329000]);
same(presses.map(s=>s.amount),[21,8,27,30]);
same(sessionRecords(presses,'peak').map(p=>[p.best,p.at,p.improved]),[[9840,0,true],[9840,0,false],[11250,2,true],[11750,3,true]]);
same(sessionRecords(presses,'best').map(p=>p.at),[0,0,0,0]);
same(sessionRecords(presses,'volume').at(-1).best,329000);
assert.throws(()=>sessionRecords(presses,'unknown'));
const comparison=compareSets(presses.at(-1),presses.at(-2));
same(comparison.map(s=>[s.qty,s.kg,s.extra]),[[-2,250,false],[0,0,false],[1,0,false],[0,250,false],[null,null,true]]);
same(compareSets(presses[0],presses[2]).at(-1).now,null);
same(compareSets(presses[1],presses[0])[0].kg,null);
same(compareSets({sets:[{qty:3,kg:1.05}],planned:1},{sets:[{qty:3,kg:.96}]})[0].kg,9);
same(exerciseSessions('plank').map(s=>[s.amount,s.peak]),[[20,null],[66,null],[96,null]]);
const zero=copy(state);zero.days[today].bench=[{kg:0,qty:8}];
same([exerciseSessions('bench',today,zero).at(-1).peak,exerciseSessions('bench',today,zero).at(-1).volume],[0,0]);
const after=repeatExercise(today,'bench',uneven);
assert.equal(after.items[0].targets.length,5);
assert.equal(after.items[0].targets[4].kg,117.5);
assert.equal(after.rounds,5);
same(uneven.items[0].targets.length,4);
same(after.items.slice(1),uneven.items.slice(1));
const add=repeatExercise(today,'plank',stock());
same(add.items[2].targets,[{qty:30},{qty:45},{qty:21}]);
same(add.items.slice(0,2),stock().items);
same(repeatExercise(today,'bench',{...stock(),off:true}).items.length,1);
assert.throws(()=>repeatExercise(today,'push',stock()));
const full={...stock(),items:Object.keys(defaults).slice(0,12).map(id=>({id,qty:5}))};
assert.throws(()=>repeatExercise(today,'u234567',full));
const pic=shareSummary(compareWeek(today)),json=JSON.stringify(pic);
same(Object.keys(pic),['start','end','active','sets','reps','seconds','xp','days']);
for(const key of ['PrivateAthlete','PrivateMove','kg','117.5','bench','plank','u234567','weight','volume'])assert.ok(!json.includes(key));
assert.equal(pic.seconds,182);
assert.equal(pic.xp,milestones().xp);
assert.equal(pic.reps,milestones().reps);
assert.equal(pic.sets,milestones().sets);
console.log('PASS chronological records, missing and zero weights, set comparison, timed exercise, safe repeat and private image model');

// Vary the two target lengths independently. An extra set on the shorter
// exercise must not unlock any remaining round of the longer exercise.
let cases=0;
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
  const source=makeState();
  source.format='temp-5';
  const row=(id,n)=>({id,qty:1,targets:Array.from({length:n},()=>({qty:1}))});
  source.rules[today]={[weekIndex(today)]:{off:false,rest:30,rounds:Math.max(a,b),items:[row('push',a),row('abs',b)]}};
  for(let x=0;x<=a+2;x++)for(let y=0;y<=b+2;y++){
    source.days[today]={push:Array(x).fill(1),abs:Array(y).fill(1)};
    const actual=stats(today,source);
    const complete=Array.from({length:Math.max(a,b)},(_,i)=>
      (i>=a||i<x)&&(i>=b||i<y));
    const current=complete.indexOf(false);
    const done=current===-1?complete.length:current;
    const counted=Math.min(x,a)+Math.min(y,b);
    const next=[];
    if(x===done&&x<a)next.push('push');
    if(y===done&&y<b)next.push('abs');
    same([actual.done,actual.finished,actual.plannedDone,actual.extra,actual.sets,actual.percent],
      [done,current===-1,counted,x+y-counted,x+y,Math.round(100*counted/(a+b))]);
    same(actual.pending.map(i=>i.id),next);
    cases++;
  }
}
assert.equal(cases,900);
console.log('PASS '+cases+' combinations of independent exercise lengths, extras and unfinished rounds');
