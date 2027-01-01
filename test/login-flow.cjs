// Integration test of the actual login state machine, with in-memory fixtures.
// No user accounts, credentials, OS/browser windows or network calls.
const fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const source=['yandex','account'].map(key=>fs.readFileSync('src/'+key+'.js','utf8')).join('\n');
const ready=()=>new Promise(resolve=>setImmediate(resolve));
const stub=async flow=>{
  const values=new Map();
  const events={};
  const subscribe=(name,fn)=>{
    const previous=events[name];
    events[name]=(...args)=>{previous?.(...args);fn(...args);};
  };
  const element=id=>{
    if(!values.has(id))values.set(id,{id,value:'',open:id==='account',hidden:false,
      addEventListener(type,fn){this[type]=fn;}});
    return values.get(id);
  };
  const calls=[];
  let destination='',submitted=null;
  const pop={location:{replace:url=>destination=url},close(){}};
  const page={hidden:false,addEventListener:subscribe};
  const native=flow==='native';
  const context={crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,AbortController,URL,URLSearchParams,btoa,
    setTimeout:()=>1,clearTimeout:()=>{},document:page,location:new URL(flow==='site'?
      'https://jenyademchenko35-web.github.io/tempo-workout/ru/':flow==='file'?'file:///sample.html':'http://127.0.0.1:18837/'),
    navigator:{onLine:true},window:{open:()=>pop},addEventListener:subscribe,
    object:v=>v&&typeof v==='object',syncFault:kind=>Object.assign(new Error(kind),{syncKind:kind}),
    $:element,t:key=>key,accountSession:()=>({}),journalSaved:null,
    platform:native?async(op,args)=>{calls.push(op);if(op==='launch')destination=args.url;
      if(op==='exchange')submitted=args;return true;}:null,
    fakeSend:async(_url,options)=>{
      submitted=Object.fromEntries(new URLSearchParams(options.body));
      return new Response(JSON.stringify({access_token:'local-fixture'}));
    },
    signal:()=>calls.push('review')};
  context.fetch=context.fakeSend;
  vm.createContext(context);vm.runInContext(source,context);
  vm.runInContext('nativeDisk=platform; localCanSync=()=>true;updateAccountUI=()=>{};performSync=async()=>signal();bindAccount();',context);
  const run=s=>vm.runInContext(s,context);
  await run('startAuthorization()');
  const url=new URL(destination),nonce=url.searchParams.get('state');
  assert.equal(url.searchParams.get('scope'),'cloud_api:disk.app_folder');
  const expected={native:'io.github.jenyademchenko35web.tempo://oauth/complete',site:'https://jenyademchenko35-web.github.io/tempo-workout/auth/',local:'http://127.0.0.1:18837/auth/',file:'https://oauth.yandex.ru/verification_code'};
  assert.equal(url.searchParams.get('redirect_uri'),expected[flow]);
  assert.equal(element('code-form').hidden,flow!=='file');
  const code='Yq8aZc4UPq12hJxL';
  if(native){
    page.hidden=true;run('nativeAuthorizationReturn(authRequest.nonce,true)');
    assert.equal(submitted,null);
    page.hidden=false;events.visibilitychange();
  }else if(flow==='file'){
    const input=element('yandex-code');
    input.value='  '+code+'  ';input.input({target:input});
    assert.equal(element('exchange-code').disabled,false);
    element('code-form').submit({preventDefault(){}});
  }else{
    events.message({origin:context.location.origin,source:pop,data:{channel:'tempo.auth.v1',state:nonce,code}});
  }
  await ready();await ready();
  if(native){
    assert.equal(submitted.nonce,nonce);
    assert.equal(submitted.code,undefined);
  }else assert.equal(submitted.code,code);
  assert.equal(calls.filter(x=>x==='review').length,1);
  assert.equal(element('yandex-code').value,'');
  assert.equal(run('hasConnection'),true);
  assert.equal(run('authRequest'),null);
  console.log('PASS '+flow+' -> sign-in -> explicit journal review');
};
(async()=>{for(const type of ['native','local','site','file'])await stub(type);})().catch(e=>{console.error(e);process.exitCode=1;});
