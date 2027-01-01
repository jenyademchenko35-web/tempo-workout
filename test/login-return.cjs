// Run the actual static callback without a browser session or a network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('src/auth-return.js','utf8');
const state='fedcba'.repeat(8);
const sample='Test8QxJLz92p3Lt';
function returned(address,code,usingChannel=false){
  const location=new URL(address);
  location.searchParams.set('state',state);
  location.searchParams.set('code',code);
  const out={};
  const page={close:()=>out.closed=true};
  if(!usingChannel)page.opener={postMessage:(data,origin)=>{out.data=data;out.target=origin;}};
  else page.BroadcastChannel=true;
  page.top=page.self=page;
  class Channel {
    constructor(name){out.name=name;}
    postMessage(message){out.data=message;}
    close(){}
  }
  vm.runInNewContext(source,{window:page,location,URLSearchParams,BroadcastChannel:Channel,
    navigator:{language:'ru'},document:{documentElement:{},getElementById:()=>({})},
    history:{replaceState:(a,b,path)=>out.path=path}});
  return out;
}
for(const address of ['http://127.0.0.1:18837/auth/','https://jenyademchenko35-web.github.io/tempo-workout/auth/']){
  for(const value of [sample,'0123456','App1-ABC+/=~_7']){
    const output=returned(address,value);
    assert.equal(output.target,new URL(address).origin);
    assert.equal(output.path,new URL(address).pathname);
    assert.equal(output.data.code,value);
    assert.equal(output.data.state,state);
    assert.equal(output.data.error,false);
    assert.equal(output.closed,true);
    const broadcast=returned(address,value,true);
    assert.equal(broadcast.data.code,value);
    assert.equal(broadcast.name,'tempo.auth.'+state);
  }
}
const form=fs.readFileSync('src/account.html','utf8').match(/<input id="yandex-code"[\s\S]*?>/)[0];
assert.doesNotMatch(form,/inputmode="numeric"|pattern=|maxlength="7"/);
console.log('PASS real callback script, two browser origins, popup/channel return, query cleanup and full fallback text');
