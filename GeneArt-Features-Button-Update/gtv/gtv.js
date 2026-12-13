(()=>{'use strict';
const $=s=>document.querySelector(s);
const toast=$('#gtvToast');
const modal=$('#gtvAccountModal');
const storeKey='gtv_creator_profiles_v1';
const activeCodeKey='gtv_active_creator_code_v1';
const subscriptionsKey='gtv_creator_subscriptions_v1';
const social={
 youtube:{name:'YouTube',icon:'▶'},instagram:{name:'Instagram',icon:'◎'},facebook:{name:'Facebook',icon:'f'},x:{name:'X',icon:'𝕏'},
 tiktok:{name:'TikTok',icon:'♪'},twitch:{name:'Twitch',icon:'▣'},discord:{name:'Discord',icon:'◉'},website:{name:'Website',icon:'↗'}
};
const creatorPlatforms={
 vimeo:{name:'Vimeo',icon:'v',hosts:['vimeo.com']},
 dailymotion:{name:'Dailymotion',icon:'D',hosts:['dailymotion.com','dai.ly']},
 tiktok:{name:'TikTok',icon:'♪',hosts:['tiktok.com']},
 facebook:{name:'Facebook',icon:'f',hosts:['facebook.com','fb.com','fb.watch']},
 instagram:{name:'Instagram',icon:'◎',hosts:['instagram.com']},
 twitch:{name:'Twitch',icon:'▣',hosts:['twitch.tv']},
 x:{name:'X',icon:'𝕏',hosts:['x.com','twitter.com']},
 discord:{name:'Discord',icon:'◉',hosts:['discord.com','discord.gg','cdn.discordapp.com','media.discordapp.net']},
 website:{name:'Website',icon:'↗',hosts:[]}
};
let timer=0,latestCode='',selectedAvatar='avatar-01',activeSubmitCode='',currentProfileCode='',lookupPurpose='profile',previewConfirmed=false,termsAccepted=false,previewVideoId='';
const avatarIds=Array.from({length:64},(_,i)=>'avatar-'+String(i+1).padStart(2,'0'));
const avatarSprite='avatar-library.svg',svgNS='http://www.w3.org/2000/svg';
function makeAvatarSvg(id){
 const safeId=avatarIds.includes(id)?id:'avatar-01',svg=document.createElementNS(svgNS,'svg');
 svg.setAttribute('viewBox','0 0 128 128');svg.setAttribute('role','img');svg.setAttribute('aria-label','Creator avatar '+safeId);
 const use=document.createElementNS(svgNS,'use');use.setAttribute('href',avatarSprite+'#'+safeId);
 use.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',avatarSprite+'#'+safeId);svg.append(use);return svg;
}
function makeAvatarFrame(id){const frame=document.createElement('span');frame.className='gtv-avatar-frame';frame.append(makeAvatarSvg(id));return frame;}
function chooseAvatar(id){selectedAvatar=avatarIds.includes(id)?id:'avatar-01';document.querySelectorAll('.gtv-avatar-choice').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.avatar===selectedAvatar)));}
function buildAvatarPicker(){
 const host=$('#gtvAvatarChoices');host.replaceChildren();
 avatarIds.forEach((id,index)=>{const button=document.createElement('button');button.type='button';button.className='gtv-avatar-choice';button.dataset.avatar=id;button.title='Circular SVG avatar '+(index+1);button.setAttribute('aria-label','Choose circular SVG avatar '+(index+1));button.setAttribute('aria-pressed','false');button.append(makeAvatarFrame(id));button.addEventListener('click',()=>chooseAvatar(id));host.append(button);});
 chooseAvatar('avatar-01');
}

function notice(message){
 toast.textContent=message;toast.classList.add('visible');
 clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('visible'),2500);
}
function renderCreatorMemberCard(card,profile){
 if(!card||!profile)return;
 const name=String(profile.name||'GTV Beta Version creator');
 const code=String(profile.gCode||'');
 const date=profile.createdAt?new Date(profile.createdAt):null;
 const dateLabel=date&&!Number.isNaN(date.getTime())?date.toLocaleDateString(undefined,{month:'short',year:'numeric'}):'GTV BETA MEMBER';
 card.querySelector('[data-card-code]').textContent=code;
 card.querySelector('[data-card-name]').textContent=name;
 card.querySelector('[data-card-date]').textContent=dateLabel;
 card.setAttribute('aria-label','GTV Beta Version creator membership card for '+name+', G-Code '+code);
}
function roundedRectPath(ctx,x,y,width,height,radius){
 const r=Math.min(radius,width/2,height/2);
 ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+width-r,y);ctx.quadraticCurveTo(x+width,y,x+width,y+r);
 ctx.lineTo(x+width,y+height-r);ctx.quadraticCurveTo(x+width,y+height,x+width-r,y+height);
 ctx.lineTo(x+r,y+height);ctx.quadraticCurveTo(x,y+height,x,y+height-r);
 ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
}
function downloadCreatorCard(code){
 const profile=readProfiles()[String(code||'').trim().toUpperCase()];
 if(!profile){notice('Creator profile not found in this browser.');return;}
 const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1000;
 const ctx=canvas.getContext('2d');
 if(!ctx){notice('Card download is not supported by this browser.');return;}
 roundedRectPath(ctx,12,12,1576,976,76);
 const base=ctx.createLinearGradient(0,0,1600,1000);base.addColorStop(0,'#121722');base.addColorStop(.48,'#34313a');base.addColorStop(1,'#10131b');
 ctx.fillStyle=base;ctx.fill();
 ctx.save();roundedRectPath(ctx,12,12,1576,976,76);ctx.clip();
 const side=ctx.createLinearGradient(0,0,230,1000);side.addColorStop(0,'#f1d99c');side.addColorStop(.5,'#bc9147');side.addColorStop(1,'#76501e');ctx.fillStyle=side;ctx.fillRect(12,12,24,976);
 for(let i=0;i<14;i++){ctx.strokeStyle='rgba(222,190,128,'+(0.035+i*.002)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(1430,780,i*40,Math.PI*1.05,Math.PI*1.75);ctx.stroke();}
 const sheen=ctx.createLinearGradient(0,0,1500,600);sheen.addColorStop(0,'rgba(255,255,255,.10)');sheen.addColorStop(.38,'rgba(255,255,255,0)');sheen.addColorStop(1,'rgba(255,255,255,.035)');ctx.fillStyle=sheen;ctx.fillRect(12,12,1576,976);
 ctx.restore();ctx.strokeStyle='#d8b66d';ctx.lineWidth=5;roundedRectPath(ctx,15,15,1570,970,72);ctx.stroke();
 const gold=ctx.createLinearGradient(0,0,0,100);gold.addColorStop(0,'#f8e5b7');gold.addColorStop(1,'#bd9146');ctx.fillStyle=gold;ctx.beginPath();ctx.arc(145,145,58,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#22232a';ctx.font='bold 68px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('G',145,147);
 ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#fff4d9';ctx.font='bold 62px Arial,sans-serif';ctx.fillText('GTV',230,135);
 ctx.fillStyle='#d9c69d';ctx.font='bold 21px Arial,sans-serif';ctx.fillText('GENEART VIDEO THEATRE',235,172);
  ctx.fillStyle='#d9c69d';ctx.font='bold 17px Arial,sans-serif';ctx.fillText('BETA VERSION · FREE ON WEB',235,202);
 ctx.textAlign='right';ctx.fillStyle='#e7d2a4';ctx.font='bold 22px Arial,sans-serif';ctx.fillText('BETA VERSION · FREE ON WEB',1500,126);
 ctx.fillStyle='rgba(228,204,157,.75)';ctx.font='bold 35px Arial,sans-serif';ctx.fillText(')))',1495,185);ctx.textAlign='left';
 const chipX=125,chipY=270,chipW=185,chipH=140,chipGrad=ctx.createLinearGradient(chipX,chipY,chipX+chipW,chipY+chipH);
 chipGrad.addColorStop(0,'#f4e4b5');chipGrad.addColorStop(.5,'#bd9b5b');chipGrad.addColorStop(1,'#f7e7c1');ctx.fillStyle=chipGrad;roundedRectPath(ctx,chipX,chipY,chipW,chipH,22);ctx.fill();
 ctx.strokeStyle='rgba(95,70,33,.72)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(chipX+92,chipY);ctx.lineTo(chipX+92,chipY+chipH);ctx.moveTo(chipX,chipY+70);ctx.lineTo(chipX+chipW,chipY+70);ctx.moveTo(chipX+48,chipY);ctx.lineTo(chipX+48,chipY+70);ctx.moveTo(chipX+140,chipY+70);ctx.lineTo(chipX+140,chipY+chipH);ctx.stroke();
 ctx.strokeStyle='rgba(255,244,213,.8)';ctx.lineWidth=3;roundedRectPath(ctx,chipX+12,chipY+12,chipW-24,chipH-24,13);ctx.stroke();
 ctx.fillStyle='#cdb27c';ctx.font='bold 20px Arial,sans-serif';ctx.fillText('GTV BETA VERSION CREATOR MEMBERSHIP',390,290);
 ctx.fillStyle='#fff8e8';ctx.font='bold 29px Arial,sans-serif';ctx.fillText('G-CODE  /  PRIVATE PROFILE KEY',390,345);
 ctx.fillStyle='#f3d89d';ctx.font='bold 61px "Courier New",monospace';ctx.fillText(String(profile.gCode||''),390,430,1080);
 ctx.fillStyle='#d8c69f';ctx.font='bold 21px Arial,sans-serif';ctx.fillText('CARD HOLDER',130,665);
 ctx.fillStyle='#fff8e9';ctx.font='bold 50px Arial,sans-serif';ctx.fillText(String(profile.name||'GTV Beta Version creator').slice(0,32),130,730,1050);
 ctx.fillStyle='#d8c69f';ctx.font='bold 21px Arial,sans-serif';ctx.fillText('MEMBER SINCE',130,815);
 const joined=profile.createdAt?new Date(profile.createdAt):null;
 const dateText=joined&&!Number.isNaN(joined.getTime())?joined.toLocaleDateString(undefined,{month:'long',year:'numeric'}):'GTV BETA MEMBER';
 ctx.fillStyle='#fff8e9';ctx.font='bold 32px Arial,sans-serif';ctx.fillText(dateText,130,865);
 ctx.textAlign='right';ctx.fillStyle='#f0d69d';ctx.font='bold 82px Georgia,serif';ctx.fillText('GTV',1480,860);
 ctx.fillStyle='#c8b58b';ctx.font='bold 18px Arial,sans-serif';ctx.fillText('GTV BETA VERSION ACCOUNT PROOF  •  KEEP YOUR CODE PRIVATE',1480,914);ctx.textAlign='left';
 try{
  const link=document.createElement('a');
  const safeName=String(profile.name||'creator').normalize('NFKD').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,40)||'creator';
  link.download='GTV-Beta-Version-Creator-Card-'+safeName+'.png';link.href=canvas.toDataURL('image/png');
  document.body.append(link);link.click();link.remove();notice('Your GTV Beta Version creator card has been downloaded.');
 }catch(_){notice('Could not create the card image in this browser.');}
}

