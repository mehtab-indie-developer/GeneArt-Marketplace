(() => {
'use strict';
if(window.__geneArtZgeneMusicV1)return;
window.__geneArtZgeneMusicV1=true;
const track={id:'zgn-lost-in-the-shadows',name:'Lost in the Shadows',category:'Audio',type:'audio',price:'Free',
image:'assets/audio-previews/ambient-soundscape.svg',audioFile:'assets/audio/music/lost-in-the-shadows.mp3',
audioFilename:'Lost in the Shadows.mp3',sizeBytes:5334045,description:'An atmospheric original soundtrack by ZGene Network Studio. A cinematic dusk scene of falling autumn leaves, a distant train and the quiet feeling of travelling through the shadows.',
format:'MP3 (.mp3)',fileSize:'5.1 MB',compatibility:'Web browsers and audio players supporting MPEG audio',
audioType:'Original music',duration:'3:49',durationSeconds:229.152,sampleRate:'48 kHz · Stereo',
subcategories:['Music'],downloadFormats:['MP3'],creatorName:'ZGene Network Studio',creatorOrigin:'human',
platforms:[{name:'Web',icon:'◎'}],tags:['original music','cinematic','atmospheric','dark soundtrack'],
featured:true,date:'2026-12-15',downloads:[],musicPlayer:true,musicScene:'autumn-railway',audioPublished:false};
if(!ASSETS.some(item=>item&&item.id===track.id))ASSETS.push(track);
function musicCard(asset){
 const saved=Array.isArray(state.saved)&&state.saved.includes(asset.id);
 return '<article class="asset-card asset-card-audio ga-music-track-card" data-audio-asset="'+escapeHTML(asset.id)+'">'+
 '<a class="asset-card-link" href="#asset-'+escapeHTML(asset.id)+'" data-open-asset="'+escapeHTML(asset.id)+'" aria-label="Open '+escapeHTML(asset.name)+' details">'+
 '<div class="asset-preview asset-preview-audio ga-music-card-art">'+
 '<span class="ga-music-card-moon"></span><span class="ga-music-card-tree ga-music-card-tree-a"></span><span class="ga-music-card-tree ga-music-card-tree-b"></span><span class="ga-music-card-track"></span><span class="ga-music-card-train"></span><span class="ga-music-card-title">LOST IN THE SHADOWS</span><span class="ga-music-card-studio">ZGENE NETWORK STUDIO</span>'+
 '<span class="asset-kind">Audio</span><span class="asset-hover-hint" aria-hidden="true">OPEN ASSET <b>↗</b></span></div>'+
 '<div class="asset-body"><span class="asset-category">Audio</span>'+
 '<h3 title="'+escapeHTML(asset.name)+'">'+escapeHTML(asset.name)+'</h3><div class="asset-foot"><span class="asset-price free">FREE RESOURCE</span><span class="asset-card-arrow" aria-hidden="true">↗</span></div></div></a>'+
 '<button class="asset-save '+(saved?'is-saved':'')+'" type="button" data-save="'+escapeHTML(asset.id)+'" aria-label="'+(saved?'Remove from':'Save to')+' saved assets" aria-pressed="'+saved+'">'+(saved?'♥':'♡')+'</button></article>';
}
const originalAssetCard=assetCard;
assetCard=function(asset){return asset&&asset.musicPlayer?musicCard(asset):originalAssetCard.apply(this,arguments);};
function sceneMarkup(asset){
 const leaves=Array.from({length:30},(_,i)=>'<i class="ga-music-leaf" style="left:'+((i*37+6)%100)+'%;--leaf-delay:-'+(((i*13)%95)/10).toFixed(1)+'s;--leaf-duration:'+(7+((i*7)%80)/10).toFixed(1)+'s;--leaf-drift:'+(((i*29)%150)-75)+'px;--leaf-size:'+(7+((i*11)%11))+'px;--leaf-rotation:'+(((i*47)%520)+240)+'deg"></i>').join('');
 const fireflies=Array.from({length:16},(_,i)=>'<i class="ga-music-firefly" style="left:'+((i*61+7)%100)+'%;top:'+(20+(i*31)%65)+'%;--firefly-delay:-'+(((i*17)%70)/10).toFixed(1)+'s"></i>').join('');
 const trees=Array.from({length:11},(_,i)=>'<i class="ga-music-tree" style="left:'+[0,8,15,72,84,93,4,96,78,12,88][i]+'%;--tree-height:'+(48+(i*17)%43)+'%;--tree-scale:'+(0.65+((i*9)%50)/100)+'"></i>').join('');
 const waves=Array.from({length:42},(_,i)=>'<i style="--music-wave-height:'+(18+Math.round(Math.abs(Math.sin(i*1.7)*Math.cos(i*.39))*70))+'%;--music-wave-delay:-'+(((i*17)%80)/100).toFixed(2)+'s"></i>').join('');
 const train='<div class="ga-music-train" aria-label="Train travelling across the scene"><div class="ga-music-car"><i></i><i></i><i></i><i></i><b></b></div><div class="ga-music-car"><i></i><i></i><i></i><i></i><b></b></div><div class="ga-music-car"><i></i><i></i><i></i><i></i><b></b></div><div class="ga-music-engine"><i></i><i></i><i></i><b></b><em></em></div></div>';
 return '<section class="ga-music-hero" data-ga-music-hero aria-label="Animated railway at dusk"><div class="ga-music-sky"><span class="ga-music-moon"></span><span class="ga-music-horizon"></span><span class="ga-music-mountain ga-music-mountain-a"></span><span class="ga-music-mountain ga-music-mountain-b"></span><div class="ga-music-tree-layer">'+trees+'</div></div>'+
 '<div class="ga-music-fog ga-music-fog-a"></div><div class="ga-music-fog ga-music-fog-b"></div>'+train+'<div class="ga-music-rails"><i></i><i></i></div><div class="ga-music-foreground-tree ga-music-foreground-a"></div><div class="ga-music-foreground-tree ga-music-foreground-b"></div>'+
 '<div class="ga-music-leaf-layer" aria-hidden="true">'+leaves+'</div><div class="ga-music-firefly-layer" aria-hidden="true">'+fireflies+'</div><div class="ga-music-scene-vignette"></div>'+
 '<div class="ga-music-scene-topline"><span>ZGNS / ORIGINAL SOUNDTRACK</span><span>THE LAST TRAIN THROUGH AUTUMN</span></div>'+
 '<div class="ga-music-hero-copy"><small>AN ATMOSPHERIC JOURNEY BY ZGENE NETWORK STUDIO</small><h1>'+escapeHTML(asset.name)+'</h1><p>Somewhere between the last light and the long way home.</p></div>'+
 '<div class="ga-music-scene-state" data-ga-music-status><i></i><span>SELECT THE ORIGINAL MP3 TO START PLAYBACK</span></div>'+
 '<div class="ga-music-player-overlay"><div class="ga-music-control-row"><button class="ga-music-play-button" type="button" data-ga-music-play><span>▶</span><b>LOAD &amp; PLAY MP3</b></button><button class="ga-music-load-button" type="button" data-ga-music-load>CHOOSE MP3 FILE</button><button class="ga-music-fullscreen-button" type="button" data-ga-music-fullscreen>⛶ FULL SCREEN SCENE</button></div>'+
 '<div class="ga-music-timeline"><span data-ga-music-current>0:00</span><input type="range" min="0" max="1000" value="0" step="1" data-ga-music-seek disabled aria-label="Seek through music"><span data-ga-music-duration>'+escapeHTML(asset.duration)+'</span></div>'+
 '<div class="ga-music-bottom-row"><span data-ga-music-file-state>CHOOSE AN MP3 TO PLAY IT HERE</span><label>VOLUME <input type="range" min="0" max="1" step=".01" value=".82" data-ga-music-volume aria-label="Music volume"></label></div><div class="ga-music-waveform" aria-hidden="true">'+waves+'</div></div>'+
 '<input type="file" accept=".mp3,audio/mpeg" data-ga-music-local-input hidden><audio data-ga-music-audio preload="none" playsinline aria-label="Lost in the Shadows by ZGene Network Studio"></audio></section>';
}
function showMusic(asset){
 const hosted=asset.audioPublished&&asset.audioFile?new URL(asset.audioFile,window.location.href).href:'';
 const tags=(asset.tags||[]).map(tag=>'<span>#'+escapeHTML(tag)+'</span>').join('');
 const related=ASSETS.filter(x=>x&&x.id!==asset.id&&x.category==='Audio'&&x.musicPlayer===true&&x.creatorName===asset.creatorName).slice(0,3);
 const relatedHtml=related.length?'<section class="ga-music-related"><div class="ga-music-section-heading"><div><small>FROM THE SAME STUDIO</small><h2>More original music</h2></div><span>ZGENE NETWORK STUDIO</span></div><div class="ga-music-related-grid">'+related.map(musicCard).join('')+'</div></section>':
 '<section class="ga-music-related"><div class="ga-music-section-heading"><div><small>KEEP LISTENING</small><h2>Related music</h2></div><span>ZGENE NETWORK STUDIO</span></div><div class="ga-music-related-empty">More original music from ZGene Network Studio will appear here as new tracks are added.</div></section>';
 openModal('<div class="audio-detail-page ga-music-detail-page"><header class="audio-detail-header ga-music-detail-header"><button class="audio-back-link" type="button" data-ga-music-back>← <span>BACK TO MUSIC LIBRARY</span></button><div class="audio-header-title"><span>GENEART / ORIGINAL MUSIC</span><strong>ZGENE NETWORK STUDIO</strong></div><span class="audio-demo-badge ga-music-original-badge">STUDIO ORIGINAL</span></header>'+
 sceneMarkup(asset)+'<section class="ga-music-details"><div class="ga-music-details-main"><div class="ga-music-detail-kicker">ORIGINAL MUSIC · ZGNS COLLECTION</div><h2 id="modalTitle">'+escapeHTML(asset.name)+'</h2><p class="ga-music-description">'+escapeHTML(asset.description)+'</p><div class="ga-music-tags">'+tags+'</div></div>'+
 '<div class="ga-music-details-side"><div class="ga-music-metadata"><div><small>CREATOR</small><strong>'+escapeHTML(asset.creatorName)+'</strong></div><div><small>DURATION</small><strong>'+escapeHTML(asset.duration)+'</strong></div><div><small>FORMAT</small><strong>'+escapeHTML(asset.format)+'</strong></div><div><small>QUALITY</small><strong>'+escapeHTML(asset.sampleRate)+'</strong></div><div><small>FILE SIZE</small><strong>'+escapeHTML(asset.fileSize)+'</strong></div><div><small>COLLECTION</small><strong>ZGene Original Music</strong></div></div>'+
 '<div class="ga-music-download-row"><a class="ga-music-download-button '+(hosted?'':'is-unavailable')+'" data-ga-music-download href="'+escapeHTML(hosted||'#')+'" '+(hosted?'download="'+escapeHTML(asset.audioFilename)+'"':'aria-disabled="true" tabindex="-1"')+'><span>↓</span> DOWNLOAD MP3</a><small data-ga-music-download-note>'+(hosted?'Original studio master · MP3':'Download unlocks when the master MP3 is loaded or published.')+'</small></div><div class="ga-music-studio-signature"><span>COMPOSED &amp; CREATED BY</span><strong>ZGENE NETWORK STUDIO</strong></div></div></section>'+
 relatedHtml+'<footer class="audio-detail-footer ga-music-footer"><span>GENEART · ZGENE NETWORK STUDIO</span><span>LOST IN THE SHADOWS · ORIGINAL MUSIC</span></footer></div>');
 const panel=$('.modal-panel');if(panel)panel.classList.add('audio-viewer-panel','ga-app-store-modal-panel','ga-music-viewer-panel');
 const page=$('.ga-music-detail-page');if(!page)return;bindAssetOpeners($('#modalContent'));
 const hero=page.querySelector('[data-ga-music-hero]'),audio=page.querySelector('[data-ga-music-audio]'),play=page.querySelector('[data-ga-music-play]'),load=page.querySelector('[data-ga-music-load]'),fileInput=page.querySelector('[data-ga-music-local-input]');
 const seek=page.querySelector('[data-ga-music-seek]'),now=page.querySelector('[data-ga-music-current]'),duration=page.querySelector('[data-ga-music-duration]'),volume=page.querySelector('[data-ga-music-volume]');
 const status=page.querySelector('[data-ga-music-status] span'),fileState=page.querySelector('[data-ga-music-file-state]'),download=page.querySelector('[data-ga-music-download]'),downloadNote=page.querySelector('[data-ga-music-download-note]');
 let objectUrl='';
 let publishAvailable=false;
 let publishStatusPromise=null;
 const timeLabel=v=>{if(!Number.isFinite(v)||v<0)return '0:00';const n=Math.floor(v);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
 const update=()=>{const d=Number.isFinite(audio.duration)?audio.duration:0;seek.max=String(Math.max(d,1));seek.value=String(Math.min(audio.currentTime||0,d));seek.style.setProperty('--ga-music-seek-progress',(d?audio.currentTime/d*100:0)+'%');now.textContent=timeLabel(audio.currentTime);if(d)duration.textContent=timeLabel(d);};
 const setStatus=(a,b)=>{status.textContent=a;fileState.textContent=b||a;};
 const ready=(src,name,local,downloadSrc)=>{audio.src=src;audio.load();play.disabled=false;play.innerHTML='<span>▶</span><b>PLAY TRACK</b>';seek.disabled=false;download.href=downloadSrc||src;download.download=name||asset.audioFilename;download.classList.remove('is-unavailable');download.removeAttribute('aria-disabled');download.removeAttribute('tabindex');downloadNote.textContent=local?'Loaded from this device · original MP3':'Original studio master · MP3';setStatus(local?'LOCAL MP3 READY · PRESS PLAY':'STUDIO MASTER READY · PRESS PLAY',local?'LOCAL PREVIEW READY · MP3 LOADED':'STUDIO MASTER READY · MP3');};
 if(hosted)ready(hosted,asset.audioFilename,false);
 audio.volume=volume?Number(volume.value):.82;
 audio.addEventListener('loadedmetadata',update);audio.addEventListener('durationchange',update);audio.addEventListener('timeupdate',update);
 audio.addEventListener('playing',()=>{page.classList.add('is-playing');play.innerHTML='<span>Ⅱ</span><b>PAUSE TRACK</b>';setStatus('NOW PLAYING · ZGENE NETWORK STUDIO','PLAYING · LOST IN THE SHADOWS');});
 audio.addEventListener('pause',()=>{page.classList.remove('is-playing');play.innerHTML='<span>▶</span><b>PLAY TRACK</b>';if(!audio.ended)setStatus('PAUSED','PLAYBACK PAUSED');});
 audio.addEventListener('ended',()=>{page.classList.remove('is-playing');play.innerHTML='<span>↻</span><b>PLAY AGAIN</b>';setStatus('TRACK COMPLETE','PLAYBACK COMPLETE · PLAY AGAIN');});
 audio.addEventListener('error',()=>{page.classList.remove('is-playing');setStatus('AUDIO FILE COULD NOT LOAD','CHECK THE MP3 FILE AND TRY AGAIN');showToast('The studio MP3 could not be loaded. Check the audio file path.');});
 load.addEventListener('click',()=>fileInput.click());
 fileInput.addEventListener('change',async()=>{
  const file=fileInput.files&&fileInput.files[0];if(!file)return;
  const validMime=!file.type||['audio/mpeg','audio/mp3','audio/x-mpeg'].includes(file.type);
  if(!/\.mp3$/i.test(file.name)||!validMime){showToast('Please choose an MP3 audio file.');fileInput.value='';return;}
  // Wait for the server's storage check so a fast file selection cannot skip online publishing.
  if(publishStatusPromise){try{await publishStatusPromise;}catch(_){}}

  // Always make a local preview first. Playback no longer depends on a server token,
  // a prior publishing step, or a hard-coded file-size check.
  if(objectUrl)URL.revokeObjectURL(objectUrl);
  objectUrl=URL.createObjectURL(file);
  ready(objectUrl,file.name,true,objectUrl);
  setStatus('LOCAL PREVIEW READY · STARTING PLAYBACK','LOCAL MP3 · '+file.name);
  let previewPlaying=false;
  try{await audio.play();previewPlaying=true;}
  catch(playError){setStatus('MP3 LOADED · PRESS PLAY','LOCAL PREVIEW READY · AUTOPLAY WAS BLOCKED');}

  // Only the verified ZGene master is eligible for automatic online publishing.
  // Other MP3s remain playable locally and are never sent to the publishing endpoint.
  let isApprovedMaster=false;
  try{
   if(file.size===5334045&&window.crypto&&crypto.subtle){
    const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
    const hash=Array.from(new Uint8Array(digest),value=>value.toString(16).padStart(2,'0')).join('');
    isApprovedMaster=hash==='89f1c680c0aeca7a04f58e659921e092a81fe0fe8890f8467398fa16f8cfdc04';
   }
  }catch(hashError){console.warn('GeneArt could not verify the master MP3 for publishing:',hashError);}

  if(!publishAvailable||!isApprovedMaster){
   if(!publishAvailable)setStatus(previewPlaying?'LOCAL PREVIEW PLAYING':'LOCAL PREVIEW READY · PRESS PLAY','ONLINE PUBLISHING IS NOT CONFIGURED · THIS DEVICE ONLY');
   else setStatus(previewPlaying?'LOCAL PREVIEW PLAYING':'LOCAL PREVIEW READY · PRESS PLAY','THIS MP3 IS AVAILABLE FOR LOCAL PREVIEW');
   fileInput.value='';
   return;
  }

  load.disabled=true;load.textContent='PUBLISHING MASTER...';
  setStatus('LOCAL PREVIEW PLAYING · PUBLISHING MASTER','VERIFYING AND PUBLISHING THE ORIGINAL STUDIO MP3');
  const wasPlaying=!audio.paused;
  const playhead=audio.currentTime||0;
  const form=new FormData();form.append('file',file,'Lost in the Shadows.mp3');
  try{
   const response=await fetch('/api/audio-master',{method:'POST',body:form,cache:'no-store'});
   const result=await response.json().catch(()=>({}));
   if(!response.ok||!result.ok||!result.available||!result.url)throw new Error(result.error||'The website could not publish the studio master.');
   // Switch the current preview to the hosted master while preserving its playhead.
   audio.addEventListener('loadedmetadata',()=>{
    if(Number.isFinite(audio.duration)&&playhead>0)audio.currentTime=Math.min(playhead,audio.duration);
    if(wasPlaying)audio.play().catch(()=>setStatus('MASTER ONLINE · PRESS PLAY','STUDIO MP3 PUBLISHED · PRESS PLAY TO CONTINUE'));
   },{once:true});
   ready(result.url,'Lost in the Shadows.mp3',false,result.downloadUrl);
   setStatus('MASTER PUBLISHED · READY TO PLAY','ORIGINAL MP3 ONLINE · AVAILABLE TO EVERY VISITOR');
   showToast('Lost in the Shadows is published for all visitors.');
  }catch(error){
   setStatus('LOCAL PREVIEW STILL AVAILABLE · PUBLISH FAILED',String(error&&error.message||error).slice(0,140));
   showToast('Your music is playing locally. Online publishing failed: '+String(error&&error.message||error).slice(0,130));
  }finally{
   load.disabled=false;load.textContent='CHOOSE MP3 FILE';fileInput.value='';
  }
 });
 publishStatusPromise=fetch('/api/audio-master',{cache:'no-store'}).then(async response=>{
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.ok){publishAvailable=false;load.textContent='CHOOSE MP3 FILE';setStatus('LOCAL AUDIO PREVIEW AVAILABLE','CHOOSE AN MP3 FILE TO PLAY IT HERE');return;}
  publishAvailable=result.storageConfigured!==false;
  if(result.available&&result.url){
   ready(result.url,'Lost in the Shadows.mp3',false,result.downloadUrl);
   setStatus('MASTER ONLINE · READY TO PLAY','ORIGINAL MP3 HOSTED · AVAILABLE TO EVERY VISITOR');
  }else if(!publishAvailable){
   setStatus('LOCAL AUDIO PREVIEW AVAILABLE','ONLINE PUBLISHING IS NOT CONFIGURED · THIS DEVICE ONLY');
  }else{
   setStatus('CHOOSE MP3 FILE TO START','THE VERIFIED STUDIO MASTER CAN BE PUBLISHED AFTER SELECTION');
  }
 }).catch(error=>{publishAvailable=false;load.textContent='CHOOSE MP3 FILE';setStatus('LOCAL AUDIO PREVIEW AVAILABLE','CHOOSE AN MP3 FILE TO PLAY IT HERE');console.warn('GeneArt audio master status could not be checked:',error);});
 play.addEventListener('click',async()=>{if(!audio.src){fileInput.click();return;}if(!audio.paused){audio.pause();return;}try{await audio.play();}catch(e){setStatus('PLAYBACK COULD NOT START','BROWSER PLAYBACK ERROR · TRY AGAIN');console.warn('GeneArt music playback failed:',e);}});
 seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration)){audio.currentTime=Number(seek.value);update();}});
 volume.addEventListener('input',()=>{audio.volume=Number(volume.value);});
 const full=page.querySelector('[data-ga-music-fullscreen]');full.addEventListener('click',async()=>{try{if(document.fullscreenElement===hero)await document.exitFullscreen();else if(hero.requestFullscreen)await hero.requestFullscreen();else showToast('Full screen is not supported by this browser.');}catch(_){showToast('Full screen could not be opened.');}});
 page.querySelector('[data-ga-music-back]').addEventListener('click',closeModal);
 if(download.getAttribute('href')==='#')download.addEventListener('click',e=>{e.preventDefault();showToast('Load the original MP3 first. The download becomes available immediately.');});
}
const originalShowAudioAsset=showAudioAsset;
showAudioAsset=function(asset){if(asset&&asset.musicPlayer===true)return showMusic(asset);return originalShowAudioAsset.apply(this,arguments);};
const originalRenderAssets=renderAssets;
renderAssets=function(){
 const result=originalRenderAssets.apply(this,arguments);
 const grid=$('#assetGrid');
 if(grid)grid.classList.toggle('ga-music-home-size-grid',!!grid.querySelector('.ga-music-track-card'));
 return result;
};
renderAssets();
})();
