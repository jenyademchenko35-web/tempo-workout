if ('serviceWorker' in navigator && appRoot) {
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register(new URL('sw.js',appRoot),{
      scope:appRoot.href, updateViaCache:'none'
    }).catch(()=>{});
  },{once:true});
}