function readProfiles(){
 try{const value=JSON.parse(localStorage.getItem(storeKey)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}
 catch(_){return {};}
}
const demoCreatorCode='GTV-TEST-CATALOGUE';
function getCreatorProfileByCode(rawCode){
 const code=String(rawCode||'').trim().toUpperCase();
 const saved=readProfiles()[code];
 if(saved&&typeof saved==='object')return saved;
 if(code!==demoCreatorCode)return null;
 const demoVideos=(Array.isArray(window.GTV_TEST_FEED)?window.GTV_TEST_FEED:[])
  .filter(video=>video&&typeof video==='object')
  .map(video=>({
   ...video,
   contentType:['short','shorts'].includes(String(video.contentType||'video').toLowerCase())?'short':'video',
   status:'approved',
   approved:true
  }));
 if(!demoVideos.length)return null;
 return {
  name:'GTV Beta Test Catalogue',
  bio:'Demo creator profile. This sample account lets you test GTV Beta Version subscriptions and browse the catalogue videos and Shorts.',
  avatar:'avatar-01',
  youtubeChannelUrl:'',
  platforms:[],
  socials:[],
  videos:demoVideos,
  createdAt:''
 };
}
function writeProfiles(value){
 try{localStorage.setItem(storeKey,JSON.stringify(value));return true;}catch(_){return false;}
}
function subscriptionsStorageKey(){
 const owner=getRememberedProfileCode();
 return owner?subscriptionsKey+'_'+owner:'';
}
function readSubscriptions(){
 const key=subscriptionsStorageKey();if(!key)return [];
 try{const value=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(value)?Array.from(new Set(value.map(code=>String(code||'').trim().toUpperCase()).filter(Boolean))):[];}catch(_){return [];}
}
function writeSubscriptions(codes){
 const key=subscriptionsStorageKey();if(!key)return false;
 try{localStorage.setItem(key,JSON.stringify(Array.from(new Set(codes))));return true;}catch(_){return false;}
}
function removeCreatorFromAllSubscriptions(code){
 const target=String(code||'').trim().toUpperCase(),prefix=subscriptionsKey+'_';
 try{
  Object.keys(localStorage).filter(key=>key.startsWith(prefix)).forEach(key=>{
   if(key===prefix+target){localStorage.removeItem(key);return;}
   try{
    const value=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(value))localStorage.setItem(key,JSON.stringify(value.filter(item=>String(item||'').trim().toUpperCase()!==target)));
   }catch(_){}
  });
 }catch(_){}
}
function isSubscribed(code){return readSubscriptions().includes(String(code||'').trim().toUpperCase());}
function updateSubscriptionButton(button,code){
 if(!button)return;
 const subscribed=isSubscribed(code);
 button.textContent=subscribed?'Subscribed ✓':'Subscribe Me';
 button.classList.toggle('is-subscribed',subscribed);
 button.setAttribute('aria-pressed',String(subscribed));
 button.dataset.creatorCode=String(code||'').trim().toUpperCase();
}
function setCreatorSubscription(code,subscribe){
 const target=String(code||'').trim().toUpperCase();if(!target)return;
 const ownCode=getRememberedProfileCode();
 if(!ownCode){notice('Open your GTV Beta Version creator profile before managing subscriptions.');return;}
 if(subscribe&&target===ownCode){notice('You cannot subscribe to your own creator profile.');return;}
 const codes=readSubscriptions(),next=subscribe?Array.from(new Set([...codes,target])):codes.filter(item=>item!==target);
 if(!writeSubscriptions(next)){notice('Could not save your subscriptions in this browser.');return;}
 updateSubscriptionButton($('#gtvProfileGtvSubscribe'),target);
 const detailButton=$('#gtvVideoDetailSubscribe');
 if(detailButton.dataset.creatorCode===target)updateSubscriptionButton(detailButton,target);
 renderSubscriptions();renderPublicFeed();
 notice(subscribe?'Creator added to your GTV Beta Version subscriptions.':'Creator removed from your GTV Beta Version subscriptions.');
}
function createSubscriptionCard(code,profile){
 const card=document.createElement('article');card.className='gtv-subscription-card';
 const identity=document.createElement('div');identity.className='gtv-subscription-identity';
 const avatar=makeAvatarFrame(profile.avatar||'avatar-01');avatar.classList.add('gtv-subscription-avatar');
 const copy=document.createElement('div');copy.className='gtv-subscription-copy';
 const name=document.createElement('strong');name.textContent=String(profile.name||'GTV Beta Version creator');
 const bio=document.createElement('p');bio.textContent=String(profile.bio||'No bio added.');
 const videos=Array.isArray(profile.videos)?profile.videos:[];
 const shortsCount=videos.filter(video=>['short','shorts'].includes(String(video&&video.contentType||'video').toLowerCase())).length;
 const videoCount=videos.length-shortsCount;
 const count=document.createElement('span');count.className='gtv-subscription-content-count';
 count.textContent=videoCount+' videos · '+shortsCount+' Shorts';
 copy.append(name,bio,count);identity.append(avatar,copy);
 const links=document.createElement('div');links.className='gtv-subscription-links';
 const channel=validYouTubeChannelUrl(profile.youtubeChannelUrl||'');
 if(channel){const link=document.createElement('a');link.href=channel;link.target='_blank';link.rel='noopener noreferrer';link.textContent='YouTube';links.append(link);}
 (Array.isArray(profile.platforms)?profile.platforms:[]).forEach(item=>{
  const key=item&&item.platform,url=validCreatorPlatformUrl(key,item&&item.url),spec=creatorPlatforms[key];
  if(!spec||!url)return;
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=spec.name;links.append(link);
 });
 const details=document.createElement('div');details.className='gtv-subscription-details';details.append(identity);
 if(links.childElementCount)details.append(links);
 const actions=document.createElement('div');actions.className='gtv-subscription-actions';
 const open=document.createElement('button');open.type='button';open.className='gtv-subscription-open';open.textContent='View profile & videos';open.addEventListener('click',()=>showProfile(code));
 const unfollow=document.createElement('button');unfollow.type='button';unfollow.className='gtv-gtv-subscribe-button is-subscribed';unfollow.textContent='Subscribed ✓';unfollow.setAttribute('aria-pressed','true');unfollow.addEventListener('click',()=>setCreatorSubscription(code,false));
 actions.append(open,unfollow);card.append(details,actions);return card;
}
function renderSubscriptions(){
 const host=$('#gtvSubscriptionsGrid'),empty=$('#gtvSubscriptionsEmpty');if(!host||!empty)return;
 const codes=readSubscriptions(),visible=codes.map(code=>({code,profile:getCreatorProfileByCode(code)})).filter(item=>item.profile);
 host.replaceChildren();visible.forEach(item=>host.append(createSubscriptionCard(item.code,item.profile)));
 host.hidden=visible.length===0;empty.hidden=visible.length>0;
 const unavailable=codes.length>0&&!visible.length,hasOwner=Boolean(getRememberedProfileCode());
 empty.querySelector('h2').textContent=!hasOwner?'Open your creator profile':unavailable?'Subscribed profiles are unavailable':'No subscriptions yet';
 empty.querySelector('p').textContent=!hasOwner?'Open your GTV Beta Version creator profile first. Your subscriptions are saved separately for each GTV account.':unavailable?'The saved creator profiles are not available in this browser.':'Subscribe to creators from video cards or their profiles. Their profiles, videos and Shorts will appear here.';
}
function showSubscriptions(){
 setActiveMainNav('subscriptions');
 $('#gtvHomeFeedView').hidden=true;
 $('#gtvSubscriptionsView').hidden=false;
 renderSubscriptions();
}
function rememberActiveCode(code){
 try{localStorage.setItem(activeCodeKey,String(code||'').trim().toUpperCase());updateTopProfileAvatar();return true;}
 catch(_){return false;}
}
function getRememberedProfileCode(){
 try{
  const code=String(localStorage.getItem(activeCodeKey)||'').trim().toUpperCase();
  if(code&&Object.prototype.hasOwnProperty.call(readProfiles(),code))return code;
  if(code)localStorage.removeItem(activeCodeKey);
 }catch(_){}
 return '';
}
function updateTopProfileAvatar(){
 const button=$('#gtvTopProfile');
 if(!button)return;
 const code=getRememberedProfileCode();
 const profile=code?readProfiles()[code]:null;
 button.replaceChildren();
 if(profile){
  const frame=makeAvatarFrame(profile.avatar||'avatar-01');
  frame.classList.add('gtv-top-avatar-frame');
  button.append(frame);
  button.setAttribute('aria-label','Open '+String(profile.name||'your')+' profile');
  button.title='Open '+String(profile.name||'your')+' creator profile';
  button.classList.add('has-profile-avatar');
 }else{
  const svg=document.createElementNS(svgNS,'svg');
  svg.setAttribute('class','gtv-top-person-icon');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  const head=document.createElementNS(svgNS,'circle');
  head.setAttribute('cx','12');head.setAttribute('cy','8');head.setAttribute('r','3.5');
  const shoulders=document.createElementNS(svgNS,'path');
  shoulders.setAttribute('d','M4.5 20c.8-3.7 3.4-5.6 7.5-5.6s6.7 1.9 7.5 5.6');
  svg.append(head,shoulders);
  button.append(svg);
  button.setAttribute('aria-label','Open my profile');
  button.title='Open my creator profile';
  button.classList.remove('has-profile-avatar');
 }
}
function switchProfile(){
 try{localStorage.removeItem(activeCodeKey);}catch(_){}
 updateTopProfileAvatar();
 openView('lookup');
 $('#gtvLookupCode').value='';
 $('#gtvLookupError').hidden=true;
 requestAnimationFrame(()=>$('#gtvLookupCode').focus());
}
function newCode(profiles){
 // 32 independently random symbols from a 32-character alphabet = 160 bits.
 // Each registration generates a fresh value; the creator's details are never
 // used to derive or increment the code.
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
 if(!window.crypto||typeof window.crypto.getRandomValues!=='function'){
  throw new Error('Secure G-Code generation needs a secure HTTPS connection. Open GTV Beta Version over HTTPS and try again.');
 }
 for(let attempt=0;attempt<100;attempt++){
  const bytes=new Uint8Array(32);
  window.crypto.getRandomValues(bytes);
  let raw='';
  for(let i=0;i<bytes.length;i++)raw+=alphabet[bytes[i]&31];
  let code='GTV';
  for(let i=0;i<raw.length;i+=4)code+='-'+raw.slice(i,i+4);
  if(!Object.prototype.hasOwnProperty.call(profiles,code))return code;
 }
 throw new Error('A unique G-Code could not be generated. Please try again.');
}
function openView(which){
 modal.hidden=false;
 modal.classList.toggle('is-profile-mode',which==='profile');
 modal.classList.toggle('is-submit-mode',which==='submit');
 modal.classList.toggle('is-preview-mode',which==='preview');
 modal.classList.toggle('is-terms-mode',which==='terms');
 modal.classList.toggle('is-video-detail-mode',which==='video-detail');
 $('#gtvRegistrationView').hidden=which!=='register';
 $('#gtvLookupView').hidden=which!=='lookup';
 $('#gtvSubmitView').hidden=which!=='submit';
 $('#gtvPreviewView').hidden=which!=='preview';
 $('#gtvTermsView').hidden=which!=='terms';
 $('#gtvSubmissionSuccess').hidden=which!=='submission-success';
 $('#gtvRegistrationSuccess').hidden=which!=='success';
 $('#gtvProfileView').hidden=which!=='profile';
 $('#gtvVideoDetailView').hidden=which!=='video-detail';
 document.body.classList.add('gtv-modal-open');
}
function closeView(){modal.hidden=true;modal.classList.remove('is-profile-mode','is-submit-mode','is-preview-mode','is-terms-mode','is-video-detail-mode');$('#gtvPreviewFrame').src='about:blank';$('#gtvPreviewPlayer').hidden=false;$('#gtvPreviewExternalLink').hidden=true;$('#gtvVideoDetailPlayer').replaceChildren();document.body.classList.remove('gtv-modal-open');}
function resetForm(){
 $('#gtvRegistrationForm').reset();
 $('#gtvFormError').hidden=true;
 latestCode='';
 chooseAvatar('avatar-01');
}
function validUrl(value){
 try{const u=new URL(value);return (u.protocol==='https:'||u.protocol==='http:')?u.href:null;}catch(_){return null;}
}
function chosenPlatforms(){return Array.from(document.querySelectorAll('input[name="socialPlatform"]:checked'));}
function updateSocialFields(){
 const boxes=chosenPlatforms();
 if(boxes.length>4){boxes[boxes.length-1].checked=false;notice('Select up to four social platforms only.');}
 const chosen=chosenPlatforms(),host=$('#gtvSocialLinks');host.replaceChildren();
 chosen.forEach(box=>{
  const key=box.value,row=document.createElement('label');row.className='gtv-social-link-row';
  const title=document.createElement('span');title.textContent=social[key].name;
  const input=document.createElement('input');input.type='url';input.name='url_'+key;input.required=true;input.placeholder='https://…';input.maxLength=500;
  input.setAttribute('aria-label',social[key].name+' profile URL');
  row.append(title,input);host.append(row);
 });
 $('#gtvSocialCount').textContent=chosen.length+' of 4 selected';
}
function formError(message){const p=$('#gtvFormError');p.textContent=message;p.hidden=!message;}
function validCreatorPlatformUrl(platform,value){
 try{
  const spec=creatorPlatforms[platform],url=new URL(String(value||'').trim());
  if(!spec||url.protocol!=='https:')return '';
  const host=url.hostname.toLowerCase().replace(/^www\./,'');
  const allowed=platform==='website'
   ? Boolean(host)
   : spec.hosts.some(domain=>host===domain||host.endsWith('.'+domain));
  if(!allowed)return '';
  return url.origin+url.pathname+url.search;
 }catch(_){return '';}
}
function collectCreatorPlatformLinks(data,prefix){
 const links=[];
 for(const [key,spec] of Object.entries(creatorPlatforms)){
  const value=String(data.get(prefix+key)||'').trim();
  if(!value)continue;
  const url=validCreatorPlatformUrl(key,value);
  if(!url)return {links,error:'Enter a valid '+spec.name+' account URL, or leave that field empty.',field:prefix+key};
  links.push({platform:key,url});
 }
 return {links};
}
function getCreatorSubmitPlatforms(profile){
 const connected=[];
 const youtubeUrl=validYouTubeChannelUrl(profile&&profile.youtubeChannelUrl||'');
 if(youtubeUrl)connected.push({key:'youtube',name:'YouTube',accountUrl:youtubeUrl});
 (Array.isArray(profile&&profile.platforms)?profile.platforms:[]).forEach(item=>{
  const key=item&&item.platform,spec=creatorPlatforms[key],accountUrl=validCreatorPlatformUrl(key,item&&item.url);
  if(spec&&accountUrl&&!connected.some(entry=>entry.key===key))connected.push({key,name:spec.name,accountUrl});
 });
 return connected;
}
function selectedSubmitPlatform(){
 const key=$('#gtvVideoPlatform').value,profile=readProfiles()[activeSubmitCode];
 return getCreatorSubmitPlatforms(profile||{}).find(entry=>entry.key===key)||null;
}
function validPlatformVideoUrl(platform,value,accountUrl){
 const raw=String(value||'').trim();
 if(platform==='youtube'){
  const normalized=validUrl(raw);
  return youtubeVideoId(raw)&&normalized&&new URL(normalized).protocol==='https:'?normalized:'';
 }
 try{
  const url=new URL(raw),host=url.hostname.toLowerCase().replace(/^www\./,'');
  if(url.protocol!=='https:'||!accountUrl)return '';
  if(platform==='website'){
   const accountHost=new URL(accountUrl).hostname.toLowerCase().replace(/^www\./,'');
   return host===accountHost||host.endsWith('.'+accountHost)?url.href:'';
  }
  const spec=creatorPlatforms[platform];
  return spec&&spec.hosts.some(domain=>host===domain||host.endsWith('.'+domain))?url.href:'';
 }catch(_){return '';}
}
function renderSubmitPlatformOptions(profile){
 const select=$('#gtvVideoPlatform'),connected=getCreatorSubmitPlatforms(profile);
 select.replaceChildren();
 const prompt=document.createElement('option');prompt.value='';prompt.textContent='Choose a connected platform';select.append(prompt);
 connected.forEach(item=>{
  const option=document.createElement('option');option.value=item.key;option.textContent=item.name+' · connected';select.append(option);
 });
 select.value=connected.some(item=>item.key==='youtube')?'youtube':connected[0]?.key||'';
 updateSubmitPlatformCopy();
}
function updateSubmitPlatformCopy(){
 const selected=selectedSubmitPlatform(),name=selected&&selected.name||'selected platform';
 $('#gtvVideoUrlLabel').textContent=name+' video link *';
 $('#gtvVideoUrl').placeholder=selected?(selected.key==='youtube'?'https://www.youtube.com/watch?v=…':'Paste the '+name+' video or post URL'):'Choose a platform first';
 $('#gtvVideoUrlHelp').textContent=selected?'Paste a video or post link from your connected '+name+' account. The link must belong to this platform.':'Paste the video or post URL from the selected connected platform.';
 updateVideoLinkState();
}
function renderCreatorPlatformLinks(profile,targetHost){
 const host=targetHost||$('#gtvProfileVideoPlatforms');host.replaceChildren();
 const links=[];
 const youtubeUrl=validYouTubeChannelUrl(profile.youtubeChannelUrl||'');
 if(youtubeUrl)links.push({platform:'youtube',url:youtubeUrl});
 (Array.isArray(profile.platforms)?profile.platforms:[]).forEach(item=>{
  const spec=creatorPlatforms[item&&item.platform],url=validCreatorPlatformUrl(item&&item.platform,item&&item.url);
  if(spec&&url)links.push({platform:item.platform,url});
 });
 let count=0;
 links.forEach(item=>{
  const spec=item.platform==='youtube'?{name:'YouTube',icon:'▶'}:creatorPlatforms[item.platform];
  if(!spec)return;
  const link=document.createElement('a');link.className='gtv-platform-icon-link gtv-platform-icon-'+item.platform;
  link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';link.title=spec.name;
  link.setAttribute('aria-label','Open creator '+spec.name+' account');
  const icon=document.createElement('span');icon.className='gtv-platform-icon';icon.setAttribute('aria-hidden','true');icon.textContent=spec.icon;
  const name=document.createElement('span');name.className='gtv-platform-icon-label';name.textContent=spec.name;
  link.append(icon,name);host.append(link);count++;
 });
 if(!count){const empty=document.createElement('p');empty.className='gtv-platform-empty';empty.textContent='No social platforms have been added yet.';host.append(empty);}
}


