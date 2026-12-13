(() => {
'use strict';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const canvas = $('#artboard');
const canvasWrap = $('#canvasWrap');
const selectionMarquee = $('#selectionMarquee');
const ctx = canvas.getContext('2d');
const signatureCanvas = $('#signatureCanvas');
const sigCtx = signatureCanvas.getContext('2d');
const stage = $('#canvasStage');
const props = $('#propertiesPanel');
const layersPanel = $('#layersPanel');
const assetsPanel = $('#assetsPanel');
const toast = $('#toast');
let doc, nextId=1, activeTool='select', activeColor=$('#activeColor').value, brushSize=8, zoom=1;
let brushOpacity=1, brushHardness=100, brushPreset='hard', spacePanHeld=false;
let pointerAction=null, cropRect=null, undoStack=[], redoStack=[], toastTimer=0, saveTimer=0;
let signatureInk=false, signatureDown=false, workspaces={image:null,ui:null,youtube:null};
const imageCache = new Map();

const templates = [
 {id:'social-post',name:'Social Post',cat:'Image',mode:'image',w:1080,h:1080,src:'templates/social-post.svg'},
 {id:'poster-a4',name:'Editorial Poster',cat:'Image',mode:'image',w:900,h:1273,src:'templates/poster-a4.svg'},
 {id:'story-vertical',name:'Story / Reel',cat:'Image',mode:'image',w:720,h:1280,src:'templates/story-vertical.svg'},
 {id:'product-ad',name:'Product Advertisement',cat:'Image',mode:'image',w:1080,h:1350,src:'templates/product-ad.svg'},
 {id:'channel-banner',name:'Channel Banner',cat:'Image',mode:'image',w:1280,h:720,src:'templates/channel-banner.svg'},
 {id:'ui-dashboard',name:'Web Dashboard',cat:'UI',mode:'ui',w:1440,h:900,src:'templates/ui-dashboard.svg'},
 {id:'ui-mobile-app',name:'Mobile App Screen',cat:'UI',mode:'ui',w:430,h:900,src:'templates/ui-mobile-app.svg'},
 {id:'ui-login',name:'Login Experience',cat:'UI',mode:'ui',w:1440,h:900,src:'templates/ui-login.svg'},
 {id:'ui-ecommerce',name:'E-commerce Landing',cat:'UI',mode:'ui',w:1440,h:900,src:'templates/ui-ecommerce.svg'},
 {id:'youtube-gaming',name:'Gaming Thumbnail',cat:'YouTube',mode:'youtube',w:1280,h:720,src:'templates/youtube-gaming.svg'},
 {id:'youtube-tutorial',name:'Tutorial Thumbnail',cat:'YouTube',mode:'youtube',w:1280,h:720,src:'templates/youtube-tutorial.svg'},
 {id:'youtube-reaction',name:'Reaction Thumbnail',cat:'YouTube',mode:'youtube',w:1280,h:720,src:'templates/youtube-reaction.svg'},
 {id:'youtube-tech-review',name:'Tech Review Thumbnail',cat:'YouTube',mode:'youtube',w:1280,h:720,src:'templates/youtube-tech-review.svg'},
 {id:'youtube-vlog',name:'Vlog Thumbnail',cat:'YouTube',mode:'youtube',w:1280,h:720,src:'templates/youtube-vlog.svg'}
];
const badges = [
 {id:'blue',name:'Blue Tick',detail:'Classic blue creator mark',base:'#1682df',ink:'#fff',shape:'circle',label:'✓'},
 {id:'cco',name:'CCO Tick',detail:'CCO creator mark',base:'#234c75',ink:'#edf8ff',shape:'shield',label:'CCO'},
 {id:'gold',name:'Golden Tick',detail:'Gold premium creator mark',base:'#d7a52c',ink:'#382809',shape:'seal',label:'✓'},
 {id:'creator',name:'Creator Tick',detail:'Creator profile badge',base:'#7959d8',ink:'#fff',shape:'circle',label:'✦'},
 {id:'official',name:'Official Badge',detail:'Official-style artwork label',base:'#2879a6',ink:'#fff',shape:'shield',label:'✓'},
 {id:'partner',name:'Partner Badge',detail:'Partner creator asset',base:'#249b8c',ink:'#fff',shape:'hex',label:'◆'},
 {id:'premium',name:'Premium Badge',detail:'Gold premium emblem',base:'#bd8c35',ink:'#231a08',shape:'seal',label:'★'},
 {id:'staff',name:'Staff Badge',detail:'Team and staff asset',base:'#d86f38',ink:'#fff',shape:'circle',label:'✓'},
 {id:'artist',name:'Artist Badge',detail:'Artist portfolio mark',base:'#d45b92',ink:'#fff',shape:'diamond',label:'✦'},
 {id:'verified',name:'Verified-style Tick',detail:'Decorative check mark',base:'#2b91ca',ink:'#fff',shape:'circle',label:'✓'}
];
const uiComponents = [
 {id:'heading',name:'Heading',desc:'Large title text',icon:'T'},
 {id:'button',name:'Button',desc:'Primary action button',icon:'▰'},
 {id:'card',name:'Content card',desc:'Card with title and text',icon:'▣'},
 {id:'input',name:'Input field',desc:'Form input visual',icon:'▱'},
 {id:'navbar',name:'Navigation bar',desc:'Top navigation bar',icon:'☰'},
 {id:'badge',name:'Badge',desc:'Status/category chip',icon:'●'},
 {id:'avatar',name:'Avatar',desc:'Profile circle',icon:'◉'},
 {id:'image',name:'Image block',desc:'Image placeholder',icon:'▧'}
];

function say(message) {
 toast.textContent=message;
 toast.classList.add('show');
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>toast.classList.remove('show'),2500);
}
function esc(v) {
 return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function clone(v){return JSON.parse(JSON.stringify(v));}
function makeLayer(type,extra) {
 const layer={id:'layer-'+(nextId++),type,name:type.charAt(0).toUpperCase()+type.slice(1),visible:true,locked:false,opacity:1,x:0,y:0,w:180,h:60};
 return Object.assign(layer,extra||{});
}
function newDocument(mode) {
 const dimensions={image:[1200,800,'Untitled image'],ui:[1440,900,'Untitled interface'],youtube:[1280,720,'YouTube thumbnail']}[mode];
 doc={mode:mode,width:dimensions[0],height:dimensions[1],resolution:72,title:dimensions[2],selected:null,layers:[]};
 doc.layers.push(makeLayer('rect',{name:'Background',x:0,y:0,w:doc.width,h:doc.height,fill:mode==='youtube'?'#152b42':'#ffffff',locked:true}));
 if(mode==='youtube'){
  doc.layers.push(makeLayer('text',{name:'Thumbnail headline',x:65,y:220,w:1000,h:120,text:'YOUR VIDEO TITLE',fontSize:78,color:'#ffffff',weight:'900',shadow:true}));
  doc.layers.push(makeLayer('text',{name:'Supporting line',x:72,y:365,w:900,h:56,text:'ADD A SHORT SECOND LINE',fontSize:27,color:'#ffffff',weight:'700'}));
 }
 if(mode==='ui')doc.layers.push(makeLayer('text',{name:'Interface heading',x:80,y:90,w:720,h:75,text:'Design your interface',fontSize:48,color:'#172b43',weight:'700'}));
 return doc;
}
function remember(){if(doc)workspaces[doc.mode]=clone(doc);}
function checkpoint(){
 if(!doc)return;
 undoStack.push(clone(doc));
 if(undoStack.length>60)undoStack.shift();
 redoStack=[];
}
function restore(s){
 doc=clone(s);
 nextId=Math.max(1,...doc.layers.map(l=>Number((l.id.match(/\d+/)||['0'])[0])+1));
 drawAll();scheduleSave();
}
function undo(){
 if(!undoStack.length){say('Nothing to undo.');return;}
 redoStack.push(clone(doc));restore(undoStack.pop());say('Undo complete.');
}
function redo(){
 if(!redoStack.length){say('Nothing to redo.');return;}
 undoStack.push(clone(doc));restore(redoStack.pop());say('Redo complete.');
}
function scheduleSave(){
 if(!doc)return;
 remember();
 $('#savedState').textContent='Saving…';
 clearTimeout(saveTimer);
 saveTimer=setTimeout(()=>{
  try{localStorage.setItem('artora-data-v3',JSON.stringify({active:doc.mode,workspaces,pages:pagesByMode,activePageIndexes}));$('#savedState').textContent='Saved locally';}
  catch(e){$('#savedState').textContent='Storage full';say('Browser storage is full. Save a project backup or export your PNG.');}
 },250);
}
function downloadBlob(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function dataUrlBlob(url){
 const parts=url.split(','),head=parts[0],data=parts[1]||'';
 const mime=(head.match(/:(.*?);/)||[])[1]||'image/png';
 const binary=atob(data),bytes=new Uint8Array(binary.length);
 for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
 return new Blob([bytes],{type:mime});
}
function saveProject(){
 remember();
 const project={app:'Artora',version:2,active:doc.mode,workspaces:workspaces,pages:pagesByMode,activePageIndexes:activePageIndexes};
 try{localStorage.setItem('artora-data-v3',JSON.stringify(project));}catch(e){}
 const blob=new Blob([JSON.stringify(project,null,2)],{type:'application/json'});
 downloadBlob(blob,(doc.title||'artora-project').replace(/[^\w-]+/g,'-').toLowerCase()+'.artora.json');
 $('#savedState').textContent='Project saved';
 say('Project backup downloaded and saved in this browser.');
}
function setTitle(title){
 doc.title=title||'Untitled design';
 $('#documentTitle').textContent=doc.title;
 document.title=doc.title+' — Artora';
}
function updateMeta(){
 $('#documentDimensions').textContent=doc.width+' × '+doc.height+' px';
 $('#layerCount').textContent=String(doc.layers.length);
 setTitle(doc.title);
}

function loadImage(src){
 if(!imageCache.has(src)){
  const img=new Image(),record={img:img,ready:false};
  img.onload=()=>{record.ready=true;renderCanvas();};
  img.onerror=()=>say('An image layer failed to load.');
  img.src=src;imageCache.set(src,record);
 }
 return imageCache.get(src);
}
function roundRect(x,y,w,h,r){
 ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);
 else ctx.rect(x,y,w,h);
}
function drawText(text,x,y,maxWidth,fontSize){
 const words=String(text||'').split(/\s+/);
 let line='',yy=y;
 for(const word of words){
  const trial=line?line+' '+word:word;
  if(line&&ctx.measureText(trial).width>maxWidth){ctx.fillText(line,x,yy);line=word;yy+=fontSize*1.2;}
  else line=trial;
 }
 if(line)ctx.fillText(line,x,yy);
}
function drawComponent(l){
 const x=l.x,y=l.y,w=l.w,h=l.h;
 ctx.textBaseline='middle';
 if(l.component==='button'){
  roundRect(x,y,w,h,8);ctx.fillStyle=l.fill||'#246fc0';ctx.fill();
  ctx.fillStyle='#fff';ctx.font='700 15px Arial';ctx.textAlign='center';ctx.fillText(l.text||'Get started',x+w/2,y+h/2,w-16);ctx.textAlign='left';
 }else if(l.component==='card'){
  roundRect(x,y,w,h,10);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#d8e1ea';ctx.stroke();
  ctx.fillStyle='#1b2e45';ctx.font='700 17px Arial';ctx.fillText(l.text||'Card title',x+15,y+29,w-30);
  ctx.fillStyle='#718196';ctx.font='12px Arial';ctx.fillText(l.subtitle||'Add a short description',x+15,y+57,w-30);
 }else if(l.component==='input'){
  roundRect(x,y,w,h,6);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#bdcbd8';ctx.stroke();
  ctx.fillStyle='#8392a2';ctx.font='12px Arial';ctx.fillText(l.text||'Enter your text',x+12,y+h/2,w-24);
 }else if(l.component==='navbar'){
  roundRect(x,y,w,h,7);ctx.fillStyle='#182b42';ctx.fill();
  ctx.fillStyle='#fff';ctx.font='700 12px Arial';ctx.fillText(l.text||'BRAND     Home     Features     About',x+15,y+h/2,w-30);
 }else if(l.component==='badge'){
  roundRect(x,y,w,h,h/2);ctx.fillStyle=l.fill||'#d9f3e9';ctx.fill();
  ctx.fillStyle=l.textColor||'#176c59';ctx.font='700 11px Arial';ctx.textAlign='center';ctx.fillText(l.text||'NEW',x+w/2,y+h/2);ctx.textAlign='left';
 }else if(l.component==='avatar'){
  ctx.beginPath();ctx.arc(x+w/2,y+h/2,Math.min(w,h)/2,0,Math.PI*2);ctx.fillStyle=l.fill||'#287dbb';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();
 }else if(l.component==='image'){
  roundRect(x,y,w,h,7);ctx.fillStyle='#e8f0f7';ctx.fill();ctx.strokeStyle='#97aec2';ctx.setLineDash([5,4]);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='#7e9cb5';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+14,y+h-14);ctx.lineTo(x+w*.42,y+h*.42);ctx.lineTo(x+w*.62,y+h*.62);ctx.lineTo(x+w-14,y+18);ctx.stroke();
  ctx.fillStyle='#54738d';ctx.font='11px Arial';ctx.fillText('IMAGE',x+13,y+17);
 }
}
function drawLayer(l){
 if(!l.visible)return;
 ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,Number(l.opacity==null?1:l.opacity)));
 if(l.type==='rect'){
  ctx.fillStyle=l.fill||'#ffffff';ctx.fillRect(l.x,l.y,l.w,l.h);
  if(l.stroke){ctx.strokeStyle=l.stroke;ctx.lineWidth=l.strokeWidth||1;ctx.strokeRect(l.x,l.y,l.w,l.h);}
 }else if(l.type==='path'){
  if(l.points&&l.points.length){
   ctx.globalCompositeOperation=l.erase?'destination-out':'source-over';
   ctx.strokeStyle=l.color||'#111111';ctx.lineWidth=l.size||8;ctx.lineCap='round';ctx.lineJoin='round';
   const pathBlur=Math.max(0,(100-Number(l.hardness==null?100:l.hardness))/100*(l.size||8)*.18);
   ctx.filter=pathBlur>0?'blur('+pathBlur+'px)':'none';
   ctx.beginPath();ctx.moveTo(l.points[0].x,l.points[0].y);
   l.points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));
   if(l.points.length===1)ctx.lineTo(l.points[0].x+.1,l.points[0].y+.1);
   ctx.stroke();
  }
 }else if(l.type==='text'){
  ctx.fillStyle=l.color||'#17283b';ctx.font=(l.fontStyle==='italic'?'italic ':'normal ')+(l.weight||'600')+' '+(l.fontSize||32)+'px '+(l.fontFamily||'Arial');
  ctx.textBaseline='top';
  if(l.shadow){ctx.shadowColor='#0009';ctx.shadowBlur=8;ctx.shadowOffsetY=3;}
  ctx.beginPath();ctx.rect(l.x,l.y,Math.max(10,l.w||700),Math.max(10,l.h||120));ctx.clip();
  drawText(l.text,l.x,l.y,Math.max(30,l.w||700),l.fontSize||32);
 }else if(l.type==='image'){
  const item=loadImage(l.src);
  if(item.ready){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(item.img,l.x,l.y,l.w,l.h);}
 }else if(l.type==='component')drawComponent(l);
 ctx.restore();
}
function getBounds(l){
 if(l.type==='path'&&l.points&&l.points.length){
  const xs=l.points.map(p=>p.x),ys=l.points.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),pad=l.size||8;
  return {x:minX-pad,y:minY-pad,w:Math.max(10,maxX-minX+pad*2),h:Math.max(10,maxY-minY+pad*2)};
 }
 return {x:l.x||0,y:l.y||0,w:Math.max(12,l.w||80),h:Math.max(12,l.h||35)};
}
function drawSelection(l){
 const b=getBounds(l);
 ctx.save();ctx.strokeStyle='#1689e6';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.strokeRect(b.x-2,b.y-2,b.w+4,b.h+4);ctx.setLineDash([]);
 ctx.fillStyle='#1689e6';
 [[b.x-3,b.y-3],[b.x+b.w-3,b.y-3],[b.x-3,b.y+b.h-3],[b.x+b.w-3,b.y+b.h-3]].forEach(p=>ctx.fillRect(p[0],p[1],6,6));
 ctx.restore();
}
function renderCanvas(showSelection){
 if(!doc)return;
 if(canvas.width!==doc.width)canvas.width=doc.width;
 if(canvas.height!==doc.height)canvas.height=doc.height;
 ctx.clearRect(0,0,doc.width,doc.height);
 doc.layers.forEach(drawLayer);
 const selected=doc.layers.find(l=>l.id===doc.selected);
 if(showSelection!==false&&selected&&!selected.locked)drawSelection(selected);
 if(showSelection!==false&&cropRect){
  ctx.save();ctx.fillStyle='rgba(0,120,215,.24)';ctx.fillRect(cropRect.x,cropRect.y,cropRect.w,cropRect.h);
  ctx.strokeStyle='#0878d1';ctx.lineWidth=2;ctx.setLineDash([7,4]);ctx.strokeRect(cropRect.x,cropRect.y,cropRect.w,cropRect.h);ctx.restore();
 }
}
function fitCanvas(){
 if(!doc)return;
 const pad=window.innerWidth<700?24:90;
 const scale=Math.min(Math.max(120,stage.clientWidth-pad)/doc.width,Math.max(120,stage.clientHeight-pad)/doc.height)*zoom;
 canvas.style.width=Math.round(doc.width*scale)+'px';
 canvas.style.height=Math.round(doc.height*scale)+'px';
 $('#zoomLabel').textContent=zoom===1?'Fit':Math.round(zoom*100)+'%';
}
function drawAll(){
 renderCanvas(true);updateMeta();renderProperties();renderLayers();renderAssets();fitCanvas();
 $$('.mode-button').forEach(b=>b.classList.toggle('active',b.dataset.mode===doc.mode));
}
function selectedLayer(){return doc.layers.find(l=>l.id===doc.selected)||null;}
function addLayer(layer){
 checkpoint();doc.layers.push(layer);doc.selected=layer.id;drawAll();scheduleSave();
 $('#stageHint').hidden=true;return layer;
}
function selectLayer(id){doc.selected=id;renderCanvas(true);renderProperties();renderLayers();}
function setInspector(name){
 $$('.inspector-tab').forEach(b=>b.classList.toggle('active',b.dataset.inspector===name));
 props.hidden=name!=='properties';layersPanel.hidden=name!=='layers';assetsPanel.hidden=name!=='assets';
}
function setTool(name){
 activeTool=name;$$('.tool-button').forEach(b=>b.classList.toggle('active',b.dataset.tool===name));
 const labels={select:'Select / move',brush:'Brush drawing',eraser:'Eraser',text:'Text placement',shape:'Rectangle shape',crop:'Crop area',image:'Insert image'};
 $('#toolStatus').textContent=labels[name]||name;
 canvas.style.cursor=name==='select'?'default':name==='text'?'text':name==='image'?'copy':'crosshair';
 if(name==='image')$('#imageFile').click();
}
$$('.tool-button').forEach(b=>b.addEventListener('click',()=>setTool(b.dataset.tool)));
$$('.inspector-tab').forEach(b=>b.addEventListener('click',()=>{
 setInspector(b.dataset.inspector);
 if(window.innerWidth<900)document.body.classList.add('mobile-inspector-open');
}));
function addText(x,y,initial){
 const value=window.prompt('Enter your text',initial||'Your text');
 if(value===null||!value.trim())return;
 const size=doc.mode==='youtube'?58:doc.mode==='ui'?36:44;
 addLayer(makeLayer('text',{name:value.slice(0,28),x:x,y:y,w:Math.max(100,Math.min(850,doc.width-x-20)),h:size*1.5,text:value,fontSize:size,color:activeColor,weight:'700',fontFamily:$('#textFontFamily')?$('#textFontFamily').value:'Arial',fontStyle:'normal'}));
}
function pointFromEvent(ev){
 const r=canvas.getBoundingClientRect();
 return {x:(ev.clientX-r.left)*doc.width/r.width,y:(ev.clientY-r.top)*doc.height/r.height};
}
function hitLayer(x,y){
 for(let i=doc.layers.length-1;i>=0;i--){
  const l=doc.layers[i];if(!l.visible||l.locked)continue;
  const b=getBounds(l);
  if(x>=b.x-6&&x<=b.x+b.w+6&&y>=b.y-6&&y<=b.y+b.h+6)return l;
 }
 return null;
}
function cropCanvas(box){
 const x=Math.max(0,Math.floor(box.x)),y=Math.max(0,Math.floor(box.y));
 const w=Math.min(doc.width-x,Math.floor(box.w)),h=Math.min(doc.height-y,Math.floor(box.h));
 if(w<18||h<18){say('Crop area is too small.');return;}
 renderCanvas(false);
 const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;
 tmp.getContext('2d').drawImage(canvas,x,y,w,h,0,0,w,h);
 const src=tmp.toDataURL('image/png');
 checkpoint();doc.width=w;doc.height=h;
 doc.layers=[makeLayer('image',{name:'Cropped artwork',src:src,x:0,y:0,w:w,h:h})];
 doc.selected=doc.layers[0].id;drawAll();scheduleSave();say('Canvas cropped.');
}
canvas.addEventListener('pointerdown',ev=>{
 if(!doc||(ev.pointerType==='mouse'&&ev.button!==0))return;
 const p=pointFromEvent(ev);$('#stageHint').hidden=true;
 if(activeTool==='text'){addText(p.x,p.y,'Your text');return;}
 if(activeTool==='image'){$('#imageFile').click();return;}
 ev.preventDefault();
 if(canvas.setPointerCapture)canvas.setPointerCapture(ev.pointerId);
 if(activeTool==='brush'||activeTool==='eraser'){
  checkpoint();
  const l=makeLayer('path',{name:activeTool==='brush'?'Brush stroke':'Eraser stroke',points:[p],color:activeColor,size:brushSize,erase:activeTool==='eraser'});
  doc.layers.push(l);doc.selected=l.id;pointerAction={kind:'paint',layer:l};renderCanvas();return;
 }
 if(activeTool==='shape'){
  checkpoint();const l=makeLayer('rect',{name:'Rectangle',x:p.x,y:p.y,w:1,h:1,fill:activeColor});
  doc.layers.push(l);doc.selected=l.id;pointerAction={kind:'shape',layer:l,start:p};renderCanvas();return;
 }
 if(activeTool==='crop'){cropRect={x:p.x,y:p.y,w:0,h:0};pointerAction={kind:'crop',start:p};renderCanvas();return;}
 const l=hitLayer(p.x,p.y);
 if(l){selectLayer(l.id);if(!l.locked){checkpoint();pointerAction={kind:'move',layer:l,start:p,originX:l.x||0,originY:l.y||0};}}
 else{doc.selected=null;renderCanvas();renderProperties();renderLayers();}
});
canvas.addEventListener('pointermove',ev=>{
 if(!pointerAction)return;
 const p=pointFromEvent(ev),a=pointerAction;
 if(a.kind==='paint'){a.layer.points.push(p);renderCanvas();}
 if(a.kind==='shape'){a.layer.x=Math.min(a.start.x,p.x);a.layer.y=Math.min(a.start.y,p.y);a.layer.w=Math.abs(p.x-a.start.x);a.layer.h=Math.abs(p.y-a.start.y);renderCanvas();}
 if(a.kind==='crop'){cropRect={x:Math.min(a.start.x,p.x),y:Math.min(a.start.y,p.y),w:Math.abs(p.x-a.start.x),h:Math.abs(p.y-a.start.y)};renderCanvas();}
 if(a.kind==='move'){a.layer.x=a.originX+p.x-a.start.x;a.layer.y=a.originY+p.y-a.start.y;renderCanvas();}
});
function finishPointer(){
 if(!pointerAction)return;const a=pointerAction;pointerAction=null;
 if(a.kind==='crop'&&cropRect){const box=Object.assign({},cropRect);cropRect=null;cropCanvas(box);return;}
 if(a.kind==='shape'&&(a.layer.w<4||a.layer.h<4)){doc.layers=doc.layers.filter(l=>l.id!==a.layer.id);doc.selected=null;}
 drawAll();scheduleSave();
}
canvas.addEventListener('pointerup',finishPointer);
canvas.addEventListener('pointercancel',finishPointer);

function renderProperties(){
 const l=selectedLayer();
 if(!l){
  props.innerHTML='<h3 class="panel-title">Document</h3>'+
   '<label class="field-label">Document name<input id="documentName" value="'+esc(doc.title)+'"></label>'+
   '<div class="panel-kicker">Canvas dimensions</div><div class="property-grid">'+
   '<label class="field-label">Width<input id="docWidth" type="number" min="1" max="6000" value="'+doc.width+'"></label>'+
   '<label class="field-label">Height<input id="docHeight" type="number" min="1" max="6000" value="'+doc.height+'"></label></div>'+
   '<div class="panel-actions"><button id="applySize" type="button">Apply size</button><button id="whiteBg" type="button">White background</button></div>'+
   '<p class="property-help">Select a canvas element or a layer to edit its position, size, colour and text.</p>';
  return;
 }
 let html='<h3 class="panel-title">Layer properties</h3>'+
 '<label class="field-label">Layer name<input data-prop="name" value="'+esc(l.name)+'"></label>'+
 '<div class="panel-kicker">Position & dimensions</div><div class="property-grid">'+
 '<label class="field-label">X<input data-prop="x" type="number" value="'+Math.round(l.x||0)+'"></label>'+
 '<label class="field-label">Y<input data-prop="y" type="number" value="'+Math.round(l.y||0)+'"></label>'+
 '<label class="field-label">Width<input data-prop="w" type="number" min="1" value="'+Math.round(l.w||80)+'"></label>'+
 '<label class="field-label">Height<input data-prop="h" type="number" min="1" value="'+Math.round(l.h||35)+'"></label></div>'+
 '<div class="panel-kicker">Appearance</div><label class="field-label">Opacity <span id="opacityText">'+Math.round((l.opacity==null?1:l.opacity)*100)+'%</span><input data-prop="opacity" type="range" min="0" max="100" value="'+Math.round((l.opacity==null?1:l.opacity)*100)+'"></label>';
 if(['rect','text','path','component'].includes(l.type))html+='<label class="field-label">Colour<input data-prop="'+(l.type==='rect'||l.type==='component'?'fill':'color')+'" type="color" value="'+esc(l.fill||l.color||'#236fce')+'"></label>';
 if(l.type==='text'||l.type==='component')html+='<label class="field-label">Text<input data-prop="text" value="'+esc(l.text||'')+'"></label>';
 if(l.type==='text')html+='<label class="field-label">Font family<select data-prop="fontFamily">'+
 ['Arial','Inter','Segoe UI','Helvetica','Verdana','Tahoma','Georgia','Times New Roman','Courier New','Trebuchet MS','Impact'].map(function(family){return '<option value="'+esc(family)+'" '+((l.fontFamily||'Arial')===family?'selected':'')+'>'+esc(family)+'</option>';}).join('')+
 '</select></label>'+
 '<div class="property-grid"><label class="field-label">Font size<input data-prop="fontSize" type="number" min="6" max="240" value="'+(l.fontSize||32)+'"></label>'+
 '<label class="field-label">Weight<select data-prop="weight"><option value="400" '+(l.weight==='400'?'selected':'')+'>Regular</option><option value="600" '+(l.weight==='600'?'selected':'')+'>Semi-bold</option><option value="700" '+(l.weight==='700'?'selected':'')+'>Bold</option><option value="900" '+(l.weight==='900'?'selected':'')+'>Black</option></select></label>'+
 '<label class="field-label">Style<select data-prop="fontStyle"><option value="normal" '+((l.fontStyle||'normal')==='normal'?'selected':'')+'>Normal</option><option value="italic" '+(l.fontStyle==='italic'?'selected':'')+'>Italic</option></select></label></div>';
 html+='<div class="panel-actions"><button id="duplicate" type="button">Duplicate</button><button id="deleteSelected" type="button">Delete</button></div>'+
 '<p class="property-help">Drag the selected layer to move it. Use the values above for precise placement.</p>';
 props.innerHTML=html;
}
function updateProp(key,value,rerender){
 const l=selectedLayer();if(!l)return;
 if(['x','y','w','h','fontSize'].includes(key))l[key]=Number(value);
 else if(key==='opacity')l.opacity=Number(value)/100;
 else l[key]=value;
 renderCanvas();
 if(rerender){renderProperties();renderLayers();}
 scheduleSave();
}
props.addEventListener('input',ev=>{
 const t=ev.target;
 if(t.id==='documentName'){setTitle(t.value);scheduleSave();return;}
 if(t.dataset.prop){
  updateProp(t.dataset.prop,t.value,false);
  if(t.dataset.prop==='opacity')$('#opacityText').textContent=t.value+'%';
 }
});
props.addEventListener('change',ev=>{if(ev.target.dataset.prop)updateProp(ev.target.dataset.prop,ev.target.value,true);});
function deleteSelected(){
 const l=selectedLayer();if(!l){say('Select a layer first.');return;}
 if(l.locked){say('This layer is locked.');return;}
 checkpoint();doc.layers=doc.layers.filter(a=>a.id!==l.id);doc.selected=null;drawAll();scheduleSave();say('Layer deleted.');
}
props.addEventListener('click',ev=>{
 if(ev.target.id==='duplicate'){
  const l=selectedLayer();if(!l)return;const copy=clone(l);copy.id='layer-'+nextId++;copy.name=l.name+' copy';copy.x=(l.x||0)+24;copy.y=(l.y||0)+24;addLayer(copy);say('Layer duplicated.');
 }
 if(ev.target.id==='deleteSelected')deleteSelected();
 if(ev.target.id==='applySize'){
  const w=Math.max(1,Math.min(6000,Number($('#docWidth').value)||doc.width)),h=Math.max(1,Math.min(6000,Number($('#docHeight').value)||doc.height));
  checkpoint();doc.width=w;doc.height=h;drawAll();scheduleSave();say('Canvas size updated.');
 }
 if(ev.target.id==='whiteBg'){
  const bg=doc.layers.find(a=>a.name==='Background');if(bg){checkpoint();bg.fill='#ffffff';renderCanvas();scheduleSave();}
 }
});

function renderLayers(){
 const rows=doc.layers.slice().reverse();
 $('#layerCount').textContent=String(rows.length);
 if(!rows.length){layersPanel.innerHTML='<div class="empty-state">No layers. Add text, shapes or images to begin.</div>';return;}
 let html='<h3 class="panel-title">Layers <span>'+rows.length+'</span></h3>'+
 '<div class="panel-actions"><button id="addEmptyLayer" type="button">＋ Empty layer</button><button id="deleteFromLayers" type="button">Delete</button></div><div class="layer-list">';
 rows.forEach(l=>{
  html+='<div class="layer-item '+(l.id===doc.selected?'selected':'')+'">'+
   '<button class="layer-visibility" data-vis="'+l.id+'" type="button" title="Toggle visibility">'+(l.visible?'◉':'○')+'</button>'+
   '<button class="layer-name" data-select="'+l.id+'" type="button">'+esc(l.name)+'<small class="layer-kind">'+esc(l.type)+'</small></button>'+
   '<button class="layer-order" data-up="'+l.id+'" type="button" title="Move forward">↑</button>'+
   '<button class="layer-delete" data-delete="'+l.id+'" type="button" title="Delete">×</button></div>';
 });
 layersPanel.innerHTML=html+'</div>';
}
layersPanel.addEventListener('click',ev=>{
 const vis=ev.target.closest('[data-vis]');if(vis){const l=doc.layers.find(a=>a.id===vis.dataset.vis);if(l){checkpoint();l.visible=!l.visible;drawAll();scheduleSave();}return;}
 const sel=ev.target.closest('[data-select]');if(sel){doc.selected=sel.dataset.select;drawAll();return;}
 const del=ev.target.closest('[data-delete]');if(del){doc.selected=del.dataset.delete;deleteSelected();return;}
 const up=ev.target.closest('[data-up]');if(up){const i=doc.layers.findIndex(a=>a.id===up.dataset.up);if(i>=0&&i<doc.layers.length-1){checkpoint();const row=doc.layers.splice(i,1)[0];doc.layers.splice(i+1,0,row);drawAll();scheduleSave();}return;}
 if(ev.target.id==='addEmptyLayer'){addLayer(makeLayer('paint',{name:'Paint layer',x:0,y:0,w:doc.width,h:doc.height,paintWidth:doc.width,paintHeight:doc.height,strokes:[],baseSrc:null,baseRect:null}));say('Empty paint layer added.');}
 if(ev.target.id==='deleteFromLayers')deleteSelected();
});

