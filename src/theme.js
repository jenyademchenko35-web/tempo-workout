const appearanceKey='temp.appearance.v1';
const colorPreference=window.matchMedia('(prefers-color-scheme: dark)');
function currentAppearance(){
  try{return window.tempoTheme||localStorage.getItem(appearanceKey)||'system';}
  catch{return 'system';}
}
let appearance=currentAppearance();
function applyAppearance(choice,save=false){
  appearance=['light','dark'].includes(choice)?choice:'system';
  const theme=appearance==='system'?(colorPreference.matches?'dark':'light'):appearance;
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#111310':'#f5f6f2';
  for(const btn of $$('button[data-appearance]'))btn.setAttribute('aria-pressed',String(appearance===btn.dataset.appearance));
  if(save)try{localStorage.setItem(appearanceKey,appearance);}catch{}
  if(window.webkit?.messageHandlers?.tempoAppearance){
    window.webkit.messageHandlers.tempoAppearance.postMessage({mode:appearance,theme});
  }
}
function bindAppearance(){
  applyAppearance(appearance);
  for(const btn of $$('button[data-appearance]')){
    btn.addEventListener('click',()=>applyAppearance(btn.dataset.appearance,true));
  }
  colorPreference.addEventListener('change',()=>{if(appearance==='system')applyAppearance(appearance);});
  addEventListener('storage',e=>{if(e.key===appearanceKey||e.key===null)applyAppearance(currentAppearance());});
}
