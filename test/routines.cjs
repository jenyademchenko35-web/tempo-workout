// Executed inside the same isolated model context as the other model tests.
const now='2026-12-29',past='2026-12-22',id='umove011';
state.hero.name='Private Athlete';
state.custom[id]={name:'Подъём на носки',unit:'rep',art:'dumbbell',qty:10,kg:25};
state.rules['2026-12-01']={1:{off:false,rounds:5,rest:75,items:[
  {id:'bench',qty:10,kg:100},{id,qty:12,kg:28.5},{id:'plank',qty:35},{id:'push',qty:20}
]}};
state.days[past]={bench:[{qty:10,kg:100},{qty:8,kg:110},{qty:6,kg:115},{qty:4,kg:120}],
  [id]:[12,{qty:9,kg:26.25}],plank:[20,40,60]};
state.days['2026-12-15']={bench:[{qty:9,kg:90},7,5,4,3]};
state.days[now]={bench:[{qty:10,kg:102.5}]};
state.days['2027-01-05']={bench:[{qty:99,kg:999}]};
state=decode(encodeState(state));
assert.equal(previousSet(now,'bench',0).kg,100);
assert.equal(previousSet(now,'bench',3).date,past);
assert.equal(previousSet(now,'bench',4).qty,3);
assert.equal(previousSet(now,'plank',2).qty,60);
assert.equal(previousSet('2026-12-15','bench',0),null);
assert.equal(previousSet(now,'push',0),null);
const original=encodeState(state),replay=recordedRoutine(past);
assert.equal(replay.rounds,4);
assert.equal(replay.rest,75);
assert.equal(plannedTotal(replay),9);
assert.equal(replay.items.length,3);
assert.equal(replay.items[0].targets[3].kg,120);
assert.equal(replay.items[1].targets[0].kg,undefined);
assert.equal(replay.items[1].targets[1].kg,26.25);
assert.equal(replay.items[2].targets[2].qty,60);
assert.equal(encodeState(state),original);
assert.throws(()=>recordedRoutine('2026-12-25'));
const packet=packRoutine(replay,state.custom),token=encodeRoutine(packet);
assert.match(token,/^[a-zA-Z0-9_-]+$/);
const plain=JSON.stringify(packet);
for(const value of [past,id,'Private','rules','days','hero','2027','plank123','exerciseId'])assert.ok(!plain.includes(value),value);
assert.deepEqual(decodeRoutine(token),packet);
const imported=unpackRoutine(decodeRoutine(token),state.custom);
assert.deepEqual(imported.plan,replay);
assert.equal(imported.custom[id].kg,25);
assert.equal(encodeState(state),original);
const collision=copy(state.custom);
collision[id].unit='s';delete collision[id].kg;
const second=unpackRoutine(packet,collision,()=>'uother11');
assert.equal(second.custom[id].unit,'s');
assert.equal(second.custom.uother11.name,'Подъём на носки (2)');
assert.equal(second.custom.uother11.unit,'rep');
assert.equal(Object.keys(collision).length,1);
const toSave=copy(state);
toSave.templates={gym:packet,home:packRoutine(standard,{})};
toSave.equipment={bar:20,pairs:[[20,2],[5,1],[1.25,1]]};
toSave.rules[now]={1:replay};
const after=decode(encodeState(toSave));
assert.equal(after.format,'temp-4');
assert.deepEqual(after.days,state.days);
assert.deepEqual(after.templates,toSave.templates);
assert.deepEqual(after.equipment,toSave.equipment);
assert.deepEqual(decode(encodeState(after)),after);
assert.equal(stats(now,after).items[2].goalN,3);
assert.equal(stats(now,after).items[2].limit,120);
for(const malformed of [[],[1,10,20,[]],[1,1,1,[['__proto__',0,[1]]]],[1,1,1,[['u123456',0,[1]]]],
  [1,1,1,[['plank',0,[20,10]]]],[1,1,1,[['bench',0,[1],[2]]]],[1,1,1,[['push',1,[0]]]],
  [1,1,1,[['push',0,[1]],['push',0,[2]]]],[1,1,1,[[['a','bogus','rep'],1,[1]]]],
  [1,1,1,[[[' ','dumbbell','rep'],0,[1]]]],[1,2,601,[['abs',0,[1]]]],
  [1,1,1,[['bench',1,...Array(21).fill([10])]]],[1,1,1,[['bench',1,[1,1.005]]]]]){
  assert.throws(()=>unpackRoutine(malformed));
  assert.throws(()=>decode(encodeState({...state,templates:{gym:malformed}})));
}
assert.throws(()=>decodeRoutine('A'.repeat(16385)));
assert.throws(()=>decodeRoutine('bad&key'));
assert.throws(()=>decode(encodeState({...state,templates:{other:packet}})));
const txt='Жим лежа: 100×10, 110x8, 115х6, 120*4\nОтжимания: 20,20,15\nПланка: 30 с, 45 с\nТяга: 62,5 кг × 8, 70.25×5';
const parsed=unpackRoutine(parseRoutineText(txt,'kg',60));
assert.equal(parsed.plan.items[0].id,'bench');
assert.equal(parsed.plan.items[0].targets[2].kg,115);
assert.equal(parsed.plan.items[1].targets[2].qty,15);
assert.equal(parsed.plan.items[2].targets[1].qty,45);
assert.equal(parsed.plan.items[3].targets[0].kg,62.5);
assert.equal(parsed.custom[parsed.plan.items[3].id].name,'Тяга');
assert.equal(unpackRoutine(parseRoutineText('Жим лёжа: 6×100, 4×110','rep',60)).plan.items[0].kg,100);
assert.equal(unpackRoutine(parseRoutineText('Пресс: 5×10','count',0)).plan.items[0].targets.length,5);
for(const text of ['A: 20, -1','A: 100×','A: 10 кг','A: 20 с, 100×10','A: 0×10','A: 0','A: 1\nA: 2','A: 10.1','A','A: ,2','Планка: 100×2','a: 1×1×1']){
  assert.throws(()=>parseRoutineText(text,'count',60),text);
}
assert.throws(()=>parseRoutineText('A: 21×1','count',0));
for(const code of Object.keys(translations)){
  lang=code;localizeFormats();
  const native=parseRoutineText(t('bench')+': 100×10, 110×8\n'+t('plank')+': 45 '+t('sec'),'kg',30);
  assert.equal(native[3][0][0],'bench');assert.equal(native[3][1][0],'plank');
}
console.log('PASS matching set history, replay, timed goals, template backup, private share format, mixed text import in seven languages');

