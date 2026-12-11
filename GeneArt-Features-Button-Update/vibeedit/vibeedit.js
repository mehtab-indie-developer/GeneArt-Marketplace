(() => {
'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const video = $('#sourceVideo');
const stage = $('#previewStage');
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
const state = {
  file:null, url:null, duration:0, trimStart:0, trimEnd:0, ratio:'landscape',
  filter:'none', position:'bottom', exporting:false, cancelled:false, recorder:null, raf:0,
  template:'cinematic', title:'YOUR STORY', subtitle:'A VIBEEDIT CREATOR TEMPLATE'
};
const ratios = {
  landscape:{w:1920,h:1080,label:'16:9 · LANDSCAPE'},
  portrait:{w:1080,h:1920,label:'9:16 · PORTRAIT'},
  square:{w:1080,h:1080,label:'1:1 · SQUARE'}
};
const presets = {
  cinematic:{title:'YOUR STORY',subtitle:'A VIBEEDIT CREATOR TEMPLATE',ratio:'landscape',filter:'cinema',position:'bottom'},
  reel:{title:'MAKE IT MOVE',subtitle:'NEW MOMENT. NEW ENERGY.',ratio:'portrait',filter:'warm',position:'center'},
  product:{title:'MADE TO SHINE',subtitle:'DISCOVER SOMETHING NEW',ratio:'square',filter:'none',position:'bottom'}
};
function time(value){
  const t=Math.max(0,Number(value)||0),m=Math.floor(t/60),s=Math.floor(t%60);
  return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
}
function setStatus(message){$('#statusMessage').textContent=message;}
function setReadout(){
  const current=video.currentTime||state.trimStart;
  $('#timeReadout').textContent=time(current)+' / '+time(state.duration);
  $('#scrubber').value=state.duration?String(current/state.duration*100):'0';
  $('#scrubValue').textContent=time(current);
  $('#trimStartValue').textContent=time(state.trimStart);
  $('#trimEndValue').textContent=time(state.trimEnd);
  $('#clipRange').textContent=time(state.trimStart)+' – '+time(state.trimEnd);
  const playhead=$('#playhead');
  const usable=state.duration?Math.max(0,Math.min(1,(current-state.trimStart)/Math.max(.01,state.trimEnd-state.trimStart))):0;
  playhead.style.left=(usable*100)+'%';
}
function applyRatio(ratio){
  if(!ratios[ratio])return;
  state.ratio=ratio;
  stage.classList.remove('ratio-landscape','ratio-portrait','ratio-square');
  stage.classList.add('ratio-'+ratio);
  $('#previewResolution').textContent=ratios[ratio].label;
  document.querySelectorAll('[data-ratio]').forEach(button=>{
    const active=button.dataset.ratio===ratio;
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
}
function applyFilter(filter){
  state.filter=filter;
  stage.classList.remove('filter-cinema','filter-warm','filter-mono');
  if(filter!=='none')stage.classList.add('filter-'+filter);
  document.querySelectorAll('[data-filter]').forEach(button=>{
    const active=button.dataset.filter===filter;
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
}
function applyText(){
  state.title=$('#titleInput').value.trim();state.subtitle=$('#subtitleInput').value.trim();
  $('#previewTitle').textContent=state.title;$('#previewSubtitle').textContent=state.subtitle;
  $('#titleOverlay').classList.remove('position-bottom','position-center','position-top');
  $('#titleOverlay').classList.add('position-'+state.position);
}
function applyTemplate(name){
  const preset=presets[name];if(!preset)return;
  state.template=name;$('#titleInput').value=preset.title;$('#subtitleInput').value=preset.subtitle;
  $('#textPosition').value=preset.position;state.position=preset.position;
  applyRatio(preset.ratio);applyFilter(preset.filter);applyText();
  document.querySelectorAll('[data-template]').forEach(button=>{
    const active=button.dataset.template===name;
    button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));
  });
  setStatus('TEMPLATE APPLIED · '+name.toUpperCase());
}
function updateTimeline(){
  const loaded=!!state.file;
  $('#timelineDuration').textContent=loaded?time(state.trimEnd-state.trimStart)+' SELECTED':'NO CLIP LOADED';
  $('.timeline-empty').hidden=loaded;$('#clipBlock').hidden=!loaded;
  $('#mediaCount').textContent=loaded?'01':'00';
  $('#playButton').disabled=!loaded;
  $('#exportButton').disabled=!loaded||state.exporting;
  $('#trimStart').disabled=!loaded;$('#trimEnd').disabled=!loaded;$('#scrubber').disabled=!loaded;
  $('#trimStart').max=String(state.duration);$('#trimEnd').max=String(state.duration);$('#scrubber').max=String(state.duration);
  $('#trimStart').value=String(state.trimStart);$('#trimEnd').value=String(state.trimEnd);
  $('#scrubber').value=String(state.trimStart);
  $('#clipName').textContent=state.file?state.file.name:'Video clip';
  $('#clipRange').textContent=time(state.trimStart)+' – '+time(state.trimEnd);
  $('#timelineTrack').classList.toggle('has-clip',loaded);
  setReadout();
}
function importFile(file){
  if(!file)return;
  if(!file.type.startsWith('video/')){setStatus('PLEASE CHOOSE A VIDEO FILE');return;}
  if(state.url)URL.revokeObjectURL(state.url);
  video.pause();state.file=file;state.url=URL.createObjectURL(file);
  video.src=state.url;video.load();
  $('#projectName').textContent=file.name.replace(/\.[^.]+$/,'').slice(0,28)||'Untitled video';
  $('#mediaList').innerHTML='<div class="media-item"><div class="media-thumb">▶</div><div class="media-meta"><strong title="'+file.name.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+file.name.replace(/&/g,'&amp;').replace(/</g,'&lt;').slice(0,42)+'</strong><small>'+Math.max(.1,file.size/1048576).toFixed(1)+' MB · VIDEO</small></div></div>';
  $('#previewHint').textContent='PREVIEW / SOURCE VIDEO';
  setStatus('VIDEO IMPORTED · READY TO EDIT');
}
video.addEventListener('loadedmetadata',()=>{
  state.duration=Number.isFinite(video.duration)?video.duration:0;
  state.trimStart=0;state.trimEnd=state.duration;
  stage.classList.add('has-video');
  updateTimeline();setReadout();
  $('#projectStatus').textContent='SOURCE LOADED';
  $('#titleOverlay').hidden=false;
});
video.addEventListener('timeupdate',()=>{
  if(!state.exporting&&video.currentTime>=state.trimEnd){video.pause();video.currentTime=state.trimEnd;}
  setReadout();
});
video.addEventListener('play',()=>{$('#playButton').textContent='Ⅱ';$('#playButton').setAttribute('aria-label','Pause');});
video.addEventListener('pause',()=>{$('#playButton').textContent='▶';$('#playButton').setAttribute('aria-label','Play');});
$('#videoInput').addEventListener('change',event=>importFile(event.target.files&&event.target.files[0]));
$('#uploadCard').addEventListener('dragover',event=>{event.preventDefault();$('#uploadCard').classList.add('dragover');});
$('#uploadCard').addEventListener('dragleave',()=>$('#uploadCard').classList.remove('dragover'));
$('#uploadCard').addEventListener('drop',event=>{event.preventDefault();$('#uploadCard').classList.remove('dragover');importFile(event.dataTransfer.files[0]);});
$('#playButton').addEventListener('click',async()=>{
  if(!state.file)return;
  if(video.paused){
    if(video.currentTime<state.trimStart||video.currentTime>=state.trimEnd)video.currentTime=state.trimStart;
    try{await video.play();}catch(error){setStatus('PLAYBACK BLOCKED · PRESS PLAY AGAIN');}
  }else video.pause();
});
$('#volumeControl').addEventListener('input',event=>{video.volume=Number(event.target.value)/100;});
$('#trimStart').addEventListener('input',event=>{
  state.trimStart=Math.min(Number(event.target.value),state.trimEnd-.1);
  if(video.currentTime<state.trimStart)video.currentTime=state.trimStart;
  updateTimeline();
});
$('#trimEnd').addEventListener('input',event=>{
  state.trimEnd=Math.max(Number(event.target.value),state.trimStart+.1);
  if(video.currentTime>state.trimEnd)video.currentTime=state.trimEnd;
  updateTimeline();
});
$('#scrubber').addEventListener('input',event=>{
  video.currentTime=Math.max(state.trimStart,Math.min(state.trimEnd,Number(event.target.value)));setReadout();
});
document.querySelectorAll('[data-ratio]').forEach(button=>button.addEventListener('click',()=>applyRatio(button.dataset.ratio)));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>applyFilter(button.dataset.filter)));
document.querySelectorAll('[data-template]').forEach(button=>button.addEventListener('click',()=>applyTemplate(button.dataset.template)));
$('#titleInput').addEventListener('input',applyText);$('#subtitleInput').addEventListener('input',applyText);
$('#textPosition').addEventListener('change',event=>{state.position=event.target.value;applyText();});
$('#fitPreview').addEventListener('click',()=>{stage.style.maxHeight='100%';setStatus('PREVIEW FIT TO WORKSPACE');});
function drawCover(source,width,height){
  const sw=source.videoWidth,sh=source.videoHeight;if(!sw||!sh)return;
  const scale=Math.min(width/sw,height/sh);
  const dw=sw*scale,dh=sh*scale;
  ctx.drawImage(source,(width-dw)/2,(height-dh)/2,dw,dh);
}
function filterCanvas(){
  if(state.filter==='cinema')return 'contrast(1.16) saturate(.84) sepia(.10)';
  if(state.filter==='warm')return 'sepia(.20) saturate(1.24) contrast(1.04)';
  if(state.filter==='mono')return 'grayscale(1) contrast(1.08)';
  return 'none';
}
function drawExportFrame(){
  const format=ratios[state.ratio];
  if(canvas.width!==format.w||canvas.height!==format.h){canvas.width=format.w;canvas.height=format.h;}
  ctx.fillStyle='#05070c';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.save();ctx.filter=filterCanvas();drawCover(video,canvas.width,canvas.height);ctx.restore();
  const title=state.title,subtitle=state.subtitle;
  const margin=canvas.width*.075;
  const maxWidth=canvas.width-margin*2;
  const fontSize=Math.round(canvas.width*(state.ratio==='portrait'?.075:.065));
  ctx.save();ctx.textAlign=state.position==='center'?'center':'left';ctx.textBaseline='alphabetic';
  ctx.shadowColor='rgba(0,0,0,.82)';ctx.shadowBlur=canvas.width*.018;ctx.shadowOffsetY=canvas.height*.006;
  const x=state.position==='center'?canvas.width/2:margin;
  let y=state.position==='top'?canvas.height*.17:state.position==='center'?canvas.height*.51:canvas.height*.83;
  ctx.fillStyle='#ffffff';ctx.font='900 '+fontSize+'px Arial, sans-serif';
  const words=title.split(/\s+/),lines=[];let line='';
  words.forEach(word=>{const trial=line?line+' '+word:word;if(ctx.measureText(trial).width>maxWidth&&line){lines.push(line);line=word;}else line=trial;});
  if(line)lines.push(line);
  const lineHeight=fontSize*1.08;
  if(state.position==='center')y-=((lines.length-1)*lineHeight)/2;
  lines.forEach((text,index)=>ctx.fillText(text,x,y+index*lineHeight,maxWidth));
  if(subtitle){
    ctx.font='700 '+Math.max(18,Math.round(fontSize*.22))+'px Arial, sans-serif';
    ctx.fillStyle='#e0e5f5';ctx.shadowBlur=canvas.width*.01;
    ctx.fillText(subtitle,x,y+lines.length*lineHeight+fontSize*.35,maxWidth);
  }
  ctx.restore();
}
function downloadBlob(blob,filename){
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function closeExport(message){
  state.exporting=false;cancelAnimationFrame(state.raf);$('#exportOverlay').hidden=true;
  $('#exportButton').disabled=!state.file;
  video.pause();if(state.file)video.currentTime=state.trimStart;
  if(message)setStatus(message);
}
function stopExport(){
  if(state.recorder&&state.recorder.state!=='inactive')state.recorder.stop();
}
async function exportVideo(){
  if(!state.file||state.exporting)return;
  if(!window.MediaRecorder||!canvas.captureStream){setStatus('THIS BROWSER DOES NOT SUPPORT VIDEO EXPORT');return;}
  const mimeTypes=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  const mimeType=mimeTypes.find(type=>MediaRecorder.isTypeSupported(type));
  if(!mimeType){setStatus('WEBM EXPORT IS NOT SUPPORTED IN THIS BROWSER');return;}
  state.exporting=true;state.cancelled=false;$('#exportButton').disabled=true;$('#exportOverlay').hidden=false;
  $('#exportMessage').textContent='Preparing the render canvas…';$('#exportProgress').style.width='0%';$('#exportPercent').textContent='0%';
  try{
    video.pause();video.currentTime=state.trimStart;
    await new Promise((resolve,reject)=>{
      if(Math.abs(video.currentTime-state.trimStart)<.02&&video.readyState>=2){resolve();return;}
      const done=()=>{video.removeEventListener('seeked',done);video.removeEventListener('error',fail);resolve();};
      const fail=()=>{video.removeEventListener('seeked',done);video.removeEventListener('error',fail);reject(new Error('Could not seek to the trim start.'));};
      video.addEventListener('seeked',done,{once:true});video.addEventListener('error',fail,{once:true});
    });
    drawExportFrame();
    const stream=canvas.captureStream(30);
    let sourceStream=null;
    if(typeof video.captureStream==='function')sourceStream=video.captureStream();
    else if(typeof video.mozCaptureStream==='function')sourceStream=video.mozCaptureStream();
    if(sourceStream)sourceStream.getAudioTracks().forEach(track=>stream.addTrack(track));
    state.recorder=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:6000000,audioBitsPerSecond:128000});
    const chunks=[];
    state.recorder.ondataavailable=event=>{if(event.data&&event.data.size)chunks.push(event.data);};
    state.recorder.onerror=event=>{closeExport('EXPORT FAILED · '+(event.error&&event.error.message||'RECORDER ERROR'));};
    state.recorder.onstop=()=>{
      const blob=new Blob(chunks,{type:mimeType});
      if(state.cancelled)closeExport('EXPORT CANCELLED');
      else if(blob.size>0){downloadBlob(blob,'vibeedit-'+Date.now()+'.webm');closeExport('EXPORT COMPLETE · WEBM DOWNLOADED');}
      else closeExport('EXPORT FAILED · NO VIDEO DATA WAS CREATED');
      if(sourceStream)sourceStream.getTracks().forEach(track=>track.stop());
      stream.getTracks().forEach(track=>track.stop());
      state.recorder=null;
    };
    await video.play();
    state.recorder.start(250);
    $('#exportMessage').textContent='Rendering your selected clip…';
    const render=()=>{
      if(!state.exporting)return;
      drawExportFrame();
      const progress=Math.max(0,Math.min(100,(video.currentTime-state.trimStart)/Math.max(.1,state.trimEnd-state.trimStart)*100));
      $('#exportProgress').style.width=progress+'%';$('#exportPercent').textContent=Math.round(progress)+'%';
      if(video.currentTime>=state.trimEnd-.04){video.pause();stopExport();return;}
      state.raf=requestAnimationFrame(render);
    };
    state.raf=requestAnimationFrame(render);
  }catch(error){
    console.error('[VibeEdit export]',error);closeExport('EXPORT FAILED · '+(error.message||'CHECK BROWSER SUPPORT'));
  }
}
$('#exportButton').addEventListener('click',exportVideo);
$('#cancelExport').addEventListener('click',()=>{
  state.cancelled=true;
  if(state.recorder&&state.recorder.state!=='inactive'){state.recorder.stop();}
  else closeExport('EXPORT CANCELLED');
});
$('#resetProject').addEventListener('click',()=>{
  if(state.exporting)stopExport();
  video.pause();video.removeAttribute('src');video.load();
  if(state.url)URL.revokeObjectURL(state.url);
  state.file=null;state.url=null;state.duration=0;state.trimStart=0;state.trimEnd=0;
  stage.classList.remove('has-video');$('#videoInput').value='';
  $('#mediaList').innerHTML='<div class="empty-media"><span>▧</span><strong>No media yet</strong><small>Import a video to start editing.</small></div>';
  $('#projectName').textContent='Untitled video';$('#projectStatus').textContent='LOCAL PROJECT';
  $('#previewHint').textContent='IMPORT A CLIP TO ENABLE PLAYBACK';
  updateTimeline();setStatus('PROJECT RESET · IMPORT A VIDEO TO BEGIN');
});
window.addEventListener('beforeunload',()=>{
  if(state.url)URL.revokeObjectURL(state.url);
  if(state.recorder&&state.recorder.state!=='inactive')state.recorder.stop();
});
applyTemplate('cinematic');video.volume=.8;updateTimeline();
})();