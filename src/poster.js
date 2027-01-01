// The renderer receives only aggregate values allowed in an image. It has no
// dependency on the text report's optional exercise and weight details.
let posterRevision=0,posterFile=null;
let saveNativePoster=null;
function posterInlineArt(source,width,height){
  const svg=source.cloneNode(true);
  svg.setAttribute('width',width);svg.setAttribute('height',height);
  if(svg.classList.contains('runner')){
    svg.querySelectorAll('.normal-eye,.happy-eye,.gear:not(.face-speed)').forEach(part=>part.remove());
    const defs=document.createElementNS('http://www.w3.org/2000/svg','defs');
    for(const id of ['dotgrid','glint','soleBolt','trackline']){
      if($(id))defs.append($(id).cloneNode(true));
    }
    svg.prepend(defs);
  }else{
    svg.setAttribute('fill','#f8faf4');
    svg.querySelector('rect').setAttribute('fill','#c1fa58');
    svg.querySelector('path').setAttribute('fill','#171b14');
  }
  const image=new Image();
  return new Promise(resolve=>{
    image.onload=()=>resolve(image);image.onerror=()=>resolve(null);
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  });
}
async function drawPoster(canvas,info,revision){
  const runner=$('runner-template').content.firstElementChild;
  const logo=document.querySelector(lang==='ru'?'.cyrl-logo':'.latin-logo');
  const [mascot,brand]=await Promise.all([posterInlineArt(runner,1280,750),
    posterInlineArt(logo,lang==='ru'?592:704,160),document.fonts?.ready]);
  if(revision!==posterRevision)return false;
  const ctx=canvas.getContext('2d',{alpha:false});
  const white='#fafbf7',ink='#151914',green='#c1fa58',grey='#b6beaf';
  function rect(x,y,w,h,r,color){
    ctx.fillStyle=color;ctx.beginPath();
    ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();ctx.fill();
  }
  function type(value,x,y,maxWidth,size,weight,color,align='left'){
    ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;
    ctx.font=weight+' '+size+'px Onest, sans-serif';
    const ratio=maxWidth/Math.max(1,ctx.measureText(value).width);
    if(ratio<1)ctx.font=weight+' '+Math.floor(size*ratio)+'px Onest, sans-serif';
    ctx.fillText(value,x,y,maxWidth);
    return ctx.measureText(value).width;
  }
  function tick(x,y){
    ctx.strokeStyle=ink;ctx.lineWidth=9;ctx.lineJoin='round';ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(x-17,y);ctx.lineTo(x-5,y+12);ctx.lineTo(x+19,y-14);ctx.stroke();
  }
  const gradient=ctx.createLinearGradient(0,0,1050,1120);
  gradient.addColorStop(0,'#131612');gradient.addColorStop(1,'#272f22');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1350);
  ctx.save();ctx.transform(1,0,-.47,1,0,0);
  for(let i=0;i<9;i++){
    ctx.fillStyle=i%2?'#f0ffd004':'#f0ffd008';ctx.fillRect(315+i*170,-20,92,1390);
  }
  ctx.restore();
  if(brand)ctx.drawImage(brand,66,63,brand.width/2.5,64);
  else type(t('brand'),66,95,300,62,850,green);
  const calendarWeek=recapDates({start:info.start,end:shift(info.start,6)});
  type(calendarWeek,1014,97,620,38,560,white,'right');
  type(t('weekRecap'),61,238,958,82,760,white);
  const w=type(number(info.active),53,455,224,308,840,green);
  type('/ 7',76+w,497,215,121,630,'#818e7a');
  type(t('activeDays'),68,616,438,44,540,white);
  if(mascot)ctx.drawImage(mascot,398,278,674,395);
  for(let i=0;i<7;i++){
    const val=info.days[i],x=121+i*139.6;
    rect(x-59,707,118,159,35,val?green:val===null?'#ffffff09':'#ffffff18');
    type(shortWeek[i],x,750,96,32,620,val?ink:grey,'center');
    if(val)tick(x,811);
    else if(val===null)rect(x-12,809,24,5,2.5,'#77816e');
    else rect(x-7,804,14,14,7,'#a5af9e');
  }
  rect(60,916,960,374,54,white);
  const values=[[t('sets'),number(info.sets)]];
  if(info.reps)values.push([t('reps'),number(info.reps)]);
  if(info.seconds)values.push([t('exerciseTime'),durationText(info.seconds)]);
  const space=894/values.length;
  values.forEach(([label,value],i)=>{
    const x=93+space*(i+.5);
    if(i)rect(92+space*i,976,2,123,1,'#d9dfd5');
    type(value,x,1010,space-32,86,800,ink,'center');
    type(label,x,1094,space-30,34,560,'#54614f','center');
  });
  rect(110,1152,860,2,1,'#d8ded4');
  type('+'+number(info.xp)+' XP',114,1220,736,54,740,ink);
  rect(880,1183,88,74,25,green);
  for(const x of [901,924]){
    ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(x,1200);ctx.lineTo(x+13,1200);
    ctx.lineTo(x+25,1220);ctx.lineTo(x+7,1240);ctx.lineTo(x-7,1240);
    ctx.lineTo(x+11,1220);ctx.closePath();ctx.fill();
  }
  labelButton(canvas,[t('weekRecap'),calendarWeek,daysLabel(info.active),...values.map(([label,v])=>label+' '+v),number(info.xp)+' XP'].join(', '));
  return true;
}
function resetPoster(){
  posterRevision++;posterFile=null;
  const canvas=$('share-canvas');
  canvas.width=1080;
  canvas.removeAttribute('title');canvas.setAttribute('aria-label',t('weekRecap'));
  $('poster-save').disabled=true;
  $('poster-send').hidden=true;
  message($('poster-error'),'');
}
function switchReport(kind){
  const image=kind==='image';
  $('share-tab-image').setAttribute('aria-pressed',String(image));
  $('share-tab-text').setAttribute('aria-pressed',String(!image));
  $('poster-report').hidden=!image;
  $('text-report').hidden=image;
  if(!image){resetPoster();return;}
  if(!posterFile&&weeklyReport?.current.active)preparePoster(shareSummary(weeklyReport));
}
async function preparePoster(info){
  const revision=++posterRevision,canvas=$('share-canvas');
  $('poster-save').disabled=true;
  message($('poster-error'),'');
  try{
    if(!await drawPoster(canvas,info,revision))return;
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(revision!==posterRevision)return;
    if(!blob)throw Error();
    posterFile=new File([blob],'Tempo-'+info.start+'.png',{type:'image/png'});
    $('poster-save').disabled=false;
    if(!macSave&&!saveNativePoster&&navigator.share&&navigator.canShare?.({files:[posterFile]}))
      $('poster-send').hidden=false;
  }catch{
    if(revision===posterRevision&&!posterFile)message($('poster-error'),t('posterFailed'));
  }
}
function bindPosters(){
  $('share-tab-text').addEventListener('click',()=>switchReport('text'));
  $('share-tab-image').addEventListener('click',()=>switchReport('image'));
  $('poster-save').addEventListener('click',()=>{
    if(!posterFile||!$('week-share').open||$('poster-report').hidden)return;
    message($('poster-error'),'');
    try{
      if(saveNativePoster||window.webkit?.messageHandlers?.tempoPoster){
        const png=$('share-canvas').toDataURL('image/png').split(',')[1];
        if(saveNativePoster){
          if(!saveNativePoster(png))throw Error();
        }else window.webkit.messageHandlers.tempoPoster.postMessage(png);
        return;
      }
      const link=make('a');
      link.href=URL.createObjectURL(posterFile);link.download=posterFile.name;
      link.hidden=true;$('poster-report').append(link);
      link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    }catch{message($('poster-error'),t('posterFailed'));}
  });
  $('poster-send').addEventListener('click',async()=>{
    const file=posterFile;
    if(!file||!$('week-share').open||$('poster-send').hidden||$('poster-report').hidden)return;
    try{await navigator.share({files:[file]});}
    catch(err){if(err.name!=='AbortError'&&file===posterFile)message($('poster-error'),t('posterFailed'));}
  });
}
