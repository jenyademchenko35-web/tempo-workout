// Offline tests for two independently edited journals. No live Yandex calls.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {webcrypto}=require('node:crypto');
const langFiles=fs.readdirSync('src/locales').filter(row=>row.endsWith('.lang'));
const translations=Object.fromEntries(langFiles.map(file=>[file.split('.')[0], Object.fromEntries(
  fs.readFileSync('src/locales/'+file,'utf8').trim().split('\n').map(row=>row.split('=')))]));
const src=['i18n','model','routines','challenge','trends','sync-model','yandex','sync-service']
  .map(file=>fs.readFileSync('src/'+file+'.js','utf8')).join('\n').replace('__TEMPO_TRANSLATIONS__',JSON.stringify(translations));
const context={URL,URLSearchParams,TextDecoder,TextEncoder,btoa,atob,crypto:webcrypto,console,AbortController,Response,assert,setTimeout,clearTimeout};
vm.runInNewContext(src+'\n(async()=>{'+fs.readFileSync('test/sync-cases.js','utf8')+'\n})()',context).catch(err=>{console.error(err);process.exitCode=1;});