function renderCreatorVideos(profile,isOwner){
 const all=Array.isArray(profile.videos)?profile.videos:[];
 const uploaded=all.filter(video=>video&&typeof video==='object');
 $('#gtvProfileVideoCount').textContent=uploaded.length+' '+(uploaded.length===1?'video':'videos');
 const host=$('#gtvProfileVideos');host.replaceChildren();
 if(!uploaded.length){
  const empty=document.createElement('div');empty.className='gtv-profile-video-empty';
  const mark=document.createElement('b');mark.textContent='▶';
  const title=document.createElement('strong');title.textContent='No videos posted yet';
  const note=document.createElement('p');note.textContent='Videos you submit through this creator account will appear here.';
  empty.append(mark,title,note);host.append(empty);return;
 }
 uploaded.forEach((video,index)=>{
  const card=document.createElement('article');card.className='gtv-profile-video-card';
  const thumb=document.createElement('div');thumb.className='gtv-profile-video-thumb';
  const imageUrl=validUrl(String(video.thumbnailUrl||video.thumbnail||''));
  if(imageUrl){const image=document.createElement('img');image.src=imageUrl;image.alt='';image.loading='lazy';thumb.append(image);}
  else thumb.textContent='▶';
  const detailItem={video,profile,gCode:currentProfileCode,contentType:['short','shorts'].includes(String(video.contentType||'video').toLowerCase())?'short':'video'};
  const thumbLink=document.createElement('button');thumbLink.type='button';thumbLink.className='gtv-feed-video-thumb-link gtv-profile-video-detail-trigger';
  thumbLink.setAttribute('aria-label','Play '+String(video.title||'video'));thumbLink.append(thumb);
  thumbLink.addEventListener('click',()=>showVideoDetail(detailItem));
  const info=document.createElement('div');info.className='gtv-profile-video-info';
  const tags=document.createElement('div');tags.className='gtv-profile-video-tags';
  const typeTag=document.createElement('span');typeTag.className='gtv-video-type-tag';typeTag.textContent=(video.contentType||'video')==='short'?'SHORT':'VIDEO';tags.append(typeTag);
  (Array.isArray(video.categories)?video.categories:[]).forEach(category=>{const tag=document.createElement('span');tag.className='gtv-video-category-tag';tag.textContent=String(category);tags.append(tag);});
  const title=document.createElement('button');title.type='button';title.className='gtv-profile-video-title-text';title.textContent=String(video.title||'Untitled upload');
  title.addEventListener('click',()=>showVideoDetail(detailItem));
  const meta=document.createElement('span');
  const status=String(video.status||(video.approved===true?'approved':'uploaded')).toLowerCase();
  const statusLabel=status==='approved'?'Approved':status==='pending'?'Pending review':status==='rejected'?'Not approved':'Uploaded';
  meta.textContent=(video.createdAt?new Date(video.createdAt).toLocaleDateString()+' · ':'')+statusLabel;
  info.append(title,tags,meta);
  if(video.description){const description=document.createElement('p');description.className='gtv-profile-video-description';description.textContent=String(video.description);info.append(description);}
  card.append(thumbLink,info);
  if(isOwner){
   const actions=document.createElement('div');actions.className='gtv-profile-video-actions';
   const remove=document.createElement('button');remove.type='button';remove.className='gtv-video-delete-button';remove.textContent='Delete from GTV Beta Version';
   remove.addEventListener('click',()=>deleteCreatorVideo(video.id||'',index,String(video.title||'this upload')));
   actions.append(remove);card.append(actions);
  }
  host.append(card);
 });
}
function deleteCreatorVideo(videoId,fallbackIndex,title){
 if(!currentProfileCode)return;
 const message='Delete "'+title+'" from this GTV Beta Version creator profile? This removes the GTV Beta Version listing only; the original video remains on its hosting platform.';
 if(!window.confirm(message))return;
 const profiles=readProfiles(),profile=profiles[currentProfileCode];
 if(!profile||!Array.isArray(profile.videos)){notice('This creator video could not be found.');return;}
 let index=videoId?profile.videos.findIndex(item=>item&&item.id===videoId):fallbackIndex;
 if(index<0||index>=profile.videos.length){notice('This creator video could not be found.');return;}
 profile.videos.splice(index,1);profiles[currentProfileCode]=profile;
 if(!writeProfiles(profiles)){notice('Could not delete this video from browser storage.');return;}
 showProfile(currentProfileCode);notice('Video removed from this GTV Beta Version profile.');
}
function deleteCreatorAccount(){
 const code=currentProfileCode||getRememberedProfileCode();
 if(!code)return;
 const message='Permanently delete this GTV Beta Version creator account and all video listings saved under its G-Code on this browser? This cannot be undone. Your YouTube channel and original YouTube videos will not be deleted.';
 if(!window.confirm(message))return;
 const profiles=readProfiles();
 if(!Object.prototype.hasOwnProperty.call(profiles,code)){notice('Creator account was not found.');return;}
 delete profiles[code];
 removeCreatorFromAllSubscriptions(code);
 if(!writeProfiles(profiles)){notice('Could not delete this account from browser storage.');return;}
 try{if(getRememberedProfileCode()===code)localStorage.removeItem(activeCodeKey);}catch(_){}
 currentProfileCode='';activeSubmitCode='';
 updateTopProfileAvatar();
 closeView();notice('GTV Beta Version creator account and its saved video listings were deleted from this browser.');
}