function renderAssets(){
 let cards=[];
 if(doc.mode==='ui')cards=uiComponents.map(c=>({id:'ui-'+c.id,name:c.name,desc:c.desc,icon:c.icon}));
 else if(doc.mode==='youtube')cards=[
  {id:'yt-title',name:'Add headline',desc:'Large video title',icon:'T'},
  {id:'yt-subtitle',name:'Add subtitle',desc:'Supporting line',icon:'Aa'},
  {id:'yt-callout',name:'Add callout badge',desc:'Highlight an important hook',icon:'✦'},
  {id:'place-image',name:'Place image',desc:'Import your subject',icon:'▧'},
  {id:'templates',name:'Thumbnail templates',desc:'Gaming, tutorial, vlog',icon:'▦'}
 ];
 else cards=[
  {id:'new-text',name:'Add text',desc:'Create editable text',icon:'T'},
  {id:'new-shape',name:'Add rectangle',desc:'Create a shape layer',icon:'□'},
  {id:'place-image',name:'Place image',desc:'Import a photo or graphic',icon:'▧'},
  {id:'templates',name:'Browse templates',desc:'Free starter designs',icon:'▦'},
  {id:'signature',name:'Signature Studio',desc:'Draw or type a signature',icon:'✒'},
  {id:'ticks',name:'Tick Library',desc:'Creator marks and badges',icon:'✓'}
 ];
 let html='<h3 class="panel-title">'+(doc.mode==='ui'?'UI components':doc.mode==='youtube'?'YouTube Studio':'Quick tools')+'</h3><div class="asset-grid">';
 cards.forEach(c=>{html+='<button class="asset-card" type="button" data-asset="'+c.id+'"><span class="asset-icon">'+esc(c.icon)+'</span><strong>'+esc(c.name)+'</strong><small>'+esc(c.desc)+'</small></button>';});
 assetsPanel.innerHTML=html+'</div><p class="asset-note">'+(doc.mode==='ui'?'Insert UI elements, then move them and edit their labels in Properties.':doc.mode==='youtube'?'Create a 1280 × 720 thumbnail. Add your own subject image and title, then export PNG.':'Every inserted item becomes a separate editable layer.')+'</p>';
}
assetsPanel.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-asset]');if(!b)return;const id=b.dataset.asset;
 if(id.indexOf('ui-')===0){addUiComponent(id.slice(3));return;}
 if(id==='new-text'||id==='yt-title'||id==='yt-subtitle'){addText(id==='yt-subtitle'?80:70,id==='yt-subtitle'?470:220,id==='yt-title'?'YOUR VIDEO TITLE':id==='yt-subtitle'?'Supporting line':'Your text');return;}
 if(id==='new-shape'){addLayer(makeLayer('rect',{name:'Rectangle',x:120,y:120,w:260,h:150,fill:activeColor}));return;}
 if(id==='yt-callout'){addLayer(makeLayer('component',{name:'Thumbnail callout',component:'badge',x:930,y:560,w:220,h:55,text:'WATCH NOW',fill:'#f1b52c',textColor:'#2b1b05'}));return;}
 if(id==='place-image'){$('#imageFile').click();return;}
 if(id==='templates'){openTemplates();return;}
 if(id==='signature'){$('#signatureModal').hidden=false;return;}
 if(id==='ticks'){$('#ticksModal').hidden=false;renderBadges();return;}
});
function addUiComponent(type){
 const specs={
  heading:{name:'Heading',w:400,h:70,text:'Your heading',fontSize:36,color:'#1c3048',weight:'700'},
  button:{name:'Button',w:180,h:48,text:'Get started',fill:'#246fc0'},
  card:{name:'Content card',w:280,h:120,text:'Card title',subtitle:'Add a short description'},
  input:{name:'Input field',w:270,h:44,text:'Enter your text'},
  navbar:{name:'Navigation bar',w:520,h:58,text:'BRAND     Home     Features     About'},
  badge:{name:'Badge',w:100,h:34,text:'NEW',fill:'#d9f3e9',textColor:'#176c59'},
  avatar:{name:'Avatar',w:70,h:70,fill:'#287dbb'},
  image:{name:'Image block',w:220,h:140}
 };
 const p=specs[type];if(!p)return;
 if(type==='heading'){
  addLayer(makeLayer('text',Object.assign({},p,{type:'text',name:p.name,x:Math.max(20,(doc.width-p.w)/2),y:Math.max(20,(doc.height-p.h)/2),fontFamily:'Arial'})));
 }else{
  addLayer(makeLayer('component',Object.assign({},p,{component:type,x:Math.max(20,(doc.width-p.w)/2),y:Math.max(20,(doc.height-p.h)/2)})));
 }
 setInspector('properties');say(p.name+' added. Drag it on the canvas to move it.');
}

function openTemplates(){
 $('#templateSearch').value='';
 $$('#templateFilters button').forEach(b=>b.classList.toggle('selected',b.dataset.filter==='All'));
 $('#templatesModal').hidden=false;renderTemplates();
}
function renderTemplates(){
 const q=$('#templateSearch').value.trim().toLowerCase();
 const filter=$('#templateFilters .selected')?.dataset.filter||'All';
 const items=templates.filter(t=>(filter==='All'||t.cat===filter)&&(t.name+' '+t.cat).toLowerCase().includes(q));
 let html='';
 items.forEach(t=>{html+='<article class="template-card"><img src="'+t.src+'" alt="'+esc(t.name)+' preview"><div class="template-info"><strong>'+esc(t.name)+'</strong><small>'+t.w+' × '+t.h+' px · '+t.cat+' · Free</small><button type="button" data-use-template="'+t.id+'">Use template</button></div></article>';});
 $('#templateGrid').innerHTML=html||'<div class="empty-state">No templates match your search.</div>';
}
$('#templatesAction').addEventListener('click',openTemplates);
$('#templateSearch').addEventListener('input',renderTemplates);
$('#templateFilters').addEventListener('click',ev=>{
 const b=ev.target.closest('[data-filter]');if(!b)return;
 $$('#templateFilters button').forEach(x=>x.classList.toggle('selected',x===b));renderTemplates();
});
$('#templateGrid').addEventListener('click',ev=>{
 const b=ev.target.closest('[data-use-template]');if(!b)return;
 const t=templates.find(x=>x.id===b.dataset.useTemplate);if(!t)return;
 if(doc.mode!==t.mode){remember();doc=workspaces[t.mode]?clone(workspaces[t.mode]):newDocument(t.mode);}
 checkpoint();doc.width=t.w;doc.height=t.h;doc.title=t.name;
 doc.layers=[makeLayer('rect',{name:'Canvas background',x:0,y:0,w:t.w,h:t.h,fill:t.mode==='youtube'?'#14283d':'#ffffff',locked:true}),makeLayer('image',{name:t.name+' template',src:t.src,x:0,y:0,w:t.w,h:t.h,locked:true})];
 doc.selected=null;
 if(t.mode==='youtube'){
  doc.layers.push(makeLayer('text',{name:'Editable headline',x:70,y:220,w:1000,h:110,text:'YOUR VIDEO TITLE',fontSize:76,color:'#ffffff',weight:'900',shadow:true}));
  doc.layers.push(makeLayer('text',{name:'Editable subtitle',x:76,y:360,w:850,h:52,text:'ADD YOUR SUPPORTING LINE',fontSize:26,color:'#ffffff',weight:'700'}));
 }
 $$('.mode-button').forEach(x=>x.classList.toggle('active',x.dataset.mode===t.mode));
 $('#templatesModal').hidden=true;zoom=1;drawAll();setInspector('layers');scheduleSave();say(t.name+' loaded. Add editable layers on top.');
});
$$('[data-close-modal]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.closeModal).hidden=true));
$$('.modal-backdrop').forEach(m=>m.addEventListener('click',ev=>{if(ev.target===m)m.hidden=true;}));

function signaturePoint(ev){
 const r=$('#signatureCanvas').getBoundingClientRect();
 return {x:(ev.clientX-r.left)*1000/r.width,y:(ev.clientY-r.top)*280/r.height};
}
$('#signatureCanvas').addEventListener('pointerdown',ev=>{
 ev.preventDefault();signatureDown=true;signatureInk=true;
 const c=$('#signatureCanvas');c.setPointerCapture(ev.pointerId);
 const p=signaturePoint(ev);
 const sc=$('#signatureCanvas').getContext('2d');
 sc.strokeStyle=$('#signatureColor').value;sc.lineWidth=Number($('#signatureWidth').value)*(1000/c.clientWidth);sc.lineCap='round';sc.lineJoin='round';
 sc.beginPath();sc.moveTo(p.x,p.y);sc.lineTo(p.x+.1,p.y+.1);sc.stroke();sc.beginPath();sc.moveTo(p.x,p.y);
});
$('#signatureCanvas').addEventListener('pointermove',ev=>{
 if(!signatureDown)return;const p=signaturePoint(ev);sigCtx.lineTo(p.x,p.y);sigCtx.stroke();
});
function endSignature(){signatureDown=false;}
$('#signatureCanvas').addEventListener('pointerup',endSignature);
$('#signatureCanvas').addEventListener('pointercancel',endSignature);
$('#clearSignature').addEventListener('click',()=>{
 sigCtx.clearRect(0,0,1000,280);signatureInk=false;
});
$$('[data-signature-mode]').forEach(b=>b.addEventListener('click',()=>{
 $$('.signature-tabs button').forEach(x=>x.classList.toggle('selected',x===b));
 const draw=b.dataset.signatureMode==='draw';
 $('#signatureDrawPane').hidden=!draw;$('#signatureTypePane').hidden=draw;
}));
function updateSignaturePreview(){
 const p=$('#typedSignaturePreview');p.textContent=$('#signatureText').value||'Your signature';p.className='typed-preview '+$('#signatureFont').value;
}
$('#signatureText').addEventListener('input',updateSignaturePreview);
$('#signatureFont').addEventListener('change',updateSignaturePreview);
$('#signatureAction').addEventListener('click',()=>$('#signatureModal').hidden=false);
$('#downloadSignature').addEventListener('click',()=>{
 if(!signatureInk){say('Draw your signature first.');return;}
 downloadBlob(dataUrlBlob($('#signatureCanvas').toDataURL('image/png')),'artora-signature.png');
 say('Transparent signature PNG downloaded.');
});
$('#insertSignature').addEventListener('click',()=>{
 if(!signatureInk){say('Draw your signature first.');return;}
 const src=$('#signatureCanvas').toDataURL('image/png');
 addLayer(makeLayer('image',{name:'Drawn signature',src:src,x:80,y:doc.height*.68,w:Math.min(500,doc.width*.48),h:140}));
 $('#signatureModal').hidden=true;say('Signature inserted as a movable layer.');
});
$('#insertTypedSignature').addEventListener('click',()=>{
 const text=$('#signatureText').value.trim();if(!text){say('Type your signature first.');return;}
 const f=$('#signatureFont').value;
 addLayer(makeLayer('text',{name:'Typed signature',x:80,y:doc.height*.68,w:600,h:90,text:text,fontSize:54,color:'#17263b',weight:'400',fontFamily:f==='serif'?'Georgia':f==='sans'?'Segoe Print':'cursive'}));
 $('#signatureModal').hidden=true;say('Typed signature inserted as editable text.');
});

function badgeSvg(b,label){
 const text=label||b.label;let shape='';
 if(b.shape==='shield')shape='<path d="M60 7 106 24v34q0 42-46 55Q14 100 14 58V24Z" fill="'+b.base+'" stroke="'+b.ink+'" stroke-width="4"/>';
 else if(b.shape==='seal')shape='<path d="M60 5 72 14 88 9 96 24 112 31 108 48 116 60 108 73 112 89 96 96 88 112 72 106 60 117 48 106 32 112 24 96 8 89 12 73 4 60 12 48 8 31 24 24 32 9 48 14Z" fill="'+b.base+'" stroke="'+b.ink+'" stroke-width="3"/>';
 else if(b.shape==='hex')shape='<path d="M34 7h52l27 53-27 53H34L7 60Z" fill="'+b.base+'" stroke="'+b.ink+'" stroke-width="4"/>';
 else if(b.shape==='diamond')shape='<path d="M60 5 115 60 60 115 5 60Z" fill="'+b.base+'" stroke="'+b.ink+'" stroke-width="4"/>';
 else shape='<circle cx="60" cy="60" r="52" fill="'+b.base+'" stroke="'+b.ink+'" stroke-width="4"/>';
 const glyph=text==='✓'?'<path d="m34 62 17 17 37-42" fill="none" stroke="'+b.ink+'" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>':
 '<text x="60" y="68" font-family="Arial" font-size="'+(text.length>6?17:text.length>3?22:29)+'" font-weight="bold" text-anchor="middle" fill="'+b.ink+'">'+esc(text)+'</text>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240">'+shape+glyph+'</svg>';
}
function renderBadges(){
 let html='';
 badges.forEach(b=>{
  const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(badgeSvg(b));
  html+='<button type="button" class="tick-card" data-badge="'+b.id+'"><img alt="" src="'+src+'"><span><strong>'+esc(b.name)+'</strong><small>'+esc(b.detail)+'</small></span></button>';
 });
 $('#tickGrid').innerHTML=html;
}
function addBadge(b,label){
 const name=label||b.name,src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(badgeSvg(b,label));
 addLayer(makeLayer('image',{name:name,src:src,x:doc.width*.68,y:doc.height*.14,w:150,h:150}));
 $('#ticksModal').hidden=true;say(name+' added as a movable layer.');
}
$('#ticksAction').addEventListener('click',()=>{$('#ticksModal').hidden=false;renderBadges();});
$('#tickGrid').addEventListener('click',ev=>{
 const b=ev.target.closest('[data-badge]');if(!b)return;
 const item=badges.find(x=>x.id===b.dataset.badge);if(item)addBadge(item);
});
$('#createCustomBadge').addEventListener('click',()=>{
 const label=$('#customBadgeText').value.trim().toUpperCase();if(!label){say('Enter a badge label first.');return;}
 addBadge({name:label,base:'#446d9d',ink:'#ffffff',shape:'shield',label:label},label);
});

function importImage(file){
 if(!file)return;
 if(!file.type.startsWith('image/')){say('Choose an image file.');return;}
 if(file.size>20*1024*1024){say('Please use an image smaller than 20 MB.');return;}
 const reader=new FileReader();
 reader.onerror=()=>say('Could not read that image file.');
 reader.onload=()=>{
  const img=new Image();
  img.onerror=()=>say('That image format could not be opened.');
  img.onload=()=>{
   const scale=Math.min(doc.width*.86/img.naturalWidth,doc.height*.86/img.naturalHeight,1);
   const w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
   addLayer(makeLayer('image',{name:file.name||'Imported image',src:reader.result,x:Math.round((doc.width-w)/2),y:Math.round((doc.height-h)/2),w:w,h:h}));
   setInspector('properties');
   say('Image imported as a new layer.');setTool('select');
  };
  img.src=reader.result;
 };
 reader.readAsDataURL(file);
}
$('#imageFile').addEventListener('change',ev=>{const f=ev.target.files&&ev.target.files[0];if(f)importImage(f);else setTool('select');ev.target.value='';});
$('#imageFile').addEventListener('cancel',()=>setTool('select'));

function exportPng(){
 renderCanvas(false);
 try{downloadBlob(dataUrlBlob(canvas.toDataURL('image/png')),(doc.title||'artora-design').replace(/[^\w-]+/g,'-').toLowerCase()+'.png');say('PNG exported.');}
 catch(e){say('PNG export failed. Make sure imported images have finished loading.');}
 renderCanvas(true);
}
$('#exportPng').addEventListener('click',exportPng);
$('#saveProject').addEventListener('click',saveProject);
$('#openImage').addEventListener('click',()=>$('#imageFile').click());
$('#openProject').addEventListener('click',()=>$('#projectFile').click());
$('#projectFile').addEventListener('change',ev=>{
 const file=ev.target.files&&ev.target.files[0];if(!file)return;
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const obj=JSON.parse(reader.result),packs=obj.workspaces?obj.workspaces:{[obj.mode||'image']:obj};
   const mode=obj.active||Object.keys(packs)[0];
   if(!packs[mode]||!Array.isArray(packs[mode].layers))throw new Error('Invalid project');
   workspaces=packs;
    if(obj.pages&&typeof obj.pages==='object')pagesByMode=obj.pages;
    if(obj.activePageIndexes&&typeof obj.activePageIndexes==='object')activePageIndexes=obj.activePageIndexes;
    if(!Array.isArray(pagesByMode[mode])||!pagesByMode[mode].length)pagesByMode[mode]=[clone(packs[mode])];
    doc=clone(pagesByMode[mode][activePageIndexes[mode]||0]||packs[mode]);
    undoStack=[];redoStack=[];drawAll();renderPageTabs();syncStartScreen();setInspector(doc.mode==='image'?'layers':'assets');scheduleSave();say('Artora project opened.');
  }catch(e){say('That file is not a valid Artora project.');}
 };
 reader.onerror=()=>say('Could not read project file.');
 reader.readAsText(file);ev.target.value='';
});
$('#newDocument').addEventListener('click',createNewPage);
$('#undoAction').addEventListener('click',undo);$('#redoAction').addEventListener('click',redo);
$('#zoomIn').addEventListener('click',()=>{zoom=Math.min(2.5,zoom*1.15);fitCanvas();});
$('#zoomOut').addEventListener('click',()=>{zoom=Math.max(.35,zoom/1.15);fitCanvas();});
$('#fitCanvas').addEventListener('click',()=>{zoom=1;fitCanvas();});
$('#clearSelection').addEventListener('click',()=>{doc.selected=null;renderCanvas();renderProperties();renderLayers();});
$('#activeColor').addEventListener('input',ev=>{
  activeColor=ev.target.value;
  if(paintWheelColor&&paintWheelColor.value!==activeColor)paintWheelColor.value=activeColor;
});
$('#brushSize').addEventListener('input',ev=>{brushSize=Number(ev.target.value);$('#brushSizeValue').textContent=brushSize+' px';});
$('#toggleInspector').addEventListener('click',()=>document.body.classList.toggle('mobile-inspector-open'));
document.addEventListener('pointerdown',ev=>{
 if(window.innerWidth<900&&document.body.classList.contains('mobile-inspector-open')&&ev.target.closest('.canvas-stage'))document.body.classList.remove('mobile-inspector-open');
});
document.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){$$('.modal-backdrop').forEach(m=>m.hidden=true);document.body.classList.remove('mobile-inspector-open');}
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='z'){ev.preventDefault();ev.shiftKey?redo():undo();}
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='y'){ev.preventDefault();redo();}
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='s'){ev.preventDefault();saveProject();}
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='o'){ev.preventDefault();requestOpenImageAsPage();}
 if(ev.key==='Delete'&&activeSelectionMask&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){ev.preventDefault();deleteImagePixelsInSelection();return;}if(ev.key==='Delete'&&selectedLayer()&&!selectedLayer().locked&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))deleteSelected();
});
function startMode(mode){
 if(doc.mode===mode)return;remember();
 doc=workspaces[mode]?clone(workspaces[mode]):newDocument(mode);
 undoStack=[];redoStack=[];cropRect=null;zoom=1;
 drawAll();setInspector(mode==='image'?'layers':'assets');scheduleSave();
 say(mode==='youtube'?'YouTube thumbnail studio ready.':mode==='ui'?'UI design studio ready.':'Image editor ready.');
}
$$('.mode-button').forEach(b=>b.addEventListener('click',()=>startMode(b.dataset.mode)));


/* Paint.NET-style interaction upgrade: accurate transform handles, direct text editing,
   live circular brush/eraser cursor, and local background colour removal. */
let eraserSize = 24;
let backgroundPickMode = false;
let backgroundSample = null;
let backgroundLayerId = null;
let editingTextLayer = null;
let textOriginalValue = '';
let brushCursor = $('#brushCursor');
let textEditor = $('#textEditor');

drawSelection = function(layer) {
 const b=getBounds(layer);
 if(activeTool!=='select')return;
 const r=canvas.getBoundingClientRect(),scale=doc.width/Math.max(1,r.width);
 const handleSize=12*scale,half=handleSize/2;
 ctx.save();ctx.setLineDash([]);
 ctx.strokeStyle='rgba(35,145,208,.65)';ctx.lineWidth=4*scale;ctx.strokeRect(b.x,b.y,b.w,b.h);
 ctx.strokeStyle='#087bb5';ctx.lineWidth=1.8*scale;ctx.setLineDash([6*scale,3*scale]);ctx.strokeRect(b.x,b.y,b.w,b.h);ctx.setLineDash([]);
 const points=[[b.x,b.y],[b.x+b.w/2,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h/2],[b.x+b.w,b.y+b.h],[b.x+b.w/2,b.y+b.h],[b.x,b.y+b.h],[b.x,b.y+b.h/2]];
 points.forEach(function(p){
  const cx=Math.max(half,Math.min(doc.width-half,p[0]));
  const cy=Math.max(half,Math.min(doc.height-half,p[1]));
  ctx.fillStyle='#fff';ctx.strokeStyle='#075b91';ctx.lineWidth=2*scale;
  ctx.shadowColor='rgba(0,35,65,.65)';ctx.shadowBlur=2*scale;
  ctx.beginPath();ctx.rect(cx-half,cy-half,handleSize,handleSize);ctx.fill();ctx.stroke();
 });
 ctx.restore();
};;

function selectionHandleAt(layer, point) {
 const b = getBounds(layer);
 const points = [
  {name:'nw',x:b.x,y:b.y},{name:'n',x:b.x+b.w/2,y:b.y},{name:'ne',x:b.x+b.w,y:b.y},
  {name:'e',x:b.x+b.w,y:b.y+b.h/2},{name:'se',x:b.x+b.w,y:b.y+b.h},
  {name:'s',x:b.x+b.w/2,y:b.y+b.h},{name:'sw',x:b.x,y:b.y+b.h},
  {name:'w',x:b.x,y:b.y+b.h/2}
 ];
 const radius = Math.max(12, 14 * doc.width / canvas.getBoundingClientRect().width);
 for (const h of points) {
  if (Math.abs(point.x-h.x)<=radius && Math.abs(point.y-h.y)<=radius) return h.name;
 }
 return null;
}
function resizeCursorForHandle(handle) {
 if(!handle)return 'default';
 if(handle==='n'||handle==='s')return 'ns-resize';
 if(handle==='e'||handle==='w')return 'ew-resize';
 if(handle==='nw'||handle==='se')return 'nwse-resize';
 if(handle==='ne'||handle==='sw')return 'nesw-resize';
 return 'default';
}
function resizeLayerFromOriginal(layer, original, handle, startPoint, currentPoint) {
 const ob = getBounds(original);
 let left=ob.x, top=ob.y, right=ob.x+ob.w, bottom=ob.y+ob.h;
 const dx=currentPoint.x-startPoint.x, dy=currentPoint.y-startPoint.y;
 if (handle.indexOf('w')>=0) left=Math.min(right-8,ob.x+dx);
 if (handle.indexOf('e')>=0) right=Math.max(left+8,ob.x+ob.w+dx);
 if (handle.indexOf('n')>=0) top=Math.min(bottom-8,ob.y+dy);
 if (handle.indexOf('s')>=0) bottom=Math.max(top+8,ob.y+ob.h+dy);
 const next={x:left,y:top,w:right-left,h:bottom-top};
 if (layer.type==='path') {
  const sx=next.w/Math.max(1,ob.w), sy=next.h/Math.max(1,ob.h);
  layer.points=original.points.map(function(p){return {x:next.x+(p.x-ob.x)*sx,y:next.y+(p.y-ob.y)*sy};});
 } else {
  layer.x=next.x;layer.y=next.y;layer.w=next.w;layer.h=next.h;
  if(layer.type==='text') {
   const scale=Math.min(next.w/Math.max(1,ob.w),next.h/Math.max(1,ob.h));
   layer.fontSize=Math.max(6,Math.min(240,Math.round((original.fontSize||32)*scale)));
  }
 }
}
function cursorDiameter() {
 const size=activeTool==='eraser'?eraserSize:brushSize;
 const scale=canvas.getBoundingClientRect().width/Math.max(1,doc.width);
 return Math.max(2,size*scale);
}
function updateBrushCursor(event) {
 if (!brushCursor || !doc || (activeTool!=='brush'&&activeTool!=='eraser')) {
  if(brushCursor)brushCursor.style.display='none';
  return;
 }
 const rect=canvas.getBoundingClientRect();
 if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) {
  brushCursor.style.display='none';return;
 }
 const diameter=cursorDiameter();
 brushCursor.style.display='block';
 brushCursor.style.left=(event.clientX-rect.left)+'px';
 brushCursor.style.top=(event.clientY-rect.top)+'px';
 brushCursor.style.width=diameter+'px';
 brushCursor.style.height=diameter+'px';
 brushCursor.style.borderColor=activeTool==='eraser'?'#fff':'#fff';
}
canvas.addEventListener('pointerleave',function(){if(brushCursor)brushCursor.style.display='none';});
canvas.addEventListener('pointermove',updateBrushCursor,true);
canvas.addEventListener('pointerdown',updateBrushCursor,true);

function positionTextEditor() {
 if(!editingTextLayer||!textEditor||textEditor.hidden)return;
 const layer=editingTextLayer;
 const canvasRect=canvas.getBoundingClientRect();
 const wrapRect=$('#canvasWrap').getBoundingClientRect();
 const scaleX=canvasRect.width/doc.width, scaleY=canvasRect.height/doc.height;
 textEditor.style.left=(canvasRect.left-wrapRect.left+layer.x*scaleX)+'px';
 textEditor.style.top=(canvasRect.top-wrapRect.top+layer.y*scaleY)+'px';
 textEditor.style.width=Math.max(70,layer.w*scaleX)+'px';
 textEditor.style.height=Math.max(30,layer.h*scaleY)+'px';
 textEditor.style.fontSize=Math.max(8,(layer.fontSize||32)*scaleY)+'px';
 textEditor.style.fontWeight=layer.weight||'700';
 textEditor.style.fontFamily=layer.fontFamily||'Arial';textEditor.style.fontStyle=layer.fontStyle||'normal';
 textEditor.style.color=layer.color||'#17283b';
 textEditor.style.textAlign=layer.align||'left';
}
function commitTextEdit(cancel) {
 if(!editingTextLayer)return;
 const layer=editingTextLayer;
 const editedText=textEditor.value;
 if(cancel){
  layer.text=textOriginalValue;
 }else if(editedText!==textOriginalValue){
  layer.text=textOriginalValue;
  checkpoint('Edit text');
  layer.text=editedText;
 }else{
  layer.text=editedText;
 }
 layer.name=(layer.text||'Text').trim().slice(0,28)||'Text';
 editingTextLayer=null;
 textEditor.hidden=true;
 renderCanvas(true);renderProperties();renderLayers();scheduleSave();
 if(activeTool==='text')setTool('select');
}
function beginTextEdit(layer) {
 editingTextLayer=layer;
 textOriginalValue=layer.text||'';
 textEditor.value=layer.text||'';
 textEditor.hidden=false;
 positionTextEditor();
 textEditor.focus();
 textEditor.select();
}
textEditor.addEventListener('input',function(){
 if(!editingTextLayer)return;
 editingTextLayer.text=textEditor.value;
 renderCanvas(false);
});
textEditor.addEventListener('blur',function(){commitTextEdit(false);});
textEditor.addEventListener('keydown',function(event){
 if(event.key==='Escape'){event.preventDefault();commitTextEdit(true);}
 if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)){event.preventDefault();commitTextEdit(false);}
});
const previousFitCanvas=fitCanvas;
fitCanvas=function(){previousFitCanvas();positionTextEditor();};
const previousSetTool=setTool;
setTool=function(name){
 if(editingTextLayer&&name!=='text')commitTextEdit(false);
 if(name==='background'){
  previousSetTool('select');
  $$('.tool-button').forEach(function(button){button.classList.toggle('active',button.dataset.tool==='background');});
  $('#toolStatus').textContent='Background remover';
  if(brushCursor)brushCursor.style.display='none';
  openBackgroundRemover();
  return;
 }
 previousSetTool(name);
 if(brushCursor)brushCursor.style.display='none';
 const settings=$('.tool-settings');
 if(settings){
  const brushLabel=settings.querySelector('label[for="brushSize"]');
  const eraserLabel=settings.querySelector('label[for="eraserSize"]');
  const colourLabel=settings.querySelector('label[for="activeColor"]');
  const eraserMode=name==='eraser';
  if(brushLabel)brushLabel.style.display=eraserMode?'none':'flex';
  if($('#brushSize'))$('#brushSize').style.display=eraserMode?'none':'block';
  if(eraserLabel)eraserLabel.style.display=eraserMode?'flex':'none';
  if($('#eraserSize'))$('#eraserSize').style.display=eraserMode?'block':'none';
  if(colourLabel)colourLabel.style.display=eraserMode?'none':'flex';
  if($('#activeColor'))$('#activeColor').style.display=eraserMode?'none':'block';
 }
 renderCanvas(true);
};

addText=function(x,y,initial){
 const size=doc.mode==='youtube'?58:doc.mode==='ui'?36:44;
 const layer=makeLayer('text',{name:'Text',x:Math.max(0,x),y:Math.max(0,y),w:Math.max(130,Math.min(700,doc.width-x-20)),h:size*2,text:initial||'Text',fontSize:size,color:activeColor,weight:'700',fontFamily:'Arial'});
 addLayer(layer);
 setTool('text');
 beginTextEdit(layer);
};

function pointerDownUpgrade(event) {
 if(!doc||(event.pointerType==='mouse'&&event.button!==0))return;
 const point=pointFromEvent(event);
 if(backgroundPickMode) {
  event.preventDefault();event.stopImmediatePropagation();
  const layer=doc.layers.find(function(l){return l.id===backgroundLayerId;});
  if(!layer||layer.type!=='image'){backgroundPickMode=false;say('Select an image layer first.');return;}
  if(point.x<layer.x||point.y<layer.y||point.x>layer.x+layer.w||point.y>layer.y+layer.h){say('Tap inside the selected image to sample its background.');return;}
  const record=loadImage(layer.src);
  if(!record.ready){say('Image is still loading. Try again in a moment.');return;}
  const sx=Math.max(0,Math.min(record.img.naturalWidth-1,Math.floor((point.x-layer.x)*record.img.naturalWidth/layer.w)));
  const sy=Math.max(0,Math.min(record.img.naturalHeight-1,Math.floor((point.y-layer.y)*record.img.naturalHeight/layer.h)));
  const sampleCanvas=document.createElement('canvas');sampleCanvas.width=1;sampleCanvas.height=1;
  const sampleCtx=sampleCanvas.getContext('2d');sampleCtx.drawImage(record.img,sx,sy,1,1,0,0,1,1);
  const rgba=sampleCtx.getImageData(0,0,1,1).data;
  backgroundSample=[rgba[0],rgba[1],rgba[2]];
  backgroundSamplePoint={x:sx,y:sy};
  setTool('select');
  $('#sampledColourChip').style.background='rgb('+backgroundSample.join(',')+')';
  $('#sampledColourText').textContent='Sampled RGB '+backgroundSample.join(' / ');
  $('#removeSampledBackground').disabled=false;
  backgroundPickMode=false;$('#backgroundModal').hidden=false;
  say('Background colour sampled. Adjust tolerance, then remove it.');
  return;
 }
 if(activeTool==='text') {
  event.preventDefault();event.stopImmediatePropagation();
  if(editingTextLayer)commitTextEdit(false);
  addText(point.x,point.y,'Text');
  return;
 }
 if(activeTool==='image') {
  event.preventDefault();event.stopImmediatePropagation();
  $('#imageFile').click();return;
 }
 event.preventDefault();event.stopImmediatePropagation();
 if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
 $('#stageHint').hidden=true;
 if(activeTool==='brush'||activeTool==='eraser') {
  checkpoint();
  const isErase=activeTool==='eraser';
  const layer=makeLayer('path',{
    name:isErase?'Eraser stroke':'Brush stroke',
    points:[point],color:activeColor,
    size:isErase?eraserSize:(brushPreset==='pencil'?1:brushSize),
    opacity:brushPreset==='marker'?Math.min(brushOpacity,.58):brushOpacity,
    hardness:brushPreset==='soft'?Math.min(brushHardness,48):100,
    brushPreset:brushPreset,
    erase:isErase
  });
  doc.layers.push(layer);doc.selected=layer.id;
  pointerAction={kind:'paint',layer:layer};
  renderCanvas(false);updateBrushCursor(event);return;
 }
 if(activeTool==='shape') {
  checkpoint();
  const layer=makeLayer('rect',{name:'Rectangle',x:point.x,y:point.y,w:1,h:1,fill:activeColor,shapeStyle:$('#shapeMode').value,color:activeColor,stroke:activeColor,strokeWidth:2});
  doc.layers.push(layer);doc.selected=layer.id;
  pointerAction={kind:'shape',layer:layer,start:point};
  renderCanvas(false);return;
 }
 if(activeTool==='crop') {
  cropRect={x:point.x,y:point.y,w:0,h:0};
  pointerAction={kind:'crop',start:point};renderCanvas(true);return;
 }
 if(activeTool==='select') {
  const selected=selectedLayer();
  if(selected&&!selected.locked) {
   const handle=selectionHandleAt(selected,point);
   if(handle) {
    checkpoint();
    pointerAction={kind:'resize',layer:selected,original:clone(selected),handle:handle,start:point};
    return;
   }
  }
  const hit=hitLayer(point.x,point.y);
  if(hit) {
   doc.selected=hit.id;renderCanvas(true);renderProperties();renderLayers();
   if(!hit.locked) {
    checkpoint();
    pointerAction={kind:'move',layer:hit,original:clone(hit),start:point,originX:hit.x||0,originY:hit.y||0};
   }
  } else {
   doc.selected=null;renderCanvas(false);renderProperties();renderLayers();
  }
 }
}
function pointerMoveUpgrade(event) {
 updateBrushCursor(event);
 if(!pointerAction)return;
 event.preventDefault();event.stopImmediatePropagation();
 const point=pointFromEvent(event),action=pointerAction;
 if(action.kind==='paint') {
  action.layer.points.push(point);renderCanvas(false);
 } else if(action.kind==='shape') {
  action.layer.x=Math.min(action.start.x,point.x);action.layer.y=Math.min(action.start.y,point.y);
  action.layer.w=Math.abs(point.x-action.start.x);action.layer.h=Math.abs(point.y-action.start.y);renderCanvas(false);
 } else if(action.kind==='crop') {
  cropRect={x:Math.min(action.start.x,point.x),y:Math.min(action.start.y,point.y),w:Math.abs(point.x-action.start.x),h:Math.abs(point.y-action.start.y)};
  renderCanvas(true);
 } else if(action.kind==='move') {
  const dx=point.x-action.start.x,dy=point.y-action.start.y;
  if(action.layer.type==='path') {
   action.layer.points=action.original.points.map(function(p){return {x:p.x+dx,y:p.y+dy};});
  } else {
   action.layer.x=action.originX+dx;action.layer.y=action.originY+dy;
  }
  renderCanvas(true);
 } else if(action.kind==='resize') {
  resizeLayerFromOriginal(action.layer,action.original,action.handle,action.start,point);
  renderCanvas(true);
 }
}
function pointerFinishUpgrade(event) {
 if(!pointerAction)return;
 event.preventDefault();event.stopImmediatePropagation();
 const action=pointerAction;pointerAction=null;
 if(action.kind==='crop'&&cropRect) {
  const selection=Object.assign({},cropRect);cropRect=null;cropCanvas(selection);return;
 }
 if(action.kind==='shape'&&(action.layer.w<4||action.layer.h<4)) {
  doc.layers=doc.layers.filter(function(l){return l.id!==action.layer.id;});doc.selected=null;
 }
 drawAll();scheduleSave();
 if(event.pointerType!=='mouse'&&brushCursor)brushCursor.style.display='none';
}
canvas.addEventListener('pointerdown',pointerDownUpgrade,true);
canvas.addEventListener('pointermove',pointerMoveUpgrade,true);
canvas.addEventListener('pointerup',pointerFinishUpgrade,true);
canvas.addEventListener('pointercancel',pointerFinishUpgrade,true);

