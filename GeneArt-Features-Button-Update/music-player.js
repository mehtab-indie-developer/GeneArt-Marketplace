(() => {
'use strict';
if(window.__geneArtZgeneMusicV1)return;
window.__geneArtZgeneMusicV1=true;
const track={id:'zgn-lost-in-the-shadows',name:'Lost in the Shadows',category:'Audio',type:'audio',price:'Free',
image:'assets/audio-previews/ambient-soundscape.svg',audioFile:'assets/Lost in the Shadows.mp3',
audioFilename:'Lost in the Shadows.mp3',sizeBytes:5334045,description:'An atmospheric original soundtrack by ZGene Network Studio. A cinematic dusk scene of falling autumn leaves, a distant train and the quiet feeling of travelling through the shadows.',
format:'MP3 (.mp3)',fileSize:'5.1 MB',compatibility:'Web browsers and audio players supporting MPEG audio',
audioType:'Original music',duration:'3:49',durationSeconds:229.152,sampleRate:'48 kHz · Stereo',
subcategories:['Music'],downloadFormats:['MP3'],creatorName:'ZGene Network Studio',creatorOrigin:'human',
platforms:[{name:'Web',icon:'◎'}],tags:['original music','cinematic','atmospheric','dark soundtrack'],
featured:true,date:'2026-12-15',downloads:[],musicPlayer:true,musicScene:'autumn-railway',audioPublished:false};
if(!ASSETS.some(item=>item&&item.id===track.id))ASSETS.push(track);
const riseTrack={id:'zgn-let-them-rise',name:'Let Them Rise',category:'Audio',type:'audio',price:'Free',
image:'assets/audio-previews/cinematic-ambient-music.svg',audioFile:'assets/__Let Them Rise___.mp3',
audioFilename:'Let Them Rise.mp3',sizeBytes:5544837,description:'An uplifting cinematic original from ZGene Network Studio. A new dawn breaks over a vast mountain range as golden light, drifting clouds and rising sparks turn the horizon into a symbol of possibility.',
format:'MP3 (.mp3)',fileSize:'5.3 MB',compatibility:'Web browsers and audio players supporting MPEG audio',
audioType:'Original music',duration:'Auto-detected',durationSeconds:0,sampleRate:'MP3 audio',
subcategories:['Music'],downloadFormats:['MP3'],creatorName:'ZGene Network Studio',creatorOrigin:'human',
platforms:[{name:'Web',icon:'◎'}],tags:['original music','cinematic','uplifting','inspirational'],
featured:true,date:'2026-12-15',downloads:[],musicPlayer:true,musicScene:'sunrise-ascent',musicTrackKey:'let-them-rise',audioPublished:true};
if(!ASSETS.some(item=>item&&item.id===riseTrack.id))ASSETS.push(riseTrack);
const moonTrack={id:'zgn-follon-moon',name:'Follon Moon',category:'Audio',type:'audio',price:'Free',
image:'assets/audio-previews/follon-moon-banner.webp',audioFile:'assets/Follon Moon Main.mp3',
audioFilename:'Follon Moon Main.mp3',sizeBytes:1250320,description:'A moonlit anime-fantasy soundtrack from ZGene Network Studio. Under a fractured crescent moon, a lone traveller watches meteors cross a quiet lake as luminous ash drifts through the night.',
format:'MP3 (.mp3)',fileSize:'1.2 MB',compatibility:'Web browsers and audio players supporting MPEG audio',
audioType:'Original music',duration:'Auto-detected',durationSeconds:0,sampleRate:'MP3 audio',
subcategories:['Music'],downloadFormats:['MP3'],creatorName:'ZGene Network Studio',creatorOrigin:'human',
platforms:[{name:'Web',icon:'◎'}],tags:['original music','anime soundtrack','moonlit fantasy','falling stars','dreamlike'],
featured:true,date:'2026-12-16',downloads:[],musicPlayer:true,musicScene:'fallen-moon',musicTrackKey:'follon-moon',audioPublished:true};
if(!ASSETS.some(item=>item&&item.id===moonTrack.id))ASSETS.push(moonTrack);
function musicCard(asset){
 const saved=Array.isArray(state.saved)&&state.saved.includes(asset.id);
 const cardScene=asset.musicScene==='sunrise-ascent'
 ?'<span class="ga-rise-card-sun"></span><span class="ga-rise-card-ray"></span><span class="ga-rise-card-ridge"></span><span class="ga-music-card-title">LET THEM RISE</span><span class="ga-music-card-studio">ZGENE NETWORK STUDIO</span>'
 :asset.musicScene==='fallen-moon'
 ?'<img class="ga-moon-card-image" src="assets/audio-previews/follon-moon-banner.webp" alt="Anime girl beneath a fractured moon"><span class="ga-moon-card-shimmer"></span><span class="ga-music-card-title">FOLLON MOON</span><span class="ga-music-card-studio">ZGENE NETWORK STUDIO</span>'
 :'<span class="ga-music-card-moon"></span><span class="ga-music-card-tree ga-music-card-tree-a"></span><span class="ga-music-card-tree ga-music-card-tree-b"></span><span class="ga-music-card-track"></span><span class="ga-music-card-train"></span><span class="ga-music-card-title">LOST IN THE SHADOWS</span><span class="ga-music-card-studio">ZGENE NETWORK STUDIO</span>';
 return '<article class="asset-card asset-card-audio ga-music-track-card" data-audio-asset="'+escapeHTML(asset.id)+'">'+
 '<a class="asset-card-link" href="#asset-'+escapeHTML(asset.id)+'" data-open-asset="'+escapeHTML(asset.id)+'" aria-label="Open '+escapeHTML(asset.name)+' details">'+
 '<div class="asset-preview asset-preview-audio ga-music-card-art'+(asset.musicScene==='sunrise-ascent'?' ga-rise-card-art':asset.musicScene==='fallen-moon'?' ga-moon-card-art':'')+'">'+
 cardScene+
 '<span class="asset-kind">Audio</span><span class="asset-hover-hint" aria-hidden="true">OPEN ASSET <b>↗</b></span></div>'+
 '<div class="asset-body"><span class="asset-category">Audio</span>'+
 '<h3 title="'+escapeHTML(asset.name)+'">'+escapeHTML(asset.name)+'</h3><div class="asset-foot"><span class="asset-price free">FREE RESOURCE</span><span class="asset-card-arrow" aria-hidden="true">↗</span></div></div></a>'+
 '<button class="asset-save '+(saved?'is-saved':'')+'" type="button" data-save="'+escapeHTML(asset.id)+'" aria-label="'+(saved?'Remove from':'Save to')+' saved assets" aria-pressed="'+saved+'">'+(saved?'♥':'♡')+'</button></article>';
}
const originalAssetCard=assetCard;
assetCard=function(asset){return asset&&asset.musicPlayer?musicCard(asset):originalAssetCard.apply(this,arguments);};

function riseSceneMarkup(asset){
 const particles=Array.from({length:38},(_,i)=>'<i style="left:'+((i*29+5)%100)+'%;--rise-delay:-'+(((i*17)%95)/10).toFixed(1)+'s;--rise-duration:'+(7+((i*13)%90)/10).toFixed(1)+'s;--rise-size:'+(2+((i*7)%5))+'px"></i>').join('');
 const birds=Array.from({length:7},(_,i)=>'<i style="left:'+((i*17+8)%90)+'%;top:'+(23+(i*19)%30)+'%;--bird-delay:-'+(((i*11)%50)/10).toFixed(1)+'s"></i>').join('');
 const rays=Array.from({length:9},(_,i)=>'<i style="--ray-rotation:'+(-32+i*8)+'deg;--ray-delay:-'+(i*.7).toFixed(1)+'s"></i>').join('');
 const waves=Array.from({length:42},(_,i)=>'<i style="--music-wave-height:'+(18+Math.round(Math.abs(Math.sin(i*1.7)*Math.cos(i*.39))*70))+'%;--music-wave-delay:-'+(((i*17)%80)/100).toFixed(2)+'s"></i>').join('');
 return '<section class="ga-music-hero ga-rise-hero" data-ga-music-hero aria-label="Animated golden sunrise over mountain peaks">'+
 '<div class="ga-rise-sky"><span class="ga-rise-sun-halo"></span><span class="ga-rise-sun"></span><div class="ga-rise-ray-layer">'+rays+'</div>'+
 '<div class="ga-rise-cloud-layer"><span class="ga-rise-cloud ga-rise-cloud-a"></span><span class="ga-rise-cloud ga-rise-cloud-b"></span><span class="ga-rise-cloud ga-rise-cloud-c"></span></div>'+
 '<div class="ga-rise-mountains ga-rise-mountains-back"></div><div class="ga-rise-mountains ga-rise-mountains-mid"></div><div class="ga-rise-mountains ga-rise-mountains-front"></div>'+
 '<div class="ga-rise-summit-glow"></div><div class="ga-rise-bird-layer" aria-hidden="true">'+birds+'</div></div>'+
 '<div class="ga-rise-particle-layer" aria-hidden="true">'+particles+'</div><div class="ga-music-scene-vignette"></div>'+
 '<div class="ga-music-scene-topline"><span>ZGNS / ORIGINAL SOUNDTRACK</span><span>EVERY HORIZON IS A BEGINNING</span></div>'+
 '<div class="ga-music-hero-copy"><small>A CINEMATIC ANTHEM OF POSSIBILITY</small><h1>'+escapeHTML(asset.name)+'</h1><p>Rise beyond the horizon. The world is waiting.</p></div>'+
 '<div class="ga-music-scene-state" data-ga-music-status><i></i><span>CHECKING STUDIO MASTER</span></div>'+
 '<div class="ga-music-player-overlay"><div class="ga-music-control-row"><button class="ga-music-play-button" type="button" data-ga-music-play disabled aria-disabled="true"><span>▶</span><b>PLAY TRACK</b></button><button class="ga-music-fullscreen-button" type="button" data-ga-music-fullscreen>⛶ FULL SCREEN SCENE</button></div>'+
 '<div class="ga-music-timeline"><span data-ga-music-current>0:00</span><input type="range" min="0" max="1000" value="0" step="1" data-ga-music-seek disabled aria-label="Seek through music"><span data-ga-music-duration>'+escapeHTML(asset.duration)+'</span></div>'+
 '<div class="ga-music-bottom-row"><span data-ga-music-file-state>CHECKING ORIGINAL MP3 AVAILABILITY</span><label>VOLUME <input type="range" min="0" max="1" step=".01" value=".82" data-ga-music-volume aria-label="Music volume"></label></div><div class="ga-music-waveform" aria-hidden="true">'+waves+'</div></div>'+
 '<audio data-ga-music-audio preload="none" playsinline aria-label="'+escapeHTML(asset.name)+' by ZGene Network Studio"></audio></section>';
}
function moonSceneMarkup(asset){
 const stars=Array.from({length:42},(_,i)=>'<i style="left:'+((i*37+11)%100)+'%;top:'+((i*23+7)%82)+'%;--moon-delay:-'+(((i*13)%90)/10).toFixed(1)+'s;--moon-duration:'+(5+((i*17)%80)/10).toFixed(1)+'s;--moon-size:'+(1+((i*7)%3))+'px"></i>').join('');
 const ash=Array.from({length:34},(_,i)=>'<i style="left:'+((i*31+5)%100)+'%;top:'+(45+((i*19)%55))+'%;--ash-delay:-'+(((i*17)%100)/10).toFixed(1)+'s;--ash-duration:'+(8+((i*11)%90)/10).toFixed(1)+'s;--ash-drift:'+(((i*29)%120)-60)+'px;--ash-size:'+(2+((i*5)%4))+'px"></i>').join('');
 const meteors=Array.from({length:6},(_,i)=>'<i style="left:'+((i*23+4)%90)+'%;top:'+((i*17+8)%48)+'%;--meteor-delay:-'+(((i*13)%60)/10).toFixed(1)+'s;--meteor-duration:'+(4+((i*7)%30)/10).toFixed(1)+'s"></i>').join('');
 const waves=Array.from({length:42},(_,i)=>'<i style="--music-wave-height:'+(18+Math.round(Math.abs(Math.sin(i*1.7)*Math.cos(i*.39))*70))+'%;--music-wave-delay:-'+(((i*17)%80)/100).toFixed(2)+'s"></i>').join('');
 return '<section class="ga-music-hero ga-moon-hero" data-ga-music-hero aria-label="Follon Moon anime night music scene">'+
 '<div class="ga-moon-art-layer"><img src="assets/audio-previews/follon-moon-banner.webp" alt="" fetchpriority="high"></div>'+
 '<div class="ga-moon-atmosphere"></div><div class="ga-moon-star-layer" aria-hidden="true">'+stars+'</div>'+
 '<div class="ga-moon-meteor-layer" aria-hidden="true">'+meteors+'</div><div class="ga-moon-ash-layer" aria-hidden="true">'+ash+'</div>'+
 '<div class="ga-music-scene-vignette"></div>'+
 '<div class="ga-music-scene-topline"><span>ZGNS / ORIGINAL SOUNDTRACK</span><span>WHERE THE LAST MOON FALLS</span></div>'+
 '<div class="ga-music-hero-copy"><small>AN ANIME-FANTASY NIGHT JOURNEY</small><h1>'+escapeHTML(asset.name)+'</h1><p>Watch the stars fall. Let the night carry the melody.</p></div>'+
 '<div class="ga-music-scene-state" data-ga-music-status><i></i><span>CHECKING STUDIO MASTER</span></div>'+
 '<div class="ga-music-player-overlay"><div class="ga-music-control-row"><button class="ga-music-play-button" type="button" data-ga-music-play disabled aria-disabled="true"><span>▶</span><b>PLAY TRACK</b></button><button class="ga-music-fullscreen-button" type="button" data-ga-music-fullscreen>⛶ FULL SCREEN SCENE</button></div>'+
 '<div class="ga-music-timeline"><span data-ga-music-current>0:00</span><input type="range" min="0" max="1000" value="0" step="1" data-ga-music-seek disabled aria-label="Seek through music"><span data-ga-music-duration>'+escapeHTML(asset.duration)+'</span></div>'+
 '<div class="ga-music-bottom-row"><span data-ga-music-file-state>CHECKING ORIGINAL MP3 AVAILABILITY</span><label>VOLUME <input type="range" min="0" max="1" step=".01" value=".82" data-ga-music-volume aria-label="Music volume"></label></div><div class="ga-music-waveform" aria-hidden="true">'+waves+'</div></div>'+
 '<audio data-ga-music-audio preload="none" playsinline aria-label="'+escapeHTML(asset.name)+' by ZGene Network Studio"></audio></section>';
}
function sceneMarkup(asset){
 if(asset.musicScene==='fallen-moon')return moonSceneMarkup(asset);
 if(asset.musicScene==='sunrise-ascent')return riseSceneMarkup(asset);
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
 '<div class="ga-music-scene-state" data-ga-music-status><i></i><span>CHECKING STUDIO MASTER</span></div>'+
 '<div class="ga-music-player-overlay"><div class="ga-music-control-row"><button class="ga-music-play-button" type="button" data-ga-music-play disabled aria-disabled="true"><span>▶</span><b>PLAY TRACK</b></button><button class="ga-music-fullscreen-button" type="button" data-ga-music-fullscreen>⛶ FULL SCREEN SCENE</button></div>'+
 '<div class="ga-music-timeline"><span data-ga-music-current>0:00</span><input type="range" min="0" max="1000" value="0" step="1" data-ga-music-seek disabled aria-label="Seek through music"><span data-ga-music-duration>'+escapeHTML(asset.duration)+'</span></div>'+
 '<div class="ga-music-bottom-row"><span data-ga-music-file-state>CHECKING ORIGINAL MP3 AVAILABILITY</span><label>VOLUME <input type="range" min="0" max="1" step=".01" value=".82" data-ga-music-volume aria-label="Music volume"></label></div><div class="ga-music-waveform" aria-hidden="true">'+waves+'</div></div>'+
 '<audio data-ga-music-audio preload="none" playsinline aria-label="Lost in the Shadows by ZGene Network Studio"></audio></section>';
}
function showMusic(asset){
 const trackKey=asset.musicTrackKey||'lost-in-the-shadows';
 const trackQuery=trackKey==='lost-in-the-shadows'?'':'&track='+encodeURIComponent(trackKey);
 const hosted='/api/audio-master?stream=1'+trackQuery;
 const hostedDownload='/api/audio-master?download=1'+trackQuery;
 const tags=(asset.tags||[]).map(tag=>'<span>#'+escapeHTML(tag)+'</span>').join('');
 const related=ASSETS.filter(x=>x&&x.id!==asset.id&&x.category==='Audio'&&x.musicPlayer===true&&x.creatorName===asset.creatorName).slice(0,3);
 const relatedHtml=related.length?'<section class="ga-music-related"><div class="ga-music-section-heading"><div><small>FROM THE SAME STUDIO</small><h2>More original music</h2></div><span>ZGENE NETWORK STUDIO</span></div><div class="ga-music-related-grid">'+related.map(musicCard).join('')+'</div></section>':
 '<section class="ga-music-related"><div class="ga-music-section-heading"><div><small>KEEP LISTENING</small><h2>Related music</h2></div><span>ZGENE NETWORK STUDIO</span></div><div class="ga-music-related-empty">More original music from ZGene Network Studio will appear here as new tracks are added.</div></section>';
 openModal('<div class="audio-detail-page ga-music-detail-page'+(asset.musicScene==='fallen-moon'?' ga-moon-detail-page':'')+'"><header class="audio-detail-header ga-music-detail-header"><button class="audio-back-link" type="button" data-ga-music-back>← <span>BACK TO MUSIC LIBRARY</span></button><div class="audio-header-title"><span>GENEART / ORIGINAL MUSIC</span><strong>ZGENE NETWORK STUDIO</strong></div><span class="audio-demo-badge ga-music-original-badge">STUDIO ORIGINAL</span></header>'+
 sceneMarkup(asset)+'<section class="ga-music-details"><div class="ga-music-details-main"><div class="ga-music-detail-kicker">ORIGINAL MUSIC · ZGNS COLLECTION</div><h2 id="modalTitle">'+escapeHTML(asset.name)+'</h2><p class="ga-music-description">'+escapeHTML(asset.description)+'</p><div class="ga-music-tags">'+tags+'</div></div>'+
 '<div class="ga-music-details-side"><div class="ga-music-metadata"><div><small>CREATOR</small><strong>'+escapeHTML(asset.creatorName)+'</strong></div><div><small>DURATION</small><strong>'+escapeHTML(asset.duration)+'</strong></div><div><small>FORMAT</small><strong>'+escapeHTML(asset.format)+'</strong></div><div><small>QUALITY</small><strong>'+escapeHTML(asset.sampleRate)+'</strong></div><div><small>FILE SIZE</small><strong>'+escapeHTML(asset.fileSize)+'</strong></div><div><small>COLLECTION</small><strong>ZGene Original Music</strong></div></div>'+
 '<div class="ga-music-download-row"><a class="ga-music-download-button is-unavailable" data-ga-music-download href="#" aria-disabled="true" tabindex="-1" download="'+escapeHTML(asset.audioFilename)+'"><span>↓</span> DOWNLOAD MP3</a><small data-ga-music-download-note>Original studio master · MP3</small></div><div class="ga-music-studio-signature"><span>COMPOSED &amp; CREATED BY</span><strong>ZGENE NETWORK STUDIO</strong></div></div></section>'+
 relatedHtml+'<footer class="audio-detail-footer ga-music-footer"><span>GENEART · ZGENE NETWORK STUDIO</span><span>'+escapeHTML(asset.name.toUpperCase())+' · ORIGINAL MUSIC</span></footer></div>');
 const panel=$('.modal-panel');if(panel)panel.classList.add('audio-viewer-panel','ga-app-store-modal-panel','ga-music-viewer-panel');
 const page=$('.ga-music-detail-page');if(!page)return;bindAssetOpeners($('#modalContent'));
 const hero=page.querySelector('[data-ga-music-hero]'),audio=page.querySelector('[data-ga-music-audio]'),play=page.querySelector('[data-ga-music-play]');
 const seek=page.querySelector('[data-ga-music-seek]'),now=page.querySelector('[data-ga-music-current]'),duration=page.querySelector('[data-ga-music-duration]'),volume=page.querySelector('[data-ga-music-volume]');
 const status=page.querySelector('[data-ga-music-status] span'),fileState=page.querySelector('[data-ga-music-file-state]'),download=page.querySelector('[data-ga-music-download]'),downloadNote=page.querySelector('[data-ga-music-download-note]');
 const timeLabel=v=>{if(!Number.isFinite(v)||v<0)return '0:00';const n=Math.floor(v);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');};
 const update=()=>{const d=Number.isFinite(audio.duration)?audio.duration:0;seek.max=String(Math.max(d,1));seek.value=String(Math.min(audio.currentTime||0,d));seek.style.setProperty('--ga-music-seek-progress',(d?audio.currentTime/d*100:0)+'%');now.textContent=timeLabel(audio.currentTime);if(d)duration.textContent=timeLabel(d);};
 const setStatus=(a,b)=>{status.textContent=a;fileState.textContent=b||a;};
 audio.volume=volume?Number(volume.value):.82;
 play.disabled=true;
 play.setAttribute('aria-disabled','true');
 play.innerHTML='<span>▶</span><b>PLAY TRACK</b>';
 seek.disabled=true;
 download.removeAttribute('href');
 download.download=asset.audioFilename;
 download.classList.add('is-unavailable');
 download.setAttribute('aria-disabled','true');
 download.setAttribute('tabindex','-1');
 downloadNote.textContent='Original MP3 master not published yet';
 setStatus('MASTER MP3 NOT AVAILABLE','The original studio master has not been published yet.');

 const directAudioUrl = new URL(asset.audioFile, document.baseURI).href;
 audio.src = directAudioUrl;
 download.href = directAudioUrl;
 download.classList.remove('is-unavailable');
 download.removeAttribute('aria-disabled');
 download.removeAttribute('tabindex');
 downloadNote.textContent = 'Original MP3 · GeneArt asset library';
 setStatus('LOADING ORIGINAL MP3','Loading the original music file from GeneArt assets.');

 audio.addEventListener('loadedmetadata',()=>{
   if(!page.isConnected)return;
   update();
   seek.disabled=false;
 },{once:true});
 audio.addEventListener('canplay',()=>{
   if(!page.isConnected)return;
   play.disabled=false;
   play.removeAttribute('aria-disabled');
   setStatus('ORIGINAL MUSIC READY · PRESS PLAY','MP3 LOADED FROM THE GENEART ASSET LIBRARY');
 },{once:true});
 audio.load();
 audio.addEventListener('loadedmetadata',update);audio.addEventListener('durationchange',update);audio.addEventListener('timeupdate',update);
 audio.addEventListener('playing',()=>{page.classList.add('is-playing');play.innerHTML='<span>Ⅱ</span><b>PAUSE TRACK</b>';setStatus('NOW PLAYING · ZGENE NETWORK STUDIO','PLAYING · '+asset.name.toUpperCase());});
 audio.addEventListener('pause',()=>{page.classList.remove('is-playing');play.innerHTML='<span>▶</span><b>PLAY TRACK</b>';if(!audio.ended)setStatus('PAUSED','PLAYBACK PAUSED');});
 audio.addEventListener('ended',()=>{page.classList.remove('is-playing');play.innerHTML='<span>↻</span><b>PLAY AGAIN</b>';setStatus('TRACK COMPLETE','PLAYBACK COMPLETE · PLAY AGAIN');});
 audio.addEventListener('error',()=>{page.classList.remove('is-playing');setStatus('AUDIO FILE COULD NOT LOAD','CHECK THE GITHUB MP3 ASSET AND TRY AGAIN');showToast('The studio MP3 could not be loaded from GitHub.');});
 play.addEventListener('click',async()=>{if(!audio.paused){audio.pause();return;}try{await audio.play();}catch(e){setStatus('PLAYBACK COULD NOT START','BROWSER PLAYBACK ERROR · TRY AGAIN');console.warn('GeneArt music playback failed:',e);}});
 seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration)){audio.currentTime=Number(seek.value);update();}});
 volume.addEventListener('input',()=>{audio.volume=Number(volume.value);});
 const full=page.querySelector('[data-ga-music-fullscreen]');full.addEventListener('click',async()=>{try{if(document.fullscreenElement===hero)await document.exitFullscreen();else if(hero.requestFullscreen)await hero.requestFullscreen();else showToast('Full screen is not supported by this browser.');}catch(_){showToast('Full screen could not be opened.');}});
 page.querySelector('[data-ga-music-back]').addEventListener('click',closeModal);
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
