const vm=require('node:vm');
const fs=require('node:fs');
const nodeAssert=require('node:assert/strict');
const dict=Object.fromEntries(fs.readdirSync('src/locales').map(file=>{
  const entries=fs.readFileSync('src/locales/'+file,'utf8').trim().split('\n').map(line=>line.split('='));
  return [file.slice(0,-5),Object.fromEntries(entries)];
}));
const model=fs.readFileSync('src/i18n.js','utf8').replace('__TEMPO_TRANSLATIONS__',JSON.stringify(dict))+'\n'+fs.readFileSync('src/model.js','utf8');
vm.runInNewContext(model+'\n'+fs.readFileSync('src/challenge.js','utf8')+`
const equal=(x,y,n)=>assert.equal(JSON.stringify(x),JSON.stringify(y),n);
today='2026-12-29';
state=decode(JSON.stringify({format:'temp-1',rest:60,plans:{'2026-12-29':[5,25,11]},days:{
'2026-12-24':[[20,20,20,20,20],[10,10,10,10,10]],'2026-12-25':[[20,20,20,20,20],[10,10,10,10,10]],'2026-12-28':[[20,20,20,20,20],[10,10,10,10,10]],
'2026-12-29':[[20,25],[10,11]]}}));
equal(stats(today).items.map(it=>[it.amount,it.limit]),[[45,120],[21,54]],'old actual counts + new plan');
equal([milestones().streak,milestones().bestStreak,milestones().sets,milestones().xp,milestones().level],[1,2,34,415,4]);
state.rules={...state.rules,'2026-12-26':{5:{...stock(),off:true},6:{...stock(),off:true}}};
invalidateSummary();
equal([milestones().streak,milestones().bestStreak,milestones().unlocked.chain],[3,3,'2026-12-28']);
equal(stats('2026-12-27').off,true);
equal(stats('2026-12-26').finished,false);
equal(stats('2026-12-26').percent,0);
equal(stats('2026-12-25').off,false);
equal(milestones().dates.push,'2026-12-24');
const from=JSON.stringify(state);
state=decode(from);invalidateSummary();
equal(milestones().streak,3);
today='2026-12-30';equal([milestones().streak,milestones().bestStreak],[0,3]);
state=makeState();invalidateSummary();
equal(milestones().xp,0);equal(milestones().level,1);
equal(stats(today).done,0);
const w=weekIndex(today);
state.custom.u012345={name:'Растяжка',art:'stopwatch',unit:'s',qty:25};
state.rules={[today]:{[w]:{rounds:2,rest:30,off:false,items:[{id:'u012345',qty:25},{id:'push',qty:14},{id:'squat',qty:6}]}}};
state.days[today]={push:[14,14],squat:[6],u012345:[25]};
state=decode(JSON.stringify(state));invalidateSummary();
equal([stats(today).sets,stats(today).percent,stats(today).pending.map(it=>it.id)],[4,67,['u012345','squat']]);
equal([milestones().sets,milestones().xp,milestones().rounds,milestones().seconds,milestones().reps],[4,40,1,25,34]);
equal(milestones().unlocked.mix,today);
state.days[today].squat.push(6);state.days[today].u012345.push(25);invalidateSummary();
equal(milestones().xp,85);equal(stats(today).finished,true);
for (let i=0;i<10000;i++){const lvl=levelFor(i);assert.ok(baseXP(lvl)<=i && baseXP(lvl+1)>i);}
console.log('PASS v1, v2, date-effective plans, rest days preserve planned streaks, restarts, actual reps, arbitrary timed exercise, levels');
`,{assert:nodeAssert,console});

vm.runInNewContext(model+'\n'+fs.readFileSync('src/challenge.js','utf8')+`
const day='2026-12-29';
const plus=n=>shift(day,n);
const challenge=(days,t)=>challengeWeek(days.map(plus),plus(t));
assert.equal(challenge([],0).completed.size,0);
assert.equal(challenge([0],1).completed.size,1);
assert.equal(challenge([0,2,6],6).earned,plus(6));
assert.equal(challenge([0,2,7],7).earned,null);
assert.equal(challenge([0,2,7],7).completed.size,2);
assert.equal(challenge([0,2,6,9,13],30).completed.size,3);
assert.equal(challenge([0,2,6],2).earned,null);
assert.equal(challenge([0,2,6,10],30).earned,plus(6));
console.log('PASS distinct local days, rolling week, future entries and retained Neon reward');
for (const [d,look] of [
  ['2026-11-30','neon'],['2026-12-01','newyear'],['2026-12-31','newyear'],
  ['2027-01-01','newyear'],['2027-01-14','newyear'],['2027-01-15','neon'],['2028-02-29','neon']
])assert.equal(featuredReward(d),look);
state=makeState();
today=plus(6);
state.days={[day]:{push:[20]},[plus(2)]:{abs:[10]}};
state.hero.look='newyear';
invalidateSummary();
assert.equal(milestones().look.id,'base','locked reward cannot be equipped by a backup');
state.days[today]={push:[20]};
invalidateSummary();
assert.equal(milestones().look.id,'newyear');
assert.equal(milestones().xp,30);
const exported=encodeState(state,2);
assert.equal(JSON.parse(exported).hero.look,'neon','compatible with 3.1');
assert.equal(state.hero.look,'newyear','export does not change the active look');
state=decode(exported);today=plus(151);invalidateSummary();
assert.equal(milestones().look.id,'newyear','the outfit survives the winter and a restore');
assert.equal(milestones().sets,3);
state.hero.look='neon';
const classicNeon=encodeState(state);
assert.equal(JSON.parse(classicNeon).hero.variant,undefined);
state=decode(classicNeon);invalidateSummary();
assert.equal(milestones().look.id,'neon','existing Neon selection is respected');
assert.equal(milestones().week.earned,plus(6));
assert.equal(looks.filter(x=>x.challenge).length,2);
state.hero.look='auto';invalidateSummary();
assert.equal(milestones().look.id,'base','preview does not take over automatic selection');
console.log('PASS New Year boundaries, reward access, selection, 3.1 fallback and saved data');
`,{assert:nodeAssert,console});