$('#brushSize').addEventListener('input',function(){
 brushSize=Number(this.value);$('#brushSizeValue').textContent=brushSize+' px';
 if(activeTool==='brush')say('Brush size: '+brushSize+' px');
});
$('#eraserSize').addEventListener('input',function(){
 eraserSize=Number(this.value);$('#eraserSizeValue').textContent=eraserSize+' px';
 if(activeTool==='eraser')say('Eraser size: '+eraserSize+' px');
});
$('#activeColor').addEventListener('change',function(){
 activeColor=this.value;
 if(activeTool==='brush')say('Brush colour updated.');
});

const previousRenderProperties=renderProperties;
renderProperties=function(){
 previousRenderProperties();
 const layer=selectedLayer();
 if(layer&&layer.type==='image') {
  const button=document.createElement('button');
  button.type='button';button.id='openBackgroundRemover';button.className='primary-button';
  button.style.width='100%';button.style.marginTop='10px';button.textContent='Remove background';
  props.appendChild(button);
  const hasSelection=!!activeSelectionMask;
  props.insertAdjacentHTML('beforeend',
   '<section class="image-layer-workbench" aria-label="Selected image actions">'+
    '<div class="image-layer-workbench-title">IMAGE LAYER</div>'+
    '<div class="image-layer-workbench-grid">'+
     '<button type="button" id="imageLayerFit">Fit</button>'+
     '<button type="button" id="imageLayerCenter">Center</button>'+
     '<button type="button" id="imageLayerCrop" '+(hasSelection?'':'disabled')+'>Crop selection</button>'+
     '<button type="button" id="imageLayerCut" '+(hasSelection?'':'disabled')+'>Cut to layer</button>'+
     '<button type="button" id="imageLayerClear" '+(hasSelection?'':'disabled')+'>Clear pixels</button>'+
    '</div>'+
    '<p>Insert image adds another editable layer above the current artwork. Drag an edge or corner handle on the canvas to resize this image.</p>'+
   '</section>');
 }
};
props.addEventListener('click',function(event){
 const id=event.target&&event.target.id;
 if(id==='imageLayerFit'){fitSelectedImageToCanvas();return;}
 if(id==='imageLayerCenter'){centerSelectedImage();return;}
 if(id==='imageLayerCrop'){cropSelectedImageToSelection();return;}
 if(id==='imageLayerCut'){copySelectionToLayer(true);return;}
 if(id==='imageLayerClear'){deleteImagePixelsInSelection();return;}
});
const previousRenderAssets=renderAssets;
renderAssets=function(){
 previousRenderAssets();
 if(doc.mode==='image') {
  const grid=assetsPanel.querySelector('.asset-grid');
  if(grid)grid.insertAdjacentHTML('beforeend','<button class="asset-card" type="button" data-asset="background-remover"><span class="asset-icon">◐</span><strong>Background Remover</strong><small>Remove a plain background from an image layer</small></button>');
 }
};
function getBackgroundLayer(){
 let layer=selectedLayer();
 if(layer&&layer.type==='image')return layer;
 for(let i=doc.layers.length-1;i>=0;i--)if(doc.layers[i].type==='image'&&!doc.layers[i].locked)return doc.layers[i];
 return null;
}
function waitForImage(src){
 return new Promise(function(resolve,reject){
  const rec=loadImage(src);
  if(rec.ready){resolve(rec.img);return;}
  if(!rec.img.complete){
   rec.img.addEventListener('load',function(){resolve(rec.img);},{once:true});
   rec.img.addEventListener('error',function(){reject(new Error('Image failed to load'));},{once:true});
  } else if(rec.img.naturalWidth)resolve(rec.img);
  else reject(new Error('Image failed to load'));
 });
}
function colourNear(data,index,seeds,tolerance){
 const offset=index*4;
 if(data[offset+3]<8)return true;
 const threshold=tolerance*tolerance*3;
 for(let i=0;i<seeds.length;i++){
  const seed=seeds[i],dr=data[offset]-seed[0],dg=data[offset+1]-seed[1],db=data[offset+2]-seed[2];
  if(dr*dr+dg*dg+db*db<=threshold)return true;
 }
 return false;
}
async function removeImageBackground(layer,seeds,tolerance){
 if(!layer||layer.type!=='image'){say('Select an image layer first.');return;}
 try {
  say('Removing background…');
  const img=await waitForImage(layer.src);
  const width=img.naturalWidth,height=img.naturalHeight,total=width*height;
  if(!width||!height)throw new Error('Image dimensions are invalid');
  if(total>12000000)throw new Error('This image is very large. Resize it to 12 megapixels or less for local background removal.');
  const temp=document.createElement('canvas');temp.width=width;temp.height=height;
  const tempCtx=temp.getContext('2d',{willReadFrequently:true});tempCtx.drawImage(img,0,0);
  const imageData=tempCtx.getImageData(0,0,width,height),data=imageData.data;
  const colors=seeds&&seeds.length?seeds:[
   [data[0],data[1],data[2]],
   [data[(width-1)*4],data[(width-1)*4+1],data[(width-1)*4+2]],
   [data[((height-1)*width)*4],data[((height-1)*width)*4+1],data[((height-1)*width)*4+2]],
   [data[(total-1)*4],data[(total-1)*4+1],data[(total-1)*4+2]]
  ];
  const visited=new Uint8Array(total),queue=new Uint32Array(total);
  let head=0,tail=0;
  function add(index){
   if(index<0||index>=total||visited[index])return;
   visited[index]=1;
   if(colourNear(data,index,colors,tolerance))queue[tail++]=index;
  }
  if(seeds&&seeds.length&&seeds[0].index!=null)add(seeds[0].index);
  else {add(0);add(width-1);add((height-1)*width);add(total-1);}
  while(head<tail){
   const index=queue[head++];data[index*4+3]=0;
   const x=index%width,y=(index/width)|0;
   if(x>0)add(index-1);
   if(x<width-1)add(index+1);
   if(y>0)add(index-width);
   if(y<height-1)add(index+width);
  }
  tempCtx.putImageData(imageData,0,0);
  const out=temp.toDataURL('image/png');
  checkpoint();
  imageCache.delete(layer.src);
  layer.src=out;layer.name=layer.name.replace(' (cutout)','')+' (cutout)';
  const baseBackground=doc.layers.find(function(item){return item.name==='Background'&&item.type==='rect'&&item.locked;});
  if(baseBackground)baseBackground.visible=false;
  renderAll();scheduleSave();$('#backgroundModal').hidden=true;
  say('Background removed from '+tail.toLocaleString()+' connected pixels. Use Undo to reverse.');
 } catch(error) {
  say(error&&error.message?error.message:'Background removal failed.');
 }
}
$('#pickBackgroundColour').addEventListener('click',function(){
 const layer=getBackgroundLayer();
 if(!layer){say('Import and select an image first.');return;}
 backgroundLayerId=layer.id;backgroundPickMode=true;$('#backgroundModal').hidden=true;
 say('Tap or click the background area inside the selected image.');
});
$('#autoRemoveBackground').addEventListener('click',function(){
 const layer=doc.layers.find(function(l){return l.id===backgroundLayerId;})||getBackgroundLayer();
 removeImageBackground(layer,null,Number($('#backgroundTolerance').value));
});
$('#removeSampledBackground').addEventListener('click',function(){
 if(!backgroundSample){say('Pick a background colour from your image first.');return;}
 const layer=doc.layers.find(function(l){return l.id===backgroundLayerId;})||getBackgroundLayer();
 const record=loadImage(layer.src);
 if(!record.ready){say('Image is still loading. Try again.');return;}
 const point=backgroundSamplePoint;
 const seedIndex=point?point.y*record.img.naturalWidth+point.x:null;
 const seed=[backgroundSample[0],backgroundSample[1],backgroundSample[2]];
 if(seedIndex!=null)seed.index=seedIndex;
 removeImageBackground(layer,[seed],Number($('#backgroundTolerance').value));
});
let backgroundSamplePoint=null;
$('#backgroundTolerance').addEventListener('input',function(){
 $('#backgroundToleranceValue').textContent=this.value;
});
props.addEventListener('click',function(event){
 if(event.target.id==='openBackgroundRemover')openBackgroundRemover();
});
assetsPanel.addEventListener('click',function(event){
 const button=event.target.closest('[data-asset="background-remover"]');
 if(button)openBackgroundRemover();
});
$('#backgroundModal').addEventListener('click',function(event){if(event.target===this){this.hidden=true;setTool('select');}});
$('#backgroundModal [data-close-modal]').addEventListener('click',function(){$('#backgroundModal').hidden=true;setTool('select');});



/* ARTORA PRO TOOLSET — browser-native Paint.NET-inspired editing suite */
const historyPanel = $('#historyPanel');
const colorsPanel = $('#colorsPanel');
let historyLabels = [], redoLabels = [], activeHistoryLabel = '';
let secondaryColor = $('#secondaryColor').value;
let toolTolerance = Number($('#toolTolerance').value) || 36;
let recentColors = ['#236fce','#ffffff','#111820','#e34d59','#26a879','#f2bd42','#8b5cf6','#00a8c7','#f2f4f7','#172b43'];
let cloneStampSource = null;
let backgroundSourceFile = null, backgroundBaseBlob = null, backgroundFinalBlob = null;
let backgroundOriginalUrl = null, backgroundFinalUrl = null, backgroundRunning = false;

function rememberColor(value) {
  const color = String(value || '').toLowerCase();
  if (!/^#[0-9a-f]{6}$/i.test(color)) return;
  recentColors = [color, ...recentColors.filter(c => c !== color)].slice(0, 20);
  renderColorsPanel();
}
function renderColorsPanel() {
  if (!colorsPanel) return;
  colorsPanel.innerHTML =
    '<h3 class="panel-title">Colour palette</h3>' +
    '<div class="color-panel-row"><span>Primary</span><input id="panelPrimaryColor" type="color" value="' + esc(activeColor) + '">' +
    '<span>Secondary</span><input id="panelSecondaryColor" type="color" value="' + esc(secondaryColor) + '"></div>' +
    '<div class="panel-kicker">Recent colours</div><div class="color-swatches">' +
    recentColors.map(c => '<button class="color-swatch" type="button" data-colour="' + c + '" style="background:' + c + '" title="' + c + '"></button>').join('') +
    '</div><p class="property-help">Choose a swatch to set the primary colour. Artora uses the browser sRGB canvas colour space.</p>';
}
function renderHistoryPanel() {
  if (!historyPanel) return;
  const rows = undoStack.map((snapshot, index) => {
    const label = historyLabels[index] || ('Edit ' + (index + 1));
    return '<button type="button" class="history-entry" data-history-index="' + index + '">' +
      '<span class="history-index">' + (index + 1) + '</span><span>' + esc(label) + '</span><small>Restore</small></button>';
  }).reverse();
  historyPanel.innerHTML = '<h3 class="panel-title">History <span>' + undoStack.length + ' steps</span></h3>' +
    '<div class="panel-actions"><button type="button" id="historyUndo">Undo</button><button type="button" id="historyRedo">Redo</button></div>' +
    (rows.length ? '<div class="history-list">' + rows.join('') + '</div>' : '<div class="empty-state">Your editing steps will appear here. Undo and redo are available with Ctrl+Z and Ctrl+Y.</div>') +
    '<p class="property-help">The session keeps up to 60 editable snapshots. Large images use more browser memory.</p>';
}
const originalCheckpointPro = checkpoint;
checkpoint = function(label) {
  originalCheckpointPro();
  historyLabels.push(label || activeHistoryLabel || 'Canvas edit');
  if (historyLabels.length > undoStack.length) historyLabels = historyLabels.slice(-undoStack.length);
  redoLabels = [];
  renderHistoryPanel();
};
const originalUndoPro = undo;
const originalRedoPro = redo;
$('#undoAction').removeEventListener('click', originalUndoPro);
$('#redoAction').removeEventListener('click', originalRedoPro);
undo = function() {
  if (!undoStack.length) { say('Nothing to undo.'); return; }
  redoStack.push(clone(doc));
  redoLabels.push(historyLabels.pop() || 'Canvas edit');
  restore(undoStack.pop());
  renderHistoryPanel();
  say('Undo complete.');
};
redo = function() {
  if (!redoStack.length) { say('Nothing to redo.'); return; }
  undoStack.push(clone(doc));
  historyLabels.push(redoLabels.pop() || 'Canvas edit');
  restore(redoStack.pop());
  renderHistoryPanel();
  say('Redo complete.');
};
$('#undoAction').addEventListener('click', undo);
$('#redoAction').addEventListener('click', redo);
historyPanel.addEventListener('click', function(event) {
  const button = event.target.closest('[data-history-index]');
  if (!button) {
    if (event.target.id === 'historyUndo') undo();
    if (event.target.id === 'historyRedo') redo();
    return;
  }
  const index = Number(button.dataset.historyIndex);
  if (!Number.isInteger(index) || !undoStack[index]) return;
  redoStack.push(clone(doc));
  redoLabels.push('Jumped back in history');
  const snapshot = clone(undoStack[index]);
  undoStack = undoStack.slice(0, index);
  historyLabels = historyLabels.slice(0, index);
  restore(snapshot);
  renderHistoryPanel();
  say('Restored that editing step.');
});
colorsPanel.addEventListener('click', function(event) {
  const swatch = event.target.closest('[data-colour]');
  if (!swatch) return;
  activeColor = swatch.dataset.colour;
  $('#activeColor').value = activeColor;
  rememberColor(activeColor);
  say('Primary colour selected.');
});
colorsPanel.addEventListener('input', function(event) {
  if (event.target.id === 'panelPrimaryColor') {
    activeColor = event.target.value; $('#activeColor').value = activeColor; rememberColor(activeColor);
  }
  if (event.target.id === 'panelSecondaryColor') {
    secondaryColor = event.target.value; $('#secondaryColor').value = secondaryColor;
  }
});
const originalSetInspectorPro = setInspector;
setInspector = function(name) {
  originalSetInspectorPro(name);
  if (historyPanel) historyPanel.hidden = name !== 'history';
  if (colorsPanel) colorsPanel.hidden = name !== 'colors';
  if (name === 'history') renderHistoryPanel();
  if (name === 'colors') renderColorsPanel();
};
const originalDrawAllPro = drawAll;
drawAll = function() {
  originalDrawAllPro();
  renderHistoryPanel();
  renderColorsPanel();
};
const originalRenderPropertiesPro = renderProperties;
renderProperties = function() {
  originalRenderPropertiesPro();
  const layer = selectedLayer();
  if (layer) {
    const wrap = document.createElement('div');
    wrap.innerHTML = '<div class="panel-kicker">Layer compositing</div><label class="field-label">Blend mode<select class="layer-blend-select" data-prop="blendMode">' +
      ['source-over','multiply','screen','overlay','darken','lighten','color-dodge','color-burn','hard-light','soft-light','difference','exclusion'].map(mode =>
        '<option value="' + mode + '" ' + ((layer.blendMode || 'source-over') === mode ? 'selected' : '') + '>' + mode.replace(/-/g,' ') + '</option>').join('') +
      '</select></label>';
    props.appendChild(wrap);
  }
};
const originalRenderLayersPro = renderLayers;
renderLayers = function() {
  originalRenderLayersPro();
  layersPanel.querySelectorAll('[data-up]').forEach(button => {
    const down = document.createElement('button');
    down.type = 'button'; down.className = 'layer-order'; down.dataset.down = button.dataset.up;
    down.title = 'Move backward'; down.textContent = '↓';
    button.insertAdjacentElement('afterend', down);
  });
};
layersPanel.addEventListener('click', function(event) {
  const down = event.target.closest('[data-down]');
  if (!down) return;
  const index = doc.layers.findIndex(layer => layer.id === down.dataset.down);
  if (index > 0) {
    checkpoint('Move layer backward');
    const layer = doc.layers.splice(index, 1)[0];
    doc.layers.splice(index - 1, 0, layer);
    drawAll(); scheduleSave();
  }
});

const originalDrawLayerPro = drawLayer;
drawLayer = function(layer) {
  if (!layer || !layer.visible) return;
  const custom = layer.type === 'gradient' || layer.type === 'line' || layer.type === 'ellipse' ||
    (layer.type === 'rect' && layer.shapeStyle) ||
    (layer.type === 'path' && layer.pressureAware && layer.points && layer.points.length);
  if (!custom) {
    ctx.save();
    ctx.globalCompositeOperation = layer.blendMode || 'source-over';
    originalDrawLayerPro(layer);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.globalCompositeOperation = layer.erase ? 'destination-out' : (layer.blendMode || 'source-over');
  ctx.globalAlpha = Math.max(0, Math.min(1, Number(layer.opacity == null ? 1 : layer.opacity)));
  if (layer.type === 'gradient') {
    const gradient = ctx.createLinearGradient(layer.x, layer.y, layer.x + Math.max(1, layer.w), layer.y + Math.max(1, layer.h));
    gradient.addColorStop(0, layer.fromColor || activeColor);
    gradient.addColorStop(1, layer.toColor || secondaryColor);
    ctx.fillStyle = gradient; ctx.fillRect(layer.x, layer.y, layer.w, layer.h);
  } else if (layer.type === 'line') {
    ctx.strokeStyle = layer.color || activeColor; ctx.lineWidth = layer.size || brushSize;
    ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(layer.x, layer.y);
    ctx.lineTo(layer.x + layer.w, layer.y + layer.h); ctx.stroke();
  } else if (layer.type === 'ellipse') {
    ctx.beginPath(); ctx.ellipse(layer.x + layer.w/2, layer.y + layer.h/2, Math.max(1, Math.abs(layer.w/2)), Math.max(1, Math.abs(layer.h/2)), 0, 0, Math.PI*2);
    if (layer.shapeStyle !== 'stroke') { ctx.fillStyle = layer.fill || activeColor; ctx.fill(); }
    if (layer.shapeStyle !== 'fill') { ctx.strokeStyle = layer.stroke || layer.color || activeColor; ctx.lineWidth = layer.strokeWidth || 2; ctx.stroke(); }
  } else if (layer.type === 'rect' && layer.shapeStyle) {
    if (layer.shapeStyle !== 'stroke') { ctx.fillStyle = layer.fill || activeColor; ctx.fillRect(layer.x,layer.y,layer.w,layer.h); }
    if (layer.shapeStyle !== 'fill') { ctx.strokeStyle = layer.stroke || layer.color || activeColor; ctx.lineWidth = layer.strokeWidth || 2; ctx.strokeRect(layer.x,layer.y,layer.w,layer.h); }
  } else if (layer.type === 'path' && layer.pressureAware && layer.points && layer.points.length) {
    ctx.strokeStyle = layer.color || activeColor; ctx.fillStyle = layer.color || activeColor;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const pressureBlur=Math.max(0,(100-Number(layer.hardness==null?100:layer.hardness))/100*(layer.size||2)*.18);
    ctx.filter=pressureBlur>0?'blur('+pressureBlur+'px)':'none';
    if (layer.points.length === 1) {
      const point = layer.points[0]; const radius = Math.max(.5, (layer.size || 2) * (.2 + .8 * (point.pressure || .5)) / 2);
      ctx.beginPath(); ctx.arc(point.x,point.y,radius,0,Math.PI*2); ctx.fill();
    } else {
      for (let i=1;i<layer.points.length;i++) {
        const a=layer.points[i-1],b=layer.points[i];
        ctx.lineWidth=(layer.size||2)*(.2+.8*(Number(b.pressure)||.5));
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    }
  }
  ctx.restore();
};

function renderAll(){ drawAll(); }
const originalSetToolPro = setTool;
setTool = function(name) {
  originalSetToolPro(name);
  const names = {pencil:'Pencil',line:'Line',ellipse:'Ellipse',gradient:'Gradient',wand:'Magic Wand',fill:'Flood Fill',picker:'Colour Picker',clone:'Clone Stamp',recolor:'Recolor',zoom:'Zoom'};
  if (names[name]) $('#toolStatus').textContent = names[name] + ' tool active';
  const settings = $('.tool-settings');
  if (settings) {
    const tolLabel = settings.querySelector('label[for="toolTolerance"]');
    const tolInput = $('#toolTolerance');
    if (tolLabel) tolLabel.style.display = ['wand','fill','recolor'].includes(name) ? 'flex' : 'none';
    if (tolInput) tolInput.style.display = ['wand','fill','recolor'].includes(name) ? 'block' : 'none';
    const shapeLabel = settings.querySelector('label[for="shapeMode"]');
    if (shapeLabel) shapeLabel.style.display = ['shape','ellipse'].includes(name) ? 'flex' : 'none';
    if ($('#shapeMode')) $('#shapeMode').style.display = ['shape','ellipse'].includes(name) ? 'block' : 'none';
    if (name === 'eraser') {
      $('#secondaryColor').style.display = 'none';
      const secLabel = settings.querySelector('label[for="secondaryColor"]'); if (secLabel) secLabel.style.display = 'none';
    } else {
      $('#secondaryColor').style.display = 'block';
      const secLabel = settings.querySelector('label[for="secondaryColor"]'); if (secLabel) secLabel.style.display = 'flex';
    }
  }
};
$('#secondaryColor').addEventListener('input', event => secondaryColor = event.target.value);
$('#toolTolerance').addEventListener('input', event => {
  toolTolerance = Number(event.target.value);
  $('#toolToleranceValue').textContent = String(toolTolerance);
});
$('#activeColor').addEventListener('change', event => { activeColor = event.target.value; rememberColor(activeColor); });
$('#activeColor').addEventListener('input', event => { activeColor = event.target.value; });
$('#secondaryColor').addEventListener('change', event => secondaryColor = event.target.value);
renderColorsPanel();

function selectedImageLayer() {
  const chosen = selectedLayer();
  if (chosen && chosen.type === 'image' && !chosen.locked) return chosen;
  for (let i=doc.layers.length-1;i>=0;i--) if (doc.layers[i].type === 'image' && doc.layers[i].visible && !doc.layers[i].locked) return doc.layers[i];
  return null;
}
function blobToDataURL(blob) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read the processed image.'));
    reader.readAsDataURL(blob);
  });
}
function imageFromBlob(blob) {
  return new Promise((resolve,reject) => {
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not decode the image.')); };
    image.src = url;
  });
}
async function softenCutout(blob, settings, expandArgument, contrastArgument) {
  const options = typeof settings === 'object' && settings !== null
    ? settings
    : { softness: Number(settings)||0, expand: Number(expandArgument)||0, contrast: Number(contrastArgument)||0 };
  const softness=Math.max(0,Math.min(8,Number(options.softness)||0));
  const expand=Math.max(-3,Math.min(3,Math.round(Number(options.expand)||0)));
  const contrast=Math.max(-40,Math.min(60,Number(options.contrast)||0));
  if(!softness&&!expand&&!contrast)return blob;

  const image=await imageFromBlob(blob),width=image.naturalWidth,height=image.naturalHeight;
  const source=document.createElement('canvas');source.width=width;source.height=height;
  const sourceCtx=source.getContext('2d',{willReadFrequently:true});
  if(!sourceCtx)throw new Error('Could not create the edge-refinement canvas.');
  sourceCtx.drawImage(image,0,0);
  const original=sourceCtx.getImageData(0,0,width,height);
  let alpha=new Uint8ClampedArray(width*height);

  if(softness>0){
    const matte=document.createElement('canvas');matte.width=width;matte.height=height;
    const matteCtx=matte.getContext('2d',{willReadFrequently:true});
    matteCtx.filter='blur('+softness+'px)';
    matteCtx.drawImage(image,0,0);
    const softened=matteCtx.getImageData(0,0,width,height).data;
    for(let i=0,p=0;i<original.data.length;i+=4,p++)alpha[p]=softened[i+3];
  }else{
    for(let i=0,p=0;i<original.data.length;i+=4,p++)alpha[p]=original.data[i+3];
  }

  if(expand!==0){
    const grow=expand>0,passes=Math.abs(expand);
    for(let pass=0;pass<passes;pass++){
      const next=new Uint8ClampedArray(alpha.length);
      for(let y=0;y<height;y++){
        const row=y*width;
        for(let x=0;x<width;x++){
          const p=row+x,center=alpha[p];
          const left=x>0?alpha[p-1]:0;
          const right=x<width-1?alpha[p+1]:0;
          const up=y>0?alpha[p-width]:0;
          const down=y<height-1?alpha[p+width]:0;
          next[p]=grow?Math.max(center,left,right,up,down):Math.min(center,left,right,up,down);
        }
      }
      alpha=next;
    }
  }

  const contrastFactor=1+(contrast/100);
  for(let p=0,i=3;p<alpha.length;p++,i+=4){
    const normalized=alpha[p]/255;
    const adjusted=Math.max(0,Math.min(1,(normalized-.5)*contrastFactor+.5));
    original.data[i]=Math.round(adjusted*255);
  }
  sourceCtx.putImageData(original,0,0);
  return await new Promise((resolve,reject)=>source.toBlob(result=>result?resolve(result):reject(new Error('Could not create the refined transparent PNG.')),'image/png'));
}
function setBackgroundProgress(title, detail) {
  const panel = $('#backgroundProgress');
  panel.hidden = false;
  panel.classList.remove('error');
  $('#backgroundProgress .progress-spinner').hidden = false;
  $('#backgroundProgress .bg-progress-track').hidden = false;
  $('#bgFailureGuide').hidden = true;
  $('#bgFailureTechnicalDetails').hidden = true;
  $('#retryFailedBackground').hidden = true;
  $('#backgroundProgressTitle').textContent = title;
  $('#backgroundProgressText').textContent = detail || 'Please keep this workspace open while the cut-out is prepared.';
}

function explainBackgroundFailure(error, mode) {
  const technical = String(error && error.message ? error.message : error || 'No error detail was provided.').trim();
  const message = technical.toLowerCase();
  if (mode === 'quick') {
    if (/12 megapixel|very large|memory|allocation|arraybuffer|wasm/.test(message)) {
      return {
        title: 'This image is too large for Quick Local Cutout',
        reason: 'The local cutout ran out of available image-processing capacity. Your image has not been changed.',
        next: 'Resize the image to 12 megapixels or less, close other heavy browser tabs, then try again. You can also retry AI removal.',
        status: 'IMAGE TOO LARGE · ORIGINAL KEPT',
        toast: 'Quick cutout needs a smaller image. The original is safe.'
      };
    }
    if (/clear background colour|plain-colour|connected plain-colour|no connected|covers almost the whole image|edges do not have/.test(message)) {
      return {
        title: 'Quick cutout could not identify a simple background',
        reason: 'This method only removes a mostly flat colour that touches the outside edge of the image. This picture appears to have a detailed, uneven, or similar-coloured background.',
        next: 'Try AI removal for portraits and complex scenes. For a plain background, adjust Background tolerance and run Quick Local Cutout again.',
        status: 'PLAIN BACKGROUND NOT FOUND · ORIGINAL KEPT',
        toast: 'Quick cutout needs a plain edge background. See the explanation in the panel.'
      };
    }
    if (/decode|readable dimensions|open the image|invalid image|image file/.test(message)) {
      return {
        title: 'Quick cutout could not read this image',
        reason: 'The browser could not decode the selected image into pixels.',
        next: 'Save or export the picture as PNG, JPG, or WebP, then upload the new file.',
        status: 'IMAGE COULD NOT BE READ · ORIGINAL KEPT',
        toast: 'The image could not be read. Try exporting it as PNG or JPG.'
      };
    }
    return {
      title: 'Quick Local Cutout stopped before creating a PNG',
      reason: 'The local colour-edge method could not finish this image. No transparent result was created and your original is unchanged.',
      next: 'Try AI removal, or use a picture with a plain, evenly coloured background. Open Technical details below for the browser error.',
      status: 'QUICK CUTOUT STOPPED · ORIGINAL KEPT',
      toast: 'Quick cutout stopped. Your original image is safe; see the reason in the panel.'
    };
  }

  if (/jsdelivr|transformers(?:\.js)?|ai runtime|runtime from cdn|artora ai module|module script|ai engine did not load/.test(message)) {
    return {
      title: 'Artora could not load its AI engine',
      reason: 'The image was uploaded successfully, but the AI code needed to process it could not be downloaded from jsDelivr. The removal process never started.',
      next: 'Check your internet connection. Allow cdn.jsdelivr.net for this site, pause strict ad/content blocking for Artora, then reload the editor and retry.',
      status: 'AI ENGINE UNAVAILABLE · ORIGINAL KEPT',
      toast: 'Artora could not load its AI engine. Check the connection or content blocker; your image is safe.'
    };
  }
  if (/failed to fetch|networkerror|network request|load failed|fetch failed|err_name_not_resolved|err_blocked_by_client|err_blocked_by_response|cors|huggingface|xenova|modnet|isnet|onnxruntime|connection timed out|network is offline|internet connection/.test(message)) {
    return {
      title: 'The AI model files could not be downloaded',
      reason: 'Artora loaded the AI engine, but it could not reach the model or WebAssembly files needed to remove the background. This is usually a connection, firewall, DNS, or browser-blocking issue—not a problem with your image.',
      next: 'Reconnect to the internet and allow huggingface.co and cdn.jsdelivr.net. Temporarily pause strict ad/content blocking or try another network, then choose Retry AI removal. The first run needs to download the model files.',
      status: 'AI MODEL DOWNLOAD BLOCKED · ORIGINAL KEPT',
      toast: 'AI model files could not be reached. Check internet or site blocking; your original image is safe.'
    };
  }
  if (/out of memory|memory access out of bounds|allocation failed|cannot allocate|arraybuffer|wasm memory|rangeerror|aborted\(\)|heap/.test(message)) {
    return {
      title: 'Your browser ran out of memory while processing',
      reason: 'The AI model or image needs more memory than the browser currently has available. The original image has not been changed.',
      next: 'Close other heavy tabs and applications, resize the image to a smaller resolution, then try again. A smaller PNG is usually easier to process.',
      status: 'BROWSER MEMORY LIMIT · ORIGINAL KEPT',
      toast: 'The browser ran out of memory. Try a smaller image; the original is safe.'
    };
  }
  if (/could not decode|could not be decoded|invalid image|unsupported image|image dimensions|no readable dimensions|could not read the uploaded/.test(message)) {
    return {
      title: 'Artora could not read this image',
      reason: 'The selected file is not decoding as a usable image. It may be damaged or saved in an unsupported format.',
      next: 'Open the file in another app and export it as PNG, JPG, or WebP, then upload that exported copy.',
      status: 'IMAGE FORMAT NOT SUPPORTED · ORIGINAL KEPT',
      toast: 'Artora could not read this image. Export it as PNG or JPG and try again.'
    };
  }
  if (/could not find a clear foreground|no usable subject mask|no valid object mask|no image mask|returned no image|could not find.*subject|foreground subject/.test(message)) {
    return {
      title: 'The AI could not separate a clear subject',
      reason: 'Both AI models ran, but neither produced a usable subject mask for this picture. This can happen when the subject and background have similar colours, the subject is very small, or the scene is crowded.',
      next: 'Try a photo where the subject is clearly separated from the background, or use Quick Local Cutout when the background is a single plain colour.',
      status: 'SUBJECT NOT CLEAR · ORIGINAL KEPT',
      toast: 'AI could not isolate a clear subject. Try a clearer photo; your original is safe.'
    };
  }
  if (/webassembly|wasm|onnx|backend|execution provider|unsupported operator|kernel|webgl|webgpu/.test(message)) {
    return {
      title: 'This browser could not start the AI processing engine',
      reason: 'The AI files loaded, but the browser could not initialise the image-processing runtime. This may be a browser compatibility or device-runtime issue.',
      next: 'Update Chrome or Edge and reload Artora. Close other heavy tabs and retry. You can use Quick Local Cutout for a plain-colour background.',
      status: 'AI RUNTIME COULD NOT START · ORIGINAL KEPT',
      toast: 'The browser could not start the AI runtime. Update the browser or use Quick Local Cutout.'
    };
  }
  if (/transparent png|encode|toBlob|canvas/.test(message)) {
    return {
      title: 'The transparent PNG could not be created',
      reason: 'The image processing step ran, but the browser could not encode the result as a PNG file.',
      next: 'Try a smaller image and retry. Check that the browser has enough free memory.',
      status: 'PNG OUTPUT COULD NOT BE CREATED · ORIGINAL KEPT',
      toast: 'The browser could not create the transparent PNG. Try a smaller image.'
    };
  }
  return {
    title: 'AI background removal stopped unexpectedly',
    reason: 'Artora could not complete the subject-separation step. Your uploaded original remains unchanged; no result file was created.',
    next: 'Retry AI removal once. If it stops again, try a smaller, clearer photo or use Quick Local Cutout for a plain-colour background. Open Technical details below to see the exact browser error.',
    status: 'AI PROCESSING STOPPED · ORIGINAL KEPT',
    toast: 'AI processing stopped. Your original is safe; see the cause and next steps in the panel.'
  };
}

