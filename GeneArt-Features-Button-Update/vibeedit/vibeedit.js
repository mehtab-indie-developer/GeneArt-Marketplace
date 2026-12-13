(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const DB_NAME='geneart-vibeedit-local-v3',DB_VERSION=1;
const TRACKS=['video','overlay','particle','text','audio'];
const ASPECTS={landscape:[16,9],portrait:[9,16],square:[1,1],classic:[4,3],ratio45:[4,5],ratio34:[3,4],ratio23:[2,3],ratio32:[3,2]};
const PRESETS={
 cinematic:{name:'Cinematic trailer',ratio:'landscape',background:'#101528',background2:'#40536e',title:'THE NEXT CHAPTER',subtitle:'A STORY WORTH TELLING',end:'THE STORY CONTINUES',style:'cinema'},
 social:{name:'Social reel',ratio:'portrait',background:'#282047',background2:'#8b467d',title:'MAKE IT HAPPEN',subtitle:'CREATE · MOVE · INSPIRE',end:'MAKE YOUR MOMENT',style:'vibrant'},
 product:{name:'Product showcase',ratio:'square',background:'#18333a',background2:'#3f887b',title:'MADE TO STAND OUT',subtitle:'DISCOVER THE DETAILS',end:'DESIGNED FOR YOU',style:'clean'},
 tutorial:{name:'Tutorial',ratio:'landscape',background:'#12283a',background2:'#33718a',title:'HOW TO GET STARTED',subtitle:'STEP 01 · FOLLOW ALONG',end:'NOW IT IS YOUR TURN',style:'clean'},
 podcast:{name:'Podcast clip',ratio:'portrait',background:'#321e38',background2:'#86536f',title:'THE CREATOR TALK',subtitle:'A CONVERSATION THAT MATTERS',end:'NEW EPISODE',style:'vibrant'},
 travel:{name:'Travel diary',ratio:'landscape',background:'#163d3d',background2:'#6a9a83',title:'POSTCARDS FROM THE ROAD',subtitle:'MEMORIES IN MOTION',end:'TAKE THE LONG WAY',style:'cinema'}
};

const PARTICLE_PRESETS=[
 {key:'sparkles',name:'Magic sparkles',shape:'star',color:'#ffe8a3',category:'Creator'},
 {key:'snow',name:'Soft snow',shape:'snowflake',color:'#e8f5ff',category:'Nature'},
 {key:'confetti',name:'Confetti party',shape:'confetti',color:'#ff70b8',category:'Celebration'},
 {key:'hearts',name:'Floating hearts',shape:'heart',color:'#ff5c9d',category:'Creator'},
 {key:'bubbles',name:'Dream bubbles',shape:'bubble',color:'#81e8ff',category:'Nature'},
 {key:'fire',name:'Fire embers',shape:'ember',color:'#ff8b35',category:'Cinematic'},
 {key:'smoke',name:'Soft smoke',shape:'smoke',color:'#c5cbd8',category:'Cinematic'},
 {key:'petals',name:'Cherry petals',shape:'petal',color:'#ff9dbb',category:'Nature'},
 {key:'stars',name:'Star field',shape:'star',color:'#f8edb6',category:'Cinematic'},
 {key:'neon',name:'Neon orbs',shape:'orb',color:'#a36cff',category:'Sci-Fi'},
 {key:'lightning',name:'Electric sparks',shape:'bolt',color:'#83dfff',category:'Sci-Fi'},
 {key:'dust',name:'Cinematic dust',shape:'dust',color:'#d8c6a0',category:'Cinematic'},
 {key:'fireflies',name:'Fireflies',shape:'glow',color:'#b7ff7b',category:'Nature'},
 {key:'fireworks',name:'Mini fireworks',shape:'burst',color:'#ffcf6c',category:'Celebration'},
 {key:'aurora',name:'Aurora drift',shape:'ribbon',color:'#76f0d2',category:'Nature'},
 {key:'coins',name:'Golden coins',shape:'coin',color:'#ffd05b',category:'Celebration'},
 {key:'music',name:'Music notes',shape:'note',color:'#d4a4ff',category:'Creator'},
 {key:'pixels',name:'Pixel rain',shape:'pixel',color:'#76d9ff',category:'Sci-Fi'},
 {key:'glitter',name:'Golden glitter',shape:'star',color:'#fff0b1',category:'Celebration'},
 {key:'rain',name:'Neon rain',shape:'rain',color:'#7ba8ff',category:'Nature'},
 {key:'subscribe-burst',name:'Subscribe burst',shape:'burst',color:'#ff3434',category:'Creator'},
 {key:'like-hearts',name:'Like hearts',shape:'heart',color:'#ff477e',category:'Creator'},
 {key:'bell-spark',name:'Bell sparkles',shape:'star',color:'#ffcf54',category:'Creator'},
 {key:'spotlight-dust',name:'Spotlight dust',shape:'dust',color:'#fff0c2',category:'Creator'},
 {key:'follower-pop',name:'Follower pop',shape:'burst',color:'#a9f8ff',category:'Creator'},
 {key:'stream-alert',name:'Stream alert',shape:'confetti',color:'#a876ff',category:'Creator'},
 {key:'hype-train',name:'Hype train',shape:'ribbon',color:'#ff5d9e',category:'Creator'},
 {key:'trophy-shine',name:'Trophy shine',shape:'coin',color:'#ffdb69',category:'Creator'},
 {key:'clap-spark',name:'Clap sparks',shape:'star',color:'#ffc0a1',category:'Creator'},
 {key:'neon-grid',name:'Neon grid rain',shape:'pixel',color:'#42e4d6',category:'Sci-Fi'},
 {key:'matrix-code',name:'Matrix code',shape:'pixel',color:'#54ff8c',category:'Sci-Fi'},
 {key:'plasma-rings',name:'Plasma rings',shape:'ring',color:'#b77aff',category:'Sci-Fi'},
 {key:'portal-pulse',name:'Portal pulse',shape:'ring',color:'#59ddff',category:'Sci-Fi'},
 {key:'electric-arc',name:'Electric arc',shape:'bolt',color:'#c6f5ff',category:'Sci-Fi'},
 {key:'meteor-shower',name:'Meteor shower',shape:'meteor',color:'#fff0c2',category:'Sci-Fi'},
 {key:'star-warp',name:'Star warp',shape:'star',color:'#ffffff',category:'Sci-Fi'},
 {key:'glitch-pixels',name:'Glitch pixels',shape:'pixel',color:'#ff55ea',category:'Sci-Fi'},
 {key:'holo-particles',name:'Hologram particles',shape:'orb',color:'#69fff0',category:'Sci-Fi'},
 {key:'laser-lines',name:'Laser lines',shape:'rain',color:'#ff3e83',category:'Sci-Fi'},
 {key:'triangles',name:'Neon triangles',shape:'triangle',color:'#7d9dff',category:'Sci-Fi'},
 {key:'lens-bokeh',name:'Lens bokeh',shape:'ring',color:'#d8d3ff',category:'Cinematic'},
 {key:'film-grain',name:'Film dust',shape:'dust',color:'#dfc8a3',category:'Cinematic'},
 {key:'light-leaks',name:'Light leaks',shape:'flash',color:'#ffbe8a',category:'Cinematic'},
 {key:'soft-focus',name:'Soft focus glow',shape:'orb',color:'#ffdbbd',category:'Cinematic'},
 {key:'vhs-noise',name:'VHS signal noise',shape:'pixel',color:'#ff75c8',category:'Cinematic'},
 {key:'sweep-wipe',name:'Sweep streaks',shape:'meteor',color:'#ffffff',category:'Cinematic'},
 {key:'falling-leaves',name:'Falling leaves',shape:'leaf',color:'#d5a85b',category:'Nature'},
 {key:'autumn-leaves',name:'Autumn drift',shape:'leaf',color:'#e98639',category:'Nature'},
 {key:'snow-storm',name:'Snow storm',shape:'snowflake',color:'#e4f5ff',category:'Nature'},
 {key:'rain-drops',name:'Rain drops',shape:'rain',color:'#8bd6ff',category:'Nature'},
 {key:'ocean-spray',name:'Ocean spray',shape:'bubble',color:'#8ceaff',category:'Nature'},
 {key:'forest-glow',name:'Forest glow',shape:'glow',color:'#9dff87',category:'Nature'},
 {key:'sun-rays',name:'Sun rays',shape:'flash',color:'#ffdc85',category:'Nature'},
 {key:'butterflies',name:'Butterfly drift',shape:'petal',color:'#d4a4ff',category:'Nature'},
 {key:'cherry-blossom',name:'Blossom shower',shape:'petal',color:'#ffb7d6',category:'Nature'},
 {key:'sparkler-trails',name:'Sparkler trails',shape:'star',color:'#fff3ba',category:'Celebration'},
 {key:'party-streamers',name:'Party streamers',shape:'ribbon',color:'#ff65ab',category:'Celebration'},
 {key:'gold-shimmer',name:'Gold shimmer',shape:'coin',color:'#ffe17b',category:'Celebration'},
 {key:'rainbow-burst',name:'Rainbow burst',shape:'burst',color:'#ff83cf',category:'Celebration'},
 {key:'balloon-confetti',name:'Balloon confetti',shape:'confetti',color:'#80dcff',category:'Celebration'},
 {key:'celebration-pulse',name:'Celebration pulse',shape:'ring',color:'#ffd05b',category:'Celebration'},
 {key:'firework-trails',name:'Firework trails',shape:'burst',color:'#ff9ee1',category:'Celebration'},
 {key:'ribbon-shower',name:'Ribbon shower',shape:'ribbon',color:'#8df0dc',category:'Celebration'}
];
const STICKER_CATALOG={
 'YouTube':[
  'SUBSCRIBE','SUBSCRIBED','SUBSCRIBE NOW','LIKE','🔔','TURN ON NOTIFICATIONS','NEW VIDEO','LIVE NOW','SHARE','COMMENT','JOIN','SUPER CHAT','THANK YOU!','▶ PREMIERE','WATCH NEXT','ROAD TO 1K','ROAD TO 10K','ROAD TO 100K'
 ],
 'Subscriber Milestones':[
  '100 SUBS','250 SUBS','500 SUBS','1K SUBS','2.5K SUBS','5K SUBS','10K SUBS','25K SUBS','50K SUBS','75K SUBS','100K SUBS','250K SUBS','500K SUBS','750K SUBS','1 MILLION','10 MILLION','NEW SUBSCRIBER','GOAL REACHED'
 ],
 'Channel Badges':[
  'NEW MEMBER','CHANNEL MEMBER','JOIN THE CREW','MEMBER ONLY','BELL ON','NOTIFICATION ON','COMMUNITY POST','POLL TIME','PINNED COMMENT','TOP COMMENT','CREATOR PICK','FEATURED VIDEO','THANKS FOR 100K','MILESTONE','PREMIERE SOON','LIVE CHAT'
 ],
 'Creator':[
  'FOLLOW ME','NEW POST','LINK IN BIO','TAP HERE','CREATOR','CONTENT DAY','RECORDING','BE RIGHT BACK','THANKS FOR WATCHING','NEW EPISODE','WATCH NOW','BEHIND THE SCENES','Q&A','GIVEAWAY','SPONSORED','LET’S GO','CREATOR MODE','NEW DROP'
 ],
 'Streaming':[
  'WE ARE LIVE','STREAM STARTING','STREAM ENDED','LIVE CHAT','DONATE','TIP JAR','FOLLOW ALERT','SUB ALERT','RAID INCOMING','CLIP THAT','AFK','BRB','STREAM HIGHLIGHT','GG CHAT','THANK YOU CHAT','NEXT STREAM'
 ],
 'Shorts & Reels':[
  'WAIT FOR IT','WATCH TILL END','PART 2','NEW REEL','NEW SHORT','TRENDING','VIRAL','POV:','SAVE THIS','SHARE THIS','FOLLOW FOR MORE','SWIPE UP','BEFORE / AFTER','QUICK TIP','REPLAY','LOOP IT'
 ],
 'Gaming':[
  'GG!','VICTORY','LEVEL UP','HEADSHOT','GAME ON','PLAYER 1','NEW HIGH SCORE','RESPAWN','EPIC WIN','MVP','READY?','LOADING…','BOSS FIGHT','POW!','CLUTCH','+100 XP','NO SCOPE','PWNED'
 ],
 'Social':[
  'TRENDING','VIRAL','WOW','OMG','MOOD','TODAY','SAVE THIS','DON’T MISS','HOT TAKE','COMING SOON','REPOST','TAG A FRIEND','FAVOURITE','ON AIR','NEW DROP','YOU GOT THIS','THIS IS IT','THANK YOU'
 ],
 'Emojis':[
  '🔥','❤️','💜','💙','💚','💛','✨','🌟','⭐','😍','😂','🥹','😎','🤯','👏','🙌','💯','🎉','🎊','🚀','💎','👑','🎧','🎮','📸','🎬','🎤','🎵','☀️','🌙','⚡','🌈','🤩','🥳','🫶','💥','💫','🧡','💖','🪄','🎯','🏆','🥇','📣','🔊','🎁','🪩','🧨'
 ],
 'Reactions':[
  'WOW!','NO WAY!','LOVE IT','SO GOOD','MIND BLOWN','WAIT WHAT?','BRUH','LOL','YES!','W','L','CLAP CLAP','BIG BRAIN','SAVAGE','MIC DROP','ICONIC'
 ],
 'Shapes & Arrows':[
  '★','✦','✧','♥','♡','➜','➤','⬆','⬇','✓','✕','●','◆','✳','❖','＋','!','?','〰','◉','◈','▰','⬟','✚','⟡','↗','↘','↙','↖','⤴','⤵','⊙'
 ],
 'Sound & Effects':[
  'BOOM!','POW!','ZAP!','BANG!','POP!','WOW!','WHOOSH','SPARK','BLAST','GLOW UP','LEVEL UP','FLASH','HYPE!','EPIC!','SMASH','CLAP!','SWOOSH','CLICK!','DING!','KABOOM!','HIT!','ZOOM!'
 ]
};
const state={projectId:null,projectName:'Untitled project',inspectorTab:'video',textInspectorPanel:'animation',stickerCategory:'YouTube',transitionTargetId:null,assets:[],clips:[],markers:[],selectedMarkerId:null,selectedId:null,playhead:0,ratio:'landscape',backgroundColor:'#080c16',backgroundMode:'color',backgroundAssetId:'',backgroundFit:'cover',backgroundScale:1,backgroundBlur:24,fps:30,zoom:8,playing:false,raf:0,lastTick:0,db:null,audioContext:null,masterGain:null,audioDestination:null,exporting:false,recorder:null,exportCancelled:false,writeChain:Promise.resolve(),fileWriter:null,exportHandle:null,toastTimer:0,installPrompt:null,drag:null,canvasDrag:null,dragAssetId:null,saveTimer:0,restoring:false,toolTab:'media',templateDraft:null,transitionPair:null,inlineEditingId:null,snap:true,scrubbing:false,graphSegmentId:null,graphEditorClipId:null,motionPathClipId:null,motionPathDrag:null,history:[],historyIndex:-1,historyTimer:0,historyApplying:false};
let editorLoadingTimer=null;
const canvas=$('#previewCanvas'),ctx=canvas.getContext('2d',{alpha:false});
const tempCanvas=document.createElement('canvas'),tempCtx=tempCanvas.getContext('2d',{willReadFrequently:true});
function uid(){return 'vibe-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8)}
function clamp(v,a,b){return Math.max(a,Math.min(b,Number(v)||0))}
function txt(v){return String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function fmt(t){t=Math.max(0,Number(t)||0);const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?String(h).padStart(2,'0')+':':'')+String(m).padStart(2,'0')+':'+String(Math.floor(s)).padStart(2,'0')+'.'+Math.floor((s%1)*10)}
function showStatus(m){$('#statusMessage').textContent=m}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>e.classList.remove('show'),2800)}
function totalDuration(){return Math.max(0,...state.clips.map(c=>c.start+c.duration))}
function selectedClip(){return state.clips.find(c=>c.id===state.selectedId)||null}
function assetById(id){return state.assets.find(a=>a.id===id)||null}
function activeClips(t){return state.clips.filter(c=>t>=c.start&&t<c.start+c.duration).sort((a,b)=>TRACKS.indexOf(a.track)-TRACKS.indexOf(b.track)||a.start-b.start)}
function isVisual(a){return a&&(a.type==='video'||a.type==='image')}
function dbOpen(){
 if(!('indexedDB'in window))return Promise.resolve(null);
 return new Promise(resolve=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('assets'))db.createObjectStore('assets',{keyPath:'id'});if(!db.objectStoreNames.contains('projects'))db.createObjectStore('projects',{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>resolve(null);req.onblocked=()=>resolve(null);});
}
function dbPut(store,value){return new Promise((resolve,reject)=>{if(!state.db)return reject(new Error('Local browser storage is unavailable.'));const tx=state.db.transaction(store,'readwrite');tx.objectStore(store).put(value);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error||new Error('Could not save locally.'));});}
function dbGet(store,key){return new Promise((resolve,reject)=>{if(!state.db)return resolve(null);const req=state.db.transaction(store,'readonly').objectStore(store).get(key);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error);});}
function dbAll(store){return new Promise((resolve,reject)=>{if(!state.db)return resolve([]);const req=state.db.transaction(store,'readonly').objectStore(store).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error);});}
function dbDelete(store,key){return new Promise((resolve,reject)=>{if(!state.db)return resolve();const tx=state.db.transaction(store,'readwrite');tx.objectStore(store).delete(key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
async function requestPersistentStorage(){
 try{if(navigator.storage&&navigator.storage.persist){const yes=await navigator.storage.persist();$('#storageStatus').textContent=yes?'LOCAL STORAGE PERSISTENCE GRANTED':'BROWSER MAY CLEAR UNUSED LOCAL FILES';}}catch(_){}
}
function formatBytes(n){if(!n)return'0 B';const u=['B','KB','MB','GB'],i=Math.min(3,Math.floor(Math.log(n)/Math.log(1024)));return(n/Math.pow(1024,i)).toFixed(i?1:0)+' '+u[i]}
function makeElement(asset){
 let el;
 if(asset.type==='image'){el=new Image();el.src=asset.url;}
 else if(asset.type==='video'||asset.type==='audio'){el=document.createElement(asset.type);el.src=asset.url;el.preload='auto';el.playsInline=true;el.controls=false;el.muted=false;el.volume=1;el.crossOrigin='anonymous';$('#hiddenMedia').appendChild(el);}
 else return null;
 asset.el=el;
 if(asset.type==='video'||asset.type==='audio'){
  asset.metadata=new Promise(resolve=>{
   const done=()=>{asset.duration=Number.isFinite(el.duration)?el.duration:0;resolve(true);};
   el.addEventListener('loadedmetadata',done,{once:true});
   el.addEventListener('error',()=>resolve(false),{once:true});
   if(el.readyState>=1)done();
   el.load();
  });
 }
 if(asset.type==='image')asset.metadata=new Promise(resolve=>{el.onload=()=>resolve(true);el.onerror=()=>resolve(false)});
 return el;
}
async function ensureAudioGraph(asset){
 if(!asset||!(asset.type==='video'||asset.type==='audio'))return;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!state.audioContext){state.audioContext=new AC();state.masterGain=state.audioContext.createGain();state.masterGain.gain.value=Number($('#masterVolume').value)/100;state.masterGain.connect(state.audioContext.destination);state.audioDestination=state.audioContext.createMediaStreamDestination();state.masterGain.connect(state.audioDestination);}
 if(!asset.sourceNode){
  try{asset.sourceNode=state.audioContext.createMediaElementSource(asset.el);asset.gainNode=state.audioContext.createGain();asset.sourceNode.connect(asset.gainNode);asset.gainNode.connect(state.masterGain);}catch(error){console.warn('Audio routing fallback',error);}
 }
}
function clipDefault(asset,track,start){
 const duration=asset.type==='image'?5:Math.max(.25,asset.duration||10);
 return{id:uid(),assetId:asset.id,track,start,duration,inPoint:0,volume:1,muted:false,speed:1,opacity:1,fit:asset.type==='image'?'contain':'cover',scale:1,offsetX:0,offsetY:0,positionX:50,positionY:50,brightness:100,contrast:100,saturation:100,visualEffect:'none',fadeIn:0,fadeOut:0,keying:false,keyColor:'#00ff00',keyTolerance:80,exposure:0,warmth:0,fade:0,vignette:0,shadows:0,highlights:0,rotation:0,flipX:false,flipY:false,filterIntensity:100,text:'YOUR TITLE',subtitle:'',fontSize:72,fontFamily:'Arial',fontWeight:'bold',textColor:'#ffffff',subtitleColor:'#e2e2e2',outline:true,bold:true,italic:false,textAlign:'center',textX:50,textY:50,textEffect:'shadow',textPosition:'center',animation:'none',animationDuration:1,underline:false,strokeColor:'#000000',strokeWidth:0,highlightColor:'#ffe16a',highlightOpacity:0,textBackground:'#080d14',backgroundOpacity:0,shadowColor:'#000000',shadowBlur:14,shadowOffset:3,letterSpacing:0,bend:0,perspective:0,depth:0,texture:'none'};
}
function appendAsset(asset,autoAdd=true){
 state.assets.push(asset);
 const row=document.createElement('div');row.className='media-item';row.dataset.order=String(state.assets.length-1);row.dataset.assetId=asset.id;row.dataset.mediaType=asset.type;row.hidden=state.toolTab==='audio'&&asset.type!=='audio';row.draggable=true;
 const icon=asset.type==='video'?'▶':asset.type==='audio'?'♫':'▧';
 row.innerHTML='<div class="media-thumb">'+icon+'</div><div class="media-meta"><strong title="'+txt(asset.name)+'">'+txt(asset.name)+'</strong><small>'+asset.type.toUpperCase()+' · '+formatBytes(asset.size)+(asset.duration?' · '+fmt(asset.duration):'')+'</small></div><div class="media-buttons"><button type="button" data-media-add="'+asset.id+'">＋ Timeline</button><button type="button" data-media-bg="'+asset.id+'">Background</button></div>';
 const thumb=row.querySelector('.media-thumb');
 if(asset.type==='image'&&asset.url){thumb.classList.add('has-preview');thumb.style.backgroundImage='url("'+asset.url+'")';}
 if(asset.type==='video'&&asset.el){
  const renderVideoThumbnail=()=>{try{if(asset.el.readyState<2)return;const preview=document.createElement('canvas');preview.width=320;preview.height=180;preview.getContext('2d').drawImage(asset.el,0,0,320,180);asset.thumbnail=preview.toDataURL('image/jpeg',.72);thumb.classList.add('has-preview');thumb.style.backgroundImage='url("'+asset.thumbnail+'")';updateTimeline();}catch(error){console.debug('[VibeEdit Beta Version] timeline preview unavailable',error);}};
  if(asset.el.readyState>=2)renderVideoThumbnail();else asset.el.addEventListener('loadeddata',renderVideoThumbnail,{once:true});
 }
 const list=$('#mediaList');if(list.querySelector('.empty-media'))list.innerHTML='';list.appendChild(row);
 row.addEventListener('click',event=>{
  if(event.target.closest('button'))return;
  state.selectedAssetId=asset.id;
  $$('.media-item').forEach(item=>item.classList.toggle('selected',item===row));
  row.setAttribute('aria-selected','true');
 });
 row.addEventListener('dblclick',event=>{if(event.target.closest('button'))return;addAssetToTimeline(asset);});
 if(asset.type==='video'&&asset.el){
  const makeThumb=()=>{try{if(asset.el.readyState<2)return;const thumbCanvas=document.createElement('canvas');thumbCanvas.width=320;thumbCanvas.height=180;thumbCanvas.getContext('2d').drawImage(asset.el,0,0,320,180);thumb.classList.add('has-preview');thumb.style.backgroundImage='url("'+thumbCanvas.toDataURL('image/jpeg',.72)+'")';}catch(error){console.debug('[VibeEdit Beta Version] video thumbnail unavailable',error);}};
  if(asset.el.readyState>=2)makeThumb();else asset.el.addEventListener('loadeddata',makeThumb,{once:true});
 }
 $('#mediaCount').textContent=String(state.assets.length).padStart(2,'0');
 refreshBackgroundOptions();
 if(autoAdd)addAssetToTimeline(asset);
}
async function importFiles(files){
 const chosen=Array.from(files||[]);if(!chosen.length)return;
 const total=chosen.reduce((sum,f)=>sum+f.size,0);
 try{
  const estimate=await navigator.storage?.estimate?.();
  if(estimate&&estimate.quota&&estimate.usage+total>estimate.quota*.9){toast('Device storage is nearly full. Free space before importing large videos.');}
 }catch(_){}
 for(const file of chosen){
  const type=file.type.startsWith('video/')?'video':file.type.startsWith('audio/')?'audio':file.type.startsWith('image/')?'image':null;
  if(!type){toast('Skipped unsupported file: '+file.name);continue;}
  const asset={id:uid(),name:file.name,type,size:file.size,duration:0,blob:file,url:URL.createObjectURL(file),el:null};
  makeElement(asset);
  if(asset.metadata)await asset.metadata;
  try{if(state.db)await dbPut('assets',{id:asset.id,name:asset.name,type:asset.type,size:asset.size,duration:asset.duration,blob:file,updatedAt:Date.now()});}
  catch(e){toast('Imported for this session, but could not save locally: '+e.message);}
  appendAsset(asset,true);
  if(asset.type==='video'&&asset.duration>1800)toast('This source is longer than 30 minutes. It is allowed, but preview/export load depends on device power.');
  else if(asset.type==='video'&&asset.duration>=1500)toast('Long video detected. VibeEdit Beta Version supports long timelines; use a desktop for heavier exports.');
 }
 sortMediaItems();
 const mediaInput=$('#mediaInput'),startMediaInput=$('#startMediaInput'),startScreen=$('#startScreen');
 if(mediaInput)mediaInput.value='';if(startMediaInput)startMediaInput.value='';
 if(startScreen)startScreen.hidden=true;
 if($('#editorApp'))$('#editorApp').hidden=false;
 updateTimeline();drawFrame(state.playhead);renderInspector();scheduleSave();
 showStatus('MEDIA IMPORTED · LOCAL PROJECT');
 const newImages=chosen.filter(file=>file.type.startsWith('image/')).length;
 if(newImages>1||state.clips.filter(item=>item.track==='overlay'&&isVisual(assetById(item.assetId))).length>1)toast('Images placed on the timeline. Use the purple + between each pair to choose from 20 free transitions.');
}
function addAssetToTimeline(asset){
 if(!asset)return;
 const track=asset.type==='audio'?'audio':asset.type==='image'?'overlay':'video';
 const end=Math.max(0,...state.clips.filter(c=>c.track===track).map(c=>c.start+c.duration));
 const clip=clipDefault(asset,track,end);
 if(asset.type==='image'){clip.fit='contain';clip.scale=1;}
 state.clips.push(clip);state.selectedId=clip.id;
 updateTimeline();renderInspector();scheduleSave();drawFrame(state.playhead);
}
function applyCropRatio(key){
 if(!ASPECTS[key])return;pausePlayback();state.ratio=key;$('#aspectRatio').value=key;setCanvasSize(Number($('#previewQuality').value)||540);
 const c=selectedClip(),asset=c?assetById(c.assetId):null;
 if(c&&isVisual(asset)){c.fit='cover';c.scale=1;c.offsetX=0;c.offsetY=0;c.positionX=50;c.positionY=50;}
 $$('[data-crop-ratio]').forEach(b=>b.classList.toggle('active',b.dataset.cropRatio===key));
 drawFrame(state.playhead);updateTimeline();renderInspector();scheduleSave();
 toast('Crop frame set to '+ASPECTS[key][0]+':'+ASPECTS[key][1]+'. Use zoom and position to refine it.');
}
function applyFilterPreset(index){
 let c=selectedClip();
 if(!c||c.track==='text'||!isVisual(assetById(c.assetId))){
  c=[...activeClips(state.playhead)].reverse().find(item=>isVisual(assetById(item.assetId)))||[...state.clips].reverse().find(item=>isVisual(assetById(item.assetId)));
  if(c){state.selectedId=c.id;state.playhead=clamp(state.playhead,c.start,c.start+c.duration-.01);}
 }
 if(!c){toast('Add a video or image clip before applying a filter.');return;}
 c.visualEffect='ft'+clamp(index,1,69);c.filterIntensity=100;updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();toast('Applied FT'+String(index).padStart(2,'0')+' filter.');
}
function addStickerClip(sticker='★'){addTextClip(sticker,{fontSize:132,textColor:'#ffd45c',textEffect:'glow',animation:'bounce',animationDuration:.7,outline:true,strokeColor:'#2a164b',strokeWidth:3});toast('Sticker added. Edit size, colour and position in Properties.');}
async function replaceSelectedMedia(files){
 const c=selectedClip(),file=files&&files[0];if(!c||!file){toast('Select a timeline clip before replacing its media.');return;}
 const type=file.type.startsWith('video/')?'video':file.type.startsWith('audio/')?'audio':file.type.startsWith('image/')?'image':null;
 if(!type){toast('Choose a video, image or audio file.');return;}
 const asset={id:uid(),name:file.name,type,size:file.size,duration:0,blob:file,url:URL.createObjectURL(file),el:null};
 makeElement(asset);if(asset.metadata)await asset.metadata;
 if(state.db){try{await dbPut('assets',{id:asset.id,name:asset.name,type:asset.type,size:asset.size,duration:asset.duration,blob:file,updatedAt:Date.now()});}catch(error){console.warn('Replacement asset could not be saved',error);}}
 appendAsset(asset,false);c.assetId=asset.id;
 if(type==='audio'){c.track='audio';c.inPoint=0;c.volume=1;}
 else if(c.track==='audio')c.track=type==='video'?'video':'overlay';
 if(type==='image'){c.fit='contain';c.scale=1;c.inPoint=0;}
 else if(type==='video'){c.fit='cover';c.inPoint=0;c.duration=Math.min(c.duration||asset.duration,asset.duration||c.duration);}
 updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();toast('Media replaced without moving the timeline clip.');
}

function particlePreviewShape(shape,x,y,r,color,rotation){
 const safeColor=txt(color);
 const rotate=' transform="rotate('+rotation+' '+x+' '+y+')"';
 const starPoints=Array.from({length:10},(_,i)=>{const angle=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.48:r*1.15;return (x+Math.cos(angle)*rr).toFixed(1)+','+(y+Math.sin(angle)*rr).toFixed(1);}).join(' ');
 if(['confetti','pixel','coin'].includes(shape))return '<rect x="'+(x-r*.8)+'" y="'+(y-r*.55)+'" width="'+(r*1.6)+'" height="'+(r*1.1)+'" rx="'+(shape==='coin'?r*.5:1)+'" fill="'+safeColor+'"'+rotate+'/>';
 if(shape==='star'||shape==='burst')return '<polygon points="'+starPoints+'" fill="'+safeColor+'"'+rotate+'/>';
 if(shape==='bolt')return '<path d="M '+(x+r*.15)+' '+(y-r*1.25)+' L '+(x-r*.72)+' '+(y+r*.08)+' L '+x+' '+(y+r*.08)+' L '+(x-r*.18)+' '+(y+r*1.25)+' L '+(x+r*.8)+' '+(y-r*.12)+' L '+(x+r*.12)+' '+(y-r*.12)+' Z" fill="'+safeColor+'"'+rotate+'/>';
 if(shape==='heart')return '<text x="'+x+'" y="'+(y+r*.55)+'" text-anchor="middle" font-size="'+(r*2.35)+'" fill="'+safeColor+'"'+rotate+'>♥</text>';
 if(shape==='note')return '<text x="'+x+'" y="'+(y+r*.55)+'" text-anchor="middle" font-size="'+(r*2.2)+'" fill="'+safeColor+'"'+rotate+'>♫</text>';
 if(shape==='snowflake'||shape==='cross'){
  let lines='';for(let i=0;i<6;i++){const ang=i*Math.PI/3,dx=Math.cos(ang)*r*1.2,dy=Math.sin(ang)*r*1.2;lines+='<path d="M '+(x-dx)+' '+(y-dy)+' L '+(x+dx)+' '+(y+dy)+'" stroke="'+safeColor+'" stroke-width="1.8" stroke-linecap="round"/>';}
  return '<g'+rotate+'>'+lines+'</g>';
 }
 if(shape==='leaf'||shape==='petal')return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(r*1.35)+'" ry="'+(r*.58)+'" fill="'+safeColor+'"'+rotate+'/>';
 if(shape==='ring'||shape==='portal')return '<g'+rotate+'><circle cx="'+x+'" cy="'+y+'" r="'+(r*1.15)+'" fill="none" stroke="'+safeColor+'" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.38)+'" fill="'+safeColor+'"/></g>';
 if(shape==='meteor')return '<g'+rotate+'><path d="M '+(x-r*3)+' '+(y-r*1.15)+' L '+x+' '+y+'" stroke="'+safeColor+'" stroke-width="2" stroke-linecap="round" opacity=".75"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.55)+'" fill="'+safeColor+'"/></g>';
 if(shape==='triangle')return '<polygon points="'+x+','+(y-r*1.2)+' '+(x+r*1.1)+','+(y+r)+' '+(x-r*1.1)+','+(y+r)+'" fill="none" stroke="'+safeColor+'" stroke-width="2"'+rotate+'/>';
 if(shape==='flash')return '<polygon points="'+starPoints+'" fill="'+safeColor+'" opacity=".9"'+rotate+'/>';
 if(shape==='rain')return '<path d="M '+x+' '+(y-r*1.3)+' L '+(x-r*.45)+' '+(y+r*1.3)+'" stroke="'+safeColor+'" stroke-width="2" stroke-linecap="round"/>';
 if(shape==='ribbon')return '<path d="M '+(x-r*1.7)+' '+y+' Q '+x+' '+(y-r*1.4)+' '+(x+r*1.7)+' '+(y+r*.55)+'" fill="none" stroke="'+safeColor+'" stroke-width="2.6" stroke-linecap="round"/>';
 if(shape==='bubble')return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.05)+'" fill="'+safeColor+'" fill-opacity=".12" stroke="'+safeColor+'" stroke-width="1.8"/><circle cx="'+(x-r*.3)+'" cy="'+(y-r*.35)+'" r="'+(r*.2)+'" fill="#fff" opacity=".8"/>';
 if(shape==='smoke')return '<g fill="'+safeColor+'" opacity=".28"><circle cx="'+(x-r*.45)+'" cy="'+(y+r*.15)+'" r="'+(r*.9)+'"/><circle cx="'+(x+r*.35)+'" cy="'+(y-r*.25)+'" r="'+(r*1.2)+'"/><circle cx="'+(x+r*.8)+'" cy="'+(y+r*.3)+'" r="'+(r*.72)+'"/></g>';
 return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*.85)+'" fill="'+safeColor+'"/>';
}
function particlePreviewSvg(item,index){
 const bgId='pbg-'+String(item.key).replace(/[^a-z0-9]/gi,'');
 const color=item.color||'#a88cff';
 const positions=[[14,17],[39,12],[67,18],[96,13],[111,35],[82,49],[53,43],[24,48],[7,34],[103,57],[60,7],[43,57]];
 const marks=positions.map((point,i)=>{
  const x=point[0],y=point[1],radius=3.4+((i*7+index)%4)*.9;
  const shape=particlePreviewShape(item.shape,x,y,radius,color,(i*31+index*17)%360);
  return '<g class="particle-preview-sprite" style="animation-delay:-'+((i%5)*.24)+'s">'+shape+'</g>';
 }).join('');
 return '<svg viewBox="0 0 120 66" role="img" aria-label="'+txt(item.name)+' particle effect preview"><defs><linearGradient id="'+bgId+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#121a2b"/><stop offset="1" stop-color="#282142"/></linearGradient></defs><rect x=".5" y=".5" width="119" height="65" rx="6" fill="url(#'+bgId+')" stroke="#71829a" stroke-opacity=".3"/><circle cx="60" cy="33" r="25" fill="'+txt(color)+'" opacity=".07"/>'+marks+'</svg>';
}
function renderParticleLibrary(category=state.particleCategory||'All'){
 const host=$('#particleLibrary');if(!host)return;
 const categories=['All',...new Set(PARTICLE_PRESETS.map(item=>item.category||'Creator'))];
 state.particleCategory=categories.includes(category)?category:'All';
 const items=state.particleCategory==='All'?PARTICLE_PRESETS:PARTICLE_PRESETS.filter(item=>item.category===state.particleCategory);
 const tabs=categories.map(name=>'<button type="button" class="particle-category-button '+(name===state.particleCategory?'active':'')+'" data-particle-category="'+txt(name)+'">'+txt(name)+'</button>').join('');
 const cards=items.map((item,index)=>'<button type="button" class="particle-preset-card" data-particle-preset="'+txt(item.key)+'" title="Add '+txt(item.name)+' as an editable particle layer" aria-label="Add '+txt(item.name)+' particle effect"><span class="particle-preview">'+particlePreviewSvg(item,index)+'</span><span class="particle-preset-copy"><b>'+txt(item.name)+'</b><small>'+txt(item.category||'Creator')+' · FREE</small></span></button>').join('');
 host.innerHTML='<div class="particle-library-head"><div><span class="eyebrow">CREATOR FX LIBRARY</span><strong>Particle effects</strong><small>Preview each effect, choose one, then adjust it in Properties.</small></div><span class="particle-total">'+items.length+' / '+PARTICLE_PRESETS.length+'</span></div><nav class="particle-category-tabs" aria-label="Particle categories">'+tabs+'</nav><div class="particle-preset-grid">'+cards+'</div>';
}
function renderStickerLibrary(category=state.stickerCategory||'YouTube'){
 state.stickerCategory=STICKER_CATALOG[category]?category:'YouTube';
 const host=$('#toolShelf'),items=STICKER_CATALOG[state.stickerCategory]||[];
 const total=Object.values(STICKER_CATALOG).reduce((sum,list)=>sum+list.length,0);
 const categories=Object.keys(STICKER_CATALOG).map(name=>'<button type="button" class="sticker-category-button '+(name===state.stickerCategory?'active':'')+'" data-sticker-category="'+name+'">'+name+'</button>').join('');
 const cards=items.map(item=>'<button type="button" class="sticker-library-card" data-sticker="'+txt(item)+'" title="Add '+txt(item)+' to the timeline"><span>'+txt(item)+'</span><small>FREE</small></button>').join('');
 host.innerHTML='<div class="tool-shelf-head"><span class="eyebrow">VIBEEDIT BETA VERSION CREATOR STICKERS · ALL FREE</span><strong>Creator sticker library</strong><small>'+total+' free stickers for YouTube, creators, gaming, social posts, emojis and shapes.</small></div>'+
 '<div class="sticker-library-toolbar"><span class="sticker-total">'+total+' FREE STICKERS</span><button type="button" class="button button-primary" data-import-stickers>＋ Import my stickers</button></div>'+
 '<input id="stickerInput" type="file" accept="image/png,image/webp,image/jpeg,image/svg+xml" multiple hidden>'+
 '<nav class="sticker-category-tabs">'+categories+'</nav><div class="sticker-library-grid">'+cards+'</div>'+
 '<div class="tool-shelf-tip">Creator word stickers become animated, editable text clips. Imported transparent PNG, WebP, JPEG and SVG stickers become image overlays.</div>';
}
function addStickerClip(sticker='★'){
 const value=String(sticker||'★'),word=/[A-Za-z0-9]/.test(value);
 addTextClip(value,{
  fontSize:word?(value.length>13?42:value.length>8?54:74):132,
  fontFamily:word?'Impact':'Arial',textColor:word?'#ffffff':'#ffe07a',
  subtitle:'',textEffect:'glow',animation:'bounce',animationDuration:.72,
  animationEasing:'ease-out',outline:true,strokeColor:'#24113f',
  strokeWidth:word?3:2,shadowColor:'#1a082e',shadowBlur:16,shadowOffset:4,
  textBackground:word?'#632dba':'#080d14',backgroundOpacity:word?78:0,
  bold:true,letterSpacing:word?1:0
 });
 toast('Sticker added to the Text track. Adjust size, colour, position and animation in Properties.');
}
async function importStickerFiles(files){
 const chosen=Array.from(files||[]).filter(file=>/^image\/(png|webp|jpeg|svg\+xml)$/.test(file.type));
 if(!chosen.length){toast('Choose transparent PNG, WebP, JPEG or SVG sticker images.');return;}
 let added=0;
 for(const file of chosen){
  const asset={id:uid(),name:file.name,type:'image',size:file.size,duration:5,blob:file,url:URL.createObjectURL(file),el:null};
  makeElement(asset);if(asset.metadata)await asset.metadata;
  if(!asset.el?.complete){URL.revokeObjectURL(asset.url);toast('Could not load '+file.name);continue;}
  try{if(state.db)await dbPut('assets',{id:asset.id,name:asset.name,type:'image',size:asset.size,duration:5,blob:file,updatedAt:Date.now()});}
  catch(error){console.warn('Sticker storage unavailable',error);}
  appendAsset(asset,false);
  const clip=clipDefault(asset,'overlay',state.playhead);clip.duration=5;clip.fit='contain';clip.scale=1;clip.opacity=1;
  state.clips.push(clip);state.selectedId=clip.id;added++;
 }
 updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
 toast(added+' imported sticker'+(added===1?'':'s')+' added to the overlay track.');
}
function addParticleEffect(key='sparkles'){
 const preset=PARTICLE_PRESETS.find(item=>item.key===key)||PARTICLE_PRESETS[0];
 const clip={
  id:uid(),assetId:null,track:'particle',start:state.playhead,duration:5,
  particlePreset:preset.key,particleCount:58,particleSpeed:1,particleSize:1,
  particleSpread:1,particleOpacity:.88,particleColor:preset.color,
  particleDirection:'down',particleBlend:'screen',particleSeed:Math.floor(Math.random()*1000000),
  particleWind:0,particleGlow:55
 };
 state.clips.push(clip);state.selectedId=clip.id;updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
 toast(preset.name+' added as an editable Particle FX layer.');
}
function drawParticleClip(clip,t){
 const preset=PARTICLE_PRESETS.find(item=>item.key===clip.particlePreset)||PARTICLE_PRESETS[0];
 const W=canvas.width,H=canvas.height,local=Math.max(0,t-clip.start);
 const count=clamp(clip.particleCount??58,4,220),speed=clamp(clip.particleSpeed??1,.05,4);
 const size=clamp(clip.particleSize??1,.2,4),spread=clamp(clip.particleSpread??1,.1,2);
 const opacity=clamp(clip.particleOpacity??.88,0,1),seed=Number(clip.particleSeed)||17;
 const color=clip.particleColor||preset.color;
 ctx.save();ctx.globalCompositeOperation=clip.particleBlend||'screen';
 ctx.shadowColor=color;ctx.shadowBlur=clamp(clip.particleGlow??55,0,100)*.16;
 for(let i=0;i<count;i++){
  const a=Math.abs(Math.sin((i+1)*127.1+seed)*43758.5453)%1;
  const b=Math.abs(Math.sin((i+1)*269.5+seed*2)*24634.6345)%1;
  const c=Math.abs(Math.sin((i+1)*53.7+seed*3)*17431.77)%1;
  const phase=(local*speed*(.13+a*.11)+b)%1;
  const wind=(Number(clip.particleWind)||0)*W*.01;
  let x=(a*W+Math.sin(local*(.45+c)*speed+b*6.28)*W*.055*spread+wind*phase)%W;
  if(x<0)x+=W;
  let y;
  if(clip.particleDirection==='up')y=H*(1-phase);
  else if(clip.particleDirection==='left'){y=b*H;x=W*(1-phase);}
  else if(clip.particleDirection==='right'){y=b*H;x=W*phase;}
  else y=H*phase;
  const pulse=.35+.65*Math.sin(Math.PI*phase),r=(1.1+a*3.4)*size*(W/960);
  ctx.globalAlpha=opacity*pulse*(preset.shape==='smoke'?.28:1);
  ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=Math.max(1,r*.65);
  if(['confetti','pixel','coin'].includes(preset.shape)){
   ctx.save();ctx.translate(x,y);ctx.rotate((a+b+local*.8)*Math.PI);
   ctx.fillRect(-r,-r*.6,r*2,r*1.2);ctx.restore();
  }else if(['star','burst','bolt'].includes(preset.shape)){
   ctx.save();ctx.translate(x,y);ctx.rotate(local*(.4+c)+a*6);
   const arms=preset.shape==='bolt'?4:5,outer=r*(preset.shape==='burst'?2.4:1.7),inner=r*.48;
   ctx.beginPath();
   for(let k=0;k<arms*2;k++){const radius=k%2?inner:outer,angle=k*Math.PI/arms,px=Math.cos(angle)*radius,py=Math.sin(angle)*radius;if(k===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
   ctx.closePath();ctx.fill();ctx.restore();
  }else if(preset.shape==='heart'||preset.shape==='note'){
   ctx.font=Math.max(9,r*4)+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(preset.shape==='heart'?'♥':'♪',x,y);
  }else if(preset.shape==='snowflake'||preset.shape==='cross'){
   ctx.save();ctx.translate(x,y);ctx.rotate(a*Math.PI);
   for(let arm=0;arm<6;arm++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,-r*2.8);ctx.lineTo(0,r*2.8);ctx.stroke();if(preset.shape==='snowflake'){ctx.moveTo(0,-r*1.6);ctx.lineTo(-r*.8,-r*2.2);ctx.moveTo(0,-r*1.6);ctx.lineTo(r*.8,-r*2.2);}}
   ctx.restore();
  }else if(preset.shape==='leaf'||preset.shape==='petal'){
   ctx.save();ctx.translate(x,y);ctx.rotate((a+b+local*.5)*Math.PI*2);ctx.beginPath();ctx.ellipse(0,0,r*1.3,r*.55,0,0,Math.PI*2);ctx.fill();ctx.restore();
  }else if(preset.shape==='ring'||preset.shape==='portal'){
   ctx.beginPath();ctx.arc(x,y,r*(1.4+phase*.8),0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(x,y,r*.45,0,Math.PI*2);ctx.fill();
  }else if(preset.shape==='meteor'){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r*5,y-r*2);ctx.stroke();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }else if(preset.shape==='triangle'){
   ctx.save();ctx.translate(x,y);ctx.rotate(local*.6+a*5);ctx.beginPath();ctx.moveTo(0,-r*2);ctx.lineTo(r*1.8,r*1.5);ctx.lineTo(-r*1.8,r*1.5);ctx.closePath();ctx.stroke();ctx.restore();
  }else if(preset.shape==='flash'){
   ctx.save();ctx.translate(x,y);ctx.rotate(a*6+local);ctx.beginPath();for(let k=0;k<16;k++){const rr=k%2?r*.45:r*2.1,ang=k*Math.PI/8;if(k===0)ctx.moveTo(Math.cos(ang)*rr,Math.sin(ang)*rr);else ctx.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr);}ctx.closePath();ctx.fill();ctx.restore();
  }else if(preset.shape==='rain'){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r*.5,y+r*5);ctx.stroke();
  }else if(preset.shape==='ribbon'){
   ctx.beginPath();ctx.moveTo(x-r*5,y);ctx.quadraticCurveTo(x,y-r*3,x+r*5,y+r*2);ctx.stroke();
  }else{
   ctx.beginPath();ctx.arc(x,y,r*(preset.shape==='smoke'?2.4:1),0,Math.PI*2);
   if(preset.shape==='bubble')ctx.stroke();else ctx.fill();
  }
 }
 ctx.restore();
}
function easeProgress(value,easing='ease-out'){
 const progress=clamp(value,0,1);
 if(easing==='linear')return progress;
 if(easing==='ease-in')return progress*progress;
 if(easing==='ease-in-out')return progress<.5?2*progress*progress:1-Math.pow(-2*progress+2,2)/2;
 if(easing==='ease-back'){const c=1.70158;return 1+(c+1)*Math.pow(progress-1,3)+c*Math.pow(progress-1,2);}
 return 1-Math.pow(1-progress,3);
}
function openTransitionPicker(incomingId){
 const incoming=state.clips.find(item=>item.id===incomingId);if(!incoming)return;
 state.transitionTargetId=incomingId;state.selectedId=incomingId;
 const baseStart=incoming.transitionBaseStart??incoming.start;
 const previous=state.clips.filter(item=>item.id!==incoming.id&&item.track===incoming.track&&isVisual(assetById(item.assetId))&&(item.transitionBaseStart??item.start)<baseStart).sort((a,b)=>(a.start+a.duration)-(b.start+b.duration)).at(-1);
 state.transitionPair=previous?{fromId:previous.id,toId:incoming.id}:null;
 state.playhead=Math.max(0,incoming.start);
 setToolTab('transitions');renderInspector();updateTimeline();drawFrame(state.playhead);
 toast('Choose the animation to insert between these two clips.');
}

