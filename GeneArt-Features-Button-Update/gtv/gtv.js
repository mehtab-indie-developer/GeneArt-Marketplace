(()=>{'use strict';
const $=s=>document.querySelector(s);
const STORAGE_KEY='geneart-gtv-submissions-v1';
const DEMO_VIDEOS=[
 {id:'jNQXAC9IVRw',title:'Me at the zoo',creator:'jawed',category:'History',kind:'GTV demo pick',description:'The first video uploaded to YouTube, included here as a real example of a public YouTube link.'},
 {id:'aqz-KE-bpKQ',title:'Big Buck Bunny 60fps 4K — Official Blender Foundation Short Film',creator:'Blender',category:'Animation',kind:'GTV demo pick',description:'An official Blender Foundation short film, included here as a real example of an embeddable YouTube video.'}
];
let activeFilter='All';
function safeText(value){return String(value==null?'':value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function parseYouTubeId(raw){
 try{
  const url=new URL(raw);
  const host=url.hostname.toLowerCase().replace(/^www\./,'').replace(/^m\./,'');
  if(host==='youtu.be')return (url.pathname.split('/').filter(Boolean)[0]||'').match(/^[A-Za-z0-9_-]{11}$/)?url.pathname.split('/').filter(Boolean)[0]:null;
  if(host!=='youtube.com'&&host!=='youtube-nocookie.com')return null;
  let id=url.searchParams.get('v');
  if(!id){const parts=url.pathname.split('/').filter(Boolean);if(['embed','shorts','live','v'].includes(parts[0]))id=parts[1]||'';}
  return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;
 }catch(_){return null;}
}
function readSubmissions(){try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(value)?value:[]}catch(_){return[]}}
function writeSubmissions(items){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(items));return true}catch(_){return false}}
function thumbnail(id){return 'https://i.ytimg.com/vi/'+encodeURIComponent(id)+'/hqdefault.jpg'}
function renderVideoCard(item){
 const card=document.createElement('article');card.className='gtv-video-card';
 const watch=document.createElement('button');watch.className='gtv-video-thumb';watch.type='button';watch.setAttribute('aria-label','Play '+item.title);
 const img=document.createElement('img');img.src=thumbnail(item.id);img.alt='YouTube thumbnail for '+item.title;img.loading='lazy';img.referrerPolicy='strict-origin-when-cross-origin';
 img.addEventListener('error',()=>{if(!img.dataset.fallback){img.dataset.fallback='1';img.src='https://img.youtube.com/vi/'+encodeURIComponent(item.id)+'/0.jpg';}});
 const play=document.createElement('span');play.className='gtv-play-mark';play.setAttribute('aria-hidden','true');play.textContent='▶';
 const tag=document.createElement('span');tag.className='gtv-demo-tag';tag.textContent=item.kind||'GTV PICK';
 watch.append(img,play,tag);watch.addEventListener('click',()=>openPlayer(item));
 const copy=document.createElement('div');copy.className='gtv-video-copy';
 const mark=document.createElement('span');mark.className='gtv-channel-mark';mark.textContent=(item.creator||'G').trim().charAt(0).toUpperCase();
 const text=document.createElement('div');text.className='gtv-video-text';
 const title=document.createElement('strong');title.textContent=item.title;
 const creator=document.createElement('small');creator.textContent=item.creator;
 const meta=document.createElement('div');meta.className='gtv-video-meta';
 const cat=document.createElement('span');cat.textContent=item.category||'Creator video';
 const kind=document.createElement('span');kind.textContent='WATCH VIDEO ↗';
 meta.append(cat,kind);text.append(title,creator,meta);copy.append(mark,text);card.append(watch,copy);return card;
}
function openPlayer(item){
 const dialog=$('#gtvPlayerDialog');const frame=$('#gtvEmbed');
 $('#gtvDialogTitle').textContent=item.title;
 $('#gtvDialogCreator').textContent=(item.creator||'YouTube creator')+' · Embedded from YouTube';
 $('#gtvOriginalLink').href='https://www.youtube.com/watch?v='+encodeURIComponent(item.id);
 frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(item.id)+'?autoplay=1&rel=0';
 if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
}
function closePlayer(){const d=$('#gtvPlayerDialog');$('#gtvEmbed').src='about:blank';if(typeof d.close==='function'&&d.open)d.close();else d.removeAttribute('open');}
function renderFeed(){
 const query=($('#gtvSearch').value||'').trim().toLowerCase();
 const list=DEMO_VIDEOS.filter(item=>(activeFilter==='All'||item.category===activeFilter)&&(!query||(item.title+' '+item.creator+' '+item.category).toLowerCase().includes(query)));
 const grid=$('#gtvVideoGrid');grid.innerHTML='';
 if(!list.length){const empty=document.createElement('div');empty.className='gtv-empty';const strong=document.createElement('strong');strong.textContent='No matching videos';const p=document.createElement('p');p.textContent='Try another search or choose a different category. Approved creator submissions will appear here when the shared moderation service is connected.';empty.append(strong,p);grid.append(empty);return;}
 list.forEach(item=>grid.append(renderVideoCard(item)));
}
function renderSubmissions(){
 const items=readSubmissions();const host=$('#gtvSubmissionList');host.innerHTML='';
 if(!items.length){const empty=document.createElement('div');empty.className='gtv-hint';empty.textContent='No link submissions saved in this browser yet.';host.append(empty);return;}
 items.slice().reverse().slice(0,6).forEach(item=>{
  const row=document.createElement('div');row.className='gtv-submission-row';
  const copy=document.createElement('div');const title=document.createElement('strong');title.textContent=item.title;const small=document.createElement('small');small.textContent=item.creator+' · Submitted '+new Date(item.createdAt).toLocaleString();copy.append(title,small);
  const status=document.createElement('span');status.className='gtv-pending';status.textContent='PENDING REVIEW';row.append(copy,status);host.append(row);
 });
}
function updateLinkPreview(){
 const id=parseYouTubeId($('#gtvUrl').value.trim());const preview=$('#gtvSubmitPreview');const message=$('#gtvFormStatus');
 if(!id){preview.classList.remove('is-visible');preview.setAttribute('aria-hidden','true');return;}
 $('#gtvPreviewImage').src=thumbnail(id);$('#gtvPreviewImage').alt='YouTube thumbnail preview';
 $('#gtvPreviewId').textContent='YouTube video ID: '+id;preview.classList.add('is-visible');preview.setAttribute('aria-hidden','false');
 if(message.classList.contains('is-error')){message.textContent='';message.className='gtv-form-status';}
}
$('#gtvUrl').addEventListener('input',updateLinkPreview);
$('#gtvSubmitForm').addEventListener('submit',event=>{
 event.preventDefault();
 const url=$('#gtvUrl').value.trim();const videoId=parseYouTubeId(url);
 const status=$('#gtvFormStatus');
 if(!videoId){status.className='gtv-form-status is-error';status.textContent='Enter a valid YouTube watch, Shorts, embed or youtu.be link.';return;}
 const data={id:'gtv-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),videoId,url:'https://www.youtube.com/watch?v='+videoId,title:$('#gtvTitle').value.trim(),creator:$('#gtvCreator').value.trim(),category:$('#gtvCategory').value,description:$('#gtvDescription').value.trim(),status:'pending_review',createdAt:new Date().toISOString()};
 if(!data.title||!data.creator){status.className='gtv-form-status is-error';status.textContent='Add the video title and creator/channel name.';return;}
 if(!$('#gtvRights').checked){status.className='gtv-form-status is-error';status.textContent='Confirm that you have permission to share this link.';return;}
 const items=readSubmissions();items.push(data);
 if(!writeSubmissions(items)){status.className='gtv-form-status is-error';status.textContent='This browser could not save the submission. Check available site storage and try again.';return;}
 status.className='gtv-form-status is-success';status.textContent='Demo submission saved as PENDING REVIEW. It has not been published to the public video feed.';
 $('#gtvSubmitForm').reset();$('#gtvSubmitPreview').classList.remove('is-visible');$('#gtvSubmitPreview').setAttribute('aria-hidden','true');renderSubmissions();
});
document.querySelectorAll('[data-gtv-filter]').forEach(button=>button.addEventListener('click',()=>{
 activeFilter=button.dataset.gtvFilter;
 document.querySelectorAll('[data-gtv-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'));
 renderFeed();
}));
$('#gtvSearch').addEventListener('input',renderFeed);
$('#gtvSubmitJump').addEventListener('click',()=>$('#gtvUrl').focus());
$('#gtvClosePlayer').addEventListener('click',closePlayer);
$('#gtvPlayerDialog').addEventListener('click',event=>{if(event.target===$('#gtvPlayerDialog'))closePlayer();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closePlayer();});
$('#gtvShowSubmissions').addEventListener('click',()=>{
 const section=$('#gtvMySubmissions');const willShow=section.hidden;section.hidden=!willShow;$('#gtvShowSubmissions').textContent=willShow?'Hide':'Show';
 if(willShow)section.scrollIntoView({behavior:'smooth',block:'nearest'});
});
renderFeed();renderSubmissions();
})();