function showBackgroundFailure(error, mode) {
  const info = explainBackgroundFailure(error, mode);
  const raw = String(error && error.message ? error.message : error || 'No technical details were returned.').trim();
  const panel = $('#backgroundProgress');
  panel.hidden = false;
  panel.classList.add('error');
  panel.dataset.failureMode = mode || 'ai';
  $('#backgroundProgress .progress-spinner').hidden = true;
  $('#backgroundProgress .bg-progress-track').hidden = true;
  $('#backgroundProgressTitle').textContent = info.title;
  $('#backgroundProgressText').textContent = 'Your original image is safe. Artora has not replaced or deleted it.';
  $('#bgFailureReason').textContent = info.reason;
  $('#bgFailureNextStep').textContent = info.next;
  $('#bgFailureGuide').hidden = false;
  $('#bgFailureTechnical').textContent = raw.length > 1600 ? raw.slice(0, 1600) + '…' : raw;
  $('#bgFailureTechnicalDetails').hidden = !raw;
  $('#retryFailedBackground').hidden = !backgroundSourceFile;
  $('#retryFailedBackground').textContent = mode === 'quick' ? 'Retry AI removal' : 'Retry AI removal';
  $('#bgFallbackActions').hidden = false;
  $('#backgroundPreviewGrid').hidden = false;
  setBackgroundView('original');
  $('#bgStatusText').textContent = info.status;
  $('#bgCanvasStatus').textContent = info.title;
  $('#bgFooterMessage').textContent = info.next;
  say(info.toast);
}
let artoraAIPromise=null;
async function waitForArtoraAI() {
  if (window.ArtoraAI) return window.ArtoraAI;
  if (window.ArtoraAIError) throw new Error(window.ArtoraAIError);
  if (!artoraAIPromise) {
    artoraAIPromise=new Promise((resolve,reject)=>{
      let settled=false,timeout=0;
      const cleanup=()=>{
        window.clearTimeout(timeout);
        window.removeEventListener('artora-ai-ready',ready);
        window.removeEventListener('artora-ai-error',failed);
      };
      const succeed=()=>{
        if (settled) return;
        if (!window.ArtoraAI) {
          fail(new Error(window.ArtoraAIError||'AI background removal is unavailable.'));
          return;
        }
        settled=true;cleanup();resolve(window.ArtoraAI);
      };
      const fail=error=>{
        if (settled) return;
        settled=true;cleanup();reject(error instanceof Error?error:new Error(String(error||'AI library failed to load.')));
      };
      const ready=()=>succeed();
      const failed=event=>fail(new Error(event.detail&&event.detail.message
        ?event.detail.message
        :(window.ArtoraAIError||'AI library failed to load.')));
      window.addEventListener('artora-ai-ready',ready);
      window.addEventListener('artora-ai-error',failed);
      const script=document.createElement('script');
      script.id='artoraAiModule';
      script.type='module';
      script.src=new URL('./artora-ai.js?v=20261213-lazy-start-01',document.baseURI).href;
      script.addEventListener('load',succeed,{once:true});
      script.addEventListener('error',()=>fail(new Error(
        'Artora could not load the AI module file (artora-ai.js). Check your internet connection and reload the Background Remover.'
      )),{once:true});
      timeout=window.setTimeout(()=>fail(new Error(
        'AI engine did not load. Check your internet connection and try Background Remover again.'
      )),15000);
      document.head.appendChild(script);
    }).catch(error=>{
      artoraAIPromise=null;
      throw error;
    });
  }
  return artoraAIPromise;
}
function revokeBackgroundPreviewUrls() {
  if (backgroundOriginalUrl) URL.revokeObjectURL(backgroundOriginalUrl);
  if (backgroundFinalUrl) URL.revokeObjectURL(backgroundFinalUrl);
  backgroundOriginalUrl = null; backgroundFinalUrl = null;
}
let bgPreviewRevision=0;
async function showProcessedBackground() {
  if(!backgroundBaseBlob)return;
  const revision=++bgPreviewRevision;
  const settings={
    softness:Number($('#edgeSoftness').value)||0,
    expand:Number($('#edgeExpand').value)||0,
    contrast:Number($('#edgeContrast').value)||0
  };
  $('#edgeSoftnessValue').textContent=String(settings.softness);
  $('#edgeExpandValue').textContent=(settings.expand>0?'+':'')+settings.expand+' px';
  $('#edgeContrastValue').textContent=(settings.contrast>0?'+':'')+settings.contrast;
  const refined=await softenCutout(backgroundBaseBlob,settings);
  if(revision!==bgPreviewRevision)return;
  backgroundFinalBlob=refined;
  if(backgroundFinalUrl)URL.revokeObjectURL(backgroundFinalUrl);
  backgroundFinalUrl=URL.createObjectURL(backgroundFinalBlob);
  $('#backgroundResultPreview').src=backgroundFinalUrl;
  $('#backgroundProgress').hidden=true;
  $('#backgroundPreviewGrid').hidden=false;
  $('#backgroundDropzone').hidden=true;
  $('#bgEmptyHint').hidden=true;
  $('#backgroundResultActions').hidden=false;
  $('#bgResultDimensions').textContent='PNG · '+Math.round(backgroundFinalBlob.size/1024)+' KB';
  $('#bgFallbackActions').hidden=true;
  setBackgroundView('compare');
  $('#bgStatusText').textContent='CUTOUT READY · EDGE REFINEMENT AVAILABLE';
  $('#bgCanvasStatus').textContent='Subject isolated · '+settings.softness+' px softness';
  $('#bgFooterMessage').textContent='Cutout ready · Refine edges or replace the background';
  updateBackgroundPreviewStyle();
}

async function makeQuickEdgeCutout(file) {
  const image = await imageFromBlob(file);
  const width = image.naturalWidth, height = image.naturalHeight;
  const total = width * height;
  if (!width || !height) throw new Error('The selected image has no readable dimensions.');
  if (total > 12000000) throw new Error('Quick cutout supports images up to 12 megapixels. Resize this image and try again.');

  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Your browser could not create the cutout canvas.');
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, width, height);
  const data = pixels.data;

  // Estimate a plain background from the most common quantised colour on the image border.
  const bins = new Map();
  const stride = Math.max(1, Math.floor(Math.max(width, height) / 700));
  let edgeSamples = 0;
  const sampleEdge = (x, y) => {
    const offset = (y * width + x) * 4;
    if (data[offset + 3] < 24) return;
    const r = data[offset], g = data[offset + 1], b = data[offset + 2];
    const key = (r >> 4) + ':' + (g >> 4) + ':' + (b >> 4);
    let bin = bins.get(key);
    if (!bin) { bin = { count: 0, r: 0, g: 0, b: 0 }; bins.set(key, bin); }
    bin.count++; bin.r += r; bin.g += g; bin.b += b; edgeSamples++;
  };
  for (let x = 0; x < width; x += stride) { sampleEdge(x, 0); if (height > 1) sampleEdge(x, height - 1); }
  for (let y = stride; y < height - 1; y += stride) { sampleEdge(0, y); if (width > 1) sampleEdge(width - 1, y); }
  let dominant = null;
  for (const bin of bins.values()) if (!dominant || bin.count > dominant.count) dominant = bin;
  if (!dominant || dominant.count < Math.max(4, Math.ceil(edgeSamples * 0.1))) {
    throw new Error('The image edges do not have one clear background colour. This quick method works best with a plain or near-solid background.');
  }
  const background = [dominant.r / dominant.count, dominant.g / dominant.count, dominant.b / dominant.count];
  const tolerance = Math.max(8, Math.min(120, Number($('#backgroundTolerance').value) || 48));
  const closeToBackground = (pixel) => {
    const offset = pixel * 4;
    if (data[offset + 3] < 12) return true;
    const dr = data[offset] - background[0];
    const dg = data[offset + 1] - background[1];
    const db = data[offset + 2] - background[2];
    return Math.sqrt((dr * dr + dg * dg + db * db) / 3) <= tolerance;
  };

  const visited = new Uint8Array(total);
  const queue = new Uint32Array(total);
  let head = 0, tail = 0;
  const addPixel = (pixel) => {
    if (pixel < 0 || pixel >= total || visited[pixel] || !closeToBackground(pixel)) return;
    visited[pixel] = 1;
    queue[tail++] = pixel;
  };
  for (let x = 0; x < width; x++) { addPixel(x); if (height > 1) addPixel((height - 1) * width + x); }
  for (let y = 1; y < height - 1; y++) { addPixel(y * width); if (width > 1) addPixel(y * width + width - 1); }

  while (head < tail) {
    const pixel = queue[head++];
    const x = pixel % width;
    if (x > 0) addPixel(pixel - 1);
    if (x + 1 < width) addPixel(pixel + 1);
    if (pixel >= width) addPixel(pixel - width);
    if (pixel + width < total) addPixel(pixel + width);
  }

  if (tail < Math.max(4, total * 0.002)) {
    throw new Error('No connected plain-colour background was detected. Try the AI remover or increase the tolerance.');
  }
  if (tail > total * 0.92) {
    throw new Error('The estimated background covers almost the whole image. Lower the tolerance or use the AI remover.');
  }

  // Remove the connected background and gently soften the first edge pixels.
  for (let pixel = 0; pixel < total; pixel++) {
    const offset = pixel * 4;
    if (visited[pixel]) {
      data[offset + 3] = 0;
      continue;
    }
    if (data[offset + 3] < 12) continue;
    const x = pixel % width;
    const hasBackgroundNeighbour =
      (x > 0 && visited[pixel - 1]) ||
      (x + 1 < width && visited[pixel + 1]) ||
      (pixel >= width && visited[pixel - width]) ||
      (pixel + width < total && visited[pixel + width]);
    if (!hasBackgroundNeighbour) continue;
    const dr = data[offset] - background[0];
    const dg = data[offset + 1] - background[1];
    const db = data[offset + 2] - background[2];
    const distance = Math.sqrt((dr * dr + dg * dg + db * db) / 3);
    const feather = Math.max(0, Math.min(1, (distance - tolerance) / 22));
    data[offset + 3] = Math.round(data[offset + 3] * feather);
  }

  context.putImageData(pixels, 0, 0);
  return await new Promise((resolve, reject) => canvas.toBlob(
    blob => blob && blob.size > 100 ? resolve(blob) : reject(new Error('Could not create the transparent PNG.')),
    'image/png'
  ));
}

async function runBackgroundAI(file) {
  if (!file) return;
  if (backgroundRunning) { say('Background removal is already running. Please wait for the current image.'); return; }
  if (!file.type.startsWith('image/')) { say('Choose an image file.'); return; }
  if (file.size > 20 * 1024 * 1024) { say('Please choose an image smaller than 20 MB.'); return; }

  backgroundSourceFile = file;
  backgroundBaseBlob = null;
  backgroundFinalBlob = null;
  backgroundManualMaskCanvas = null;
  backgroundInitialMaskData = null;
  backgroundBrushUndo = [];
  revokeBackgroundPreviewUrls();
  backgroundOriginalUrl = URL.createObjectURL(file);
  $('#backgroundOriginalPreview').src = backgroundOriginalUrl;
  $('#backgroundResultPreview').removeAttribute('src');
  $('#backgroundOriginalSize').textContent = (file.size / 1024 / 1024).toFixed(1) + ' MB';
  $('#bgHeaderFilename').textContent = file.name || 'IMAGE LOADED';
  $('#bgCanvasFilename').textContent = file.name || 'Untitled image';
  $('#bgStatusText').textContent = 'AI PROCESSING · PLEASE WAIT';
  $('#bgCanvasStatus').textContent = 'Opening source image…';
  $('#bgFooterMessage').textContent = 'Preparing the local AI engine…';
  $('#backgroundPreviewGrid').hidden = false;
  $('#backgroundDropzone').hidden = true;
  $('#bgEmptyHint').hidden = true;
  $('#bgFallbackActions').hidden = true;
  $('#backgroundProgress').classList.remove('error');
  setBackgroundView('original');
  backgroundRunning = true;
  setBackgroundProgress('Preparing your image…', 'Your original stays visible while the cutout is processed.');

  try {
    const sourceImage = await imageFromBlob(file);
    $('#bgOriginalDimensions').textContent = sourceImage.naturalWidth + ' × ' + sourceImage.naturalHeight;
    $('#backgroundOriginalSizeLabel').textContent = sourceImage.naturalWidth + ' × ' + sourceImage.naturalHeight + ' px';
    $('#bgCanvasStatus').textContent = 'Image ready · analysing foreground and background…';
    const ai = await waitForArtoraAI();
    const blob = await ai.removeBackground(file, status => {
      $('#backgroundProgressTitle').textContent = status;
      $('#backgroundProgressText').textContent = 'Processing in your browser. Your original file is not uploaded to Artora.';
      $('#bgFooterMessage').textContent = status;
    });
    backgroundBaseBlob = blob;
    await initializeBackgroundManualMask(blob);
    chooseBgBrush('erase');
    await showProcessedBackground();
    say('Background removed with ' + (ai.lastModel || 'AI') + '. Download the transparent PNG or edit it in Artora.');
  } catch (error) {
    showBackgroundFailure(error, 'ai');
  } finally {
    backgroundRunning = false;
  }
}

async function runQuickBackgroundCutout() {
  if (!backgroundSourceFile) { say('Open an image before running the quick cutout.'); return; }
  if (backgroundRunning) { say('An image process is already running.'); return; }
  backgroundRunning = true;
  $('#bgFallbackActions').hidden = true;
  $('#backgroundProgress').classList.remove('error');
  setBackgroundProgress('Creating a quick local cutout…', 'Sampling the outer edge and separating connected background pixels. Best for plain or near-solid backgrounds.');
  $('#bgStatusText').textContent = 'QUICK LOCAL CUTOUT · PROCESSING';
  $('#bgCanvasStatus').textContent = 'Detecting the edge background colour…';
  $('#bgFooterMessage').textContent = 'Quick cutout is running locally in this browser…';
  try {
    const blob = await makeQuickEdgeCutout(backgroundSourceFile);
    backgroundBaseBlob = blob;
    await initializeBackgroundManualMask(blob);
    chooseBgBrush('erase');
    await showProcessedBackground();
    $('#bgStatusText').textContent = 'QUICK CUTOUT READY · TRANSPARENT PNG';
    $('#bgCanvasStatus').textContent = 'Plain-colour background removed · refine edges or export';
    $('#bgFooterMessage').textContent = 'Quick local cutout ready · transparent PNG can be downloaded';
    say('Quick local cutout ready. Review the edges, then download the transparent PNG.');
  } catch (error) {
    showBackgroundFailure(error, 'quick');
  } finally {
    backgroundRunning = false;
  }
}
function openBackgroundRemover() {
  const layer=getBackgroundLayer();
  $('#backgroundModal').hidden=false;
  $('#backgroundProgress').hidden=true;
  $('#backgroundResultActions').hidden=false;
  $('#backgroundFile').value='';
  if(layer){backgroundLayerId=layer.id;$('#backgroundTargetName').textContent=layer.name;}
  $('#bgUseCurrentLayer').disabled=!layer;
  if(!backgroundSourceFile){
    $('#backgroundDropzone').hidden=false;
    $('#bgEmptyHint').hidden=false;
    $('#backgroundPreviewGrid').hidden=true;
    $('#bgHeaderFilename').textContent='NO IMAGE LOADED · UPLOAD TO START';
    $('#bgCanvasFilename').textContent='Untitled image';
    $('#bgStatusText').textContent='READY · WAITING FOR IMAGE';
    $('#bgCanvasStatus').textContent='No image loaded';
  }
  selectBackgroundPanel('refine');
}
function resetBackgroundLab() {
  revokeBackgroundPreviewUrls();
  bgPreviewRevision++;
  backgroundSourceFile = null; backgroundBaseBlob = null; backgroundFinalBlob = null;
  $('#backgroundOriginalPreview').removeAttribute('src');
  $('#backgroundResultPreview').removeAttribute('src');
  $('#backgroundPreviewGrid').hidden = true;
  $('#bgFallbackActions').hidden = true;
  $('#backgroundResultActions').hidden = false;
  $('#backgroundProgress').hidden = true;
  $('#backgroundDropzone').hidden = false;
  $('#bgEmptyHint').hidden = false;
  $('#backgroundFile').value = '';
  if(backgroundReplacementUrl)URL.revokeObjectURL(backgroundReplacementUrl);
  backgroundReplacementUrl=null;backgroundReplacementFile=null;
  $('#bgBackgroundImageFile').value='';
  backgroundManualMaskCanvas=null;backgroundInitialMaskData=null;backgroundBrushUndo=[];
  const brushOverlay=$('#bgManualBrushOverlay');brushOverlay.hidden=true;brushOverlay.width=1;brushOverlay.height=1;
  $('#previewBackground').value='checker';
  $('#edgeSoftness').value='1';$('#edgeExpand').value='0';$('#edgeContrast').value='0';
  updateBackgroundPreviewStyle();
  $('#bgHeaderFilename').textContent='NO IMAGE LOADED · UPLOAD TO START';
  $('#bgCanvasFilename').textContent='Untitled image';
  $('#bgStatusText').textContent='READY · WAITING FOR IMAGE';
  $('#bgCanvasStatus').textContent='No image loaded';
  $('#bgFooterMessage').textContent='Ready · Upload an image to begin';
  $('#backgroundOriginalSize').textContent='No source image';
  $('#bgOriginalDimensions').textContent='Original';
  $('#bgResultDimensions').textContent='PNG · Alpha';
  setBackgroundView('compare');setBgZoom(1);selectBackgroundPanel('refine');
}
$('#chooseBackgroundImage').addEventListener('click', () => $('#backgroundFile').click());
$('#backgroundStartOver').addEventListener('click', () => { resetBackgroundLab(); $('#backgroundFile').click(); });
$('#backgroundFile').addEventListener('change', event => {
  const file = event.target.files && event.target.files[0];
  if (file) runBackgroundAI(file);
  event.target.value = '';
});
$('#retryBackgroundAI').addEventListener('click', () => { if (backgroundSourceFile) runBackgroundAI(backgroundSourceFile); });
$('#retryFailedBackground').addEventListener('click', () => {
  if (backgroundSourceFile) runBackgroundAI(backgroundSourceFile);
});
$('#quickBackgroundCutout').addEventListener('click', runQuickBackgroundCutout);

$('#downloadBackgroundResult').addEventListener('click',()=>downloadBackgroundExport().catch(error=>say(error.message||'Could not export the image.')));
$('#editBackgroundResult').addEventListener('click', async () => {
  if (!backgroundFinalBlob) { say('Remove the background first.'); return; }
  try {
    const src = await blobToDataURL(backgroundFinalBlob);
    const image = await imageFromBlob(backgroundFinalBlob);
    const scale = Math.min(doc.width*.88/image.naturalWidth,doc.height*.88/image.naturalHeight,1);
    const w=Math.max(1,Math.round(image.naturalWidth*scale)),h=Math.max(1,Math.round(image.naturalHeight*scale));
    checkpoint('Add AI background cut-out');
    const layer=makeLayer('image',{name:(backgroundSourceFile.name||'AI cut-out').replace(/\.[^.]+$/,'')+' cut-out',src,x:Math.round((doc.width-w)/2),y:Math.round((doc.height-h)/2),w,h});
    doc.layers.push(layer);doc.selected=layer.id;
    $('#backgroundModal').hidden=true;
    drawAll();scheduleSave();setTool('select');
    say('Transparent cut-out added as an editable image layer.');
  } catch(error) { say(error.message || 'Could not add this cut-out to the canvas.'); }
});
const dropzone = $('#backgroundDropzone');
dropzone.addEventListener('click', event => { if (!event.target.closest('button')) $('#backgroundFile').click(); });
dropzone.addEventListener('dragover', event => { event.preventDefault(); dropzone.classList.add('dragover'); });
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', event => {
  event.preventDefault(); dropzone.classList.remove('dragover');
  const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
  if (file) runBackgroundAI(file);
});


let backgroundReplacementFile=null;
let backgroundReplacementUrl=null;
let bgZoom=1;
let bgRefineTimer=null;
let backgroundManualMaskCanvas=null;
let backgroundInitialMaskData=null;
let backgroundBrushUndo=[];
let bgBrushMode='erase';
let bgBrushPointerActive=false;
let bgBrushLastPoint=null;

function selectBackgroundPanel(name){
  const allowed=['refine','background','export'];
  const selected=allowed.includes(name)?name:'refine';
  $$('[data-bg-tab]').forEach(button=>button.classList.toggle('active',button.dataset.bgTab===selected));
  allowed.forEach(key=>$('#bgPanel'+key[0].toUpperCase()+key.slice(1)).hidden=key!==selected);
}
$$('[data-bg-tab]').forEach(button=>button.addEventListener('click',()=>selectBackgroundPanel(button.dataset.bgTab)));

function setBackgroundView(mode){
  const grid=$('#backgroundPreviewGrid');
  const view=['compare','original','result'].includes(mode)?mode:'compare';
  grid.classList.remove('view-original','view-result');
  if(view==='original')grid.classList.add('view-original');
  if(view==='result')grid.classList.add('view-result');
  $$('[data-bg-view]').forEach(button=>button.classList.toggle('active',button.dataset.bgView===view));
}
$$('[data-bg-view]').forEach(button=>button.addEventListener('click',()=>setBackgroundView(button.dataset.bgView)));

function setBgZoom(value){
  bgZoom=Math.max(.5,Math.min(2.5,Math.round(value*100)/100));
  $('#bgZoomLabel').textContent=Math.round(bgZoom*100)+'%';
  $$('.background-preview img').forEach(image=>image.style.transform=image.id==='backgroundResultPreview'?'none':'scale('+bgZoom+')');
  const wrap=$('#bgResultImageWrap');if(wrap)wrap.style.transform='scale('+bgZoom+')';
}
$('#bgZoomOut').addEventListener('click',()=>setBgZoom(bgZoom-.1));
$('#bgZoomIn').addEventListener('click',()=>setBgZoom(bgZoom+.1));
$('#bgFitCanvas').addEventListener('click',()=>setBgZoom(1));

function updateBackgroundPreviewStyle(){
  const preview=$('#backgroundResultPreview').parentElement;
  const mode=$('#previewBackground').value;
  preview.classList.remove('dark','light','green','checker-preview');
  preview.style.backgroundImage='';
  preview.style.backgroundColor='';
  if(mode==='checker')preview.classList.add('checker-preview');
  else if(mode==='dark')preview.classList.add('dark');
  else if(mode==='light')preview.classList.add('light');
  else if(mode==='green')preview.classList.add('green');
  else if(mode==='solid')preview.style.backgroundColor=$('#bgSolidColorPicker').value;
  else if(mode==='image'&&backgroundReplacementUrl){
    preview.style.backgroundImage='url("'+backgroundReplacementUrl+'")';
    preview.style.backgroundSize='cover';
    preview.style.backgroundPosition='center';
  }else preview.classList.add('checker-preview');
}
$('#previewBackground').addEventListener('change',updateBackgroundPreviewStyle);
$('#bgSolidColorPicker').addEventListener('input',()=>{
  $('#bgSolidColorValue').textContent=$('#bgSolidColorPicker').value.toUpperCase();
  if($('#previewBackground').value!=='solid')$('#previewBackground').value='solid';
  updateBackgroundPreviewStyle();
});
$('#bgBackgroundSwatches').addEventListener('click',event=>{
  const swatch=event.target.closest('[data-bg-color]');
  if(!swatch)return;
  $('#bgSolidColorPicker').value=swatch.dataset.bgColor;
  $('#bgSolidColorValue').textContent=swatch.dataset.bgColor.toUpperCase();
  $('#previewBackground').value='solid';
  updateBackgroundPreviewStyle();
});
$('#bgChooseBackgroundImage').addEventListener('click',()=>$('#bgBackgroundImageFile').click());
$('#bgBackgroundImageFile').addEventListener('change',event=>{
  const file=event.target.files&&event.target.files[0];
  if(!file)return;
  if(!file.type.startsWith('image/')){say('Choose a valid image file.');return;}
  if(backgroundReplacementUrl)URL.revokeObjectURL(backgroundReplacementUrl);
  backgroundReplacementFile=file;
  backgroundReplacementUrl=URL.createObjectURL(file);
  $('#previewBackground').value='image';
  updateBackgroundPreviewStyle();
  say('Background image selected for preview and composite export.');
});
$('#bgClearBackgroundImage').addEventListener('click',()=>{
  if(backgroundReplacementUrl)URL.revokeObjectURL(backgroundReplacementUrl);
  backgroundReplacementUrl=null;backgroundReplacementFile=null;
  $('#bgBackgroundImageFile').value='';
  $('#previewBackground').value='checker';
  updateBackgroundPreviewStyle();
});

function scheduleBackgroundRefinement(){
  if(!backgroundBaseBlob)return;
  if(bgRefineTimer)clearTimeout(bgRefineTimer);
  $('#bgStatusText').textContent='UPDATING EDGE REFINEMENT…';
  bgRefineTimer=setTimeout(()=>{
    showProcessedBackground().catch(error=>say(error.message||'Could not refine the edge.'));
  },120);
}
$('#edgeSoftness').addEventListener('input',scheduleBackgroundRefinement);
$('#edgeExpand').addEventListener('input',scheduleBackgroundRefinement);
$('#edgeContrast').addEventListener('input',scheduleBackgroundRefinement);
$('#resetEdgeControls').addEventListener('click',()=>{
  $('#edgeSoftness').value='1';$('#edgeExpand').value='0';$('#edgeContrast').value='0';
  scheduleBackgroundRefinement();
});
$('#bgReprocessAI').addEventListener('click',()=>{if(backgroundSourceFile)runBackgroundAI(backgroundSourceFile);});

function drawCoverImage(context,image,width,height){
  const scale=Math.max(width/image.naturalWidth,height/image.naturalHeight);
  const sw=width/scale,sh=height/scale;
  const sx=(image.naturalWidth-sw)/2,sy=(image.naturalHeight-sh)/2;
  context.drawImage(image,sx,sy,sw,sh,0,0,width,height);
}
async function makeBackgroundComposite(format,quality){
  if(!backgroundFinalBlob)throw new Error('Remove the background before exporting.');
  const subject=await imageFromBlob(backgroundFinalBlob);
  const canvas=document.createElement('canvas');
  canvas.width=subject.naturalWidth;canvas.height=subject.naturalHeight;
  const context=canvas.getContext('2d');
  if(!context)throw new Error('Could not create the composite export canvas.');
  const mode=$('#previewBackground').value;
  if(mode==='image'&&backgroundReplacementFile){
    const bg=await imageFromBlob(backgroundReplacementFile);
    drawCoverImage(context,bg,canvas.width,canvas.height);
  }else{
    const color=mode==='dark'?'#121820':mode==='green'?'#19a36d':mode==='solid'?$('#bgSolidColorPicker').value:'#ffffff';
    context.fillStyle=color;context.fillRect(0,0,canvas.width,canvas.height);
  }
  context.drawImage(subject,0,0);
  const mime=format==='jpeg'?'image/jpeg':'image/png';
  return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not create the composite export.')),mime,quality));
}
function backgroundBaseName(){
  return backgroundSourceFile&&backgroundSourceFile.name?backgroundSourceFile.name.replace(/\.[^.]+$/,''):'artora-cutout';
}
async function downloadBackgroundExport(){
  if(!backgroundFinalBlob){say('Remove the background first.');return;}
  const format=$('#bgExportFormat').value;
  if(format==='png-transparent'){
    downloadBlob(backgroundFinalBlob,backgroundBaseName()+'-transparent.png');
    return;
  }
  const mime=format==='jpeg'?'jpeg':'png';
  const quality=(Number($('#bgExportQuality').value)||92)/100;
  const blob=await makeBackgroundComposite(mime,quality);
  downloadBlob(blob,backgroundBaseName()+(mime==='jpeg'?'-background.jpg':'-background.png'));
}
$('#bgExportQuality').addEventListener('input',()=>$('#bgExportQualityValue').textContent=$('#bgExportQuality').value+'%');
$('#downloadBackgroundComposite').addEventListener('click',async()=>{
  try{const blob=await makeBackgroundComposite('png',.92);downloadBlob(blob,backgroundBaseName()+'-composite.png');}
  catch(error){say(error.message||'Could not export the composite.');}
});

async function useCurrentCanvasImageForBackground(){
  const layer=getBackgroundLayer();
  if(!layer){say('Import or select an image layer first.');return;}
  try{
    $('#backgroundTargetName').textContent=layer.name;
    const response=await fetch(layer.src);
    if(!response.ok)throw new Error('Could not read the selected canvas image.');
    const blob=await response.blob();
    const file=new File([blob],(layer.name||'artora-canvas-image').replace(/\.[^.]+$/,'')+'.png',{type:blob.type||'image/png'});
    runBackgroundAI(file);
  }catch(error){say(error.message||'Could not load the selected canvas image.');}
}