function addTextClip(text='YOUR TITLE',options={}){
 const clip={...clipDefault({id:'text',type:'image',duration:5},'text',state.playhead),assetId:null,text,duration:5,fontSize:72,textColor:'#ffffff',textPosition:'center',...options,start:state.playhead};
 state.clips.push(clip);state.selectedId=clip.id;updateTimeline();renderInspector();scheduleSave();drawFrame(state.playhead);
}
function addTextPreset(key){
 const presets={
  title:{text:'YOUR TITLE',subtitle:'A STORY WORTH SHARING',fontSize:82,textY:48,textPosition:'center',textEffect:'shadow',fadeIn:.45,fadeOut:.4},
  subtitle:{text:'A SHORT, CLEAR MESSAGE',subtitle:'',fontSize:38,textY:82,textPosition:'bottom',textEffect:'panel',fadeIn:.2,fadeOut:.25},
  lower:{text:'YOUR NAME',subtitle:'CREATOR · DESIGNER · STORYTELLER',fontSize:42,textX:8,textY:82,textAlign:'left',textPosition:'bottom',textEffect:'panel',fadeIn:.35,fadeOut:.35},
  quote:{text:'“MAKE SOMETHING MEANINGFUL.”',subtitle:'YOUR QUOTE HERE',fontSize:48,textY:48,textEffect:'glow',italic:true,fadeIn:.6,fadeOut:.6},
  chapter:{text:'CHAPTER 01',subtitle:'THE BEGINNING',fontSize:62,textY:50,textEffect:'outline',fadeIn:.5,fadeOut:.5},
  caption:{text:'TYPE YOUR CAPTION',subtitle:'',fontSize:32,textY:88,textPosition:'bottom',textEffect:'panel',fadeIn:.12,fadeOut:.12}
 };
 const preset=presets[key];if(!preset)return;
 addTextClip(preset.text,preset);
 toast((key==='lower'?'Lower third':key.charAt(0).toUpperCase()+key.slice(1))+' text layer added.');
}
function addColorCard(){
 const asset={id:uid(),name:'Color background',type:'image',size:0,duration:5,color:state.backgroundColor,isColor:true,url:null,el:null};
 appendAsset(asset,false);addAssetToTimeline(asset);
}
function applyLookPreset(key){
 const looks={
  original:{visualEffect:'none',brightness:100,contrast:100,saturation:100},
  cinematic:{visualEffect:'cinematic',brightness:96,contrast:118,saturation:88},
  monochrome:{visualEffect:'monochrome',brightness:100,contrast:112,saturation:0},
  warm:{visualEffect:'warm',brightness:103,contrast:104,saturation:118},
  cool:{visualEffect:'cool',brightness:101,contrast:108,saturation:92},
  vintage:{visualEffect:'vintage',brightness:96,contrast:94,saturation:82},
  dream:{visualEffect:'dream',brightness:108,contrast:92,saturation:112},
  vivid:{visualEffect:'vivid',brightness:102,contrast:112,saturation:132},
  noir:{visualEffect:'noir',brightness:94,contrast:132,saturation:0}
 };
 const settings=looks[key];if(!settings)return;
 let clip=selectedClip();
 if(!clip||clip.track==='text'||!isVisual(assetById(clip.assetId))){
  clip=[...state.clips].reverse().find(item=>item.track!=='text'&&isVisual(assetById(item.assetId)));
  if(clip){state.selectedId=clip.id;state.playhead=Math.max(clip.start,Math.min(state.playhead,clip.start+clip.duration-.01));}
 }
 if(!clip){toast('Select a video or image clip before applying a look.');return;}
 Object.assign(clip,settings);updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();toast('Applied '+key.toUpperCase()+' look.');
}
function applyTransitionPreset(key){
 const durations={
  crossfade:.65,dissolve:.7,'wipe-left':.7,'wipe-right':.7,'wipe-up':.7,'wipe-down':.7,
  'zoom-in':.7,'zoom-out':.7,'slide-left':.65,'slide-right':.65,'slide-up':.65,'slide-down':.65,
  spin:.8,flip:.7,blur:.7,flash:.45,glitch:.55,circle:.7,iris:.7,diagonal:.7
 };
 const labels={
  crossfade:'Crossfade',dissolve:'Dissolve','wipe-left':'Wipe left','wipe-right':'Wipe right',
  'wipe-up':'Wipe up','wipe-down':'Wipe down','zoom-in':'Zoom in','zoom-out':'Zoom out',
  'slide-left':'Slide left','slide-right':'Slide right','slide-up':'Slide up','slide-down':'Slide down',
  spin:'Spin',flip:'Flip',blur:'Blur',flash:'Flash',glitch:'Glitch',circle:'Circle reveal',
  iris:'Iris reveal',diagonal:'Diagonal wipe',none:'Remove transition'
 };
 if(!(key in labels)){toast('That transition is not available.');return;}
 const clip=state.transitionTargetId?state.clips.find(item=>item.id===state.transitionTargetId):selectedClip();
 if(!clip){toast('Click the + between two image or video clips first.');return;}
 if(!['video','overlay'].includes(clip.track)||!isVisual(assetById(clip.assetId))){toast('Transitions apply between image and video clips.');return;}
 const originalStart=clip.transitionBaseStart??clip.start;
 const originalDuration=clip.transitionBaseDuration??clip.duration;
 const pairedPrevious=state.transitionPair?.toId===clip.id?state.clips.find(item=>item.id===state.transitionPair.fromId):null;
 const previous=pairedPrevious&&pairedPrevious.track===clip.track
  ?pairedPrevious
  :state.clips.filter(item=>item.id!==clip.id&&item.track===clip.track&&isVisual(assetById(item.assetId))&&(item.transitionBaseStart??item.start)<originalStart)
   .sort((a,b)=>(a.start+a.duration)-(b.start+b.duration)).at(-1);
 if(key==='none'){
  if(clip.transitionBaseStart!==undefined)clip.start=clip.transitionBaseStart;
  if(clip.transitionBaseDuration!==undefined)clip.duration=clip.transitionBaseDuration;
  delete clip.transitionBaseStart;delete clip.transitionBaseDuration;
  clip.transitionIn='none';clip.transitionDuration=0;
 }else{
  if(!previous){toast('Add another image or video before this clip on the same timeline track.');return;}
  if(clip.transitionBaseStart===undefined)clip.transitionBaseStart=clip.start;
  if(clip.transitionBaseDuration===undefined)clip.transitionBaseDuration=clip.duration;
  const requested=clamp(durations[key],.12,Math.min(1.5,originalDuration*.45,previous.duration*.45));
  const newStart=Math.max(previous.start+.08,originalStart-requested);
  const actualOverlap=Math.max(.08,originalStart-newStart);
  clip.start=newStart;
  clip.duration=originalDuration+actualOverlap;
  clip.transitionIn=key;clip.transitionDuration=actualOverlap;
  clip.transitionEasing='ease-out';
 }
 state.transitionTargetId=null;state.transitionPair=null;state.selectedId=clip.id;
 state.playhead=clip.start;
 updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
 toast(labels[key]+(key==='none'?' removed.':' inserted between clips.'));
}
function snapTimelineTime(value,excludeId){
 if(!state.snap)return value;
 const threshold=Math.max(.04,8/Math.max(2,state.zoom)),points=[0,...state.clips.filter(c=>c.id!==excludeId).flatMap(c=>[c.start,c.start+c.duration])];
 let best=value,bestDistance=threshold;
 for(const point of points){const distance=Math.abs(point-value);if(distance<bestDistance){best=point;bestDistance=distance;}}
 return best;
}
function renderToolShelf(tab=state.toolTab){
 const host=$('#toolShelf');if(!host)return;
 const content={
  media:'<div class="tool-shelf-head"><span class="eyebrow">MEDIA WORKSPACE</span><strong>Project media</strong><small>Import footage, images and graphics, then drag them onto the timeline.</small></div><div class="tool-shelf-grid"><button type="button" class="tool-card" data-tool-action="import"><span>＋</span><strong>Import media</strong><small>Video · image · audio</small></button><button type="button" class="tool-card" data-tool-action="image"><span>▧</span><strong>Image overlay</strong><small>Add a logo or graphic</small></button><button type="button" class="tool-card" data-tool-action="colour"><span>◩</span><strong>Colour card</strong><small>Create a background clip</small></button></div>',
  audio:'<div class="tool-shelf-head"><span class="eyebrow">AUDIO WORKSPACE</span><strong>Audio tools</strong><small>Import sound, select an audio clip, then trim its source range or adjust fades in Properties.</small></div><div class="tool-shelf-grid"><button type="button" class="tool-card" data-tool-action="audio"><span>♫</span><strong>Import audio</strong><small>MP3 · WAV · M4A · OGG</small></button><button type="button" class="tool-card" data-tool-action="voice"><span>◉</span><strong>Voice / SFX</strong><small>Import voiceover or effect</small></button></div><div class="audio-left-actions"><button type="button" data-audio-dock="trim"><span>✂</span><b>Trim audio</b><small>Set source in and clip length</small></button><button type="button" data-audio-dock="crop"><span>◫</span><b>Crop audio</b><small>Keep only the selected range</small></button><button type="button" data-audio-dock="fade"><span>◒</span><b>Audio fades</b><small>Adjust fade in and fade out</small></button></div><div class="tool-shelf-tip">Select an audio clip to show its trim and fade controls in Properties.</div>',
  text:'<div class="tool-shelf-head"><span class="eyebrow">TITLES & GRAPHICS</span><strong>Text presets</strong><small>Choose a layout to add an editable text clip. Select it to adjust all typography and animation settings.</small></div><div class="tool-shelf-grid"><button type="button" class="tool-card" data-text-preset="title"><span>T</span><strong>Main title</strong><small>Large centred headline</small></button><button type="button" class="tool-card" data-text-preset="subtitle"><span>≡</span><strong>Subtitle</strong><small>Supporting message</small></button><button type="button" class="tool-card" data-text-preset="lower"><span>▰</span><strong>Lower third</strong><small>Name and role layout</small></button><button type="button" class="tool-card" data-text-preset="quote"><span>“</span><strong>Quote card</strong><small>Expressive statement</small></button><button type="button" class="tool-card" data-text-preset="chapter"><span>01</span><strong>Chapter title</strong><small>Section divider</small></button><button type="button" class="tool-card" data-text-preset="caption"><span>CC</span><strong>Caption line</strong><small>Short on-screen text</small></button></div>',
  effects:'<div class="tool-shelf-head"><span class="eyebrow">FILTERS & LOOKS</span><strong>Visual effects</strong><small>Choose a filter FT01–FT69 or apply a colour look. Adjust intensity in Properties.</small></div><div class="tool-look-grid"><button type="button" data-look-preset="original"><i class="look-swatch look-original"></i><b>Original</b></button><button type="button" data-look-preset="cinematic"><i class="look-swatch look-cinematic"></i><b>Cinematic</b></button><button type="button" data-look-preset="monochrome"><i class="look-swatch look-mono"></i><b>B&amp;W</b></button><button type="button" data-look-preset="warm"><i class="look-swatch look-warm"></i><b>Warm</b></button><button type="button" data-look-preset="cool"><i class="look-swatch look-cool"></i><b>Cool</b></button><button type="button" data-look-preset="vintage"><i class="look-swatch look-vintage"></i><b>Vintage</b></button><button type="button" data-look-preset="dream"><i class="look-swatch look-dream"></i><b>Soft dream</b></button><button type="button" data-look-preset="vivid"><i class="look-swatch look-vivid"></i><b>Vivid</b></button><button type="button" data-look-preset="noir"><i class="look-swatch look-noir"></i><b>Noir</b></button></div>',
  particles:'<div class="particle-library" id="particleLibrary"></div>',
  adjust:'<div class="tool-shelf-head"><span class="eyebrow">IMAGE & VIDEO CONTROLS</span><strong>Adjust selected clip</strong><small>Choose a video or image on the timeline, then tune each value. Changes update the preview immediately.</small></div><div class="left-adjust-grid"><label>Exposure <output>0</output><input type="range" min="-3" max="3" step=".05" value="0" data-bottom-adjust="exposure"></label><label>Contrast <output>100</output><input type="range" min="0" max="200" step="1" value="100" data-bottom-adjust="contrast"></label><label>Saturation <output>100</output><input type="range" min="0" max="200" step="1" value="100" data-bottom-adjust="saturation"></label><label>Warmth <output>0</output><input type="range" min="-100" max="100" step="1" value="0" data-bottom-adjust="warmth"></label><label>Fade <output>0</output><input type="range" min="0" max="100" step="1" value="0" data-bottom-adjust="fade"></label><label>Vignette <output>0</output><input type="range" min="0" max="100" step="1" value="0" data-bottom-adjust="vignette"></label><label>Shadows <output>0</output><input type="range" min="-100" max="100" step="1" value="0" data-bottom-adjust="shadows"></label><label>Highlights <output>0</output><input type="range" min="-100" max="100" step="1" value="0" data-bottom-adjust="highlights"></label></div><button type="button" class="tool-shelf-reset" data-reset-adjust>Reset adjustments</button>',
  transitions:'<div class="tool-shelf-head"><span class="eyebrow">CLIP TRANSITIONS · FREE</span><strong>20 animations between your images</strong><small>Use the + marker between two image or video clips on the timeline to choose or change the transition.</small></div><div class="tool-transition-grid">'+[['crossfade','Crossfade','◐'],['dissolve','Dissolve','▧'],['wipe-left','Wipe left','◧'],['wipe-right','Wipe right','◨'],['wipe-up','Wipe up','⬆'],['wipe-down','Wipe down','⬇'],['zoom-in','Zoom in','⌕'],['zoom-out','Zoom out','⊙'],['slide-left','Slide left','←'],['slide-right','Slide right','→'],['slide-up','Slide up','↑'],['slide-down','Slide down','↓'],['spin','Spin','⟳'],['flip','Flip','▱'],['blur','Blur','◌'],['flash','Flash','✦'],['glitch','Glitch','⌁'],['circle','Circle reveal','◎'],['iris','Iris reveal','◉'],['diagonal','Diagonal wipe','⟋']].map(item=>'<button type="button" data-transition-preset="'+item[0]+'"><span>'+item[2]+'</span><b>'+item[1]+'</b><small>FREE</small></button>').join('')+'</div><div class="transition-target-status">'+(state.transitionTargetId?'Incoming clip selected · choose a transition above.':'Use the + marker between clips to choose its transition.')+'</div>',
  stickers:'<div class="tool-shelf-head"><span class="eyebrow">CREATOR GRAPHICS</span><strong>Sticker library</strong><small>YouTube, creator, gaming, social and emoji stickers. Import your own artwork too.</small></div>'
 };
 if(tab==='stickers'){renderStickerLibrary();return;}
 host.innerHTML=content[tab]||content.media;
 if(tab==='effects'){
  const cards=Array.from({length:69},(_,i)=>{const n=i+1,h=(n*37)%360;return '<button type="button" class="filter-preset-card" data-filter-preset="'+n+'" title="Apply filter FT'+String(n).padStart(2,'0')+'"><i class="filter-thumb-live filter-thumb-live-'+n+'" style="--filter-hue:'+h+'deg"></i><b>FT'+String(n).padStart(2,'0')+'</b></button>';}).join('');
  host.insertAdjacentHTML('beforeend','<div class="filter-browser"><div class="section-title"><strong>Filter library</strong><span>69 PRESETS</span></div><div class="filter-preset-grid">'+cards+'</div></div>');
 }
 if(tab==='particles')renderParticleLibrary();
 if(tab==='adjust'){syncBottomAdjustControls();const clip=selectedClip();if(!clip||!isVisual(assetById(clip.assetId)))$('#toolShelf').insertAdjacentHTML('beforeend','<div class="tool-shelf-tip" id="adjustClipHint">Select a video or image clip on the timeline to enable these controls.</div>');}
 if(tab==='text')host.insertAdjacentHTML('beforeend','<div class="tool-shelf-tip">Advanced typography controls are available in Properties after selecting a title.</div>');
}
function setRailActive(key){
 $$('[data-rail-tool]').forEach(button=>{const active=button.dataset.railTool===key;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
}
function setToolTab(tab){
 if(!['media','audio','text','effects','transitions','particles','adjust','stickers'].includes(tab))tab='media';
 state.toolTab=tab;const panel=$('#mediaPanel');if(panel)panel.dataset.tool=tab;setRailActive(({media:'media',audio:'audio',text:'text',effects:'filter',transitions:'transitions',particles:'particles',adjust:'adjust',stickers:'stickers'})[tab]||'media');
 $$('.tool-tab').forEach(button=>{const active=button.dataset.toolTab===tab;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
 const libraryMode=tab==='media'||tab==='audio';
 $('#uploadCard').hidden=!libraryMode;$('#libraryHeading').hidden=!libraryMode;$('#mediaList').hidden=!libraryMode;$('#mediaPanelNote').hidden=!libraryMode;$('#mediaLibraryTools').hidden=!libraryMode;
 $('#mediaInput').accept=tab==='audio'?'audio/*':'video/*,image/*,audio/*';
 const upload=$('#uploadCard');
 if(tab==='audio'){
  upload.querySelector('strong').textContent='Import audio';upload.querySelector('small').textContent='Browse music, voiceovers and sound effects';upload.querySelector('.upload-formats').textContent='MP3 · WAV · M4A · OGG';
  $('#libraryHeading strong').textContent='Audio files';$('#libraryHeading span').textContent='DRAG TO A1';
 }else{
  upload.querySelector('strong').textContent='Import media';upload.querySelector('small').textContent='Drop files here or browse your device';upload.querySelector('.upload-formats').textContent='VIDEO · IMAGE · AUDIO';
  $('#libraryHeading strong').textContent='Project files';$('#libraryHeading span').textContent='DRAG TO TIMELINE';
 }
 filterMediaItems();
 renderToolShelf(tab);
 const titles={media:['PROJECT','Media'],audio:['AUDIO','Audio tools'],text:['TITLES','Text & typography'],effects:['FILTERS','Filters & looks'],transitions:['TRANSITIONS','Transitions'],particles:['PARTICLE FX','Particle library'],adjust:['ADJUST','Adjustments'],stickers:['CREATOR FX','Stickers']};const title=titles[tab]||titles.media;if($('#mediaPanelEyebrow'))$('#mediaPanelEyebrow').textContent=title[0];if($('#mediaPanelTitle'))$('#mediaPanelTitle').textContent=title[1];
 const workspace={media:'edit',effects:'color',audio:'audio',text:'titles',transitions:'transitions',particles:'color',adjust:'color',stickers:'titles'}[tab]||'edit';
 $$('[data-workspace-tab]').forEach(button=>{
  const active=button.dataset.workspaceTab===workspace;
  button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
 });
}
function filterMediaItems(){
 const query=($('#mediaSearch')?.value||'').trim().toLowerCase();
 const audioOnly=state.toolTab==='audio';
 $$('.media-item').forEach(row=>{
  const matches=!query||row.textContent.toLowerCase().includes(query);
  row.hidden=(audioOnly&&row.dataset.mediaType!=='audio')||!matches;
 });
}
function sortMediaItems(){
 const host=$('#mediaList'),mode=$('#mediaSort')?.value||'recent';if(!host)return;
 const rows=$$('.media-item',host);
 const order=new Map(state.assets.map((asset,index)=>[asset.id,index]));
 rows.sort((a,b)=>{
  if(mode==='name')return (a.querySelector('.media-meta strong')?.textContent||'').localeCompare(b.querySelector('.media-meta strong')?.textContent||'');
  if(mode==='type')return (a.dataset.mediaType||'').localeCompare(b.dataset.mediaType||'')||(a.querySelector('.media-meta strong')?.textContent||'').localeCompare(b.querySelector('.media-meta strong')?.textContent||'');
  return (order.get(b.dataset.assetId)||0)-(order.get(a.dataset.assetId)||0);
 });
 rows.forEach(row=>host.appendChild(row));filterMediaItems();
}
function setWorkspaceTab(key){
 const tools={edit:'media',color:'effects',audio:'audio',titles:'text',transitions:'transitions'};
 if(!Object.prototype.hasOwnProperty.call(tools,key))return;
 if(key==='color'){let visual=selectedClip();if(!visual||!isVisual(assetById(visual.assetId)))visual=[...activeClips(state.playhead)].reverse().find(item=>isVisual(assetById(item.assetId)))||[...state.clips].reverse().find(item=>isVisual(assetById(item.assetId)));if(visual)state.selectedId=visual.id;state.inspectorTab='adjust';}
 $$('[data-workspace-tab]').forEach(button=>{
  const active=button.dataset.workspaceTab===key;
  button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
 });
 setToolTab(tools[key]);if(key==='color')renderInspector();
}

function updateHistoryButtons(){
 const undo=$('#undoButton'),redo=$('#redoButton');if(undo)undo.disabled=state.historyIndex<=0;if(redo)redo.disabled=state.historyIndex<0||state.historyIndex>=state.history.length-1;
}
function historySnapshot(){
 return JSON.stringify({projectName:state.projectName,ratio:state.ratio,backgroundColor:state.backgroundColor,backgroundMode:state.backgroundMode,backgroundAssetId:state.backgroundAssetId,backgroundFit:state.backgroundFit,backgroundScale:state.backgroundScale,backgroundBlur:state.backgroundBlur,fps:state.fps,clips:state.clips,markers:state.markers,selectedId:state.selectedId,playhead:state.playhead});
}
function resetHistory(){
 clearTimeout(state.historyTimer);state.history=[];state.historyIndex=-1;state.historyApplying=false;state.history.push(historySnapshot());state.historyIndex=0;updateHistoryButtons();
}
function queueHistorySnapshot(){
 if(state.historyApplying)return;clearTimeout(state.historyTimer);
 state.historyTimer=setTimeout(()=>{
  const snapshot=historySnapshot();if(state.history[state.historyIndex]===snapshot)return;
  state.history=state.history.slice(0,state.historyIndex+1);state.history.push(snapshot);if(state.history.length>80)state.history.shift();
  state.historyIndex=state.history.length-1;updateHistoryButtons();
 },420);
}
function applyHistory(index){
 if(index<0||index>=state.history.length||index===state.historyIndex)return;
 pausePlayback();clearTimeout(state.historyTimer);const snapshot=JSON.parse(state.history[index]);state.historyApplying=true;
 state.projectName=snapshot.projectName||'Untitled project';state.ratio=snapshot.ratio||'landscape';state.backgroundColor=snapshot.backgroundColor||'#080c16';state.backgroundMode=snapshot.backgroundMode||'color';state.backgroundAssetId=snapshot.backgroundAssetId||'';state.fps=snapshot.fps||30;
 state.clips=Array.isArray(snapshot.clips)?snapshot.clips:[];state.markers=Array.isArray(snapshot.markers)?snapshot.markers:[];state.selectedMarkerId=null;state.selectedId=snapshot.selectedId||null;state.playhead=Number(snapshot.playhead)||0;
 $('#projectName').value=state.projectName;$('#aspectRatio').value=state.ratio;$('#frameRate').value=String(state.fps);
 updateBackgroundUI();setCanvasSize(Number($('#previewQuality').value)||540);updateTimeline();renderInspector();drawFrame(state.playhead);
 state.historyIndex=index;state.historyApplying=false;updateHistoryButtons();saveProject(true);showStatus('PROJECT HISTORY RESTORED');
}
function seekTimelineAt(event){
 const scroll=$('#timelineScroll');if(!scroll)return;const rect=scroll.getBoundingClientRect();
 state.playhead=clamp((event.clientX-rect.left+scroll.scrollLeft-76)/Math.max(2,state.zoom),0,totalDuration());
 syncMedia(state.playhead,false);drawFrame(state.playhead);updateTimeline();
}
function addTimelineMarker(){
 const time=Math.round(clamp(state.playhead,0,totalDuration())*100)/100;
 const existing=state.markers.find(marker=>Math.abs(marker.time-time)<.05);
 if(existing){seekTimelineMarker(existing.id);toast('A marker already exists at this position.');return;}
 const marker={id:uid(),time,name:'Marker '+String(state.markers.length+1).padStart(2,'0')};
 state.markers.push(marker);state.selectedMarkerId=marker.id;
 updateTimeline();scheduleSave();toast(marker.name+' added at '+fmt(time)+'.');
}
function seekTimelineMarker(id){
 const marker=state.markers.find(item=>item.id===id);if(!marker)return;
 pausePlayback();state.selectedMarkerId=id;state.playhead=clamp(Number(marker.time)||0,0,totalDuration());
 syncMedia(state.playhead,false);drawFrame(state.playhead);renderInspector();
 const playhead=$('#timelinePlayhead');if(playhead)playhead.style.left=(76+state.playhead*state.zoom)+'px';
 $('.timeline-marker').forEach(button=>button.classList.toggle('selected',button.dataset.markerId===id));
}
function removeTimelineMarker(id){
 const marker=state.markers.find(item=>item.id===id);if(!marker)return;
 state.markers=state.markers.filter(item=>item.id!==id);state.selectedMarkerId=null;
 updateTimeline();scheduleSave();toast(marker.name+' removed.');
}
function addTimelineTrimHandles(node){
 node.insertAdjacentHTML('afterbegin','<span class="clip-trim-handle clip-trim-left" data-trim-edge="left" title="Trim clip start"></span>');
 node.insertAdjacentHTML('beforeend','<span class="clip-trim-handle clip-trim-right" data-trim-edge="right" title="Trim clip end"></span>');
}
function updateTimeline(){
 const duration=Math.max(30,totalDuration()+5),px=state.zoom,width=Math.max(400,duration*px+80);
 $('#timelineScroll').style.setProperty('--timeline-width',width+'px');
 $$('.ruler-row,.track-row').forEach(row=>row.style.gridTemplateColumns='76px '+width+'px');
 $$('.track-lane').forEach(lane=>{lane.style.width=width+'px';lane.style.setProperty('--tick',(10*px)+'px');lane.innerHTML='';});
 const ruler=$('#ruler');ruler.style.width=width+'px';ruler.innerHTML='';
 const tick=Math.max(10,Math.ceil(duration/12/10)*10);
 for(let time=0;time<=duration;time+=tick){const span=document.createElement('span');span.textContent=fmt(time).slice(0,5);ruler.appendChild(span);}
 for(const marker of state.markers){
  const button=document.createElement('button');button.type='button';button.className='timeline-marker'+(marker.id===state.selectedMarkerId?' selected':'');
  button.dataset.markerId=marker.id;button.style.left=(clamp(Number(marker.time)||0,0,duration)*px)+'px';
  button.innerHTML='<span aria-hidden="true">◆</span>';
  button.title=(marker.name||'Marker')+' · '+fmt(marker.time)+' · click to jump · double-click to rename · right-click to remove';
  button.setAttribute('aria-label',(marker.name||'Marker')+' at '+fmt(marker.time));
  button.addEventListener('click',event=>{event.stopPropagation();seekTimelineMarker(marker.id);});
  button.addEventListener('dblclick',event=>{
   event.preventDefault();event.stopPropagation();
   const next=window.prompt('Rename timeline marker',marker.name||'Marker');
   if(next!==null){marker.name=next.trim()||marker.name||'Marker';updateTimeline();scheduleSave();}
  });
  button.addEventListener('contextmenu',event=>{event.preventDefault();event.stopPropagation();removeTimelineMarker(marker.id);});
  ruler.appendChild(button);
 }
 for(const clip of state.clips){
  const lane=$('[data-track-lane="'+clip.track+'"]');if(!lane)continue;
  const node=document.createElement('button');node.type='button';node.className='timeline-clip track-'+clip.track+(clip.id===state.selectedId?' selected':'');node.dataset.clipId=clip.id;
  node.style.left=(clip.start*px)+'px';node.style.width=Math.max(18,clip.duration*px-2)+'px';
  const asset=assetById(clip.assetId);
  const name=clip.track==='text'?clip.text:clip.track==='particle'?'✦ '+(PARTICLE_PRESETS.find(item=>item.key===clip.particlePreset)?.name||'Particle FX'):(asset?asset.name:'Clip');
  node.innerHTML='<strong>'+txt(name)+'</strong><small>'+fmt(clip.duration)+'</small>';
  node.title='Click to select · Drag centre to move · Drag edges to trim · '+name;
  if(asset?.thumbnail)node.style.backgroundImage='linear-gradient(90deg,#10152166,#10152135),url("'+asset.thumbnail+'")';
  else if(asset?.type==='image'&&asset.url)node.style.backgroundImage='linear-gradient(90deg,#10152166,#10152135),url("'+asset.url+'")';
  if(clip.track==='audio')node.classList.add('timeline-audio-clip');
  if(clip.transitionIn&&clip.transitionIn!=='none')node.dataset.hasTransition='true';
  addTimelineTrimHandles(node);
  const clipFrames=clipKeyframes(clip);
  if(clipFrames.length){
   const dots=document.createElement('span');dots.className='clip-keyframe-dots';dots.setAttribute('aria-hidden','true');
   for(const frame of clipFrames){
    const dot=document.createElement('i');dot.style.left=(clamp(frame.time/Math.max(.01,clip.duration),0,1)*100)+'%';dots.appendChild(dot);
   }
   node.appendChild(dots);
   node.title+=' · '+clipFrames.length+' keyframe'+(clipFrames.length===1?'':'s');
  }
  node.addEventListener('click',()=>selectClip(clip.id));
  node.addEventListener('pointerdown',event=>startDrag(event,clip,node));
  lane.appendChild(node);
 }
 for(const track of ['video','overlay']){
  const lane=$('[data-track-lane="'+track+'"]');if(!lane)continue;
  const sequence=state.clips.filter(clip=>clip.track===track&&isVisual(assetById(clip.assetId))).sort((a,b)=>(a.transitionBaseStart??a.start)-(b.transitionBaseStart??b.start));
  for(let i=0;i<sequence.length-1;i++){
   const previous=sequence[i],incoming=sequence[i+1];
   const boundary=incoming.transitionBaseStart??incoming.start;
   const plus=document.createElement('button');plus.type='button';plus.className='timeline-transition-add'+(incoming.transitionIn&&incoming.transitionIn!=='none'?' has-transition':'');plus.textContent='+';
   plus.dataset.incomingClipId=incoming.id;
   plus.title=(incoming.transitionIn&&incoming.transitionIn!=='none'?'Edit':'Add')+' one of 20 transitions between '+(assetById(previous.assetId)?.name||'clip')+' and '+(assetById(incoming.assetId)?.name||'clip');
   plus.setAttribute('aria-label',(incoming.transitionIn&&incoming.transitionIn!=='none'?'Edit':'Add')+' transition between clips');plus.style.left=(boundary*px-14)+'px';
   plus.addEventListener('click',event=>{event.stopPropagation();state.transitionPair={fromId:previous.id,toId:incoming.id};openTransitionPicker(incoming.id);});
   lane.appendChild(plus);
  }
 }
 for(const clip of state.clips.filter(item=>['video','overlay'].includes(item.track)&&item.transitionIn&&item.transitionIn!=='none')){
  const lane=$('[data-track-lane="'+clip.track+'"]');if(!lane)continue;
  const boundary=clip.transitionBaseStart??clip.start;
  const marker=document.createElement('button');marker.type='button';marker.className='timeline-transition-marker';marker.textContent='◇';
  marker.title=clip.transitionIn+' · click to adjust';marker.style.left=(boundary*px-10)+'px';
  marker.addEventListener('click',event=>{event.stopPropagation();openTransitionPicker(clip.id);});
  lane.appendChild(marker);
 }
 const playhead=$('#timelinePlayhead');playhead.style.left=(76+state.playhead*px)+'px';
 $('#timelinePlayhead').style.height=$('#timelineScroll').scrollHeight+'px';
 $('#timelineDuration').textContent=fmt(totalDuration())+' TOTAL';
 $('#timelineStatus').textContent=state.clips.length+' CLIPS · 5 TRACKS · '+(totalDuration()>=1800?'30+ MINUTE TIMELINE':'SELECT OR DRAG CLIPS');
 $('#timeReadout').textContent=fmt(state.playhead)+' / '+fmt(totalDuration());
 $('#splitButton').disabled=!selectedClip()||state.playhead<=selectedClip()?.start||state.playhead>=selectedClip()?.start+selectedClip()?.duration;
 $('#duplicateButton').disabled=!selectedClip();$('#deleteButton').disabled=!selectedClip();
 $('#playButton').disabled=state.clips.length===0;$('#stopButton').disabled=state.clips.length===0;$('#exportButton').disabled=state.clips.length===0||state.exporting;
}
function selectClip(id){
 const clip=state.clips.find(item=>item.id===id);if(!clip)return;
 state.selectedMarkerId=null;state.selectedId=id;
 if(state.playhead<clip.start||state.playhead>=clip.start+clip.duration)state.playhead=Math.min(clip.start+Math.min(.03,clip.duration*.1),Math.max(clip.start,clip.start+clip.duration-.01));
 syncMedia(state.playhead,false);updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
}
function startDrag(event,clip,node){
 if(event.button!==undefined&&event.button!==0)return;
 const handle=event.target.closest('[data-trim-edge]'),mode=handle?handle.dataset.trimEdge:'move';
 if(handle)event.stopPropagation();event.preventDefault();
 state.selectedId=clip.id;$$('.timeline-clip').forEach(item=>item.classList.toggle('selected',item.dataset.clipId===clip.id));
 renderInspector();drawFrame(state.playhead);
 const asset=assetById(clip.assetId),speed=clamp(clip.speed||1,.25,3);
 const origin={id:clip.id,mode,startX:event.clientX,initialStart:clip.start,initialDuration:clip.duration,initialInPoint:clip.inPoint||0,initialEnd:clip.start+clip.duration,speed,moved:false};
 state.drag=origin;
 const move=e=>{
  if(!state.drag||state.drag.id!==clip.id)return;
  const delta=(e.clientX-origin.startX)/Math.max(2,state.zoom);if(Math.abs(delta)>.015)origin.moved=true;
  if(mode==='move')clip.start=Math.max(0,snapTimelineTime(Math.max(0,origin.initialStart+delta),clip.id));
  else if(mode==='left'){
   let minDelta=-origin.initialInPoint/origin.speed,maxDelta=origin.initialDuration-.12;
   if(asset&&asset.duration>0)maxDelta=Math.min(maxDelta,Math.max(0,(asset.duration-origin.initialInPoint)/origin.speed));
   const nextStart=snapTimelineTime(Math.max(0,origin.initialStart+delta),clip.id);
   const actual=clamp(nextStart-origin.initialStart,minDelta,maxDelta);
   clip.start=Math.max(0,origin.initialStart+actual);clip.duration=Math.max(.12,origin.initialDuration-actual);clip.inPoint=Math.max(0,origin.initialInPoint+actual*origin.speed);
  }else{
   const end=snapTimelineTime(Math.max(origin.initialStart+.12,origin.initialEnd+delta),clip.id);
   let duration=Math.max(.12,end-origin.initialStart);
   if(asset&&asset.duration>0)duration=Math.min(duration,Math.max(.12,(asset.duration-origin.initialInPoint)/origin.speed));
   clip.duration=duration;
  }
  updateTimeline();drawFrame(state.playhead);
 };
 const up=()=>{
  window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
  if(state.drag?.id===clip.id){state.drag=null;if(origin.moved){updateTimeline();renderInspector();scheduleSave();}}
 };
 window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
}
function splitSelected(){
 const c=selectedClip();if(!c)return;
 const offset=state.playhead-c.start;if(offset<.05||offset>c.duration-.05){toast('Move the playhead inside the selected clip to split it.');return;}
 const second={...c,id:uid(),start:state.playhead,duration:c.duration-offset,inPoint:c.inPoint+offset*c.speed};
 c.duration=offset;state.clips.push(second);state.selectedId=second.id;updateTimeline();renderInspector();scheduleSave();toast('Clip split at the playhead.');
}
function deleteSelected(){const c=selectedClip();if(!c)return;state.clips=state.clips.filter(x=>x.id!==c.id);state.selectedId=null;updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();}
function duplicateSelected(){const c=selectedClip();if(!c)return;const copy={...c,id:uid(),start:c.start+c.duration};state.clips.push(copy);state.selectedId=copy.id;updateTimeline();renderInspector();scheduleSave();}
function setCanvasSize(target){
 const ratio=ASPECTS[state.ratio]||ASPECTS.landscape,shortEdge=target||540,scale=shortEdge/Math.min(ratio[0],ratio[1]);
 canvas.width=Math.round(ratio[0]*scale);canvas.height=Math.round(ratio[1]*scale);
 const stage=$('#previewStage');
 stage.classList.remove('ratio-landscape','ratio-portrait','ratio-square','ratio-classic','ratio-ratio45','ratio-ratio34','ratio-ratio23','ratio-ratio32');
 stage.classList.add('ratio-'+state.ratio);stage.style.aspectRatio=ratio[0]+' / '+ratio[1];
 stage.style.setProperty('--canvas-ratio',ratio[0]+' / '+ratio[1]);
 const wrap=$('#previewStageWrap'),availableW=Math.max(0,(wrap?.clientWidth||0)-24),availableH=Math.max(0,(wrap?.clientHeight||0)-24);
 if(availableW>0&&availableH>0){const fit=Math.min(availableW/ratio[0],availableH/ratio[1]);stage.style.width=Math.floor(ratio[0]*fit)+'px';stage.style.height=Math.floor(ratio[1]*fit)+'px';}
 else{stage.style.width='';stage.style.height='';}
 $$('[data-crop-ratio]').forEach(button=>button.classList.toggle('active',button.dataset.cropRatio===state.ratio));
}
function dimensions(el){
 return el?(el.videoWidth&&el.videoHeight?{w:el.videoWidth,h:el.videoHeight}:el.naturalWidth&&el.naturalHeight?{w:el.naturalWidth,h:el.naturalHeight}:null):null;
}
function drawSource(el,fit,scale,offsetX,offsetY,positionX=50,positionY=50,transform={}){
 const d=dimensions(el);if(!d)return;
 const W=canvas.width,H=canvas.height;
 let base=fit==='contain'?Math.min(W/d.w,H/d.h):Math.max(W/d.w,H/d.h);
 base*=clamp(scale,.2,5);
 const dw=d.w*base,dh=d.h*base,px=Number.isFinite(Number(positionX))?Number(positionX):50,py=Number.isFinite(Number(positionY))?Number(positionY):50;
 const dx=(W-dw)/2+(Number(offsetX)||0)*W+(px-50)/100*W,dy=(H-dh)/2+(Number(offsetY)||0)*H+(py-50)/100*H;
 ctx.save();ctx.translate(dx+dw/2,dy+dh/2);ctx.rotate((Number(transform.rotation)||0)*Math.PI/180);
 ctx.scale(transform.flipX?-1:1,transform.flipY?-1:1);ctx.drawImage(el,-dw/2,-dh/2,dw,dh);ctx.restore();
}
function applyKeying(el,clip){
 const d=dimensions(el);if(!d)return;
 const w=canvas.width,h=canvas.height;
 if(tempCanvas.width!==w||tempCanvas.height!==h){tempCanvas.width=w;tempCanvas.height=h;}
 tempCtx.clearRect(0,0,w,h);const fit=clip.fit||'cover';
 let base=fit==='contain'?Math.min(w/d.w,h/d.h):Math.max(w/d.w,h/d.h);base*=clamp(clip.scale||1,.2,5);
 const px=Number.isFinite(Number(clip.positionX))?Number(clip.positionX):50;
 const py=Number.isFinite(Number(clip.positionY))?Number(clip.positionY):50;
 const dw=d.w*base,dh=d.h*base,dx=(w-dw)/2+(clip.offsetX||0)*w+(px-50)/100*w,dy=(h-dh)/2+(clip.offsetY||0)*h+(py-50)/100*h;
 tempCtx.drawImage(el,dx,dy,dw,dh);
 try{
  const frame=tempCtx.getImageData(0,0,w,h),p=frame.data;
  const hex=(clip.keyColor||'#00ff00').replace('#','');
  const kr=parseInt(hex.slice(0,2),16),kg=parseInt(hex.slice(2,4),16),kb=parseInt(hex.slice(4,6),16),tol=Number(clip.keyTolerance)||80;
  for(let i=0;i<p.length;i+=4){const dist=Math.hypot(p[i]-kr,p[i+1]-kg,p[i+2]-kb);if(dist<tol)p[i+3]=0;else if(dist<tol+30)p[i+3]=Math.round(p[i+3]*(dist-tol)/30);}
  tempCtx.putImageData(frame,0,0);ctx.drawImage(tempCanvas,0,0);
 }catch(_){ctx.drawImage(tempCanvas,0,0);}
}
const KEYFRAME_PROPERTIES={
 visual:['positionX','positionY','scale','rotation','opacity'],
 text:['textX','textY','scale','rotation','opacity']
};
function keyframeType(clip){
 if(clip?.track==='text')return 'text';
 return isVisual(assetById(clip?.assetId))?'visual':null;
}
function clipKeyframes(clip){
 return Array.isArray(clip?.keyframes)?clip.keyframes.slice().filter(frame=>Number.isFinite(Number(frame.time))).sort((a,b)=>a.time-b.time):[];
}
function cubicBezierCoordinate(t,a,b){
 const mt=1-t;return 3*mt*mt*t*a+3*mt*t*t*b+t*t*t;
}
function cubicBezierEase(progress,bezier={}){
 const x1=clamp(bezier.x1??.25,0,1),y1=clamp(bezier.y1??.1,0,1);
 const x2=clamp(bezier.x2??.25,0,1),y2=clamp(bezier.y2??1,0,1);
 let lo=0,hi=1,t=progress;
 for(let i=0;i<18;i++){
  t=(lo+hi)/2;const x=cubicBezierCoordinate(t,x1,x2);
  if(x<progress)lo=t;else hi=t;
 }
 return cubicBezierCoordinate(t,y1,y2);
}
function keyframeEase(progress,frame){
 const p=clamp(progress,0,1),mode=frame?.easing||'linear';
 if(mode==='ease-in')return p*p*p;
 if(mode==='ease-out')return 1-Math.pow(1-p,3);
 if(mode==='ease-in-out')return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
 if(mode==='custom')return cubicBezierEase(p,frame?.bezier||{});
 return p;
}
function selectedGraphSegment(clip){
 const frames=clipKeyframes(clip);if(frames.length<2)return null;
 let index=frames.findIndex(frame=>frame.id===state.graphSegmentId);
 if(index<0)index=Math.min(frames.length-2,Math.max(0,frames.findLastIndex(frame=>frame.time<=state.playhead-clip.start)));
 index=clamp(index,0,frames.length-2);
 return{frames,index,frame:frames[index],next:frames[index+1]};
}
function graphCoordinate(bezier){
 const b=bezier||{x1:.25,y1:.1,x2:.25,y2:1};
 const point=(x,y)=>({x:20+200*clamp(x,0,1),y:140-120*clamp(y,0,1)});
 return{p1:point(b.x1,b.y1),p2:point(b.x2,b.y2)};
}
function keyframeGraphMarkup(clip){
 const segment=selectedGraphSegment(clip);
 if(!segment)return '<section id="keyframeGraphPanel" class="inspector-section keyframe-graph" data-keyframe-graph hidden><div class="section-title"><strong>Graph Editor</strong><span>CURVE CONTROLS</span></div><p class="keyframe-help">Create at least two keyframes, then open this panel to shape the animation curve between them.</p></section>';
 const {frame,next,index}=segment,b=frame.bezier||{x1:.25,y1:.1,x2:.25,y2:1},points=graphCoordinate(b),current=frame.easing||'linear';
 const opt=(value,label)=>'<option value="'+value+'" '+(current===value?'selected':'')+'>'+label+'</option>';
 return '<section id="keyframeGraphPanel" class="inspector-section keyframe-graph" data-keyframe-graph data-segment-index="'+index+'" '+(state.graphEditorClipId===clip.id?'':'hidden')+'>'+
  '<div class="section-title"><strong>Graph Editor</strong><span>ANIMATION SPEED CURVE</span></div>'+
  '<label class="field-label">Animation segment<select data-graph-segment>'+segment.frames.slice(0,-1).map((item,i)=>'<option value="'+item.id+'" '+(i===index?'selected':'')+'> '+fmt(item.time)+' → '+fmt(segment.frames[i+1].time)+'</option>').join('')+'</select></label>'+
  '<label class="field-label">Interpolation<select data-graph-easing>'+opt('linear','Linear')+opt('ease-in','Ease In')+opt('ease-out','Ease Out')+opt('ease-in-out','Ease In / Out')+opt('custom','Custom Bezier')+'</select></label>'+
  '<p class="keyframe-help">Drag the blue and green handles to control how the clip speeds up or slows down between these keyframes.</p>'+
  '<svg class="bezier-graph" data-bezier-graph viewBox="0 0 240 160" role="img" aria-label="Animation easing curve with two draggable Bezier handles">'+
   '<path class="bezier-grid" d="M20 20V140H220M20 80H220M120 20V140"/>'+
   '<path class="bezier-diagonal" d="M20 140L220 20"/>'+
   '<path class="bezier-handle-line" data-handle-line="p1" d="M20 140L'+points.p1.x+' '+points.p1.y+'"/>'+
   '<path class="bezier-handle-line" data-handle-line="p2" d="M'+points.p2.x+' '+points.p2.y+'L220 20"/>'+
   '<path class="bezier-curve" data-bezier-curve d="M20 140C'+points.p1.x+' '+points.p1.y+' '+points.p2.x+' '+points.p2.y+' 220 20"/>'+
   '<circle class="bezier-handle bezier-handle-one" data-bezier-handle="p1" cx="'+points.p1.x+'" cy="'+points.p1.y+'" r="6" tabindex="0" role="slider" aria-label="First Bezier handle"/>'+
   '<circle class="bezier-handle bezier-handle-two" data-bezier-handle="p2" cx="'+points.p2.x+'" cy="'+points.p2.y+'" r="6" tabindex="0" role="slider" aria-label="Second Bezier handle"/>'+
   '<circle class="bezier-endpoint" cx="20" cy="140" r="3"/><circle class="bezier-endpoint" cx="220" cy="20" r="3"/>'+
  '</svg>'+
  '<div class="bezier-values" '+(current==='custom'?'':'hidden')+'>'+
   '<div class="field-grid">'+
    '<label class="field-label">P1 X<input data-bezier-prop="x1" type="range" min="0" max="1" step=".01" value="'+b.x1+'"><output>'+Number(b.x1).toFixed(2)+'</output></label>'+
    '<label class="field-label">P1 Y<input data-bezier-prop="y1" type="range" min="0" max="1" step=".01" value="'+b.y1+'"><output>'+Number(b.y1).toFixed(2)+'</output></label>'+
   '</div><div class="field-grid">'+
    '<label class="field-label">P2 X<input data-bezier-prop="x2" type="range" min="0" max="1" step=".01" value="'+b.x2+'"><output>'+Number(b.x2).toFixed(2)+'</output></label>'+
    '<label class="field-label">P2 Y<input data-bezier-prop="y2" type="range" min="0" max="1" step=".01" value="'+b.y2+'"><output>'+Number(b.y2).toFixed(2)+'</output></label>'+
   '</div></div>'+
  '<div class="keyframe-actions"><button type="button" class="small-action" data-graph-preset="smooth">Smooth</button><button type="button" class="small-action" data-graph-preset="snappy">Snappy</button><button type="button" class="small-action" data-graph-preset="linear">Linear</button></div>'+
 '</section>';
}
function refreshBezierGraph(host,bezier){
 const graph=host.querySelector('[data-bezier-graph]');if(!graph)return;
 const points=graphCoordinate(bezier),p1=points.p1,p2=points.p2;
 const line1=graph.querySelector('[data-handle-line="p1"]'),line2=graph.querySelector('[data-handle-line="p2"]'),curve=graph.querySelector('[data-bezier-curve]'),h1=graph.querySelector('[data-bezier-handle="p1"]'),h2=graph.querySelector('[data-bezier-handle="p2"]');
 if(line1)line1.setAttribute('d','M20 140L'+p1.x+' '+p1.y);
 if(line2)line2.setAttribute('d','M'+p2.x+' '+p2.y+'L220 20');
 if(curve)curve.setAttribute('d','M20 140C'+p1.x+' '+p1.y+' '+p2.x+' '+p2.y+' 220 20');
 if(h1){h1.setAttribute('cx',p1.x);h1.setAttribute('cy',p1.y);}
 if(h2){h2.setAttribute('cx',p2.x);h2.setAttribute('cy',p2.y);}
 ['x1','y1','x2','y2'].forEach(key=>{
  const input=host.querySelector('[data-bezier-prop="'+key+'"]');
  if(input){input.value=String(bezier[key]);const output=input.parentElement?.querySelector('output');if(output)output.textContent=Number(bezier[key]).toFixed(2);}
 });
}
function keyframeValuesAt(clip,time){
 const type=keyframeType(clip),frames=clipKeyframes(clip);
 if(!type||!frames.length)return {};
 const props=KEYFRAME_PROPERTIES[type],local=clamp(Number(time)-clip.start,0,clip.duration),result={};
 for(const key of props){
  const samples=frames.filter(frame=>frame.values&&Number.isFinite(Number(frame.values[key])));
  if(!samples.length)continue;
  let before=null,after=null;
  for(const frame of samples){
   if(frame.time<=local)before=frame;
   if(frame.time>=local){after=frame;break;}
  }
  if(!before){continue;}
  if(!after||after.time<=before.time){result[key]=Number(before.values[key]);continue;}
  const rawAmount=clamp((local-before.time)/(after.time-before.time),0,1),amount=keyframeEase(rawAmount,before);
  result[key]=Number(before.values[key])+(Number(after.values[key])-Number(before.values[key]))*amount;
 }
 return result;
}
function drawClip(clip,t){
 const animated=keyframeValuesAt(clip,t);
 drawClipRaw(Object.keys(animated).length?{...clip,...animated}:clip,t);
}
function drawClipRaw(clip,t){
 if(clip.track==='particle'){drawParticleClip(clip,t);return;}
 if(clip.track==='text'){drawTextClip(clip,t);return;}
 const asset=assetById(clip.assetId);if(!asset)return;
 if(asset.isColor){
  const first=asset.color||'#101010',second=asset.color2||first;
  if(second!==first){const gradient=ctx.createLinearGradient(0,0,canvas.width,canvas.height);gradient.addColorStop(0,first);gradient.addColorStop(1,second);ctx.fillStyle=gradient;}
  else ctx.fillStyle=first;
  ctx.fillRect(0,0,canvas.width,canvas.height);return;
 }
 if(!isVisual(asset)||!asset.el)return;
 const local=t-clip.start;let opacity=clamp(clip.opacity??1,0,1);
 if(Number(clip.fadeIn)>0)opacity*=clamp(local/Number(clip.fadeIn),0,1);
 if(Number(clip.fadeOut)>0)opacity*=clamp((clip.duration-local)/Number(clip.fadeOut),0,1);
 const effects={none:'',cinematic:'contrast(1.12) saturate(.88)',monochrome:'grayscale(1)',warm:'sepia(.22) saturate(1.16)',cool:'hue-rotate(12deg) saturate(.88)',vintage:'sepia(.32) contrast(.92) saturate(.82)',dream:'blur(1.2px) saturate(1.12)',vivid:'saturate(1.3) contrast(1.08)',noir:'grayscale(1) contrast(1.3)'};
 let custom='';
 if(/^ft\d{1,2}$/i.test(clip.visualEffect||'')){
  const n=clamp(parseInt(String(clip.visualEffect).slice(2),10)||1,1,69),mix=clamp((clip.filterIntensity??100)/100,0,1);
  const hue=(n*37)%360,contrast=92+((n*13)%35),sat=70+((n*17)%80),sepia=n%7===0?18:n%7===1?8:0;
  custom='hue-rotate('+(hue*mix)+'deg) contrast('+(100+(contrast-100)*mix)+'%) saturate('+(100+(sat-100)*mix)+'%) sepia('+(sepia*mix)+'%)';
 }
 const exposure=Math.pow(2,clamp(clip.exposure??0,-3,3)),brightness=clamp(Number(clip.brightness??100)*exposure,0,300),contrast=clamp(Number(clip.contrast??100),0,200),saturation=clamp(Number(clip.saturation??100),0,200),warmth=Number(clip.warmth)||0;
 ctx.save();ctx.globalAlpha=opacity;
 const transition=clip.transitionIn||'none',transitionDuration=Math.max(.05,Number(clip.transitionDuration)||.65),transitionProgress=easeProgress(clamp(local/transitionDuration,0,1),clip.transitionEasing||'ease-out');
 if(transition==='crossfade')ctx.globalAlpha*=transitionProgress;
 else if(transition==='dissolve')ctx.globalAlpha*=Math.ceil(transitionProgress*18)/18;
 else if(transition==='zoom'||transition==='zoom-in'){const z=.68+.32*transitionProgress;ctx.translate(canvas.width/2,canvas.height/2);ctx.scale(z,z);ctx.translate(-canvas.width/2,-canvas.height/2);}
 else if(transition==='zoom-out'){const z=1.28-.28*transitionProgress;ctx.translate(canvas.width/2,canvas.height/2);ctx.scale(z,z);ctx.translate(-canvas.width/2,-canvas.height/2);}
 else if(transition==='slide-left')ctx.translate((1-transitionProgress)*canvas.width,0);
 else if(transition==='slide-right')ctx.translate(-(1-transitionProgress)*canvas.width,0);
 else if(transition==='slide-up')ctx.translate(0,(1-transitionProgress)*canvas.height);
 else if(transition==='slide-down')ctx.translate(0,-(1-transitionProgress)*canvas.height);
 else if(transition==='spin'){ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate((1-transitionProgress)*Math.PI*.65);ctx.scale(.78+.22*transitionProgress,.78+.22*transitionProgress);ctx.translate(-canvas.width/2,-canvas.height/2);}
 else if(transition==='flip'){ctx.translate(canvas.width/2,canvas.height/2);ctx.scale(.05+.95*transitionProgress,1);ctx.translate(-canvas.width/2,-canvas.height/2);}
 else if(transition==='bounce'){const bounce=Math.sin(transitionProgress*Math.PI)*(1-transitionProgress)*.18;const scale=.72+.28*transitionProgress+bounce;ctx.translate(canvas.width/2,canvas.height/2);ctx.scale(scale,scale);ctx.translate(-canvas.width/2,-canvas.height/2);}
 else if(transition==='blur')ctx.filter='blur('+(1-transitionProgress)*18+'px)';
 else if(transition==='glitch')ctx.translate(Math.sin(local*65)*((1-transitionProgress)*18),Math.cos(local*43)*((1-transitionProgress)*8));
 else if(['radial','circle'].includes(transition)){ctx.beginPath();ctx.arc(canvas.width/2,canvas.height/2,Math.max(canvas.width,canvas.height)*transitionProgress,0,Math.PI*2);ctx.clip();}
 else if(transition==='iris'){ctx.beginPath();if(ctx.ellipse)ctx.ellipse(canvas.width/2,canvas.height/2,canvas.width*.72*transitionProgress,canvas.height*.72*transitionProgress,0,0,Math.PI*2);else ctx.arc(canvas.width/2,canvas.height/2,Math.max(canvas.width,canvas.height)*transitionProgress,0,Math.PI*2);ctx.clip();}
 else if(['wipe','wipe-left'].includes(transition)){ctx.beginPath();ctx.rect(0,0,canvas.width*transitionProgress,canvas.height);ctx.clip();}
 else if(transition==='wipe-right'){ctx.beginPath();ctx.rect(canvas.width*(1-transitionProgress),0,canvas.width*transitionProgress,canvas.height);ctx.clip();}
 else if(transition==='wipe-up'){ctx.beginPath();ctx.rect(0,canvas.height*(1-transitionProgress),canvas.width,canvas.height*transitionProgress);ctx.clip();}
 else if(transition==='wipe-down'){ctx.beginPath();ctx.rect(0,0,canvas.width,canvas.height*transitionProgress);ctx.clip();}
 else if(transition==='diagonal'){const reach=(canvas.width+canvas.height)*transitionProgress;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.min(canvas.width,reach),0);ctx.lineTo(Math.max(0,reach-canvas.height),canvas.height);ctx.lineTo(0,canvas.height);ctx.closePath();ctx.clip();}
 else if(transition==='flash')ctx.globalAlpha*=transitionProgress;
 ctx.filter='brightness('+brightness+'%) contrast('+contrast+'%) saturate('+saturation+'%) '+(effects[clip.visualEffect]||custom)+' '+(warmth>=0?'sepia('+(warmth*.003)+')':'hue-rotate('+(warmth*.6)+'deg) saturate(1.04)');
 if(asset.type==='video'&&asset.el.readyState>=2){if(clip.keying)applyKeying(asset.el,clip);else drawSource(asset.el,clip.fit||'contain',clip.scale||1,clip.offsetX||0,clip.offsetY||0,clip.positionX??50,clip.positionY??50,clip);}
 else if(asset.type==='image'&&asset.el.complete){if(clip.keying)applyKeying(asset.el,clip);else drawSource(asset.el,clip.fit||'contain',clip.scale||1,clip.offsetX||0,clip.offsetY||0,clip.positionX??50,clip.positionY??50,clip);}
 ctx.filter='none';
 if(transition==='flash'){const flashAlpha=Math.max(0,1-Math.abs(transitionProgress-.12)/.12)*.72;if(flashAlpha>.01){ctx.globalAlpha=opacity*flashAlpha;ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.globalAlpha=opacity;}}
 const fade=clamp(clip.fade||0,0,100)/100;if(fade){ctx.globalAlpha=opacity*fade*.45;ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.globalAlpha=opacity;}
 const vignette=clamp(clip.vignette||0,0,100)/100;
 if(vignette){const g=ctx.createRadialGradient(canvas.width/2,canvas.height/2,Math.min(canvas.width,canvas.height)*.2,canvas.width/2,canvas.height/2,Math.max(canvas.width,canvas.height)*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(vignette*.86)+')');ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height);}
 const shadows=clamp(clip.shadows||0,-100,100),highlights=clamp(clip.highlights||0,-100,100);
 if(shadows||highlights){
  const g=ctx.createLinearGradient(0,0,0,canvas.height);
  const topColor=highlights>=0?'rgba(255,255,255,'+(highlights/500)+')':'rgba(0,0,0,'+(-highlights/500)+')';
  const bottomColor=shadows>=0?'rgba(0,0,0,'+(shadows/500)+')':'rgba(255,255,255,'+(-shadows/500)+')';
  g.addColorStop(0,topColor);g.addColorStop(1,bottomColor);ctx.fillStyle=g;ctx.fillRect(0,0,canvas.width,canvas.height);
 }
 ctx.restore();
}
function drawTextClip(c,t=state.playhead){
 const W=canvas.width,H=canvas.height,local=Math.max(0,t-c.start),duration=Math.max(.15,Number(c.animationDuration)||1),progress=easeProgress(clamp(local/duration,0,1),c.animationEasing||'ease-out');
 const animation=c.animation||'none';let animAlpha=1,animScale=1,animScaleX=1,animX=0,animY=0,animRotation=0;
 if(animation==='fade')animAlpha=progress;
 if(animation==='slide-up'){animAlpha=progress;animY=(1-progress)*H*.16;}
 if(animation==='slide-down'){animAlpha=progress;animY=-(1-progress)*H*.16;}
 if(animation==='slide-left'){animAlpha=progress;animX=-(1-progress)*W*.18;}
 if(animation==='slide-right'){animAlpha=progress;animX=(1-progress)*W*.18;}
 if(animation==='zoom'){animAlpha=progress;animScale=.65+.35*progress;}
 if(animation==='zoom-out'){animAlpha=progress;animScale=1.3-.3*progress;}
 if(animation==='pop'){animAlpha=progress;animScale=progress<.75?.15+1.12*progress:1+.12*Math.sin((progress-.75)/.25*Math.PI);}
 if(animation==='bounce')animScale=progress<.72?.55+.55*Math.sin(progress/.72*Math.PI/2):1+Math.sin((progress-.72)/.28*Math.PI)*.08;
 if(animation==='elastic'){animAlpha=progress;animScale=progress<1?1-Math.cos(progress*Math.PI*4)*Math.exp(-progress*5)*.28:1;}
 if(animation==='pulse')animScale=.94+.06*Math.sin(local*7);
 if(animation==='squash'){animScale=1+Math.sin(local*8)*.06;animScaleX=1-Math.abs(Math.sin(local*8))*.16;}
 if(animation==='rotate'){animAlpha=progress;animRotation=(1-progress)*-.22;}
 if(animation==='spin'){animAlpha=progress;animRotation=(1-progress)*Math.PI*2;}
 if(animation==='flip'){animAlpha=progress;animScaleX=.06+.94*progress;}
 if(animation==='swing')animRotation=Math.sin(local*4)*(1-progress)*.3;
 if(animation==='float')animY=Math.sin(local*2.4)*H*.018-(1-progress)*H*.04;
 if(animation==='drop'){animAlpha=progress;animY=-(1-progress)*H*.22;animScale=.9+.1*progress;}
 if(animation==='shake'||animation==='glitch'){const factor=animation==='glitch'?1.7:1,amount=(1-progress)*W*.018*factor;animX=Math.sin(local*34)*amount;animY=Math.cos(local*29)*amount*.45;}
 if(animation==='glow'||animation==='neon')animAlpha=.72+.28*Math.sin(local*5);
 if(animation==='flicker')animAlpha=.55+.45*Math.abs(Math.sin(local*12));
 if(animation==='blur-in')animAlpha=progress;
 let opacity=clamp(c.opacity??1,0,1)*animAlpha;
 if(Number(c.fadeIn)>0)opacity*=clamp(local/Number(c.fadeIn),0,1);
 if(Number(c.fadeOut)>0)opacity*=clamp((c.duration-local)/Number(c.fadeOut),0,1);
 let title=String(c.text||'').slice(0,150);if(animation==='typewriter')title=title.slice(0,Math.ceil(title.length*progress));
 const sub=String(c.subtitle||'').slice(0,180),size=clamp(c.fontSize||64,8,260)*W/960,family=c.fontFamily||'Arial';
 const weight=c.bold===false?'500':'800',italic=c.italic?'italic ':'',align=c.textAlign||'center';
 const x=W*(Number.isFinite(Number(c.textX))?Number(c.textX):50)/100,y=H*(Number.isFinite(Number(c.textY))?Number(c.textY):50)/100,userScale=clamp(c.scale??1,.1,5),userRotation=(Number(c.rotation)||0)*Math.PI/180;
 ctx.save();ctx.globalAlpha=opacity;ctx.translate(x+animX,y+animY);ctx.rotate(animRotation+userRotation);ctx.transform(1,0,(Number(c.perspective)||0)/160,1,0,0);ctx.scale(animScale*animScaleX*userScale,animScale*userScale);if(animation==='blur-in')ctx.filter='blur('+(1-progress)*12+'px)';
 ctx.font=italic+weight+' '+size+'px "'+family+'"';ctx.textAlign='left';ctx.textBaseline='middle';
 const spacing=clamp(c.letterSpacing||0,-5,30)*W/960,widths=[...title].map(ch=>ctx.measureText(ch).width+spacing),textWidth=Math.max(0,widths.reduce((a,b)=>a+b,0)-spacing),left=c.textAlign==='left'?0:c.textAlign==='right'?-textWidth:-textWidth/2,top=-size*.52,pad=size*.2;
 const bgOpacity=clamp(c.backgroundOpacity??(c.textEffect==='panel'?60:0),0,100)/100;
 if(bgOpacity){ctx.globalAlpha=opacity*bgOpacity;ctx.fillStyle=c.textBackground||'#080d14';if(ctx.roundRect){ctx.beginPath();ctx.roundRect(left-pad,top-pad,textWidth+pad*2,size*1.55,pad*.35);ctx.fill();}else ctx.fillRect(left-pad,top-pad,textWidth+pad*2,size*1.55);ctx.globalAlpha=opacity;}
 const hi=clamp(c.highlightOpacity||0,0,100)/100;
 if(hi){ctx.globalAlpha=opacity*hi;ctx.fillStyle=c.highlightColor||'#ffe16a';ctx.fillRect(left-pad*.45,top+size*.53,textWidth+pad*.9,size*.16);ctx.globalAlpha=opacity;}
 ctx.shadowColor=['glow','neon'].includes(c.textEffect)?(c.textColor||'#fff'):(c.shadowColor||'#000b');ctx.shadowBlur=['glow','neon'].includes(c.textEffect)?size*(c.textEffect==='neon'?.48:.34):clamp(c.shadowBlur??14,0,80)*W/960;ctx.shadowOffsetY=clamp(c.shadowOffset??3,0,40)*W/960;
 const strokeWidth=clamp(c.strokeWidth??(c.outline?3:0),0,24)*W/960||(c.textEffect==='outline'?Math.max(2,size*.055):0),depth=clamp(c.depth??(c.textEffect==='3d'?4:0),0,20)*W/960;
 if(depth){for(let d=depth;d>0;d-=Math.max(1,depth/5)){ctx.fillStyle='rgba(0,0,0,.45)';drawStyledGlyphs(title,left+d,d*.45,spacing,Number(c.bend)||0,false);}}
 if(strokeWidth){ctx.lineWidth=strokeWidth;ctx.strokeStyle=c.strokeColor||'#000';ctx.lineJoin='round';drawStyledGlyphs(title,left,0,spacing,Number(c.bend)||0,true);}
 let fill=c.textColor||'#fff';
 if(c.textEffect==='metallic')c.texture='metallic';
 if(c.textEffect==='retro'){ctx.shadowColor='#ffb14a';ctx.shadowBlur=size*.08;ctx.shadowOffsetX=size*.045;ctx.shadowOffsetY=size*.045;}
 if(['gradient','metallic','holographic'].includes(c.texture)){const g=ctx.createLinearGradient(0,-size/2,0,size/2);if(c.texture==='holographic'){g.addColorStop(0,'#ff75d8');g.addColorStop(.32,'#9b84ff');g.addColorStop(.64,'#61e9e2');g.addColorStop(1,'#ffe68a');}else{g.addColorStop(0,fill);g.addColorStop(.48,c.texture==='metallic'?'#c9d3df':'#8edbd2');g.addColorStop(1,c.texture==='metallic'?'#566274':fill);}fill=g;}
 ctx.fillStyle=fill;drawStyledGlyphs(title,left,0,spacing,Number(c.bend)||0,false);
 if(c.underline){ctx.shadowBlur=0;ctx.strokeStyle=c.underlineColor||c.textColor||'#fff';ctx.lineWidth=Math.max(2,size*.035);ctx.beginPath();ctx.moveTo(left,size*.48);ctx.lineTo(left+textWidth,size*.48);ctx.stroke();}
 if(sub){ctx.shadowBlur=clamp(c.shadowBlur??8,0,80)*.5;ctx.font=(c.italic?'italic ':'')+'600 '+Math.max(12,size*.25)+'px "'+family+'"';ctx.textAlign=c.textAlign==='left'?'left':c.textAlign==='right'?'right':'center';ctx.fillStyle=c.subtitleColor||'#e2e2e2';ctx.fillText(sub,c.textAlign==='left'?0:c.textAlign==='right'?0:0,size*.78,W*.88);}
 ctx.filter='none';ctx.restore();
}
function drawStyledGlyphs(value,startX,y,spacing,bend,stroke=false){
 const chars=[...value];let cursor=startX;
 chars.forEach((ch,index)=>{const measure=ctx.measureText(ch).width,p=chars.length>1?index/(chars.length-1):.5,curve=Math.sin(p*Math.PI)*bend*canvas.width/160,rotate=(p-.5)*bend/180;ctx.save();ctx.translate(cursor+measure/2,curve);ctx.rotate(rotate);if(stroke)ctx.strokeText(ch,-measure/2,y);else ctx.fillText(ch,-measure/2,y);ctx.restore();cursor+=measure+spacing;});
}
function drawFrame(t){
 const target=Number(t)||0,mode=state.backgroundMode,bg=state.backgroundColor;
 ctx.save();ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.restore();
 if((mode==='media'||mode==='blur')&&state.backgroundAssetId){const a=assetById(state.backgroundAssetId);if(a&&isVisual(a)&&a.el){ctx.save();if(mode==='blur')ctx.filter='blur('+clamp(state.backgroundBlur??24,0,60)+'px) brightness(.65)';const fit=state.backgroundFit||'cover',scale=clamp(state.backgroundScale||1,.5,3);if(a.type==='video'&&a.el.readyState>=2)drawSource(a.el,fit,scale,0,0);else if(a.type==='image'&&a.el.complete)drawSource(a.el,fit,scale,0,0);ctx.restore();}}
 activeClips(target).forEach(c=>drawClip(c,target));
 $('#previewEmpty').classList.toggle('hidden',state.clips.some(c=>target>=c.start&&target<c.start+c.duration));
 $('#timeReadout').textContent=fmt(target)+' / '+fmt(totalDuration());
 const playhead=$('#timelinePlayhead');if(playhead)playhead.style.left=(76+target*state.zoom)+'px';
 updatePreviewSelection();
 updateMotionPathOverlay();
}
function syncMedia(t,play){
 const clips=state.clips.filter(c=>!['text','particle'].includes(c.track)&&t>=c.start&&t<c.start+c.duration);
 const active=new Map();
 clips.forEach(c=>{const a=assetById(c.assetId);if(a&&(a.type==='video'||a.type==='audio'))active.set(a.id,c);});
 if(state.backgroundMode==='media'){const bg=assetById(state.backgroundAssetId);if(bg&&bg.type==='video'&&!active.has(bg.id))active.set(bg.id,{start:0,inPoint:0,speed:1,volume:1,muted:false});}
 for(const a of state.assets){
  if(!(a.type==='video'||a.type==='audio')||!a.el)continue;
  const c=active.get(a.id);
  if(c){
   const expected=c.inPoint+Math.max(0,t-c.start)*clamp(c.speed||1,.25,3);
   if(Math.abs((a.el.currentTime||0)-expected)>.45){try{a.el.currentTime=clamp(expected,0,Math.max(0,(a.duration||expected+.1)-.03));}catch(_){}}
   a.el.playbackRate=clamp(c.speed||1,.25,3);
   const localTime=Math.max(0,t-c.start),fadeIn=Number(c.fadeIn)||0,fadeOut=Number(c.fadeOut)||0;
   let fadeLevel=1;if(fadeIn>0)fadeLevel*=clamp(localTime/fadeIn,0,1);if(fadeOut>0)fadeLevel*=clamp((c.duration-localTime)/fadeOut,0,1);
   if(a.gainNode)a.gainNode.gain.value=c.muted?0:clamp(c.volume??1,0,2)*fadeLevel*(Number($('#masterVolume').value)/100);
   else a.el.volume=c.muted?0:Math.min(1,clamp(c.volume??1,0,1)*fadeLevel*(Number($('#masterVolume').value)/100));
   if(play&&a.el.paused)a.el.play().catch(()=>{});
   if(!play&&!a.el.paused)a.el.pause();
  }else if(!a.el.paused)a.el.pause();
 }
}
function playbackTick(now){
 if(!state.playing)return;
 if(!state.lastTick)state.lastTick=now;
 const dt=Math.min(.08,(now-state.lastTick)/1000);state.lastTick=now;state.playhead+=dt;
 if(state.playhead>=totalDuration()){state.playhead=totalDuration();pausePlayback();}
 syncMedia(state.playhead,true);drawFrame(state.playhead);
 state.raf=requestAnimationFrame(playbackTick);
}
async function playPlayback(){
 if(state.playing){pausePlayback();return;}
 if(!state.clips.length)return;
 if(state.playhead>=totalDuration())state.playhead=0;
 if(state.audioContext&&state.audioContext.state==='suspended')await state.audioContext.resume();
 for(const a of state.assets)if(a.type==='video'||a.type==='audio')await ensureAudioGraph(a);
 state.playing=true;state.lastTick=0;syncMedia(state.playhead,true);$('#playButton').textContent='Ⅱ';state.raf=requestAnimationFrame(playbackTick);
}
function pausePlayback(){state.playing=false;cancelAnimationFrame(state.raf);syncMedia(state.playhead,false);$('#playButton').textContent='▶';}
function syncBottomAdjustControls(clip=selectedClip()){
 const defaults={exposure:0,contrast:100,saturation:100,warmth:0,fade:0,vignette:0,shadows:0,highlights:0};
 const visual=clip&&isVisual(assetById(clip.assetId))?clip:null;
 $$('[data-bottom-adjust]').forEach(input=>{const key=input.dataset.bottomAdjust,value=visual?(visual[key]??defaults[key]):defaults[key];input.value=String(value);const output=input.parentElement?.querySelector('output');if(output)output.textContent=String(value);input.disabled=!visual;});
}
function keyframePanelMarkup(clip,isText){
 const type=isText?'text':'visual',frames=clipKeyframes(clip),local=clamp(state.playhead-clip.start,0,clip.duration);
 const current=frames.find(frame=>Math.abs(frame.time-local)<=.08);
 const hasPrevious=frames.some(frame=>frame.time<local-.04),hasNext=frames.some(frame=>frame.time>local+.04);
 const chips=frames.map(frame=>'<button type="button" class="keyframe-chip'+(Math.abs(frame.time-local)<=.08?' active':'')+'" data-keyframe-jump="'+frame.time.toFixed(2)+'" title="Jump to '+fmt(clip.start+frame.time)+'">'+fmt(frame.time)+'</button>').join('');
 return '<section class="inspector-section keyframe-panel" data-keyframe-type="'+type+'">'+
  '<div class="section-title"><strong>Keyframe animation</strong><span>'+frames.length+' KEYFRAMES</span></div>'+
  '<p class="keyframe-help">Move the playhead, adjust the transform, then add a keyframe. VibeEdit Beta Version animates smoothly between saved points.</p>'+
  '<div class="keyframe-actions">'+
   '<button type="button" class="small-action" data-keyframe-action="previous" '+(hasPrevious?'':'disabled')+' aria-label="Previous keyframe">◀ Prev</button>'+
   '<button type="button" class="small-action keyframe-add" data-keyframe-action="add">'+(current?'◆ Update keyframe':'＋ Add keyframe')+'</button>'+
   '<button type="button" class="small-action" data-keyframe-action="next" '+(hasNext?'':'disabled')+' aria-label="Next keyframe">Next ▶</button>'+
  '</div>'+
  '<div class="keyframe-actions keyframe-secondary"><button type="button" class="small-action danger" data-keyframe-action="remove" '+(current?'':'disabled')+'>Remove at playhead</button><small>Time '+fmt(local)+' / '+fmt(clip.duration)+'</small></div>'+
  '<div class="keyframe-list" aria-label="Clip keyframes">'+(chips||'<span class="keyframe-empty">No keyframes yet</span>')+'</div>'+
  '<button type="button" class="motion-path-launch" data-motion-path-toggle aria-controls="motionPathOverlay" aria-expanded="'+(state.motionPathClipId===clip.id?'true':'false')+'" '+(frames.length>=2?'':'disabled')+'>'+
   '<span class="motion-path-launch-icon" aria-hidden="true">⌁</span>'+
   '<span class="motion-path-launch-copy"><strong>'+(state.motionPathClipId===clip.id?'Hide Motion Path':'Show Motion Path')+'</strong><small>'+(frames.length>=2?'View and drag numbered keyframe points on the preview':'Add 2 keyframes to create a motion path')+'</small></span>'+
   '<span class="motion-path-launch-state">'+(state.motionPathClipId===clip.id?'HIDE':'SHOW')+'</span>'+
  '</button>'+
  '<button type="button" class="graph-editor-launch" data-graph-editor-toggle aria-controls="keyframeGraphPanel" aria-expanded="'+(state.graphEditorClipId===clip.id?'true':'false')+'" '+(frames.length>=2?'':'disabled')+'>'+
   '<span class="graph-editor-launch-icon" aria-hidden="true">⌁</span>'+
   '<span class="graph-editor-launch-copy"><strong>'+(state.graphEditorClipId===clip.id?'Hide Graph Editor':'Open Graph Editor')+'</strong><small>'+(frames.length>=2?'Adjust animation speed and easing':'Add 2 keyframes to enable this tool')+'</small></span>'+
   '<span class="graph-editor-launch-state">'+(state.graphEditorClipId===clip.id?'HIDE':'OPEN')+'</span>'+
  '</button>'+
  '</section>';
}
function currentKeyframeValues(clip,type=keyframeType(clip)){
 const evaluated=keyframeValuesAt(clip,state.playhead),values={};
 if(!type)return values;
 for(const key of KEYFRAME_PROPERTIES[type]){
  const fallback=key==='opacity'?1:key==='scale'?1:(key==='positionX'||key==='positionY'||key==='textX'||key==='textY')?50:0;
  values[key]=Number.isFinite(Number(evaluated[key]))?Number(evaluated[key]):Number.isFinite(Number(clip[key]))?Number(clip[key]):fallback;
 }
 return values;
}
function setClipPropertyAtPlayhead(clip,key,value){
 const type=keyframeType(clip),props=type?KEYFRAME_PROPERTIES[type]:[];
 if(!props.includes(key)||!clipKeyframes(clip).length){clip[key]=value;return;}
 const local=Math.round(clamp(state.playhead-clip.start,0,clip.duration)*100)/100;
 if(state.playhead<clip.start-.001||state.playhead>clip.start+clip.duration+.001){clip[key]=value;return;}
 if(!Array.isArray(clip.keyframes))clip.keyframes=[];
 let frame=clip.keyframes.find(item=>Math.abs(Number(item.time)-local)<=.04);
 if(!frame){frame={id:uid(),time:local,values:currentKeyframeValues(clip,type)};clip.keyframes.push(frame);}
 if(!frame.values)frame.values={};
 frame.time=local;frame.values[key]=Number(value);
 clip.keyframes.sort((a,b)=>a.time-b.time);
}
function captureKeyframe(clip){
 const type=keyframeType(clip);if(!type){toast('Select an image, video or text clip to animate.');return;}
 const local=Math.round(clamp(state.playhead-clip.start,0,clip.duration)*100)/100;
 if(state.playhead<clip.start-.001||state.playhead>clip.start+clip.duration+.001){toast('Move the playhead inside the selected clip first.');return;}
 const values={};
 const current=currentKeyframeValues(clip,type);
 for(const key of KEYFRAME_PROPERTIES[type])values[key]=current[key];
 if(!Array.isArray(clip.keyframes))clip.keyframes=[];
 const existing=clip.keyframes.find(frame=>Math.abs(Number(frame.time)-local)<=.04);
 if(existing){existing.time=local;existing.values=values;}
 else clip.keyframes.push({id:uid(),time:local,values});
 clip.keyframes.sort((a,b)=>a.time-b.time);
 state.playhead=clip.start+local;
 updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
 toast((existing?'Updated':'Added')+' keyframe at '+fmt(local)+'.');
}
function moveSelectedKeyframe(direction){
 const clip=selectedClip();if(!clip||!keyframeType(clip))return;
 const frames=clipKeyframes(clip),local=state.playhead-clip.start;
 const target=direction<0
  ?frames.filter(frame=>frame.time<local-.04).at(-1)
  :frames.find(frame=>frame.time>local+.04);
 if(!target){toast(direction<0?'No previous keyframe.':'No next keyframe.');return;}
 pausePlayback();state.playhead=clip.start+target.time;
 syncMedia(state.playhead,false);drawFrame(state.playhead);updateTimeline();renderInspector();
}
function removeSelectedKeyframe(){
 const clip=selectedClip();if(!clip)return;
 const local=state.playhead-clip.start,frames=clipKeyframes(clip);
 const target=frames.find(frame=>Math.abs(frame.time-local)<=.08);
 if(!target){toast('Move the playhead onto a keyframe to remove it.');return;}
 clip.keyframes=frames.filter(frame=>frame!==target);
 updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();toast('Keyframe removed.');
}
function jumpToClipKeyframe(clip,time){
 if(!clip)return;
 pausePlayback();state.selectedId=clip.id;state.playhead=clip.start+clamp(Number(time)||0,0,clip.duration);
 syncMedia(state.playhead,false);updateTimeline();renderInspector();drawFrame(state.playhead);
}
function renderInspector(){
 const host=$('#inspectorContent'),clip=selectedClip();
 syncBottomAdjustControls(clip);
 const selectedAsset=assetById(clip?.assetId);
 if(clip?.track==='text')state.inspectorTab='text';
 else if(clip?.track==='audio'||selectedAsset?.type==='audio')state.inspectorTab='audio';
 else if(clip?.track==='particle')state.inspectorTab='adjust';
 else if(clip&&state.inspectorTab!=='adjust')state.inspectorTab='video';
 $$('[data-inspector-tab]').forEach(button=>button.classList.toggle('active',button.dataset.inspectorTab===(state.inspectorTab||'video')));
 if(!clip){host.innerHTML='<div class="inspector-empty"><span>◇</span><strong>Select a clip</strong><small>Choose a video, image, audio, text or particle layer to edit its properties.</small></div>';updatePreviewSelection();return;}
 const asset=selectedAsset,isText=clip.track==='text',isAudio=clip.track==='audio'||asset?.type==='audio',isParticle=clip.track==='particle';
 const animatedValues=keyframeValuesAt(clip,state.playhead),viewValue=(key,fallback)=>Number.isFinite(Number(animatedValues[key]))?Number(animatedValues[key]):(clip[key]??fallback);
 const opt=(value,label,current)=>'<option value="'+value+'" '+(current===value?'selected':'')+'>'+label+'</option>';
 const range=(label,key,value,min,max,step)=>'<label class="field-label">'+label+'<input data-prop="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><output>'+value+'</output></label>';
 const number=(label,key,value,min,max,step)=>'<label class="field-label">'+label+'<input data-prop="'+key+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
 const select=(label,key,options)=>'<label class="field-label">'+label+'<select data-prop="'+key+'">'+options+'</select></label>';
 const color=(label,key,value)=>'<label class="field-label">'+label+'<input data-prop="'+key+'" type="color" value="'+(value||'#ffffff')+'"></label>';
 const check=(key,label,value)=>'<label class="inline-toggle"><input data-prop="'+key+'" type="checkbox" '+(value?'checked':'')+'> '+label+'</label>';
 const fieldSelect=(label,key,values,current)=>select(label,key,values.map(value=>opt(value[0],value[1],current)).join(''));
 const timing=commonClipFields(clip);
 if(isParticle){
  const current=PARTICLE_PRESETS.find(item=>item.key===clip.particlePreset)||PARTICLE_PRESETS[0];
  host.innerHTML='<section class="inspector-section"><div class="section-title"><strong>Particle system</strong><span>LIVE FX</span></div>'+
   '<div class="particle-current"><span>'+current.name+'</span><b>FREE</b></div>'+
   fieldSelect('Particle preset','particlePreset',PARTICLE_PRESETS.map(item=>[item.key,item.name]),clip.particlePreset)+
   range('Particle count','particleCount',clip.particleCount??58,4,220,1)+
   range('Speed','particleSpeed',clip.particleSpeed??1,.05,4,.05)+
   range('Particle size','particleSize',clip.particleSize??1,.2,4,.05)+
   range('Spread','particleSpread',clip.particleSpread??1,.1,2,.05)+
   range('Opacity','particleOpacity',clip.particleOpacity??.88,0,1,.01)+
   color('Particle colour','particleColor',clip.particleColor||current.color)+
   fieldSelect('Direction','particleDirection',[['down','Down'],['up','Up'],['left','Left'],['right','Right']],clip.particleDirection||'down')+
   fieldSelect('Blend mode','particleBlend',[['screen','Screen / glow'],['lighter','Additive'],['source-over','Normal']],clip.particleBlend||'screen')+
   range('Glow intensity','particleGlow',clip.particleGlow??55,0,100,1)+
   range('Wind','particleWind',clip.particleWind||0,-100,100,1)+
   '</section>'+timing;
 }else if(isText){
  const fonts=['Arial','Inter','Georgia','Trebuchet MS','Impact','Courier New','Verdana','Tahoma','Times New Roman','Palatino Linotype','Comic Sans MS','Franklin Gothic Medium','Gill Sans','Lucida Console','Brush Script MT','system-ui','serif','sans-serif','monospace'];
  const tab=state.textInspectorPanel||'animation';
  const tabButton=(key,label)=>'<button type="button" data-text-panel="'+key+'" class="'+(tab===key?'active':'')+'">'+label+'</button>';
  const animationCards=[['fade','Fade'],['slide-up','Slide up'],['slide-down','Slide down'],['slide-left','Slide left'],['slide-right','Slide right'],['zoom','Zoom'],['zoom-out','Zoom out'],['pop','Pop'],['bounce','Bounce'],['elastic','Elastic'],['rotate','Rotate'],['spin','Spin'],['flip','Flip'],['typewriter','Typewriter'],['glow','Glow'],['neon','Neon'],['shake','Shake'],['swing','Swing'],['float','Float'],['flicker','Flicker'],['blur-in','Blur in'],['drop','Drop'],['pulse','Pulse'],['glitch','Glitch'],['squash','Squash']];
  host.innerHTML='<nav class="text-inspector-tabs">'+tabButton('text','Text')+tabButton('style','Style')+tabButton('animation','Animation')+tabButton('settings','Settings')+'</nav>'+
   '<section class="text-inspector-panel" data-text-panel-content="text" '+(tab==='text'?'':'hidden')+'>'+
    '<div class="section-title"><strong>Text content</strong><span>EDIT WORDS</span></div>'+
    '<label class="field-label">Main text<textarea data-prop="text">'+txt(clip.text||'')+'</textarea></label>'+
    '<label class="field-label">Subtitle<textarea data-prop="subtitle">'+txt(clip.subtitle||'')+'</textarea></label>'+
    fieldSelect('Font family','fontFamily',fonts.map(font=>[font,font]),clip.fontFamily||'Arial')+
    '<div class="field-grid">'+number('Font size','fontSize',clip.fontSize||72,8,260,1)+
    fieldSelect('Alignment','textAlign',[['left','Left'],['center','Centre'],['right','Right']],clip.textAlign||'center')+'</div>'+
   '</section>'+
   '<section class="text-inspector-panel" data-text-panel-content="style" '+(tab==='style'?'':'hidden')+'>'+
    '<div class="section-title"><strong>Text appearance</strong><span>STYLE</span></div>'+
    '<div class="field-grid">'+color('Fill colour','textColor',clip.textColor||'#ffffff')+color('Subtitle colour','subtitleColor',clip.subtitleColor||'#e2e2e2')+'</div>'+
    '<div class="field-grid">'+check('bold','Bold',clip.bold!==false)+check('italic','Italic',clip.italic)+check('underline','Underline',clip.underline)+'</div>'+
    fieldSelect('Texture','texture',[['none','Solid'],['gradient','Gradient'],['metallic','Metallic'],['holographic','Holographic']],clip.texture||'none')+
    '<div class="field-grid">'+color('Stroke colour','strokeColor',clip.strokeColor||'#000000')+range('Stroke width','strokeWidth',clip.strokeWidth??(clip.outline?3:0),0,24,1)+'</div>'+
    '<div class="field-grid">'+color('Highlight colour','highlightColor',clip.highlightColor||'#ffe16a')+range('Highlight opacity','highlightOpacity',clip.highlightOpacity||0,0,100,1)+'</div>'+
    '<div class="field-grid">'+color('Text background','textBackground',clip.textBackground||'#080d14')+range('Background opacity','backgroundOpacity',clip.backgroundOpacity||0,0,100,1)+'</div>'+
    '<div class="field-grid">'+color('Shadow colour','shadowColor',clip.shadowColor||'#000000')+range('Shadow blur','shadowBlur',clip.shadowBlur??14,0,80,1)+range('Shadow offset','shadowOffset',clip.shadowOffset??3,0,40,1)+'</div>'+
    '<div class="field-grid">'+range('3D depth','depth',clip.depth||0,0,20,1)+range('Letter spacing','letterSpacing',clip.letterSpacing||0,-5,30,1)+'</div>'+
    '<div class="field-grid">'+range('Bend','bend',clip.bend||0,-100,100,1)+range('Perspective','perspective',clip.perspective||0,-80,80,1)+'</div>'+
    fieldSelect('Text effect','textEffect',[['shadow','Soft shadow'],['outline','Outline'],['glow','Glow'],['neon','Neon glow'],['retro','Retro glow'],['metallic','Metallic'],['3d','3D extrusion'],['panel','Text panel'],['none','Clean']],clip.textEffect||'shadow')+
   '</section>'+
   '<section class="text-inspector-panel" data-text-panel-content="animation" '+(tab==='animation'?'':'hidden')+'>'+
    '<div class="section-title"><strong>Animation presets</strong><span>24 INCLUDED · FREE</span></div>'+
    '<div class="text-animation-grid">'+animationCards.map(item=>'<button type="button" class="text-animation-card '+((clip.animation||'none')===item[0]?'active':'')+'" data-animation-preset="'+item[0]+'"><span>A</span><b>'+item[1]+'</b></button>').join('')+'</div>'+
    '<div class="field-grid">'+range('Duration','animationDuration',clip.animationDuration??1,.1,5,.1)+
    fieldSelect('Easing','animationEasing',[['linear','Linear'],['ease-in','Ease In'],['ease-out','Ease Out'],['ease-in-out','Ease In Out'],['ease-back','Back / Overshoot']],clip.animationEasing||'ease-out')+'</div>'+
    '<button type="button" class="wide-action" data-text-preview-animation>▶ Preview animation</button>'+
   '</section>'+
   '<section class="text-inspector-panel" data-text-panel-content="settings" '+(tab==='settings'?'':'hidden')+'>'+
    '<div class="section-title"><strong>Placement & timing</strong><span>POSITION</span></div>'+
    '<div class="field-grid">'+range('Position X','textX',viewValue('textX',50),0,100,1)+range('Position Y','textY',viewValue('textY',50),0,100,1)+'</div>'+
    range('Scale','scale',viewValue('scale',1),.1,5,.01)+range('Rotation','rotation',viewValue('rotation',0),-180,180,1)+
    range('Opacity','opacity',viewValue('opacity',1),0,1,.01)+
    '<div class="field-grid">'+range('Fade in','fadeIn',clip.fadeIn||0,0,3,.05)+range('Fade out','fadeOut',clip.fadeOut||0,0,3,.05)+'</div>'+
   '</section>'+keyframePanelMarkup(clip,true)+keyframeGraphMarkup(clip)+timing;
  host.querySelectorAll('[data-text-panel]').forEach(button=>button.addEventListener('click',()=>{
   state.textInspectorPanel=button.dataset.textPanel;renderInspector();
  }));
  host.querySelectorAll('[data-animation-preset]').forEach(button=>button.addEventListener('click',()=>{
   clip.animation=button.dataset.animationPreset;state.playhead=clip.start;pausePlayback();renderInspector();drawFrame(state.playhead);scheduleSave();
  }));
  host.querySelector('[data-text-preview-animation]')?.addEventListener('click',()=>{
   state.playhead=clip.start;drawFrame(state.playhead);playPlayback();
  });
 }else if(isAudio){
  host.innerHTML='<section class="inspector-section"><div class="section-title"><strong>Audio clip</strong><span>SOURCE TRIM</span></div>'+
   '<div class="audio-trim-visual"><span>◖</span><div><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>◗</span></div>'+
   number('Trim source in (s)','inPoint',clip.inPoint||0,0,Math.max(0,asset?.duration||99999),.05)+
   number('Clip duration (s)','duration',clip.duration,.05,Math.max(.05,(asset?.duration||99999)-(clip.inPoint||0)),.05)+
   range('Volume','volume',clip.volume??1,0,2,.01)+check('muted','Mute this clip',clip.muted)+
   range('Fade in (s)','fadeIn',clip.fadeIn||0,0,Math.min(10,clip.duration/2),.05)+
   range('Fade out (s)','fadeOut',clip.fadeOut||0,0,Math.min(10,clip.duration/2),.05)+
   number('Playback speed','speed',clip.speed||1,.25,3,.05)+'</section>'+timing;
 }else{
  const filters=Array.from({length:69},(_,index)=>opt('ft'+(index+1),'FT'+String(index+1).padStart(2,'0'),clip.visualEffect||'none')).join('');
  host.innerHTML='<section class="inspector-section"><div class="section-title"><strong>Crop & transform</strong><span>FRAME</span></div>'+
   fieldSelect('Image fitting','fit',[['contain','Fit entire image'],['cover','Fill frame · crop']],clip.fit||'contain')+
   '<div class="field-grid">'+range('Scale / zoom','scale',viewValue('scale',1),.1,5,.01)+range('Opacity','opacity',viewValue('opacity',1),0,1,.01)+'</div>'+
   '<div class="field-grid">'+range('Position X','positionX',viewValue('positionX',50),0,100,1)+range('Position Y','positionY',viewValue('positionY',50),0,100,1)+'</div>'+
   '<div class="field-grid">'+range('Crop offset X','offsetX',clip.offsetX||0,-.5,.5,.005)+range('Crop offset Y','offsetY',clip.offsetY||0,-.5,.5,.005)+'</div>'+
   '<div class="field-grid">'+range('Rotation','rotation',viewValue('rotation',0),-180,180,1)+check('flipX','Flip left / right',clip.flipX)+check('flipY','Flip top / bottom',clip.flipY)+'</div>'+
   '<button type="button" class="wide-action" data-clip-action="reset-transform">Reset transform</button></section>'+
   '<section class="inspector-section"><div class="section-title"><strong>Adjust</strong><span>IMAGE GRADE</span></div>'+
   range('Exposure','exposure',clip.exposure||0,-3,3,.05)+
   range('Contrast','contrast',clip.contrast??100,0,200,1)+
   range('Saturation','saturation',clip.saturation??100,0,200,1)+
   range('Warmth','warmth',clip.warmth||0,-100,100,1)+
   range('Fade','fade',clip.fade||0,0,100,1)+
   range('Vignette','vignette',clip.vignette||0,0,100,1)+
   range('Shadows','shadows',clip.shadows||0,-100,100,1)+
   range('Highlights','highlights',clip.highlights||0,-100,100,1)+'</section>'+
   '<section class="inspector-section"><div class="section-title"><strong>Filters · FT1–FT69</strong><span>69 FREE LOOKS</span></div>'+
   select('Filter preset','visualEffect',opt('none','Original',clip.visualEffect||'none')+filters)+
   range('Filter strength','filterIntensity',clip.filterIntensity??100,0,100,1)+'</section>'+
   '<section class="inspector-section"><div class="section-title"><strong>Clip transition</strong><span>INCOMING</span></div>'+
   fieldSelect('Transition','transitionIn',[['none','None'],['crossfade','Crossfade'],['wipe','Wipe'],['zoom','Zoom'],['slide-left','Slide left'],['slide-right','Slide right'],['slide-up','Slide up'],['slide-down','Slide down'],['spin','Spin'],['blur','Blur'],['flash','Flash'],['radial','Radial'],['flip','Flip'],['glitch','Glitch']],clip.transitionIn||'none')+
   range('Transition duration','transitionDuration',clip.transitionDuration||.65,.1,1.5,.05)+
   '</section>'+
   '<section class="inspector-section"><div class="section-title"><strong>Chroma key</strong><span>GREEN SCREEN</span></div>'+
   check('keying','Enable colour key',clip.keying)+color('Key colour','keyColor',clip.keyColor||'#00ff00')+
   range('Key tolerance','keyTolerance',clip.keyTolerance||80,10,220,1)+'</section>'+keyframePanelMarkup(clip,false)+keyframeGraphMarkup(clip)+timing;
 }
 host.querySelectorAll('[data-prop]').forEach(input=>{
  const update=()=>{
   const key=input.dataset.prop;
   const nextValue=input.type==='checkbox'?input.checked:input.type==='number'||input.type==='range'?Number(input.value):input.value;
   if(['positionX','positionY','textX','textY','scale','rotation','opacity'].includes(key))setClipPropertyAtPlayhead(clip,key,nextValue);else clip[key]=nextValue;
   const output=input.parentElement?.querySelector('output');if(output)output.textContent=input.value;
   if(isParticle&&key==='particlePreset'){const preset=PARTICLE_PRESETS.find(item=>item.key===clip.particlePreset);if(preset)clip.particleColor=preset.color;}
   drawFrame(state.playhead);scheduleSave();
  };
  input.addEventListener('input',()=>{update();if(['start','duration','inPoint','speed'].includes(input.dataset.prop))updateTimeline();});
  input.addEventListener('change',()=>{
   update();updateTimeline();
   const key=input.dataset.prop,type=keyframeType(clip);
   if((isParticle&&key==='particlePreset')||(type&&KEYFRAME_PROPERTIES[type].includes(key)&&clipKeyframes(clip).length))renderInspector();
  });
 });
 const graph=host.querySelector('[data-keyframe-graph]'),segment=selectedGraphSegment(clip);
 host.querySelector('[data-motion-path-toggle]')?.addEventListener('click',()=>{
  if(clipKeyframes(clip).length<2)return;
  state.motionPathClipId=state.motionPathClipId===clip.id?null:clip.id;
  renderInspector();drawFrame(state.playhead);
  toast(state.motionPathClipId===clip.id?'Motion path visible · drag a numbered point to reshape the animation.':'Motion path hidden.');
 });
 host.querySelector('[data-graph-editor-toggle]')?.addEventListener('click',()=>{
  if(clipKeyframes(clip).length<2)return;
  const shouldOpen=state.graphEditorClipId!==clip.id;
  state.graphEditorClipId=shouldOpen?clip.id:null;
  renderInspector();
  if(shouldOpen)requestAnimationFrame(()=>host.querySelector('[data-keyframe-graph]')?.scrollIntoView({behavior:'smooth',block:'nearest'}));
 });
 const updateSegmentEasing=value=>{
  const selected=clip.keyframes?.find(frame=>frame.id===state.graphSegmentId)||segment?.frame;
  if(!selected)return;
  selected.easing=value;
  if(value==='custom'&&!selected.bezier)selected.bezier={x1:.25,y1:.1,x2:.25,y2:1};
  renderInspector();drawFrame(state.playhead);scheduleSave();
 };
 graph?.querySelector('[data-graph-segment]')?.addEventListener('change',event=>{
  state.graphSegmentId=event.target.value;renderInspector();
 });
 graph?.querySelector('[data-graph-easing]')?.addEventListener('change',event=>updateSegmentEasing(event.target.value));
 graph?.querySelectorAll('[data-graph-preset]').forEach(button=>button.addEventListener('click',()=>{
  const selected=clip.keyframes?.find(frame=>frame.id===state.graphSegmentId)||segment?.frame;if(!selected)return;
  const presets={smooth:{x1:.4,y1:0,x2:.6,y2:1},snappy:{x1:.16,y1:.9,x2:.3,y2:1},linear:{x1:0,y1:0,x2:1,y2:1}};
  selected.easing=button.dataset.graphPreset==='linear'?'linear':'custom';selected.bezier=presets[button.dataset.graphPreset];
  renderInspector();drawFrame(state.playhead);scheduleSave();
 }));
 const updateBezier=(key,value)=>{
  const selected=clip.keyframes?.find(frame=>frame.id===state.graphSegmentId)||segment?.frame;if(!selected)return;
  selected.easing='custom';if(!selected.bezier)selected.bezier={x1:.25,y1:.1,x2:.25,y2:1};
  selected.bezier[key]=clamp(value,0,1);
  if(key==='x1'&&selected.bezier.x1>selected.bezier.x2)selected.bezier.x2=selected.bezier.x1;
  if(key==='x2'&&selected.bezier.x2<selected.bezier.x1)selected.bezier.x1=selected.bezier.x2;
  const easing=graph?.querySelector('[data-graph-easing]');if(easing)easing.value='custom';
  const controls=graph?.querySelector('.bezier-values');if(controls)controls.hidden=false;
  refreshBezierGraph(host,selected.bezier);drawFrame(state.playhead);scheduleSave();
 };
 graph?.querySelectorAll('[data-bezier-prop]').forEach(input=>input.addEventListener('input',()=>updateBezier(input.dataset.bezierProp,Number(input.value))));
 graph?.querySelector('[data-bezier-graph]')?.querySelectorAll('[data-bezier-handle]').forEach(handle=>{
  handle.addEventListener('pointerdown',event=>{
   event.preventDefault();const key=handle.dataset.bezierHandle,svg=handle.closest('svg'),pointerId=event.pointerId;
   try{svg.setPointerCapture(pointerId);}catch(_){}
   const move=e=>{
    if(e.pointerId!==pointerId)return;
    const rect=svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const svgX=(e.clientX-rect.left)/rect.width*240,svgY=(e.clientY-rect.top)/rect.height*160;
    const x=clamp((svgX-20)/200,0,1),y=clamp((140-svgY)/120,0,1);
    updateBezier(key==='p1'?'x1':'x2',x);
    updateBezier(key==='p1'?'y1':'y2',y);
   };
   const up=()=>{
    window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);
    try{if(svg.hasPointerCapture(pointerId))svg.releasePointerCapture(pointerId);}catch(_){}
   };
   window.addEventListener('pointermove',move);window.addEventListener('pointerup',up,{once:true});
  });
 });
 host.querySelectorAll('[data-keyframe-action]').forEach(button=>button.addEventListener('click',()=>{
  const action=button.dataset.keyframeAction;
  if(action==='add')captureKeyframe(clip);
  else if(action==='previous')moveSelectedKeyframe(-1);
  else if(action==='next')moveSelectedKeyframe(1);
  else if(action==='remove')removeSelectedKeyframe();
 }));
 host.querySelectorAll('[data-keyframe-jump]').forEach(button=>button.addEventListener('click',()=>{
  jumpToClipKeyframe(clip,Number(button.dataset.keyframeJump));
 }));
 host.querySelectorAll('[data-clip-action]').forEach(button=>button.addEventListener('click',()=>{
  if(button.dataset.clipAction==='reset-transform'){
   Object.assign(clip,{fit:asset?.type==='image'?'contain':'cover',scale:1,offsetX:0,offsetY:0,positionX:50,positionY:50,rotation:0,flipX:false,flipY:false});
   renderInspector();drawFrame(state.playhead);scheduleSave();
  }
 }));
 updatePreviewSelection();
}
function commonClipFields(c){
 return '<section class="inspector-section"><div class="section-title"><strong>Timing & trim</strong><span>CLIP</span></div>'+
 '<div class="field-grid"><label class="field-label">Timeline start (s)<input data-prop="start" type="number" min="0" step=".05" value="'+Number(c.start||0).toFixed(2)+'"></label>'+
 '<label class="field-label">Clip duration (s)<input data-prop="duration" type="number" min=".05" step=".05" value="'+Number(c.duration||1).toFixed(2)+'"></label>'+
 '<label class="field-label">Source in (s)<input data-prop="inPoint" type="number" min="0" step=".05" value="'+Number(c.inPoint||0).toFixed(2)+'"></label>'+
 '<label class="field-label">Speed<input data-prop="speed" type="number" min=".25" max="3" step=".05" value="'+Number(c.speed||1).toFixed(2)+'"></label></div>'+
 '<div class="field-grid"><label class="field-label">Fade in (s)<input data-prop="fadeIn" type="number" min="0" step=".05" value="'+Number(c.fadeIn||0).toFixed(2)+'"></label>'+
 '<label class="field-label">Fade out (s)<input data-prop="fadeOut" type="number" min="0" step=".05" value="'+Number(c.fadeOut||0).toFixed(2)+'"></label></div></section>';
}
function refreshBackgroundOptions(){
 const select=$('#backgroundAsset');if(!select)return;
 const current=state.backgroundAssetId;select.innerHTML='<option value="">Choose imported photo/video</option>'+state.assets.filter(isVisual).map(a=>'<option value="'+a.id+'">'+txt(a.name)+'</option>').join('');
 select.value=current||'';
}
function updateBackgroundUI(){
 $('#backgroundMode').value=state.backgroundMode;$('#backgroundColor').value=state.backgroundColor;$('#backgroundAsset').value=state.backgroundAssetId||'';
 if($('#backgroundFit'))$('#backgroundFit').value=state.backgroundFit||'cover';
 if($('#backgroundScale'))$('#backgroundScale').value=String(state.backgroundScale||1);
 if($('#backgroundBlur'))$('#backgroundBlur').value=String(state.backgroundBlur??24);
}
function scheduleSave(){if(state.restoring)return;queueHistorySnapshot();clearTimeout(state.saveTimer);state.saveTimer=setTimeout(()=>saveProject(true),1200);}
function projectRecord(){
 return{id:state.projectId||uid(),name:state.projectName||'Untitled project',ratio:state.ratio,backgroundColor:state.backgroundColor,backgroundMode:state.backgroundMode,backgroundAssetId:state.backgroundAssetId,fps:state.fps,clips:state.clips.map(c=>({...c})),markers:state.markers.map(marker=>({...marker})),assetIds:state.assets.map(a=>a.id),updatedAt:Date.now()};
}
async function saveProject(silent=false){
 if(!state.db){if(!silent)toast('This browser does not allow local project saving.');return;}
 const rec=projectRecord();state.projectId=rec.id;
 try{await dbPut('projects',rec);if(!silent)toast('Project saved on this device.');$('#projectName').value=state.projectName;}catch(e){if(!silent)toast('Could not save: '+e.message);}
}
async function createProjectFromRecord(rec){
 pausePlayback();state.restoring=true;
 state.projectId=rec.id;state.projectName=rec.name||'Untitled project';state.ratio=rec.ratio||'landscape';state.backgroundColor=rec.backgroundColor||'#080c16';state.backgroundMode=rec.backgroundMode||'color';state.backgroundAssetId=rec.backgroundAssetId||'';state.backgroundFit=rec.backgroundFit||'cover';state.backgroundScale=rec.backgroundScale||1;state.backgroundBlur=rec.backgroundBlur??24;state.fps=rec.fps||30;state.clips=Array.isArray(rec.clips)?rec.clips:[];state.markers=Array.isArray(rec.markers)?rec.markers:[];state.selectedMarkerId=null;state.playhead=0;state.selectedId=null;
 state.assets.forEach(a=>{if(a.url)URL.revokeObjectURL(a.url)});state.assets=[];
 $('#mediaList').innerHTML='';
 for(const id of rec.assetIds||[]){const item=await dbGet('assets',id);if(!item)continue;const a={id:item.id,name:item.name,type:item.type,size:item.size,duration:item.duration||0,blob:item.blob,url:URL.createObjectURL(item.blob)};makeElement(a);state.assets.push(a);const row=document.createElement('div');row.className='media-item';row.dataset.order=String(state.assets.length-1);row.dataset.assetId=a.id;row.dataset.mediaType=a.type;row.innerHTML='<div class="media-thumb">'+(a.type==='video'?'▶':a.type==='audio'?'♫':'▧')+'</div><div class="media-meta"><strong>'+txt(a.name)+'</strong><small>'+a.type.toUpperCase()+' · '+formatBytes(a.size)+'</small></div><div class="media-buttons"><button data-media-add="'+a.id+'" type="button">＋ Timeline</button><button data-media-bg="'+a.id+'" type="button">Background</button></div>';$('#mediaList').appendChild(row);}
 $('#mediaCount').textContent=String(state.assets.length).padStart(2,'0');if(!state.assets.length)$('#mediaList').innerHTML='<div class="empty-media"><span>▧</span><strong>No media found</strong><small>Import the original media again if it is missing.</small></div>';
 $('#projectName').value=state.projectName;$('#aspectRatio').value=state.ratio;$('#frameRate').value=String(state.fps);updateBackgroundUI();refreshBackgroundOptions();setCanvasSize();updateTimeline();renderInspector();drawFrame(0);
 state.restoring=false;setToolTab('media');resetHistory();const startScreen=$('#startScreen');if(startScreen)startScreen.hidden=true;$('#editorApp').hidden=false;showStatus('PROJECT OPENED · LOCAL FILES');
 requestAnimationFrame(()=>{setCanvasSize(Number($('#previewQuality')?.value)||540);updateTimeline();drawFrame(state.playhead||0);});
}
function templateSceneSVG(key,index,accent){
 const palettes={
  cinematic:['#090d20','#273960','#d89e89'],social:['#28134d','#944fc0','#ff8fbc'],
  product:['#0c2630','#1e6570','#a2e7db'],tutorial:['#101f36','#2e5b85','#7ccef2'],
  podcast:['#21142f','#5a315b','#edaa85'],travel:['#122c3d','#4d8794','#f7c5a2']
 };
 const colors=palettes[key]||palettes.cinematic,hi=(accent||colors[2]).replace(/[^#0-9a-f]/gi,'').slice(0,7)||colors[2];
 const sky=colors[0],mid=colors[1],sun=colors[2];
 const stars=Array.from({length:34},(_,n)=>{const x=(n*173+73)%1920,y=(n*89+21)%560,r=1+(n%3)*.7;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" opacity="'+(.22+(n%5)*.1)+'"/>';}).join('');
 let art='';
 if(key==='product'){
  art='<circle cx="1480" cy="330" r="250" fill="'+hi+'" opacity=".18"/><ellipse cx="960" cy="850" rx="660" ry="140" fill="#000" opacity=".28"/><path d="M560 820 690 490 1220 490 1360 820Z" fill="#1a3543"/><path d="M690 490 840 320 1100 320 1220 490Z" fill="'+hi+'" opacity=".9"/><rect x="820" y="180" width="280" height="520" rx="55" fill="#e9f0ef"/><rect x="850" y="210" width="220" height="450" rx="40" fill="#15232e"/><path d="M880 300Q960 230 1040 300" fill="none" stroke="'+hi+'" stroke-width="16"/>';
 }else if(key==='tutorial'){
  art='<rect x="260" y="180" width="1400" height="700" rx="42" fill="#102036" stroke="'+hi+'" stroke-width="6"/><path d="M370 320H1530M370 410H1260M370 500H1460M370 590H1120M370 680H1390" stroke="#6a879d" stroke-width="18" stroke-linecap="round" opacity=".7"/><circle cx="450" cy="320" r="34" fill="'+hi+'"/><circle cx="450" cy="500" r="34" fill="'+sun+'"/><circle cx="450" cy="680" r="34" fill="#7dc8b2"/><path d="M1450 720 1540 810 1450 900" fill="none" stroke="'+hi+'" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>';
 }else if(key==='podcast'){
  art='<circle cx="960" cy="460" r="340" fill="'+hi+'" opacity=".13"/><circle cx="960" cy="460" r="250" fill="none" stroke="'+hi+'" stroke-width="12" opacity=".7"/><rect x="835" y="180" width="250" height="470" rx="125" fill="#d5d9e2"/><rect x="875" y="220" width="170" height="340" rx="85" fill="#253044"/><path d="M720 450Q720 730 960 730Q1200 730 1200 450" fill="none" stroke="'+sun+'" stroke-width="30"/><path d="M960 730V850M820 850H1100" stroke="#e8d9eb" stroke-width="24" stroke-linecap="round"/>';
 }else if(key==='social'){
  art='<circle cx="1450" cy="350" r="330" fill="'+hi+'" opacity=".6"/><circle cx="460" cy="730" r="420" fill="'+sun+'" opacity=".23"/><path d="M0 830Q420 410 850 830T1920 730V1080H0Z" fill="#15182e" opacity=".65"/><path d="M0 950Q430 650 850 950T1920 880" stroke="#fff" stroke-width="10" fill="none" opacity=".2"/><circle cx="960" cy="450" r="180" fill="none" stroke="#fff" stroke-width="8" opacity=".4"/>';
 }else{
  art=stars+'<circle cx="1460" cy="310" r="118" fill="'+sun+'" opacity=".96"/><path d="M0 740 330 390 610 690 890 320 1290 750 1600 400 1920 730V1080H0Z" fill="'+mid+'"/><path d="M0 850 390 570 720 860 1080 520 1480 880 1770 610 1920 770V1080H0Z" fill="#0b182c"/><path d="M0 940Q460 790 910 930T1920 880V1080H0Z" fill="#050d1d" opacity=".85"/>';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset=".58" stop-color="'+mid+'"/><stop offset="1" stop-color="'+sun+'"/></linearGradient><radialGradient id="glow"><stop stop-color="'+hi+'" stop-opacity=".75"/><stop offset="1" stop-color="'+hi+'" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#sky)"/><circle cx="960" cy="500" r="600" fill="url(#glow)" opacity=".3"/>'+art+'<rect y="1010" width="1920" height="70" fill="#050812" opacity=".48"/></svg>';
}
async function createTemplateSceneAsset(key,index,accent){
 const svg=templateSceneSVG(key,index,accent),blob=new Blob([svg],{type:'image/svg+xml'});
 const asset={id:uid(),name:PRESETS[key].name+' · Scene '+(index+1),type:'image',size:blob.size,duration:6,blob,url:URL.createObjectURL(blob),el:null};
 makeElement(asset);if(asset.metadata)await asset.metadata;
 if(state.db){try{await dbPut('assets',{id:asset.id,name:asset.name,type:'image',size:asset.size,duration:asset.duration,blob,updatedAt:Date.now()});}catch(error){console.warn('[VibeEdit Beta Version] template asset local save failed',error);}}
 appendAsset(asset,false);return asset;
}
function chooseTemplate(key){
 const p=PRESETS[key];if(!p)return;
 showEditor({loading:false});state.templateDraft=key;
 $$('[data-template]').forEach(button=>button.classList.toggle('selected',button.dataset.template===key));
 $('#templateSetupName').textContent=p.name+' · Adjust';
 $('#templateFormat').value=p.ratio;
 $('#templateTitle').value=p.title;
 $('#templateSubtitle').value=p.subtitle;
 $('#templateAccent').value=({cinematic:'#d89e89',social:'#ff8fbc',product:'#a2e7db',tutorial:'#7ccef2',podcast:'#edaa85',travel:'#f7c5a2'})[key];
 $('#templateSceneLength').value='4.5';$('#templateTransition').value='crossfade';
 $('#templateSetup').hidden=false;$('#templateModal').hidden=false;
 $('#templatePreviewTitle').textContent=p.title;
 previewTemplateDraft();
 $('#templateSetup').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function previewTemplateDraft(){
 const key=state.templateDraft,p=PRESETS[key];if(!p)return;
 const title=$('#templateTitle').value.trim()||p.title,accent=$('#templateAccent').value;
 $('#templatePreviewTitle').textContent=title;
 const scene=templateSceneSVG(key,0,accent);
 $('#templatePreviewStage').style.backgroundImage='linear-gradient(0deg,#06081188,#06081100 70%),url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(scene)+'")';
 $('#templatePreviewStage').style.backgroundSize='cover';$('#templatePreviewStage').style.backgroundPosition='center';
 toast('Template preview updated. Adjust the fields, then create your sequence.');
}
async function applyTemplate(key,config={}){
 const p=PRESETS[key];if(!p)return;
 pausePlayback();
 const settings={
  ratio:config.ratio||$('#templateFormat')?.value||p.ratio,
  title:config.title??$('#templateTitle')?.value??p.title,
  subtitle:config.subtitle??$('#templateSubtitle')?.value??p.subtitle,
  accent:config.accent||$('#templateAccent')?.value||'#9a74ef',
  sceneLength:clamp(config.sceneLength||Number($('#templateSceneLength')?.value)||4.5,3,10),
  transition:config.transition||$('#templateTransition')?.value||'crossfade'
 };
 state.assets.forEach(asset=>{if(asset.url)URL.revokeObjectURL(asset.url);});
 state.projectId=uid();state.projectName=p.name;state.ratio=settings.ratio;state.backgroundColor=p.background;state.backgroundMode='color';state.backgroundAssetId='';
 state.clips=[];state.assets=[];state.playhead=0;state.selectedId=null;
 $('#mediaList').innerHTML='';$('#mediaCount').textContent='00';
 $('#projectName').value=p.name;$('#aspectRatio').value=settings.ratio;$('#backgroundColor').value=p.background;
 try{
  const scenes=await Promise.all([0,1,2].map(index=>createTemplateSceneAsset(key,index,settings.accent)));
  const clipLength=settings.sceneLength,overlap=Math.min(.65,clipLength*.16),starts=[0,clipLength-overlap,(clipLength-overlap)*2];
  const transitionMap={crossfade:'crossfade',wipe:'wipe',zoom:'zoom','slide-left':'slide-left','slide-right':'slide-right'};
  scenes.forEach((asset,index)=>{
   const clip=clipDefault(asset,'video',starts[index]);clip.duration=clipLength;clip.fit='cover';clip.scale=1;
   clip.transitionIn=index===0?'none':(transitionMap[settings.transition]||'crossfade');clip.transitionDuration=overlap;
   clip.fadeIn=0;clip.fadeOut=0;clip.templateScene=index+1;
   state.clips.push(clip);
  });
  const title=clipDefaultText(settings.title,settings.subtitle);title.start=0;title.duration=Math.max(2.2,clipLength-overlap*.7);
  title.fontFamily='Inter';title.fontSize=settings.ratio==='portrait'?62:86;title.textY=47;title.textEffect='shadow';title.animation='slide-up';title.animationDuration=.7;title.strokeWidth=1.5;title.strokeColor='#15101e';title.shadowBlur=22;
  const chapter=clipDefaultText('SCENE 02',p.name.toUpperCase());chapter.start=starts[1]+.3;chapter.duration=clipLength-overlap*.6;chapter.fontSize=settings.ratio==='portrait'?40:54;chapter.textY=82;chapter.animation='fade';chapter.animationDuration=.55;chapter.textEffect='panel';chapter.backgroundOpacity=52;chapter.textBackground='#070b14';
  const outro=clipDefaultText('THE STORY CONTINUES','MADE WITH VIBEEDIT BETA VERSION');outro.start=starts[2]+.25;outro.duration=clipLength-overlap*.25;outro.fontSize=settings.ratio==='portrait'?49:66;outro.textY=50;outro.animation='zoom';outro.animationDuration=.8;outro.textEffect='shadow';outro.textColor='#ffffff';
  state.clips.push(title,chapter,outro);state.selectedId=title.id;state.playhead=0;
  setCanvasSize(Number($('#previewQuality').value)||540);updateBackgroundUI();updateTimeline();renderInspector();drawFrame(0);
  const startScreen=$('#startScreen');if(startScreen)startScreen.hidden=true;$('#editorApp').hidden=false;$('#templateModal').hidden=true;$('#templateSetup').hidden=true;
  $('#previewMessage').textContent='EDITABLE TEMPLATE · 3 VISUAL SCENES · TITLES · TRANSITIONS';
  showStatus('TEMPLATE LOADED · '+p.name.toUpperCase());setToolTab('media');resetHistory();scheduleSave();
  requestAnimationFrame(()=>{setCanvasSize(Number($('#previewQuality')?.value)||540);updateTimeline();drawFrame(0);});
  toast(p.name+' loaded with three editable scenes, text layers and transitions.');
 }catch(error){console.error('[VibeEdit Beta Version template]',error);toast('Template could not be created: '+(error.message||'unknown error'));}
}
function clipDefaultText(text,subtitle){return{id:uid(),assetId:null,track:'text',start:0,duration:8,inPoint:0,volume:1,muted:false,speed:1,opacity:1,text,subtitle,fontSize:70,fontFamily:'Arial',textColor:'#ffffff',subtitleColor:'#e0e5e5',outline:true,bold:true,italic:false,textAlign:'center',textX:50,textY:50,textEffect:'shadow',textPosition:'center',fadeIn:.4,fadeOut:.4};}
async function openProjects(){
 if(!state.db){toast('Local project storage is unavailable.');return;}
 const rows=await dbAll('projects');const host=$('#projectList');host.innerHTML='';
 if(!rows.length){host.innerHTML='<div class="inspector-empty"><strong>No saved projects yet</strong><small>Save a project to see it here.</small></div>';}
 rows.sort((a,b)=>b.updatedAt-a.updatedAt).forEach(p=>{const row=document.createElement('div');row.className='project-row';row.innerHTML='<div><strong>'+txt(p.name)+'</strong><small>'+new Date(p.updatedAt).toLocaleString()+' · '+p.clips.length+' clips</small></div><button type="button" data-open-project="'+p.id+'">Open</button>';host.appendChild(row);});
 $('#projectModal').hidden=false;
}
function downloadJSON(obj,name){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
function exportProjectRecipe(){downloadJSON({format:'vibeedit-project-recipe-v1',project:projectRecord(),notice:'This project recipe contains edit decisions and media references, not the original media files. Keep your source media files or save the project in this browser.'},(state.projectName||'vibeedit-project').replace(/[^a-z0-9_-]+/gi,'-')+'.vibeedit');}
function mediaToSourceTime(clip,t){return clamp(clip.inPoint+Math.max(0,t-clip.start)*clamp(clip.speed||1,.25,3),0,Math.max(.1,(assetById(clip.assetId)?.duration||999999)-.02));}
async function exportVideo(){
 if(!state.clips.length||state.exporting)return;
 if(!canvas.captureStream||!window.MediaRecorder){toast('This browser does not support in-browser video export.');return;}
 const duration=totalDuration();if(!duration){toast('Add clips to the timeline before exporting.');return;}
 if(duration>1800&&!confirm('This project is longer than 30 minutes. Export time and file size may be large. Continue?'))return;
 if(duration>=900&&!window.showSaveFilePicker&&!confirm('This is a long export and this browser will hold video chunks in memory. It may run out of memory on mobile. Continue only if your device has plenty of free memory?'))return;
 if(duration>=900)toast('Long export: keep this tab open, keep the device awake and use a plugged-in device.');
 let writer=null;
 const requestedFormat=$('#exportFormat')?.value||'auto';
 const webmCandidates=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
 const mp4Candidates=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4'];
 const candidates=requestedFormat==='webm'?webmCandidates:requestedFormat==='mp4'?mp4Candidates:[...webmCandidates,...mp4Candidates];
 const mime=candidates.find(m=>MediaRecorder.isTypeSupported(m));if(!mime){toast(requestedFormat.toUpperCase()+' export is not supported in this browser. Choose Auto or another format.');return;}
 if(window.showSaveFilePicker){
  try{const isMp4=mime.includes('mp4'),ext=isMp4?'.mp4':'.webm',type=isMp4?'video/mp4':'video/webm';const handle=await window.showSaveFilePicker({suggestedName:(state.projectName||'vibeedit-export')+ext,types:[{description:isMp4?'MP4 video':'WebM video',[type]:[ext]}]});writer=await handle.createWritable();}
  catch(e){if(e.name==='AbortError')return;toast('Direct file saving unavailable. Using browser download fallback.');}
 }
 state.exporting=true;state.exportCancelled=false;state.fileWriter=writer;state.writeChain=Promise.resolve();$('#exportOverlay').hidden=false;$('#exportProgress').style.width='0%';$('#exportPercent').textContent='0%';$('#exportMessage').textContent=duration>1800?'Long project · rendering in real time. Please keep this tab open.':'Preparing the render…';$('#exportButton').disabled=true;
 pausePlayback();state.playhead=0;
 for(const a of state.assets)if(a.type==='video'||a.type==='audio')await ensureAudioGraph(a);
 try{if(state.audioContext&&state.audioContext.state==='suspended')await state.audioContext.resume();}catch(_){}
 const exportLevel=Number($('#exportQuality').value)||720;
 if(exportLevel===2160&&window.matchMedia('(max-width: 700px)').matches&&!confirm('4K export is very demanding on mobile devices. Continue anyway?')){
  if(writer)await writer.abort();
  state.exporting=false;state.fileWriter=null;state.recorder=null;
  $('#exportOverlay').hidden=true;$('#exportButton').disabled=state.clips.length===0;
  setCanvasSize(Number($('#previewQuality').value)||540);updateTimeline();
  return;
 }
 setCanvasSize(exportLevel);
 if(state.audioContext){if(state.audioDestination){try{state.masterGain.disconnect(state.audioDestination);}catch(_){}}state.audioDestination=state.audioContext.createMediaStreamDestination();state.masterGain.connect(state.audioDestination);}
 const fps=clamp(state.fps,24,60),stream=canvas.captureStream(fps);
 if(state.audioDestination)state.audioDestination.stream.getAudioTracks().forEach(track=>stream.addTrack(track));
 const bitrates={720:1800000,1080:3600000,2160:12000000},qualityFactor=({standard:.68,high:1,maximum:1.32})[$('#exportBitrate')?.value||'high']||1;let recorder;try{recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:Math.round((bitrates[exportLevel]||1800000)*qualityFactor),audioBitsPerSecond:qualityFactor>1?256000:160000});}catch(e){recorder=new MediaRecorder(stream);}
 state.recorder=recorder;const chunks=[];
 recorder.ondataavailable=event=>{
  if(!event.data||!event.data.size)return;
  if(state.fileWriter)state.writeChain=state.writeChain.then(()=>state.fileWriter.write(event.data)).catch(err=>{console.error(err);state.exportCancelled=true;});
  else chunks.push(event.data);
 };
 const finish=async()=>{
  cancelAnimationFrame(state.raf);syncMedia(state.playhead,false);
  try{
   await state.writeChain;
   if(state.fileWriter){if(state.exportCancelled)await state.fileWriter.abort();else await state.fileWriter.close();}
   else if(!state.exportCancelled){const blob=new Blob(chunks,{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(state.projectName||'vibeedit-export').replace(/[^a-z0-9_-]+/gi,'-')+(mime.includes('mp4')?'.mp4':'.webm');a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  }catch(e){console.error(e);toast('Export could not be saved: '+e.message);}
  stream.getTracks().forEach(t=>t.stop());state.audioDestination?.stream.getTracks().forEach(t=>t.stop());state.recorder=null;state.fileWriter=null;state.exporting=false;$('#exportOverlay').hidden=true;$('#exportButton').disabled=state.clips.length===0;state.playhead=0;setCanvasSize(Number($('#previewQuality').value)||540);drawFrame(0);updateTimeline();
  showStatus(state.exportCancelled?'EXPORT CANCELLED':'EXPORT FINISHED');toast(state.exportCancelled?'Export cancelled':'Export complete');
 };
 recorder.onstop=finish;recorder.onerror=()=>{state.exportCancelled=true;state.recorder?.stop();};
 state.lastTick=0;state.playhead=0;syncMedia(0,true);recorder.start(1000);state.playing=true;
 const render=now=>{
  if(!state.exporting)return;if(!state.lastTick)state.lastTick=now;
  const dt=Math.min(.08,(now-state.lastTick)/1000);state.lastTick=now;state.playhead+=dt;
  syncMedia(state.playhead,true);drawFrame(state.playhead);
  const percent=clamp(state.playhead/duration*100,0,100);$('#exportProgress').style.width=percent+'%';$('#exportPercent').textContent=Math.floor(percent)+'%';$('#exportMessage').textContent=fmt(state.playhead)+' / '+fmt(duration)+' · '+Math.ceil(duration-state.playhead)+' seconds remaining';
  if(state.playhead>=duration){state.playing=false;state.exporting=false;recorder.stop();return;}
  state.raf=requestAnimationFrame(render);
 };
 state.raf=requestAnimationFrame(render);
}
function cancelExport(){state.exportCancelled=true;state.playing=false;cancelAnimationFrame(state.raf);if(state.recorder&&state.recorder.state!=='inactive')state.recorder.stop();else{$('#exportOverlay').hidden=true;state.exporting=false;}}
function setOnline(){const online=navigator.onLine;$('#offlineStatus').textContent=online?'ONLINE / OFFLINE READY':'OFFLINE MODE';$('#offlineStatus').classList.toggle('offline',!online);$('#offlineStatus').classList.toggle('online',online);}
function registerPWA(){
 if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(()=>{$('#storageStatus').textContent='OFFLINE APP CACHED';}).catch(()=>{$('#storageStatus').textContent='OFFLINE CACHE NOT AVAILABLE';});
}
function mobilePanels(){
 const activate=b=>{
  $$('.mobile-tab').forEach(x=>x.classList.toggle('active',x===b));
  const target=b.dataset.mobilePanel;
  ['mediaPanel','timelinePanel','inspectorPanel'].forEach(id=>$('#'+id).classList.toggle('mobile-hidden',id!==target));
  if(target==='timelinePanel')$('#timelinePanel').scrollIntoView({block:'nearest'});
 };
 $$('.mobile-tab').forEach(b=>b.addEventListener('click',()=>activate(b)));
 if(window.matchMedia('(max-width: 620px)').matches){const initial=$('.mobile-tab.active')||$('.mobile-tab');if(initial)activate(initial);}
}

function updatePreviewSelection(){
 const box=$('#previewSelection');if(!box)return;
 const raw=selectedClip(),c=raw?{...raw,...keyframeValuesAt(raw,state.playhead)}:null;
 if(!c||state.playhead<c.start||state.playhead>=c.start+c.duration||(c.track!=='text'&&!isVisual(assetById(c.assetId)))){box.hidden=true;return;}
 const isText=c.track==='text',x=isText?(c.textX??50):(c.positionX??50),y=isText?(c.textY??50):(c.positionY??50);
 let w=82,h=25;
 if(!isText){const a=assetById(c.assetId),d=dimensions(a?.el);if(d){let base=c.fit==='contain'?Math.min(canvas.width/d.w,canvas.height/d.h):Math.max(canvas.width/d.w,canvas.height/d.h);base*=clamp(c.scale||1,.2,5);w=clamp(d.w*base/canvas.width*100,10,100);h=clamp(d.h*base/canvas.height*100,8,100);}else{w=60;h=60;}}
 box.hidden=false;box.style.left=x+'%';box.style.top=y+'%';box.style.width=w+'%';box.style.height=h+'%';box.style.transform='translate(-50%,-50%)';
}
function motionPathKeys(clip){
 return clip?.track==='text'?['textX','textY']:['positionX','positionY'];
}
function motionPathPoints(clip){
 const keys=motionPathKeys(clip);
 return clipKeyframes(clip).map(frame=>({
  frame,
  x:clamp(Number(frame.values?.[keys[0]]??clip[keys[0]]??50),0,100),
  y:clamp(Number(frame.values?.[keys[1]]??clip[keys[1]]??50),0,100)
 }));
}
function updateMotionPathOverlay(){
 const svg=$('#motionPathOverlay');if(!svg)return;
 const clip=selectedClip(),frames=clip?clipKeyframes(clip):[];
 const visible=!!clip&&state.motionPathClipId===clip.id&&!!keyframeType(clip)&&frames.length>=2;
 svg.toggleAttribute('hidden',!visible);
 const line=svg.querySelector('[data-motion-path-line]'),group=svg.querySelector('[data-motion-path-points]'),current=svg.querySelector('[data-motion-current]');
 if(!visible){if(line)line.setAttribute('d','');if(group)group.innerHTML='';svg.dataset.motionPathSignature='';if(current)current.hidden=true;return;}
 const points=motionPathPoints(clip);
 const signature=clip.id+'|'+points.map(point=>point.frame.id+':'+point.x.toFixed(2)+','+point.y.toFixed(2)).join('|');
 if(svg.dataset.motionPathSignature!==signature){
  const path=points.map((point,index)=>(index?'L':'M')+point.x.toFixed(2)+' '+point.y.toFixed(2)).join(' ');
  if(line)line.setAttribute('d',path);
  if(group)group.innerHTML=points.map((point,index)=>
   '<g class="motion-path-node">'+
    '<circle class="motion-path-point" data-motion-point="'+txt(point.frame.id)+'" data-keyframe-time="'+point.frame.time+'" cx="'+point.x.toFixed(2)+'" cy="'+point.y.toFixed(2)+'" r="1.45" tabindex="0" role="slider" aria-label="Motion path keyframe '+(index+1)+' at '+fmt(point.frame.time)+'"/>'+
    '<text class="motion-path-number" x="'+point.x.toFixed(2)+'" y="'+point.y.toFixed(2)+'">'+(index+1)+'</text>'+
   '</g>'
  ).join('');
  svg.dataset.motionPathSignature=signature;
 }
 if(current){
  const isInside=state.playhead>=clip.start-.001&&state.playhead<=clip.start+clip.duration+.001;
  const animated=keyframeValuesAt(clip,state.playhead),keys=motionPathKeys(clip);
  const currentVisible=isInside&&Number.isFinite(Number(animated[keys[0]]))&&Number.isFinite(Number(animated[keys[1]]));
  current.toggleAttribute('hidden',!currentVisible);
  if(currentVisible){current.setAttribute('cx',clamp(animated[keys[0]],0,100));current.setAttribute('cy',clamp(animated[keys[1]],0,100));}
 }
}
function startMotionPathDrag(event){
 if(event.button!==0||state.exporting)return;
 const point=event.target.closest?.('[data-motion-point]');if(!point)return;
 const clip=selectedClip();if(!clip||state.motionPathClipId!==clip.id)return;
 const frame=clip.keyframes?.find(item=>item.id===point.dataset.motionPoint);if(!frame)return;
 const svg=$('#motionPathOverlay');if(!svg)return;
 const pointerId=event.pointerId;
 state.motionPathDrag={clipId:clip.id,frameId:frame.id,pointerId,svg};
 try{svg.setPointerCapture(pointerId);}catch(_){}
 event.preventDefault();
}
function moveMotionPathDrag(event){
 const drag=state.motionPathDrag;if(!drag||event.pointerId!==drag.pointerId)return;
 const clip=state.clips.find(item=>item.id===drag.clipId),frame=clip?.keyframes?.find(item=>item.id===drag.frameId);
 if(!clip||!frame)return;
 const rect=drag.svg.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const x=clamp((event.clientX-rect.left)/rect.width*100,0,100),y=clamp((event.clientY-rect.top)/rect.height*100,0,100);
 const keys=motionPathKeys(clip);
 if(!frame.values)frame.values={};
 frame.values[keys[0]]=Math.round(x*100)/100;
 frame.values[keys[1]]=Math.round(y*100)/100;
 drawFrame(state.playhead);
}
function endMotionPathDrag(event){
 const drag=state.motionPathDrag;if(!drag||(event?.pointerId!=null&&event.pointerId!==drag.pointerId))return;
 state.motionPathDrag=null;
 try{if(drag.svg.hasPointerCapture(drag.pointerId))drag.svg.releasePointerCapture(drag.pointerId);}catch(_){}
 updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
 toast('Motion path point updated.');
}
function hitTestPreview(event){
 const rect=canvas.getBoundingClientRect();
 if(!rect.width||!rect.height)return null;
 const px=clamp((event.clientX-rect.left)/rect.width,0,1)*canvas.width;
 const py=clamp((event.clientY-rect.top)/rect.height,0,1)*canvas.height;
 const active=activeClips(state.playhead);
 for(const clip of [...active].reverse()){
  if(clip.track!=='text')continue;
  const size=clamp(clip.fontSize||64,12,260)*canvas.width/960;
  ctx.save();ctx.font=(clip.italic?'italic ':'')+(clip.bold===false?'500':'800')+' '+size+'px "'+(clip.fontFamily||'Arial')+'"';
  const title=String(clip.text||''),subtitle=String(clip.subtitle||'');
  const textWidth=Math.max(ctx.measureText(title).width,ctx.measureText(subtitle).width*.9)+Math.abs(Number(clip.letterSpacing)||0)*title.length;
  ctx.restore();
  const cx=canvas.width*(clip.textX??50)/100,cy=canvas.height*(clip.textY??50)/100;
  if(Math.abs(px-cx)<=Math.max(textWidth*.58,canvas.width*.08)&&Math.abs(py-cy)<=size*.95)return clip;
 }
 for(const clip of [...active].reverse()){
  if((clip.track==='overlay'||clip.track==='video')&&isVisual(assetById(clip.assetId)))return clip;
 }
 return null;
}
function beginInlineTextEdit(event){
 if(state.exporting)return;
 const hit=hitTestPreview(event);
 if(!hit||hit.track!=='text')return;
 if(hit.id!==state.selectedId)selectClip(hit.id);
 const editor=$('#previewTextEditor'),stageRect=$('#previewStage').getBoundingClientRect();
 state.inlineEditingId=hit.id;editor.hidden=false;editor.textContent=hit.text||'';
 editor.style.left=(hit.textX??50)+'%';editor.style.top=(hit.textY??50)+'%';
 editor.style.color=hit.textColor||'#fff';editor.style.fontFamily='"'+(hit.fontFamily||'Arial')+'"';
 editor.style.fontSize=Math.max(14,(hit.fontSize||64)*stageRect.width/canvas.width)+'px';
 editor.style.fontWeight=hit.bold===false?'500':'800';editor.style.fontStyle=hit.italic?'italic':'normal';
 editor.style.textAlign=hit.textAlign||'center';
 editor.style.width=Math.min(88,Math.max(35,(String(hit.text||'').length*(hit.fontSize||64)*.62/canvas.width*100)+16))+'%';
 editor.style.textShadow=hit.textEffect==='glow'?'0 0 18px '+(hit.textColor||'#fff'):'0 2px 10px #000';
 editor.focus();
 try{const range=document.createRange();range.selectNodeContents(editor);range.collapse(false);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}catch(_){}
 editor.oninput=()=>{const clip=state.clips.find(c=>c.id===state.inlineEditingId);if(!clip)return;clip.text=editor.innerText.replace(/\n$/,'');drawFrame(state.playhead);updateTimeline();};
 editor.onkeydown=e=>{if(e.key==='Escape'||(e.key==='Enter'&&!e.shiftKey)){e.preventDefault();editor.blur();}};
 editor.onblur=()=>{
  const clip=state.clips.find(c=>c.id===state.inlineEditingId);
  if(clip)clip.text=editor.innerText.replace(/\n$/,'');
  editor.hidden=true;state.inlineEditingId=null;renderInspector();updateTimeline();drawFrame(state.playhead);scheduleSave();
 };
}
function startCanvasDrag(event){
 if(state.exporting||event.button!==0||state.inlineEditingId)return;
 const hit=hitTestPreview(event);if(hit&&hit.id!==state.selectedId)selectClip(hit.id);
 const c=selectedClip();if(!c||state.playhead<c.start||state.playhead>=c.start+c.duration)return;
 if(c.track!=='text'&&!isVisual(assetById(c.assetId)))return;
 const isText=c.track==='text';
 const animated=keyframeValuesAt(c,state.playhead);
 state.canvasDrag={id:c.id,startX:event.clientX,startY:event.clientY,originX:isText?(animated.textX??c.textX??50):(animated.positionX??c.positionX??50),originY:isText?(animated.textY??c.textY??50):(animated.positionY??c.positionY??50),isText};
 canvas.setPointerCapture?.(event.pointerId);event.preventDefault();
}
function moveCanvasDrag(event){
 const drag=state.canvasDrag;if(!drag)return;
 const c=state.clips.find(x=>x.id===drag.id);if(!c){state.canvasDrag=null;return;}
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const x=clamp(drag.originX+(event.clientX-drag.startX)/rect.width*100,0,100);
 const y=clamp(drag.originY+(event.clientY-drag.startY)/rect.height*100,0,100);
 if(drag.isText){setClipPropertyAtPlayhead(c,'textX',x);setClipPropertyAtPlayhead(c,'textY',y);}else{setClipPropertyAtPlayhead(c,'positionX',x);setClipPropertyAtPlayhead(c,'positionY',y);}
 const host=$('#inspectorContent');const px=host.querySelector('[data-prop="'+(drag.isText?'textX':'positionX')+'"]');const py=host.querySelector('[data-prop="'+(drag.isText?'textY':'positionY')+'"]');
 if(px)px.value=Math.round(x);if(py)py.value=Math.round(y);
 drawFrame(state.playhead);scheduleSave();
}
function endCanvasDrag(){if(state.canvasDrag){state.canvasDrag=null;scheduleSave();}}
function applyPlatformPreset(key){
 const presets={
  youtube:{ratio:'landscape',background:'#101010',hint:'YouTube · 1920 × 1080 · 16:9 landscape.'},
  shorts:{ratio:'portrait',background:'#080808',hint:'YouTube Shorts · 1080 × 1920 · 9:16 vertical.'},
  instagram:{ratio:'portrait',background:'#111111',hint:'Instagram Reels · 1080 × 1920 · 9:16 vertical.'},
  instagram45:{ratio:'ratio45',background:'#111111',hint:'Instagram feed · 1080 × 1350 · 4:5 portrait.'},
  tiktok:{ratio:'portrait',background:'#080808',hint:'TikTok · 1080 × 1920 · 9:16 vertical.'},
  feed:{ratio:'square',background:'#f1f1f1',hint:'Square feed post · 1080 × 1080 · 1:1.'}
 };
 const p=presets[key];if(!p)return;
 state.ratio=p.ratio;state.backgroundColor=p.background;state.backgroundMode='color';
 $('#aspectRatio').value=p.ratio;$('#backgroundMode').value='color';$('#backgroundColor').value=p.background;
 setCanvasSize(Number($('#previewQuality').value)||540);$$('[data-platform]').forEach(b=>b.classList.toggle('active',b.dataset.platform===key));
 $$('[data-crop-ratio]').forEach(b=>b.classList.toggle('active',b.dataset.cropRatio===p.ratio));
 $('#platformHint').textContent=p.hint;drawFrame(state.playhead);scheduleSave();
}
function revealEditorNow(){
 const loader=$('#editorLoadingScreen'),app=$('#editorApp');
 if(loader)loader.hidden=true;
 if(app){app.hidden=false;app.style.display='flex';}
 document.body.classList.remove('vibeedit-intro-open','vibeedit-loading-open');
 document.body.classList.add('vibeedit-editor-open');
 try{setToolTab('media');showStatus('EDITOR READY · IMPORT MEDIA TO BEGIN');}
 catch(error){console.error('[VibeEdit Beta Version] editor initialization failed',error);showStatus('EDITOR OPENED · INITIALIZATION ERROR — CHECK CONSOLE');}
 requestAnimationFrame(()=>{try{setCanvasSize(Number($('#previewQuality')?.value)||540);updateTimeline();drawFrame(state.playhead||0);}catch(error){console.error('[VibeEdit Beta Version] editor view refresh failed',error);}});
}
function showEditor(options={}){
 const loader=$('#editorLoadingScreen'),intro=$('#startScreen'),app=$('#editorApp');
 if(options.loading===false){
  if(editorLoadingTimer!==null){clearTimeout(editorLoadingTimer);editorLoadingTimer=null;}
  revealEditorNow();return;
 }
 if(loader&&!loader.hidden&&editorLoadingTimer!==null)return;
 if(intro)intro.hidden=true;
 if(app)app.hidden=true;
 document.body.classList.remove('vibeedit-intro-open','vibeedit-editor-open');
 document.body.classList.add('vibeedit-loading-open');
 if(loader){
  const image=loader.querySelector('img');
  loader.hidden=false;
  if(image){image.style.animation='none';void image.offsetWidth;image.style.animation='';}
 }
 if(editorLoadingTimer!==null)clearTimeout(editorLoadingTimer);
 editorLoadingTimer=window.setTimeout(()=>{editorLoadingTimer=null;revealEditorNow();},10000);
}
function openStartMediaPicker(){
 const input=$('#startMediaInput');
 showEditor({loading:false});
 if(!input)return;
 input.value='';
 try{
  if(typeof input.showPicker==='function')input.showPicker();
  else input.click();
 }catch(error){input.click();}
}
function wireStartScreenActions(){
 const browse=$('#startTemplatesButton'),back=$('#backToChoices'),input=$('#startMediaInput');
 if($('#startImportMediaButton'))$('#startImportMediaButton').addEventListener('click',openStartMediaPicker);
 if(input)input.addEventListener('change',event=>{if(event.target.files&&event.target.files.length)importFiles(event.target.files);});
 if(browse)browse.addEventListener('click',()=>{
  const choices=$('.start-choice-grid'),grid=$('#startTemplateGrid');
  if(choices)choices.hidden=true;if(grid){grid.hidden=false;grid.scrollIntoView({block:'nearest',behavior:'smooth'});}
 });
 if(back)back.addEventListener('click',()=>{
  const choices=$('.start-choice-grid'),grid=$('#startTemplateGrid');
  if(grid)grid.hidden=true;if(choices)choices.hidden=false;
 });
 $$('[data-start-template]').forEach(button=>button.addEventListener('click',()=>chooseTemplate(button.dataset.startTemplate)));
}

function wireIntroEffects(){
 const screen=$('#startScreen');
 if(!screen||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 screen.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  const rect=screen.getBoundingClientRect();
  const nx=(event.clientX-rect.left)/Math.max(1,rect.width)-.5;
  const ny=(event.clientY-rect.top)/Math.max(1,rect.height)-.5;
  screen.style.setProperty('--intro-x',(nx*-10).toFixed(1)+'px');
  screen.style.setProperty('--intro-y',(ny*-7).toFixed(1)+'px');
  screen.style.setProperty('--intro-art-x',(nx*8).toFixed(1)+'px');
  screen.style.setProperty('--intro-art-y',(ny*7).toFixed(1)+'px');
 });
 screen.addEventListener('pointerleave',()=>{
  ['--intro-x','--intro-y','--intro-art-x','--intro-art-y'].forEach(key=>screen.style.removeProperty(key));
 });
}
function wireStudioEnhancements(){
 const setTheme=theme=>{
  const allowed=['dark','light','sky-blue','green-light'],next=allowed.includes(theme)?theme:'dark';
  document.documentElement.dataset.theme=next;$('#themeToggleButton').value=next;
  $('#themeToggleButton').setAttribute('aria-label','Choose VibeEdit Beta Version colour theme');
  const colors={'dark':'#172433','light':'#f4f7fb','sky-blue':'#0b1d33','green-light':'#eaf4eb'};
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=colors[next];
 };
 $('#toolRail')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-rail-tool]');if(!button)return;
  const tool=button.dataset.railTool;
  setRailActive(tool);
  if(tool==='media')setToolTab('media');
  else if(tool==='templates')$('#openTemplateBrowserButton').click();
  else if(tool==='text')setToolTab('text');
  else if(tool==='elements')setToolTab('media');
  else if(tool==='stickers')setToolTab('stickers');
  else if(tool==='particles')setToolTab('particles');
  else if(tool==='filter')setToolTab('effects');
  else if(tool==='audio')setToolTab('audio');
  else if(tool==='transitions')setToolTab('transitions');
  else if(tool==='effects')setToolTab('effects');
  else if(tool==='adjust')setToolTab('adjust');
  else if(tool==='export')$('#exportButton').click();
 });
 $('#toolTabs').addEventListener('click',event=>{const button=event.target.closest('[data-tool-tab]');if(button)setToolTab(button.dataset.toolTab);});
 $('#workspaceBar')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-workspace-tab]');if(button)setWorkspaceTab(button.dataset.workspaceTab);
 });
 $('#workspaceExportButton')?.addEventListener('click',()=>$('#exportButton').click());
 $('#inspectorTabs')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-inspector-tab]');if(!button)return;
  const tab=button.dataset.inspectorTab;state.inspectorTab=tab;$$('[data-inspector-tab]').forEach(b=>b.classList.toggle('active',b===button));
  if(tab==='video'){let c=selectedClip();if(!c||!isVisual(assetById(c.assetId)))c=[...activeClips(state.playhead)].reverse().find(x=>isVisual(assetById(x.assetId)));if(c)selectClip(c.id);setToolTab('media');}
  else if(tab==='audio'){let c=selectedClip();if(!c||!(c.track==='audio'||assetById(c.assetId)?.type==='audio'))c=[...state.clips].reverse().find(x=>x.track==='audio');if(c)selectClip(c.id);else setToolTab('audio');}
  else if(tab==='text'){let c=selectedClip();if(!c||c.track!=='text')c=[...state.clips].reverse().find(x=>x.track==='text');if(c)selectClip(c.id);else addTextClip();}
  else if(tab==='adjust'){let c=selectedClip();if(!c||!isVisual(assetById(c.assetId)))c=[...state.clips].reverse().find(x=>isVisual(assetById(x.assetId)));if(c)selectClip(c.id);setToolTab('effects');}
 });
 $('#templatePreviewButton')?.addEventListener('click',previewTemplateDraft);
 $('#applyTemplateButton')?.addEventListener('click',()=>{if(state.templateDraft)applyTemplate(state.templateDraft,{ratio:$('#templateFormat').value,title:$('#templateTitle').value,subtitle:$('#templateSubtitle').value,accent:$('#templateAccent').value,sceneLength:Number($('#templateSceneLength').value),transition:$('#templateTransition').value});});
 $('#closeTemplateSetup')?.addEventListener('click',()=>{$('#templateSetup').hidden=true;});
 $('#dockExportButton')?.addEventListener('click',()=>$('#exportButton').click());
 $('#dockExportFormat')?.addEventListener('change',e=>{$('#exportFormat').value=e.target.value;});
 $('#dockExportQuality')?.addEventListener('change',e=>{$('#exportQuality').value=e.target.value;});
 $('#dockFrameRate')?.addEventListener('change',e=>{$('#frameRate').value=e.target.value;state.fps=Number(e.target.value)||30;scheduleSave();});
 $('#exportFormat')?.addEventListener('change',e=>{if($('#dockExportFormat'))$('#dockExportFormat').value=e.target.value;});
 $('#exportQuality')?.addEventListener('change',e=>{if($('#dockExportQuality'))$('#dockExportQuality').value=e.target.value;});
 $('#frameRate')?.addEventListener('change',e=>{if($('#dockFrameRate'))$('#dockFrameRate').value=e.target.value;});
 
 $('#mediaSearch')?.addEventListener('input',filterMediaItems);
 $('#mediaSort')?.addEventListener('change',sortMediaItems);
 $('#toolShelf').addEventListener('click',event=>{
  const action=event.target.closest('[data-tool-action]'),textPreset=event.target.closest('[data-text-preset]'),look=event.target.closest('[data-look-preset]'),transition=event.target.closest('[data-transition-preset]'),filter=event.target.closest('[data-filter-preset]'),sticker=event.target.closest('[data-sticker]'),particle=event.target.closest('[data-particle-preset]'),category=event.target.closest('[data-sticker-category]'),particleCategory=event.target.closest('[data-particle-category]'),importStickers=event.target.closest('[data-import-stickers]'),audioAction=event.target.closest('[data-audio-dock]'),resetAdjust=event.target.closest('[data-reset-adjust]');
  if(action){
   const type=action.dataset.toolAction;
   if(type==='import'){$('#mediaInput').accept='video/*,image/*,audio/*';$('#mediaInput').click();}
   if(type==='audio'||type==='voice'){$('#mediaInput').accept='audio/*';$('#mediaInput').click();}
   if(type==='image')$('#imageInput').click();
   if(type==='colour')addColorCard();
   if(type==='template')$('#openTemplateBrowserButton').click();
  }
  if(textPreset)addTextPreset(textPreset.dataset.textPreset);
  if(audioAction){let clip=selectedClip();if(!clip||!(clip.track==='audio'||assetById(clip.assetId)?.type==='audio'))clip=[...state.clips].reverse().find(item=>item.track==='audio');if(clip){state.inspectorTab='audio';selectClip(clip.id);renderInspector();toast(audioAction.dataset.audioDock==='fade'?'Adjust Fade in and Fade out in Properties.':'Use Source in and Clip duration in Properties to set the audio range.');}else{setToolTab('audio');toast('Import or select an audio clip first.');}}
  if(resetAdjust){const clip=selectedClip();if(clip&&isVisual(assetById(clip.assetId))){Object.assign(clip,{exposure:0,contrast:100,saturation:100,warmth:0,fade:0,vignette:0,shadows:0,highlights:0});renderToolShelf('adjust');drawFrame(state.playhead);scheduleSave();toast('Clip adjustments reset.');}else toast('Select a video or image clip first.');}
  if(look)applyLookPreset(look.dataset.lookPreset);
  if(transition)applyTransitionPreset(transition.dataset.transitionPreset);if(filter)applyFilterPreset(Number(filter.dataset.filterPreset));if(sticker)addStickerClip(sticker.dataset.sticker);if(particle)addParticleEffect(particle.dataset.particlePreset);if(category)renderStickerLibrary(category.dataset.stickerCategory);if(particleCategory)renderParticleLibrary(particleCategory.dataset.particleCategory);if(importStickers)$('#stickerInput').click();
 });
 $('#toolShelf').addEventListener('change',event=>{if(event.target.id==='stickerInput'){importStickerFiles(event.target.files);event.target.value='';}});
 $('#toolShelf').addEventListener('input',event=>{
  const input=event.target.closest('[data-bottom-adjust]');if(!input)return;
  let clip=selectedClip();
  if(!clip||!isVisual(assetById(clip.assetId)))clip=[...activeClips(state.playhead)].reverse().find(item=>isVisual(assetById(item.assetId)));
  if(!clip){const hint=$('#adjustClipHint');if(hint)hint.textContent='Select a video or image clip on the timeline to enable these controls.';return;}
  state.selectedId=clip.id;
  const key=input.dataset.bottomAdjust;clip[key]=Number(input.value);
  const output=input.parentElement?.querySelector('output');if(output)output.textContent=input.value;
  drawFrame(state.playhead);scheduleSave();
 });
 setToolTab('media');
 let savedTheme='dark';try{savedTheme=localStorage.getItem('vibeedit-theme')||'dark';}catch(_){}
 setTheme(savedTheme);
 if($('#dockExportFormat'))$('#dockExportFormat').value=$('#exportFormat').value;
 if($('#dockExportQuality'))$('#dockExportQuality').value=$('#exportQuality').value;
 if($('#dockFrameRate'))$('#dockFrameRate').value=$('#frameRate').value;
 $('#themeToggleButton').addEventListener('change',event=>{const next=event.currentTarget.value;setTheme(next);try{localStorage.setItem('vibeedit-theme',next);}catch(_){}});

 $('#editorBottomDock')?.addEventListener('click',event=>{
  const filter=event.target.closest('[data-bottom-filter]');
  const particle=event.target.closest('[data-bottom-particle]');
  const audio=event.target.closest('[data-audio-dock]');
  if(filter)applyFilterPreset(Number(filter.dataset.bottomFilter));
  if(particle)addParticleEffect(particle.dataset.bottomParticle);
  if(event.target.closest('[data-open-effects]'))setToolTab('effects');
  if(event.target.closest('[data-open-particles]'))setToolTab('effects');
  if(audio){
   let clip=selectedClip();
   if(!clip||!(clip.track==='audio'||assetById(clip.assetId)?.type==='audio'))clip=[...state.clips].reverse().find(item=>item.track==='audio');
   if(clip){state.inspectorTab='audio';selectClip(clip.id);renderInspector();}
   else setToolTab('audio');
   toast(audio.dataset.audioDock==='fade'?'Adjust audio Fade in and Fade out in Properties.':'Use source in-point and clip duration in Properties to trim or crop audio.');
  }
 });
 $('#editorBottomDock')?.addEventListener('input',event=>{
  const input=event.target.closest('[data-bottom-adjust]');if(!input)return;
  let clip=selectedClip();
  if(!clip||!isVisual(assetById(clip.assetId)))clip=[...activeClips(state.playhead)].reverse().find(item=>isVisual(assetById(item.assetId)));
  if(!clip){toast('Select a video or image clip before adjusting.');return;}
  const key=input.dataset.bottomAdjust;clip[key]=Number(input.value);
  const output=input.parentElement?.querySelector('output');if(output)output.textContent=input.value;
  drawFrame(state.playhead);scheduleSave();
 });
 $('#editorToolStrip')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-editor-tool]');if(!button)return;
  const action=button.dataset.editorTool;
  if(action==='crop'){const c=selectedClip(),a=c?assetById(c.assetId):null;if(c&&isVisual(a)){c.fit='cover';c.scale=1;renderInspector();drawFrame(state.playhead);}$('#projectSettings')?.scrollIntoView({block:'nearest',behavior:'smooth'});toast('Select a crop ratio, then adjust zoom and position in Properties.');}
  else if(action==='resize'){$('#aspectRatio').focus();toast('Choose a frame size in the format selector.');}
  else if(action==='replace')$('#replaceMediaInput').click();
  else if(action==='split')splitSelected();
  else if(action==='trim'){renderInspector();$('#inspectorPanel').scrollIntoView({block:'nearest',behavior:'smooth'});}
  else if(action==='adjust')setWorkspaceTab('color');
  else if(action==='filter')setToolTab('effects');
  else if(action==='audio')setToolTab('audio');
  else if(action==='text'){setToolTab('text');addTextClip();}
  else if(action==='sticker')addStickerClip('★');
  else if(action==='effect')setToolTab('transitions');
 });
 $('#openTemplateBrowserButton').addEventListener('click',()=>{$('#templateModal').hidden=false;});
 $('#closeTemplateBrowserButton').addEventListener('click',()=>{$('#templateModal').hidden=true;});
 $('#templateModal').addEventListener('click',e=>{if(e.target.id==='templateModal'){$('#templateModal').hidden=true;$('#templateSetup').hidden=true;}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#templateModal').hidden=true;$('#projectModal').hidden=true;}});
 $$('[data-platform]').forEach(b=>b.addEventListener('click',()=>applyPlatformPreset(b.dataset.platform)));
 $$('[data-bg-color]').forEach(b=>b.addEventListener('click',()=>{$('#backgroundColor').value=b.dataset.bgColor;$('#backgroundMode').value='color';state.backgroundColor=b.dataset.bgColor;state.backgroundMode='color';drawFrame(state.playhead);scheduleSave();}));
 $('#addImageOverlayButton').addEventListener('click',()=>$('#imageInput').click());
 $('#replaceMediaInput')?.addEventListener('change',e=>{replaceSelectedMedia(e.target.files);e.target.value='';});
 $$('[data-crop-ratio]').forEach(b=>b.addEventListener('click',()=>applyCropRatio(b.dataset.cropRatio)));
 $('#imageInput').addEventListener('change',e=>importFiles(e.target.files));
 $('#mediaList').addEventListener('dragstart',e=>{
  const item=e.target.closest('.media-item');if(!item)return;state.dragAssetId=item.dataset.assetId;
  e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('text/plain',state.dragAssetId);e.dataTransfer.setData('application/x-vibeedit-asset',state.dragAssetId);
 });
 $('#mediaList').addEventListener('dragend',()=>{state.dragAssetId=null;});
 $$('[data-track-lane]').forEach(lane=>{
  lane.addEventListener('dragover',e=>{e.preventDefault();lane.classList.add('drag-over');e.dataTransfer.dropEffect='copy';});
  lane.addEventListener('dragleave',()=>lane.classList.remove('drag-over'));
  lane.addEventListener('drop',e=>{
   e.preventDefault();lane.classList.remove('drag-over');
   if(e.dataTransfer.files?.length){importFiles(e.dataTransfer.files);return;}
   const id=e.dataTransfer.getData('application/x-vibeedit-asset')||e.dataTransfer.getData('text/plain')||state.dragAssetId;
   const asset=assetById(id);if(!asset)return;
   const rect=lane.getBoundingClientRect(),start=Math.max(0,(e.clientX-rect.left)/state.zoom);
   const target=lane.dataset.trackLane;
   const track=asset.type==='audio'?'audio':asset.type==='video'?(target==='overlay'?'overlay':'video'):'overlay';
   const clip=clipDefault(asset,track,start);
   if(asset.type==='image'){clip.fit='contain';clip.scale=1;}
   state.clips.push(clip);state.selectedId=clip.id;state.playhead=start;
   updateTimeline();renderInspector();drawFrame(state.playhead);scheduleSave();
   toast('Added '+asset.name+' to '+track.toUpperCase()+' at '+fmt(start));
  });
 });
 $('#timelineScroll').addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault();});
 $('#timelineScroll').addEventListener('drop',e=>{if(e.dataTransfer.files?.length){e.preventDefault();importFiles(e.dataTransfer.files);}});
 canvas.addEventListener('pointerdown',startCanvasDrag);
 const motionPathSvg=$('#motionPathOverlay');
 motionPathSvg?.addEventListener('pointerdown',startMotionPathDrag);
 motionPathSvg?.addEventListener('pointermove',moveMotionPathDrag);
 window.addEventListener('pointerup',endMotionPathDrag);
 window.addEventListener('pointercancel',endMotionPathDrag);
 $('#previewStage').addEventListener('dblclick',beginInlineTextEdit);
 $('#previewStage').addEventListener('dblclick',beginInlineTextEdit);
 window.addEventListener('pointermove',moveCanvasDrag);
 window.addEventListener('pointerup',endCanvasDrag);
 window.addEventListener('pointercancel',endCanvasDrag);
}

