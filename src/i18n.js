// The build embeds all dictionaries so switching languages works offline.
const translations=__TEMPO_TRANSLATIONS__;
const languages={ru:'Русский',en:'English',de:'Deutsch',fr:'Français',es:'Español',pt:'Português',pl:'Polski'};
const localeTags={ru:'ru-RU',en:'en-US',de:'de-DE',fr:'fr-FR',es:'es-ES',pt:'pt-BR',pl:'pl-PL'};
const languageKey='temp.language.v1';
const isLang=key=>typeof key==='string' && Object.hasOwn(languages,key);
const deviceLanguage=()=>{
  const preferences=typeof navigator==='undefined'?['ru']:(navigator.languages?.length?navigator.languages:[navigator.language]);
  return preferences.map(v=>(v||'').toLowerCase().split(/[-_]/)[0]).find(isLang)||'en';
};
const storedLanguage=()=>{
  try{
    if(typeof window==='undefined')return 'auto';
    const saved=window.tempoLanguage||localStorage.getItem(languageKey);
    return isLang(saved)||saved==='auto'?saved:'auto';
  }catch{return 'auto';}
};
const routeLanguage=typeof document==='undefined'?'':document.documentElement.matches('[data-challenge],[data-plan-share]')?
  new URL(location.href).searchParams.get('lang'):document.documentElement.dataset.entry;
let languageMode=isLang(routeLanguage)?routeLanguage:storedLanguage();
let lang=languageMode==='auto'?deviceLanguage():languageMode;
let tag,pluralRules,countFormatter,daysFull,shortWeek,months,tinyMonths,calendarFormats;
function localizeFormats(){
  tag=localeTags[lang];
  pluralRules=new Intl.PluralRules(lang==='fr'?'fr-FR':tag);
  countFormatter=new Intl.NumberFormat(tag);
  const titleCase=s=>s[0].toLocaleUpperCase(tag)+s.slice(1);
  const wd=new Intl.DateTimeFormat(tag,{weekday:'long'});
  const month=new Intl.DateTimeFormat(tag,{month:'long'});
  const short=new Intl.DateTimeFormat(tag,{month:'short'});
  daysFull=Array.from({length:7},(_,i)=>titleCase(wd.format(new Date(2024,0,i+1,12))));
  months=Array.from({length:12},(_,i)=>titleCase(month.format(new Date(2024,i,1,12))));
  tinyMonths=months.map((s,i)=>short.format(new Date(2024,i,1,12)).replace(/\.$/,'').slice(0,3));
  shortWeek=t('weekShort').split(',');
  calendarFormats=['long','short'].flatMap(month=>[false,true].map(year=>new Intl.DateTimeFormat(tag,{day:'numeric',month,...year?{year:'numeric'}:{}})));
}
function t(key,params={}){
  if(/^wd[0-6]$/.test(key))return shortWeek[Number(key[2])];
  const value=translations[lang][key];
  if(typeof value!=='string')throw Error('Missing translation: '+lang+'/'+key);
  return value.replace(/{(\w+)}/g,(_,name)=>String(params[name]??''));
}
function noun(key,n){
  const words=t(key).split('~'),form=pluralRules.select(n);
  return words[form==='one'?0:form==='few'?1:words.length-1];
}
function fractionText(n,total){return t('outOf',{n,total});}
localizeFormats();
