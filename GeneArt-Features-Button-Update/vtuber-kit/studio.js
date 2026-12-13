(()=>{'use strict';
const $=id=>document.getElementById(id),canvas=$('vtuberCanvas'),ctx=canvas.getContext('2d'),cameraVideo=$('cameraVideo'),screenVideo=$('screenVideo');
const state={workspace:'anime-maker',panel:'avatar',template:'gaming',expression:'neutral',pose:'default',background:'midnight',screenLayout:'full',avatar:null,avatarUrl:'',camera:null,screen:null,mic:null,recorder:null,chunks:[],recording:false,idle:true,nameplate:true,preview:false,scale:100,started:0};
const palettes={midnight:['#121b32','#2c244c','#a58aff'],violet:['#38244e','#171c3c','#c29aff'],ocean:['#123e50','#162b48','#6fe0d1'],rose:['#512d49','#201d3b','#ff9cc5']};
let toastTimer=0,animationFrame=0;
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2500)}
function setStatus(message){$('stageStatus').textContent=message}
function setPanel(panel){
 state.panel=panel;
 document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.panel===panel));
 document.querySelectorAll('.inspector-panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+panel));
 const titles={avatar:'Avatar maker',expressions:'Expressions & poses',scenes:'Scene & layout',capture:'Live inputs',recording:'Record & export'};
 $('inspectorTitle').textContent=titles[panel]||'Customize';
}
function switchWorkspace(workspace,panel){
 const config={
  'anime-maker':{label:'ANIME MAKER',nav:'CHARACTER TOOLS',title:'Create your anime avatar',description:'Build your character preview, import an avatar image, and try expressions and poses.',panel:'avatar',stage:'Character preview'},
  'dashboard-creator':{label:'DASHBOARD CREATOR',nav:'DESIGN TOOLS',title:'Design your creator dashboard',description:'Choose a ready-made layout, arrange your scene, and style your on-screen creator identity.',panel:'scenes',stage:'Dashboard preview'},
  'live':{label:'LIVE',nav:'LIVE CONTROLS',title:'Set up your live session',description:'Connect your camera, screen and microphone, preview the scene, and record your session.',panel:'capture',stage:'Live preview'}
 };
 const selected=config[workspace]||config['anime-maker'];
 state.workspace=workspace in config?workspace:'anime-maker';
 document.querySelectorAll('.workspace-tab').forEach(b=>{const active=b.dataset.workspace===state.workspace;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 document.querySelectorAll('.nav-item').forEach(b=>{b.hidden=b.dataset.workspace!==state.workspace});
 $('workspaceLabel').textContent=selected.label;
 $('navLabel').textContent=selected.nav;
 $('workspaceTitle').textContent=selected.title;
 $('workspaceDescription').textContent=selected.description;
 $('stageViewTitle').textContent=selected.stage;
 $('templateSection').hidden=state.workspace!=='dashboard-creator';
 setPanel(panel||selected.panel);
}
function setToggle(id,value){$(id).setAttribute('aria-pressed',String(value))}
function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function drawCover(video,x,y,w,h){const sw=video.videoWidth||0,sh=video.videoHeight||0;if(!sw||!sh)return;const s=Math.max(w/sw,h/sh),dw=sw*s,dh=sh*s;ctx.drawImage(video,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}
function drawAvatar(w,h,t){
 const bob=state.idle?Math.sin(t/450)*5:0,center=state.template==='vertical'?w*.5:w*.76,baseY=h*.89+bob,scale=state.scale/100*(state.template==='vertical'?.83:1),unit=Math.min(w,h)*.001;
 ctx.save();ctx.translate(center,baseY);ctx.scale(scale,scale);
 const skin='#f6c8d7',hair='#282343',accent='#9d7df0';
 // soft avatar shadow
 ctx.fillStyle='rgba(5,7,18,.35)';ctx.beginPath();ctx.ellipse(0,-4,105,18,0,0,Math.PI*2);ctx.fill();
 // back hair and torso
 ctx.fillStyle=hair;roundedRect(-72,-320,144,180,48);ctx.fill();
 const bodyGrad=ctx.createLinearGradient(0,-190,0,0);bodyGrad.addColorStop(0,'#b5a2ff');bodyGrad.addColorStop(1,'#5d55a6');ctx.fillStyle=bodyGrad;roundedRect(-83,-205,166,215,44);ctx.fill();
 ctx.fillStyle='#e5dfff';ctx.beginPath();ctx.moveTo(-25,-205);ctx.lineTo(0,-156);ctx.lineTo(25,-205);ctx.closePath();ctx.fill();
 // neck
 ctx.fillStyle=skin;roundedRect(-20,-240,40,55,14);ctx.fill();
 // hair rear
 ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-68,-340);ctx.quadraticCurveTo(-110,-265,-83,-170);ctx.lineTo(-50,-214);ctx.lineTo(60,-210);ctx.lineTo(86,-165);ctx.quadraticCurveTo(115,-290,64,-350);ctx.closePath();ctx.fill();
 // face
 ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(0,-294,68,83,0,0,Math.PI*2);ctx.fill();
 // side locks
 ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-68,-344);ctx.quadraticCurveTo(-105,-300,-60,-257);ctx.lineTo(-45,-313);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(67,-344);ctx.quadraticCurveTo(102,-297,59,-256);ctx.lineTo(44,-315);ctx.closePath();ctx.fill();
 // fringe
 ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-68,-328);ctx.quadraticCurveTo(-46,-389,12,-366);ctx.quadraticCurveTo(53,-385,71,-328);ctx.quadraticCurveTo(30,-344,12,-317);ctx.quadraticCurveTo(-10,-344,-33,-317);ctx.quadraticCurveTo(-48,-304,-68,-328);ctx.fill();
 // expression eyes
 ctx.strokeStyle='#49334d';ctx.fillStyle='#382c50';ctx.lineWidth=5;ctx.lineCap='round';
 const eyeY=-299;
 if(state.expression==='wink'){ctx.beginPath();ctx.moveTo(-35,eyeY);ctx.lineTo(-17,eyeY-2);ctx.stroke();ctx.beginPath();ctx.ellipse(31,eyeY,7,11,0,0,Math.PI*2);ctx.fill()}
 else if(state.expression==='surprised'){ctx.beginPath();ctx.ellipse(-28,eyeY,8,13,0,0,Math.PI*2);ctx.ellipse(29,eyeY,8,13,0,0,Math.PI*2);ctx.fill()}
 else {ctx.beginPath();ctx.ellipse(-29,eyeY,7, state.expression==='happy'?4:10,0,0,Math.PI*2);ctx.ellipse(29,eyeY,7,state.expression==='happy'?4:10,0,0,Math.PI*2);ctx.fill()}
 ctx.strokeStyle='#bc788e';ctx.lineWidth=3;ctx.beginPath();
 if(state.expression==='happy'){ctx.arc(0,-276,15,.15,Math.PI-.15)}
 else if(state.expression==='sad'){ctx.arc(0,-259,13,Math.PI+0.25,Math.PI*2-.25)}
 else if(state.expression==='surprised'){ctx.ellipse(0,-270,7,11,0,0,Math.PI*2)}
 else if(state.expression==='angry'){ctx.moveTo(-10,-272);ctx.lineTo(10,-272)}
 else{ctx.arc(0,-270,9,.2,Math.PI-.2)}
 ctx.stroke();
 // blush
 ctx.fillStyle='rgba(238,128,160,.34)';ctx.beginPath();ctx.ellipse(-43,-271,12,5,0,0,Math.PI*2);ctx.ellipse(43,-271,12,5,0,0,Math.PI*2);ctx.fill();
 // collar bow
 ctx.fillStyle='#f3d6ff';ctx.beginPath();ctx.moveTo(0,-201);ctx.lineTo(-17,-180);ctx.lineTo(0,-168);ctx.lineTo(17,-180);ctx.closePath();ctx.fill();
 // arms / pose gestures
 ctx.lineWidth=24;ctx.lineCap='round';ctx.strokeStyle='#f0c0d2';
 if(state.pose==='wave'){ctx.beginPath();ctx.moveTo(65,-170);ctx.quadraticCurveTo(110,-210,105,-285);ctx.stroke();ctx.beginPath();ctx.moveTo(105,-285);ctx.lineTo(87,-307);ctx.moveTo(105,-285);ctx.lineTo(117,-314);ctx.moveTo(105,-285);ctx.lineTo(132,-300);ctx.stroke()}
 else if(state.pose==='peace'){ctx.beginPath();ctx.moveTo(65,-170);ctx.quadraticCurveTo(110,-205,104,-270);ctx.stroke();ctx.beginPath();ctx.moveTo(104,-270);ctx.lineTo(91,-311);ctx.moveTo(104,-270);ctx.lineTo(125,-309);ctx.stroke()}
 else if(state.pose==='think'){ctx.beginPath();ctx.moveTo(65,-170);ctx.quadraticCurveTo(65,-240,42,-280);ctx.stroke()}
 else{ctx.beginPath();ctx.moveTo(-66,-170);ctx.lineTo(-87,-60);ctx.moveTo(66,-170);ctx.lineTo(87,-60);ctx.stroke()}
 if(state.pose==='wave'||state.pose==='peace'){ctx.fillStyle='#f6c8d7';ctx.beginPath();ctx.arc(105,-285,13,0,Math.PI*2);ctx.fill()}
 // head accessories
 ctx.fillStyle='#a88aff';ctx.beginPath();ctx.moveTo(44,-350);ctx.lineTo(67,-384);ctx.lineTo(79,-345);ctx.closePath();ctx.fill();ctx.fillStyle='#f3d6ff';ctx.beginPath();ctx.arc(62,-352,5,0,Math.PI*2);ctx.fill();
 ctx.restore();
}
function render(){
 const w=canvas.width,h=canvas.height,t=performance.now(),palette=palettes[state.background]||palettes.midnight;
 const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,palette[0]);bg.addColorStop(1,palette[1]);ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 // ambient light
 const glow=ctx.createRadialGradient(w*.78,h*.34,10,w*.78,h*.34,w*.55);glow.addColorStop(0,palette[2]+'55');glow.addColorStop(1,'transparent');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='rgba(255,255,255,.045)';ctx.lineWidth=1;for(let x=0;x<w;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}for(let y=0;y<h;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
 if(state.screen&&screenVideo.readyState>=2){
  if(state.screenLayout==='side'){ctx.fillStyle='#080b13';ctx.fillRect(0,0,w*.64,h);drawCover(screenVideo,0,0,w*.64,h);ctx.fillStyle='rgba(5,7,15,.2)';ctx.fillRect(0,0,w*.64,h);roundedRect(w*.67,h*.1,w*.29,h*.8,22);ctx.fillStyle='rgba(9,12,24,.66)';ctx.fill();ctx.strokeStyle='rgba(194,172,255,.45)';ctx.stroke()}
  else{drawCover(screenVideo,0,0,w,h);ctx.fillStyle='rgba(8,10,22,.23)';ctx.fillRect(0,0,w,h)}
 }
 if(state.camera&&cameraVideo.readyState>=2&&!state.screen){ctx.save();ctx.globalAlpha=.82;if(state.template==='chatting'){roundedRect(w*.57,h*.1,w*.36,h*.58,24);ctx.clip();drawCover(cameraVideo,w*.57,h*.1,w*.36,h*.58)}else{roundedRect(w*.03,h*.08,w*.32,h*.28,18);ctx.clip();drawCover(cameraVideo,w*.03,h*.08,w*.32,h*.28)}ctx.restore()}
 if(state.avatar){const a=state.avatar,scale=Math.min(w*.35/a.width,h*.75/a.height)*state.scale/100;const aw=a.width*scale,ah=a.height*scale;ctx.drawImage(a,state.template==='vertical'?(w-aw)/2:w-aw-w*.045,h-ah-h*.045,aw,ah)}
 else drawAvatar(w,h,t);
 // scene decor and nameplate
 if(state.template==='gaming'){ctx.fillStyle='rgba(8,12,24,.74)';roundedRect(w*.035,h*.075,w*.28,h*.17,13);ctx.fill();ctx.strokeStyle='rgba(180,164,255,.5)';ctx.stroke();ctx.fillStyle='#d9d0ff';ctx.font='700 18px system-ui';ctx.fillText('STREAM IS LIVE',w*.055,h*.125);ctx.fillStyle='#9da8c1';ctx.font='13px system-ui';ctx.fillText('Welcome to the channel',w*.055,h*.17)}
 if(state.nameplate){ctx.fillStyle='rgba(8,11,22,.83)';roundedRect(w*.035,h*.84,w*.29,h*.105,12);ctx.fill();ctx.strokeStyle=palette[2];ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=palette[2];ctx.font='700 11px system-ui';ctx.fillText('GENEART CREATOR',w*.055,h*.885);ctx.fillStyle='#fff';ctx.font='700 23px system-ui';ctx.fillText($('creatorName').value.trim()||'CREATOR',w*.055,h*.925, w*.25)}
 // frame corners
 ctx.strokeStyle='rgba(221,214,255,.65)';ctx.lineWidth=2;const m=13;ctx.strokeRect(m,m,w-m*2,h-m*2);
 if(state.recording){ctx.fillStyle='#ff667e';ctx.beginPath();ctx.arc(w-38,36,6,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.font='700 12px system-ui';ctx.fillText('REC',w-25,40)}
 animationFrame=requestAnimationFrame(render);
}
function resizeCanvas(format){const sizes={landscape:[1280,720],portrait:[720,1280],square:[900,900]};const [w,h]=sizes[format]||sizes.landscape;canvas.width=w;canvas.height=h;$('stageRatioLabel').textContent=format==='portrait'?'9:16':format==='square'?'1:1':'16:9';$('previewResolution').textContent=w+' × '+h;const shell=document.querySelector('.stage-canvas-shell');shell.style.aspectRatio=w+'/'+h;setStatus('Preview canvas set to '+w+' × '+h+'.')}
function selectTemplate(name){state.template=name;document.querySelectorAll('.template-card').forEach(b=>b.classList.toggle('selected',b.dataset.template===name));$('stageSceneName').textContent=({gaming:'Gaming stream',chatting:'Just chatting',vertical:'Vertical creator',podcast:'Podcast setup'})[name];if(name==='vertical'){$('sceneFormat').value='portrait';resizeCanvas('portrait')}else if(canvas.height!==720){$('sceneFormat').value='landscape';resizeCanvas('landscape')}setStatus('Loaded '+$('stageSceneName').textContent+' layout.');}
function loadAvatar(file){if(!file)return;if(!/^image\/(png|jpeg|webp)$/.test(file.type)){toast('Please choose a PNG, JPG or WEBP image.');return}if(state.avatarUrl)URL.revokeObjectURL(state.avatarUrl);state.avatarUrl=URL.createObjectURL(file);const img=new Image();img.onload=()=>{state.avatar=img;$('avatarThumb').innerHTML='<img alt="" src="'+state.avatarUrl+'"><i>✦</i>';$('avatarProfileName').textContent=file.name.replace(/\.[^.]+$/,'').slice(0,22);setStatus('Avatar image imported: '+file.name);toast('Avatar image added to preview.');};img.onerror=()=>toast('Could not open that image.');img.src=state.avatarUrl;}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1800)}
function exportPng(){canvas.toBlob(blob=>{if(!blob){toast('PNG export is not supported here.');return}downloadBlob(blob,'GeneArt-VTube-Scene.png');toast('Scene snapshot exported as PNG.')},'image/png')}
async function startCamera(){try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Camera access requires HTTPS or localhost.');state.camera=await navigator.mediaDevices.getUserMedia({video:true,audio:false});cameraVideo.srcObject=state.camera;await cameraVideo.play();$('cameraSourceStatus').textContent='Connected · local preview';$('cameraButton').textContent='Stop';setStatus('Webcam connected. Preview stays on this device.');toast('Webcam enabled.')}catch(e){toast(e.message||'Camera permission was not granted.');}}
function stopCamera(){state.camera?.getTracks().forEach(t=>t.stop());state.camera=null;cameraVideo.srcObject=null;$('cameraSourceStatus').textContent='Not connected';$('cameraButton').textContent='Enable';}
async function startScreen(){try{if(!navigator.mediaDevices?.getDisplayMedia)throw new Error('Screen sharing requires a supported browser and HTTPS or localhost.');state.screen=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});screenVideo.srcObject=state.screen;await screenVideo.play();$('screenSourceStatus').textContent='Sharing · local preview';$('screenButton').textContent='Stop';state.screen.getVideoTracks()[0].addEventListener('ended',stopScreen);setStatus('Screen capture connected.');toast('Screen sharing started.')}catch(e){toast(e.message||'Screen sharing was not started.');}}
function stopScreen(){state.screen?.getTracks().forEach(t=>t.stop());state.screen=null;screenVideo.srcObject=null;$('screenSourceStatus').textContent='Not connected';$('screenButton').textContent='Share screen';}
async function startMic(){try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Microphone access requires HTTPS or localhost.');state.mic=await navigator.mediaDevices.getUserMedia({audio:true,video:false});$('microphoneSourceStatus').textContent='Connected · audio permission';$('microphoneButton').textContent='Stop';$('micStatus').textContent='ON';toast('Microphone permission enabled. Note: demo canvas recording captures the visual scene, not microphone audio.')}catch(e){toast(e.message||'Microphone permission was not granted.');}}
function stopMic(){state.mic?.getTracks().forEach(t=>t.stop());state.mic=null;$('microphoneSourceStatus').textContent='Not connected';$('microphoneButton').textContent='Enable';$('micStatus').textContent='OFF'}
function startRecording(){if(state.recording){state.recorder?.stop();return}if(!canvas.captureStream||!window.MediaRecorder){toast('WebM recording is not supported by this browser.');return}const stream=canvas.captureStream(30),mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));try{state.recorder=new MediaRecorder(stream,mime?{mimeType:mime}:{});state.chunks=[];state.recorder.ondataavailable=e=>{if(e.data.size)state.chunks.push(e.data)};state.recorder.onstop=()=>{const blob=new Blob(state.chunks,{type:'video/webm'});downloadBlob(blob,'GeneArt-VTube-Recording.webm');stream.getTracks().forEach(t=>t.stop());state.recording=false;$('recordButton').innerHTML='<span>●</span> Start recording';$('recordButton').classList.remove('recording');$('recordingStatus').innerHTML='<i></i> Recording exported locally';toast('WebM recording downloaded.');};state.recorder.start();state.recording=true;$('recordButton').innerHTML='<span>■</span> Stop & download';$('recordButton').classList.add('recording');$('recordingStatus').innerHTML='<i style="background:#ff6d88"></i> Recording in progress';setStatus('Recording the live scene preview.');}catch(e){toast('Could not start recording: '+e.message)}}
function saveSetup(){const data={template:state.template,expression:state.expression,pose:state.pose,background:state.background,screenLayout:state.screenLayout,name:$('creatorName').value,format:$('sceneFormat').value,scale:state.scale,idle:state.idle,nameplate:state.nameplate};try{localStorage.setItem('geneart-vtuber-demo-setup',JSON.stringify(data));toast('Setup saved in this browser.')}catch(e){toast('Could not save setup in this browser.');}}
function loadSetup(){try{const d=JSON.parse(localStorage.getItem('geneart-vtuber-demo-setup')||'null');if(!d)return;state.expression=d.expression||'neutral';state.pose=d.pose||'default';state.background=d.background||'midnight';state.screenLayout=d.screenLayout||'full';state.scale=d.scale||100;state.idle=d.idle!==false;state.nameplate=d.nameplate!==false;$('creatorName').value=d.name||'NEON NARA';$('avatarScale').value=state.scale;$('avatarScaleValue').textContent=state.scale+'%';$('sceneFormat').value=d.format||'landscape';resizeCanvas($('sceneFormat').value);selectTemplate(d.template||'gaming');setToggle('idleMotionToggle',state.idle);setToggle('nameplateToggle',state.nameplate);document.querySelectorAll('[data-expression]').forEach(b=>b.classList.toggle('active',b.dataset.expression===state.expression));document.querySelectorAll('[data-pose]').forEach(b=>b.classList.toggle('active',b.dataset.pose===state.pose));document.querySelectorAll('[data-bg]').forEach(b=>b.classList.toggle('active',b.dataset.bg===state.background));}catch(e){}}
document.querySelectorAll('.workspace-tab').forEach(b=>b.addEventListener('click',()=>switchWorkspace(b.dataset.workspace)));
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>switchWorkspace(b.dataset.workspace,b.dataset.panel)));
document.querySelectorAll('.template-card').forEach(b=>b.addEventListener('click',()=>selectTemplate(b.dataset.template)));
$('avatarInput').addEventListener('change',e=>loadAvatar(e.target.files?.[0]));
$('creatorName').addEventListener('input',()=>{setStatus('Creator display name updated.')});
$('avatarScale').addEventListener('input',e=>{state.scale=Number(e.target.value);$('avatarScaleValue').textContent=state.scale+'%'});
$('idleMotionToggle').addEventListener('click',()=>{state.idle=!state.idle;setToggle('idleMotionToggle',state.idle)});
$('nameplateToggle').addEventListener('click',()=>{state.nameplate=!state.nameplate;setToggle('nameplateToggle',state.nameplate)});
document.querySelectorAll('[data-expression]').forEach(b=>b.addEventListener('click',()=>{state.expression=b.dataset.expression;document.querySelectorAll('[data-expression]').forEach(x=>x.classList.toggle('active',x===b));setStatus('Expression set to '+state.expression+'.')}));
document.querySelectorAll('[data-pose]').forEach(b=>b.addEventListener('click',()=>{state.pose=b.dataset.pose;document.querySelectorAll('[data-pose]').forEach(x=>x.classList.toggle('active',x===b));setStatus('Pose preset set to '+b.textContent.trim()+'.')}));
document.querySelectorAll('[data-bg]').forEach(b=>b.addEventListener('click',()=>{state.background=b.dataset.bg;document.querySelectorAll('[data-bg]').forEach(x=>x.classList.toggle('active',x===b));$('sceneColor').value=palettes[state.background][0];setStatus('Scene background updated.')}));
$('sceneColor').addEventListener('input',e=>{state.background='custom';palettes.custom=[e.target.value,'#111827',e.target.value]});
$('sceneFormat').addEventListener('change',e=>resizeCanvas(e.target.value));
document.querySelectorAll('[data-screen-layout]').forEach(b=>b.addEventListener('click',()=>{state.screenLayout=b.dataset.screenLayout;document.querySelectorAll('[data-screen-layout]').forEach(x=>x.classList.toggle('active',x===b));setStatus('Screen placement updated.')}));
$('screenButton').addEventListener('click',()=>state.screen?stopScreen():startScreen());
$('cameraButton').addEventListener('click',()=>state.camera?stopCamera():startCamera());
$('microphoneButton').addEventListener('click',()=>state.mic?stopMic():startMic());
$('recordButton').addEventListener('click',startRecording);
$('exportButton').addEventListener('click',exportPng);$('exportPngButton').addEventListener('click',exportPng);
$('saveProjectButton').addEventListener('click',saveSetup);
$('resetProjectButton').addEventListener('click',()=>{localStorage.removeItem('geneart-vtuber-demo-setup');location.reload()});
$('previewModeButton').addEventListener('click',()=>{state.preview=!state.preview;document.body.classList.toggle('preview-mode',state.preview);$('previewModeButton').innerHTML=state.preview?'<span>◉</span> Exit preview':'<span>◉</span> Preview mode';});
$('fitStageButton').addEventListener('click',()=>{$('stageWrap').scrollIntoView({behavior:'smooth',block:'center'});toast('Preview fitted in the workspace.')});
$('privacyInfoButton').addEventListener('click',()=>toast('Media is processed locally by your browser. No GeneArt upload is made by this demo.'));
$('inspectorMoreButton').addEventListener('click',()=>toast('More advanced settings will be added after UI approval.'));
window.addEventListener('beforeunload',()=>{stopCamera();stopScreen();stopMic();if(state.avatarUrl)URL.revokeObjectURL(state.avatarUrl);if(state.recorder?.state==='recording')state.recorder.stop()});
loadSetup();switchWorkspace('anime-maker','avatar');render();
})();