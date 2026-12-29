let previewLook=null;
function runnerArt(look,mini=false){
  const node=$(mini?'face-template':'runner-template').content.firstElementChild.cloneNode(true);
  node.dataset.look=look.id;
  node.style.setProperty('--tone',look.color);
  node.style.setProperty('--trim',look.trim);
  return node;
}
function drawRunner(host,look){
  if(host.dataset.look===look.id && host.firstElementChild)return;
  host.dataset.look=look.id;
  host.replaceChildren(runnerArt(look));
}
function awardArt(award){
  const picture=icon('star');
  picture.setAttribute('class','award-art');
  picture.querySelector('use').setAttribute('href','#award-'+award.icon);
  return picture;
}
function showAward(award){
  const score=milestones(),obtained=score.unlocked[award.id];
  $('award-picture').replaceChildren(awardArt(award));
  $('award-title').textContent=award.name;
  $('award-desc').textContent=award.desc+'.';
  $('award-status').textContent=obtained?t('earned',{date:dateOnly(obtained,false,true)}):fractionText(number(Math.min(award.goal,score[award.key])),number(award.goal));
  $('award-status').classList.toggle('earned',!!obtained);
  openPanel('award-info');
}
function drawProfile(lookId=null){
  previewLook=lookId;
  const score=milestones(),level=score.level,low=baseXP(level),high=baseXP(level+1);
  const showing=looks.find(s=>s.id===lookId)||score.look;
  drawRunner($('profile-art'),showing);
  $('profile-banner').classList.toggle('preview',!!lookId);
  $('level-number').textContent=lookId?t('preview'):t('level',{n:level});
  $('xp-total').textContent=number(score.xp)+' XP';
  $('pet-name').textContent=state.hero.named?state.hero.name:t('brand');
  $('pet-name').classList.toggle('long-name',state.hero.name.length>9);
  $('pet-name').classList.toggle('longest-name',state.hero.name.length>15);
  $('streak').querySelector('span').textContent=t('streak')+' · '+daysLabel(score.streak);
  $('xp-caption').textContent=t('xpNext',{xp:number(high-score.xp),n:level+1});
  const bar=$('xp-bar');
  bar.setAttribute('aria-valuemin',String(low));
  bar.setAttribute('aria-valuemax',String(high));
  bar.setAttribute('aria-valuenow',String(score.xp));
  bar.querySelector('i').style.width=((score.xp-low)/(high-low)*100)+'%';
  $('auto-look').checked=state.hero.look==='auto';
  const choices=looks.map(look=>{
    const locked=look.challenge?!score.week.earned:look.level>level,main=look.id===score.look.id,preview=look.id===lookId;
    const button=make('button','look');
    button.dataset.look=look.id;
    button.classList.toggle('locked',locked);
    button.classList.toggle('is-preview',preview);
    button.setAttribute('aria-pressed',String(main));
    const lookArt=make('span','look-picture');
    lookArt.append(runnerArt(look,true));
    if(locked||main)lookArt.append(icon(locked?'lock':'check'));
    button.append(lookArt,make('span','',look.title));
    button.title=locked?(look.challenge?t('inviteIntro'):t('tryOn',{n:look.level})):main?t('currentLook'):t('chooseLook');
    if(locked)button.setAttribute('aria-label',look.title+', '+button.title);
    button.addEventListener('click',()=>{
      if(readStorage()){onDataChange();return;}
      if(look.challenge && locked){showChallenge(look.id);return;}
      if(locked)drawProfile(look.id===previewLook?null:look.id);
      else{
        state.hero.look=look.id;persist();drawProfile();draw();
      }
      animate($('profile-banner'));
      if($('profile-banner').getBoundingClientRect().bottom<100)$('profile-banner').scrollIntoView({block:'start'});
    });
    return button;
  });
  $('looks').replaceChildren(...choices);
  const upcoming=looks.find(s=>s.level>level);
  $('look-note').textContent=lookId?t('previewHint',{name:showing.title,n:showing.level}):
    upcoming?t('nextLook',{name:upcoming.title,n:upcoming.level}):score.week.earned?t('allLooks'):t('neonGift');
  const unlocks=Object.keys(score.unlocked).length;
  $('awards-total').textContent=unlocks+' / '+awardCatalog.length;
  const badges=awardCatalog.map(award=>{
    const unlocked=score.unlocked[award.id];
    const button=make('button','medallion'+(unlocked?' unlocked':''));
    button.dataset.award=award.id;
    const disc=make('span','disc');
    disc.append(awardArt(award));
    const info=make('span','medal-copy');
    info.append(make('strong','',award.name),make('small','',unlocked?dateOnly(unlocked,false,true):fractionText(number(score[award.key]),number(award.goal))));
    button.title=award.desc;
    button.append(disc,info,icon(unlocked?'check':'lock'));
    button.addEventListener('click',()=>showAward(award));
    return button;
  });
  $('awards').replaceChildren(...badges);
}
function bindProfile(){
  $('name-change').addEventListener('click',()=>{
    $('name-input').value=state.hero.named?state.hero.name:t('brand');
    openPanel('rename');$('name-input').select();
  });
  $('rename-form').addEventListener('submit',e=>{
    e.preventDefault();
    if(readStorage()){onDataChange();return;}
    const name=$('name-input').value.trim().replace(/\s+/g,' ');
    if(!tidyText(name,24)){$('name-input').focus();return;}
    state.hero.name=name;state.hero.named=true;persist();$('rename').close();drawProfile();
  });
  $('about-xp').addEventListener('click',()=>{
    const day=stats(today);
    $('experience-example').textContent=day.off?t('restToday'):
      t('xpExample',{sets:setsLabel(day.total),xp:number(day.total*10+25)});
    openPanel('about-level');
  });
  $('auto-look').addEventListener('change',()=>{
    if(readStorage()){onDataChange();return;}
    state.hero.look=$('auto-look').checked?'auto':milestones().look.id;
    persist();drawProfile();draw();
  });
}