async function initializeBackgroundManualMask(blob){
  const image=await imageFromBlob(blob);
  const mask=document.createElement('canvas');
  mask.width=image.naturalWidth;mask.height=image.naturalHeight;
  const ctx=mask.getContext('2d',{willReadFrequently:true});
  if(!ctx)throw new Error('Could not create the manual mask canvas.');
  ctx.drawImage(image,0,0);
  const pixels=ctx.getImageData(0,0,mask.width,mask.height);
  for(let i=0;i<pixels.data.length;i+=4){
    const alpha=pixels.data[i+3];
    pixels.data[i]=255;pixels.data[i+1]=255;pixels.data[i+2]=255;pixels.data[i+3]=alpha;
  }
  ctx.putImageData(pixels,0,0);
  backgroundManualMaskCanvas=mask;
  const initialPixels=ctx.getImageData(0,0,mask.width,mask.height).data;
  backgroundInitialMaskData=new Uint8ClampedArray(mask.width*mask.height);
  for(let p=0;p<backgroundInitialMaskData.length;p++)backgroundInitialMaskData[p]=initialPixels[p*4+3];
  backgroundBrushUndo=[];
  const overlay=$('#bgManualBrushOverlay');
  overlay.width=mask.width;overlay.height=mask.height;overlay.hidden=false;
  overlay.getContext('2d').clearRect(0,0,overlay.width,overlay.height);
}
async function rebuildCutoutFromManualMask(){
  if(!backgroundManualMaskCanvas||!backgroundSourceFile)return;
  const source=await imageFromBlob(backgroundSourceFile);
  const canvas=document.createElement('canvas');
  canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Could not create the manual cutout canvas.');
  ctx.drawImage(source,0,0);
  ctx.globalCompositeOperation='destination-in';
  ctx.drawImage(backgroundManualMaskCanvas,0,0,canvas.width,canvas.height);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('Could not apply the brush change.')),'image/png'));
  backgroundBaseBlob=blob;
  await showProcessedBackground();
}
function chooseBgBrush(mode){
  bgBrushMode=mode==='restore'?'restore':'erase';
  $('#bgBrushErase').classList.toggle('active',bgBrushMode==='erase');
  $('#bgBrushRestore').classList.toggle('active',bgBrushMode==='restore');
  $('#bgBrushModeLabel').textContent=bgBrushMode==='erase'?'ERASE BACKGROUND':'RESTORE SUBJECT';
  $('#bgManualBrushOverlay').style.cursor=bgBrushMode==='erase'?'crosshair':'copy';
}
function bgBrushPoint(event){
  const wrap=$('#bgResultImageWrap').getBoundingClientRect();
  if(!wrap.width||!wrap.height||!backgroundManualMaskCanvas)return null;
  const x=(event.clientX-wrap.left)/wrap.width*backgroundManualMaskCanvas.width;
  const y=(event.clientY-wrap.top)/wrap.height*backgroundManualMaskCanvas.height;
  if(x<0||y<0||x>backgroundManualMaskCanvas.width||y>backgroundManualMaskCanvas.height)return null;
  return {x,y};
}
function paintBgBrushSegment(from,to){
  const ctx=backgroundManualMaskCanvas.getContext('2d');
  ctx.save();
  ctx.globalCompositeOperation=bgBrushMode==='erase'?'destination-out':'source-over';
  ctx.strokeStyle='#fff';ctx.fillStyle='#fff';
  ctx.lineWidth=Number($('#bgBrushSize').value)||48;
  ctx.lineCap='round';ctx.lineJoin='round';
  if(from&&to){
    ctx.beginPath();ctx.moveTo(from.x,from.y);ctx.lineTo(to.x,to.y);ctx.stroke();
  }else if(to){
    ctx.beginPath();ctx.arc(to.x,to.y,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function drawBgBrushCursor(event){
  const overlay=$('#bgManualBrushOverlay');
  if(overlay.hidden||!backgroundManualMaskCanvas)return;
  const ctx=overlay.getContext('2d');
  ctx.clearRect(0,0,overlay.width,overlay.height);
  const point=bgBrushPoint(event);
  if(!point)return;
  ctx.save();ctx.beginPath();ctx.arc(point.x,point.y,(Number($('#bgBrushSize').value)||48)/2,0,Math.PI*2);
  ctx.strokeStyle=bgBrushMode==='erase'?'#111':'#fff';ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.arc(point.x,point.y,(Number($('#bgBrushSize').value)||48)/2+2,0,Math.PI*2);
  ctx.strokeStyle=bgBrushMode==='erase'?'#fff':'#111';ctx.lineWidth=1;ctx.stroke();ctx.restore();
}
function saveBgBrushUndo(){
  if(!backgroundManualMaskCanvas)return;
  const ctx=backgroundManualMaskCanvas.getContext('2d',{willReadFrequently:true});
  const pixels=ctx.getImageData(0,0,backgroundManualMaskCanvas.width,backgroundManualMaskCanvas.height).data;
  const alpha=new Uint8ClampedArray(backgroundManualMaskCanvas.width*backgroundManualMaskCanvas.height);
  for(let p=0;p<alpha.length;p++)alpha[p]=pixels[p*4+3];
  backgroundBrushUndo.push(alpha);
  if(backgroundBrushUndo.length>4)backgroundBrushUndo.shift();
}
function restoreBgBrushAlpha(alpha){
  const width=backgroundManualMaskCanvas.width,height=backgroundManualMaskCanvas.height;
  const ctx=backgroundManualMaskCanvas.getContext('2d');
  const image=ctx.createImageData(width,height);
  for(let p=0;p<alpha.length;p++){const i=p*4;image.data[i]=255;image.data[i+1]=255;image.data[i+2]=255;image.data[i+3]=alpha[p];}
  ctx.putImageData(image,0,0);
}
const bgBrushOverlay=$('#bgManualBrushOverlay');
bgBrushOverlay.addEventListener('pointerdown',event=>{
  if(!backgroundFinalBlob||!backgroundManualMaskCanvas)return;
  const point=bgBrushPoint(event);if(!point)return;
  event.preventDefault();
  saveBgBrushUndo();
  bgBrushPointerActive=true;bgBrushLastPoint=point;
  bgBrushOverlay.setPointerCapture(event.pointerId);
  paintBgBrushSegment(null,point);
  drawBgBrushCursor(event);
});
bgBrushOverlay.addEventListener('pointermove',event=>{
  if(bgBrushPointerActive&&backgroundManualMaskCanvas){
    const point=bgBrushPoint(event);
    if(point){paintBgBrushSegment(bgBrushLastPoint,point);bgBrushLastPoint=point;}
  }else drawBgBrushCursor(event);
});
async function finishBgBrushStroke(){
  if(!bgBrushPointerActive)return;
  bgBrushPointerActive=false;bgBrushLastPoint=null;
  $('#bgStatusText').textContent='APPLYING MANUAL EDGE BRUSH…';
  try{await rebuildCutoutFromManualMask();say(bgBrushMode==='erase'?'Background erased from the cutout.':'Subject detail restored.');}
  catch(error){say(error.message||'Could not apply the brush stroke.');}
}
bgBrushOverlay.addEventListener('pointerup',finishBgBrushStroke);
bgBrushOverlay.addEventListener('pointercancel',finishBgBrushStroke);
bgBrushOverlay.addEventListener('pointerleave',()=>{
  if(!bgBrushPointerActive){const ctx=bgBrushOverlay.getContext('2d');ctx.clearRect(0,0,bgBrushOverlay.width,bgBrushOverlay.height);}
});
$('#bgBrushErase').addEventListener('click',()=>chooseBgBrush('erase'));
$('#bgBrushRestore').addEventListener('click',()=>chooseBgBrush('restore'));
$('#bgBrushSize').addEventListener('input',()=>$('#bgBrushSizeValue').textContent=$('#bgBrushSize').value+' px');
$('#bgBrushUndo').addEventListener('click',async()=>{
  if(!backgroundManualMaskCanvas||!backgroundBrushUndo.length){say('There is no brush stroke to undo.');return;}
  restoreBgBrushAlpha(backgroundBrushUndo.pop());
  try{await rebuildCutoutFromManualMask();say('Last manual brush stroke undone.');}
  catch(error){say(error.message||'Could not undo the brush stroke.');}
});
$('#bgBrushReset').addEventListener('click',async()=>{
  if(!backgroundManualMaskCanvas||!backgroundInitialMaskData){say('Remove a background before resetting the brush.');return;}
  restoreBgBrushAlpha(backgroundInitialMaskData);backgroundBrushUndo=[];
  try{await rebuildCutoutFromManualMask();say('Manual edge brush reset to the AI result.');}
  catch(error){say(error.message||'Could not reset the manual brush.');}
});
chooseBgBrush('erase');

$('#bgUseCurrentLayer').addEventListener('click',useCurrentCanvasImageForBackground);
$('#bgRailUseLayer').addEventListener('click',useCurrentCanvasImageForBackground);
$('#bgRailOpen').addEventListener('click',()=>$('#backgroundFile').click());
$('#bgMainUpload').addEventListener('click',()=>$('#backgroundFile').click());
$('#bgResetWorkspace').addEventListener('click',()=>{
  resetBackgroundLab();
  $('#backgroundDropzone').hidden=false;
  $('#bgEmptyHint').hidden=false;
  $('#bgHeaderFilename').textContent='NO IMAGE LOADED · UPLOAD TO START';
  $('#bgCanvasFilename').textContent='Untitled image';
  $('#bgStatusText').textContent='READY · WAITING FOR IMAGE';
  $('#bgCanvasStatus').textContent='No image loaded';
  $('#bgFooterMessage').textContent='Ready · Upload an image to begin';
  setBackgroundView('compare');setBgZoom(1);selectBackgroundPanel('refine');
});

function pixelHex(r,g,b) {
  return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
}
async function connectedColourTool(point, mode) {
  const layer=selectedImageLayer();
  if(!layer){say('Import or select an image layer first.');return;}
  try {
    const image=await waitForImage(layer.src),width=image.naturalWidth,height=image.naturalHeight,total=width*height;
    if(total>12000000)throw new Error('For pixel tools, use an image of 12 megapixels or less.');
    const x=Math.max(0,Math.min(width-1,Math.floor((point.x-layer.x)*width/layer.w)));
    const y=Math.max(0,Math.min(height-1,Math.floor((point.y-layer.y)*height/layer.h)));
    const temp=document.createElement('canvas');temp.width=width;temp.height=height;
    const tctx=temp.getContext('2d',{willReadFrequently:true});tctx.drawImage(image,0,0);
    const im=tctx.getImageData(0,0,width,height),data=im.data,seed=(y*width+x)*4;
    const sr=data[seed],sg=data[seed+1],sb=data[seed+2],threshold=toolTolerance*toolTolerance*3;
    const visited=new Uint8Array(total),queue=new Uint32Array(total);let head=0,tail=0;
    const add=index=>{
      if(index<0||index>=total||visited[index])return;
      visited[index]=1;const o=index*4,dr=data[o]-sr,dg=data[o+1]-sg,db=data[o+2]-sb;
      if(data[o+3]>0&&dr*dr+dg*dg+db*db<=threshold)queue[tail++]=index;
    };
    add(y*width+x);
    const fillHex=mode==='fill'&&fillMode==='secondary'?secondaryColor:activeColor;
    const rgb=String(fillHex||$('#activeColor').value).match(/[0-9a-f]{2}/gi).map(v=>parseInt(v,16));
    while(head<tail){
      const index=queue[head++],o=index*4;
      if(mode==='wand'||(mode==='fill'&&fillMode==='transparent'))data[o+3]=0;
      else {data[o]=rgb[0];data[o+1]=rgb[1];data[o+2]=rgb[2];}
      const px=index%width,py=(index/width)|0;
      if(px>0)add(index-1);if(px<width-1)add(index+1);if(py>0)add(index-width);if(py<height-1)add(index+width);
    }
    if(!tail){say('No connected pixels matched that colour.');return;}
    tctx.putImageData(im,0,0);
    const old=layer.src;checkpoint(mode==='wand'?'Magic Wand erase':mode==='fill'?'Flood fill':'Recolor connected area');
    layer.src=temp.toDataURL('image/png');imageCache.delete(old);
    drawAll();scheduleSave();
    say((mode==='wand'?'Removed ':mode==='fill'?'Filled ':'Recoloured ')+tail.toLocaleString()+' connected pixels.');
  } catch(error) { say(error.message || 'The colour tool could not edit this image.'); }
}
function sampleCanvasColour(point) {
  renderCanvas(false);
  try {
    const x=Math.max(0,Math.min(canvas.width-1,Math.floor(point.x))),y=Math.max(0,Math.min(canvas.height-1,Math.floor(point.y)));
    const rgba=ctx.getImageData(x,y,1,1).data;
    if(rgba[3]===0){say('That point is transparent.');return;}
    activeColor=pixelHex(rgba[0],rgba[1],rgba[2]);$('#activeColor').value=activeColor;rememberColor(activeColor);
    setTool('brush');say('Sampled '+activeColor+'.');
  } catch(error) { say('Could not sample that canvas colour.'); }
}
function startCloneStamp(event, point) {
  const layer=selectedImageLayer();
  if(!layer){say('Select an image layer before using Clone Stamp.');return;}
  const record=loadImage(layer.src);
  if(!record.ready){say('Wait for the selected image to finish loading, then try Clone Stamp again.');return;}
  const image=record.img;
  const local={x:(point.x-layer.x)*image.naturalWidth/layer.w,y:(point.y-layer.y)*image.naturalHeight/layer.h};
  if(event.altKey){
    cloneStampSource={layerId:layer.id,x:local.x,y:local.y};
    say('Clone source sampled. Paint over the target area.');
    return;
  }
  if(!cloneStampSource||cloneStampSource.layerId!==layer.id){say('Alt-click the image first to set a Clone Stamp source.');return;}
  checkpoint('Clone Stamp stroke');
  const snapshot=document.createElement('canvas');snapshot.width=image.naturalWidth;snapshot.height=image.naturalHeight;
  snapshot.getContext('2d').drawImage(image,0,0);
  const output=document.createElement('canvas');output.width=image.naturalWidth;output.height=image.naturalHeight;
  const outCtx=output.getContext('2d');outCtx.drawImage(snapshot,0,0);
  pointerAction={kind:'clone',layer,output,outCtx,snapshot,startLocal:local,source:cloneStampSource};
}
function paintCloneStamp(action, point) {
  const layer=action.layer, width=action.output.width,height=action.output.height;
  const destX=(point.x-layer.x)*width/layer.w,destY=(point.y-layer.y)*height/layer.h;
  const srcX=action.source.x+(destX-action.startLocal.x),srcY=action.source.y+(destY-action.startLocal.y);
  const radius=Math.max(1,brushSize*width/layer.w/2),diameter=radius*2;
  action.outCtx.save();action.outCtx.beginPath();action.outCtx.arc(destX,destY,radius,0,Math.PI*2);action.outCtx.clip();
  action.outCtx.drawImage(action.snapshot,srcX-radius,srcY-radius,diameter,diameter,destX-radius,destY-radius,diameter,diameter);
  action.outCtx.restore();renderCanvas(false);
}
function finishCloneStamp(action) {
  const old=action.layer.src;action.layer.src=action.output.toDataURL('image/png');imageCache.delete(old);
  drawAll();scheduleSave();say('Clone Stamp applied.');
}
const oldPointerDownPro = pointerDownUpgrade;
const oldPointerMovePro = pointerMoveUpgrade;
const oldPointerFinishPro = pointerFinishUpgrade;
canvas.removeEventListener('pointerdown',oldPointerDownPro,true);
canvas.removeEventListener('pointermove',oldPointerMovePro,true);
canvas.removeEventListener('pointerup',oldPointerFinishPro,true);
canvas.removeEventListener('pointercancel',oldPointerFinishPro,true);
pointerDownUpgrade = function(event) {
  if(!doc||(event.pointerType==='mouse'&&event.button!==0))return;
  const point=pointFromEvent(event);
  if(activeTool==='picker') {event.preventDefault();event.stopImmediatePropagation();sampleCanvasColour(point);return;}
  if(activeTool==='wand'||activeTool==='fill'||activeTool==='recolor') {
    event.preventDefault();event.stopImmediatePropagation();
    connectedColourTool(point,activeTool);return;
  }
  if(activeTool==='zoom') {
    event.preventDefault();event.stopImmediatePropagation();
    zoom=Math.min(4,zoom*1.2);fitCanvas();say('Zoom '+Math.round(zoom*100)+'%.');return;
  }
  if(activeTool==='clone') {
    event.preventDefault();event.stopImmediatePropagation();
    if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
    startCloneStamp(event,point);return;
  }
  if(['line','ellipse','gradient'].includes(activeTool)) {
    event.preventDefault();event.stopImmediatePropagation();
    if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
    checkpoint(activeTool==='line'?'Draw line':activeTool==='ellipse'?'Draw ellipse':'Draw gradient');
    const type=activeTool;
    const style=$('#shapeMode').value;
    const layer=makeLayer(type==='gradient'?'gradient':type,{
      name:type==='line'?'Line':type==='ellipse'?'Ellipse':'Gradient',
      x:point.x,y:point.y,w:1,h:1,color:activeColor,fill:activeColor,stroke:activeColor,size:brushSize,
      fromColor:activeColor,toColor:secondaryColor,shapeStyle:style
    });
    doc.layers.push(layer);doc.selected=layer.id;pointerAction={kind:'extended-shape',layer,start:point};
    renderCanvas(false);return;
  }
  if(activeTool==='pencil') {
    event.preventDefault();event.stopImmediatePropagation();
    if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
    checkpoint('Pencil stroke');
    const pressure=event.pointerType==='pen'&&event.pressure>0?event.pressure:1;
    const layer=makeLayer('path',{name:'Pencil stroke',points:[Object.assign({},point,{pressure})],color:activeColor,size:1,pressureAware:true});
    doc.layers.push(layer);doc.selected=layer.id;pointerAction={kind:'paint',layer};renderCanvas(false);return;
  }
  if(activeTool==='brush') {
    oldPointerDownPro(event);
    if(pointerAction&&pointerAction.layer){pointerAction.layer.pressureAware=true;pointerAction.layer.points[0].pressure=event.pointerType==='pen'&&event.pressure>0?event.pressure:1;}
    return;
  }
  oldPointerDownPro(event);
};
pointerMoveUpgrade = function(event) {
  updateBrushCursor(event);
  if(!pointerAction){return;}
  if(pointerAction.kind==='extended-shape') {
    event.preventDefault();event.stopImmediatePropagation();
    const point=pointFromEvent(event),layer=pointerAction.layer,start=pointerAction.start;
    layer.x=Math.min(start.x,point.x);layer.y=Math.min(start.y,point.y);
    layer.w=Math.abs(point.x-start.x);layer.h=Math.abs(point.y-start.y);
    if(layer.type==='line'){layer.x=start.x;layer.y=start.y;layer.w=point.x-start.x;layer.h=point.y-start.y;}
    renderCanvas(false);return;
  }
  if(pointerAction.kind==='clone') {
    event.preventDefault();event.stopImmediatePropagation();
    paintCloneStamp(pointerAction,pointFromEvent(event));return;
  }
  if(pointerAction.kind==='paint'&&pointerAction.layer&&pointerAction.layer.pressureAware) {
    event.preventDefault();event.stopImmediatePropagation();
    const point=pointFromEvent(event),pressure=event.pointerType==='pen'&&event.pressure>0?event.pressure:1;
    pointerAction.layer.points.push(Object.assign({},point,{pressure}));
    renderCanvas(false);return;
  }
  oldPointerMovePro(event);
};
pointerFinishUpgrade = function(event) {
  if(!pointerAction)return;
  if(pointerAction.kind==='extended-shape') {
    event.preventDefault();event.stopImmediatePropagation();
    const layer=pointerAction.layer;pointerAction=null;
    const tooSmall=layer.type==='line'?Math.hypot(layer.w,layer.h)<2:(Math.abs(layer.w)<2||Math.abs(layer.h)<2);if(tooSmall){doc.layers=doc.layers.filter(l=>l.id!==layer.id);doc.selected=null;}
    drawAll();scheduleSave();return;
  }
  if(pointerAction.kind==='clone') {
    event.preventDefault();event.stopImmediatePropagation();
    const action=pointerAction;pointerAction=null;finishCloneStamp(action);return;
  }
  oldPointerFinishPro(event);
};
canvas.addEventListener('pointerdown',pointerDownUpgrade,true);
canvas.addEventListener('pointermove',pointerMoveUpgrade,true);
canvas.addEventListener('pointerup',pointerFinishUpgrade,true);
canvas.addEventListener('pointercancel',pointerFinishUpgrade,true);

function rgbToHsl(r,g,b) {
  r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b);let h=0,s=0,l=(max+min)/2;
  if(max!==min){const d=max-min;s=l>.5?d/(2-max-min):d/(max+min);switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h/=6;}
  return [h,s,l];
}
function hslToRgb(h,s,l) {
  let r,g,b;
  if(!s){r=g=b=l;}else{
    const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
    const hue=t=>{if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};
    r=hue(h+1/3);g=hue(h);b=hue(h-1/3);
  }
  return [r*255,g*255,b*255];
}
async function applyImageAdjustment(action) {
  const layer=selectedImageLayer();
  if(!layer){say('Select an image layer to apply adjustments and effects.');return;}
  try{
    const image=await waitForImage(layer.src),width=image.naturalWidth,height=image.naturalHeight;
    if(width*height>20000000)throw new Error('This effect is limited to 20 megapixels to protect browser memory.');
    const temp=document.createElement('canvas');temp.width=width;temp.height=height;
    const tctx=temp.getContext('2d',{willReadFrequently:true});tctx.drawImage(image,0,0);
    if(action==='blur') {
      const filtered=document.createElement('canvas');filtered.width=width;filtered.height=height;
      const fctx=filtered.getContext('2d');fctx.filter='blur(2px)';fctx.drawImage(temp,0,0);tctx.clearRect(0,0,width,height);tctx.drawImage(filtered,0,0);
    } else if(action==='pixelate') {
      const small=document.createElement('canvas');small.width=Math.max(1,Math.round(width/18));small.height=Math.max(1,Math.round(height/18));
      const sctx=small.getContext('2d');sctx.imageSmoothingEnabled=true;sctx.drawImage(temp,0,0,small.width,small.height);
      tctx.clearRect(0,0,width,height);tctx.imageSmoothingEnabled=false;tctx.drawImage(small,0,0,width,height);
    } else if(action==='vignette') {
      const radius=Math.max(width,height)*.72,gradient=tctx.createRadialGradient(width/2,height/2,Math.min(width,height)*.18,width/2,height/2,radius);
      gradient.addColorStop(0,'#00000000');gradient.addColorStop(1,'#000000a8');tctx.fillStyle=gradient;tctx.fillRect(0,0,width,height);
    } else {
      const im=tctx.getImageData(0,0,width,height),data=im.data;
      if(action==='auto-levels'){
        const lo=[255,255,255],hi=[0,0,0];
        for(let i=0;i<data.length;i+=4)for(let c=0;c<3;c++){lo[c]=Math.min(lo[c],data[i+c]);hi[c]=Math.max(hi[c],data[i+c]);}
        for(let i=0;i<data.length;i+=4)for(let c=0;c<3;c++)data[i+c]=hi[c]===lo[c]?data[i+c]:(data[i+c]-lo[c])*255/(hi[c]-lo[c]);
      } else if(action==='sharpen'||action==='emboss'||action==='edge'){
        const source=new Uint8ClampedArray(data),kernel=action==='sharpen'?[0,-1,0,-1,5,-1,0,-1,0]:action==='emboss'?[-2,-1,0,-1,1,1,0,1,2]:[-1,-1,-1,-1,8,-1,-1,-1,-1];
        for(let y=1;y<height-1;y++)for(let x=1;x<width-1;x++){
          const i=(y*width+x)*4;
          for(let c=0;c<3;c++){let sum=action==='emboss'?128:0;for(let ky=-1;ky<=1;ky++)for(let kx=-1;kx<=1;kx++){sum+=source[((y+ky)*width+x+kx)*4+c]*kernel[(ky+1)*3+kx+1];}data[i+c]=Math.max(0,Math.min(255,sum));}
        }
      } else {
        for(let i=0;i<data.length;i+=4){
          let r=data[i],g=data[i+1],b=data[i+2];
          if(action==='blackwhite'){const v=.299*r+.587*g+.114*b;r=g=b=v;}
          if(action==='sepia'){const nr=.393*r+.769*g+.189*b,ng=.349*r+.686*g+.168*b,nb=.272*r+.534*g+.131*b;r=nr;g=ng;b=nb;}
          if(action==='invert'){r=255-r;g=255-g;b=255-b;}
          if(action==='posterize'){r=Math.round(r/85)*85;g=Math.round(g/85)*85;b=Math.round(b/85)*85;}
          if(action==='brightness'){r+=24;g+=24;b+=24;}
          if(action==='darken'){r-=24;g-=24;b-=24;}
          if(action==='contrast'){r=(r-128)*1.25+128;g=(g-128)*1.25+128;b=(b-128)*1.25+128;}
          if(action==='saturate'||action==='desaturate'){const hsl=rgbToHsl(r,g,b);hsl[1]=Math.max(0,Math.min(1,hsl[1]*(action==='saturate'?1.25:.65)));[r,g,b]=hslToRgb(hsl[0],hsl[1],hsl[2]);}
          if(action==='warm'){r+=12;b-=10;}
          if(action==='cool'){r-=10;b+=12;}
          if(action==='noise'){const n=(Math.random()-.5)*32;r+=n;g+=n;b+=n;}
          data[i]=Math.max(0,Math.min(255,r));data[i+1]=Math.max(0,Math.min(255,g));data[i+2]=Math.max(0,Math.min(255,b));
        }
      }
      tctx.putImageData(im,0,0);
    }
    const old=layer.src;
     const adjustmentHistoryNames={blackwhite:'Black and White',invert:'Invert Colors',sepia:'Sepia','auto-levels':'Auto Levels',brightness:'Brightness',darken:'Darken',contrast:'Contrast',saturate:'Saturation',desaturate:'Desaturate',warm:'Warm Tone',cool:'Cool Tone',posterize:'Posterize',blur:'Blur',sharpen:'Sharpen',emboss:'Emboss',edge:'Edge Detect',noise:'Add Noise',pixelate:'Pixelate',vignette:'Vignette'};
     checkpoint(adjustmentHistoryNames[action]||('Apply '+action.replace(/-/g,' ')));
    layer.src=temp.toDataURL('image/png');imageCache.delete(old);
    drawAll();scheduleSave();say(action.replace(/-/g,' ')+' applied to selected image.');
  }catch(error){say(error.message||'The adjustment could not be applied.');}
}
async function rotateSelectedImage(direction) {
  const layer=selectedImageLayer();if(!layer){say('Select an image layer first.');return;}
  try{
    const image=await waitForImage(layer.src),w=image.naturalWidth,h=image.naturalHeight;
    const temp=document.createElement('canvas'),tctx=temp.getContext('2d');
    if(direction==='cw'||direction==='ccw'){
      temp.width=h;temp.height=w;tctx.translate(h/2,w/2);tctx.rotate(direction==='cw'?Math.PI/2:-Math.PI/2);tctx.drawImage(image,-w/2,-h/2);
    }else{
      temp.width=w;temp.height=h;tctx.translate(direction==='h'?w:0,direction==='v'?h:0);tctx.scale(direction==='h'?-1:1,direction==='v'?-1:1);tctx.drawImage(image,0,0);
    }
    const old=layer.src,displayW=layer.w,displayH=layer.h,centerX=layer.x+displayW/2,centerY=layer.y+displayH/2;
    checkpoint(direction==='cw'?'Rotate 90 degrees clockwise':direction==='ccw'?'Rotate 90 degrees counter-clockwise':direction==='h'?'Flip horizontal':'Flip vertical');
    layer.src=temp.toDataURL('image/png');
    if(direction==='cw'||direction==='ccw'){layer.w=displayH;layer.h=displayW;layer.x=centerX-layer.w/2;layer.y=centerY-layer.h/2;}
    imageCache.delete(old);drawAll();scheduleSave();say('Image transform applied.');
  }catch(error){say(error.message||'Could not transform this image.');}
}
function flattenDocument() {
  renderCanvas(false);
  const temp=document.createElement('canvas');temp.width=doc.width;temp.height=doc.height;
  temp.getContext('2d').drawImage(canvas,0,0);
  const src=temp.toDataURL('image/png');
  checkpoint('Flatten layers');
  doc.layers=[makeLayer('image',{name:'Flattened artwork',src,x:0,y:0,w:doc.width,h:doc.height})];
  doc.selected=doc.layers[0].id;drawAll();scheduleSave();say('Visible layers flattened into one image layer.');
}
function runStudioCommand(command) {
  const effects={
    'blackwhite':'blackwhite','sepia':'sepia','invert':'invert','auto-levels':'auto-levels',
    'brightness':'brightness','darken':'darken','contrast':'contrast','saturate':'saturate','desaturate':'desaturate',
    'warm':'warm','cool':'cool','posterize':'posterize','blur':'blur','sharpen':'sharpen','emboss':'emboss',
    'edge':'edge','noise':'noise','pixelate':'pixelate','vignette':'vignette'
  };
  if(effects[command]){applyImageAdjustment(effects[command]);return;}
  if(command==='rotate-cw'){rotateSelectedImage('cw');return;}
  if(command==='rotate-ccw'){rotateSelectedImage('ccw');return;}
  if(command==='flip-h'){rotateSelectedImage('h');return;}
  if(command==='flip-v'){rotateSelectedImage('v');return;}
  if(command==='canvas-size'){setInspector('properties');say('Set document width and height in Properties.');return;}
  if(command==='new-layer'){addLayer(makeLayer('paint',{name:'Paint layer',x:0,y:0,w:doc.width,h:doc.height,paintWidth:doc.width,paintHeight:doc.height,strokes:[],baseSrc:null,baseRect:null}));return;}
  if(command==='duplicate'){const layer=selectedLayer();if(!layer){say('Select a layer first.');return;}const copy=clone(layer);copy.id='layer-'+nextId++;copy.name=layer.name+' copy';copy.x=(layer.x||0)+18;copy.y=(layer.y||0)+18;addLayer(copy);return;}
  if(command==='delete'){deleteSelected();return;}
  if(command==='flatten'){flattenDocument();return;}
  if(command==='fit'){zoom=1;fitCanvas();return;}
  if(command==='zoom-in'){zoom=Math.min(4,zoom*1.2);fitCanvas();return;}
  if(command==='zoom-out'){zoom=Math.max(.25,zoom/1.2);fitCanvas();return;}
  if(command==='zoom-100'){zoom=1;fitCanvas();return;}
  if(command==='layers-panel'){setInspector('layers');return;}
  if(command==='history-panel'){setInspector('history');return;}
  if(command==='colors-panel'){setInspector('colors');return;}
}
const menuDefinitions={
  image:[['TRANSFORM','rotate-cw','Rotate 90° clockwise'],['','rotate-ccw','Rotate 90° counter-clockwise'],['','flip-h','Flip horizontal'],['','flip-v','Flip vertical'],['CANVAS','canvas-size','Canvas size & document properties']],
  layers:[['LAYER','new-layer','Add empty layer'],['','duplicate','Duplicate selected layer'],['','delete','Delete selected layer'],['','flatten','Flatten visible artwork'],['PANEL','layers-panel','Open Layers panel']],
  adjustments:[['TONE','auto-levels','Auto Levels'],['','brightness','Brightness +'],['','darken','Brightness −'],['','contrast','Contrast +'],['','saturate','Saturation +'],['','desaturate','Saturation −'],['COLOUR','blackwhite','Black and White'],['','sepia','Sepia'],['','invert','Invert Colors'],['','warm','Warm tone'],['','cool','Cool tone'],['','posterize','Posterize']],
  effects:[['BLUR & DETAIL','blur','Gaussian-style blur'],['','sharpen','Sharpen'],['ARTISTIC','emboss','Emboss'],['','edge','Edge detect'],['','noise','Add noise'],['','pixelate','Pixelate / mosaic'],['','vignette','Vignette']],
  view:[['ZOOM','fit','Fit canvas'],['','zoom-in','Zoom in'],['','zoom-out','Zoom out'],['','zoom-100','Reset zoom'],['PANELS','history-panel','History'],['','colors-panel','Colours']]
};

menuDefinitions.file=[
  ['DOCUMENT','new-page','New page'],
  ['','open-image','Open image as new page'],
  ['','open-project','Open Artora project'],
  ['','save-project','Save project backup'],
  ['','export-image','Export current page'],
  ['','close-page','Close current page']
];
menuDefinitions.edit=[
  ['HISTORY','undo','Undo'],
  ['','redo','Redo'],
  ['SELECTION','select-all','Select all'],
  ['','invert-selection','Invert selection'],
  ['','copy-selection','Copy selection to new layer'],
  ['','cut-selection','Cut selection to new layer'],
  ['','crop-selection','Crop to selection'],
  ['','deselect','Deselect']
];
menuDefinitions.window=[
  ['PANELS','properties-panel','Properties'],
  ['','layers-panel','Layers'],
  ['','assets-panel','Assets'],
  ['','history-panel','History'],
  ['','colors-panel','Colours']
];
menuDefinitions.help=[
  ['KEYBOARD SHORTCUTS','shortcuts','Show keyboard shortcuts'],
  ['ABOUT','about','About Artora Studio']
];
const previousRunStudioCommandMenus=runStudioCommand;
runStudioCommand=function(command) {
  if(command==='new-page'){createNewPage();return;}
  if(command==='open-image'){requestOpenImageAsPage();return;}
  if(command==='open-project'){$('#projectFile').click();return;}
  if(command==='save-project'){saveProject();return;}
  if(command==='export-image'){exportPng();return;}
  if(command==='close-page'){closePage(activePageIndexes[doc.mode]||0);return;}
  if(command==='undo'){undo();return;}
  if(command==='redo'){redo();return;}
  if(command==='properties-panel'){setInspector('properties');return;}
  if(command==='layers-panel'){setInspector('layers');return;}
  if(command==='assets-panel'){setInspector('assets');return;}
  if(command==='shortcuts'){say('Ctrl+N New Page · Ctrl+O Open Image · Ctrl+S Save Project · Ctrl+Z Undo · Ctrl+Y Redo · [ ] Brush size · + / − Zoom');return;}
  if(command==='about'){say('Artora Studio by GeneArt · Browser-based image and design editor.');return;}
  previousRunStudioCommandMenus(command);
};
document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='n'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){
    event.preventDefault();createNewPage();
  }
});

const menuPanel=$('#menuCommandPanel');
$$('.studio-menu-buttons [data-menu]').forEach(button=>button.addEventListener('click',()=>{
  const menu=button.dataset.menu;
  const isOpen=!menuPanel.hidden&&menuPanel.dataset.open===menu;
  $$('.studio-menu-buttons button').forEach(b=>b.classList.toggle('active',b===button&&!isOpen));
  if(isOpen){menuPanel.hidden=true;return;}
  menuPanel.dataset.open=menu;menuPanel.innerHTML=menuDefinitions[menu].map(([group,id,label])=>(group?'<div class="menu-group-title">'+group+'</div>':'')+'<button type="button" data-command="'+id+'">'+label+'</button>').join('');
  menuPanel.hidden=false;
}));
menuPanel.addEventListener('click',event=>{
  const button=event.target.closest('[data-command]');if(!button)return;
  runStudioCommand(button.dataset.command);menuPanel.hidden=true;$$('.studio-menu-buttons button').forEach(b=>b.classList.remove('active'));
});
document.addEventListener('pointerdown',event=>{
  if(!event.target.closest('.studio-menu-bar')){menuPanel.hidden=true;$$('.studio-menu-buttons button').forEach(b=>b.classList.remove('active'));}
});
document.addEventListener('keydown',event=>{
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;
  if(event.key==='['){$('#brushSize').value=Math.max(1,Number($('#brushSize').value)-1);$('#brushSize').dispatchEvent(new Event('input'));}
  if(event.key===']'){$('#brushSize').value=Math.min(120,Number($('#brushSize').value)+1);$('#brushSize').dispatchEvent(new Event('input'));}
  if(event.key==='+'||event.key==='='){zoom=Math.min(4,zoom*1.2);fitCanvas();}
  if(event.key==='-'){zoom=Math.max(.25,zoom/1.2);fitCanvas();}
});
const originalStartModePro = startMode;
startMode = function(mode) {
  originalStartModePro(mode);
  historyLabels=[];redoLabels=[];renderHistoryPanel();
};


/* Export format selector is connected to real PNG/JPEG/WebP encoders. */
const oldExportClickHandler = exportPng;
$('#exportPng').removeEventListener('click', oldExportClickHandler);
exportPng = function() {
  renderCanvas(false);
  const requested = $('#exportFormat').value || 'image/png';
  const output = document.createElement('canvas');
  output.width = doc.width; output.height = doc.height;
  const outCtx = output.getContext('2d');
  if (requested === 'image/jpeg') { outCtx.fillStyle = '#ffffff'; outCtx.fillRect(0,0,output.width,output.height); }
  outCtx.drawImage(canvas,0,0);
  output.toBlob(function(blob) {
    renderCanvas(true);
    if (!blob) { say('This browser could not export that format.'); return; }
    const mime = blob.type || requested;
    const extension = mime === 'image/jpeg' ? 'jpg' : mime === 'image/webp' ? 'webp' : 'png';
    const base = (doc.title || 'artora-design').replace(/[^\\w-]+/g,'-').toLowerCase();
    downloadBlob(blob,base+'.'+extension);
    say(extension.toUpperCase()+' exported.');
  },requested, requested === 'image/jpeg' ? 0.92 : undefined);
};
$('#exportPng').addEventListener('click',exportPng);


/* Region selections: rectangle, ellipse, freehand lasso and true non-destructive Magic Wand. */
let activeSelectionMask = null;
let activeSelectionTint = null;
let activeSelectionBounds = null;
let activeSelectionOutline = null;
let selectionPreview = null;
function buildSelectionTint(mask) {
  const tint = document.createElement('canvas');
  tint.width = mask.width; tint.height = mask.height;
  const tintContext = tint.getContext('2d');
  if (!tintContext) return mask;
  tintContext.fillStyle = '#2699e8';
  tintContext.fillRect(0, 0, tint.width, tint.height);
  tintContext.globalCompositeOperation = 'destination-in';
  tintContext.drawImage(mask, 0, 0);
  return tint;
}
const selectionTools = new Set(['select-rect','select-ellipse','lasso']);