assert.deepEqual(plateLoad(100,toSave.equipment),{weight:100,each:40,load:[[20,2]],exact:true});
assert.deepEqual(plateLoad(20,toSave.equipment),{weight:20,each:0,load:[],exact:true});
assert.equal(plateLoad(103,toSave.equipment).weight,102.5);
assert.equal(plateLoad(102.49,toSave.equipment).weight,100);
assert.equal(plateLoad(120,{bar:20,pairs:[[25,0],[20,1]]}).weight,60);
assert.deepEqual(plateLoad(32,{bar:20,pairs:[[4,1],[3,2],[1,2]]}).load,[[3,2]]);
assert.throws(()=>plateLoad(10,toSave.equipment));
for(const pairs of [[],[[20,13]],[[1,1.5]],[[0,1]],[[2.5,-1]],[[5,1],[5,2]],[[1.011,1]]]){
  assert.throws(()=>readEquipment({bar:20,pairs}));
  assert.throws(()=>decode(encodeState({...state,equipment:{bar:20,pairs}})));
}
// Independent enumeration catches greedy solutions and unwanted overshoots.
for(const sizes of [[500,400,300],[600,350,240],[250,125,50],[106,71,35],[201,102,3]]){
  const [a,b,c]=sizes,equipment={bar:15.5,pairs:[[a/100,2],[b/100,3],[c/100,4]]};
  for(let target=1550;target<=9000;target+=13){
    let best=0,fewest=0;
    for(let i=0;i<=2;i++)for(let j=0;j<=3;j++)for(let k=0;k<=4;k++){
      const added=i*a+j*b+k*c;
      if(1550+2*added<=target&&(added>best||(added===best&&i+j+k<fewest))){best=added;fewest=i+j+k;}
    }
    const result=plateLoad(target/100,equipment);
    assert.equal(result.weight,(1550+2*best)/100);
    assert.equal(sum(result.load.map(([kg,n])=>Math.round(kg*100)*n)),best);
    assert.equal(sum(result.load.map(([,n])=>n)),fewest);
    for(const [kg,n] of result.load)assert.ok(n<=equipment.pairs.find(p=>p[0]===kg)[1]);
  }
}
console.log('PASS plate inventory, non-greedy selection, decimal limits and 2,870 exhaustively cross-checked totals');