function showProfile(rawCode){
 const code=String(rawCode||'').trim().toUpperCase(),profile=getCreatorProfileByCode(code);
 if(!profile){notice('This creator profile is not available in the current demo data.');return;}
 currentProfileCode=code;
 const isOwnProfile=code===getRememberedProfileCode();
 $('#gtvSwitchProfile').hidden=!isOwnProfile;
 $('#gtvDeleteAccount').hidden=!isOwnProfile;
 $('#gtvEditPlatforms').hidden=!isOwnProfile;
 $('#gtvProfileEmailDetail').hidden=!isOwnProfile;
 const avatarHost=$('#gtvProfileAvatar');avatarHost.replaceChildren(makeAvatarFrame(profile.avatar||'avatar-01'));
 $('#gtvProfileName').textContent=profile.name||'GTV Beta Version creator';
 renderCreatorMemberCard($('#gtvProfileMemberCard'),profile);

 $('#gtvProfileBio').textContent=profile.bio||'No bio added.';
 const joined=profile.createdAt?new Date(profile.createdAt):null;
 $('#gtvProfileJoined').textContent=joined&&!Number.isNaN(joined.getTime())?joined.toLocaleDateString(undefined,{year:'numeric',month:'long'}):'Not available';
 $('#gtvProfileEmail').textContent=profile.email||'Not added';
 renderCreatorVideos(profile,isOwnProfile);
 const profileChannel=validYouTubeChannelUrl(profile.youtubeChannelUrl||(Array.isArray(profile.videos)?(profile.videos.find(v=>v&&v.channelUrl)||{}).channelUrl:'')||'');
 const gtvSubscribeButton=$('#gtvProfileGtvSubscribe');
 gtvSubscribeButton.hidden=isOwnProfile;
 updateSubscriptionButton(gtvSubscribeButton,code);
 $('#gtvProfileMemberCardSection').hidden=!isOwnProfile;
 const subscribeButton=$('#gtvProfileSubscribe');
 subscribeButton.hidden=!profileChannel;
 if(profileChannel)subscribeButton.href=profileChannel;
 const channelForm=$('#gtvProfileChannelForm');
 channelForm.hidden=Boolean(profileChannel)||!isOwnProfile;
 $('#gtvProfileChannelUrl').value=profile.youtubeChannelUrl||'';
 $('#gtvProfileChannelError').hidden=true;
 const platformForm=$('#gtvProfilePlatformsForm');
 Object.keys(creatorPlatforms).forEach(key=>{
  const item=(Array.isArray(profile.platforms)?profile.platforms:[]).find(entry=>entry&&entry.platform===key);
  platformForm.elements.namedItem('profilePlatform_'+key).value=item&&validCreatorPlatformUrl(key,item.url)?item.url:'';
 });
 $('#gtvProfilePlatformsError').hidden=true;
 platformForm.hidden=true;$('#gtvEditPlatforms').textContent='Edit links';
 renderCreatorPlatformLinks(profile);
 const host=$('#gtvProfileSocials');host.replaceChildren();
 (profile.socials||[]).forEach(item=>{
  const spec=social[item.platform],url=validUrl(item.url);if(!spec||!url)return;
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  link.textContent=spec.icon;link.title=spec.name;link.setAttribute('aria-label',spec.name);host.append(link);
 });
 openView('profile');
}