function pointBounds(points) {
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  return {x:minX,y:minY,w:Math.max(1,maxX-minX),h:Math.max(1,maxY-minY)};
}
function maskCanvasFromOutline(outline) {
  const mask=document.createElement('canvas');mask.width=doc.width;mask.height=doc.height;
  const mctx=mask.getContext('2d');
  mctx.fillStyle='#ffffff';mctx.beginPath();
  if(outline.mode==='rect')mctx.rect(outline.x,outline.y,outline.w,outline.h);
  else if(outline.mode==='ellipse')mctx.ellipse(outline.x+outline.w/2,outline.y+outline.h/2,Math.max(0.5,outline.w/2),Math.max(0.5,outline.h/2),0,0,Math.PI*2);
  else if(outline.mode==='lasso'){
    const points=outline.points||[];
    if(points.length<3)return mask;
    mctx.moveTo(points[0].x,points[0].y);points.slice(1).forEach(p=>mctx.lineTo(p.x,p.y));mctx.closePath();
  }
  mctx.fill();return mask;
}
function hideSelectionMarquee() {
 if(!selectionMarquee)return;
 selectionMarquee.hidden=true;selectionMarquee.style.display='none';
}
function updateSelectionMarquee(bounds,mode) {
 if(!selectionMarquee||!canvasWrap||!bounds||!doc||mode!=='rect'){
   hideSelectionMarquee();return;
 }
 const canvasRect=canvas.getBoundingClientRect(),wrapRect=canvasWrap.getBoundingClientRect();
 if(!canvasRect.width||!canvasRect.height)return;
 const sx=canvasRect.width/doc.width,sy=canvasRect.height/doc.height;
 selectionMarquee.style.left=(canvasRect.left-wrapRect.left+bounds.x*sx)+'px';
 selectionMarquee.style.top=(canvasRect.top-wrapRect.top+bounds.y*sy)+'px';
 selectionMarquee.style.width=Math.max(1,bounds.w*sx)+'px';
 selectionMarquee.style.height=Math.max(1,bounds.h*sy)+'px';
 selectionMarquee.hidden=false;selectionMarquee.style.display='block';
}
function setActiveSelection(mask,bounds,outline) {
  activeSelectionMask=mask;
  activeSelectionTint=buildSelectionTint(mask);
  activeSelectionBounds=bounds;
  activeSelectionOutline=outline||{mode:'rect',x:bounds.x,y:bounds.y,w:bounds.w,h:bounds.h};
  selectionPreview=null;hideSelectionMarquee();
  renderCanvas(true);renderProperties();
  say('Selection created. Blue shading marks the selected pixels. Use Delete, Copy to new layer or Crop to selection.');
}
function clearActiveSelection() {
  activeSelectionMask=null;activeSelectionTint=null;activeSelectionBounds=null;activeSelectionOutline=null;selectionPreview=null;
  hideSelectionMarquee();renderCanvas(true);renderProperties();
}
function drawSelectionOutline(ctx2, outline) {
  if(!outline)return;
  const path=()=>{
    ctx2.beginPath();
    if(outline.mode==='rect')ctx2.rect(outline.x,outline.y,outline.w,outline.h);
    else if(outline.mode==='ellipse')ctx2.ellipse(outline.x+outline.w/2,outline.y+outline.h/2,Math.max(.5,outline.w/2),Math.max(.5,outline.h/2),0,0,Math.PI*2);
    else if(outline.mode==='lasso'||outline.mode==='magic'){
      if(outline.points&&outline.points.length){ctx2.moveTo(outline.points[0].x,outline.points[0].y);outline.points.slice(1).forEach(p=>ctx2.lineTo(p.x,p.y));ctx2.closePath();}
      else ctx2.rect(outline.x,outline.y,outline.w,outline.h);
    }
  };
  const scale=doc.width/Math.max(1,canvas.getBoundingClientRect().width);
  ctx2.save();path();ctx2.lineJoin='round';
  ctx2.setLineDash([]);ctx2.lineWidth=Math.max(3,scale*3.2);ctx2.strokeStyle='rgba(14,103,158,.72)';ctx2.stroke();
  ctx2.lineWidth=Math.max(1.4,scale*1.45);ctx2.setLineDash([6*scale,4*scale]);
  ctx2.lineDashOffset=0;ctx2.strokeStyle='#123b57';ctx2.stroke();
  ctx2.lineDashOffset=5*scale;ctx2.strokeStyle='#ffffff';ctx2.stroke();
  ctx2.restore();
}
const selectionOverlayCanvas=$('#selectionOverlay');
const selectionOverlayContext=selectionOverlayCanvas?selectionOverlayCanvas.getContext('2d'):null;
const baseRenderCanvasForSelection=renderCanvas;
renderCanvas=function(showSelection) {
  baseRenderCanvasForSelection(showSelection);
  if(!selectionOverlayCanvas||!selectionOverlayContext||!doc)return;
  if(selectionOverlayCanvas.width!==doc.width)selectionOverlayCanvas.width=doc.width;
  if(selectionOverlayCanvas.height!==doc.height)selectionOverlayCanvas.height=doc.height;
  const overlay=selectionOverlayContext;
  overlay.clearRect(0,0,doc.width,doc.height);
  if(showSelection===false)return;

  if(activeSelectionMask) {
    overlay.save();
    overlay.globalAlpha=.34;
    overlay.drawImage(activeSelectionTint||activeSelectionMask,0,0);
    overlay.restore();
    drawSelectionOutline(overlay,activeSelectionOutline);
  }
  if(selectionPreview&&(!selectionMarquee||selectionMarquee.hidden)) {
    const p=selectionPreview;
    overlay.save();
    overlay.fillStyle='rgba(38,153,232,.30)';
    overlay.strokeStyle='rgba(45,159,239,.95)';
    overlay.lineWidth=Math.max(1,doc.width/Math.max(1,canvas.getBoundingClientRect().width)*1.5);
    if(p.mode==='rect')overlay.fillRect(p.bounds.x,p.bounds.y,p.bounds.w,p.bounds.h);
    else if(p.mode==='ellipse'){
      overlay.beginPath();
      overlay.ellipse(p.bounds.x+p.bounds.w/2,p.bounds.y+p.bounds.h/2,p.bounds.w/2,p.bounds.h/2,0,0,Math.PI*2);
      overlay.fill();
    }else if(p.mode==='lasso'&&p.points.length>2){
      overlay.beginPath();overlay.moveTo(p.points[0].x,p.points[0].y);
      p.points.slice(1).forEach(q=>overlay.lineTo(q.x,q.y));overlay.closePath();overlay.fill();
    }
    drawSelectionOutline(overlay,p.mode==='lasso'?{mode:'lasso',points:p.points}:Object.assign({mode:p.mode},p.bounds));
    overlay.restore();
  }
};
function beginRegionSelection(mode,point,event) {
  if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
  pointerAction={kind:'region-selection',mode,start:point,points:[point]};
  selectionPreview={mode,points:[point],bounds:{x:point.x,y:point.y,w:1,h:1}};
  activeSelectionMask=null;activeSelectionTint=null;activeSelectionBounds=null;activeSelectionOutline=null;
  $('#stageHint').hidden=true;updateSelectionMarquee(selectionPreview.bounds,mode);renderCanvas(true);
}
function updateRegionSelection(point) {
  const action=pointerAction;if(!action||action.kind!=='region-selection')return;
  if(action.mode==='lasso')action.points.push(point);
  const points=action.mode==='lasso'?action.points:[action.start,point];
  selectionPreview={mode:action.mode,points:points,bounds:pointBounds(points)};
  updateSelectionMarquee(selectionPreview.bounds,action.mode);
  renderCanvas(true);
}
function finishRegionSelection() {
  const action=pointerAction;if(!action||action.kind!=='region-selection')return;
  pointerAction=null;hideSelectionMarquee();
  const bounds=pointBounds(action.mode==='lasso'?action.points:[action.start,selectionPreview.points[selectionPreview.points.length-1]]);
  if(bounds.w<2||bounds.h<2){selectionPreview=null;renderCanvas(true);say('Selection is too small.');return;}
  const outline=action.mode==='lasso'?{mode:'lasso',points:action.points}:Object.assign({mode:action.mode},bounds);
  const mask=maskCanvasFromOutline(outline);
  setActiveSelection(mask,bounds,outline);
}
function createMagicWandSelection(point) {
  try {
    baseRenderCanvasForSelection(false);
    const width=doc.width,height=doc.height,total=width*height;
    if(total>12000000)throw new Error('Magic Wand selection is limited to 12 megapixels for browser memory.');
    const image=ctx.getImageData(0,0,width,height),data=image.data;
    const x=Math.max(0,Math.min(width-1,Math.floor(point.x))),y=Math.max(0,Math.min(height-1,Math.floor(point.y)));
    const seedIndex=y*width+x,offset=seedIndex*4,sr=data[offset],sg=data[offset+1],sb=data[offset+2],sa=data[offset+3];
    const threshold=toolTolerance*toolTolerance*3;
    const visited=new Uint8Array(total),queue=new Uint32Array(total),maskData=new ImageData(width,height);
    let head=0,tail=0,minX=width,minY=height,maxX=-1,maxY=-1;
    const add=index=>{
      if(index<0||index>=total||visited[index])return;
      visited[index]=1;const i=index*4,dr=data[i]-sr,dg=data[i+1]-sg,db=data[i+2]-sb;
      const alphaMatch=sa<8?data[i+3]<8:Math.abs(data[i+3]-sa)<100;
      if(alphaMatch&&dr*dr+dg*dg+db*db<=threshold)queue[tail++]=index;
    };
    add(seedIndex);
    while(head<tail){
      const index=queue[head++],i=index*4,px=index%width,py=(index/width)|0;
      maskData.data[i]=58;maskData.data[i+1]=150;maskData.data[i+2]=224;maskData.data[i+3]=255;
      minX=Math.min(minX,px);minY=Math.min(minY,py);maxX=Math.max(maxX,px);maxY=Math.max(maxY,py);
      if(px>0)add(index-1);if(px<width-1)add(index+1);if(py>0)add(index-width);if(py<height-1)add(index+width);
    }
    if(!tail){say('No connected pixels matched that colour.');return;}
    const mask=document.createElement('canvas');mask.width=width;mask.height=height;
    mask.getContext('2d').putImageData(maskData,0,0);
    setActiveSelection(mask,{x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1},{mode:'magic',x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1});
    say('Magic Wand selected '+tail.toLocaleString()+' connected pixels.');
  } catch(error) { say(error.message||'Magic Wand selection failed.'); }
}
function selectionMaskForImageLayer(layer,width,height) {
  const mask=document.createElement('canvas');mask.width=width;mask.height=height;
  const mctx=mask.getContext('2d');
  mctx.drawImage(activeSelectionMask,layer.x,layer.y,layer.w,layer.h,0,0,width,height);
  return mask;
}
async function deleteImagePixelsInSelection() {
  if(!activeSelectionMask){say('Create a selection first.');return;}
  const layer=selectedImageLayer();
  if(!layer){say('Select an unlocked image layer before deleting selected pixels.');return;}
  try{
    const image=await waitForImage(layer.src),temp=document.createElement('canvas');
    temp.width=image.naturalWidth;temp.height=image.naturalHeight;
    const tctx=temp.getContext('2d');tctx.drawImage(image,0,0);
    const mask=selectionMaskForImageLayer(layer,temp.width,temp.height);
    tctx.globalCompositeOperation='destination-out';tctx.drawImage(mask,0,0);tctx.globalCompositeOperation='source-over';
    const old=layer.src;checkpoint('Delete selected pixels');layer.src=temp.toDataURL('image/png');imageCache.delete(old);
    clearActiveSelection();drawAll();scheduleSave();say('Selected pixels removed from the active image layer.');
  }catch(error){say(error.message||'Could not clear selected pixels.');}
}
function makeSelectionImage() {
  if(!activeSelectionMask){say('Create a selection first.');return null;}
  baseRenderCanvasForSelection(false);
  const bounds=activeSelectionBounds,x=Math.max(0,Math.floor(bounds.x)),y=Math.max(0,Math.floor(bounds.y));
  const w=Math.min(doc.width-x,Math.max(1,Math.ceil(bounds.w))),h=Math.min(doc.height-y,Math.max(1,Math.ceil(bounds.h)));
  const out=document.createElement('canvas');out.width=w;out.height=h;
  const octx=out.getContext('2d');octx.drawImage(canvas,x,y,w,h,0,0,w,h);
  octx.globalCompositeOperation='destination-in';octx.drawImage(activeSelectionMask,x,y,w,h,0,0,w,h);
  octx.globalCompositeOperation='source-over';
  return {canvas:out,x,y,w,h};
}
async function extractSelectedImageRegion(layer) {
  if(!activeSelectionMask)throw new Error('Create a selection first.');
  const image=await waitForImage(layer.src),width=image.naturalWidth,height=image.naturalHeight;
  const mask=selectionMaskForImageLayer(layer,width,height);
  const bounds=activeSelectionBounds||{x:layer.x,y:layer.y,w:layer.w,h:layer.h};
  const sx0=Math.max(0,Math.min(width,Math.floor((bounds.x-layer.x)*width/Math.max(1,layer.w))));
  const sy0=Math.max(0,Math.min(height,Math.floor((bounds.y-layer.y)*height/Math.max(1,layer.h))));
  const sx1=Math.max(sx0+1,Math.min(width,Math.ceil((bounds.x+bounds.w-layer.x)*width/Math.max(1,layer.w))));
  const sy1=Math.max(sy0+1,Math.min(height,Math.ceil((bounds.y+bounds.h-layer.y)*height/Math.max(1,layer.h))));
  const selectedWidth=Math.max(1,sx1-sx0),selectedHeight=Math.max(1,sy1-sy0);
  const masked=document.createElement('canvas');masked.width=width;masked.height=height;
  const maskedContext=masked.getContext('2d');
  maskedContext.drawImage(image,0,0);maskedContext.globalCompositeOperation='destination-in';
  maskedContext.drawImage(mask,0,0);maskedContext.globalCompositeOperation='source-over';
  const cropped=document.createElement('canvas');cropped.width=selectedWidth;cropped.height=selectedHeight;
  cropped.getContext('2d').drawImage(masked,sx0,sy0,selectedWidth,selectedHeight,0,0,selectedWidth,selectedHeight);
  const remaining=document.createElement('canvas');remaining.width=width;remaining.height=height;
  const remainingContext=remaining.getContext('2d');
  remainingContext.drawImage(image,0,0);remainingContext.globalCompositeOperation='destination-out';
  remainingContext.drawImage(mask,0,0);remainingContext.globalCompositeOperation='source-over';
  const scaleX=layer.w/Math.max(1,width),scaleY=layer.h/Math.max(1,height);
  return {src:cropped.toDataURL('image/png'),remainingSrc:remaining.toDataURL('image/png'),
    x:layer.x+sx0*scaleX,y:layer.y+sy0*scaleY,w:selectedWidth*scaleX,h:selectedHeight*scaleY,oldSrc:layer.src};
}
async function cropSelectedImageToSelection() {
  const layer=selectedLayer();
  if(!layer||layer.type!=='image'||layer.locked){say('Select an unlocked image layer first.');return;}
  if(!activeSelectionMask){say('Make a rectangular, elliptical or lasso selection over the image first.');return;}
  try{
    const extracted=await extractSelectedImageRegion(layer);checkpoint('Crop image layer to selection');
    layer.src=extracted.src;layer.x=extracted.x;layer.y=extracted.y;layer.w=extracted.w;layer.h=extracted.h;
    imageCache.delete(extracted.oldSrc);clearActiveSelection();drawAll();scheduleSave();
    say('Selected image layer cropped. Other image layers remain in place.');
  }catch(error){say(error.message||'Could not crop this image layer.');}
}
function fitSelectedImageToCanvas() {
  const layer=selectedLayer();
  if(!layer||layer.type!=='image'||layer.locked){say('Select an unlocked image layer first.');return;}
  waitForImage(layer.src).then(image=>{
    const scale=Math.min(doc.width*.9/image.naturalWidth,doc.height*.9/image.naturalHeight);
    checkpoint('Fit image layer to canvas');
    layer.w=Math.max(1,Math.round(image.naturalWidth*scale));layer.h=Math.max(1,Math.round(image.naturalHeight*scale));
    layer.x=Math.round((doc.width-layer.w)/2);layer.y=Math.round((doc.height-layer.h)/2);
    drawAll();scheduleSave();say('Image fitted to canvas.');
  }).catch(error=>say(error.message||'Could not fit this image.'));
}
function centerSelectedImage() {
  const layer=selectedLayer();
  if(!layer||layer.type!=='image'||layer.locked){say('Select an unlocked image layer first.');return;}
  checkpoint('Center image layer');layer.x=Math.round((doc.width-layer.w)/2);layer.y=Math.round((doc.height-layer.h)/2);
  drawAll();scheduleSave();say('Image layer centered.');
}
async function copySelectionToLayer(cut) {
  if(!activeSelectionMask){say('Create a selection first.');return;}
  const layer=selectedLayer();
  if(layer&&layer.type==='image'&&!layer.locked){
    try{
      const extracted=await extractSelectedImageRegion(layer);
      checkpoint(cut?'Cut image selection to new layer':'Copy image selection to new layer');
      if(cut){layer.src=extracted.remainingSrc;imageCache.delete(extracted.oldSrc);}
      const next=makeLayer('image',{name:cut?'Cut image selection':'Copied image selection',src:extracted.src,
        x:extracted.x,y:extracted.y,w:extracted.w,h:extracted.h});
      doc.layers.push(next);doc.selected=next.id;clearActiveSelection();drawAll();scheduleSave();
      say(cut?'Selected pixels cut to a separate overlapping layer.':'Selected image pixels copied to a separate layer.');
      return;
    }catch(error){say(error.message||'Could not copy this image selection.');return;}
  }
  const selection=makeSelectionImage();if(!selection)return;
  const src=selection.canvas.toDataURL('image/png');checkpoint(cut?'Cut selection to new layer':'Copy selection to new layer');
  const next=makeLayer('image',{name:cut?'Cut selection':'Copied selection',src,x:selection.x,y:selection.y,w:selection.w,h:selection.h});
  doc.layers.push(next);doc.selected=next.id;clearActiveSelection();drawAll();scheduleSave();
  say(cut?'Selection moved to a new layer.':'Selection copied to a new layer.');
}
function cropToActiveSelection() {
  const selection=makeSelectionImage();if(!selection)return;
  const src=selection.canvas.toDataURL('image/png');checkpoint('Crop to selection');
  doc.width=selection.w;doc.height=selection.h;
  doc.layers=[makeLayer('image',{name:'Selection crop',src,x:0,y:0,w:selection.w,h:selection.h})];
  doc.selected=doc.layers[0].id;clearActiveSelection();drawAll();scheduleSave();say('Canvas cropped to selected pixels.');
}
function invertActiveSelection() {
  if(!activeSelectionMask){say('Create a selection first.');return;}
  const w=doc.width,h=doc.height,source=activeSelectionMask.getContext('2d').getImageData(0,0,w,h);
  const mask=document.createElement('canvas');mask.width=w;mask.height=h;
  const out=mask.getContext('2d').createImageData(w,h);
  let minX=w,minY=h,maxX=-1,maxY=-1;
  for(let i=0;i<source.data.length;i+=4){
    const alpha=source.data[i+3]?0:255;
    out.data[i]=58;out.data[i+1]=150;out.data[i+2]=224;out.data[i+3]=alpha;
    if(alpha){const p=i/4,x=p%w,y=(p/w)|0;minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
  }
  mask.getContext('2d').putImageData(out,0,0);
  activeSelectionMask=mask;activeSelectionTint=buildSelectionTint(mask);activeSelectionBounds={x:minX,y:minY,w:Math.max(1,maxX-minX+1),h:Math.max(1,maxY-minY+1)};
  activeSelectionOutline={mode:'magic',x:0,y:0,w:doc.width,h:doc.height};renderCanvas(true);say('Selection inverted.');
}
function selectAllCanvas() {
  const outline={mode:'rect',x:0,y:0,w:doc.width,h:doc.height};
  setActiveSelection(maskCanvasFromOutline(outline),outline,outline);
}
function commandSelection(command) {
  if(command==='select-all')selectAllCanvas();
  else if(command==='deselect')clearActiveSelection();
  else if(command==='invert-selection')invertActiveSelection();
  else if(command==='copy-selection')copySelectionToLayer(false);
  else if(command==='cut-selection')copySelectionToLayer(true);
  else if(command==='crop-selection')cropToActiveSelection();
}
const previousRunStudioCommandSelection=runStudioCommand;
runStudioCommand=function(command) {
  if(['select-all','deselect','invert-selection','copy-selection','cut-selection','crop-selection'].includes(command)){commandSelection(command);return;}
  previousRunStudioCommandSelection(command);
};
menuDefinitions.image.push(
  ['SELECTION','select-all','Select all'],
  ['','invert-selection','Invert selection'],
  ['','copy-selection','Copy selection to new layer'],
  ['','cut-selection','Cut selection to new layer'],
  ['','crop-selection','Crop to selection'],
  ['','deselect','Deselect']
);
const previousSetToolSelection=setTool;
setTool=function(name) {
  previousSetToolSelection(name);
  const names={'select-rect':'Rectangle selection','select-ellipse':'Ellipse selection',lasso:'Freehand lasso',wand:'Magic Wand selection'};
  if(names[name])$('#toolStatus').textContent=names[name]+' active';
  if(selectionTools.has(name)||name==='wand')canvas.style.cursor='crosshair';
};
const priorPointerDownSelection=pointerDownUpgrade;
const priorPointerMoveSelection=pointerMoveUpgrade;
const priorPointerFinishSelection=pointerFinishUpgrade;
canvas.removeEventListener('pointerdown',priorPointerDownSelection,true);
canvas.removeEventListener('pointermove',priorPointerMoveSelection,true);
canvas.removeEventListener('pointerup',priorPointerFinishSelection,true);
canvas.removeEventListener('pointercancel',priorPointerFinishSelection,true);
pointerDownUpgrade=function(event) {
  if(!doc||(event.pointerType==='mouse'&&event.button!==0))return;
  const point=pointFromEvent(event);
  if(selectionTools.has(activeTool)){
    event.preventDefault();event.stopImmediatePropagation();
    beginRegionSelection(activeTool==='select-rect'?'rect':activeTool==='select-ellipse'?'ellipse':'lasso',point,event);return;
  }
  if(activeTool==='wand'){
    event.preventDefault();event.stopImmediatePropagation();createMagicWandSelection(point);return;
  }
  priorPointerDownSelection(event);
};
pointerMoveUpgrade=function(event) {
  if(pointerAction&&pointerAction.kind==='region-selection'){
    event.preventDefault();event.stopImmediatePropagation();updateRegionSelection(pointFromEvent(event));return;
  }
  if(!pointerAction&&activeTool==='select'&&doc&&event.target===canvas){
    const selected=selectedLayer();
    const handle=selected&&!selected.locked?selectionHandleAt(selected,pointFromEvent(event)):null;
    canvas.style.cursor=resizeCursorForHandle(handle);
    if(handle)return;
  }
  priorPointerMoveSelection(event);
};
pointerFinishUpgrade=function(event) {
  if(pointerAction&&pointerAction.kind==='region-selection'){
    event.preventDefault();event.stopImmediatePropagation();finishRegionSelection();return;
  }
  priorPointerFinishSelection(event);
};
canvas.addEventListener('pointerdown',pointerDownUpgrade,true);
canvas.addEventListener('pointermove',pointerMoveUpgrade,true);
canvas.addEventListener('pointerup',pointerFinishUpgrade,true);
canvas.addEventListener('pointercancel',pointerFinishUpgrade,true);
$('#clearSelection').addEventListener('click',clearActiveSelection);
document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='a'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){
    event.preventDefault();selectAllCanvas();
  }
});

function initialize(){
  try{
    const saved=JSON.parse(localStorage.getItem('artora-data-v3')||'null');
    if(saved&&saved.workspaces){
      workspaces=saved.workspaces;
      if(saved.pages&&typeof saved.pages==='object')pagesByMode=saved.pages;
      if(saved.activePageIndexes&&typeof saved.activePageIndexes==='object')activePageIndexes=saved.activePageIndexes;
      const mode=saved.active||'image';
      const pageList=Array.isArray(pagesByMode[mode])?pagesByMode[mode]:[];
      const pageIndex=Math.max(0,Math.min(pageList.length-1,Number(activePageIndexes[mode])||0));
      doc=pageList.length?clone(pageList[pageIndex]):(workspaces[mode]?clone(workspaces[mode]):newDocument('image'));
      activePageIndexes[mode]=pageIndex;
    }else{
      const old=JSON.parse(localStorage.getItem('artora-workspaces-v2')||'null');
      if(old&&old.workspaces){workspaces=old.workspaces;doc=workspaces[old.activeMode]?clone(workspaces[old.activeMode]):newDocument('image');}
      else doc=newDocument('image');
    }
  }catch(e){doc=newDocument('image');}
  if(!Array.isArray(pagesByMode[doc.mode])||!pagesByMode[doc.mode].length)pagesByMode[doc.mode]=[clone(doc)];
  if(!Number.isInteger(activePageIndexes[doc.mode]))activePageIndexes[doc.mode]=0;
  if(!pagesByMode[doc.mode][activePageIndexes[doc.mode]])pagesByMode[doc.mode][activePageIndexes[doc.mode]]=clone(doc);
  else doc=clone(pagesByMode[doc.mode][activePageIndexes[doc.mode]]);
  drawAll();setInspector(doc.mode==='image'?'layers':'assets');
  setTool('select');$('#stageHint').hidden=doc.layers.length>1;
  renderPageTabs();syncStartScreen();
  let launchRequested=new URLSearchParams(window.location.search).get('launch')==='1';
  // The launch flag is mirrored to localStorage by the splash as a fallback for
  // browsers or hosting redirects that do not preserve session state or query strings.
  try {
    if (window.sessionStorage.getItem('artoraLaunchAfterSplash')==='1') launchRequested=true;
    if (window.localStorage.getItem('artoraLaunchAfterSplash')==='1') launchRequested=true;
    window.sessionStorage.removeItem('artoraLaunchAfterSplash');
    window.localStorage.removeItem('artoraLaunchAfterSplash');
  } catch (storageError) { /* Query-based launch still works when browser storage is unavailable. */ }
  if(launchRequested){
    hideStartScreen();
    $('#stageHint').hidden=true;
    setInspector('layers');
  }
  syncRightBrushDock();
  window.addEventListener('resize',fitCanvas);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(fitCanvas).observe(stage);
}

/* STARTUP + MULTI-PAGE DOCUMENT WORKFLOW */
let pagesByMode = {image:[],ui:[],youtube:[]};
let activePageIndexes = {image:0,ui:0,youtube:0};
let openAsNewPage = false;

function ensureModePages(mode) {
  if(!Array.isArray(pagesByMode[mode]))pagesByMode[mode]=[];
  if(!Number.isInteger(activePageIndexes[mode]))activePageIndexes[mode]=0;
  if(!pagesByMode[mode].length) {
    if(workspaces[mode]) pagesByMode[mode].push(clone(workspaces[mode]));
    else {
      const previousDoc=doc;
      const created=newDocument(mode);
      pagesByMode[mode].push(clone(created));
      doc=previousDoc;
    }
    activePageIndexes[mode]=0;
  }
  activePageIndexes[mode]=Math.max(0,Math.min(activePageIndexes[mode],pagesByMode[mode].length-1));
}
const baseRememberForPages=remember;
remember=function() {
  if(doc) {
    ensureModePages(doc.mode);
    pagesByMode[doc.mode][activePageIndexes[doc.mode]]=clone(doc);
  }
  baseRememberForPages();
};
const baseSetTitlePages=setTitle;
setTitle=function(title) {
  baseSetTitlePages(title);
  if($('#pageTabList')&&doc&&Array.isArray(pagesByMode[doc.mode])&&pagesByMode[doc.mode].length)renderPageTabs();
};
function renderPageTabs() {
  const list=$('#pageTabList');if(!list||!doc)return;
  ensureModePages(doc.mode);
  const pages=pagesByMode[doc.mode],active=activePageIndexes[doc.mode];
  list.innerHTML=pages.map((page,index)=>{
    const title=(index===active?doc:page).title||('Page '+(index+1));
    return '<button class="page-tab '+(index===active?'active':'')+'" type="button" data-page-index="'+index+'" title="'+esc(title)+'">' +
      '<span class="page-tab-title">'+esc(title)+'</span>' +
      (pages.length>1?'<span class="page-tab-close" data-close-page="'+index+'" title="Close page">×</span>':'') +
      '</button>';
  }).join('');
}
function isEmptyStarterPage() {
  return !!(doc&&doc.mode==='image'&&doc.layers.length===1&&doc.layers[0].locked&&doc.layers[0].name==='Background');
}
function syncStartScreen() {
  // The dedicated "What would you like to create?" start screen was removed.
  // Always open directly into the normal canvas workspace.
  const stageEl=$('#canvasStage');
  if(stageEl)stageEl.classList.remove('is-welcome');
  const start=$('#startScreen');
  if(start)start.hidden=true;
  const hint=$('#stageHint');
  if(hint)hint.hidden=true;
}
function hideStartScreen() {
  const start=$('#startScreen');
  if(start)start.hidden=true;
  const stageEl=$('#canvasStage');
  if(stageEl)stageEl.classList.remove('is-welcome');
}
const baseScheduleForPages=scheduleSave;
scheduleSave=function() {
  if(doc) {
    remember();
    try{localStorage.setItem('artora-data-v3',JSON.stringify({active:doc.mode,workspaces,pages:pagesByMode,activePageIndexes}));}
    catch(error){$('#savedState').textContent='Storage full';}
  }
  baseScheduleForPages();
};
function createNewPage() {
  if(!doc)return;
  remember();
  const mode=doc.mode;
  ensureModePages(mode);
  const fresh=newDocument(mode);
  if(mode==='image')fresh.title='Untitled image '+(pagesByMode[mode].length+1);
  else fresh.title=(mode==='ui'?'Untitled interface ':'YouTube thumbnail ')+(pagesByMode[mode].length+1);
  pagesByMode[mode].push(clone(fresh));
  activePageIndexes[mode]=pagesByMode[mode].length-1;
  doc=clone(fresh);undoStack=[];redoStack=[];historyLabels=[];redoLabels=[];
  cropRect=null;zoom=1;activeSelectionMask=null;activeSelectionTint=null;activeSelectionBounds=null;activeSelectionOutline=null;selectionPreview=null;
  drawAll();renderPageTabs();setInspector(mode==='image'?'layers':'assets');setTool('select');syncStartScreen();hideStartScreen();scheduleSave();
  say('New page created.');
}
function switchPage(index) {
  if(!doc)return;
  remember();
  ensureModePages(doc.mode);
  const pages=pagesByMode[doc.mode];
  if(index<0||index>=pages.length||index===activePageIndexes[doc.mode])return;
  activePageIndexes[doc.mode]=index;doc=clone(pages[index]);
  undoStack=[];redoStack=[];historyLabels=[];redoLabels=[];
  cropRect=null;zoom=1;activeSelectionMask=null;activeSelectionTint=null;activeSelectionBounds=null;activeSelectionOutline=null;selectionPreview=null;
  drawAll();renderPageTabs();setInspector(doc.mode==='image'?'layers':'assets');setTool('select');syncStartScreen();scheduleSave();
}
function closePage(index) {
  remember();
  ensureModePages(doc.mode);
  const pages=pagesByMode[doc.mode];
  if(pages.length<=1){say('Keep at least one page open.');return;}
  const active=activePageIndexes[doc.mode];
  pages.splice(index,1);
  if(index<active)activePageIndexes[doc.mode]=active-1;
  else if(index===active)activePageIndexes[doc.mode]=Math.min(index,pages.length-1);
  doc=clone(pages[activePageIndexes[doc.mode]]);
  undoStack=[];redoStack=[];historyLabels=[];redoLabels=[];
  drawAll();renderPageTabs();syncStartScreen();scheduleSave();
}
$('#pageTabList').addEventListener('click',event=>{
  const close=event.target.closest('[data-close-page]');
  if(close){event.stopPropagation();closePage(Number(close.dataset.closePage));return;}
  const tab=event.target.closest('[data-page-index]');
  if(tab)switchPage(Number(tab.dataset.pageIndex));
});
$('#addPageButton').addEventListener('click',createNewPage);
$('#newDocument').addEventListener('click',event=>{
  event.preventDefault();event.stopImmediatePropagation();createNewPage();
},true);
startMode = function(mode) {
  if(!doc||doc.mode===mode)return;
  remember();
  ensureModePages(mode);
  doc=clone(pagesByMode[mode][activePageIndexes[mode]]);
  undoStack=[];redoStack=[];historyLabels=[];redoLabels=[];cropRect=null;zoom=1;
  drawAll();renderPageTabs();setInspector(mode==='image'?'layers':'assets');setTool('select');syncStartScreen();scheduleSave();
  say(mode==='youtube'?'YouTube thumbnail studio ready.':mode==='ui'?'UI design studio ready.':'Image editor ready.');
};

