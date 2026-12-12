(()=>{'use strict';
const $=s=>document.querySelector(s);
const toast=$('#gtvToast');
const modal=$('#gtvAccountModal');
const storeKey='gtv_creator_profiles_v1';
const activeCodeKey='gtv_active_creator_code_v1';
const social={
 youtube:{name:'YouTube',icon:'▶'},instagram:{name:'Instagram',icon:'◎'},facebook:{name:'Facebook',icon:'f'},x:{name:'X',icon:'𝕏'},
 tiktok:{name:'TikTok',icon:'♪'},twitch:{name:'Twitch',icon:'▣'},discord:{name:'Discord',icon:'◉'},website:{name:'Website',icon:'◎'}
};
let timer=0,latestCode='',selectedAvatar='avatar-01';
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
function readProfiles(){
 try{const value=JSON.parse(localStorage.getItem(storeKey)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}
 catch(_){return {};}
}
function writeProfiles(value){
 try{localStorage.setItem(storeKey,JSON.stringify(value));return true;}catch(_){return false;}
}
function rememberActiveCode(code){
 try{localStorage.setItem(activeCodeKey,String(code||'').trim().toUpperCase());return true;}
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
function switchProfile(){
 try{localStorage.removeItem(activeCodeKey);}catch(_){}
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
  throw new Error('Secure G-Code generation needs a secure HTTPS connection. Open GTV over HTTPS and try again.');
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
 $('#gtvRegistrationView').hidden=which!=='register';
 $('#gtvLookupView').hidden=which!=='lookup';
 $('#gtvRegistrationSuccess').hidden=which!=='success';
 $('#gtvProfileView').hidden=which!=='profile';
 document.body.classList.add('gtv-modal-open');
}
function closeView(){modal.hidden=true;modal.classList.remove('is-profile-mode');document.body.classList.remove('gtv-modal-open');}
function resetForm(){
 $('#gtvRegistrationForm').reset();
 $('#gtvSocialLinks').replaceChildren();
 $('#gtvSocialCount').textContent='0 of 4 selected';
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
function renderCreatorVideos(profile){
 const all=Array.isArray(profile.videos)?profile.videos:[];
 const uploaded=all.filter(video=>video&&typeof video==='object');
 $('#gtvProfileVideoCount').textContent=uploaded.length+' '+(uploaded.length===1?'video':'videos');
 const host=$('#gtvProfileVideos');host.replaceChildren();
 if(!uploaded.length){const empty=document.createElement('div');empty.className='gtv-profile-video-empty';const mark=document.createElement('b');mark.textContent='▶';const title=document.createElement('strong');title.textContent='No videos posted yet';const note=document.createElement('p');note.textContent='Videos you upload through this creator account will appear here.';empty.append(mark,title,note);host.append(empty);return;}
 uploaded.forEach(video=>{const card=document.createElement('article');card.className='gtv-profile-video-card';const thumb=document.createElement('div');thumb.className='gtv-profile-video-thumb';const imageUrl=validUrl(String(video.thumbnailUrl||video.thumbnail||''));if(imageUrl){const image=document.createElement('img');image.src=imageUrl;image.alt='';image.loading='lazy';thumb.append(image);}else thumb.textContent='▶';const info=document.createElement('div');info.className='gtv-profile-video-info';const title=document.createElement('strong');title.textContent=String(video.title||'Untitled video');const date=document.createElement('span');const status=String(video.status|| (video.approved===true?'approved':'uploaded')).toLowerCase();const statusLabel=status==='approved'?'Approved':status==='pending'?'Pending review':status==='rejected'?'Not approved':'Uploaded';date.textContent=(video.createdAt?new Date(video.createdAt).toLocaleDateString()+' · ':'')+statusLabel;info.append(title,date);card.append(thumb,info);const videoUrl=validUrl(String(video.youtubeUrl||video.url||''));if(videoUrl){const link=document.createElement('a');link.href=videoUrl;link.target='_blank';link.rel='noopener noreferrer';link.append(card);host.append(link);}else host.append(card);});
}
function showProfile(rawCode){
 const code=String(rawCode||'').trim().toUpperCase(),profile=readProfiles()[code];
 if(!profile){notice('No profile found for that G-Code in this browser.');return;}
 const avatarHost=$('#gtvProfileAvatar');avatarHost.replaceChildren(makeAvatarFrame(profile.avatar||'avatar-01'));
 $('#gtvProfileName').textContent=profile.name||'GTV creator';

 $('#gtvProfileBio').textContent=profile.bio||'No bio added.';
 const joined=profile.createdAt?new Date(profile.createdAt):null;
 $('#gtvProfileJoined').textContent=joined&&!Number.isNaN(joined.getTime())?joined.toLocaleDateString(undefined,{year:'numeric',month:'long'}):'Not available';
 $('#gtvProfileEmail').textContent=profile.email||'Not added';
 renderCreatorVideos(profile);
 const host=$('#gtvProfileSocials');host.replaceChildren();
 (profile.socials||[]).forEach(item=>{
  const spec=social[item.platform],url=validUrl(item.url);if(!spec||!url)return;
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  link.textContent=spec.icon;link.title=spec.name;link.setAttribute('aria-label',spec.name);host.append(link);
 });
 openView('profile');
}
function findProfile(){
 const rememberedCode=getRememberedProfileCode();
 if(rememberedCode){showProfile(rememberedCode);return;}
 switchProfile();
}

buildAvatarPicker();
const toggle=$('#gtvMenuToggle'),layout=$('#gtvLayout');
toggle.addEventListener('click',()=>{
 const collapsed=layout.classList.toggle('is-collapsed');
 toggle.setAttribute('aria-expanded',String(!collapsed));
});
$('#gtvSubmitVideo').addEventListener('click',()=>notice('Video submission will be added in the next stage.'));
$('#gtvCreateAccount').addEventListener('click',()=>{resetForm();openView('register');});
$('#gtvMyProfile').addEventListener('click',findProfile);
$('#gtvSwitchProfile').addEventListener('click',switchProfile);
$('#gtvTopProfile').addEventListener('click',findProfile);
document.querySelectorAll('[data-gtv-placeholder]').forEach(button=>{
 button.addEventListener('click',()=>{
  const label=button.dataset.gtvPlaceholder;
  if(label!=='Home')notice(label+' will be added in the next stage.');
  document.querySelectorAll('[data-gtv-placeholder]').forEach(item=>item.removeAttribute('aria-current'));
  button.setAttribute('aria-current','page');
 });
});
document.querySelectorAll('input[name="socialPlatform"]').forEach(box=>box.addEventListener('change',updateSocialFields));
$('#gtvLookupForm').addEventListener('submit',event=>{
 event.preventDefault();
 const code=String($('#gtvLookupCode').value||'').trim().toUpperCase();
 const profile=readProfiles()[code];
 if(!profile){const error=$('#gtvLookupError');error.textContent='We could not find that G-Code in this browser. Check the code and try again.';error.hidden=false;return;}
 $('#gtvLookupError').hidden=true;
 rememberActiveCode(code);
 showProfile(code);
});
$('#gtvRegistrationForm').addEventListener('submit',event=>{
 event.preventDefault();formError('');
 const form=event.currentTarget,data=new FormData(form);
 const name=String(data.get('name')||'').trim(),email=String(data.get('email')||'').trim().toLowerCase(),bio=String(data.get('bio')||'').trim();
 if(name.length<2){formError('Enter a creator name with at least 2 characters.');return;}
 const emailField=form.elements.namedItem('email');
 emailField.value=email;
 if(!emailField.checkValidity()){formError('Enter a valid email address, for example name@example.com.');emailField.focus();return;}
 if(!data.get('confirm')){formError('Please confirm the registration details.');return;}
 const socials=[];
 for(const box of chosenPlatforms()){
  const key=box.value,url=validUrl(String(data.get('url_'+key)||'').trim());
  if(!url){formError('Enter a valid web address for '+social[key].name+'.');return;}
  socials.push({platform:key,url:url});
 }
 const profiles=readProfiles();
 let code;try{code=newCode(profiles);}catch(err){formError(err.message);return;}
 const record={gCode:code,name:name,email:email,bio:bio,avatar:selectedAvatar,socials:socials,videos:[],createdAt:new Date().toISOString(),schemaVersion:2};
 profiles[code]=record;
 if(!writeProfiles(profiles)){formError('Browser storage is unavailable. Please enable site storage and try again.');return;}
 latestCode=code;rememberActiveCode(code);$('#gtvIssuedCode').textContent=code;openView('success');
});
$('#gtvCopyCode').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(latestCode);notice('G-Code copied. Keep it safe.');}
 catch(_){notice('Copy is unavailable. Please copy the code manually.');}
});
$('#gtvFinishRegistration').addEventListener('click',()=>{const code=latestCode;closeView();showProfile(code);});
modal.addEventListener('click',event=>{if(event.target.matches('[data-gtv-close]'))closeView();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden)closeView();});
$('#gtvSearchForm').addEventListener('submit',event=>{
 event.preventDefault();notice('GTV search will be connected when the video catalogue is added.');
});
})();