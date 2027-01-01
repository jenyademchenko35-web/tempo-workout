const publicBase='https://jenyademchenko35-web.github.io/tempo-workout/';
const served=/^https?:$/.test(location.protocol);
const appRoot=served?new URL(document.documentElement.dataset.base||'./',location.href):null;
function applyStaticText(root=document.body){
  const nodes=document.createTreeWalker(root,NodeFilter.SHOW_COMMENT);
  while(nodes.nextNode()){
    const n=nodes.currentNode;
    if(n.data.startsWith('loc:') && n.nextSibling?.nodeType===Node.TEXT_NODE)n.nextSibling.data=t(n.data.slice(4));
  }
  for(const attr of ['aria-label','placeholder','title']){
    const token='data-msg-'+attr;
    for(const node of $$('['+token+']',root))node.setAttribute(attr,t(node.getAttribute(token)));
  }
}
function languageUI(){
  document.documentElement.lang=lang;
  document.documentElement.dataset.script=lang==='ru'?'cyrl':'latn';
  document.querySelector('meta[name="description"]').setAttribute('content',t('seoDescription'));
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content',t('brand'));
  const manifest=document.querySelector('link[rel="manifest"]');
  if(manifest&&appRoot)manifest.href=new URL(lang+'/manifest.webmanifest',appRoot).href;
  applyStaticText();
  document.title=currentView==='day'?t('seoTitle'):t('brand')+' — '+t(currentView);
  $('lang-code').textContent=lang.toUpperCase();
  $('active-language').textContent=languages[lang];
  $('language-name').textContent=languages[lang];
  $('language-name').lang=lang;
  $('open-language').setAttribute('aria-label',t('language')+' · '+lang.toUpperCase()+' · '+languages[lang]);
  $('open-language').title=t('language')+' · '+languages[lang];
  $('public-link').hidden=true;
  $('public-link').value=publicBase+lang+'/';
  $('copy-link-title').textContent=t('share');
  if(macSave)$('location-note').textContent=t('macNote');
  if(typeof updateAccountUI==='function')updateAccountUI();
  if(storageBlocked)storageIssue($('storage-warning').dataset.reason==='read');
  const list=['auto',...Object.keys(languages)].map(key=>{
    const isAuto=key==='auto';
    const btn=make('button','locale-choice');
    btn.dataset.locale=key;
    btn.setAttribute('aria-pressed',String(languageMode===key));
    const name=make('span','locale-name',isAuto?t('automatic'):languages[key]);name.lang=isAuto?lang:key;
    if(isAuto)btn.append(icon('globe'),name,make('small','',languages[deviceLanguage()]));
    else btn.append(make('small','locale-letters',key.toUpperCase()),name);
    if(key===languageMode)btn.append(icon('check'));
    btn.addEventListener('click',()=>chooseLanguage(key));
    return btn;
  });
  $('language-list').replaceChildren(...list);
  if(window.webkit?.messageHandlers?.tempoLocale)window.webkit.messageHandlers.tempoLocale.postMessage({mode:languageMode,language:lang});
}
function chooseLanguage(next,persistChoice=true){
  if(next!=='auto'&&!isLang(next))return;
  languageMode=next;
  lang=next==='auto'?deviceLanguage():next;
  localizeFormats();
  if(persistChoice){
    try{localStorage.setItem(languageKey,next);}catch{}
    if(appRoot && document.documentElement.hasAttribute('data-entry')){
      const url=new URL(next==='auto'?'./':next+'/',appRoot);
      try{history.replaceState(null,'',url);}catch{}
    }
  }
  $('language').close();
  clearTimeout(outgoingNotice);$('snack').hidden=true;$('status').textContent='';
  message($('file-error'),'');
  languageUI();
  updateArtSelect();
  invalidateSummary();
  rerender();
  if(session)paintCoach();
  soundUI();paintClock();
}
function bindLanguages(){
  languageUI();
  for(const id of ['open-language','settings-language'])$(id).addEventListener('click',()=>openPanel('language'));
  window.addEventListener('languagechange',()=>{if(languageMode==='auto')chooseLanguage('auto',false);});
  $('copy-link').addEventListener('click',async()=>{
    const field=$('public-link'),button=$('copy-link-title');
    try{
      if(window.webkit?.messageHandlers?.tempoShare)window.webkit.messageHandlers.tempoShare.postMessage(lang);
      else await navigator.clipboard.writeText(field.value);
      button.textContent=t('copied');
      setTimeout(()=>{button.textContent=t('share');},2500);
    }catch{field.hidden=false;field.focus();field.select();}
  });
}
