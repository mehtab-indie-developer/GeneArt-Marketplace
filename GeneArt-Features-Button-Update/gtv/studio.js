(()=>{'use strict';
const $=s=>document.querySelector(s),input=$('#gtvFiles'),player=$('#gtvPlayer'),playlist=$('#gtvPlaylist'),status=$('#gtvStatus');
let items=[],active=-1,urls=[];
const say=t=>status.textContent=t;
const fmt=bytes=>bytes<1024*1024?(bytes/1024).toFixed(0)+' KB':(bytes/1024/1024).toFixed(1)+' MB';
function clearUrls(){urls.forEach(url=>URL.revokeObjectURL(url));urls=[]}
function render(){
 playlist.innerHTML='';$('#gtvCount').textContent=items.length+' VIDEOS';
 if(!items.length){playlist.innerHTML='<div class="studio-hint">Your imported videos will appear here.</div>';return}
 items.forEach((item,i)=>{const b=document.createElement('button');b.type='button';b.className='gtv-track'+(i===active?' active':'');b.innerHTML='<span>'+(i+1).toString().padStart(2,'0')+'</span><strong></strong><small></small>';b.querySelector('strong').textContent=item.file.name;b.querySelector('small').textContent=fmt(item.file.size);b.addEventListener('click',()=>play(i));playlist.appendChild(b)});
}
function play(index){if(index<0||index>=items.length)return;active=index;player.src=items[index].url;player.load();player.play().catch(()=>say('Press Play in the video controls to begin playback.'));$('#gtvNowTitle').textContent=items[index].file.name;$('#gtvNowMeta').textContent=fmt(items[index].file.size)+' · Local device file';$('#gtvDownload').disabled=false;render();say('Playing from your local playlist.')}
input.addEventListener('change',e=>{
 const files=Array.from(e.target.files||[]).filter(f=>f.type.startsWith('video/'));
 files.forEach(file=>{const url=URL.createObjectURL(file);urls.push(url);items.push({file,url})});
 if(!items.length)say('Choose video files in a browser-supported format.');
 else{render();if(active<0)play(0);else say(files.length+' video(s) added to the playlist.')}
 input.value='';
});
$('#gtvPrevious').addEventListener('click',()=>play(Math.max(0,active-1)));
$('#gtvNext').addEventListener('click',()=>play(Math.min(items.length-1,active+1)));
player.addEventListener('ended',()=>{if(active<items.length-1)play(active+1)});
$('#gtvDownload').addEventListener('click',()=>{const item=items[active];if(!item)return;const a=document.createElement('a');a.href=item.url;a.download=item.file.name;a.click();say('Original video download started.')});
$('#gtvFullscreen').addEventListener('click',()=>{if(player.requestFullscreen)player.requestFullscreen().catch(()=>{});else if(player.webkitEnterFullscreen)player.webkitEnterFullscreen()});
$('#gtvClear').addEventListener('click',()=>{player.pause();player.removeAttribute('src');player.load();items=[];active=-1;clearUrls();$('#gtvNowTitle').textContent='Choose a video to begin';$('#gtvNowMeta').textContent='Your videos stay on this device.';$('#gtvDownload').disabled=true;render();say('Playlist cleared.')});
window.addEventListener('beforeunload',clearUrls);render();
})();