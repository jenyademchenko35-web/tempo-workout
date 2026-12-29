(()=>{
  let mode=window.tempoTheme;
  try {mode=mode||localStorage.getItem('temp.appearance.v1');}catch{}
  const scheme=mode==='light'||mode==='dark'?mode:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  document.documentElement.dataset.theme=scheme;
  document.querySelector('meta[name="theme-color"]').content=scheme==='dark'?'#111310':'#f5f6f2';
})();
