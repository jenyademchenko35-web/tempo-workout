// A public OAuth client. The client ID is not a secret. Authorization codes
// are exchanged with PKCE. Only the application's own folder is requested.
const yandexClient='f63791f5fb254494b9466ab3e2e3f9b5';
const diskScope='cloud_api:disk.app_folder';
const tempoOrigin='https://jenyademchenko35-web.github.io';
const authReturn=tempoOrigin+'/tempo-workout/auth/';
const localOrigin='http://127.0.0.1:18837';
const localReturn=localOrigin+'/auth/';
const nativeReturn='io.github.jenyademchenko35web.tempo://oauth/complete';
const manualReturn='https://oauth.yandex.ru/verification_code';
const diskEndpoint='https://cloud-api.yandex.net/v1/disk/resources';
const diskScopesAllowed=scope=>scope===undefined||scope===diskScope;
function syncRandom(length=16){
  const bytes=crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
}
// OAuth codes are opaque. Keep the entire value, including letter case and
// punctuation. Reject pasted URLs, spaces and control characters.
function validAuthCode(code){
  return typeof code==='string'&&code.length>0&&code.length<=2048&&
    !/[^\x21-\x7e]/.test(code)&&!code.includes('://');
}
async function prepareAuthorization(manual,callback=authReturn){
  if(!globalThis.crypto?.subtle)throw syncFault('unsupported');
  const redirect=manual?manualReturn:callback;
  if(![authReturn,manualReturn,localReturn,nativeReturn].includes(redirect))throw syncFault('unsupported');
  const verifier=syncRandom(32),nonce=syncRandom(24);
  const hashed=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier));
  const challenge=btoa(String.fromCharCode(...new Uint8Array(hashed))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const params=new URLSearchParams({response_type:'code',client_id:yandexClient,scope:diskScope,
    redirect_uri:redirect,force_confirm:'yes',state:nonce,
    code_challenge:challenge,code_challenge_method:'S256'});
  return {verifier,nonce,url:'https://oauth.yandex.ru/authorize?'+params,manual,redirect,expires:Date.now()+600000};
}
function authMessage(event,request){
  if(!request||request.manual||!request.popup||![authReturn,localReturn].includes(request.redirect)||
     event.origin!==new URL(request.redirect).origin||event.source!==request.popup)return null;
  const data=event.data;
  if(!object(data)||data.channel!=='tempo.auth.v1'||data.state!==request.nonce)return null;
  return data.error||!validAuthCode(data.code)?{error:true}:{code:data.code};
}
function transferURL(value){
  if(typeof value!=='string'||value.length>8192)throw syncFault('invalid');
  let url;
  try{url=new URL(value);}catch{throw syncFault('invalid');}
  if(url.protocol!=='https:'||url.username||url.password||url.port||url.hash||
     !/(?:^|\.)yandex\.(?:net|ru|com)$/.test(url.hostname))throw syncFault('invalid');
  return url.href;
}
function requestIssue(status){
  if(status===401)return syncFault('expired');
  if(status===403)return syncFault('permissions');
  if(status===404||status===409||status===412||status===423)return syncFault('race');
  if(status===413||status===507)return syncFault('large');
  if(status===429)return syncFault('limit');
  if(status>=300&&status<400)return syncFault('redirect');
  return syncFault(status>=400&&status<=599?'http'+status:'network');
}
async function boundedText(response,limit){
  if(Number(response.headers.get('Content-Length'))>limit)throw syncFault('large');
  if(!response.body?.getReader){
    const body=await response.text();
    if(new TextEncoder().encode(body).length>limit)throw syncFault('large');
    return body;
  }
  const reader=response.body.getReader();
  const decoder=new TextDecoder('utf-8',{fatal:true});
  let body='',size=0;
  try{
    for(;;){
      const {value,done}=await reader.read();
      if(done)break;
      size+=value.byteLength;
      if(size>limit){await reader.cancel();throw syncFault('large');}
      body+=decoder.decode(value,{stream:true});
    }
    return body+decoder.decode();
  }finally{reader.releaseLock();}
}
// Native shells expose only these named operations. The access token never
// crosses the bridge. Web sessions keep it in a closure for this tab only.
let nativeDisk=null;
function browserDisk(send=(url,opts)=>fetch(url,opts)){
  let access='',pending=new Set(),generation=0;
  async function request(url,options={},limit=200000,download=false){
    const controller=new AbortController();
    pending.add(controller);
    const timeout=setTimeout(()=>controller.abort(),30000);
    try{
      // The browser handles the signed file's 302. No cookies, credentials
      // or custom headers may accompany this GET. Keep every other call strict.
      const response=await send(url,{mode:'cors',credentials:'omit',cache:'no-store',
        referrerPolicy:'no-referrer',signal:controller.signal,
        ...(download?{method:'GET',redirect:'follow'}:{...options,redirect:'error'})});
      if(response.redirected){
        if(!download||!response.url)throw syncFault('redirect');
        const final=new URL(transferURL(response.url));
        if(!/(^|\.)storage\.yandex\.net$/i.test(final.hostname))throw syncFault('redirect');
      }
      if(response.status===202)throw syncFault('race');
      if(response.status===400&&url==='https://oauth.yandex.ru/token')throw syncFault('invalidCode');
      if(!response.ok)throw requestIssue(response.status);
      return await boundedText(response,limit);
    }catch(e){if(e.syncKind)throw e;throw syncFault('network');}
    finally{clearTimeout(timeout);pending.delete(controller);}
  }
  return async function operation(action,args={}){
    if(action==='forget'){
      access='';generation++;
      for(const controller of pending)controller.abort();
      return true;
    }
    if(action==='resume')return false;
    if(action==='exchange'){
      const epoch=generation;
      const body=new URLSearchParams({grant_type:'authorization_code',client_id:yandexClient,
        code:args.code,code_verifier:args.verifier}).toString();
      let reply;
      try{
        reply=JSON.parse(await request('https://oauth.yandex.ru/token',
          {method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body},32768));
      }catch(e){throw syncFault(e.syncKind==='limit'?'limit':e.syncKind==='network'?'exchange':'invalidCode');}
      if(epoch!==generation)throw syncFault('cancel');
      if(!diskScopesAllowed(reply.scope)||typeof reply.access_token!=='string'||!reply.access_token)
        throw syncFault('permissions');
      access=reply.access_token;return true;
    }
    if(!access)throw syncFault('expired');
    const headers={Authorization:'OAuth '+access,Accept:'application/json'};
    if(action==='list'){
      const query=new URLSearchParams({path:'app:/',sort:'-name',limit:'100',offset:String(args.offset),
        fields:'type,_embedded.items.name,_embedded.items.type,_embedded.items.size,_embedded.items.sha256,_embedded.total'});
      return JSON.parse(await request(diskEndpoint+'?'+query,{headers}));
    }
    if(!journalVersion(args.file)||!['read','write'].includes(action))throw syncFault('invalid');
    const upload=action==='write',op=upload?'upload':'download';
    const query=new URLSearchParams({path:'app:/'+args.file});
    if(upload)query.set('overwrite','false');
    const link=JSON.parse(await request(diskEndpoint+'/'+op+'?'+query,{headers}));
    if(!object(link)||link.method!==(upload?'PUT':'GET')||link.templated===true)throw syncFault('invalid');
    // Upload/download links are pre-authorized. Do not send OAuth headers to the storage host.
    const url=transferURL(link.href);
    if(!upload)return await request(url,{},journalLimit,true);
    await request(url,{method:'PUT',body:args.body,headers:{'Content-Type':'application/json'}});
    return true;
  };
}
const webDisk=browserDisk();
function diskCall(action,args={}){return (nativeDisk||webDisk)(action,args);}