function init(){
 $('#editorApp').hidden=true;
 const loader=$('#editorLoadingScreen');
 document.body.classList.remove('vibeedit-intro-open','vibeedit-editor-open');
 if(loader)loader.hidden=true;
 wireStudioEnhancements();
 $('#undoButton').addEventListener('click',()=>applyHistory(state.historyIndex-1));
 $('#redoButton').addEventListener('click',()=>applyHistory(state.historyIndex+1));
 $('#mediaInput').addEventListener('change',e=>importFiles(e.target.files));
 $('#uploadCard').addEventListener('dragover',e=>{e.preventDefault();$('#uploadCard').classList.add('dragover');});
 $('#uploadCard').addEventListener('dragleave',()=>$('#uploadCard').classList.remove('dragover'));
 $('#uploadCard').addEventListener('drop',e=>{e.preventDefault();$('#uploadCard').classList.remove('dragover');importFiles(e.dataTransfer.files);});
 $('#mediaList').addEventListener('click',e=>{
  const add=e.target.closest('[data-media-add]'),bg=e.target.closest('[data-media-bg]');
  if(add)addAssetToTimeline(assetById(add.dataset.mediaAdd));
  if(bg){const a=assetById(bg.dataset.mediaBg);if(a&&isVisual(a)){state.backgroundAssetId=a.id;state.backgroundMode='media';updateBackgroundUI();drawFrame(state.playhead);scheduleSave();toast('Background media selected.');}}
 });
 $('#addTitleButton').addEventListener('click',()=>addTextClip());
 $('#addColorButton').addEventListener('click',addColorCard);
 $('#splitButton').addEventListener('click',splitSelected);$('#deleteButton').addEventListener('click',deleteSelected);$('#duplicateButton').addEventListener('click',duplicateSelected);$('#addMarkerButton').addEventListener('click',addTimelineMarker);
 $('#playButton').addEventListener('click',playPlayback);
 $('#stopButton').addEventListener('click',()=>{pausePlayback();state.playhead=0;syncMedia(0,false);drawFrame(0);updateTimeline();});
 $('#aspectRatio').addEventListener('change',e=>{state.ratio=e.target.value;setCanvasSize(Number($('#previewQuality').value)||540);drawFrame(state.playhead);scheduleSave();});
 $('#previewQuality').addEventListener('change',()=>{setCanvasSize(Number($('#previewQuality').value)||540);drawFrame(state.playhead);});
 $('#timelineZoom').addEventListener('input',e=>{state.zoom=Number(e.target.value);updateTimeline();});
 $('#fitTimelineButton').addEventListener('click',()=>{
  const available=Math.max(250,$('#timelineScroll').clientWidth-96);
  state.zoom=clamp(available/Math.max(30,totalDuration()+1),2,36);$('#timelineZoom').value=String(Math.round(state.zoom));updateTimeline();toast('Timeline fitted to project.');
 });
 $('#snapTimelineButton').addEventListener('click',()=>{
  state.snap=!state.snap;$('#snapTimelineButton').classList.toggle('snap-active',state.snap);$('#snapTimelineButton').setAttribute('aria-pressed',String(state.snap));
  toast(state.snap?'Timeline snapping enabled.':'Timeline snapping disabled.');
 });
 const timeline=$('#timelineScroll');
 timeline.addEventListener('pointerdown',event=>{
  if(event.button!==0||event.target.closest('.timeline-clip,.track-label,.timeline-transition-add,.timeline-transition-marker'))return;
  state.scrubbing=true;pausePlayback();timeline.setPointerCapture?.(event.pointerId);seekTimelineAt(event);
 });
 window.addEventListener('pointermove',event=>{if(state.scrubbing)seekTimelineAt(event);});
 window.addEventListener('pointerup',()=>{if(state.scrubbing){state.scrubbing=false;renderInspector();}});
 window.addEventListener('pointercancel',()=>{state.scrubbing=false;});
 $('#masterVolume').addEventListener('input',e=>{if(state.masterGain)state.masterGain.gain.value=Number(e.target.value)/100;});
 $('#fullscreenButton').addEventListener('click',()=>{const el=$('#previewStage');if(el.requestFullscreen)el.requestFullscreen().catch(()=>{});});
 $('#frameRate').addEventListener('change',e=>{state.fps=Number(e.target.value);scheduleSave();});
 $('#backgroundMode').addEventListener('change',e=>{state.backgroundMode=e.target.value;drawFrame(state.playhead);scheduleSave();});
 $('#backgroundColor').addEventListener('input',e=>{state.backgroundColor=e.target.value;drawFrame(state.playhead);scheduleSave();});
 $('#backgroundAsset').addEventListener('change',e=>{state.backgroundAssetId=e.target.value;state.backgroundMode=e.target.value?'media':'color';updateBackgroundUI();drawFrame(state.playhead);scheduleSave();});
 $('#backgroundFit')?.addEventListener('change',e=>{state.backgroundFit=e.target.value;drawFrame(state.playhead);scheduleSave();});
 $('#backgroundScale')?.addEventListener('input',e=>{state.backgroundScale=Number(e.target.value)||1;drawFrame(state.playhead);scheduleSave();});
 $('#backgroundBlur')?.addEventListener('input',e=>{state.backgroundBlur=Number(e.target.value)||0;drawFrame(state.playhead);scheduleSave();});
 $('#saveProjectButton').addEventListener('click',()=>saveProject(false));
 $('#saveProjectFileButton').addEventListener('click',exportProjectRecipe);
 $('#projectName').addEventListener('change',e=>{state.projectName=e.target.value.trim()||'Untitled project';scheduleSave();});
 $('#newProjectButton').addEventListener('click',()=>{if(state.clips.length&&!confirm('Start a new project? Save the current project first if you need it later.'))return;state.assets.forEach(a=>a.url&&URL.revokeObjectURL(a.url));state.assets=[];state.clips=[];state.markers=[];state.selectedMarkerId=null;state.selectedId=null;state.projectId=uid();state.projectName='Untitled project';state.playhead=0;state.backgroundAssetId='';state.backgroundMode='color';$('#mediaList').innerHTML='<div class="empty-media"><span>▧</span><strong>Your library is empty</strong><small>Import files or choose a template.</small></div>';$('#projectName').value=state.projectName;$('#mediaCount').textContent='00';updateBackgroundUI();refreshBackgroundOptions();updateTimeline();renderInspector();drawFrame(0);setToolTab('media');resetHistory();showStatus('NEW PROJECT');});
 $('#openProjectButton').addEventListener('click',openProjects);
 $('#closeProjects').addEventListener('click',()=>$('#projectModal').hidden=true);
 $('#projectModal').addEventListener('click',e=>{const b=e.target.closest('[data-open-project]');if(b){dbGet('projects',b.dataset.openProject).then(rec=>{if(rec){$('#projectModal').hidden=true;return createProjectFromRecord(rec);}});}});
 $('#exportButton').addEventListener('click',exportVideo);$('#cancelExport').addEventListener('click',cancelExport);
 $$('[data-template]').forEach(b=>b.addEventListener('click',()=>chooseTemplate(b.dataset.template)));
 $$('[data-add-track]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.addTrack==='text')addTextClip();else if(b.dataset.addTrack==='particle')addParticleEffect('sparkles');else $('#mediaInput').click();}));
 window.addEventListener('resize',()=>{requestAnimationFrame(()=>{setCanvasSize(Number($('#previewQuality')?.value)||540);drawFrame(state.playhead);});});
 window.addEventListener('online',setOnline);window.addEventListener('offline',setOnline);setOnline();mobilePanels();
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();state.installPrompt=e;$('#installButton').hidden=false;});
 $('#installButton').addEventListener('click',async()=>{if(!state.installPrompt)return;state.installPrompt.prompt();await state.installPrompt.userChoice;state.installPrompt=null;$('#installButton').hidden=true;});
 document.addEventListener('keydown',e=>{
  const active=document.activeElement,typing=['INPUT','TEXTAREA','SELECT'].includes(active?.tagName)||!!active?.isContentEditable,mod=e.ctrlKey||e.metaKey;
  if(mod&&e.key.toLowerCase()==='s'){e.preventDefault();saveProject(false);return;}
  if(mod&&!typing&&e.key.toLowerCase()==='z'){e.preventDefault();applyHistory(state.historyIndex+(e.shiftKey?1:-1));return;}
  if(mod&&!typing&&e.key.toLowerCase()==='y'){e.preventDefault();applyHistory(state.historyIndex+1);return;}
  if(e.key.toLowerCase()==='m'&&!typing&&!mod){e.preventDefault();addTimelineMarker();return;}
  if(e.code==='Space'&&!typing&&!state.exporting){e.preventDefault();playPlayback();}
  if(e.key==='Delete'&&!typing){if(state.selectedMarkerId)removeTimelineMarker(state.selectedMarkerId);else deleteSelected();}
 });
 showEditor();
}
async function boot(){
 init();state.db=await dbOpen();resetHistory();requestPersistentStorage();registerPWA();
 if(state.db){try{await dbAll('projects');}catch(error){console.warn('[VibeEdit Beta Version] saved project list unavailable',error);}}
 refreshBackgroundOptions();setCanvasSize();updateTimeline();drawFrame(0);
 if(navigator.storage?.estimate){try{const q=await navigator.storage.estimate();if(q.quota)$('#storageStatus').textContent='LOCAL STORAGE · '+formatBytes(q.usage||0)+' USED';}catch(_){}}
}
boot().catch(e=>{
 console.error('[VibeEdit Beta Version startup]',e);
 const status=$('#statusMessage');
 if(status)status.textContent='STARTUP ERROR · OPEN BROWSER CONSOLE';
 toast('VibeEdit Beta Version could not finish loading: '+(e?.message||'unknown error'));
});
})();