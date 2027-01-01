(() => {
  'use strict';
  // This minimal callback never loads analytics or the workout application.
  const query=new URLSearchParams(location.search);
  history.replaceState(null,'',location.pathname);
  const origin=location.origin;
  if(window.top!==window.self||!['https://jenyademchenko35-web.github.io/tempo-workout/auth/',
    'http://127.0.0.1:18837/auth/'].includes(origin+location.pathname))return;
  const nonce=query.get('state'),code=query.get('code');
  const lang=(navigator.language||'en').slice(0,2);
  const notes={
    ru:'Вернись в «Темп». Если вход не завершился, выбери «Войти по коду».',
    en:'Return to Tempo. If sign-in did not finish, choose Sign in with a code.',
    de:'Zurück zu Tempo. Falls die Anmeldung noch offen ist, melde dich mit einem Code an.',
    fr:'Retourne dans Tempo. Si nécessaire, choisis la connexion par code.',
    es:'Vuelve a Tempo. Si no has iniciado sesión, elige la opción de usar un código.',
    pt:'Volte ao Tempo. Se necessário, faça login com um código.',
    pl:'Wróć do Tempo. Jeśli logowanie się nie powiodło, wybierz logowanie kodem.'
  };
  document.documentElement.lang=notes[lang]?lang:'en';
  document.getElementById('note').textContent=notes[lang]||notes.en;
  if(!nonce||!/^[a-f0-9]{48}$/.test(nonce)||query.getAll('state').length!==1)return;
  const valid=!!code&&code.length<=2048&&!/[^\x21-\x7e]/.test(code)&&!code.includes('://')&&
    query.getAll('code').length===1&&!query.has('error');
  const result={channel:'tempo.auth.v1',state:nonce,code:valid?code:null,error:!valid};
  if(window.opener)window.opener.postMessage(result,origin);
  else if('BroadcastChannel' in window){
    const bridge=new BroadcastChannel('tempo.auth.'+nonce);
    bridge.postMessage(result);bridge.close();
  }else return;
  window.close();
})();
