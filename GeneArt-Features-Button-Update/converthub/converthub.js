(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const scripts=new Map(),modules=new Map();
const CFG={
 image:{title:'Image Converter',tag:'IMAGE LAB',accent:'#29c6a2',icon:'▧',desc:'Convert, resize and optimise images directly in your browser.',accept:'image/*,.svg,.tif,.tiff,.heic',multi:true,actions:[['raster','Convert image format'],['resize','Resize image'],['compress','Compress image']]},
 audio:{title:'Audio Converter',tag:'AUDIO LAB',accent:'#ef70a6',icon:'♫',desc:'Decode supported audio files and export WAV or MP3 locally.',accept:'audio/*,.m4a,.aac,.flac,.ogg,.opus',multi:true,actions:[['wav','Convert to WAV'],['mp3','Convert to MP3']]},
 video:{title:'Video Converter',tag:'VIDEO LAB',accent:'#f59e55',icon:'▶',desc:'Re-record a locally selected video into WebM using browser media capabilities. Source codecs depend on your browser.',accept:'video/*,.mov,.mkv,.avi,.mp4',actions:[['webm','Convert video to WebM']]},
 pdf:{title:'PDF Tools',tag:'PDF WORKSPACE',accent:'#ff7373',icon:'▤',desc:'Create PDFs from images, merge documents, split pages and render PDF pages to images.',accept:'.pdf,image/png,image/jpeg',multi:true,actions:[['images-pdf','Images to PDF'],['merge','Merge PDFs'],['split','Split PDF pages'],['render','PDF to images'],['text','Extract PDF text']]},
 documents:{title:'Document Converter',tag:'DOCUMENT STUDIO',accent:'#aa8af7',icon:'▣',desc:'Convert text and DOCX content to web-friendly formats. Complex styling may change.',accept:'.txt,.md,.html,.htm,.docx',actions:[['txt-html','TXT to HTML'],['html-txt','HTML to TXT'],['md-html','Markdown to HTML'],['docx-html','DOCX to HTML'],['docx-txt','DOCX to TXT']]},
 data:{title:'Data Converter',tag:'DATA WORKBENCH',accent:'#4fa8ff',icon:'{}',desc:'Convert CSV, JSON, XML, YAML and TSV data locally with validation.',accept:'.csv,.tsv,.json,.xml,.yaml,.yml,.txt',actions:[['csv-json','CSV to JSON'],['json-csv','JSON to CSV'],['xml-json','XML to JSON'],['json-xml','JSON to XML'],['yaml-json','YAML to JSON'],['json-yaml','JSON to YAML'],['tsv-csv','TSV to CSV'],['csv-tsv','CSV to TSV']]},
 archives:{title:'Archive Tools',tag:'ARCHIVE DESK',accent:'#e9bc56',icon:'▱',desc:'Create and extract ZIP archives, and compress or decompress GZIP files.',accept:'.zip,.gz,.gzip,*/*',multi:true,actions:[['zip','Create ZIP archive'],['unzip','Extract ZIP archive'],['gzip','Compress to GZIP'],['gunzip','Decompress GZIP']]},
 '3d-models':{title:'3D Model Converter',tag:'3D MODEL LAB',accent:'#48c8e8',icon:'⬡',desc:'Import common mesh formats and export GLB, OBJ or STL. Advanced rigs and materials may not survive every route.',accept:'.glb,.obj,.stl,.ply',actions:[['glb','Export as GLB'],['obj','Export as OBJ'],['stl','Export as STL']]},
 '2d-to-3d':{title:'2D to 3D',tag:'DEPTH WORKSHOP',accent:'#52c7b0',icon:'◇',desc:'Generate a basic relief mesh from an image or text. This is height-map modelling, not AI full-object reconstruction.',accept:'image/*,.svg',actions:[['image-stl','Image to 3D relief (STL)'],['text-stl','Text to 3D relief (STL)']]},
 vector:{title:'Vector & Technical',tag:'VECTOR STUDIO',accent:'#d18cff',icon:'⌗',desc:'Convert SVG graphics and common geographic formats using local browser tools.',accept:'.svg,.geojson,.json,.kml,.xml,.csv',actions:[['svg-png','SVG to PNG'],['svg-minify','Optimise SVG markup'],['geojson-csv','GeoJSON to CSV (Point features)'],['kml-geojson','KML to GeoJSON (Point / LineString)'],['geojson-kml','GeoJSON to KML (Point / LineString)']]}
};
function loadScript(url){if(scripts.has(url))return scripts.get(url);const p=new Promise((res,rej)=>{const s=document.createElement('script');s.src=url;s.async=true;s.onload=res;s.onerror=()=>{scripts.delete(url);rej(new Error('Could not load the required browser library. Check your internet connection and retry.'));};document.head.appendChild(s);});scripts.set(url,p);return p;}
function loadModule(url){if(modules.has(url))return modules.get(url);const p=import(url).catch(e=>{modules.delete(url);throw e;});modules.set(url,p);return p;}
function stem(n){return (n||'converted-file').replace(/\.[^.]+$/,'').replace(/[^\w.-]+/g,'_').slice(0,90)||'converted-file';}
function bytes(n){if(!n)return '0 B';const u=['B','KB','MB','GB'],i=Math.min(Math.floor(Math.log(n)/Math.log(1024)),3);return (n/Math.pow(1024,i)).toFixed(i?1:0)+' '+u[i];}
function message(t,k='info'){const e=$('#statusMessage');e.className='status-message '+k;e.textContent=t;e.hidden=false;}
function download(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}
function resultMarkup(item){const u=URL.createObjectURL(item.blob);let preview='';if(item.blob.type.startsWith('image/'))preview='<img src="'+u+'" alt="Output preview">';else if(item.blob.type.startsWith('audio/'))preview='<audio controls src="'+u+'"></audio>';else if(item.blob.type.startsWith('video/'))preview='<video controls src="'+u+'"></video>';return '<article class="result-card">'+(preview?'<div class="result-preview">'+preview+'</div>':'')+'<div class="result-info"><strong>'+esc(item.name)+'</strong><small>'+esc(item.blob.type||'file')+' · '+bytes(item.blob.size)+'</small></div><a class="download-link" href="'+u+'" download="'+esc(item.name)+'">Download ↓</a></article>';}
function buildUI(root,id,c){
 root.style.setProperty('--accent',c.accent);
 const actions=c.actions.map(a=>'<option value="'+a[0]+'">'+a[1]+'</option>').join('');
 const visualMap={image:'image',audio:'audio',video:'video',pdf:'pdf',documents:'documents',data:'data',archives:'archives','3d-models':'models3d','2d-to-3d':'depth',vector:'vector'};
 const visualFile=visualMap[id];
 root.innerHTML='<div class="tool-wrap"><header class="tool-top"><a class="hub-brand" href="../index.html"><img class="geneart-brand-logo" src="../../assets/branding/geneart-logo.webp" alt="GeneArt"><span class="brand-copy"><strong>ConvertHub</strong><small>FILE CONVERSION WORKSPACE</small></span></a><div class="tool-top-actions"><button class="install-app-button" id="installAppButton" type="button">Install app ↓</button><a class="hub-back hub-home-button" href="../index.html#top" aria-label="Back to ConvertHub home" title="Back to ConvertHub home"><span aria-hidden="true">⌂</span> Home</a></div></header><p class="install-help" id="installHelp" hidden aria-live="polite"></p>'+
 '<main class="tool-main"><div class="tool-heading"><div><div class="eyebrow">'+c.tag+'</div><h1>'+c.title+'</h1><p>'+c.desc+'</p></div><span class="tool-symbol">'+c.icon+'</span></div>'+
 '<div class="tool-visual-preview"><img src="../visuals/'+visualFile+'.svg" alt="'+esc(c.title)+' illustrative preview" loading="lazy" decoding="async"></div>'+
 '<div class="workflow-strip"><div><b>01</b><span>Choose files</span></div><i></i><div><b>02</b><span>Choose action</span></div><i></i><div><b>03</b><span>Convert & save</span></div></div>'+
 '<section class="work-card"><div class="work-card-head"><div><span class="section-kicker">YOUR WORKSPACE</span><h2>Start a conversion</h2><p>Files are processed in this browser; they are not sent to a conversion server.</p></div><span class="step-tag">STEP 01</span></div>'+
 '<label class="file-drop" id="dropZone" for="fileInput"><span class="drop-icon">＋</span><strong>Drop files here or <u>browse your device</u></strong><small id="fileSummary">Choose a local file to begin</small><input id="fileInput" type="file" accept="'+c.accept+'" '+(c.multi?'multiple':'')+'></label>'+
 '<div class="control-grid"><label class="control-field"><span>CONVERSION ACTION</span><select id="actionSelect">'+actions+'</select></label>'+
 (id==='image'?'<label class="control-field"><span>OUTPUT FORMAT</span><select id="imageOutput"><option value="image/png">PNG</option><option value="image/jpeg">JPG</option><option value="image/webp" selected>WebP</option><option value="image/avif">AVIF (browser support required)</option></select></label><label class="control-field"><span>QUALITY</span><select id="qualitySelect"><option value="0.92">High quality</option><option value="0.78">Balanced</option><option value="0.62">Smaller file</option></select></label>':'<label class="control-field" id="qualityWrap"><span>QUALITY</span><select id="qualitySelect"><option value="0.92">High quality</option><option value="0.78">Balanced</option><option value="0.62">Smaller file</option></select></label>')+'</div>'+
 (id==='image'?'<div class="control-grid resize-grid" id="resizeControls"><label class="control-field"><span>WIDTH (PX)</span><input id="resizeWidth" type="number" min="1" max="12000" placeholder="Original width"></label><label class="control-field"><span>HEIGHT (PX, OPTIONAL)</span><input id="resizeHeight" type="number" min="1" max="12000" placeholder="Keep aspect ratio"></label></div>':'')+
 (id==='2d-to-3d'?'<label class="control-field text-field"><span>TEXT INPUT (FOR TEXT TO 3D)</span><input id="textInput" maxlength="32" placeholder="Type your raised 3D text"></label>':'')+
 '<div class="convert-row"><button class="convert-button" id="convertButton" type="button" disabled>CONVERT NOW →</button><span class="helper-copy" id="engineHint">Choose a file to enable the engine.</span></div><div class="progress-track"><span id="progressBar"></span></div><p class="status-message" id="statusMessage" hidden></p></section>'+
 '<section class="results-panel" id="resultsPanel" hidden><div class="results-head"><div><span class="section-kicker">COMPLETED</span><h2>Your converted files</h2></div><button class="text-button" id="clearResults" type="button">Clear results</button></div><div class="results-list" id="resultsList"></div></section>'+
 '<section class="help-panel"><span class="help-mark">i</span><div><strong>Before you convert</strong><p>Some engines load from a public library the first time they are used. That initial engine download needs internet access; your selected file remains local. File size, codecs and browser support can affect results.</p></div></section></main><footer class="tool-footer"><span>GENEART CONVERTHUB · '+c.title.toUpperCase()+'</span><span>ON-DEVICE PROCESSING</span></footer></div>';
 const input=$('#fileInput'),drop=$('#dropZone');
 input.addEventListener('change',()=>updateFiles(id));
 ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('dragging');}));
 ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('dragging');}));
 drop.addEventListener('drop',e=>{if(e.dataTransfer?.files?.length){input.files=e.dataTransfer.files;updateFiles(id);}});
 $('#convertButton').addEventListener('click',()=>run(id));
 $('#actionSelect').addEventListener('change',()=>{if($('#resizeControls'))$('#resizeControls').hidden=$('#actionSelect').value!=='resize';updateHint(id);refreshButton(id);});
 if($('#textInput'))$('#textInput').addEventListener('input',()=>refreshButton(id));
 $('#clearResults').addEventListener('click',()=>{$('#resultsList').innerHTML='';$('#resultsPanel').hidden=true;message('Results cleared. Original files were not changed.');});
 updateHint(id);if($('#resizeControls'))$('#resizeControls').hidden=true;
 if(id==='image')loadArtworkSourceFromQuery(input,id);
}
async function loadArtworkSourceFromQuery(input,id){
 const params=new URLSearchParams(window.location.search);
 const source=params.get('source');
 if(!source)return;
 try{
  const url=new URL(source,window.location.href);
  if(url.origin!==window.location.origin)throw new Error('Only GeneArt-hosted artwork can be loaded automatically. Choose a local file instead.');
  const response=await fetch(url.href,{credentials:'same-origin'});
  if(!response.ok)throw new Error('GeneArt could not load this artwork file. You can still choose it from your device.');
  const blob=await response.blob();
  const fallbackName=decodeURIComponent(url.pathname.split('/').pop()||'geneart-artwork.svg');
  const requestedName=params.get('filename')||fallbackName;
  const safeName=requestedName.replace(/[\\/:*?"<>|]+/g,'_').slice(0,120)||'geneart-artwork.svg';
  const extension=safeName.split('.').pop().toLowerCase();
  const type=blob.type||({svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'}[extension]||'application/octet-stream');
  const file=new File([blob],safeName,{type});
  const transfer=new DataTransfer();
  transfer.items.add(file);
  input.files=transfer.files;
  if($('#actionSelect'))$('#actionSelect').value='raster';
  updateFiles(id);
  message('Artwork loaded from GeneArt. Choose an output format and click CONVERT NOW.','success');
 }catch(error){
  console.error('ConvertHub could not pre-load GeneArt artwork:',error);
  message(error.message||'Could not load the selected artwork. Choose a file from your device instead.','warning');
 }
}
function files(){return Array.from($('#fileInput').files||[]);}
function refreshButton(id){const textMode=id==='2d-to-3d'&&$('#actionSelect')?.value==='text-stl'&&$('#textInput')?.value.trim();$('#convertButton').disabled=!files().length&&!textMode;}
function updateFiles(id){const list=files();$('#fileSummary').textContent=list.length?list.map(f=>f.name+' · '+bytes(f.size)).join(' | '):'Choose a local file to begin';refreshButton(id);if(list.some(f=>f.size>250*1024*1024))message('Large file selected. Browser memory limits may affect conversion.','warning');else if(list.length)message(list.length+' file(s) selected. Ready to convert.');}
function updateHint(id){const hints={image:'Canvas image encoder · multiple files supported',audio:'Web Audio decoder + LAME MP3 encoder',video:'MediaRecorder · real-time browser video capture',pdf:'pdf-lib + PDF.js browser libraries',documents:'Mammoth DOCX reader + native text tools',data:'Native CSV / JSON / XML + js-yaml',archives:'fflate ZIP / GZIP engine','3d-models':'Three.js loaders and exporters','2d-to-3d':'Local height-map mesh generator',vector:'Native SVG / GeoJSON / KML processing'};$('#engineHint').textContent=hints[id];}
async function run(id){
 const fs=files(),action=$('#actionSelect').value;if(!fs.length&&!(id==='2d-to-3d'&&action==='text-stl'))return;const btn=$('#convertButton');btn.disabled=true;btn.textContent='WORKING…';$('#progressBar').classList.add('is-active');message('Preparing the local conversion engine…');
 try{let out=[];
  if(id==='image')out=await imageEngine(fs,action);
  else if(id==='audio')out=await audioEngine(fs,action);
  else if(id==='video')out=await videoEngine(fs[0]);
  else if(id==='pdf')out=await pdfEngine(fs,action);
  else if(id==='documents')out=await documentEngine(fs[0],action);
  else if(id==='data')out=await dataEngine(fs[0],action);
  else if(id==='archives')out=await archiveEngine(fs,action);
  else if(id==='3d-models')out=await modelEngine(fs[0],action);
  else if(id==='2d-to-3d')out=await reliefEngine(fs[0],action);
  else if(id==='vector')out=await vectorEngine(fs[0],action);
  if(!out.length)throw new Error('No output was produced.');$('#resultsList').innerHTML=out.map(resultMarkup).join('');$('#resultsPanel').hidden=false;message(out.length+' output file(s) ready. Your source files stayed on this device.','success');
 }catch(e){console.error(e);message(e.message||'Conversion failed. Check the input file and try again.','error');}
 finally{btn.disabled=false;btn.textContent='CONVERT NOW →';$('#progressBar').classList.remove('is-active');}
}
// Image: Canvas decoding, resizing and encoding
async function imageCanvas(file){let bmp;try{bmp=await createImageBitmap(file);}catch(_){const u=URL.createObjectURL(file);try{bmp=await new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error('This image format is not supported by this browser.'));im.src=u;});}finally{URL.revokeObjectURL(u);}}const c=document.createElement('canvas');c.width=bmp.width;c.height=bmp.height;c.getContext('2d').drawImage(bmp,0,0);bmp.close?.();return c;}
function toBlob(c,type,q){return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('The browser could not encode this image format.')),type,q));}
async function imageEngine(fs,action){const outputs=[],q=Number($('#qualitySelect').value),fmt=$('#imageOutput').value;for(const f of fs){const src=await imageCanvas(f);let c=src,type=fmt;if(action==='resize'){const w=Math.max(1,Math.min(12000,Number($('#resizeWidth').value)||src.width));const h=Math.max(1,Math.min(12000,Number($('#resizeHeight').value)||Math.round(src.height*w/src.width)));c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(src,0,0,w,h);type=fmt;}else if(action==='compress')type='image/webp';const b=await toBlob(c,type,q);if(b.type!==type)throw new Error(type+' encoding is not supported here. Choose PNG, JPG or WebP.');outputs.push({name:stem(f.name)+(action==='resize'?'-resized':'-converted')+'.'+(type==='image/jpeg'?'jpg':type.split('/')[1]),blob:b});}return outputs;}
// Audio: browser decode to PCM WAV or MP3 via LAME
function wavBlob(buf){const ch=Math.min(2,buf.numberOfChannels),n=buf.length,rate=buf.sampleRate,ab=new ArrayBuffer(44+n*ch*2),v=new DataView(ab),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};w(0,'RIFF');v.setUint32(4,36+n*ch*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,ch,true);v.setUint32(24,rate,true);v.setUint32(28,rate*ch*2,true);v.setUint16(32,ch*2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*ch*2,true);const d=Array.from({length:ch},(_,i)=>buf.getChannelData(i));let o=44;for(let i=0;i<n;i++)for(let c=0;c<ch;c++){const x=Math.max(-1,Math.min(1,d[c][i]));v.setInt16(o,x<0?x*32768:x*32767,true);o+=2;}return new Blob([ab],{type:'audio/wav'});}
async function audioEngine(fs,action){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw new Error('Web Audio is not available in this browser.');const ctx=new C(),out=[];try{for(const f of fs){const b=await ctx.decodeAudioData(await f.arrayBuffer());if(action==='wav'){out.push({name:stem(f.name)+'.wav',blob:wavBlob(b)});continue;}await loadScript('https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js');const L=window.lamejs;if(!L?.Mp3Encoder)throw new Error('MP3 engine did not load. WAV output is also available.');const ch=Math.min(2,b.numberOfChannels),rates=[48000,44100,32000,24000,22050,16000,12000,11025,8000];if(!rates.includes(b.sampleRate))throw new Error('This audio sample rate is not supported by the MP3 encoder. Export as WAV to preserve the original sample rate.');const rate=b.sampleRate,enc=new L.Mp3Encoder(ch,rate,160),a=new Int16Array(b.length),r=ch===2?new Int16Array(b.length):null,x=b.getChannelData(0),y=ch===2?b.getChannelData(1):null;for(let i=0;i<b.length;i++){a[i]=Math.max(-32768,Math.min(32767,Math.round(x[i]*32767)));if(r)r[i]=Math.max(-32768,Math.min(32767,Math.round(y[i]*32767)));}const chunks=[];for(let i=0;i<a.length;i+=1152){const z=ch===2?enc.encodeBuffer(a.subarray(i,i+1152),r.subarray(i,i+1152)):enc.encodeBuffer(a.subarray(i,i+1152));if(z.length)chunks.push(z);}const end=enc.flush();if(end.length)chunks.push(end);out.push({name:stem(f.name)+'.mp3',blob:new Blob(chunks,{type:'audio/mpeg'})});}}finally{await ctx.close().catch(()=>{});}return out;}
// Video: MediaRecorder re-encodes a browser-decodable video as WebM in real time
async function videoEngine(file){if(!window.MediaRecorder)throw new Error('MediaRecorder is not supported by this browser.');const u=URL.createObjectURL(file),v=document.createElement('video');v.src=u;v.playsInline=true;v.preload='auto';try{await new Promise((ok,no)=>{v.onloadedmetadata=ok;v.onerror=()=>no(new Error('This browser cannot decode this video codec.'));v.load();});if(!v.captureStream)throw new Error('This browser cannot capture video. Try current Chrome or Edge.');const stream=v.captureStream(),types=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'],mime=types.find(t=>MediaRecorder.isTypeSupported(t));if(!mime)throw new Error('No supported WebM MediaRecorder format was found.');const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2500000}),chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};const stopped=new Promise((ok,no)=>{rec.onstop=ok;rec.onerror=()=>no(new Error('Video recording failed. Try a shorter clip.'));});rec.start(400);message('Re-recording in real time. Keep this tab open until the video ends.','warning');await v.play();await new Promise((ok,no)=>{v.onended=ok;v.onerror=()=>no(new Error('Video playback failed.'));});rec.stop();await stopped;stream.getTracks().forEach(t=>t.stop());return [{name:stem(file.name)+'.webm',blob:new Blob(chunks,{type:'video/webm'})}];}finally{v.pause();URL.revokeObjectURL(u);}}
// PDF: pdf-lib creation/merge/split, PDF.js render/text
async function pdfLib(){await loadScript('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js');if(!window.PDFLib)throw new Error('PDF library failed to initialise.');return window.PDFLib;}
async function pdfEngine(fs,action){const P=await pdfLib(),D=P.PDFDocument;if(action==='images-pdf'){const d=await D.create();for(const f of fs){const a=await f.arrayBuffer();let im;if(f.type==='image/png'||/\.png$/i.test(f.name))im=await d.embedPng(a);else if(f.type==='image/jpeg'||/\.jpe?g$/i.test(f.name))im=await d.embedJpg(a);else throw new Error('Images to PDF supports PNG and JPG/JPEG.');const p=d.addPage([im.width,im.height]);p.drawImage(im,{x:0,y:0,width:im.width,height:im.height});}return [{name:'images-to-pdf.pdf',blob:new Blob([await d.save()],{type:'application/pdf'})}];}const list=fs.filter(f=>f.type==='application/pdf'||/\.pdf$/i.test(f.name));if(!list.length)throw new Error('Choose at least one PDF.');if(action==='merge'){if(list.length<2)throw new Error('Select two or more PDFs to merge.');const d=await D.create();for(const f of list){const s=await D.load(await f.arrayBuffer()),pages=await d.copyPages(s,s.getPageIndices());pages.forEach(p=>d.addPage(p));}return [{name:'merged.pdf',blob:new Blob([await d.save()],{type:'application/pdf'})}];}if(action==='split'){const out=[];for(const f of list){const s=await D.load(await f.arrayBuffer());for(let i=0;i<s.getPageCount();i++){const d=await D.create(),[p]=await d.copyPages(s,[i]);d.addPage(p);out.push({name:stem(f.name)+'-page-'+(i+1)+'.pdf',blob:new Blob([await d.save()],{type:'application/pdf'})});}}return out;}await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');if(!window.pdfjsLib)throw new Error('PDF.js failed to load.');pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const out=[];for(const f of list){const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise;if(action==='text'){let t='';for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i),c=await p.getTextContent();t+='\n--- Page '+i+' ---\n'+c.items.map(x=>x.str).join(' ')+'\n';}out.push({name:stem(f.name)+'.txt',blob:new Blob([t],{type:'text/plain;charset=utf-8'})});}else{const ff=await loadModule('https://esm.sh/fflate@0.8.4'),files={};for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i),vp=p.getViewport({scale:1.4}),c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;files['page-'+i+'.png']=new Uint8Array(await (await toBlob(c,'image/png')).arrayBuffer());}out.push({name:stem(f.name)+'-pages.zip',blob:new Blob([ff.zipSync(files)],{type:'application/zip'})});}}return out;}
// Documents: plain text/HTML/Markdown and DOCX extraction
async function documentEngine(f,action){
 if(action==='docx-html'||action==='docx-txt'){
  await loadScript('https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js');
  if(!window.mammoth)throw new Error('DOCX reading engine failed to load.');
  const arrayBuffer=await f.arrayBuffer();
  if(action==='docx-html'){
   const result=await mammoth.convertToHtml({arrayBuffer});
   return [{name:stem(f.name)+'.html',blob:new Blob([result.value],{type:'text/html;charset=utf-8'})}];
  }
  const result=await mammoth.extractRawText({arrayBuffer});
  return [{name:stem(f.name)+'.txt',blob:new Blob([result.value],{type:'text/plain;charset=utf-8'})}];
 }
 const text=await f.text();
 if(action==='txt-html'){
  const html='<!doctype html><meta charset="utf-8"><article style="font:16px/1.7 system-ui;max-width:780px;margin:40px auto;white-space:pre-wrap">'+esc(text)+'</article>';
  return [{name:stem(f.name)+'.html',blob:new Blob([html],{type:'text/html;charset=utf-8'})}];
 }
 if(action==='html-txt'){
  const doc=new DOMParser().parseFromString(text,'text/html');
  return [{name:stem(f.name)+'.txt',blob:new Blob([doc.body.innerText||doc.body.textContent||''],{type:'text/plain;charset=utf-8'})}];
 }
 if(action==='md-html'){
  const html=esc(text).replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h1>$1</h1>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>').replace(/\n/g,'<br>');
  return [{name:stem(f.name)+'.html',blob:new Blob(['<!doctype html><meta charset="utf-8"><main>'+html+'</main>'],{type:'text/html;charset=utf-8'})}];
 }
 throw new Error('Unsupported document action.');
}
// Data: CSV/TSV, JSON, XML and YAML
function parseTable(t,delim){const rows=[];let row=[],cell='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'&&t[i+1]==='"'){cell+='"';i++;}else if(c==='"')q=false;else cell+=c;}else if(c==='"')q=true;else if(c===delim){row.push(cell);cell='';}else if(c==='\n'){row.push(cell.replace(/\r$/,''));rows.push(row);row=[];cell='';}else cell+=c;}if(cell.length||row.length){row.push(cell.replace(/\r$/,''));rows.push(row);}return rows.filter(r=>r.some(v=>v.length));}
function csvCell(v,delim=','){const s=typeof v==='object'&&v!==null?JSON.stringify(v):String(v??'');return (s.includes('"')||s.includes('\n')||s.includes('\r')||s.includes(delim))?'"'+s.replace(/"/g,'""')+'"':s;}
function tableObjects(rows){if(!rows.length)throw new Error('The table is empty.');return rows.slice(1).map(r=>Object.fromEntries(rows[0].map((h,i)=>[h,r[i]??''])));}
function objectsCsv(data,delim=','){if(!Array.isArray(data)||!data.length||typeof data[0]!=='object'||data[0]===null)throw new Error('JSON to CSV requires an array of objects.');const heads=Array.from(new Set(data.flatMap(x=>Object.keys(x))));return [heads.map(x=>csvCell(x,delim)).join(delim),...data.map(o=>heads.map(h=>csvCell(o[h],delim)).join(delim))].join('\n');}
function xmlObj(el){const attrs=el.attributes?.length?{'@attributes':Object.fromEntries(Array.from(el.attributes).map(a=>[a.name,a.value]))}:{};const children=Array.from(el.children||[]);if(!children.length){const v=el.textContent.trim();return Object.keys(attrs).length?{...attrs,'#text':v}:v;}for(const ch of children){const v=xmlObj(ch);if(Object.hasOwn(attrs,ch.tagName)){if(!Array.isArray(attrs[ch.tagName]))attrs[ch.tagName]=[attrs[ch.tagName]];attrs[ch.tagName].push(v);}else attrs[ch.tagName]=v;}return attrs;}
function jsonXml(v,n='root'){const tag=String(n).replace(/[^A-Za-z0-9_.-]/g,'_')||'item';if(Array.isArray(v))return v.map(x=>jsonXml(x,'item')).join('');if(v&&typeof v==='object')return '<'+tag+'>'+Object.entries(v).map(([k,x])=>jsonXml(x,k)).join('')+'</'+tag+'>';return '<'+tag+'>'+esc(v??'')+'</'+tag+'>';}
async function dataEngine(f,a){const t=await f.text();let out,ext,mime='text/plain;charset=utf-8';if(a==='csv-json'){out=JSON.stringify(tableObjects(parseTable(t,',')),null,2);ext='json';mime='application/json';}else if(a==='tsv-csv'){out=parseTable(t,'\t').map(r=>r.map(v=>csvCell(v,',')).join(',')).join('\n');ext='csv';mime='text/csv';}else if(a==='csv-tsv'){out=parseTable(t,',').map(r=>r.map(v=>csvCell(v,'\t')).join('\t')).join('\n');ext='tsv';mime='text/tab-separated-values';}else if(a==='json-csv'){let d;try{d=JSON.parse(t);}catch(_){throw new Error('The file is not valid JSON.');}out=objectsCsv(d);ext='csv';mime='text/csv';}else if(a==='xml-json'){const d=new DOMParser().parseFromString(t,'application/xml');if(d.querySelector('parsererror'))throw new Error('XML parsing failed.');out=JSON.stringify({[d.documentElement.tagName]:xmlObj(d.documentElement)},null,2);ext='json';mime='application/json';}else if(a==='json-xml'){let d;try{d=JSON.parse(t);}catch(_){throw new Error('The file is not valid JSON.');}out='<?xml version="1.0" encoding="UTF-8"?>\n'+jsonXml(d);ext='xml';mime='application/xml';}else{const y=await loadModule('https://esm.sh/js-yaml@5.5.1');if(a==='yaml-json'){out=JSON.stringify(y.load(t),null,2);ext='json';mime='application/json';}else{let d;try{d=JSON.parse(t);}catch(_){throw new Error('The file is not valid JSON.');}out=y.dump(d);ext='yaml';mime='text/yaml';}}return [{name:stem(f.name)+'.'+ext,blob:new Blob([out],{type:mime})}];}
// Archive: ZIP and GZIP using fflate
async function archiveEngine(fs,action){
 const z=await loadModule('https://esm.sh/fflate@0.8.4');
 if(action==='zip'){
  if(!fs.length)throw new Error('Choose files to add to the ZIP archive.');
  const entries={};
  for(const file of fs){
   const name=file.name.split('/').pop();
   if(entries[name])throw new Error('Two selected files have the same name. Rename one file before creating the ZIP.');
   entries[name]=new Uint8Array(await file.arrayBuffer());
  }
  return [{name:'converthub-archive.zip',blob:new Blob([z.zipSync(entries,{level:6})],{type:'application/zip'})}];
 }
 if(action==='unzip'){
  const outputs=[];
  for(const file of fs){
   const entries=z.unzipSync(new Uint8Array(await file.arrayBuffer()));
   const items=Object.entries(entries);
   if(!items.length)throw new Error(file.name+' contains no files.');
   for(const [entryName,data] of items){
    const base=entryName.split('/').pop()||'extracted-file';
    outputs.push({name:stem(file.name)+'-'+base,blob:new Blob([data])});
   }
  }
  return outputs;
 }
 if(action==='gzip'){
  const outputs=[];
  for(const file of fs)outputs.push({name:file.name+'.gz',blob:new Blob([z.gzipSync(new Uint8Array(await file.arrayBuffer()))],{type:'application/gzip'})});
  return outputs;
 }
 if(action==='gunzip'){
  const outputs=[];
  for(const file of fs){
   const name=file.name.replace(/\.gz(ip)?$/i,'')||'decompressed-file';
   outputs.push({name,blob:new Blob([z.gunzipSync(new Uint8Array(await file.arrayBuffer()))])});
  }
  return outputs;
 }
 throw new Error('Unsupported archive action.');
}
// 3D: Three.js loaders and exporters
async function modelEngine(file,action){
 const base='https://cdn.jsdelivr.net/npm/three@0.187.0/';
 const THREE=await loadModule(base+'build/three.module.js');
 const modules=await Promise.all(['loaders/GLTFLoader.js','loaders/OBJLoader.js','loaders/STLLoader.js','loaders/PLYLoader.js','exporters/GLTFExporter.js','exporters/OBJExporter.js','exporters/STLExporter.js'].map(p=>loadModule(base+'examples/jsm/'+p)));
 const [GLTF,OBJ,STL,PLY,GLTFExport,OBJExport,STLExport]=modules;
 const ext=file.name.split('.').pop().toLowerCase(),buffer=await file.arrayBuffer(),group=new THREE.Group();
 if(ext==='glb'){
  const parsed=await new GLTF.GLTFLoader().parseAsync(buffer,'');
  group.add(parsed.scene);
 }else if(ext==='obj'){
  group.add(new OBJ.OBJLoader().parse(new TextDecoder().decode(buffer)));
 }else{
  let geometry;
  if(ext==='stl')geometry=new STL.STLLoader().parse(buffer);
  else if(ext==='ply')geometry=new PLY.PLYLoader().parse(buffer);
  else throw new Error('Supported inputs: GLB, OBJ, STL and PLY. GLTF files with separate texture or BIN files are not included in this first browser engine.');
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:0xc7d9ef,roughness:.7,side:THREE.DoubleSide})));
 }
 if(!group.children.length)throw new Error('No mesh was detected in this file.');
 if(action==='glb'){
  const data=await new GLTFExport.GLTFExporter().parseAsync(group,{binary:true});
  return [{name:stem(file.name)+'.glb',blob:new Blob([data],{type:'model/gltf-binary'})}];
 }
 if(action==='obj')return [{name:stem(file.name)+'.obj',blob:new Blob([new OBJExport.OBJExporter().parse(group)],{type:'text/plain'})}];
 return [{name:stem(file.name)+'.stl',blob:new Blob([new STLExport.STLExporter().parse(group,{binary:true})],{type:'model/stl'})}];
}
// 2D to 3D relief: raster luminance to binary STL triangles
function reliefStl(canvas){
 const W=96,H=96,baseZ=-1.2,minTopZ=.12;
 const temp=document.createElement('canvas');temp.width=W;temp.height=H;
 temp.getContext('2d').drawImage(canvas,0,0,W,H);
 const pixels=temp.getContext('2d',{willReadFrequently:true}).getImageData(0,0,W,H).data;
 const heights=new Float32Array(W*H);
 for(let i=0;i<heights.length;i++){
  const k=i*4,alpha=pixels[k+3]/255;
  const luminance=(pixels[k]*.2126+pixels[k+1]*.7152+pixels[k+2]*.0722)/255;
  heights[i]=minTopZ+Math.max(0,(luminance*alpha-.06)*7);
 }
 const topTriangles=(W-1)*(H-1)*2;
 const sideSegments=2*(W-1)+2*(H-1);
 const triangleCount=topTriangles+sideSegments*2+2;
 const buffer=new ArrayBuffer(84+triangleCount*50),view=new DataView(buffer);
 const header=new TextEncoder().encode('GeneArt ConvertHub closed height relief solid');
 header.forEach((byte,index)=>view.setUint8(index,byte));
 view.setUint32(80,triangleCount,true);
 let offset=84;
 const point=(x,y,z)=>[x-W/2,y-H/2,z];
 const top=(x,y)=>point(x,y,heights[y*W+x]);
 const bottom=(x,y)=>point(x,y,baseZ);
 const triangle=(a,b,c)=>{
  const u=b.map((value,i)=>value-a[i]),v=c.map((value,i)=>value-a[i]);
  const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  const length=Math.hypot(...normal)||1;
  normal.forEach(value=>{view.setFloat32(offset,value/length,true);offset+=4;});
  [a,b,c].forEach(vertex=>vertex.forEach(value=>{view.setFloat32(offset,value,true);offset+=4;}));
  view.setUint16(offset,0,true);offset+=2;
 };
 // Raised top surface.
 for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){
  const a=top(x,y),b=top(x+1,y),c=top(x,y+1),d=top(x+1,y+1);
  triangle(a,c,b);triangle(b,c,d);
 }
 // Four vertical walls close the edge of the height field.
 for(let x=0;x<W-1;x++){
  triangle(top(x,0),top(x+1,0),bottom(x+1,0));
  triangle(top(x,0),bottom(x+1,0),bottom(x,0));
  triangle(top(x+1,H-1),top(x,H-1),bottom(x,H-1));
  triangle(top(x+1,H-1),bottom(x,H-1),bottom(x+1,H-1));
 }
 for(let y=0;y<H-1;y++){
  triangle(top(0,y+1),top(0,y),bottom(0,y));
  triangle(top(0,y+1),bottom(0,y),bottom(0,y+1));
  triangle(top(W-1,y),top(W-1,y+1),bottom(W-1,y+1));
  triangle(top(W-1,y),bottom(W-1,y+1),bottom(W-1,y));
 }
 // Flat bottom cap.
 const b00=bottom(0,0),b10=bottom(W-1,0),b11=bottom(W-1,H-1),b01=bottom(0,H-1);
 triangle(b00,b11,b10);triangle(b00,b01,b11);
 return new Blob([buffer],{type:'model/stl'});
}
async function reliefEngine(f,a){let c;if(a==='text-stl'){const t=$('#textInput').value.trim();if(!t)throw new Error('Enter text before generating the 3D relief.');c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,512,256);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='bold 76px Arial';x.fillText(t.slice(0,18),256,128,480);}else{if(!f)throw new Error('Choose an image or SVG first.');c=await imageCanvas(f);}return [{name:(a==='text-stl'?'text':stem(f.name))+'-relief.stl',blob:reliefStl(c)}];}
// Vector: SVG raster/minify and basic geographic point/line formats
async function vectorEngine(f,a){const t=await f.text();if(a==='svg-minify')return [{name:stem(f.name)+'.min.svg',blob:new Blob([t.replace(/<!--[\s\S]*?-->/g,'').replace(/>\s+</g,'><').replace(/\s{2,}/g,' ').trim()],{type:'image/svg+xml'})}];if(a==='svg-png'){const url=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'}));try{const im=await new Promise((ok,no)=>{const x=new Image();x.onload=()=>ok(x);x.onerror=()=>no(new Error('SVG could not be rendered.'));x.src=url;});const c=document.createElement('canvas');c.width=im.naturalWidth||1024;c.height=im.naturalHeight||1024;c.getContext('2d').drawImage(im,0,0);return [{name:stem(f.name)+'.png',blob:await toBlob(c,'image/png')}];}finally{URL.revokeObjectURL(url);}}if(a==='geojson-csv'){let d;try{d=JSON.parse(t);}catch(_){throw new Error('Invalid GeoJSON.');}const fs=d.type==='FeatureCollection'?d.features:[d],rows=[['type','longitude','latitude','properties']];fs.forEach(x=>{if(x.geometry?.type==='Point')rows.push(['Point',x.geometry.coordinates[0],x.geometry.coordinates[1],JSON.stringify(x.properties||{})]);});if(rows.length===1)throw new Error('This first GeoJSON to CSV route supports Point features only.');const csv=rows.map(r=>r.map(v=>csvCell(v,',')).join(',')).join('\n');return [{name:stem(f.name)+'.csv',blob:new Blob([csv],{type:'text/csv'})}];}if(a==='kml-geojson'){const d=new DOMParser().parseFromString(t,'application/xml');if(d.querySelector('parsererror'))throw new Error('KML could not be parsed.');const features=[];d.querySelectorAll('Placemark').forEach(p=>{const n=p.querySelector('name')?.textContent||'',point=p.querySelector('Point coordinates'),line=p.querySelector('LineString coordinates'),node=point||line;if(!node)return;const coords=node.textContent.trim().split(/\s+/).map(s=>s.split(',').slice(0,2).map(Number));features.push({type:'Feature',properties:{name:n},geometry:{type:point?'Point':'LineString',coordinates:point?coords[0]:coords}});});return [{name:stem(f.name)+'.geojson',blob:new Blob([JSON.stringify({type:'FeatureCollection',features},null,2)],{type:'application/geo+json'})}];}if(a==='geojson-kml'){let d;try{d=JSON.parse(t);}catch(_){throw new Error('Invalid GeoJSON.');}const fs=d.type==='FeatureCollection'?d.features:[d],marks=fs.map(f=>{const g=f.geometry;if(!g)return '';const coords=g.type==='Point'?[g.coordinates]:g.type==='LineString'?g.coordinates:null;if(!coords)return '';const c=coords.map(x=>x[0]+','+x[1]+',0').join(' ');return '<Placemark><name>'+esc(f.properties?.name||'Feature')+'</name><'+(g.type==='Point'?'Point><coordinates>'+c+'</coordinates></Point>':'LineString><coordinates>'+c+'</coordinates></LineString>')+'</Placemark>';}).join('');return [{name:stem(f.name)+'.kml',blob:new Blob(['<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>'+marks+'</Document></kml>'],{type:'application/vnd.google-earth.kml+xml'})}];}throw new Error('Unsupported vector action.');}
document.addEventListener('DOMContentLoaded',()=>{const root=$('[data-tool]');if(!root)return;const id=root.dataset.tool,c=CFG[id];if(!c){root.textContent='Unknown ConvertHub studio.';return;}buildUI(root,id,c);});
})();