function getVideoSourceUrl(video){
 return validUrl(String(video&&(video.platformVideoUrl||video.videoUrl||video.url||video.youtubeUrl)||''))||'';
}
function getVideoThumbnailUrl(video){
 const direct=validUrl(String(video&&(video.thumbnailUrl||video.thumbnail)||''));
 if(direct)return direct;
 const platform=String(video&&video.platform||'youtube').toLowerCase();
 const source=getVideoSourceUrl(video);
 const id=String(video&&video.youtubeVideoId||youtubeVideoId(source));
 return platform==='youtube'&&id?'https://img.youtube.com/vi/'+encodeURIComponent(id)+'/hqdefault.jpg':'';
}
function getPlatformEmbedSource(video,sourceUrl){
 let parsed;
 try{parsed=new URL(sourceUrl);}catch(_){return '';}
 const host=parsed.hostname.toLowerCase().replace(/^www\./,'');
 const platform=String(video&&video.platform||'').toLowerCase();
 const isHost=domain=>host===domain||host.endsWith('.'+domain);
 if(platform==='youtube'||youtubeVideoId(sourceUrl)){
  const id=String(video&&video.youtubeVideoId||youtubeVideoId(sourceUrl));
  return id?'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&playsinline=1&rel=0':'';
 }
 if(platform==='vimeo'||isHost('vimeo.com')){
  if(!isHost('vimeo.com'))return '';
  const match=parsed.pathname.match(/\/(?:video\/)?(\d+)(?:\/|$)/);
  return match?'https://player.vimeo.com/video/'+match[1]+'?autoplay=1&title=0&byline=0':'';
 }
 if(platform==='dailymotion'||isHost('dailymotion.com')||host==='dai.ly'){
  let match=parsed.pathname.match(/\/(?:video\/|embed\/video\/)?([A-Za-z0-9]+)(?:_|\/|$)/);
  if(host==='dai.ly')match=parsed.pathname.match(/^\/([A-Za-z0-9]+)/);
  return match?'https://www.dailymotion.com/embed/video/'+encodeURIComponent(match[1])+'?autoplay=1':'';
 }
 if(platform==='tiktok'||isHost('tiktok.com')){
  if(!isHost('tiktok.com'))return '';
  const match=parsed.pathname.match(/\/video\/(\d+)/);
  return match?'https://www.tiktok.com/player/v1/'+match[1]+'?autoplay=1':'';
 }
 if(platform==='instagram'||isHost('instagram.com')){
  if(!isHost('instagram.com'))return '';
  const match=parsed.pathname.match(/\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  return match?'https://www.instagram.com/'+match[1]+'/'+match[2]+'/embed/':'';
 }
 if(platform==='facebook'||isHost('facebook.com')||host==='fb.watch'){
  if(!(isHost('facebook.com')||host==='fb.watch'))return '';
  return 'https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(sourceUrl)+'&show_text=false&autoplay=true';
 }
 if(platform==='twitch'||isHost('twitch.tv')){
  if(!isHost('twitch.tv'))return '';
  const parent=encodeURIComponent(window.location.hostname||'localhost');
  const videoMatch=parsed.pathname.match(/\/videos\/(\d+)/);
  const clipMatch=parsed.pathname.match(/\/clip\/([A-Za-z0-9_-]+)/)||(host==='clips.twitch.tv'?parsed.pathname.match(/^\/([A-Za-z0-9_-]+)/):null);
  if(videoMatch)return 'https://player.twitch.tv/?video=v'+videoMatch[1]+'&parent='+parent+'&autoplay=true';
  if(clipMatch)return 'https://clips.twitch.tv/embed?clip='+encodeURIComponent(clipMatch[1])+'&parent='+parent+'&autoplay=true';
  return '';
 }
 return '';
}
function createDetailVideoCard(item,kind,profile){
 const video=item.video||{},button=document.createElement('button');
 button.type='button';button.className=kind==='related'?'gtv-detail-related-card':'gtv-detail-creator-video';
 const thumb=document.createElement('span');thumb.className='gtv-detail-list-thumb';
 const imageUrl=getVideoThumbnailUrl(video);
 if(imageUrl){const image=document.createElement('img');image.src=imageUrl;image.alt='';image.loading='lazy';thumb.append(image);}
 else{const play=document.createElement('span');play.textContent='▶';play.setAttribute('aria-hidden','true');thumb.append(play);}
 const copy=document.createElement('span');copy.className='gtv-detail-list-copy';
 const title=document.createElement('strong');title.textContent=String(video.title||'Untitled video');
 const meta=document.createElement('span');meta.className='gtv-detail-list-meta';
 const type=String(item.contentType||video.contentType||'video').toLowerCase();
 const typeLabel=type==='short'||type==='shorts'?'SHORT':'VIDEO';
 const categories=Array.isArray(video.categories)?video.categories.slice(0,2).join(' · '):'';
 meta.textContent=categories?typeLabel+' · '+categories:typeLabel;
 copy.append(title,meta);button.append(thumb,copy);
 const sourceProfile=profile||item.profile||getCreatorProfileByCode(item.gCode)||{};
 button.addEventListener('click',()=>showVideoDetail({...item,profile:sourceProfile}));
 return button;
}
function getCreatorDetailItems(item,profile){
 const code=String(item&&item.gCode||'').trim().toUpperCase();
 const isOwner=code===getRememberedProfileCode();
 const videos=Array.isArray(profile&&profile.videos)?profile.videos:[];
 const items=videos.filter(video=>{
  if(!video||typeof video!=='object')return false;
  const status=String(video.status||'').toLowerCase();
  return isOwner||video.approved===true||status==='approved'||code===demoCreatorCode;
 }).map(video=>{
  const rawType=String(video.contentType||'video').toLowerCase();
  return {video,profile,gCode:code,contentType:rawType==='short'||rawType==='shorts'?'short':'video',isTest:code===demoCreatorCode};
 });
 if(item&&item.video&&!items.some(entry=>entry.video===item.video||(entry.video.id&&entry.video.id===item.video.id)))items.unshift({...item,profile});
 return items.sort((a,b)=>new Date(b.video.createdAt||0).getTime()-new Date(a.video.createdAt||0).getTime());
}
function renderCreatorDetailVideos(item,profile){
 const items=getCreatorDetailItems(item,profile);
 const hosts=[
  {host:$('#gtvVideoDetailCreatorVideos'),heading:$('#gtvVideoDetailCreatorHeading')},
  {host:$('#gtvVideoDetailCreatorVideosSide'),heading:$('#gtvVideoDetailCreatorHeadingSide')}
 ];
 hosts.forEach(({host,heading})=>{
  if(!host||!heading)return;
  host.replaceChildren();
  heading.textContent='More from '+String(profile.name||'this creator');
  if(!items.length){
   const empty=document.createElement('p');empty.className='gtv-detail-empty';empty.textContent='This creator has no other approved videos or Shorts yet.';host.append(empty);return;
  }
  items.forEach(entry=>{
   const selected=(entry.video===item.video)||(entry.video.id&&entry.video.id===item.video.id);
   const button=createDetailVideoCard(entry,'creator',profile);
   if(selected){button.classList.add('is-current');button.setAttribute('aria-current','true');}
   host.append(button);
  });
 });
}
function renderRelatedDetailVideos(item){
 const host=$('#gtvVideoDetailRelated');host.replaceChildren();
 const code=String(item&&item.gCode||'').trim().toUpperCase();
 const categories=Array.isArray(item.video&&item.video.categories)?item.video.categories.map(value=>String(value).toLowerCase()):[];
 const otherCreators=getApprovedFeedVideos().filter(entry=>String(entry.gCode||'').trim().toUpperCase()!==code);
 const matching=categories.length?otherCreators.filter(entry=>(Array.isArray(entry.video.categories)?entry.video.categories:[]).some(value=>categories.includes(String(value).toLowerCase()))):[];
 const related=(matching.length?matching:otherCreators).slice(0,12);
 if(!related.length){
  const empty=document.createElement('p');empty.className='gtv-detail-empty';empty.textContent='Related videos from other creators will appear here.';host.append(empty);return;
 }
 related.forEach(entry=>{
  const relatedProfile=getCreatorProfileByCode(entry.gCode)||entry.profile||{};
  host.append(createDetailVideoCard({...entry,profile:relatedProfile},'related',relatedProfile));
 });
}
function renderVideoDetailPlayer(video){
 const host=$('#gtvVideoDetailPlayer'),external=$('#gtvVideoDetailExternalLink');
 host.replaceChildren();external.hidden=true;external.removeAttribute('href');
 const sourceUrl=getVideoSourceUrl(video);
 const platform=String(video&&video.platform||'youtube').toLowerCase();
 const platformName=platform==='youtube'?'YouTube':(creatorPlatforms[platform]&&creatorPlatforms[platform].name)||platform||'video platform';
 const embedSource=sourceUrl?getPlatformEmbedSource(video,sourceUrl):'';
 if(embedSource){
  const frame=document.createElement('iframe');frame.className='gtv-video-detail-iframe';frame.src=embedSource;
  frame.title=String(video.title||'GTV Beta Version video');frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen=true;frame.loading='eager';frame.referrerPolicy='strict-origin-when-cross-origin';
  host.append(frame);
 }else{
  const fallback=document.createElement('div');fallback.className='gtv-video-detail-player-fallback';
  const mark=document.createElement('span');mark.textContent='▶';mark.setAttribute('aria-hidden','true');
  const message=document.createElement('strong');message.textContent=sourceUrl?'This platform may block embedded playback.':'Video link is not available for playback.';
  const helper=document.createElement('p');helper.textContent=sourceUrl?'Use the button below to watch it on '+platformName+'.':'The creator has not supplied a playable video URL.';
  fallback.append(mark,message,helper);host.append(fallback);
 }
 if(sourceUrl){
  external.href=sourceUrl;external.target='_blank';external.rel='noopener noreferrer';
  external.textContent='Open on '+platformName+' ↗';external.hidden=false;
 }
}
function showVideoDetail(item){
 const video=item&&item.video||{};
 const code=String(item&&item.gCode||'').trim().toUpperCase();
 const profile=(item&&item.profile&&Array.isArray(item.profile.videos)?item.profile:null)||getCreatorProfileByCode(code)||item.profile||{};
 const contentType=String(item&&item.contentType||video.contentType||'video').toLowerCase();
 $('#gtvVideoDetailPlayer').classList.toggle('is-short',contentType==='short'||contentType==='shorts');
 renderVideoDetailPlayer(video);
 $('#gtvVideoDetailTitle').textContent=String(video.title||'Untitled video');
 $('#gtvVideoDetailCreatorName').textContent=String(profile.name||'GTV Beta Version creator');
 $('#gtvVideoDetailCreatorAvatar').replaceChildren(makeAvatarFrame(profile.avatar||'avatar-01'));
 const description=$('#gtvVideoDetailDescription');description.textContent=String(video.description||'');description.hidden=!description.textContent;
 const type=String(item&&item.contentType||video.contentType||'video').toLowerCase();
 const typeLabel=type==='short'||type==='shorts'?'Short':'Video';
 const date=video.createdAt?new Date(video.createdAt):null;
 const dateLabel=date&&!Number.isNaN(date.getTime())?date.toLocaleDateString():'';
 const categories=Array.isArray(video.categories)?video.categories.join(' · '):'';
 $('#gtvVideoDetailMeta').textContent=[typeLabel,categories,dateLabel].filter(Boolean).join('  ·  ');
 const tags=$('#gtvVideoDetailTags');tags.replaceChildren();
 (Array.isArray(video.categories)?video.categories:[]).forEach(category=>{
  const tag=document.createElement('span');tag.className='gtv-video-category-tag';tag.textContent=String(category);tags.append(tag);
 });
 const subscribe=$('#gtvVideoDetailSubscribe');
 const canSubscribe=Boolean(code&&code!==getRememberedProfileCode());
 subscribe.hidden=!canSubscribe;
 if(canSubscribe){updateSubscriptionButton(subscribe,code);subscribe.onclick=()=>setCreatorSubscription(code,!isSubscribed(code));}
 else{delete subscribe.dataset.creatorCode;subscribe.onclick=null;}
 renderCreatorPlatformLinks(profile,$('#gtvVideoDetailSocials'));
 renderCreatorDetailVideos({...item,gCode:code},profile);
 renderRelatedDetailVideos({...item,gCode:code});
 $('#gtvVideoDetailMain').scrollTop=0;
 $('#gtvVideoDetailCreatorVideos').scrollTop=0;
  $('#gtvVideoDetailCreatorVideosSide').scrollTop=0;
 openView('video-detail');
}
function findProfile(){
 const rememberedCode=getRememberedProfileCode();
 if(rememberedCode){showProfile(rememberedCode);return;}
 lookupPurpose='profile';setLookupCopy();switchProfile();
}
function setLookupCopy(){
 $('#gtvLookupTitle').textContent=lookupPurpose==='submit'?'Connect your creator account':'Open your creator profile';
 $('#gtvLookupIntro').textContent=lookupPurpose==='submit'?'Enter your G-Code so GTV Beta Version can attach this submission to your creator profile.':'Enter the G-Code you received when you registered. Your creator profile will open on this page.';
}
function startSubmitFlow(){
 const code=getRememberedProfileCode();
 if(code){openSubmitForm(code);return;}
 lookupPurpose='submit';setLookupCopy();switchProfile();
}
function openSubmitForm(code){
 const profile=readProfiles()[String(code||'').toUpperCase()];
 if(!profile){notice('Creator profile not found in this browser. Enter your G-Code again.');lookupPurpose='submit';setLookupCopy();switchProfile();return;}
 activeSubmitCode=profile.gCode||String(code).toUpperCase();
 $('#gtvSubmitCreatorAvatar').replaceChildren(makeAvatarFrame(profile.avatar||'avatar-01'));
 $('#gtvSubmitCreatorName').textContent=profile.name||'GTV Beta Version creator';
 $('#gtvSubmitCreatorEmail').textContent=profile.email||'';
 $('#gtvSubmitForm').reset();
 renderSubmitPlatformOptions(profile);
 $('#gtvVideoUrl').value='';
 
 $('#gtvDescriptionCount').textContent='0 / 50 words';
 $('#gtvDescriptionCount').classList.remove('is-over');
 $('#gtvCategoryCount').textContent='0 of 3 selected';
 $('#gtvSubmitError').hidden=true;
 $('#gtvSubmitTermsRow').hidden=true;
 $('#gtvPreviewState').textContent='Choose a connected platform and paste its video link.';
 $('#gtvPreviewState').classList.remove('gtv-preview-state-ok');
 $('#gtvPreviewVideo').disabled=true;
 $('#gtvPublishVideo').disabled=true;
 $('#gtvAcceptTerms').checked=false;
 $('#gtvAcceptTermsButton').disabled=true;
 previewConfirmed=false;termsAccepted=false;previewVideoId='';
 openView('submit');
}
function youtubeVideoId(value){
 try{
  const u=new URL(String(value||'').trim());
  const host=u.hostname.toLowerCase().startsWith('www.')?u.hostname.toLowerCase().slice(4):u.hostname.toLowerCase();
  let id='';
  if(host==='youtu.be')id=u.pathname.split('/').filter(Boolean)[0]||'';
  else if(['youtube.com','m.youtube.com','music.youtube.com','youtube-nocookie.com'].includes(host)){
   if(u.pathname==='/watch')id=u.searchParams.get('v')||'';
   else{
    const parts=u.pathname.split('/').filter(Boolean);
    if(['embed','shorts','live','v'].includes(parts[0]))id=parts[1]||'';
   }
  }else return '';
  return /^[A-Za-z0-9_-]{11}$/.test(id)?id:'';
 }catch(_){return '';}
}
function updateDescriptionCount(){
 const text=String($('#gtvVideoDescription').value||'').trim();
 const count=text?text.split(/\s+/).length:0,host=$('#gtvDescriptionCount');
 host.textContent=count+' / 50 words';
 host.classList.toggle('is-over',count>50);
}
function updateCategoryCount(){
 const boxes=Array.from(document.querySelectorAll('input[name="videoCategory"]:checked'));
 if(boxes.length>3){boxes[boxes.length-1].checked=false;notice('Choose up to three categories.');}
 $('#gtvCategoryCount').textContent=document.querySelectorAll('input[name="videoCategory"]:checked').length+' of 3 selected';
}
function validYouTubeChannelUrl(value){
 try{
  const url=new URL(String(value||'').trim());
  const host=url.hostname.toLowerCase().replace(/^www\./,'');
  if(url.protocol!=='https:'||!['youtube.com','m.youtube.com'].includes(host))return '';
  const parts=url.pathname.split('/').filter(Boolean);
  const isHandle=parts.length===1&&/^@[A-Za-z0-9._-]{3,}$/i.test(parts[0]);
  const isChannel=parts.length>=2&&parts[0]==='channel'&&/^UC[A-Za-z0-9_-]{10,}$/.test(parts[1]);
  const isCustom=parts.length>=2&&['c','user'].includes(parts[0])&&/^[A-Za-z0-9._-]{2,}$/.test(parts[1]);
  return isHandle||isChannel||isCustom?url.origin+url.pathname:'';
 }catch(_){return '';}
}
function updateVideoLinkState(){
 const selected=selectedSubmitPlatform(),value=$('#gtvVideoUrl').value.trim();
 const link=selected?validPlatformVideoUrl(selected.key,value,selected.accountUrl):'';
 $('#gtvPreviewVideo').disabled=!link;
 if(!link){
  $('#gtvPreviewState').textContent=value?'Enter a valid '+(selected?selected.name:'connected platform')+' video link.':'Paste a valid video link to enable preview.';
  $('#gtvPreviewState').classList.remove('gtv-preview-state-ok');
 }else{
  $('#gtvPreviewState').textContent=selected.key==='youtube'?'YouTube video recognized. Preview is ready.':selected.name+' link recognized. Open it to check before continuing.';
  $('#gtvPreviewState').classList.add('gtv-preview-state-ok');
 }
 previewConfirmed=false;termsAccepted=false;previewVideoId='';
 $('#gtvSubmitTermsRow').hidden=true;$('#gtvPublishVideo').disabled=true;
}
function showVideoPreview(){
 const selected=selectedSubmitPlatform(),value=$('#gtvVideoUrl').value.trim();
 const link=selected?validPlatformVideoUrl(selected.key,value,selected.accountUrl):'';
 if(!link){notice('Choose a connected platform and enter a valid video link first.');return;}
 previewVideoId=link;
 const frame=$('#gtvPreviewFrame'),player=$('#gtvPreviewPlayer'),external=$('#gtvPreviewExternalLink'),note=$('#gtvPreviewNote');
 if(selected.key==='youtube'){
  const id=youtubeVideoId(link);
  if(!id){notice('Enter a valid YouTube video link.');return;}
  player.hidden=false;external.hidden=true;
  frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&start=0&end=30&rel=0&playsinline=1';
  note.textContent='Check that the embedded YouTube video is the one you want to submit.';
 }else{
  frame.src='about:blank';player.hidden=true;external.href=link;external.textContent='Open video on '+selected.name+' ↗';external.hidden=false;
  note.textContent='Open this link on '+selected.name+' in a new tab, check it, then return here and confirm.';
 }
 openView('preview');
}
function confirmVideoPreview(){
 if(!previewVideoId)return;
 $('#gtvPreviewFrame').src='about:blank';
 $('#gtvPreviewPlayer').hidden=false;$('#gtvPreviewExternalLink').hidden=true;previewConfirmed=true;termsAccepted=false;
 $('#gtvSubmitTermsRow').hidden=false;
 $('#gtvTermsStatus').innerHTML='<span>✓</span> Video link checked. Read and accept the submission terms next.';
 $('#gtvOpenTerms').textContent='Read GTV Beta Version guidelines & terms';
 $('#gtvPublishVideo').disabled=true;
 $('#gtvPreviewState').textContent='Video link checked. Complete the terms step to publish.';
 $('#gtvPreviewState').classList.add('gtv-preview-state-ok');
 openView('submit');
}
function openTermsView(){
 if(!previewConfirmed){notice('Preview the video before opening terms.');return;}
 $('#gtvAcceptTerms').checked=false;$('#gtvAcceptTermsButton').disabled=true;$('#gtvTermsError').hidden=true;
 openView('terms');
}
function acceptTerms(){
 if(!$('#gtvAcceptTerms').checked){
  $('#gtvTermsError').textContent='Tick the agreement box to continue.';
  $('#gtvTermsError').hidden=false;return;
 }
 termsAccepted=true;$('#gtvTermsError').hidden=true;
 $('#gtvTermsStatus').innerHTML='<span>✓</span> Video link checked and submission terms accepted.';
 $('#gtvOpenTerms').textContent='View accepted guidelines & terms';
 validateSubmitForm();openView('submit');
}
function validateSubmitForm(){
 const title=$('#gtvVideoTitle').value.trim(),description=$('#gtvVideoDescription').value.trim();
 const words=description?description.split(/\s+/).length:0;
 const categories=document.querySelectorAll('input[name="videoCategory"]:checked').length;
 const type=document.querySelector('input[name="videoType"]:checked')?.value||'';
 const platform=selectedSubmitPlatform(),valid=platform?validPlatformVideoUrl(platform.key,$('#gtvVideoUrl').value,platform.accountUrl):'';
 const profile=readProfiles()[activeSubmitCode];
 const ok=Boolean(activeSubmitCode&&profile&&platform&&title.length>=3&&(type==='video'||type==='short')&&categories>=1&&categories<=3&&description.length>0&&words<=50&&valid&&previewConfirmed&&termsAccepted);
 $('#gtvPublishVideo').disabled=!ok;
 return ok;
}
function publishVideo(event){
 event.preventDefault();$('#gtvSubmitError').hidden=true;
 const title=$('#gtvVideoTitle').value.trim(),description=$('#gtvVideoDescription').value.trim();
 const words=description?description.split(/\s+/).length:0;
 const categories=Array.from(document.querySelectorAll('input[name="videoCategory"]:checked')).map(box=>box.value);
 const contentType=document.querySelector('input[name="videoType"]:checked')?.value||'';
 const platform=selectedSubmitPlatform(),platformVideoUrl=platform?validPlatformVideoUrl(platform.key,$('#gtvVideoUrl').value.trim(),platform.accountUrl):'';
 const videoId=platform&&platform.key==='youtube'?youtubeVideoId(platformVideoUrl):'';
 const profiles=readProfiles(),profile=profiles[activeSubmitCode];
 const channelUrl=validYouTubeChannelUrl(profile&&profile.youtubeChannelUrl||'');
 let error='';
 if(!activeSubmitCode)error='Your creator account is not connected. Open your G-Code first.';
 else if(!profile)error='Creator profile is not available in this browser. Re-enter the G-Code.';
 else if(!platform)error='Choose one of the platforms connected to your creator account.';
 else if(title.length<3)error='Enter a video title with at least 3 characters.';
 else if(contentType!=='video'&&contentType!=='short')error='Choose whether this is a Video or a Short.';
 else if(!categories.length||categories.length>3)error='Choose between one and three video categories.';
 else if(!description||words>50)error='Enter a description of 1 to 50 words. Current count: '+words+'.';
 else if(!platformVideoUrl)error='Enter a valid video link for the selected connected platform.';
 else if(!previewConfirmed||!termsAccepted)error='Check the video link and accept the submission terms before publishing.';
 if(error){$('#gtvSubmitError').textContent=error;$('#gtvSubmitError').hidden=false;return;}
 const randomBytes=new Uint8Array(8);
 if(!window.crypto||!window.crypto.getRandomValues){$('#gtvSubmitError').textContent='Secure video submission IDs need HTTPS.';$('#gtvSubmitError').hidden=false;return;}
 window.crypto.getRandomValues(randomBytes);
 const randomPart=Array.from(randomBytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
 const video={
  id:'GTVV-'+Date.now().toString(36).toUpperCase()+'-'+randomPart,
  gCode:activeSubmitCode,title,platform:platform.key,platformName:platform.name,
  platformVideoUrl,platformAccountUrl:platform.accountUrl,videoUrl:platformVideoUrl,
  contentType,categories,description,channelUrl,
  ...(videoId?{youtubeUrl:'https://www.youtube.com/watch?v='+videoId,youtubeVideoId:videoId,thumbnailUrl:'https://img.youtube.com/vi/'+videoId+'/hqdefault.jpg'}:{}),
  createdAt:new Date().toISOString(),status:'pending',
  previewConfirmed:true,previewConfirmedAt:new Date().toISOString(),
  termsVersion:'draft-1',termsAcceptedAt:new Date().toISOString()
 };
 if(!Array.isArray(profile.videos))profile.videos=[];
 profile.videos.unshift(video);profiles[activeSubmitCode]=profile;
 if(!writeProfiles(profiles)){
  $('#gtvSubmitError').textContent='Could not save this submission in browser storage.';
  $('#gtvSubmitError').hidden=false;return;
 }
 $('#gtvSubmittedTitle').textContent=video.title;
 openView('submission-success');
}

let feedCategory='all',feedType='all',feedSearch='',shortsOnlyMode=false;
function getApprovedFeedVideos(){
 const profiles=readProfiles(),items=[];
 Object.entries(profiles).forEach(([code,profile])=>{
  if(!profile||typeof profile!=='object'||!Array.isArray(profile.videos))return;
  profile.videos.forEach(video=>{
   if(!video||typeof video!=='object')return;
   const status=String(video.status||'').toLowerCase();
   if(video.approved!==true&&status!=='approved')return;
   const rawType=String(video.contentType||'video').toLowerCase();
   const contentType=rawType==='short'||rawType==='shorts'?'short':'video';
   items.push({video,profile,gCode:code,contentType});
  });
 });
 const testProfile={name:'GTV Beta Test Catalogue',avatar:'avatar-01'};
 (Array.isArray(window.GTV_TEST_FEED)?window.GTV_TEST_FEED:[]).forEach(video=>{
  if(!video||typeof video!=='object')return;
  const rawType=String(video.contentType||'video').toLowerCase();
  const contentType=rawType==='short'||rawType==='shorts'?'short':'video';
  items.push({video,profile:testProfile,gCode:'GTV-TEST-CATALOGUE',contentType,isTest:true});
 });
 return items.sort((a,b)=>new Date(b.video.createdAt||0).getTime()-new Date(a.video.createdAt||0).getTime());
}
function createFeedVideoCard(item){
 const video=item.video,profile=item.profile;
 const card=document.createElement('article');card.className='gtv-feed-video-card';
 const platformKey=video.platform||'youtube';
 const videoId=platformKey==='youtube'?String(video.youtubeVideoId||youtubeVideoId(video.youtubeUrl||video.url||'')):'';
 const thumbnailUrl=validUrl(String(video.thumbnailUrl||video.thumbnail||''));
 const thumb=document.createElement('div');thumb.className='gtv-feed-video-thumb';
 if(thumbnailUrl||videoId){
  const image=document.createElement('img');image.src=thumbnailUrl||'https://img.youtube.com/vi/'+encodeURIComponent(videoId)+'/hqdefault.jpg';
  image.alt='';image.loading='lazy';thumb.append(image);
 }else thumb.textContent='▶';
 const thumbLink=document.createElement('button');thumbLink.type='button';thumbLink.className='gtv-feed-video-thumb-link';
 thumbLink.setAttribute('aria-label','Play '+String(video.title||'video'));thumbLink.append(thumb);
 thumbLink.addEventListener('click',()=>showVideoDetail(item));card.append(thumbLink);
 const info=document.createElement('div');info.className='gtv-feed-video-info';
 const creatorRow=document.createElement('div');creatorRow.className='gtv-feed-creator-row';
 const avatar=makeAvatarFrame(profile.avatar||'avatar-01');avatar.classList.add('gtv-feed-creator-avatar');creatorRow.append(avatar);
 const creator=item.isTest?document.createElement('span'):document.createElement('button');
 creator.className='gtv-feed-creator-name'+(item.isTest?' gtv-feed-creator-static':' gtv-feed-creator-profile-link');
 creator.textContent=String(profile.name||'GTV Beta Version creator');
 if(item.isTest){creator.title='Separate GTV Beta Version test catalogue';}
 else{creator.type='button';creator.title='Open creator profile';creator.addEventListener('click',()=>showProfile(item.gCode));}
 creatorRow.append(creator);
 const title=document.createElement('button');title.type='button';title.className='gtv-feed-video-title gtv-feed-video-title-display';
 title.textContent=String(video.title||'Untitled video');title.addEventListener('click',()=>showVideoDetail(item));
 const tags=document.createElement('div');tags.className='gtv-feed-video-tags';
 const typeTag=document.createElement('span');typeTag.className='gtv-video-type-tag';typeTag.textContent=item.contentType==='short'?'SHORT':'VIDEO';tags.append(typeTag);
 if(item.isTest){const testTag=document.createElement('span');testTag.className='gtv-test-content-tag';testTag.textContent='TEST DATA';tags.append(testTag);}
 (Array.isArray(video.categories)?video.categories:[]).forEach(category=>{
  const tag=document.createElement('span');tag.className='gtv-video-category-tag';tag.textContent=String(category);tags.append(tag);
 });
 const description=document.createElement('p');description.className='gtv-feed-video-description';description.textContent=String(video.description||'');
 const meta=document.createElement('span');meta.className='gtv-feed-video-date';
 const date=video.createdAt?new Date(video.createdAt):null;meta.textContent=date&&!Number.isNaN(date.getTime())?date.toLocaleDateString():'';
 info.append(title,creatorRow,tags);if(description.textContent)info.append(description);if(meta.textContent)info.append(meta);
 const actions=document.createElement('div');actions.className='gtv-feed-video-actions';
 const gtvSubscribe=document.createElement('button');gtvSubscribe.type='button';gtvSubscribe.className='gtv-gtv-subscribe-button';
 updateSubscriptionButton(gtvSubscribe,item.gCode);
 gtvSubscribe.addEventListener('click',()=>setCreatorSubscription(item.gCode,!isSubscribed(item.gCode)));
 if(item.isTest)gtvSubscribe.classList.add('gtv-test-subscribe-button');
 actions.append(gtvSubscribe);info.append(actions);

 const followArea=document.createElement('section');followArea.className='gtv-feed-creator-follow-area';
 const followHeading=document.createElement('h4');followHeading.className='gtv-feed-creator-follow-heading';followHeading.textContent='Follow Me';
 const followLinks=document.createElement('div');followLinks.className='gtv-profile-platform-links gtv-feed-creator-socials';
 renderCreatorPlatformLinks(profile,followLinks);
 followArea.append(followHeading,followLinks);info.append(followArea);
 card.append(info);return card;
}
function renderPublicFeed(){
 const host=$('#gtvFeedGrid'),empty=$('#gtvFeedEmpty'),status=$('#gtvFeedStatus');
 const all=getApprovedFeedVideos(),query=feedSearch.trim().toLowerCase();
 const activeType=shortsOnlyMode?'short':feedType;
 const filtered=all.filter(item=>{
  const categories=Array.isArray(item.video.categories)?item.video.categories:[];
  if(feedCategory!=='all'&&!categories.some(value=>String(value).toLowerCase()===feedCategory.toLowerCase()))return false;
  if(activeType!=='all'&&item.contentType!==activeType)return false;
  if(query){
   const searchable=[item.video.title,item.video.description,item.profile.name,...categories].join(' ').toLowerCase();
   if(!searchable.includes(query))return false;
  }
  return true;
 });
 host.replaceChildren();filtered.forEach(item=>host.append(createFeedVideoCard(item)));
 host.hidden=filtered.length===0;empty.hidden=filtered.length>0;
 const scopedTotal=shortsOnlyMode?all.filter(item=>item.contentType==='short').length:all.length;
 status.textContent=shortsOnlyMode
  ?'Showing '+filtered.length+' of '+scopedTotal+' Shorts'
  :'Showing '+filtered.length+' of '+all.length+' approved video'+(all.length===1?'':'s')+
   ' · '+(feedCategory==='all'?'all categories':feedCategory)+' · '+(feedType==='all'?'all formats':feedType==='short'?'Shorts':'videos')+
   (Array.isArray(window.GTV_TEST_FEED)&&window.GTV_TEST_FEED.length?' · '+window.GTV_TEST_FEED.length+' test samples':'');
 $('#gtvFeedToolbar').hidden=shortsOnlyMode;
 if(!all.length){
  $('#gtvWelcomeTitle').textContent='No approved videos yet';
  $('#gtvFeedEmptyMessage').textContent='Approved creator submissions will appear here. Pending submissions stay on creator profiles until an administrator approves them.';
 }else if(!filtered.length){
  $('#gtvWelcomeTitle').textContent='No videos match these filters';
  $('#gtvFeedEmptyMessage').textContent=query?'Try another search or clear your filters.':'Try another category or format.';
 }
 document.querySelectorAll('[data-feed-category]').forEach(button=>{
  const active=button.dataset.feedCategory===feedCategory;
  button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
 });
 document.querySelectorAll('[data-feed-type]').forEach(button=>{
  const active=button.dataset.feedType===feedType;
  button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
 });
}
function setFeedCategory(value){feedCategory=String(value||'all');renderPublicFeed();}
function setFeedType(value){feedType=shortsOnlyMode?'short':String(value||'all');renderPublicFeed();}
function setActiveMainNav(action){
 document.querySelectorAll('[data-gtv-action]').forEach(button=>{
  if(button.dataset.gtvAction===action)button.setAttribute('aria-current','page');
  else button.removeAttribute('aria-current');
 });
}
function showHomeFeed(){$('#gtvSubscriptionsView').hidden=true;$('#gtvHomeFeedView').hidden=false;shortsOnlyMode=false;feedCategory='all';feedType='all';$('#gtvSearch').value='';feedSearch='';setActiveMainNav('home');renderPublicFeed();}
function showShortsFeed(){$('#gtvSubscriptionsView').hidden=true;$('#gtvHomeFeedView').hidden=false;shortsOnlyMode=true;feedCategory='all';feedType='short';$('#gtvSearch').value='';feedSearch='';setActiveMainNav('shorts');renderPublicFeed();}
buildAvatarPicker();
updateTopProfileAvatar();
const toggle=$('#gtvMenuToggle'),layout=$('#gtvLayout');
toggle.addEventListener('click',()=>{
 const collapsed=layout.classList.toggle('is-collapsed');
 toggle.setAttribute('aria-expanded',String(!collapsed));
});
$('#gtvSubmitVideo').addEventListener('click',startSubmitFlow);
$('#gtvCreateAccount').addEventListener('click',()=>{resetForm();openView('register');});
$('#gtvMyProfile').addEventListener('click',findProfile);
$('#gtvSwitchProfile').addEventListener('click',switchProfile);
$('#gtvTopProfile').addEventListener('click',findProfile);
document.querySelectorAll('[data-gtv-action]').forEach(button=>{
 button.addEventListener('click',()=>{
  const action=button.dataset.gtvAction;
  if(action==='home')showHomeFeed();
  else if(action==='shorts')showShortsFeed();
  else if(action==='create')startSubmitFlow();
  else if(action==='subscriptions')showSubscriptions();
 });
});
document.querySelectorAll('[data-feed-category]').forEach(button=>button.addEventListener('click',()=>setFeedCategory(button.dataset.feedCategory)));
document.querySelectorAll('[data-feed-type]').forEach(button=>button.addEventListener('click',()=>setFeedType(button.dataset.feedType)));
$('#gtvProfileGtvSubscribe').addEventListener('click',()=>{const code=$('#gtvProfileGtvSubscribe').dataset.creatorCode;setCreatorSubscription(code,!isSubscribed(code));});
 $('#gtvVideoDetailSubscribe').addEventListener('click',()=>{const code=$('#gtvVideoDetailSubscribe').dataset.creatorCode;setCreatorSubscription(code,!isSubscribed(code));});
$('#gtvSearch').addEventListener('input',event=>{feedSearch=String(event.target.value||'');renderPublicFeed();});
document.querySelectorAll('input[name="socialPlatform"]').forEach(box=>box.addEventListener('change',updateSocialFields));
$('#gtvLookupForm').addEventListener('submit',event=>{
 event.preventDefault();
 const code=String($('#gtvLookupCode').value||'').trim().toUpperCase();
 const profile=readProfiles()[code];
 if(!profile){const error=$('#gtvLookupError');error.textContent='We could not find that G-Code in this browser. Check the code and try again.';error.hidden=false;return;}
 $('#gtvLookupError').hidden=true;
 rememberActiveCode(code);
 if(lookupPurpose==='submit'){lookupPurpose='profile';openSubmitForm(code);}
 else{lookupPurpose='profile';showProfile(code);}
});
$('#gtvPreviewVideo').addEventListener('click',showVideoPreview);
$('#gtvPreviewBack').addEventListener('click',()=>{$('#gtvPreviewFrame').src='about:blank';$('#gtvPreviewPlayer').hidden=false;$('#gtvPreviewExternalLink').hidden=true;openView('submit');});
$('#gtvConfirmPreview').addEventListener('click',confirmVideoPreview);
$('#gtvOpenTerms').addEventListener('click',openTermsView);
$('#gtvTermsBack').addEventListener('click',()=>openView('submit'));
$('#gtvAcceptTerms').addEventListener('change',()=>{$('#gtvAcceptTermsButton').disabled=!$('#gtvAcceptTerms').checked;});
$('#gtvAcceptTermsButton').addEventListener('click',acceptTerms);
$('#gtvVideoPlatform').addEventListener('change',updateSubmitPlatformCopy);
 $('#gtvVideoUrl').addEventListener('input',updateVideoLinkState);
$('#gtvVideoDescription').addEventListener('input',updateDescriptionCount);
document.querySelectorAll('input[name="videoCategory"]').forEach(box=>box.addEventListener('change',updateCategoryCount));
document.querySelectorAll('input[name="videoType"]').forEach(box=>box.addEventListener('change',validateSubmitForm));
$('#gtvEditPlatforms').addEventListener('click',()=>{
 const form=$('#gtvProfilePlatformsForm');form.hidden=!form.hidden;
 $('#gtvEditPlatforms').textContent=form.hidden?'Edit links':'Close editor';
});
$('#gtvCancelPlatformEdit').addEventListener('click',()=>{
 $('#gtvProfilePlatformsForm').hidden=true;$('#gtvEditPlatforms').textContent='Edit links';
});
$('#gtvProfilePlatformsForm').addEventListener('submit',event=>{
 event.preventDefault();
 const form=event.currentTarget,collected=collectCreatorPlatformLinks(new FormData(form),'profilePlatform_');
 const error=$('#gtvProfilePlatformsError');
 if(collected.error){error.textContent=collected.error;error.hidden=false;form.elements.namedItem(collected.field)?.focus();return;}
 const profiles=readProfiles(),profile=profiles[currentProfileCode];
 if(!profile){error.textContent='Creator profile not found in this browser.';error.hidden=false;return;}
 profile.platforms=collected.links;profiles[currentProfileCode]=profile;
 if(!writeProfiles(profiles)){error.textContent='Could not save platform links in browser storage.';error.hidden=false;return;}
 showProfile(currentProfileCode);notice('Creator platform links updated.');
});
$('#gtvProfileChannelForm').addEventListener('submit',event=>{
 event.preventDefault();
 const channelUrl=validYouTubeChannelUrl($('#gtvProfileChannelUrl').value.trim());
 const error=$('#gtvProfileChannelError');
 if(!channelUrl){error.textContent='Enter a valid YouTube channel link, such as https://www.youtube.com/@YourChannel.';error.hidden=false;return;}
 const profiles=readProfiles(),profile=profiles[currentProfileCode];
 if(!profile){error.textContent='Creator profile not found in this browser.';error.hidden=false;return;}
 profile.youtubeChannelUrl=channelUrl;profiles[currentProfileCode]=profile;
 if(!writeProfiles(profiles)){error.textContent='Could not save the channel link in browser storage.';error.hidden=false;return;}
 showProfile(currentProfileCode);notice('YouTube channel link saved to your creator profile.');
});
$('#gtvDeleteAccount').addEventListener('click',deleteCreatorAccount);
$('#gtvSubmitForm').addEventListener('input',validateSubmitForm);
$('#gtvSubmitForm').addEventListener('change',validateSubmitForm);
$('#gtvSubmitForm').addEventListener('submit',publishVideo);
$('#gtvSubmissionDone').addEventListener('click',closeView);
$('#gtvRegistrationForm').addEventListener('submit',event=>{
 event.preventDefault();formError('');
 const form=event.currentTarget,data=new FormData(form);
 const name=String(data.get('name')||'').trim(),email=String(data.get('email')||'').trim().toLowerCase(),bio=String(data.get('bio')||'').trim();
 const youtubeChannelUrl=validYouTubeChannelUrl(String(data.get('youtubeChannelUrl')||'').trim());
 if(name.length<2){formError('Enter a creator name with at least 2 characters.');return;}
 const emailField=form.elements.namedItem('email');
 emailField.value=email;
 if(!emailField.checkValidity()){formError('Enter a valid email address, for example name@example.com.');emailField.focus();return;}
 const channelField=form.elements.namedItem('youtubeChannelUrl');
 if(!youtubeChannelUrl){formError('Enter a valid YouTube channel link, such as https://www.youtube.com/@YourChannel.');channelField.focus();return;}
 channelField.value=youtubeChannelUrl;
 if(!data.get('confirm')){formError('Please confirm the registration details.');return;}
 const collectedPlatforms=collectCreatorPlatformLinks(data,'creatorPlatform_');
 if(collectedPlatforms.error){formError(collectedPlatforms.error);form.elements.namedItem(collectedPlatforms.field)?.focus();return;}
 const profiles=readProfiles();
 let code;try{code=newCode(profiles);}catch(err){formError(err.message);return;}
 const record={gCode:code,name:name,email:email,bio:bio,youtubeChannelUrl:youtubeChannelUrl,platforms:collectedPlatforms.links,avatar:selectedAvatar,socials:[],videos:[],createdAt:new Date().toISOString(),schemaVersion:4};
 profiles[code]=record;
 if(!writeProfiles(profiles)){formError('Browser storage is unavailable. Please enable site storage and try again.');return;}
 latestCode=code;rememberActiveCode(code);$('#gtvIssuedCode').textContent=code;
 renderCreatorMemberCard($('#gtvSuccessMemberCard'),record);
 openView('success');
});
$('#gtvDownloadSuccessCard').addEventListener('click',()=>downloadCreatorCard(latestCode));
$('#gtvDownloadProfileCard').addEventListener('click',()=>downloadCreatorCard(currentProfileCode));
$('#gtvCopyCode').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(latestCode);notice('G-Code copied. Keep it safe.');}
 catch(_){notice('Copy is unavailable. Please copy the code manually.');}
});
$('#gtvFinishRegistration').addEventListener('click',()=>{const code=latestCode;closeView();showProfile(code);});
modal.addEventListener('click',event=>{if(event.target.matches('[data-gtv-close]'))closeView();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden)closeView();});
$('#gtvSearchForm').addEventListener('submit',event=>{
 event.preventDefault();feedSearch=String($('#gtvSearch').value||'');renderPublicFeed();
});
renderPublicFeed();
})();