function openImageAsNewPage(file) {
  if(!file)return;
  if(!file.type.startsWith('image/')){say('Choose an image file.');return;}
  if(file.size>20*1024*1024){say('Please choose an image smaller than 20 MB.');return;}
  const reader=new FileReader();
  reader.onerror=()=>say('Could not read that image.');
  reader.onload=()=>{
    const image=new Image();
    image.onerror=()=>say('This image format could not be opened by the browser.');
    image.onload=()=>{
      const maxDimension=4096,scale=Math.min(maxDimension/image.naturalWidth,maxDimension/image.naturalHeight,1);
      const width=Math.max(1,Math.round(image.naturalWidth*scale)),height=Math.max(1,Math.round(image.naturalHeight*scale));
      if(doc)remember();
      const source=newDocument('image');
      source.width=width;source.height=height;
      source.title=file.name.replace(/\.[^.]+$/,'')||'Untitled image';
      const background=source.layers.find(layer=>layer.name==='Background');
      if(background)background.visible=false;
      source.layers.push(makeLayer('image',{name:file.name||'Opened image',src:reader.result,x:0,y:0,w:width,h:height}));
      source.selected=source.layers[source.layers.length-1].id;
      doc=source;ensureModePages('image');
      pagesByMode.image.push(clone(doc));activePageIndexes.image=pagesByMode.image.length-1;
      $$('.mode-button').forEach(button=>button.classList.toggle('active',button.dataset.mode==='image'));
      undoStack=[];redoStack=[];historyLabels=[];redoLabels=[];cropRect=null;zoom=1;
      activeSelectionMask=null;activeSelectionTint=null;activeSelectionBounds=null;activeSelectionOutline=null;selectionPreview=null;
      drawAll();renderPageTabs();setInspector('properties');setTool('select');hideStartScreen();scheduleSave();
      say('Image opened as a new '+width+' × '+height+' pixel page.');
    };
    image.src=reader.result;
  };
  reader.readAsDataURL(file);
}
function requestOpenImageAsPage() {
  openAsNewPage=true;
  $('#imageFile').click();
}
$('#openImage').addEventListener('click',event=>{
  event.preventDefault();event.stopImmediatePropagation();requestOpenImageAsPage();
},true);
$('#imageFile').addEventListener('cancel',()=>{openAsNewPage=false;},true);
$('#imageFile').addEventListener('change',event=>{
  if(!openAsNewPage)return;
  event.stopImmediatePropagation();
  const file=event.target.files&&event.target.files[0];
  openAsNewPage=false;event.target.value='';
  if(file)openImageAsNewPage(file);
},true);
$('#insertImageLayer').addEventListener('click',()=>{
 openAsNewPage=false;
 setTool('image');
});
$('#canvasStage').addEventListener('dragover',event=>event.preventDefault());
$('#canvasStage').addEventListener('drop',event=>{
  if(event.target.closest&&event.target.closest('#startDropzone'))return;
  event.preventDefault();
  const file=event.dataTransfer&&event.dataTransfer.files&&event.dataTransfer.files[0];
  if(file)openImageAsNewPage(file);
});
const baseSetToolForWelcome=setTool;
setTool=function(name) {
  baseSetToolForWelcome(name);
  if(name!=='select')hideStartScreen();
};


/* CLASSIC DOCK LAYOUT: show History and Layers together and wire the left colour wheel. */
const classicWheelCanvas=$('#colorWheelCanvas');
const classicWheelContext=classicWheelCanvas.getContext('2d');
const classicWheelMarker=$('#colorWheelMarker');
let classicWheelDragging=false;

function classicHueToRgb(p,q,t){
  if(t<0)t+=1;if(t>1)t-=1;
  if(t<1/6)return p+(q-p)*6*t;
  if(t<1/2)return q;
  if(t<2/3)return p+(q-p)*(2/3-t)*6;
  return p;
}
function classicHslToHex(h,s,l){
  let r,g,b;
  if(s===0){r=g=b=l;}
  else{
    const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
    r=classicHueToRgb(p,q,h+1/3);g=classicHueToRgb(p,q,h);b=classicHueToRgb(p,q,h-1/3);
  }
  return '#'+[r,g,b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
}
function classicHexToHsl(hex){
  const value=hex.replace('#','');
  const r=parseInt(value.slice(0,2),16)/255,g=parseInt(value.slice(2,4),16)/255,b=parseInt(value.slice(4,6),16)/255;
  const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
  let h=0,s=0,l=(max+min)/2;
  if(delta){
    s=delta/(1-Math.abs(2*l-1));
    if(max===r)h=((g-b)/delta)%6;
    else if(max===g)h=(b-r)/delta+2;
    else h=(r-g)/delta+4;
    h/=6;if(h<0)h+=1;
  }
  return {h,s,l};
}
function drawClassicColorWheel(){
  const size=classicWheelCanvas.width,center=(size-1)/2,radius=size/2-2;
  const image=classicWheelContext.createImageData(size,size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const dx=x-center,dy=y-center,distance=Math.sqrt(dx*dx+dy*dy),offset=(y*size+x)*4;
    if(distance>radius)continue;
    let hue=(Math.atan2(dy,dx)/(Math.PI*2)+1)%1;
    const saturation=Math.min(1,distance/radius);
    const rgb=classicHslToHex(hue,saturation,.5).match(/[0-9a-f]{2}/gi).map(v=>parseInt(v,16));
    image.data[offset]=rgb[0];image.data[offset+1]=rgb[1];image.data[offset+2]=rgb[2];image.data[offset+3]=255;
  }
  classicWheelContext.putImageData(image,0,0);
}
function updateClassicWheelMarker(hex){
  const hsl=classicHexToHsl(hex);
  const radius=45,x=50+Math.cos(hsl.h*Math.PI*2)*hsl.s*radius,y=50+Math.sin(hsl.h*Math.PI*2)*hsl.s*radius;
  classicWheelMarker.style.left=x+'%';classicWheelMarker.style.top=y+'%';
}
function setClassicPrimaryColor(hex,announce){
  activeColor=hex;$('#activeColor').value=hex;
  $('#wheelPrimaryChip').style.background=hex;
  updateClassicWheelMarker(hex);
  if(typeof rememberColor==='function')rememberColor(hex);
  if(announce)say('Primary colour: '+hex.toUpperCase());
}
function updateClassicSecondaryChip(){
  secondaryColor=$('#secondaryColor').value;
  $('#wheelSecondaryChip').style.background=secondaryColor;
}
function pickClassicWheelColor(event){
  const rect=classicWheelCanvas.getBoundingClientRect();
  const x=(event.clientX-rect.left)/rect.width*classicWheelCanvas.width-classicWheelCanvas.width/2;
  const y=(event.clientY-rect.top)/rect.height*classicWheelCanvas.height-classicWheelCanvas.height/2;
  const radius=classicWheelCanvas.width/2-2,distance=Math.sqrt(x*x+y*y);
  const sat=Math.min(1,distance/radius),hue=(Math.atan2(y,x)/(Math.PI*2)+1)%1;
  setClassicPrimaryColor(classicHslToHex(hue,sat,.5),false);
}
classicWheelCanvas.addEventListener('pointerdown',event=>{
  classicWheelDragging=true;
  classicWheelCanvas.setPointerCapture(event.pointerId);
  pickClassicWheelColor(event);
});
classicWheelCanvas.addEventListener('pointermove',event=>{if(classicWheelDragging)pickClassicWheelColor(event);});
classicWheelCanvas.addEventListener('pointerup',()=>{classicWheelDragging=false;rememberColor(activeColor);});
classicWheelCanvas.addEventListener('pointercancel',()=>{classicWheelDragging=false;});
$('#activeColor').addEventListener('input',event=>{
  $('#wheelPrimaryChip').style.background=event.target.value;
  updateClassicWheelMarker(event.target.value);
});
$('#secondaryColor').addEventListener('input',updateClassicSecondaryChip);
$('#wheelQuickSwatches').addEventListener('click',event=>{
  const swatch=event.target.closest('[data-wheel-color]');
  if(swatch)setClassicPrimaryColor(swatch.dataset.wheelColor,true);
});
drawClassicColorWheel();
updateClassicWheelMarker(activeColor);
$('#wheelPrimaryChip').style.background=activeColor;
updateClassicSecondaryChip();

const colourDock=$('.right-colour-dock');
const colourDockContents=$('#colourDockContents');
const colourDockToggle=$('#toggleColourDock');
function setColourDockCollapsed(collapsed){
  if(!colourDock||!colourDockToggle||!colourDockContents)return;
  colourDock.classList.toggle('is-collapsed',!!collapsed);
  colourDockToggle.setAttribute('aria-expanded',collapsed?'false':'true');
  colourDockToggle.textContent=collapsed?'Show':'Hide';
  colourDockToggle.title=collapsed?'Show colour selector':'Hide colour selector';
}
if(colourDock&&colourDockToggle&&colourDockContents){
  let colourDockWasHidden=false;
  try{colourDockWasHidden=localStorage.getItem('artora-colour-dock-hidden')==='1';}catch(error){}
  setColourDockCollapsed(colourDockWasHidden);
  colourDockToggle.addEventListener('click',()=>{
    const hidden=!colourDock.classList.contains('is-collapsed');
    setColourDockCollapsed(hidden);
    try{localStorage.setItem('artora-colour-dock-hidden',hidden?'1':'0');}catch(error){}
  });
}

setInspector=function(name){
  const allowed=['properties','layers','assets','history','colors'];
  const active=allowed.includes(name)?name:'properties';
  $$('.inspector-tab').forEach(button=>{
    const selected=button.dataset.inspector===active;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-selected',selected?'true':'false');
  });
  props.hidden=active!=='properties';
  layersPanel.hidden=active!=='layers';
  assetsPanel.hidden=active!=='assets';
  historyPanel.hidden=active!=='history';
  colorsPanel.hidden=active!=='colors';
  if(active==='properties')renderProperties();
  if(active==='layers')renderLayers();
  if(active==='assets')renderAssets();
  if(active==='history')renderHistoryPanel();
  if(active==='colors')renderColorsPanel();
};

/* Contextual typography control in the left tool-options dock. */
$('#textFontFamily').addEventListener('change',function(){
  const layer=selectedLayer();
  if(layer&&layer.type==='text'){
    checkpoint('Change text font');
    layer.fontFamily=this.value;
    renderCanvas();renderProperties();scheduleSave();
  }
});
const previousSetToolTypography=setTool;
setTool=function(name){
  previousSetToolTypography(name);
  const show=name==='text';
  $('#textFontFamily').hidden=!show;
  $('#textFontFamilyLabel').hidden=!show;
};
$('#textFontFamily').hidden=true;
$('#textFontFamilyLabel').hidden=true;


/* Workspace correctness patch: every inspector tab opens its own real panel. */
setInspector=function(name){
 const panels={properties:props,layers:layersPanel,assets:assetsPanel,history:historyPanel,colors:colorsPanel};
 const requested=Object.prototype.hasOwnProperty.call(panels,name)?name:'history';
 $$('.inspector-tab').forEach(button=>button.classList.toggle('active',button.dataset.inspector===requested));
 if(window.matchMedia('(min-width:1181px)').matches){
  // Desktop reference layout keeps Layers below the active upper panel.
  const upper=requested==='layers'?'history':requested;
  if(props)props.hidden=upper!=='properties';
  if(assetsPanel)assetsPanel.hidden=upper!=='assets';
  if(historyPanel)historyPanel.hidden=upper!=='history';
  if(colorsPanel)colorsPanel.hidden=upper!=='colors';
  if(layersPanel)layersPanel.hidden=false;
  renderLayers();
  if(upper==='history')renderHistoryPanel();
  if(upper==='properties')renderProperties();
  if(upper==='assets')renderAssets();
  if(upper==='colors'&&typeof renderColorsPanel==='function')renderColorsPanel();
 }else{
  Object.keys(panels).forEach(key=>{if(panels[key])panels[key].hidden=key!==requested;});
  if(requested==='layers')renderLayers();
  if(requested==='history')renderHistoryPanel();
  if(requested==='properties')renderProperties();
  if(requested==='assets')renderAssets();
  if(requested==='colors'&&typeof renderColorsPanel==='function')renderColorsPanel();
 }
 document.body.classList.remove('mobile-inspector-open');
};
fitCanvas=function(){
 if(!doc||!stage||!canvas)return;
 const rect=stage.getBoundingClientRect();
 const availableWidth=Math.max(120,rect.width-52);
 const availableHeight=Math.max(120,rect.height-52);
 const fit=Math.min(availableWidth/doc.width,availableHeight/doc.height);
 const scale=Math.max(.04,Math.min(8,fit*zoom));
 canvas.style.width=Math.max(1,Math.round(doc.width*scale))+'px';
 canvas.style.height=Math.max(1,Math.round(doc.height*scale))+'px';
 $('#zoomLabel').textContent=zoom===1?'Fit':Math.round(scale*100)+'%';
};



/* ARTORA PRO WORKSPACE — contextual controls, panel switching and canvas navigation. */
function syncToolOptions(name){
  const labelNames={
    select:'Move / Select', 'select-rect':'Rectangle Select','select-ellipse':'Ellipse Select',lasso:'Freehand Lasso',
    brush:'Brush',eraser:'Eraser',text:'Text',shape:'Rectangle Shape',crop:'Crop',image:'Insert Image',
    background:'Background Remover',pencil:'Pencil',line:'Line',ellipse:'Ellipse',gradient:'Gradient',
    wand:'Magic Wand',fill:'Flood Fill',picker:'Colour Picker',clone:'Clone Stamp',recolor:'Recolour',zoom:'Zoom'
  };
  $('#activeToolName').textContent=labelNames[name]||name;
  const groups={
    primary:['brush','eraser','text','shape','pencil','line','ellipse','gradient','fill','recolor'],
    secondary:['gradient'],
    preset:['brush'],
    brushSize:['brush','clone'],
    eraserSize:['eraser'],
    opacity:['brush','eraser'],
    hardness:['brush','eraser'],
    tolerance:['wand','fill','recolor'],
    shape:['shape','ellipse','line'],
    font:['text']
  };
  $$('[data-option-group]').forEach(group=>{
    const key=group.dataset.optionGroup;
    group.hidden=!(groups[key]||[]).includes(name);
  });
}
const setToolBeforeOptions=setTool;
setTool=function(name){
  setToolBeforeOptions(name);
  syncToolOptions(name);
};

$('#brushPreset').addEventListener('change',event=>{
  brushPreset=event.target.value;
  if(brushPreset==='soft')$('#brushHardness').value=String(Math.min(brushHardness,48));
  if(brushPreset==='hard')$('#brushHardness').value='100';
  brushHardness=Number($('#brushHardness').value);
  $('#brushHardnessValue').textContent=brushHardness+'%';
  const brushNames={hard:'Hard Round',soft:'Soft Round',marker:'Marker',pencil:'Pencil',ink:'Fine Ink',airbrush:'Airbrush',charcoal:'Charcoal',chalk:'Chalk',watercolor:'Watercolor',oil:'Oil Paint',pastel:'Pastel',crayon:'Crayon',dry:'Dry Brush',stipple:'Stipple',calligraphy:'Calligraphy',flat:'Flat Brush'};
  say((brushNames[brushPreset]||'Brush')+' selected.');
});
$('#brushOpacity').addEventListener('input',event=>{
  brushOpacity=Number(event.target.value)/100;
  $('#brushOpacityValue').textContent=event.target.value+'%';
});
$('#brushHardness').addEventListener('input',event=>{
  brushHardness=Number(event.target.value);
  $('#brushHardnessValue').textContent=brushHardness+'%';
  if(brushPreset==='hard'&&brushHardness<55){brushPreset='soft';$('#brushPreset').value='soft';}
  if(brushPreset==='soft'&&brushHardness>55){brushPreset='hard';$('#brushPreset').value='hard';}
  syncRightBrushDock();
});

function syncRightBrushDock() {
  const grid=$('#brushPresetGrid');
  if(grid)grid.querySelectorAll('[data-brush-preset-value]').forEach(button=>{
    const active=button.dataset.brushPresetValue===brushPreset;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',active?'true':'false');
  });
  const wheel=$('#paintWheelStage');
  if(wheel)wheel.querySelectorAll('[data-brush-wheel-value]').forEach(button=>{
    const active=button.dataset.brushWheelValue===brushPreset;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',active?'true':'false');
  });
  const select=$('#brushPreset');
  const label=select&&select.selectedOptions[0]?select.selectedOptions[0].textContent:'Hard Round';
  const wheelLabel=$('#paintWheelActiveBrush');
  if(wheelLabel)wheelLabel.textContent=label;
}
$('#brushPresetGrid').addEventListener('click',event=>{
  const button=event.target.closest('[data-brush-preset-value]');
  if(!button)return;
  setTool('brush');
  $('#brushPreset').value=button.dataset.brushPresetValue;
  $('#brushPreset').dispatchEvent(new Event('change',{bubbles:true}));
  syncRightBrushDock();
});
const syncToolOptionsForRightDock=syncToolOptions;
syncToolOptions=function(name){
  syncToolOptionsForRightDock(name);
  const label=$('#rightDockToolName');
  const hint=$('#rightDockToolHint');
  if(label)label.textContent=$('#activeToolName').textContent;
  const hints={
    brush:'Brush size, preset, opacity and hardness are available in the upper options bar.',
    eraser:'Adjust eraser size, opacity and edge hardness in the upper options bar.',
    pencil:'Create fine sketch strokes on the selected paint layer.',
    text:'Choose a font and add editable text directly to your canvas.',
    background:'Upload an image and use AI or local cutout controls to remove its background.'
  };
  if(hint)hint.textContent=hints[name]||'The upper options bar changes to match the selected tool.';
  syncRightBrushDock();
};

const appShell=$('.app-shell');
const paintModeToggle=$('#paintModeToggle');
const paintBrushWheelOpen=$('#paintBrushWheelOpen');
const paintBrushWheel=$('#paintBrushWheel');
const paintWheelColor=$('#paintWheelColor');
function setPaintMode(enabled,announce=true){
  const active=!!enabled;
  appShell.classList.toggle('paint-mode',active);
  if(paintModeToggle){
    paintModeToggle.setAttribute('aria-pressed',active?'true':'false');
    paintModeToggle.classList.toggle('active',active);
    paintModeToggle.textContent=active?'× Exit Paint':'✦ Paint Mode';
    paintModeToggle.title=active?'Return to the standard Artora workspace':'Switch the entire Artora workspace to Paint Mode';
  }
  if(paintBrushWheelOpen)paintBrushWheelOpen.hidden=!active;
  if(!active&&paintBrushWheel)paintBrushWheel.hidden=true;
  if(active){
    setTool('brush');
    syncRightBrushDock();
  }
  if(announce)say(active?'Paint Mode is ready. Choose a brush and start painting.':'Returned to the standard Artora workspace.');
  requestAnimationFrame(()=>{fitCanvas();drawAll();});
}
if(paintModeToggle)paintModeToggle.addEventListener('click',()=>setPaintMode(!appShell.classList.contains('paint-mode')));
if(paintBrushWheelOpen)paintBrushWheelOpen.addEventListener('click',()=>{
  if(paintBrushWheel){paintBrushWheel.hidden=false;syncRightBrushDock();}
});
const paintWheelClose=$('#paintBrushWheelClose');
if(paintWheelClose)paintWheelClose.addEventListener('click',()=>{if(paintBrushWheel)paintBrushWheel.hidden=true;});
if(paintBrushWheel)paintBrushWheel.addEventListener('click',event=>{
  if(event.target===paintBrushWheel)paintBrushWheel.hidden=true;
});
const paintWheelStage=$('#paintWheelStage');
if(paintWheelStage)paintWheelStage.addEventListener('click',event=>{
  const button=event.target.closest('[data-brush-wheel-value]');
  if(!button)return;
  setTool('brush');
  $('#brushPreset').value=button.dataset.brushWheelValue;
  $('#brushPreset').dispatchEvent(new Event('change',{bubbles:true}));
  syncRightBrushDock();
  if(paintBrushWheel)paintBrushWheel.hidden=true;
});
if(paintWheelColor)paintWheelColor.addEventListener('input',event=>{
  $('#activeColor').value=event.target.value;
  $('#activeColor').dispatchEvent(new Event('input',{bubbles:true}));
});
function paintHueToHex(hue){
  const c=1,x=1-Math.abs((hue/60)%2-1);let rgb;
  if(hue<60)rgb=[c,x,0];else if(hue<120)rgb=[x,c,0];else if(hue<180)rgb=[0,c,x];else if(hue<240)rgb=[0,x,c];else if(hue<300)rgb=[x,0,c];else rgb=[c,0,x];
  return '#'+rgb.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
}
const paintHueRing=$('.paint-wheel-hue-ring');
if(paintHueRing)paintHueRing.addEventListener('pointerdown',event=>{
  const rect=paintHueRing.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
  const hue=(Math.atan2(event.clientY-cy,event.clientX-cx)*180/Math.PI+360)%360;
  const color=paintHueToHex(hue);
  $('#activeColor').value=color;
  $('#activeColor').dispatchEvent(new Event('input',{bubbles:true}));
  if(paintWheelColor)paintWheelColor.value=color;
  event.preventDefault();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&paintBrushWheel&&!paintBrushWheel.hidden)paintBrushWheel.hidden=true;
});
function syncFullscreenButton(){
  const active=!!document.fullscreenElement;
  $('#toggleFullscreen').setAttribute('aria-label',active?'Exit full screen':'Enter full screen');
  $('#toggleFullscreen').title=active?'Exit full screen':'Enter full screen';
  $('#toggleFullscreen span').textContent=active?'Exit full screen':'Full screen';
}
$('#toggleFullscreen').addEventListener('click',async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(appShell.requestFullscreen)await appShell.requestFullscreen();
    else throw new Error('Full screen is not supported by this browser.');
  }catch(error){say(error.message||'Could not enter full screen.');}
});
document.addEventListener('fullscreenchange',syncFullscreenButton);
$('#toggleCanvasFocus').addEventListener('click',()=>{
  appShell.classList.toggle('canvas-focus');
  const focused=appShell.classList.contains('canvas-focus');
  $('#toggleCanvasFocus').textContent=focused?'Exit canvas focus':'Canvas focus';
  $('#toggleCanvasFocus').title=focused?'Restore the editor panels':'Hide panels for a larger canvas';
});
$('#exitCanvasFocus').addEventListener('click',()=>{
  appShell.classList.remove('canvas-focus');
  $('#toggleCanvasFocus').textContent='Canvas focus';
  $('#toggleCanvasFocus').title='Hide panels for a larger canvas';
});
document.addEventListener('keydown',event=>{
  const tag=document.activeElement&&document.activeElement.tagName;
  if(event.code==='Space'&&!event.repeat&&!['INPUT','TEXTAREA','SELECT'].includes(tag)){
    spacePanHeld=true;
    if(document.activeElement===document.body)event.preventDefault();
  }
});
document.addEventListener('keyup',event=>{if(event.code==='Space')spacePanHeld=false;});
window.addEventListener('blur',()=>{spacePanHeld=false;});

const priorPanDown=pointerDownUpgrade;
const priorPanMove=pointerMoveUpgrade;
const priorPanFinish=pointerFinishUpgrade;
canvas.removeEventListener('pointerdown',priorPanDown,true);
canvas.removeEventListener('pointermove',priorPanMove,true);
canvas.removeEventListener('pointerup',priorPanFinish,true);
canvas.removeEventListener('pointercancel',priorPanFinish,true);
pointerDownUpgrade=function(event){
  const panGesture=event.target===canvas&&(event.button===1||(event.button===0&&spacePanHeld));
  if(panGesture){
    event.preventDefault();event.stopImmediatePropagation();
    if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
    pointerAction={
      kind:'pan',startX:event.clientX,startY:event.clientY,
      scrollLeft:stage.scrollLeft,scrollTop:stage.scrollTop
    };
    canvas.style.cursor='grabbing';
    return;
  }
  priorPanDown(event);
};
pointerMoveUpgrade=function(event){
  if(pointerAction&&pointerAction.kind==='pan'){
    event.preventDefault();event.stopImmediatePropagation();
    stage.scrollLeft=pointerAction.scrollLeft-(event.clientX-pointerAction.startX);
    stage.scrollTop=pointerAction.scrollTop-(event.clientY-pointerAction.startY);
    return;
  }
  priorPanMove(event);
};
pointerFinishUpgrade=function(event){
  if(pointerAction&&pointerAction.kind==='pan'){
    event.preventDefault();event.stopImmediatePropagation();
    pointerAction=null;canvas.style.cursor=activeTool==='select'?'default':'crosshair';
    return;
  }
  priorPanFinish(event);
};
canvas.addEventListener('pointerdown',pointerDownUpgrade,true);
canvas.addEventListener('pointermove',pointerMoveUpgrade,true);
canvas.addEventListener('pointerup',pointerFinishUpgrade,true);
canvas.addEventListener('pointercancel',pointerFinishUpgrade,true);
stage.addEventListener('wheel',event=>{
  if(!event.ctrlKey)return;
  event.preventDefault();
  zoom=event.deltaY<0?Math.min(4,zoom*1.12):Math.max(.25,zoom/1.12);
  fitCanvas();
},{passive:false});


/* Property panel edits are real history steps: record the before-state once per edit. */
let propertyEditSnapshot=null;
let propertyEditLabel='Layer properties';
function beginPropertyEdit(target){
  if(!target||!target.matches||!target.matches('[data-prop]')||!doc)return;
  if(propertyEditSnapshot)commitPropertyEdit();
  propertyEditSnapshot=clone(doc);
  const labels={x:'Move layer',y:'Move layer',w:'Resize layer',h:'Resize layer',opacity:'Change layer opacity',fill:'Change layer fill',color:'Change layer colour',text:'Edit layer text',fontFamily:'Change font family',fontSize:'Change font size',weight:'Change font weight',fontStyle:'Change font style',blendMode:'Change blend mode',name:'Rename layer'};
  propertyEditLabel=labels[target.dataset.prop]||'Edit layer properties';
}
function commitPropertyEdit(){
  if(!propertyEditSnapshot)return;
  const before=propertyEditSnapshot;
  const label=propertyEditLabel;
  propertyEditSnapshot=null;
  if(!doc||JSON.stringify(before)===JSON.stringify(doc))return;
  undoStack.push(before);
  if(undoStack.length>60)undoStack.shift();
  historyLabels.push(label);
  if(historyLabels.length>undoStack.length)historyLabels=historyLabels.slice(-undoStack.length);
  redoStack=[];
  redoLabels=[];
  renderHistoryPanel();
}
props.addEventListener('pointerdown',event=>beginPropertyEdit(event.target.closest('[data-prop]')),true);
props.addEventListener('focusin',event=>beginPropertyEdit(event.target.closest('[data-prop]')),true);
props.addEventListener('change',()=>commitPropertyEdit());
props.addEventListener('focusout',event=>{
  if(event.target&&event.target.matches&&event.target.matches('[data-prop]'))commitPropertyEdit();
},true);


/* Raster-style paint layers: multiple strokes per layer and layer-local erasing. */
const paintLayerCache = new WeakMap();

function paintStrokeSegment(ctx2, stroke, startIndex) {
  const points=Array.isArray(stroke.points)?stroke.points:[];
  if(!points.length)return;
  const preset=stroke.preset||'hard';
  const sizeBase=Math.max(.5,Number(stroke.size)||1);
  const widthScale={pencil:.72,ink:.82,marker:1.12,airbrush:1.45,charcoal:1.18,chalk:1.05,watercolor:1.35,oil:1.32,pastel:1.12,crayon:1.08,dry:1.14,stipple:1.05,calligraphy:1.65,flat:1.5}[preset]||1;
  const size=sizeBase*widthScale;
  const opacityScale={marker:.58,airbrush:.23,watercolor:.42,pastel:.68,chalk:.76,charcoal:.78,dry:.83}[preset]||1;
  const hardness=Math.max(0,Math.min(100,Number(stroke.hardness==null?100:stroke.hardness)));
  const blurScale={soft:.35,airbrush:.95,watercolor:.72,pastel:.20}[preset]||0;
  const blur=Math.max(0,((100-hardness)/100*.18+blurScale)*size);
  const dashStyles={
    charcoal:[size*.58,size*.16],chalk:[size*.42,size*.25],pastel:[size*.72,size*.2],
    crayon:[size*.9,size*.14],dry:[size*.5,size*.35]
  };
  ctx2.save();
  ctx2.globalCompositeOperation=stroke.erase?'destination-out':'source-over';
  ctx2.globalAlpha=Math.max(0,Math.min(1,Number(stroke.opacity==null?1:stroke.opacity)))*opacityScale;
  ctx2.strokeStyle=stroke.color||'#111111';
  ctx2.fillStyle=stroke.color||'#111111';
  ctx2.lineCap=['marker','calligraphy','flat'].includes(preset)?'butt':'round';
  ctx2.lineJoin=preset==='calligraphy'?'miter':'round';
  ctx2.filter=blur>0?'blur('+blur+'px)':'none';
  if(preset==='oil'){
    ctx2.shadowColor=stroke.color||'#111111';
    ctx2.shadowBlur=Math.max(1,size*.16);
  }
  const dab=(point,index)=>{
    const pressure=stroke.pressureAware?(.2+.8*(Number(point.pressure)||1)):1;
    const radius=Math.max(.45,size*pressure/2);
    if(preset==='airbrush'||preset==='stipple'){
      const count=preset==='airbrush'?22:9;
      for(let n=0;n<count;n++){
        const seed=(index+1)*71.17+(n+3)*19.31;
        const angle=(Math.sin(seed)*.5+.5)*Math.PI*2;
        const spread=(Math.cos(seed*1.31)*.5+.5)*(preset==='airbrush'?1.08:.92);
        const dotRadius=preset==='airbrush'?Math.max(.35,radius*(.025+(.11*spread))):Math.max(.5,radius*(.075+(.13*spread)));
        ctx2.beginPath();
        ctx2.arc(point.x+Math.cos(angle)*radius*spread,point.y+Math.sin(angle)*radius*spread,dotRadius,0,Math.PI*2);
        ctx2.fill();
      }
      if(preset==='airbrush')return;
      return;
    }
    ctx2.beginPath();ctx2.arc(point.x,point.y,radius,0,Math.PI*2);ctx2.fill();
  };
  if(points.length===1&&startIndex===0){
    dab(points[0],0);
  }else{
    const first=Math.max(1,startIndex||1);
    const dashes=dashStyles[preset];
    if(dashes&&ctx2.setLineDash)ctx2.setLineDash(dashes);
    for(let i=first;i<points.length;i++){
      const a=points[i-1],b=points[i];
      const pressure=stroke.pressureAware?(.2+.8*(Number(b.pressure)||1)):1;
      ctx2.lineWidth=size*pressure;
      ctx2.beginPath();ctx2.moveTo(a.x,a.y);ctx2.lineTo(b.x,b.y);ctx2.stroke();
      if(preset==='airbrush'||preset==='stipple')dab(b,i);
      if(['charcoal','chalk','pastel','crayon','dry'].includes(preset)){
        ctx2.globalAlpha*=.22;
        ctx2.lineWidth=Math.max(.5,size*.18);
        ctx2.beginPath();ctx2.moveTo(a.x+size*.14,a.y-size*.12);ctx2.lineTo(b.x-size*.12,b.y+size*.1);ctx2.stroke();
        ctx2.globalAlpha/=.22;
      }
    }
    if(dashes&&ctx2.setLineDash)ctx2.setLineDash([]);
  }
  ctx2.restore();
}

function getPaintLayerBitmap(layer) {
  const width=Math.max(1,Math.round(Number(layer.paintWidth)||doc.width));
  const height=Math.max(1,Math.round(Number(layer.paintHeight)||doc.height));
  const strokes=Array.isArray(layer.strokes)?layer.strokes:[];
  const imageRecord=layer.baseSrc?loadImage(layer.baseSrc):null;
  const baseReady=!imageRecord||imageRecord.ready;
  let cache=paintLayerCache.get(layer);
  let rebuild=!cache||cache.width!==width||cache.height!==height||cache.baseSrc!==(layer.baseSrc||null)||
    (cache.basePending&&baseReady)||cache.strokeCount>strokes.length;
  if(!rebuild&&cache){
    for(let i=0;i<Math.min(cache.strokeCount,strokes.length);i++){
      const current=(strokes[i].points||[]).length;
      if((cache.pointCounts[i]||0)>current){rebuild=true;break;}
    }
  }
  if(rebuild){
    const bitmap=document.createElement('canvas');
    bitmap.width=width;bitmap.height=height;
    const bitmapContext=bitmap.getContext('2d');
    if(imageRecord&&imageRecord.ready){
      const rect=layer.baseRect||{x:0,y:0,w:width,h:height};
      bitmapContext.drawImage(imageRecord.img,rect.x||0,rect.y||0,rect.w||width,rect.h||height);
    }
    cache={bitmap,context:bitmapContext,width,height,baseSrc:layer.baseSrc||null,basePending:!!layer.baseSrc&&!baseReady,strokeCount:0,pointCounts:[]};
    paintLayerCache.set(layer,cache);
  }
  for(let i=cache.strokeCount;i<strokes.length;i++){
    paintStrokeSegment(cache.context,strokes[i],0);
    cache.pointCounts[i]=(strokes[i].points||[]).length;
  }
  for(let i=0;i<cache.strokeCount;i++){
    const previous=cache.pointCounts[i]||0;
    const current=(strokes[i].points||[]).length;
    if(current>previous){
      paintStrokeSegment(cache.context,strokes[i],Math.max(1,previous));
      cache.pointCounts[i]=current;
    }
  }
  cache.strokeCount=strokes.length;
  return cache.bitmap;
}

const drawLayerBeforePaintEngine=drawLayer;
drawLayer=function(layer){
  if(!layer||layer.type!=='paint')return drawLayerBeforePaintEngine(layer);
  if(!layer.visible)return;
  const bitmap=getPaintLayerBitmap(layer);
  ctx.save();
  ctx.globalCompositeOperation=layer.blendMode||'source-over';
  ctx.globalAlpha=Math.max(0,Math.min(1,Number(layer.opacity==null?1:layer.opacity)));
  ctx.drawImage(bitmap,layer.x||0,layer.y||0,layer.w||doc.width,layer.h||doc.height);
  ctx.restore();
};

