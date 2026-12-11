(()=>{'use strict';
const $=s=>document.querySelector(s),canvas=$('#vtuberCanvas'),ctx=canvas.getContext('2d'),video=$('#cameraFeed'),status=$('#vtuberStatus');
let avatar=null,avatarUrl='',camera=null,recorder=null,chunks=[],frame=0,recording=false;
const setStatus=t=>{status.textContent=t};
function resizeCanvas(){const ratio=$('#sceneRatio').value;const sizes={landscape:[1280,720],portrait:[720,1280],square:[900,900]};[canvas.width,canvas.height]=sizes[ratio];}
function drawCover(source,x,y,w,h){const sw=source.videoWidth||source.naturalWidth||source.width,sh=source.videoHeight||source.naturalHeight||source.height;if(!sw||!sh)return;const scale=Math.max(w/sw,h/sh),dw=sw*scale,dh=sh*scale;ctx.drawImage(source,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}
function render(){
 const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
 const gradient=ctx.createLinearGradient(0,0,w,h);gradient.addColorStop(0,$('#sceneBackground').value);gradient.addColorStop(1,'#080d18');ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
 ctx.fillStyle='rgba(100,190,220,.10)';for(let x=0;x<w;x+=55)for(let y=0;y<h;y+=55){ctx.beginPath();ctx.arc(x,y,1.3,0,Math.PI*2);ctx.fill()}
 if(video.readyState>=2&&camera){ctx.save();ctx.globalAlpha=.76;drawCover(video,0,0,w,h);ctx.restore();ctx.fillStyle='rgba(5,10,20,.22)';ctx.fillRect(0,0,w,h)}
 const pad=Math.round(Math.min(w,h)*.055);
 if(avatar){
  const maxW=w*(w<h?.72:.43),maxH=h*(w<h?.62:.83),scale=Math.min(maxW/avatar.width,maxH/avatar.height)*Number($('#avatarSize').value)/100,aw=avatar.width*scale,ah=avatar.height*scale;
  const ax=w<h?(w-aw)/2:w-aw-pad,ay=h-ah-pad;ctx.save();ctx.shadowColor='rgba(71,223,218,.38)';ctx.shadowBlur=24;ctx.drawImage(avatar,ax,ay,aw,ah);ctx.restore();
 }
 const name=$('#creatorName').value.trim();ctx.fillStyle='rgba(5,12,24,.82)';ctx.strokeStyle='rgba(126,231,220,.72)';ctx.lineWidth=Math.max(2,w/640);
 const boxW=Math.min(w*.56,Math.max(250,name.length*18+78)),boxH=Math.max(54,h*.085),bx=pad,by=h-pad-boxH;ctx.beginPath();ctx.roundRect(bx,by,boxW,boxH,14);ctx.fill();ctx.stroke();
 ctx.fillStyle='#86e8df';ctx.font='800 '+Math.max(12,h*.018)+'px system-ui';ctx.fillText('GENEART / CREATOR',bx+18,by+boxH*.35);
 ctx.fillStyle='#f1f7ff';ctx.font='800 '+Math.max(17,h*.031)+'px system-ui';ctx.fillText(name||'Creator',bx+18,by+boxH*.76,boxW-32);
 ctx.strokeStyle='rgba(135,224,236,.62)';ctx.lineWidth=2;ctx.strokeRect(10,10,w-20,h-20);
 if(recording)frame=requestAnimationFrame(render);
}
function update(){render();$('#avatarSizeValue').textContent=$('#avatarSize').value+'%'}
$('#avatarInput').addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(avatarUrl)URL.revokeObjectURL(avatarUrl);avatarUrl=URL.createObjectURL(file);const image=new Image();image.onload=()=>{avatar=image;update();setStatus('Avatar loaded: '+file.name)};image.onerror=()=>setStatus('That image could not be opened.');image.src=avatarUrl;});
$('#cameraButton').addEventListener('click',async()=>{try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Camera access needs HTTPS or localhost in a supported browser.');camera=await navigator.mediaDevices.getUserMedia({video:true,audio:false});video.srcObject=camera;await video.play();update();setStatus('Camera enabled. Your camera remains local to this browser.')}catch(e){setStatus(e.message||'Camera access was not granted.')}});
$('#stopCameraButton').addEventListener('click',()=>{camera?.getTracks().forEach(t=>t.stop());camera=null;video.srcObject=null;update();setStatus('Camera stopped.')});
$('#sceneRatio').addEventListener('change',()=>{resizeCanvas();update()});
['creatorName','avatarSize','sceneBackground'].forEach(id=>$('#'+id).addEventListener(id==='creatorName'?'input':'input',update));
$('#downloadSceneButton').addEventListener('click',()=>{canvas.toBlob(blob=>{if(!blob){setStatus('PNG export is unavailable in this browser.');return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='GeneArt-VTuber-Scene.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);setStatus('Scene PNG downloaded.')},'image/png')});
$('#recordSceneButton').addEventListener('click',()=>{
 if(recording){recorder?.stop();recording=false;cancelAnimationFrame(frame);$('#recordSceneButton').textContent='Record WebM';setStatus('Finishing WebM recording…');return}
 if(!canvas.captureStream||!window.MediaRecorder){setStatus('Video recording is not supported in this browser. Use Download PNG instead.');return}
 const stream=canvas.captureStream(30),mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
 try{recorder=new MediaRecorder(stream,mime?{mimeType:mime}:{});chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{const blob=new Blob(chunks,{type:'video/webm'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='GeneArt-VTuber-Scene.webm';a.click();setTimeout(()=>{URL.revokeObjectURL(url);stream.getTracks().forEach(t=>t.stop())},2000);setStatus('WebM scene recording downloaded.')};recorder.start();recording=true;$('#recordSceneButton').textContent='Stop & Download';setStatus('Recording your current scene. Press Stop & Download when finished.');frame=requestAnimationFrame(render)}catch(e){setStatus('Could not start recording: '+e.message)}
});
window.addEventListener('beforeunload',()=>{camera?.getTracks().forEach(t=>t.stop());if(avatarUrl)URL.revokeObjectURL(avatarUrl)});
resizeCanvas();update();
})();