function journalRemote(call=diskCall){
  async function latest(){
    let offset=0;
    // Other files in the user-managed folder must never be opened, renamed or removed.
    while(offset<10000){
      const directory=await call('list',{offset}),page=directory?._embedded;
      if(!offset&&directory?.type==='dir'&&(!page||page.total===0&&!page.items))return null;
      if(!Array.isArray(page?.items))throw syncFault('invalid');
      const files=page.items.filter(i=>i?.type==='file'&&journalVersion(i.name))
        .sort((a,b)=>journalVersion(b.name)-journalVersion(a.name));
      if(files.length){
        const file=files[0];
        if(file.size>journalLimit)throw syncFault('large');
        return {name:file.name,stamp:typeof file.sha256==='string'?file.sha256:null};
      }
      offset+=page.items.length;
      if(!page.items.length||offset>=page.total||(!Number.isInteger(page.total)&&page.items.length<100))return null;
    }
    throw syncFault('invalid');
  }
  async function fetchHead(known=null){
    const file=await latest();
    if(!file)return null;
    // Only reuse a version already verified during this signed-in session.
    if(known&&file.stamp&&known.stamp===file.stamp&&known.revision===journalVersion(file.name))return known;
    const head=readCloudJournal(file.name,await call('read',{file:file.name}));
    return {...head,stamp:file.stamp};
  }
  async function append(remote,data){
    const account=remote?.account??syncRandom();
    const revision=(remote?.revision||0)+1;
    const commit=syncRandom();
    const {file,body}=writeCloudJournal(data,account,revision,commit,remote?.commit??null,Date.now());
    // Never replace a file. Two offline devices racing for the same number
    // must read the winner and reconcile before retrying the next number.
    await call('write',{file,body});
    let accepted;
    try{accepted=readCloudJournal(file,await call('read',{file}));}
    catch(err){
      if(['network','race'].includes(err.syncKind))throw syncFault('verify');
      throw err;
    }
    if(accepted.commit!==commit||accepted.account!==account||!sameJournal(accepted.data,data))throw syncFault('race');
    return accepted;
  }
  return {fetchHead,append};
}