const getBoundsBeforePaintEngine=getBounds;
getBounds=function(layer){
  if(!layer||layer.type!=='paint')return getBoundsBeforePaintEngine(layer);
  const width=Math.max(1,Number(layer.paintWidth)||doc.width);
  const height=Math.max(1,Number(layer.paintHeight)||doc.height);
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
  const include=(x,y)=>{minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);};
  const base=layer.baseRect;
  if(layer.baseSrc&&base){
    include(base.x||0,base.y||0);
    include((base.x||0)+(base.w||width),(base.y||0)+(base.h||height));
  }
  (layer.strokes||[]).forEach(stroke=>{
    const pad=Math.max(1,(Number(stroke.size)||1)/2);
    (stroke.points||[]).forEach(point=>{include(point.x-pad,point.y-pad);include(point.x+pad,point.y+pad);});
  });
  if(!Number.isFinite(minX))return {x:layer.x||0,y:layer.y||0,w:1,h:1};
  const sx=(layer.w||doc.width)/width,sy=(layer.h||doc.height)/height;
  return {x:(layer.x||0)+minX*sx,y:(layer.y||0)+minY*sy,w:Math.max(1,(maxX-minX)*sx),h:Math.max(1,(maxY-minY)*sy)};
};

const selectedImageLayerBeforePaintEngine=selectedImageLayer;
selectedImageLayer=function(){
  const selected=selectedLayer();
  if(selected&&selected.type==='paint'&&!selected.locked){
    const bitmap=getPaintLayerBitmap(selected);
    checkpoint('Rasterise paint layer');
    const oldBase=selected.baseSrc;
    selected.type='image';
    selected.src=bitmap.toDataURL('image/png');
    delete selected.baseSrc;delete selected.baseRect;delete selected.strokes;
    delete selected.paintWidth;delete selected.paintHeight;
    paintLayerCache.delete(selected);
    if(oldBase)imageCache.delete(oldBase);
    drawAll();scheduleSave();
    return selected;
  }
  return selectedImageLayerBeforePaintEngine();
};

const restoreBeforePaintEngine=restore;
restore=function(snapshot){
  paintLayerCache.delete(doc&&doc.layers?doc.layers.find(layer=>layer.type==='paint'):null);
  return restoreBeforePaintEngine(snapshot);
};

function beginPaintLayerStroke(event,point) {
  let layer=selectedLayer();
  checkpoint(activeTool==='eraser'?'Erase paint layer':activeTool==='pencil'?'Pencil stroke':'Brush stroke');
  if(layer&&layer.type==='image'&&!layer.locked&&layer.visible!==false){
    const oldSrc=layer.src;
    const rect={x:layer.x||0,y:layer.y||0,w:layer.w||doc.width,h:layer.h||doc.height};
    layer.type='paint';
    layer.baseSrc=oldSrc;
    layer.baseRect=rect;
    layer.paintWidth=doc.width;
    layer.paintHeight=doc.height;
    layer.strokes=[];
    layer.x=0;layer.y=0;layer.w=doc.width;layer.h=doc.height;
    delete layer.src;
    paintLayerCache.delete(layer);
    imageCache.delete(oldSrc);
  }else if(!layer||layer.type!=='paint'||layer.locked||layer.visible===false){
    layer=makeLayer('paint',{name:'Paint layer',x:0,y:0,w:doc.width,h:doc.height,paintWidth:doc.width,paintHeight:doc.height,strokes:[],baseSrc:null,baseRect:null});
    doc.layers.push(layer);doc.selected=layer.id;
  }
  if(!Array.isArray(layer.strokes))layer.strokes=[];
  if(!layer.paintWidth)layer.paintWidth=doc.width;
  if(!layer.paintHeight)layer.paintHeight=doc.height;
  const width=Math.max(1,Number(layer.paintWidth)||doc.width),height=Math.max(1,Number(layer.paintHeight)||doc.height);
  const localPoint={
    x:(point.x-(layer.x||0))*width/Math.max(1,layer.w||doc.width),
    y:(point.y-(layer.y||0))*height/Math.max(1,layer.h||doc.height)
  };
  const pressure=event.pointerType==='pen'&&event.pressure>0?event.pressure:1;
  const isErase=activeTool==='eraser',isPencil=activeTool==='pencil';
  const preset=brushPreset;
  const size=isErase?eraserSize:isPencil?1:preset==='pencil'?1:brushSize;
  const stroke={
    points:[Object.assign({},localPoint,{pressure})],
    color:activeColor,
    size:size,
    opacity:brushOpacity,
    hardness:['soft','airbrush','watercolor'].includes(preset)?Math.min(brushHardness,48):brushHardness,
    preset:isErase?'hard':preset,
    pressureAware:isPencil||event.pointerType==='pen',
    erase:isErase
  };
  layer.strokes.push(stroke);
  pointerAction={kind:'paint-layer',layer,stroke};
  $('#stageHint').hidden=true;
  renderCanvas(false);renderProperties();renderLayers();
}

const restoreForPaintPointer=pointerDownUpgrade;
const restoreForPaintMove=pointerMoveUpgrade;
const restoreForPaintFinish=pointerFinishUpgrade;
canvas.removeEventListener('pointerdown',restoreForPaintPointer,true);
canvas.removeEventListener('pointermove',restoreForPaintMove,true);
canvas.removeEventListener('pointerup',restoreForPaintFinish,true);
canvas.removeEventListener('pointercancel',restoreForPaintFinish,true);
pointerDownUpgrade=function(event){
  const panGesture=event.target===canvas&&(event.button===1||(event.button===0&&spacePanHeld));
  if(panGesture){restoreForPaintPointer(event);return;}
  if(event.target===canvas&&['brush','eraser','pencil'].includes(activeTool)){
    if(event.pointerType==='mouse'&&event.button!==0)return;
    event.preventDefault();event.stopImmediatePropagation();
    if(canvas.setPointerCapture)canvas.setPointerCapture(event.pointerId);
    beginPaintLayerStroke(event,pointFromEvent(event));
    return;
  }
  restoreForPaintPointer(event);
};
pointerMoveUpgrade=function(event){
  if(pointerAction&&pointerAction.kind==='paint-layer'){
    event.preventDefault();event.stopImmediatePropagation();
    const point=pointFromEvent(event);
    const layer=pointerAction.layer,stroke=pointerAction.stroke;
    const width=Math.max(1,Number(layer.paintWidth)||doc.width),height=Math.max(1,Number(layer.paintHeight)||doc.height);
    stroke.points.push({
      x:(point.x-(layer.x||0))*width/Math.max(1,layer.w||doc.width),
      y:(point.y-(layer.y||0))*height/Math.max(1,layer.h||doc.height),
      pressure:event.pointerType==='pen'&&event.pressure>0?event.pressure:1
    });
    updateBrushCursor(event);renderCanvas(false);return;
  }
  restoreForPaintMove(event);
};
pointerFinishUpgrade=function(event){
  if(pointerAction&&pointerAction.kind==='paint-layer'){
    event.preventDefault();event.stopImmediatePropagation();
    pointerAction=null;drawAll();scheduleSave();
    if(event.pointerType!=='mouse'&&brushCursor)brushCursor.style.display='none';
    say(activeTool==='eraser'?'Layer pixels erased.':'Stroke added to the active paint layer.');
    return;
  }
  restoreForPaintFinish(event);
};
canvas.addEventListener('pointerdown',pointerDownUpgrade,true);
canvas.addEventListener('pointermove',pointerMoveUpgrade,true);
canvas.addEventListener('pointerup',pointerFinishUpgrade,true);
canvas.addEventListener('pointercancel',pointerFinishUpgrade,true);


/* PAINT.NET WORKSPACE: live dock behaviour, canvas sizing and complete command routing. */
let fillMode='primary';
const syncToolOptionsBeforeFillMode=syncToolOptions;
syncToolOptions=function(name){
  syncToolOptionsBeforeFillMode(name);
  const fillGroup=$('[data-option-group="fillMode"]');
  if(fillGroup)fillGroup.hidden=name!=='fill';
};
$('#fillMode').addEventListener('change',function(){
  fillMode=this.value;
  say(fillMode==='primary'?'Fill uses the primary colour.':fillMode==='secondary'?'Fill uses the secondary colour.':'Fill clears the connected area.');
});

/* Keep History and Layers docked at once on wide screens. */
const setInspectorBeforeDualDock=setInspector;
setInspector=function(name){
  if(window.innerWidth>=1181){
    const upper=['properties','assets','history','colors'].includes(name)?name:'history';
    const panelMap={properties:props,assets:assetsPanel,history:historyPanel,colors:colorsPanel};
    Object.keys(panelMap).forEach(key=>{if(panelMap[key])panelMap[key].hidden=key!==upper;});
    layersPanel.hidden=false;
    $$('.inspector-tab').forEach(button=>{
      const selected=button.dataset.inspector===upper;
      button.classList.toggle('active',selected);
      button.setAttribute('aria-selected',selected?'true':'false');
    });
    if(upper==='properties')renderProperties();
    if(upper==='assets')renderAssets();
    if(upper==='history')renderHistoryPanel();
    if(upper==='colors')renderColorsPanel();
    renderLayers();
    document.body.classList.remove('mobile-inspector-open');
    return;
  }
  setInspectorBeforeDualDock(name);
};
window.addEventListener('resize',function(){
  if(window.innerWidth>=1181&&layersPanel.hidden)setInspector('layers');
});

/* Canvas Size: absolute, percentage and relative resize with print resolution and anchor controls. */
let canvasSizeMode='absolute';
let canvasSizeAnchor='top-left';
let canvasSizeResolutionPpi=72;
const canvasAnchorOffsets={
  'top-left':[0,0],'top-center':[.5,0],'top-right':[1,0],
  'middle-left':[0,.5],'center':[.5,.5],'middle-right':[1,.5],
  'bottom-left':[0,1],'bottom-center':[.5,1],'bottom-right':[1,1]
};
function canvasResolutionFactor(unit){return unit==='cm'?2.54:unit==='mm'?25.4:1;}
function canvasPrintFactor(unit){return unit==='cm'?2.54:unit==='mm'?25.4:1;}
function canvasFormatNumber(value,decimals){
  const rounded=Number(value);if(!Number.isFinite(rounded))return '0';
  return String(Number(rounded.toFixed(decimals==null?2:decimals)));
}
function canvasEstimatedMegabytes(width,height){
  const mb=Math.max(0,width*height*4/1048576);
  return mb>=1?mb.toFixed(2)+' MB':Math.max(1,Math.round(mb*1024))+' KB';
}
function getCanvasResolutionPpi(){
  const entered=Number($('#canvasSizeResolution').value);
  const value=entered*canvasResolutionFactor($('#canvasResolutionUnit').value);
  return Number.isFinite(value)&&value>0?value:canvasSizeResolutionPpi||72;
}
function syncCanvasResolutionField(){
  $('#canvasSizeResolution').value=canvasFormatNumber(canvasSizeResolutionPpi/canvasResolutionFactor($('#canvasResolutionUnit').value),2);
}
function updateCanvasPrintFields(width,height){
  const ppi=getCanvasResolutionPpi(),factor=canvasPrintFactor($('#canvasPrintUnit').value);
  $('#canvasPrintWidth').value=canvasFormatNumber((width/ppi)*factor,2);
  $('#canvasPrintHeight').value=canvasFormatNumber((height/ppi)*factor,2);
}
function getCanvasSizePreview(){
  if(!doc)return {width:1,height:1};
  const width=Number($('#canvasSizeWidth').value),height=Number($('#canvasSizeHeight').value);
  if(canvasSizeMode==='percentage'){
    const percent=Number($('#canvasSizePercentage').value);
    return {width:Math.round(doc.width*percent/100),height:Math.round(doc.height*percent/100)};
  }
  if(canvasSizeMode==='relative')return {width:doc.width+width,height:doc.height+height};
  return {width:Math.round(width),height:Math.round(height)};
}
function updateCanvasSizePreview(){
  if(!doc)return;
  const preview=getCanvasSizePreview();
  if(canvasSizeMode==='percentage'){
    $('#canvasSizeWidth').value=String(preview.width);
    $('#canvasSizeHeight').value=String(preview.height);
  }
  $('#canvasSizeEstimate').textContent=canvasEstimatedMegabytes(Math.max(0,preview.width),Math.max(0,preview.height));
  updateCanvasPrintFields(Math.max(0,preview.width),Math.max(0,preview.height));
}
function setCanvasSizeMode(mode){
  canvasSizeMode=['absolute','percentage','relative'].includes(mode)?mode:'absolute';
  $$('[data-canvas-size-mode]').forEach(button=>{
    const active=button.dataset.canvasSizeMode===canvasSizeMode;
    button.classList.toggle('selected',active);button.setAttribute('aria-pressed',active?'true':'false');
  });
  const width=$('#canvasSizeWidth'),height=$('#canvasSizeHeight'),ratio=$('#canvasSizeKeepRatio');
  $('#canvasSizePercentageRow').hidden=canvasSizeMode!=='percentage';
  width.readOnly=canvasSizeMode==='percentage';height.readOnly=canvasSizeMode==='percentage';
  $('#canvasPrintWidth').disabled=canvasSizeMode!=='absolute';$('#canvasPrintHeight').disabled=canvasSizeMode!=='absolute';
  if(canvasSizeMode==='percentage'){
    $('#canvasSizePercentage').value='100';width.min='1';height.min='1';ratio.checked=true;ratio.disabled=true;
  }else if(canvasSizeMode==='relative'){
    width.value='0';height.value='0';width.min='-6000';height.min='-6000';
    width.placeholder='Add / remove';height.placeholder='Add / remove';ratio.disabled=false;
  }else{
    width.value=String(doc.width);height.value=String(doc.height);width.min='1';height.min='1';
    width.placeholder='Width';height.placeholder='Height';ratio.disabled=false;
  }
  updateCanvasSizePreview();
}
function setCanvasSizeAnchor(anchor){
  if(!canvasAnchorOffsets[anchor])return;
  canvasSizeAnchor=anchor;
  $$('[data-canvas-anchor]').forEach(button=>{
    const active=button.dataset.canvasAnchor===anchor;
    button.classList.toggle('selected',active);button.setAttribute('aria-pressed',active?'true':'false');
  });
  $('#canvasAnchorSelect').value=anchor;$('#canvasAnchorLabel').textContent=anchor.replace(/-/g,' ')+' anchor';
}
function openCanvasSize(){
  if(!doc)return;
  doc.resolution=Math.max(1,Number(doc.resolution)||72);canvasSizeResolutionPpi=doc.resolution;
  $('#canvasSizeCurrent').textContent=doc.width+' × '+doc.height+' px';
  $('#canvasSizeFill').value='document';$('#canvasSizeKeepRatio').checked=false;$('#canvasSizeKeepRatio').disabled=false;
  $('#canvasResolutionUnit').value='inch';syncCanvasResolutionField();$('#canvasPrintUnit').value='inch';
  setCanvasSizeMode('absolute');setCanvasSizeAnchor('top-left');$('#canvasSizeModal').hidden=false;
}
$$('[data-canvas-size-mode]').forEach(button=>button.addEventListener('click',()=>setCanvasSizeMode(button.dataset.canvasSizeMode)));
$('#canvasAnchorGrid').addEventListener('click',event=>{
  const button=event.target.closest('[data-canvas-anchor]');if(button)setCanvasSizeAnchor(button.dataset.canvasAnchor);
});
$('#canvasAnchorSelect').addEventListener('change',event=>setCanvasSizeAnchor(event.target.value));
$('#canvasSizePercentage').addEventListener('input',updateCanvasSizePreview);
$('#canvasSizeWidth').addEventListener('input',function(){
  if(canvasSizeMode==='percentage')return;
  if($('#canvasSizeKeepRatio').checked&&doc)$('#canvasSizeHeight').value=String(Math.round(Number(this.value)/(doc.width/Math.max(1,doc.height))));
  updateCanvasSizePreview();
});
$('#canvasSizeHeight').addEventListener('input',function(){
  if(canvasSizeMode==='percentage')return;
  if($('#canvasSizeKeepRatio').checked&&doc)$('#canvasSizeWidth').value=String(Math.round(Number(this.value)*(doc.width/Math.max(1,doc.height))));
  updateCanvasSizePreview();
});
$('#canvasSizeKeepRatio').addEventListener('change',updateCanvasSizePreview);
$('#canvasResolutionUnit').addEventListener('change',function(){
  canvasSizeResolutionPpi=getCanvasResolutionPpi();syncCanvasResolutionField();updateCanvasSizePreview();
});
$('#canvasSizeResolution').addEventListener('input',function(){
  const candidate=getCanvasResolutionPpi();if(Number.isFinite(candidate)&&candidate>0)canvasSizeResolutionPpi=candidate;
  updateCanvasSizePreview();
});
$('#canvasPrintUnit').addEventListener('change',updateCanvasSizePreview);
function updateCanvasPixelsFromPrint(changed){
  if(!doc||canvasSizeMode!=='absolute')return;
  const ppi=getCanvasResolutionPpi(),factor=canvasPrintFactor($('#canvasPrintUnit').value);
  const physical=Number((changed==='width'?$('#canvasPrintWidth'):$('#canvasPrintHeight')).value);
  if(!Number.isFinite(physical)||physical<=0)return;
  const pixels=Math.round((physical/factor)*ppi);
  if(changed==='width'){
    $('#canvasSizeWidth').value=String(pixels);
    if($('#canvasSizeKeepRatio').checked)$('#canvasSizeHeight').value=String(Math.round(pixels/(doc.width/Math.max(1,doc.height))));
  }else{
    $('#canvasSizeHeight').value=String(pixels);
    if($('#canvasSizeKeepRatio').checked)$('#canvasSizeWidth').value=String(Math.round(pixels*(doc.width/Math.max(1,doc.height))));
  }
  updateCanvasSizePreview();
}
$('#canvasPrintWidth').addEventListener('input',()=>updateCanvasPixelsFromPrint('width'));
$('#canvasPrintHeight').addEventListener('input',()=>updateCanvasPixelsFromPrint('height'));
$('#applyCanvasSize').addEventListener('click',function(){
  if(!doc)return;
  const oldWidth=doc.width,oldHeight=doc.height;
  let nextWidth=Number($('#canvasSizeWidth').value),nextHeight=Number($('#canvasSizeHeight').value);
  if(canvasSizeMode==='percentage'){
    const percent=Number($('#canvasSizePercentage').value);
    if(!Number.isFinite(percent)||percent<1||percent>1000){say('Enter a percentage between 1 and 1000.');return;}
    nextWidth=Math.round(oldWidth*percent/100);nextHeight=Math.round(oldHeight*percent/100);
  }else if(canvasSizeMode==='relative'){nextWidth=oldWidth+nextWidth;nextHeight=oldHeight+nextHeight;}
  const nextResolution=getCanvasResolutionPpi();
  if(!Number.isFinite(nextResolution)||nextResolution<1||nextResolution>12000){say('Resolution must be between 1 and 12000 pixels per inch.');return;}
  if(!Number.isFinite(nextWidth)||!Number.isFinite(nextHeight)){say('Enter valid canvas dimensions.');return;}
  nextWidth=Math.round(nextWidth);nextHeight=Math.round(nextHeight);
  if(nextWidth<1||nextHeight<1||nextWidth>6000||nextHeight>6000||nextWidth*nextHeight>24000000){
    say('Canvas size must be between 1 and 6000 pixels per side and no more than 24 megapixels.');return;
  }
  const anchor=canvasAnchorOffsets[canvasSizeAnchor]||[0,0];
  const dx=Math.round((nextWidth-oldWidth)*anchor[0]),dy=Math.round((nextHeight-oldHeight)*anchor[1]);
  const extension=$('#canvasSizeFill').value;
  const fullBackground=doc.layers.find(layer=>layer.type==='rect'&&/background/i.test(layer.name||'')&&
    Math.abs(layer.x||0)<1&&Math.abs(layer.y||0)<1&&Math.abs((layer.w||0)-oldWidth)<2&&Math.abs((layer.h||0)-oldHeight)<2);
  checkpoint('Canvas size '+oldWidth+' × '+oldHeight+' to '+nextWidth+' × '+nextHeight);
  doc.layers.forEach(layer=>{
    const isCanvasBackground=layer===fullBackground;
    if(layer.type==='paint'){
      if(layer.baseRect){layer.baseRect.x=(layer.baseRect.x||0)+dx;layer.baseRect.y=(layer.baseRect.y||0)+dy;}
      (layer.strokes||[]).forEach(stroke=>(stroke.points||[]).forEach(point=>{point.x+=dx;point.y+=dy;}));
      layer.paintWidth=nextWidth;layer.paintHeight=nextHeight;layer.x=0;layer.y=0;layer.w=nextWidth;layer.h=nextHeight;return;
    }
    if(layer.type==='path'){(layer.points||[]).forEach(point=>{point.x+=dx;point.y+=dy;});return;}
    if(isCanvasBackground&&extension!=='transparent'){
      layer.x=0;layer.y=0;layer.w=nextWidth;layer.h=nextHeight;
      if(extension==='white')layer.fill='#ffffff';if(extension==='primary')layer.fill=activeColor;return;
    }
    layer.x=(layer.x||0)+dx;layer.y=(layer.y||0)+dy;
  });
  if(!fullBackground&&extension!=='transparent'){
    const fill=extension==='white'?'#ffffff':extension==='primary'?activeColor:'#ffffff';
    doc.layers.unshift(makeLayer('rect',{name:'Canvas background',x:0,y:0,w:nextWidth,h:nextHeight,fill,locked:true}));
  }
  doc.width=nextWidth;doc.height=nextHeight;doc.resolution=nextResolution;
  $('#canvasSizeModal').hidden=true;drawAll();renderPageTabs();scheduleSave();
  say('Canvas size changed to '+nextWidth+' × '+nextHeight+' px at '+canvasFormatNumber(nextResolution,2)+' ppi. Artwork was not stretched.');
});
let canvasDisplayUnit='px';
function formatCanvasDisplayUnit(pixels){
  const ppi=Math.max(1,Number(doc&&doc.resolution)||72),unit=canvasDisplayUnit;
  if(unit==='px')return canvasFormatNumber(pixels,0)+' px';
  const inches=pixels/ppi,value=unit==='cm'?inches*2.54:unit==='mm'?inches*25.4:inches;
  return canvasFormatNumber(value,2)+' '+unit;
}
function updateCanvasUnitReadout(){
  if(!doc||!$('#documentDimensions'))return;
  $('#documentDimensions').textContent=formatCanvasDisplayUnit(doc.width)+' × '+formatCanvasDisplayUnit(doc.height);
}
const updateMetaBeforeCanvasUnits=updateMeta;
updateMeta=function(){updateMetaBeforeCanvasUnits();updateCanvasUnitReadout();};
$('#canvasUnitSelect').addEventListener('change',function(){
  canvasDisplayUnit=this.value;updateCanvasUnitReadout();
  say('Canvas units set to '+({px:'pixels',in:'inches',cm:'centimetres',mm:'millimetres'}[canvasDisplayUnit]||'pixels')+'.');
});
updateCanvasUnitReadout();

/* Recreate the supplied tool-palette reference with separate editable Artora layers. */
const artoraToolPosterItems=[
  {name:'Move',description:'Move and arrange layers',icon:'<path d="M12 3 5 14l6-1-1 7z"/>'},
  {name:'Rect Select',description:'Select rectangular regions',icon:'<rect x="5" y="6" width="14" height="12" stroke-dasharray="3 2"/>'},
  {name:'Ellipse Sel',description:'Select oval areas',icon:'<ellipse cx="12" cy="12" rx="8" ry="6" stroke-dasharray="3 2"/>'},
  {name:'Lasso',description:'Select freeform regions',icon:'<path d="M5 12c0-5 4-8 9-7 5 1 6 6 4 10-2 4-7 5-11 2-2-1-3-3-2-5z"/>'},
  {name:'Brush',description:'Paint with adjustable strokes',icon:'<path d="m4 17 10-10 4 4-10 10H4zM14 7l3-3 4 4-3 3"/>'},
  {name:'Eraser',description:'Remove pixels from a layer',icon:'<path d="m5 15 9-10 7 6-9 10H8zM8 21h13"/>'},
  {name:'Text',description:'Add editable typography',icon:'<path d="M5 6V4h14v2M12 4v16M8 20h8"/>'},
  {name:'Shape',description:'Draw graphic shapes',icon:'<rect x="5" y="5" width="14" height="14" rx="1"/>'},
  {name:'Crop',description:'Trim your canvas',icon:'<path d="M7 3v14q0 2 2 2h12M3 7h14q2 0 2 2v12"/>'}
];
function artoraSvgLayerData(iconMarkup,accent){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">'+
    '<rect x="3" y="3" width="90" height="90" rx="22" fill="'+(accent?'#dceefa':'#eef4f7')+'" stroke="'+(accent?'#8bbbd7':'#d5e1e8')+'" stroke-width="2"/>'+
    '<g transform="translate(23 23)" fill="none" stroke="'+(accent?'#176d9d':'#466276')+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+iconMarkup+'</g></svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
function createArtoraToolsArtwork(){
  if(doc)remember();
  const poster=newDocument('image');
  poster.width=1200;poster.height=1450;poster.title='Artora Tools — Made by Artora';
  poster.layers=[];
  const addRect=(name,x,y,w,h,fill,stroke)=>poster.layers.push(makeLayer('rect',{name,x,y,w,h,fill,stroke:stroke||null,strokeWidth:stroke?2:0}));
  const addText=(name,text,x,y,w,h,size,color,weight)=>{
    const layer=makeLayer('text',{name,text,x,y,w,h,fontSize:size,color,weight:weight||'600',fontFamily:'Segoe UI'});
    poster.layers.push(layer);return layer;
  };
  addRect('Soft blue poster background',0,0,1200,1450,'#eaf1f6');
  poster.layers.push(makeLayer('gradient',{name:'Artora blue-violet header',x:0,y:0,w:1200,h:300,fromColor:'#176d9c',toColor:'#746bd0'}));
  const logoUrl=new URL('../assets/features/cards/artora-icon.webp?v=20261212-artora-icon-01',window.location.href).href;
  const logo=makeLayer('image',{name:'Official Artora logo',src:logoUrl,x:76,y:60,w:116,h:116});
  poster.layers.push(logo);
  addText('Artora name','ARTORA',224,69,600,70,58,'#ffffff','900');
  addText('Studio signature','CREATIVE STUDIO',230,145,510,36,22,'#e8f5fc','700');
  addText('Main title','TOOLS THAT MOVE IDEAS',76,208,950,66,40,'#ffffff','800');
  addText('Intro line','A clear, hands-on workspace for every creative task.',80,266,950,30,18,'#e4f2fa','600');
  addRect('Tool showcase panel',48,338,1104,930,'#f7fafc','#ccd9e2');
  addText('Section heading','THE TOOL PALETTE',78,365,720,36,22,'#28495d','800');
  addText('Section caption','Select a tool. Understand it at a glance. Create with confidence.',80,405,1000,26,14,'#6a8291','600');
  const cardWidth=330,cardHeight=226,gapX=24,gapY=28,startX=78,startY=466;
  artoraToolPosterItems.forEach((item,index)=>{
    const col=index%3,row=Math.floor(index/3),x=startX+col*(cardWidth+gapX),y=startY+row*(cardHeight+gapY);
    const selected=index===0||index===3;
    addRect(item.name+' card',x,y,cardWidth,cardHeight,selected?'#eaf5fb':'#ffffff',selected?'#7db6d4':'#d6e1e7');
    poster.layers.push(makeLayer('image',{name:item.name+' icon',src:artoraSvgLayerData(item.icon,selected),x:x+22,y:y+36,w:84,h:84}));
    addText(item.name+' title',item.name,x+122,y+43,190,38,25,'#263f50','800');
    addText(item.name+' description',item.description,x+122,y+87,188,65,15,'#6c8290','600');
    addText(item.name+' index',String(index+1).padStart(2,'0')+'  /  TOOL',x+23,y+176,260,22,12,selected?'#176d9d':'#8b9da8','800');
  });
  addRect('Footer signature panel',48,1300,1104,105,'#ffffff','#d5e0e7');
  addText('Made by Artora','MADE BY ARTORA',80,1322,610,48,34,'#1d648f','900');
  addText('Made by Artora detail','Designed and assembled inside Artora Studio',83,1366,720,24,14,'#6a8190','600');
  poster.layers.push(makeLayer('component',{name:'Artora creator badge',component:'badge',x:865,y:1330,w:240,h:44,text:'ARTORA ORIGINAL',fill:'#e4f2fa',textColor:'#176d9d',opacity:1}));
  poster.selected=logo.id;doc=poster;
  ensureModePages('image');pagesByMode.image.push(clone(doc));activePageIndexes.image=pagesByMode.image.length-1;
  $$('.mode-button').forEach(button=>button.classList.toggle('active',button.dataset.mode==='image'));
  undoStack=[];redoStack=[];historyLabels=[];redoLabels=[];cropRect=null;zoom=1;
  activeSelectionMask=null;activeSelectionTint=null;activeSelectionBounds=null;activeSelectionOutline=null;selectionPreview=null;
  drawAll();renderPageTabs();setInspector('layers');setTool('select');syncStartScreen();hideStartScreen();scheduleSave();
  say('Your editable Artora Tools artwork is ready. Every card, icon, label and the logo is on its own layer.');
}
templates.push({id:'artora-tools-showcase',name:'Artora Tools Showcase',cat:'Image',mode:'image',w:1200,h:1450,src:'templates/artora-tools-showcase.svg'});
$('#templateGrid').addEventListener('click',function(event){
  const button=event.target.closest('[data-use-template="artora-tools-showcase"]');
  if(!button)return;
  event.preventDefault();event.stopImmediatePropagation();
  $('#templatesModal').hidden=true;createArtoraToolsArtwork();
},true);
menuDefinitions.utilities=[
  ['CANVAS','canvas-size','Canvas Size…'],
  ['IMAGE TOOLS','background-remover','Background Remover'],
  ['STARTERS','templates','Browse templates'],
  ['CREATOR TOOLS','signature-studio','Signature Studio'],
  ['','tick-library','Tick & Badge Library'],
  ['ARTORA ORIGINAL','create-artora-tools','Create the Artora Tools artwork']
];
const runStudioCommandBeforeUtilities=runStudioCommand;
runStudioCommand=function(command){
  if(command==='canvas-size'){openCanvasSize();return;}
  if(command==='background-remover'){setTool('background');return;}
  if(command==='templates'){openTemplates();return;}
  if(command==='signature-studio'){$('#signatureModal').hidden=false;return;}
  if(command==='tick-library'){$('#ticksModal').hidden=false;renderBadges();return;}
  if(command==='create-artora-tools'){createArtoraToolsArtwork();return;}
  runStudioCommandBeforeUtilities(command);
};
const artoraImplementedCommands=new Set([
  'rotate-cw','rotate-ccw','flip-h','flip-v','canvas-size','new-layer','duplicate','delete','flatten',
  'fit','zoom-in','zoom-out','zoom-100','layers-panel','history-panel','colors-panel',
  'auto-levels','brightness','darken','contrast','saturate','desaturate','blackwhite','sepia','invert','warm','cool','posterize',
  'blur','sharpen','emboss','edge','noise','pixelate','vignette',
  'new-page','open-image','open-project','save-project','export-image','close-page','undo','redo',
  'select-all','invert-selection','copy-selection','cut-selection','crop-selection','deselect',
  'properties-panel','assets-panel','shortcuts','about',
  'background-remover','templates','signature-studio','tick-library','create-artora-tools'
]);
const artoraMenuCommandIds=Object.values(menuDefinitions).flat().map(row=>row[1]);
window.ARTORA_COMMAND_AUDIT={total:artoraMenuCommandIds.length,checked:artoraMenuCommandIds.filter(command=>artoraImplementedCommands.has(command)).length,incomplete:artoraMenuCommandIds.filter(command=>!artoraImplementedCommands.has(command))};

syncToolOptions(activeTool);
syncFullscreenButton();

initialize();

// 3D Clone Studio texture bridge: open a selected material bitmap as an editable
// Artora image page, then send the finished PNG back to the originating clone.
const artoraTextureParams=new URLSearchParams(window.location.search);
const artoraTextureSource=artoraTextureParams.get('textureSource');
const artoraTextureReturnToken=artoraTextureParams.get('textureReturnToken');
const artoraTextureName=(artoraTextureParams.get('textureName')||'geneart-texture.png').replace(/[\\/:*?"<>|]+/g,'_').slice(0,120);
const sendTextureBackButton=$('#sendTextureBack');
if(artoraTextureReturnToken&&window.opener&&!window.opener.closed&&sendTextureBackButton){
  sendTextureBackButton.hidden=false;
  sendTextureBackButton.addEventListener('click',async()=>{
    if(!window.opener||window.opener.closed){say('The 3D Clone Studio window is no longer available.');return;}
    sendTextureBackButton.disabled=true;
    try{
      renderCanvas(false);
      const finishedBlob=await new Promise((resolve,reject)=>{
        canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Artora could not export this edited texture.')),'image/png');
      });
      window.opener.postMessage({
        type:'GENEART_ARTORA_TEXTURE_UPDATE',
        token:artoraTextureReturnToken,
        blob:finishedBlob
      },window.location.origin);
      say('Edited texture sent back to 3D Clone Studio.');
    }catch(error){
      console.error(error);say('Could not return this texture: '+error.message);
    }finally{
      renderCanvas(true);sendTextureBackButton.disabled=false;
    }
  });
}
if(artoraTextureSource){
  (async()=>{
    try{
      const response=await fetch(artoraTextureSource);
      if(!response.ok)throw new Error('Texture transfer was not available ('+response.status+').');
      const blob=await response.blob();
      if(!blob.type.startsWith('image/'))throw new Error('The transferred file is not an image.');
      const file=new File([blob],artoraTextureName,{type:blob.type});
      openImageAsNewPage(file);
    }catch(error){
      console.error(error);say('Could not load the texture from 3D Clone Studio: '+error.message);
    }
  })();
}
if(new URLSearchParams(window.location.search).get('mode')==='paint'){
  setPaintMode(true,false);
}
})();