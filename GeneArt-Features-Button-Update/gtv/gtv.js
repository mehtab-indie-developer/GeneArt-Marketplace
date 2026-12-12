(()=>{'use strict';
const $=s=>document.querySelector(s);
const toast=$('#gtvToast');
const modal=$('#gtvAccountModal');
const storeKey='gtv_creator_profiles_v1';
const social={
 youtube:{name:'YouTube',icon:'▶'},instagram:{name:'Instagram',icon:'◎'},facebook:{name:'Facebook',icon:'f'},x:{name:'X',icon:'𝕏'},
 tiktok:{name:'TikTok',icon:'♪'},twitch:{name:'Twitch',icon:'▣'},discord:{name:'Discord',icon:'◉'},website:{name:'Website',icon:'◎'}
};
let timer=0,latestCode='',selectedAvatar='😀';
const avatars=['😀','😎','🤖','🐱','🐼','🦊','🦁','🐸','🐵','🐯','🐨','🐙','🦄','🐲','👽','🧑‍🚀','🎮','🎨','🎧','⚽','🚀','🌟','🔥','💎'];
function chooseAvatar(symbol){
 selectedAvatar=symbol;
 document.querySelectorAll('.gtv-avatar-choice').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.avatar===symbol)));
}
function buildAvatarPicker(){
 const host=$('#gtvAvatarChoices');
 avatars.forEach((symbol,index)=>{
  const button=document.createElement('button');button.type='button';button.className='gtv-avatar-choice';
  button.dataset.avatar=symbol;button.textContent=symbol;button.title='Avatar '+(index+1);
  button.setAttribute('aria-label','Choose avatar '+(index+1)+': '+symbol);
  button.setAttribute('aria-pressed','false');
  button.addEventListener('click',()=>chooseAvatar(symbol));
  host.append(button);
 });
 chooseAvatar(avatars[0]);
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
function newCode(profiles){
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
 if(!window.crypto||typeof window.crypto.getRandomValues!=='function'){
  throw new Error('Secure G-Code generation needs a secure HTTPS connection. Open GTV over HTTPS and try again.');
 }
 for(let run=0;run<50;run++){
  const bytes=new Uint8Array(24);
  window.crypto.getRandomValues(bytes);
  let raw='';
  for(const byte of bytes)raw+=alphabet[byte&31];
  let code='GTV';
  for(let i=0;i<raw.length;i+=4)code+='-'+raw.slice(i,i+4);
  if(!Object.prototype.hasOwnProperty.call(profiles,code))return code;
 }
 throw new Error('A unique G-Code could not be generated. Please try again.');
}
function openView(which){
 modal.hidden=false;
 $('#gtvRegistrationView').hidden=which!=='register';
 $('#gtvRegistrationSuccess').hidden=which!=='success';
 $('#gtvProfileView').hidden=which!=='profile';
 document.body.classList.add('gtv-modal-open');
}
function closeView(){modal.hidden=true;document.body.classList.remove('gtv-modal-open');}
function resetForm(){
 $('#gtvRegistrationForm').reset();
 $('#gtvSocialLinks').replaceChildren();
 $('#gtvSocialCount').textContent='0 of 4 selected';
 $('#gtvFormError').hidden=true;
 latestCode='';
 chooseAvatar(avatars[0]);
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
function showProfile(rawCode){
 const code=String(rawCode||'').trim().toUpperCase(),profile=readProfiles()[code];
 if(!profile){notice('No profile found for that G-Code in this browser.');return;}
 $('#gtvProfileAvatar').textContent=profile.avatar&&avatars.includes(profile.avatar)?profile.avatar:'😀';
 $('#gtvProfileName').textContent=profile.name||'GTV creator';
 $('#gtvProfileCode').textContent=profile.gCode||code;
 $('#gtvProfileBio').textContent=profile.bio||'No bio added.';
 const host=$('#gtvProfileSocials');host.replaceChildren();
 (profile.socials||[]).forEach(item=>{
  const spec=social[item.platform],url=validUrl(item.url);if(!spec||!url)return;
  const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  link.textContent=spec.icon;link.title=spec.name;link.setAttribute('aria-label',spec.name);host.append(link);
 });
 openView('profile');
}
function findProfile(){
 const code=prompt('Enter your G-Code to open your creator profile:');
 if(code!==null)showProfile(code);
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
 const record={gCode:code,name:name,email:email,bio:bio,avatar:selectedAvatar,socials:socials,createdAt:new Date().toISOString(),schemaVersion:1};
 profiles[code]=record;
 if(!writeProfiles(profiles)){formError('Browser storage is unavailable. Please enable site storage and try again.');return;}
 latestCode=code;$('#gtvIssuedCode').textContent=code;openView('success');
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