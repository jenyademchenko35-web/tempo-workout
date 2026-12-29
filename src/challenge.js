// A qualifying window can start on any local date, including across months or years.
function challengeWeek(activeDays,day){
  let earned=null,begin=null;
  for(let i=2;i<activeDays.length;i++){
    if(activeDays[i]<=day && activeDays[i-2]>=shift(activeDays[i],-6)){
      earned=activeDays[i];begin=activeDays[i-2];break;
    }
  }
  const cutoff=shift(day,-6);
  if(!begin)begin=activeDays.find(key=>key>=cutoff&&key<=day)||day;
  const end=shift(begin,6);
  const completed=new Set(activeDays.filter(key=>key>=begin && key<=(earned||day)));
  return {earned,begin,end,completed};
}
// Both looks are earned together. Local dates only affect the initial preview.
function featuredReward(day){
  const mmdd=day.slice(5);
  return mmdd>='12-01'||mmdd<='01-14'?'newyear':'neon';
}
let previewReward=null;
function drawReward(){
  const score=milestones(),got=!!score.week.earned;
  const reward=looks.find(look=>look.challenge && look.id===(previewReward||featuredReward(today)));
  const stage=$('reward-stage');
  if(stage.dataset.look!==reward.id){
    stage.dataset.look=reward.id;
    $('neon-head').replaceChildren(runnerArt(reward,true));
  }
  for(const button of $$('#reward-choice button'))
    button.setAttribute('aria-pressed',String(button.dataset.reward===reward.id));
  const isWearing=score.look.id===reward.id;
  $('begin-challenge').textContent=got?(isWearing?t('myHero'):t('wearLook',{name:reward.title})):
    t(stats(today).off?'today':'challengeStart');
}
function drawChallenge(){
  const score=milestones(),week=score.week;
  const got=!!week.earned;
  const progress=week.completed.size+' / 3';
  drawReward();
  $('challenge-gift').textContent=t(got?'neonEarned':'neonGift');
  $('challenge-rule').textContent=t(got?'neonDaysDone':'challengeRule');
  $('challenge-count').textContent=progress;
  $('challenge-range').textContent=dateOnly(week.begin,true)+' – '+dateOnly(week.end,true);
  $('challenge-week').replaceChildren(...Array.from({length:7},(_,i)=>{
    const date=shift(week.begin,i),done=week.completed.has(date);
    const cell=make('span','challenge-date'+(done?' achieved':''));
    cell.title=displayDay(date)+(done?' · '+t('done'):'');
    cell.setAttribute('aria-label',cell.title);cell.setAttribute('role','img');
    cell.append(make('small','',shortWeek[weekIndex(date)]),done?icon('check'):make('b','',Number(date.slice(-2))));
    if(date===today)cell.setAttribute('aria-current','date');
    if(date>today)cell.classList.add('upcoming');
    return cell;
  }));
  $('challenge').classList.toggle('won',got);
}
function showChallenge(lookId){
  sync();
  previewReward=looks.find(look=>look.challenge && look.id===lookId)?.id || featuredReward(today);
  $('invite-fallback').hidden=true;
  $('invite-feedback').hidden=true;
  drawChallenge();
  openPanel('challenge');
}
async function inviteFriend(){
  // No names, statistics, referral IDs, or private data are included.
  const shareURL=publicBase+'3/?lang='+lang;
  const shareText=t('inviteMessage');
  const message=shareText+'\n'+shareURL+'\n\n'+t('channelName')+' · '+$('challenge-telegram').href;
  const field=$('invite-fallback');
  const feedback=$('invite-feedback');
  field.hidden=true;feedback.hidden=true;
  if(navigator.share && !macSave){
    try{
      await navigator.share({title:t('inviteIntro'),text:shareText+'\n'+t('channelName')+' · '+$('challenge-telegram').href,url:shareURL});
      return;
    }catch(error){if(error.name==='AbortError')return;}
  }
  try{
    if(macSave && window.webkit?.messageHandlers?.tempoInvite){
      window.webkit.messageHandlers.tempoInvite.postMessage(lang);
    }else await navigator.clipboard.writeText(message);
    feedback.textContent=t('inviteCopy');feedback.hidden=false;
  }catch{
    field.value=message;field.hidden=false;field.focus();field.select();
  }
}
function bindChallenge(){
  $('day-challenge').addEventListener('click',()=>showChallenge());
  for(const button of $$('#reward-choice button')){
    button.addEventListener('click',()=>{
      previewReward=button.dataset.reward;
      drawReward();
    });
  }
  $('invite-friend').addEventListener('click',inviteFriend);
  $('begin-challenge').addEventListener('click',()=>{
    if(readStorage()){onDataChange();return;}
    const score=milestones();
    $('challenge').close();
    if(score.week.earned){
      if(score.look.id!==previewReward){
        state.hero.look=previewReward;persist();draw();
      }
      changeView('hero');animate($('profile-banner'));
    }else changeView('day');
  });
  if(document.documentElement.hasAttribute('data-challenge')){
    showChallenge();
    $('challenge').addEventListener('close',()=>{
      if(appRoot)history.replaceState(null,'',new URL(lang+'/',appRoot));
    },{once:true});
  }
}
