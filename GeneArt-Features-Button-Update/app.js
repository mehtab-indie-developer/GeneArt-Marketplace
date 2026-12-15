/* Public catalogue cleanup: only real listings remain; demo test-feed content removed. */
/* ==========================================================
   GENEART MARKETPLACE — STABLE FRONT-END
   Edit CATEGORIES and ASSETS below to customize the library.
   No framework, package installation or build command needed.
   ========================================================== */

'use strict';

const CATEGORIES = [
  { name: 'Textures & Materials', image: 'assets/categories/textures-materials.webp', mark: 'TX' },
  { name: '3D Models', image: 'assets/categories/3d-models.webp', mark: '3D' },
  { name: 'Audio', image: 'assets/categories/sound.webp', mark: 'AU' },
  { name: 'VRoid / VRM', image: 'assets/categories/vroid-vrm.webp', mark: 'VR' },
  { name: 'Apps & Games', image: 'assets/categories/apps-games.webp', mark: 'GM' },
  { name: 'Tools', image: 'assets/categories/tools.webp', mark: 'TL' },
  { name: 'Art', image: 'assets/categories/art.webp', mark: 'AR' },
  { name: 'VFX', image: 'assets/categories/vfx.webp', mark: 'FX' },
  { name: 'Animation', image: 'assets/categories/animation.webp', mark: 'AM' },
];

const FEATURE_ITEMS = [
  { id: 'artora', name: 'Artora Beta Version', detail: 'Professional Image Editor', image: 'assets/features/cards/artora.svg?v=20261212-neon-brand-05', number: '01' },
  { id: 'converthub', name: 'ConvertHub', detail: 'File Conversion', image: 'assets/features/cards/converthub.webp', number: '02' },
  { id: 'vibeedit', name: 'VibeEdit Beta Version', detail: 'Video Editing', image: 'assets/features/cards/vibeedit.webp', number: '03' },
  { id: 'gtv', name: 'GTV Beta Version', detail: 'Video Sharing & Discovery · Free on Web', image: 'assets/features/cards/gtv.webp', number: '04' },
  { id: '3d-clone-studio', name: '3D Clone Studio', detail: '3D Model Cloning & Texture Studio', image: 'assets/features/cards/3d-clone-studio.svg', number: '05' }
];

function orbitHudSvg(width, height, body) {
  const defs = '<defs>' +
    '<linearGradient id="oh-panel" x2="0" y2="1"><stop stop-color="#1b3853"/><stop offset="1" stop-color="#091624"/></linearGradient>' +
    '<linearGradient id="oh-cyan" x2="1"><stop stop-color="#a4f5ff"/><stop offset=".55" stop-color="#36c9e7"/><stop offset="1" stop-color="#4b7fe0"/></linearGradient>' +
    '<linearGradient id="oh-violet" x2="1"><stop stop-color="#dfafff"/><stop offset="1" stop-color="#825de0"/></linearGradient>' +
    '<linearGradient id="oh-gold" x2="1"><stop stop-color="#ffe8ac"/><stop offset="1" stop-color="#c58b42"/></linearGradient>' +
    '<linearGradient id="oh-health" x2="1"><stop stop-color="#ff8ba4"/><stop offset="1" stop-color="#d44a68"/></linearGradient>' +
    '<linearGradient id="oh-energy" x2="1"><stop stop-color="#a2f8d7"/><stop offset="1" stop-color="#20b9a3"/></linearGradient>' +
    '<filter id="oh-glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '</defs>';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '">' + defs + body + '</svg>';
}
function orbitHudPanel(x,y,w,h,r) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 16) + '" fill="url(#oh-panel)" stroke="#65d7eb" stroke-opacity=".62" stroke-width="2"/><path d="M' + (x+18) + ' ' + (y+2) + 'H' + (x+w-22) + '" stroke="#b6f7ff" stroke-opacity=".58" stroke-width="2"/>';
}
function orbitHudText(x,y,label,size,color,weight,spacing) {
  return '<text x="' + x + '" y="' + y + '" fill="' + (color || '#e5faff') + '" font-family="Arial,sans-serif" font-size="' + (size || 16) + '" font-weight="' + (weight || 700) + '" letter-spacing="' + (spacing || 1) + '">' + label + '</text>';
}
function orbitHudBar(x,y,w,h,ratio,gradient) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.round(h/2) + '" fill="#1b3449"/><rect x="' + x + '" y="' + y + '" width="' + Math.round(w*ratio) + '" height="' + h + '" rx="' + Math.round(h/2) + '" fill="url(#' + gradient + ')"/>';
}
function buildOrbitHudComponents() {
  const items = [];
  items.push({name:'01-hud-frame',width:1600,height:900,body:
    '<rect x="18" y="18" width="1564" height="864" rx="24" fill="none" stroke="#72e5f2" stroke-width="3"/><path d="M18 165h230l38 38M1582 165h-230l-38 38M18 735h230l38-38M1582 735h-230l-38-38" fill="none" stroke="url(#oh-cyan)" stroke-width="4"/>' +
    orbitHudPanel(48,42,460,112,16)+orbitHudText(80,88,'ORBIT / TACTICAL SYSTEM',20,'#a4f2fb',800,2)+orbitHudText(80,124,'MISSION 07 / SECTOR E-12',12,'#86aabd',700,2)+
    orbitHudPanel(1090,42,460,112,16)+orbitHudText(1122,88,'SCORE 084,920',23,'#fff',800,1)+orbitHudText(1122,124,'PLATINUM RANK / LV 42',12,'#9bbbd0',700,2)+
    orbitHudPanel(48,735,430,115,16)+orbitHudText(80,778,'VITAL SYSTEMS',13,'#9ce7f1',800,2)+orbitHudBar(80,795,345,13,.84,'oh-health')+orbitHudBar(80,820,345,8,.72,'oh-energy')+
    orbitHudPanel(1190,705,360,145,16)+orbitHudText(1220,748,'OBJECTIVES',13,'#9ce7f1',800,2)+orbitHudText(1220,783,'01 Reach the beacon',15,'#e5faff',700,0)+orbitHudText(1220,813,'02 Recover the core',15,'#a7c2d2',600,0)
  });
  items.push({name:'02-player-profile-card',width:700,height:320,body:
    orbitHudPanel(12,12,676,296,22)+'<circle cx="138" cy="148" r="92" fill="#091b2b" stroke="url(#oh-cyan)" stroke-width="5"/><circle cx="138" cy="148" r="72" fill="#173d55"/><path d="M83 188q55-95 110 0v34H83z" fill="#61cadc"/><circle cx="138" cy="117" r="30" fill="#f2c6d7"/><path d="M109 113q32-54 59-4l-7-24-43-2z" fill="#272346"/><circle cx="202" cy="219" r="14" fill="url(#oh-gold)" stroke="#0b1928" stroke-width="4"/>'+
    orbitHudText(275,88,'PLAYER PROFILE',14,'#8bc8d9',800,2)+orbitHudText(275,137,'NOVA / 07',34,'#f3fbff',800,1)+orbitHudText(275,171,'SCOUT CLASS / LEVEL 42',14,'#9fbccd',700,1)+orbitHudBar(275,195,350,12,.78,'oh-violet')+orbitHudText(275,248,'XP 18,450 / 24,000',12,'#b9d5e8',600,1)
  });
  items.push({name:'03-vital-status-bars',width:720,height:330,body:
    orbitHudPanel(12,12,696,306,20)+orbitHudText(42,60,'VITAL SYSTEMS',18,'#a6eafa',800,2)+
    ['HP','SH','EN'].map((label,i)=>orbitHudText(42,124+i*64,label,15,['#ff9cac','#9ceaff','#9ef5d9'][i],800,2)+orbitHudBar(110,100+i*64,500,28,[.82,.75,.92][i],['oh-health','oh-cyan','oh-energy'][i])+orbitHudText(625,124+i*64,['82%','75%','92%'][i],13,'#fff',800,0)).join('')
  });
  items.push({name:'04-circular-minimap',width:520,height:520,body:
    '<circle cx="260" cy="260" r="238" fill="#081725" stroke="#65d7eb" stroke-width="5"/><circle cx="260" cy="260" r="205" fill="#102b40" stroke="#4b91b1" stroke-width="2"/><circle cx="260" cy="260" r="148" fill="none" stroke="#5bbad4" stroke-dasharray="7 12"/><circle cx="260" cy="260" r="86" fill="none" stroke="#5bbad4" stroke-opacity=".45"/><path d="M260 32V488M32 260H488M98 98L422 422M422 98L98 422" stroke="#66b6d1" stroke-opacity=".22" stroke-width="2"/><path d="M116 150l70 24 44 50 65-14 61 49-25 88-68 38-89-54-40-68z" fill="#1c5266" stroke="#65d9e9" stroke-width="3"/><path d="M145 310l60-37 55-12 63-73 59-48" fill="none" stroke="#f2c76e" stroke-width="4" stroke-dasharray="10 8"/><circle cx="260" cy="260" r="15" fill="url(#oh-gold)" stroke="#fff3c8" stroke-width="4" filter="url(#oh-glow)"/><circle cx="323" cy="188" r="9" fill="#ff8099"/><circle cx="145" cy="310" r="8" fill="#7ef0dd"/>'+
    orbitHudText(250,64,'N',20,'#c7f8ff',800,2)+orbitHudText(412,265,'E',13,'#8ab4c9',700,1)+orbitHudText(251,474,'S',13,'#8ab4c9',700,1)+orbitHudText(85,265,'W',13,'#8ab4c9',700,1)
  });
  items.push({name:'05-compass-navigation-strip',width:1100,height:210,body:
    orbitHudPanel(12,12,1076,186,18)+orbitHudText(42,68,'NAV',13,'#83bacb',800,2)+orbitHudText(42,125,'024',29,'#e6faff',800,1)+'<path d="M195 52H1035" stroke="#4c8099" stroke-width="2"/>'+
    Array.from({length:19},(_,i)=>{const x=220+i*44;return '<path d="M'+x+' 48v'+(i%4===0?30:16)+'" stroke="#75e1f1" stroke-width="'+(i%4===0?3:1.5)+'"/>'+(i%4===0?orbitHudText(x-10,104,String(i*20).padStart(3,'0'),11,'#a7c6d9',600,1):'');}).join('')+
    '<path d="M640 49l-14 -19h28z" fill="url(#oh-gold)" filter="url(#oh-glow)"/>'+orbitHudText(630,151,'N',13,'#ffe5a6',800,1)+orbitHudText(810,151,'WAYPOINT / 1.4 KM',12,'#8db6cb',700,1)
  });
  items.push({name:'06-inventory-panel',width:1100,height:820,body:
    orbitHudPanel(12,12,1076,796,24)+orbitHudText(48,68,'FIELD INVENTORY',24,'#e8faff',800,2)+orbitHudText(48,103,'OPERATIVE STORAGE / 12 SLOTS',12,'#8caec5',700,2)+
    ['ALL ITEMS','WEAPONS','MATERIALS'].map((label,i)=>'<rect x="'+(48+i*178)+'" y="128" width="160" height="40" rx="9" fill="'+(i===0?'#174158':'#0d1c2b')+'" stroke="'+(i===0?'#55d2e5':'#36536c')+'"/>'+orbitHudText(68+i*178,154,label,11,i===0?'#d0fbff':'#9bb7c9',800,1)).join('')+
    Array.from({length:12},(_,i)=>{const x=48+(i%4)*255,y=192+Math.floor(i/4)*195,c=['#86e8f4','#c69bff','#f2c76f','#86d5b0'][i%4];return '<rect x="'+x+'" y="'+y+'" width="235" height="176" rx="12" fill="#0c1c2b" stroke="#4a7489"/><circle cx="'+(x+117)+'" cy="'+(y+75)+'" r="38" fill="'+c+'" fill-opacity=".12" stroke="'+c+'"/><path d="M'+(x+117)+' '+(y+38)+'l27 37 -27 40 -27 -40z" fill="'+c+'" fill-opacity=".7"/>'+orbitHudText(x+18,y+150,'ITEM '+String(i+1).padStart(2,'0'),11,'#9bb8ca',700,1);}).join('')
  });
  items.push({name:'07-rarity-item-cards',width:1000,height:470,body:
    [0,1,2].map((i)=>{const x=15+i*330,c=['#83e7f2','#c8a1ff','#f1ce7d'][i];return orbitHudPanel(x,12,310,446,18)+'<path d="M'+(x+22)+' 48h266" stroke="'+c+'" stroke-width="4"/><circle cx="'+(x+155)+'" cy="180" r="88" fill="'+c+'" fill-opacity=".09" stroke="'+c+'" stroke-opacity=".65" stroke-width="3"/><path d="M'+(x+155)+' 95l54 84 -54 86 -54 -86z" fill="'+c+'" fill-opacity=".65"/>'+orbitHudText(x+26,318,['PHASE CORE','NOVA SHARD','SOLAR KEY'][i],17,'#f0faff',800,1)+orbitHudText(x+26,352,['EPIC COMPONENT','RARE RESOURCE','LEGENDARY ITEM'][i],11,c,800,2)+orbitHudText(x+26,400,['POWER +24','ENERGY +60','ACCESS LV 07'][i],13,'#a8c6d8',600,1);}).join('')
  });
  items.push({name:'08-quest-objective-panel',width:820,height:620,body:
    orbitHudPanel(12,12,796,596,22)+orbitHudText(48,68,'MISSION LOG',24,'#e8faff',800,2)+orbitHudText(48,103,'ACTIVE OBJECTIVE / MAIN STORY',12,'#8eb0c5',700,2)+
    orbitHudPanel(45,130,730,132,14)+'<circle cx="104" cy="196" r="34" fill="#c9a0ff" fill-opacity=".15" stroke="#c9a0ff" stroke-width="2"/><path d="M104 169l18 27 -18 27 -18 -27z" fill="url(#oh-violet)"/>'+orbitHudText(162,180,'THE LOST SIGNAL',18,'#f4fbff',800,1)+orbitHudText(162,211,'Locate the beacon beyond the northern ridge.',13,'#9ab8cb',500,0)+orbitHudText(162,242,'REWARD / 2,400 XP',11,'#d7bcff',800,1)+orbitHudText(48,312,'MISSION CHECKLIST',13,'#83c3d5',800,2)+
    [['Reach the relay tower','COMPLETE'],['Recover the signal core','IN PROGRESS'],['Return to the outpost','LOCKED']].map((row,i)=>'<circle cx="66" cy="'+(358+i*70)+'" r="12" fill="'+(i===0?'#62e2c2':'#11273a')+'" stroke="'+(i===0?'#62e2c2':'#426b83')+'" stroke-width="2"/>'+orbitHudText(95,363+i*70,row[0],14,i===2?'#69879a':'#d8edf7',600,0)+orbitHudText(625,363+i*70,row[1],10,i===0?'#75e6c6':i===1?'#f0ce83':'#758fa2',800,1)).join('')
  });
  items.push({name:'09-dialogue-message-panel',width:1200,height:390,body:
    orbitHudPanel(12,12,1176,366,22)+'<circle cx="130" cy="194" r="72" fill="#1b3d53" stroke="#72e2f0" stroke-width="3"/><circle cx="130" cy="168" r="25" fill="#f2c7d7"/><path d="M83 238q47-72 94 0" fill="#70bfd1"/><path d="M87 161q43-77 90-5" fill="none" stroke="#30284e" stroke-width="20"/>'+orbitHudText(238,104,'COMMANDER ARA',15,'#8ae7f3',800,2)+orbitHudText(238,155,'We found a signal from the old station.',25,'#f0f9ff',600,0)+orbitHudText(238,197,'It may be the missing navigation core. Check the coordinates',19,'#bdd4e3',500,0)+orbitHudText(238,227,'and stay alert. The area is not secure.',19,'#bdd4e3',500,0)+
    '<rect x="238" y="267" width="390" height="58" rx="10" fill="#16435a" stroke="#69e3f1"/>'+orbitHudText(276,304,'Understood. I am on my way.',15,'#e4fbff',700,0)+orbitHudText(914,312,'ENTER / CONTINUE',11,'#8fb4c8',700,1)
  });
  items.push({name:'10-interaction-button-set',width:900,height:360,body:
    orbitHudPanel(12,12,876,336,20)+orbitHudText(42,66,'INTERACTION BUTTONS',15,'#9cd9e8',800,2)+
    [['CONFIRM','url(#oh-cyan)','#071c2b'],['CANCEL','#172d44','#dbfaff'],['INSPECT','#0c1b2c','#a9c7d8']].map((row,i)=>'<rect x="'+(42+i*280)+'" y="100" width="245" height="72" rx="13" fill="'+row[1]+'" stroke="#74dfef" stroke-width="2"/>'+orbitHudText(90+i*280,144,row[0],16,row[2],800,2)).join('')+
    orbitHudText(42,226,'HOVER / PRESSED STATES',11,'#86aabd',800,2)+
    [0,1,2].map((i)=>'<rect x="'+(42+i*280)+'" y="247" width="245" height="48" rx="9" fill="'+['#2c7c95','#263b56','#16283c'][i]+'" stroke="'+['#a4f5ff','#597e9e','#3f6178'][i]+'"/>').join('')
  });
  items.push({name:'11-skill-ability-slots',width:1000,height:280,body:
    orbitHudPanel(12,12,976,256,18)+orbitHudText(40,57,'QUICK ACCESS / ABILITIES',13,'#9addec',800,2)+
    Array.from({length:5},(_,i)=>{const x=42+i*184,c=['#71def1','#a88aff','#f0cb75','#77dfbf','#f18ea7'][i];return '<rect x="'+x+'" y="82" width="150" height="150" rx="17" fill="#0a1a2b" stroke="'+c+'" stroke-opacity=".8" stroke-width="2"/><circle cx="'+(x+75)+'" cy="150" r="42" fill="'+c+'" fill-opacity=".14" stroke="'+c+'" stroke-opacity=".65"/><path d="M'+(x+75)+' 113l24 37 -24 38 -24 -38z" fill="'+c+'" fill-opacity=".8"/>'+orbitHudText(x+66,218,['Q','E','R','F','G'][i],14,'#d9f5ff',800,1);}).join('')
  });
  items.push({name:'12-crosshair-reticle',width:520,height:520,body:
    '<circle cx="260" cy="260" r="132" fill="none" stroke="#6ce5f3" stroke-opacity=".35" stroke-width="2" stroke-dasharray="5 12"/><circle cx="260" cy="260" r="78" fill="none" stroke="#94ecf4" stroke-width="3"/><circle cx="260" cy="260" r="24" fill="#6ee5f3" fill-opacity=".13" stroke="#a6f5ff" stroke-width="2"/><path d="M260 32v145M260 343v145M32 260h145M343 260h145" stroke="url(#oh-cyan)" stroke-width="5"/><path d="M260 170l-12 22h24zM260 350l-12 -22h24zM170 260l22 -12v24zM350 260l-22 -12v24z" fill="#b9f8ff"/><circle cx="260" cy="260" r="6" fill="#fff" filter="url(#oh-glow)"/>'
  });
  items.push({name:'13-system-notification-stack',width:720,height:520,body:
    orbitHudPanel(12,12,696,496,18)+orbitHudText(42,64,'SYSTEM NOTIFICATIONS',15,'#9addec',800,2)+
    [0,1,2].map((i)=>{const y=94+i*130,c=['#71def1','#f0cb75','#a88aff'][i];return '<rect x="38" y="'+y+'" width="644" height="108" rx="12" fill="#102238" stroke="'+c+'" stroke-opacity=".65"/><rect x="54" y="'+(y+22)+'" width="54" height="54" rx="11" fill="'+c+'" fill-opacity=".14" stroke="'+c+'" stroke-opacity=".65"/><path d="M81 '+(y+28)+'l15 21 -15 21 -15 -21z" fill="'+c+'"/>'+orbitHudText(128,y+42,['NEW OBJECTIVE','SUPPLY CACHE FOUND','SYSTEM UPDATE'][i],15,'#e8f7ff',700,0)+orbitHudText(128,y+70,['A new mission was added to your log.','Rare resources detected nearby.','Interface modules synchronized.'][i],11,'#91adbf',500,0)+orbitHudText(612,y+32,['NOW','02:14','02:02'][i],10,c,700,1);}).join('')
  });
  items.push({name:'14-mobile-touch-controls',width:900,height:540,body:
    orbitHudPanel(12,12,876,516,20)+orbitHudText(42,62,'MOBILE TOUCH CONTROLS',15,'#9ce8f4',800,2)+
    '<circle cx="190" cy="307" r="132" fill="#0b1c2d" stroke="#6fcee0" stroke-width="3"/><circle cx="190" cy="307" r="88" fill="#122d43" stroke="#4b9db9" stroke-width="2"/><circle cx="190" cy="307" r="42" fill="#1e4b64" stroke="#8beaf1" stroke-width="2"/><path d="M190 224v42m0 82v42m-83 -83h42m82 0h42" stroke="#a0eff6" stroke-width="5"/>'+
    [['A',590,205,'#ea8ba6'],['B',725,295,'#f2ca70'],['X',585,390,'#7fdff0'],['Y',725,420,'#a98aff']].map(row=>'<circle cx="'+row[1]+'" cy="'+row[2]+'" r="48" fill="#10243a" stroke="'+row[3]+'" stroke-width="3"/>'+orbitHudText(row[1]-9,row[2]+9,row[0],25,row[3],800,0)).join('')
  });
  items.push({name:'15-loading-progress-panel',width:1000,height:330,body:
    orbitHudPanel(12,12,976,306,20)+orbitHudText(42,65,'MISSION SYNCHRONIZATION',15,'#9ce7f4',800,2)+orbitHudText(42,126,'Loading world data',28,'#eefaff',700,0)+
    '<rect x="42" y="164" width="916" height="20" rx="10" fill="#102940" stroke="#3e718b"/><rect x="42" y="164" width="660" height="20" rx="10" fill="url(#oh-cyan)"/><path d="M52 168h636" stroke="#d9fbff" stroke-opacity=".2" stroke-width="2"/>'+
    orbitHudText(42,230,'72% / SYNCING',12,'#8cb1c8',700,1)+orbitHudText(830,230,'ORBIT SYSTEMS',11,'#9eeaf3',700,1)
  });
  return items.map(item => ({name:item.name,width:item.width,height:item.height,svg:orbitHudSvg(item.width,item.height,item.body)}));
}
const orbitHudComponents = buildOrbitHudComponents();

function geneArtUiXml(value){return String(value??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function geneArtUiSvg(width,height,palette,body,background){
 const [bg,a,b,c]=palette;
 const back=background===false?'':'<rect width="100%" height="100%" fill="url(#ga-ui-bg)"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"><defs><linearGradient id="ga-ui-bg" x2="1" y2="1"><stop stop-color="'+bg+'"/><stop offset="1" stop-color="#070b15"/></linearGradient><linearGradient id="ga-ui-panel" x2="0" y2="1"><stop stop-color="#1b2a40"/><stop offset="1" stop-color="#0a1422"/></linearGradient><filter id="ga-ui-glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+back+body+'</svg>';
}
function geneArtUiText(x,y,label,size,color,weight){
 return '<text x="'+x+'" y="'+y+'" fill="'+(color||'#edf6ff')+'" font-family="Arial,sans-serif" font-size="'+(size||15)+'" font-weight="'+(weight||700)+'" letter-spacing=".7">'+geneArtUiXml(label)+'</text>';
}
function geneArtUiPanel(x,y,w,h,color,r){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||16)+'" fill="url(#ga-ui-panel)" stroke="'+(color||'#5e829c')+'" stroke-opacity=".78" stroke-width="2"/><path d="M'+(x+16)+' '+(y+2)+'H'+(x+w-16)+'" stroke="#fff" stroke-opacity=".12"/>';
}
function geneArtUiBar(x,y,w,h,ratio,color){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+h/2+'" fill="#07111d" stroke="#31445b"/><rect x="'+x+'" y="'+y+'" width="'+Math.round(w*ratio)+'" height="'+h+'" rx="'+h/2+'" fill="'+color+'"/>';
}
function geneArtUiThemeArt(pack,x,y){
 const a=pack.palette[1],b=pack.palette[2],c=pack.palette[3],theme=pack.theme;
 if(theme==='loot')return [0,1,2,3].map((n)=>{const px=x+n%2*180,py=y+Math.floor(n/2)*150,co=[a,b,c,'#d9a6ff'][n];return '<rect x="'+px+'" y="'+py+'" width="156" height="132" rx="13" fill="#091423" stroke="'+co+'"/><path d="M'+(px+78)+' '+(py+20)+'l37 45 -37 45 -37 -45z" fill="'+co+'" fill-opacity=".28" stroke="'+co+'" stroke-width="3"/>'+geneArtUiText(px+18,py+118,['EPIC','RARE','MYTHIC','UNCOMMON'][n],10,'#fff',800);}).join('')+'<rect x="'+(x+385)+'" y="'+(y+15)+'" width="205" height="260" rx="14" fill="#0a1525" stroke="'+a+'"/>'+geneArtUiText(x+408,y+58,'VOID SPEAR',19,'#fff',900)+geneArtUiText(x+408,y+92,'LEGENDARY / LV 42',10,c,800)+geneArtUiBar(x+408,y+130,160,12,.87,a)+geneArtUiText(x+408,y+185,'DAMAGE +184',12,'#dceaff',700);
 if(theme==='shooter')return '<circle cx="'+(x+155)+'" cy="'+(y+145)+'" r="125" fill="#07121f" stroke="'+a+'" stroke-width="3"/><circle cx="'+(x+155)+'" cy="'+(y+145)+'" r="85" fill="none" stroke="'+b+'" stroke-dasharray="6 10"/><circle cx="'+(x+155)+'" cy="'+(y+145)+'" r="42" fill="none" stroke="'+c+'" stroke-width="2"/><path d="M'+(x+155)+' '+(y+2)+'v100m0 86v100m-143-143h100m86 0h100" stroke="'+a+'" stroke-width="4"/>'+geneArtUiText(x+340,y+70,'24 / 180',32,'#fff',900)+geneArtUiText(x+340,y+105,'RIFLE AMMO',11,b,800)+geneArtUiBar(x+340,y+140,200,12,.72,a)+geneArtUiText(x+340,y+215,'ARMOR 86%',14,'#fff',800);
 if(theme==='fantasy')return '<circle cx="'+(x+145)+'" cy="'+(y+145)+'" r="124" fill="#261d1b" stroke="'+c+'" stroke-width="4"/><circle cx="'+(x+145)+'" cy="'+(y+145)+'" r="96" fill="none" stroke="'+a+'" stroke-dasharray="4 8"/><path d="M'+(x+145)+' '+(y+42)+'l49 78 -49 109 -49 -109z" fill="'+b+'" fill-opacity=".3" stroke="'+c+'" stroke-width="3"/>'+geneArtUiPanel(x+330,y+20,280,250,c)+geneArtUiText(x+355,y+65,'THE ASHEN CROWN',16,'#fff0d1',900)+geneArtUiText(x+355,y+115,'Find the lost relic',13,'#f5e4c9',700)+geneArtUiText(x+355,y+145,'beneath the old chapel.',13,'#f5e4c9',700)+geneArtUiBar(x+355,y+195,220,11,.7,a);
 if(theme==='touch')return '<circle cx="'+(x+145)+'" cy="'+(y+145)+'" r="120" fill="#0b1826" stroke="'+a+'" stroke-width="3"/><circle cx="'+(x+145)+'" cy="'+(y+145)+'" r="78" fill="#10273b" stroke="'+b+'" stroke-width="2"/><circle cx="'+(x+145)+'" cy="'+(y+145)+'" r="38" fill="'+a+'" fill-opacity=".24" stroke="'+c+'" stroke-width="3"/>'+['A','B','X','Y'].map((v,i)=>'<circle cx="'+(x+385+i%2*105)+'" cy="'+(y+62+Math.floor(i/2)*110)+'" r="39" fill="#10243a" stroke="'+[a,b,c,a][i]+'" stroke-width="3"/>'+geneArtUiText(x+377+i%2*105,y+70+Math.floor(i/2)*110,v,21,'#fff',900)).join('');
 if(theme==='farm')return [0,1,2].map((n)=>{const px=x+n*190,co=[a,b,c][n];return '<rect x="'+px+'" y="'+(y+28)+'" width="168" height="205" rx="15" fill="#10251f" stroke="'+co+'" stroke-width="2"/><path d="M'+(px+84)+' '+(y+185)+'q-5-72 -42-101q56 2 56 66q22-50 50-43q-12 62-64 82" fill="'+co+'" fill-opacity=".84"/><path d="M'+(px+84)+' '+(y+185)+'v-74" stroke="#d5efc6" stroke-width="4"/>'+geneArtUiText(px+18,y+219,['SUNBERRY','MOON MELON','STAR BLOOM'][n],10,'#f2f6df',800);}).join('');
 if(theme==='dashboard')return geneArtUiPanel(x,y+4,650,240,a)+Array.from({length:8},(_,i)=>'<rect x="'+(x+40+i*72)+'" y="'+(y+198-(i*17%108))+'" width="34" height="'+(i*17%108+25)+'" rx="5" fill="'+(i%2?a:b)+'" fill-opacity=".8"/>').join('')+'<path d="M'+(x+25)+' '+(y+200)+'L'+Array.from({length:8},(_,i)=>(x+57+i*72)+' '+(y+158-Math.sin(i*1.1)*60)).join('L')+'" fill="none" stroke="'+c+'" stroke-width="4"/>'+geneArtUiText(x+24,y+42,'PERFORMANCE ANALYTICS',12,'#fff',900);
 if(theme==='stream')return geneArtUiPanel(x,y+5,435,230,a)+geneArtUiText(x+24,y+42,'LIVE CAMERA FRAME',11,'#b8d7f3',900)+'<rect x="'+(x+28)+'" y="'+(y+60)+'" width="378" height="155" rx="10" fill="#090f1b" stroke="'+c+'" stroke-width="3"/>'+geneArtUiPanel(x+465,y+5,250,230,c)+geneArtUiText(x+490,y+42,'LIVE CHAT',11,'#b8d7f3',900)+['NOVA: hello!','WELCOME BACK','GG / LETS GO'].map((v,i)=>geneArtUiText(x+490,y+100+i*40,v,11,i===1?c:'#eef6ff',700)).join('');
 if(theme==='health')return '<circle cx="'+(x+140)+'" cy="'+(y+140)+'" r="116" fill="none" stroke="#1a3547" stroke-width="23"/><circle cx="'+(x+140)+'" cy="'+(y+140)+'" r="116" fill="none" stroke="'+a+'" stroke-width="23" stroke-dasharray="500 730" transform="rotate(-90 '+(x+140)+' '+(y+140)+')"/>'+geneArtUiText(x+106,y+155,'82',38,'#fff',900)+'<path d="M'+(x+310)+' '+(y+148)+'h53l24-45 31 90 28-58 20 13h145" fill="none" stroke="'+c+'" stroke-width="5"/>'+geneArtUiText(x+310,y+64,'HEART RATE / LIVE',11,'#b8d7f3',900);
 return '<circle cx="'+(x+340)+'" cy="'+(y+140)+'" r="130" fill="#081827" stroke="'+a+'" stroke-width="3"/><circle cx="'+(x+340)+'" cy="'+(y+140)+'" r="82" fill="none" stroke="'+b+'" stroke-dasharray="4 10"/><path d="M'+(x+25)+' '+(y+140)+'H'+(x+650)+'" stroke="'+c+'" stroke-dasharray="6 12"/>'+Array.from({length:16},(_,i)=>'<circle cx="'+(x+75+i*35)+'" cy="'+(y+45+(i*43%185))+'" r="'+(i%4===0?6:3)+'" fill="'+(i%2?a:b)+'"/>').join('')+geneArtUiText(x+610,y+78,'FLEET 07',13,'#fff',900);
}
function geneArtUiPreviewSvg(pack,slide){
 const [bg,a,b,c]=pack.palette;
 const header='<rect x="42" y="34" width="1316" height="72" rx="14" fill="#0b1422" stroke="'+a+'" stroke-opacity=".6"/>'+geneArtUiText(75,78,'GENEART / FREE UI COLLECTION',14,'#a9bfd5',900)+geneArtUiText(1080,78,'SVG / PNG / JPG',13,c,900);
 const heading=geneArtUiText(58,170,pack.name.toUpperCase(),27,'#f4f8ff',900)+geneArtUiText(60,204,pack.subtitle.toUpperCase(),11,b,800);
 let body='';
 if(slide===0){
  body=geneArtUiPanel(48,232,900,522,a,22)+geneArtUiText(80,280,pack.heroTitle.toUpperCase(),13,'#dbeaff',900)+geneArtUiThemeArt(pack,90,310)+geneArtUiPanel(980,232,370,235,b,18)+geneArtUiText(1010,273,'SYSTEM STATUS',12,'#a9bfd5',900)+['PLAYER / LEVEL 42','MISSION / ACTIVE','SYNC / ONLINE','PROFILE / VERIFIED'].map((v,i)=>geneArtUiText(1010,325+i*36,v,11,i===1?c:'#e7f1ff',800)).join('')+geneArtUiPanel(980,492,370,262,c,18)+geneArtUiText(1010,535,'QUICK CONTROLS',12,'#a9bfd5',900)+['ACTION / CONFIRM','NAVIGATION / MAP','INVENTORY / OPEN','SETTINGS / SYSTEM'].map((v,i)=>'<rect x="1010" y="'+(562+i*39)+'" width="305" height="28" rx="6" fill="#102038" stroke="'+a+'" stroke-opacity=".55"/>'+geneArtUiText(1025,581+i*39,v,10,'#e5efff',800)).join('');
 }else if(slide===1){
  body=geneArtUiText(60,264,'COMPONENT PREVIEW / 32 SEPARATE EDITABLE UI ELEMENTS',12,b,900)+pack.modules.map((m,i)=>{const x=48+(i%3)*444,y=290+Math.floor(i/3)*220;return geneArtUiPanel(x,y,420,192,[a,b,c][i%3],15)+geneArtUiText(x+22,y+39,String(i+1).padStart(2,'0')+' / '+m.toUpperCase(),11,'#f0f6ff',900)+'<rect x="'+(x+24)+'" y="'+(y+58)+'" width="370" height="96" rx="10" fill="#081321" stroke="#2e435b"/>'+Array.from({length:4},(_,j)=>'<rect x="'+(x+42+j*86)+'" y="'+(y+77+(j%2)*12)+'" width="66" height="56" rx="8" fill="'+[a,b,c][j%3]+'" fill-opacity=".28" stroke="'+[a,b,c][j%3]+'"/>').join('')+geneArtUiText(x+24,y+180,'EDITABLE VECTOR COMPONENT',9,'#8ea8c5',800);}).join('');
 }else{
  body=geneArtUiText(60,264,'RESPONSIVE / DESKTOP + MOBILE PREVIEW',12,b,900)+geneArtUiPanel(82,292,500,474,a,26)+'<rect x="105" y="315" width="454" height="428" rx="18" fill="#07111e" stroke="'+b+'"/>'+geneArtUiText(136,362,pack.heroTitle.toUpperCase(),12,'#fff',900)+geneArtUiThemeArt(pack,125,390)+geneArtUiPanel(660,292,286,474,c,24)+'<rect x="680" y="315" width="246" height="428" rx="18" fill="#07111e" stroke="'+a+'"/>'+geneArtUiText(706,362,'QUICK PANEL',12,'#fff',900)+['STATUS','INVENTORY','QUESTS','MAP','SETTINGS'].map((v,i)=>'<rect x="706" y="'+(395+i*62)+'" width="195" height="43" rx="8" fill="#14243a" stroke="'+[a,b,c][i%3]+'"/>'+geneArtUiText(721,422+i*62,v,9,'#e9f3ff',900)).join('')+geneArtUiPanel(980,292,320,474,b,20)+geneArtUiText(1010,342,'TOUCH INPUT',12,'#fff',900)+'<circle cx="1140" cy="500" r="86" fill="#10243a" stroke="'+a+'" stroke-width="3"/><circle cx="1140" cy="500" r="36" fill="'+a+'" fill-opacity=".2" stroke="'+c+'" stroke-width="3"/>'+['A','B','X','Y'].map((v,i)=>'<circle cx="'+(1060+i%2*160)+'" cy="'+(650+Math.floor(i/2)*58)+'" r="22" fill="#11243b" stroke="'+[a,b,c][i%3]+'"/>'+geneArtUiText(1054+i%2*160,655+Math.floor(i/2)*58,v,13,'#fff',900)).join('');
 }
 const footer='<path d="M48 820H1350" stroke="'+a+'" stroke-opacity=".5"/>'+geneArtUiText(58,855,'ORIGINAL GENEART UI ASSET / FREE DOWNLOAD',10,'#a7bfd5',900)+geneArtUiText(1150,855,'PREVIEW 0'+(slide+1)+' / 03',10,c,900);
 const grid='<defs><pattern id="ga-preview-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#8ba5c5" stroke-opacity=".09"/></pattern></defs><rect width="1400" height="900" fill="url(#ga-preview-grid)"/>';
 return geneArtUiSvg(1400,900,pack.palette,grid+header+heading+body+footer,true);
}
function geneArtUiPreviewDataUrl(pack,slide){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(geneArtUiPreviewSvg(pack,slide));}
function buildGeneArtUiComponents(pack){
 const [bg,a,b,c]=pack.palette,items=[];
 const radius=pack.theme==='fantasy'?18:pack.theme==='farm'||pack.theme==='pastel'?20:pack.theme==='tactical'?8:14;
 const T=(x,y,label,size,color,weight)=>geneArtUiText(x,y,label,size,color,weight);
 const P=(x,y,w,h,edge,fill,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||radius)+'" fill="'+(fill||'#0a1523')+'" stroke="'+(edge||a)+'" stroke-width="2"/><path d="M'+(x+16)+' '+(y+2)+'H'+(x+w-16)+'" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>';
 const B=(x,y,w,h,ratio,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(h/2)+'" fill="#050c16" stroke="#40556b"/><rect x="'+x+'" y="'+y+'" width="'+Math.max(h,Math.round(w*ratio))+'" height="'+h+'" rx="'+(h/2)+'" fill="'+(color||a)+'"/>';
 const G=(cx,cy,r,kind,color)=>{const col=color||a,paths={
  diamond:'<path d="M0 '+(-r)+'L'+r*.72+' 0 0 '+r+' '+(-r*.72)+' 0Z" fill="'+col+'" fill-opacity=".24" stroke="'+col+'" stroke-width="3"/><path d="M0 '+(-r)+'V'+r+'M'+(-r*.72)+' 0H'+r*.72+'" stroke="'+c+'" stroke-opacity=".6"/>',
  shield:'<path d="M0 '+(-r)+'L'+(r*.78)+' '+(-r*.68)+'L'+(r*.66)+' '+(r*.34)+'Q0 '+r+' '+(-r*.66)+' '+(r*.34)+'L'+(-r*.78)+' '+(-r*.68)+'Z" fill="'+col+'" fill-opacity=".18" stroke="'+col+'" stroke-width="3"/><path d="m'+(-r*.35)+' 0 '+(r*.23)+' '+(r*.25)+' '+(r*.48)+' '+(-r*.52)+'" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  bolt:'<path d="M'+(r*.18)+' '+(-r)+'L'+(-r*.62)+' '+(r*.1)+'H'+(-r*.12)+'L'+(-r*.26)+' '+r+'L'+(r*.68)+' '+(-r*.2)+'H'+(r*.12)+'Z" fill="'+col+'" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>',
  star:'<path d="M0 '+(-r)+'L'+(r*.24)+' '+(-r*.3)+'L'+r+' '+(-r*.22)+'L'+(r*.42)+' '+(r*.2)+'L'+(r*.58)+' '+r+'L0 '+(r*.55)+'L'+(-r*.58)+' '+r+'L'+(-r*.42)+' '+(r*.2)+'L'+(-r)+' '+(-r*.22)+'L'+(-r*.24)+' '+(-r*.3)+'Z" fill="'+col+'" fill-opacity=".26" stroke="'+col+'" stroke-width="3"/>',
  leaf:'<path d="M'+(-r*.78)+' '+(r*.72)+'Q'+(-r*.82)+' '+(-r*.72)+' '+(r*.8)+' '+(-r*.82)+'Q'+(r*.86)+' '+(r*.7)+' '+(-r*.78)+' '+(r*.72)+'Z" fill="'+col+'" fill-opacity=".25" stroke="'+col+'" stroke-width="3"/><path d="M'+(-r*.65)+' '+(r*.58)+'L'+(r*.58)+' '+(-r*.58)+'M'+(-r*.1)+' '+0+'l-'+(r*.05)+'-'+(r*.35)+'" stroke="'+c+'" stroke-width="2"/>',
  person:'<circle cx="0" cy="'+(-r*.35)+'" r="'+(r*.28)+'" fill="'+col+'"/><path d="M'+(-r*.7)+' '+(r*.75)+'Q'+(-r*.58)+' '+(r*.02)+' 0 '+(r*.08)+'Q'+(r*.58)+' '+(r*.02)+' '+(r*.7)+' '+(r*.75)+'Z" fill="'+col+'" fill-opacity=".38" stroke="'+col+'" stroke-width="3"/>',
  cross:'<path d="M0 '+(-r)+'V'+r+'M'+(-r)+' 0H'+r+'" stroke="'+col+'" stroke-width="5" stroke-linecap="round"/>',
  orbit:'<circle r="'+(r*.3)+'" fill="'+col+'"/><ellipse rx="'+r+'" ry="'+(r*.34)+'" fill="none" stroke="'+col+'" stroke-width="3" transform="rotate(-28)"/><ellipse rx="'+r+'" ry="'+(r*.34)+'" fill="none" stroke="'+c+'" stroke-width="2" transform="rotate(48)"/>'
 };return '<g transform="translate('+cx+' '+cy+')">'+(paths[kind]||paths.diamond)+'</g>';};
 const add=(name,w,h,body)=>items.push({name,width:w,height:h,svg:geneArtUiSvg(w,h,pack.palette,body,false)});
 const accent=[a,b,c];
 add('01-top-navigation-bar',1280,142,
  P(5,5,1270,132,a,'#091522',18)+G(54,70,26,'orbit',b)+T(98,58,pack.heroTitle.toUpperCase(),18,'#f3f7ff',900)+T(98,84,'SESSION / ONLINE',9,c,800)+
  ['OVERVIEW','INVENTORY','MISSIONS','PROFILE'].map((v,i)=>'<rect x="'+(470+i*132)+'" y="47" width="120" height="48" rx="9" fill="'+(i===0?'#17354a':'#0b1b2b')+'" stroke="'+accent[i%3]+'" stroke-opacity="'+(i===0?'.95':'.42')+'"/>'+T(487+i*132,76,v,9,i===0?'#fff':'#afc3d6',850)).join('')+
  P(1018,38,112,64,b,'#0c1c2b',10)+G(1048,69,15,'star',c)+T(1073,75,'084,920',13,'#fff',850)+
  '<circle cx="1205" cy="70" r="29" fill="#142c3f" stroke="'+a+'" stroke-width="2"/>'+G(1205,70,20,'person',b)
 );
 add('02-primary-side-navigation',330,760,
  P(5,5,320,750,a,'#081522',18)+G(55,55,24,'shield',b)+T(94,53,'COMMAND',14,'#f3f8ff',900)+T(94,76,'MAIN MENU',8,c,800)+
  '<path d="M24 105H306" stroke="'+a+'" stroke-opacity=".4"/>'+
  ['DASHBOARD','INVENTORY','MISSIONS','CHARACTERS','MAP / WORLD','COLLECTION','SETTINGS'].map((v,i)=>'<rect x="20" y="'+(132+i*76)+'" width="290" height="58" rx="9" fill="'+(i===0?'#17364b':'#0b1a29')+'" stroke="'+(i===0?a:'#30465b')+'" stroke-opacity="'+(i===0?'.9':'.55')+'"/>'+G(51,161+i*76,14,['orbit','diamond','star','person','cross','shield','bolt'][i],accent[i%3])+T(82,166+i*76,v,10,i===0?'#fff':'#b6c7d8',850)+(i===0?'<rect x="20" y="'+(132+i*76)+'" width="4" height="58" rx="2" fill="'+c+'"/>':'')).join('')+
  '<path d="M24 680H306" stroke="'+a+'" stroke-opacity=".35"/>'+T(30,713,'BUILD  /  01.08.26',9,'#8fa8bd',700)+T(30,737,'PROFILE CONNECTED',8,c,800)
 );
 add('03-tab-navigation-strip',900,142,
  P(5,5,890,132,a,'#091522',16)+
  ['OVERVIEW','EQUIPMENT','ABILITIES','MISSIONS','ARCHIVE'].map((v,i)=>'<rect x="'+(20+i*173)+'" y="21" width="160" height="94" rx="10" fill="'+(i===1?'#17354a':'#0c1b2a')+'" stroke="'+accent[i%3]+'" stroke-opacity="'+(i===1?'.95':'.4')+'"/>'+G(99+i*173,55,17,['orbit','shield','bolt','star','diamond'][i],accent[i%3])+T(49+i*173,91,v,9,i===1?'#fff':'#afc3d7',850)+(i===1?'<path d="M'+(43+i*173)+' 109H'+(157+i*173)+'" stroke="'+c+'" stroke-width="3" stroke-linecap="round"/>':'')).join('')
 );
 add('04-player-profile-card',680,250,
  P(5,5,670,240,a,'#0a1726',18)+'<circle cx="116" cy="125" r="76" fill="#07101b" stroke="'+b+'" stroke-width="4"/><circle cx="116" cy="125" r="61" fill="none" stroke="'+c+'" stroke-opacity=".55" stroke-dasharray="4 7" stroke-width="2"/>'+G(116,124,42,'person',a)+
  T(225,72,'PLAYER / OPERATIVE',10,c,850)+T(225,116,'NOVA  /  07',28,'#f5f8ff',900)+T(225,145,'LEVEL 42  ·  ELITE RANK',11,'#adc2d5',750)+B(225,169,385,14,.78,b)+T(225,211,'XP 18,450 / 24,000',10,'#c6d5e3',700)+
  '<rect x="560" y="34" width="82" height="30" rx="15" fill="#123b34" stroke="'+c+'"/>'+T(577,54,'ONLINE',8,c,900)
 );
 add('05-avatar-portrait-frame',320,360,
  '<path d="M30 26H290V334H30Z" fill="#081523" stroke="'+a+'" stroke-width="4"/><path d="M18 83V18H83M237 18H302V83M18 277V342H83M237 342H302V277" fill="none" stroke="'+b+'" stroke-width="5"/>'+
  '<circle cx="160" cy="143" r="78" fill="#112b3d" stroke="'+c+'" stroke-width="3"/>'+G(160,143,54,'person',b)+'<path d="M54 298Q61 218 160 218Q259 218 266 298" fill="#142f42" stroke="'+a+'" stroke-width="4"/>'+
  T(160,325,'PORTRAIT / FRAME',9,'#d8e7f2',850)
 );
 add('06-vital-status-bars',800,270,
  P(5,5,790,260,a,'#091522',18)+T(36,47,'VITAL SYSTEMS',15,'#edf6ff',900)+T(662,47,'LIVE STATUS',9,c,850)+
  [['HEALTH',.86,a,'86%'],['SHIELD',.68,b,'68%'],['ENERGY',.94,c,'94%']].map((row,i)=>T(36,101+i*62,row[0],10,'#b6c8d8',850)+B(165,80+i*62,500,18,row[1],row[2])+T(694,101+i*62,row[3],11,'#f5f8ff',900)).join('')+
  '<path d="M36 236H758" stroke="'+a+'" stroke-opacity=".35"/>'+T(36,254,'STATUS EFFECTS / STABLE',8,'#91aabd',750)
 );
 add('07-experience-progression-bar',760,144,
  P(5,5,750,134,b,'#0a1725',14)+G(54,72,27,'star',c)+T(100,56,'EXPERIENCE',10,'#b7c9d8',850)+T(100,88,'LEVEL 42',23,'#f6f8ff',900)+B(270,68,420,18,.72,a)+T(270,112,'18,450 / 24,000 XP',9,'#bed0de',750)+T(700,84,'72%',12,c,900)
 );
 add('08-inventory-grid-12-slots',760,570,
  P(5,5,750,560,a,'#081522',18)+T(32,44,'INVENTORY / 12 SLOTS',14,'#f0f6ff',900)+T(550,43,'FILTER  /  ALL ITEMS',9,c,800)+
  Array.from({length:12},(_,i)=>{const x=32+(i%4)*178,y=76+Math.floor(i/4)*150,co=accent[i%3];return '<rect x="'+x+'" y="'+y+'" width="160" height="132" rx="10" fill="#0b1a29" stroke="'+co+'" stroke-width="2"/><rect x="'+(x+7)+'" y="'+(y+7)+'" width="146" height="118" rx="7" fill="'+co+'" fill-opacity=".055"/>'+G(x+80,y+57,32,['diamond','shield','bolt','star'][i%4],co)+T(x+14,y+113,'ITEM '+String(i+1).padStart(2,'0'),8,'#d4e1ed',850)+(i===2?'<path d="M'+(x+126)+' '+(y+13)+'l13 0 0 13" stroke="'+c+'" stroke-width="3"/>':'');}).join('')
 );
 add('09-inventory-slot-state-set',760,190,
  P(5,5,750,180,a,'#091522',15)+
  ['NORMAL','HOVER','SELECTED','LOCKED'].map((v,i)=>{const x=28+i*184,co=accent[i%3];return '<rect x="'+x+'" y="27" width="164" height="108" rx="11" fill="'+(i===3?'#080d14':'#102033')+'" stroke="'+co+'" stroke-width="'+(i===2?4:2)+'" stroke-dasharray="'+(i===3?'5 4':'none')+'"/>'+G(x+82,78,30,['diamond','shield','star','cross'][i],co)+T(x+50,158,v,8,'#d2dfec',850)+(i===2?'<path d="M'+(x+8)+' 43v-14h14M'+(x+150)+' 43V29h-14M'+(x+8)+' 119v14h14M'+(x+150)+' 119v14h-14" fill="none" stroke="'+c+'" stroke-width="3"/>':'');}).join('')
 );
 add('10-rare-item-detail-card',430,580,
  P(5,5,420,570,a,'#091522',18)+T(28,43,'ITEM INSPECTOR',9,c,850)+
  '<rect x="30" y="67" width="370" height="230" rx="12" fill="#13273a" stroke="'+b+'" stroke-width="2"/>'+G(215,180,74,'diamond',c)+
  T(30,338,'AETHER RELIC',22,'#f6f8ff',900)+T(30,366,'EPIC  /  LEVEL 40+',9,c,850)+
  '<path d="M30 390H398" stroke="'+a+'" stroke-opacity=".4"/>'+T(30,424,'POWER',9,'#99b0c2',800)+T(340,424,'+184',13,'#fff',900)+T(30,461,'COOLDOWN',9,'#99b0c2',800)+T(340,461,'08 SEC',13,'#fff',900)+
  T(30,510,'UNIQUE PASSIVE',9,c,850)+T(30,540,'Increases output after each',10,'#c4d3e0',700)+T(30,558,'successful action.',10,'#c4d3e0',700)
 );
 add('11-item-tooltip-panel',560,290,
  P(5,5,550,280,b,'#0a1625',16)+G(62,75,34,'shard',c)+T(120,58,'VOID SPEAR',18,'#f4f8ff',900)+T(120,82,'LEGENDARY  /  LV 42',9,c,850)+
  '<path d="M28 126H532" stroke="'+a+'" stroke-opacity=".4"/>'+
  [['DAMAGE','184'],['CRITICAL','22%'],['COOLDOWN','08s'],['DURABILITY','96%']].map((v,i)=>T(34+(i%2)*252,164+Math.floor(i/2)*50,v[0],8,'#9bb0c2',800)+T(185+(i%2)*252,164+Math.floor(i/2)*50,v[1],11,'#eff6ff',850)).join('')+
  T(30,266,'A crafted item for advanced loadouts.',9,'#b5c7d6',700)
 );
 add('12-equipment-loadout-panel',700,540,
  P(5,5,690,530,a,'#091522',18)+T(34,45,'EQUIPMENT / LOADOUT',14,'#eff6ff',900)+
  ['HEAD','CHEST','HANDS','LEGS','PRIMARY','SECONDARY','UTILITY','RELIC'].map((v,i)=>{const x=30+(i%2)*330,y=72+Math.floor(i/2)*108,co=accent[i%3];return '<rect x="'+x+'" y="'+y+'" width="300" height="92" rx="10" fill="#0d1d2c" stroke="'+co+'" stroke-opacity=".75"/>'+G(x+48,y+45,25,['shield','diamond','star','leaf','bolt','shield','orbit','star'][i],co)+T(x+92,y+39,v,9,'#a9bfd0',850)+T(x+92,y+62,i<4?'DEFENSE / +12':'POWER / +24',10,'#f1f6fb',800)+T(x+256,y+55,'01',9,co,900);}).join('')
 );
 add('13-quest-tracker-panel',700,390,
  P(5,5,690,380,a,'#091522',18)+T(32,48,'MISSION LOG',15,'#f5f8ff',900)+T(32,76,'ACTIVE OBJECTIVES / MAIN STORY',9,c,850)+
  [['Reach the relay tower','COMPLETE'],['Recover the signal core','IN PROGRESS'],['Return to the outpost','LOCKED']].map((v,i)=>{const y=112+i*82;return '<rect x="28" y="'+y+'" width="644" height="68" rx="9" fill="#0d1d2c" stroke="'+accent[i%3]+'" stroke-opacity=".65"/>'+G(62,y+34,17,i===0?'star':'diamond',accent[i%3])+T(96,y+29,v[0].toUpperCase(),10,'#edf5fc',800)+T(96,y+49,v[1],8,accent[i%3],850)+B(500,y+26,132,9,i===0?1:i===1?.58:.08,accent[i%3]);}).join('')
 );
 add('14-objective-reward-card',640,230,
  P(5,5,630,220,b,'#0a1725',16)+G(76,110,42,'crown',c)+T(145,66,'QUEST COMPLETE',9,c,850)+T(145,104,'THE SILENT ARCHIVE',19,'#f7f7f1',900)+T(145,132,'Archive key recovered.',10,'#d7d0c1',700)+
  '<path d="M28 166H612" stroke="'+a+'" stroke-opacity=".35"/>'+T(30,198,'REWARD',8,'#9db2c5',800)+T(500,198,'2,400 XP  +  120 COINS',11,'#f3d69a',900)
 );
 add('15-dialogue-window',1200,330,
  P(5,5,1190,320,a,'#091522',18)+'<circle cx="126" cy="153" r="78" fill="#11293d" stroke="'+b+'" stroke-width="3"/>'+G(126,151,54,'person',c)+
  T(236,79,'COMMANDER ARA',11,c,850)+T(236,133,'We found a signal from the old station.',23,'#f5f8ff',800)+T(236,175,'The navigation core may still be active.',16,'#c3d4e1',650)+T(236,208,'Check the coordinates and stay alert.',16,'#c3d4e1',650)+
  '<rect x="236" y="248" width="480" height="48" rx="9" fill="#15374a" stroke="'+a+'"/>'+T(260,278,'UNDERSTOOD. I AM ON MY WAY.',10,'#f1fbff',850)+T(1030,280,'ENTER / CONTINUE',9,c,850)
 );
 add('16-primary-action-button-states',800,190,
  P(5,5,790,180,a,'#091522',15)+
  ['DEFAULT','HOVER','PRESSED'].map((v,i)=>{const x=28+i*256;return '<rect x="'+x+'" y="36" width="224" height="92" rx="'+radius+'" fill="'+(i===1?'url(#ga-ui-panel)':'#132c3d')+'" stroke="'+accent[i%3]+'" stroke-width="'+(i===1?4:2)+'"/><path d="M'+(x+14)+' 51H'+(x+210)+'" stroke="#fff" stroke-opacity=".19"/>'+T(x+45,92,['CONTINUE','CONTINUE','CONTINUE'][i],12,'#f6fbff',900)+T(x+77,159,v,8,'#9fb3c7',850)+(i===1?'<path d="M'+(x+12)+' 133H'+(x+212)+'" stroke="'+c+'" stroke-width="2"/>':'');}).join('')
 );
 add('17-secondary-action-button-states',800,190,
  P(5,5,790,180,b,'#091522',15)+
  ['OUTLINE','GHOST','DISABLED'].map((v,i)=>{const x=28+i*256;return '<rect x="'+x+'" y="36" width="224" height="92" rx="'+radius+'" fill="'+(i===0?'#13293b':i===1?'#0b1725':'#273442')+'" fill-opacity="'+(i===1?'.22':'.95')+'" stroke="'+(i===2?'#657283':accent[i%3])+'" stroke-width="2" stroke-dasharray="'+(i===1?'5 4':'none')+'"/>'+T(x+42,92,['VIEW DETAILS','SKIP FOR NOW','UNAVAILABLE'][i],10,i===2?'#aab3c0':'#e7f1f7',850)+T(x+70,159,v,8,'#9fb3c7',850);}).join('')
 );
 add('18-icon-action-button-set',660,190,
  P(5,5,650,180,a,'#091522',15)+
  ['orbit','shield','bolt','star','diamond'].map((v,i)=>{const x=84+i*122,co=accent[i%3];return '<rect x="'+(x-45)+'" y="25" width="90" height="104" rx="13" fill="#102338" stroke="'+co+'" stroke-width="2"/>'+G(x,70,24,v,co)+T(x-27,158,['MAP','GUARD','SKILL','QUEST','ITEM'][i],8,'#d3e1ee',850);}).join('')
 );
 add('19-confirmation-modal',820,500,
  P(5,5,810,490,a,'#091522',19)+G(58,58,22,'shield',c)+T(98,65,'CONFIRM ACTION',15,'#f4f8ff',900)+
  '<circle cx="765" cy="58" r="17" fill="#13273a" stroke="'+b+'"/>'+T(760,64,'×',19,'#fff',800)+
  '<path d="M28 95H792" stroke="'+a+'" stroke-opacity=".4"/>'+T(42,159,'Are you sure you want to continue?',22,'#f7f8fb',800)+T(42,195,'This action will update the current mission state.',11,'#aec1d2',700)+
  '<rect x="42" y="244" width="736" height="1" fill="'+a+'" fill-opacity=".25"/>'+T(42,285,'ACTION CANNOT BE UNDONE',9,'#9cb2c6',850)+
  '<rect x="42" y="356" width="330" height="74" rx="10" fill="'+a+'" stroke="'+c+'" stroke-width="2"/>'+T(146,402,'CONFIRM',13,'#06121d',900)+
  '<rect x="392" y="356" width="386" height="74" rx="10" fill="#0d1c2a" stroke="'+b+'" stroke-width="2"/>'+T(540,402,'CANCEL',13,'#edf5ff',850)
 );
 add('20-notification-toast-stack',660,390,
  P(5,5,650,380,a,'#091522',17)+T(32,46,'NOTIFICATIONS',12,'#dbe8f3',900)+
  [['OBJECTIVE UPDATED','New mission data available.',a],['ITEM ACQUIRED','A rare item was added.',b],['SYSTEM ONLINE','All modules synchronized.',c]].map((v,i)=>{const y=76+i*94;return '<rect x="26" y="'+y+'" width="608" height="80" rx="10" fill="#0e1d2c" stroke="'+v[2]+'" stroke-opacity=".7"/><rect x="26" y="'+y+'" width="5" height="80" rx="2" fill="'+v[2]+'"/>'+G(72,y+40,19,i===1?'diamond':'star',v[2])+T(112,y+33,v[0],9,'#f1f6fc',850)+T(112,y+57,v[1],10,'#aebfcf',650)+T(560,y+27,i===0?'NOW':'1M',8,v[2],850);}).join('')
 );
 add('21-rarity-badge-set',720,190,
  P(5,5,710,180,b,'#091522',15)+
  ['COMMON','RARE','EPIC','LEGENDARY','MYTHIC'].map((v,i)=>{const x=76+i*140,co=['#8da4b8','#58cde0','#a98cff','#e7ba67','#f08bb4'][i];return '<path d="M'+x+' 32h92l16 40-16 62H'+x+'l-16-62z" fill="#122237" stroke="'+co+'" stroke-width="2"/>'+G(x+46,73,22,['diamond','shield','star','crown','petal'][i],co)+T(x+9,153,v,8,co,900);}).join('')
 );
 add('22-resource-counter-strip',800,160,
  P(5,5,790,150,a,'#091522',15)+
  [['CREDITS','084,920',a,'star'],['CRYSTALS','2,480',b,'diamond'],['TOKENS','042',c,'shield']].map((v,i)=>{const x=30+i*250;return '<rect x="'+x+'" y="28" width="232" height="100" rx="10" fill="#0d1d2c" stroke="'+v[2]+'" stroke-opacity=".75"/>'+G(x+38,78,22,v[3],v[2])+T(x+76,63,v[0],8,'#a9bdcf',850)+T(x+76,96,v[1],19,'#f5f9fc',900);}).join('')
 );
 add('23-minimap-widget',470,470,
  '<circle cx="235" cy="235" r="220" fill="#071522" stroke="'+a+'" stroke-width="5"/><circle cx="235" cy="235" r="192" fill="#102a38" stroke="'+b+'" stroke-opacity=".6" stroke-width="2"/><circle cx="235" cy="235" r="140" fill="none" stroke="'+c+'" stroke-opacity=".45" stroke-dasharray="8 10"/><circle cx="235" cy="235" r="84" fill="none" stroke="#8eb2c8" stroke-opacity=".25"/><path d="M235 24V446M24 235H446M86 86L384 384M384 86L86 384" stroke="#8eabc1" stroke-opacity=".18" stroke-width="2"/><path d="M75 322 130 276 180 296 234 218 292 234 366 132" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="235" cy="235" r="12" fill="'+a+'" stroke="#fff" stroke-width="3"/><circle cx="366" cy="132" r="10" fill="'+c+'"/>'+T(222,57,'N',16,'#f1f7ff',900)+T(425,241,'E',11,'#bbcfdd',800)+T(228,430,'S',11,'#bbcfdd',800)+T(35,241,'W',11,'#bbcfdd',800)
 );
 add('24-compass-navigation-strip',1180,170,
  P(5,5,1170,160,a,'#091522',15)+T(32,49,'NAV',9,'#9eb4c8',850)+T(32,99,'024',27,'#f3f8ff',900)+
  '<path d="M180 80H1130" stroke="'+b+'" stroke-opacity=".65" stroke-width="2"/>'+
  Array.from({length:25},(_,i)=>{const x=205+i*37,tall=i%6===0?55:i%3===0?34:19;return '<path d="M'+x+' '+(80-tall/2)+'v'+tall+'" stroke="'+(i%6===0?c:a)+'" stroke-width="'+(i%6===0?3:1.5)+'"/>'+(i%6===0?T(x-10,134,String(i*15).padStart(3,'0'),8,'#b7cbd9',700):'');}).join('')+
  '<path d="m646 34-14 23h28z" fill="'+c+'"/>'+T(630,153,'N',9,c,900)+T(900,50,'WAYPOINT / 1.4 KM',9,'#a9bdcf',800)
 );
 add('25-circular-stat-gauge',320,320,
  '<circle cx="160" cy="160" r="136" fill="#091522" stroke="#2e4359" stroke-width="18"/><circle cx="160" cy="160" r="136" fill="none" stroke="'+a+'" stroke-width="18" stroke-dasharray="575 855" stroke-linecap="round" transform="rotate(-90 160 160)"/><circle cx="160" cy="160" r="108" fill="none" stroke="'+b+'" stroke-opacity=".35" stroke-width="2"/>'+T(111,133,'POWER',10,'#a9bfd0',850)+T(105,196,'82',52,'#f7faff',900)+T(210,196,'%',15,c,900)+T(122,225,'OPTIMAL',8,'#9fb6c7',850)
 );
 add('26-settings-slider-toggle-deck',800,260,
  P(5,5,790,250,a,'#091522',16)+T(32,48,'SETTINGS / CONTROLS',13,'#f2f7fc',900)+
  T(32,98,'MASTER VOLUME',9,'#a9bdcf',850)+B(230,79,350,14,.72,a)+T(610,98,'72%',10,c,900)+
  T(32,151,'DISPLAY BRIGHTNESS',9,'#a9bdcf',850)+B(230,132,350,14,.84,b)+T(610,151,'84%',10,c,900)+
  ['V-SYNC','MOTION BLUR','AUTO SAVE'].map((v,i)=>{const y=190+i*22;return T(32,y+5,v,8,'#d3e0eb',800)+'<rect x="648" y="'+(y-10)+'" width="94" height="28" rx="14" fill="'+(i===1?'#253547':a)+'" stroke="'+(i===1?'#52677b':c)+'"/><circle cx="'+(i===1?662:727)+'" cy="'+(y+4)+'" r="10" fill="#fff"/>';}).join('')
 );
 add('27-radial-quick-action-menu',540,540,
  '<circle cx="270" cy="270" r="232" fill="#071321" fill-opacity=".94" stroke="'+a+'" stroke-width="4"/><circle cx="270" cy="270" r="155" fill="none" stroke="'+b+'" stroke-opacity=".45" stroke-dasharray="7 10" stroke-width="3"/><circle cx="270" cy="270" r="74" fill="#10263a" stroke="'+c+'" stroke-width="3"/>'+G(270,270,40,'orbit',c)+
  ['MAP','ITEMS','QUEST','SKILL','TEAM','MENU'].map((v,i)=>{const ang=(-90+i*60)*Math.PI/180,cx=270+168*Math.cos(ang),cy=270+168*Math.sin(ang);return '<path d="M270 270L'+cx+' '+cy+'" stroke="'+accent[i%3]+'" stroke-opacity=".24" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="48" fill="#11283b" stroke="'+accent[i%3]+'" stroke-width="3"/>'+G(cx,cy-7,22,['cross','diamond','star','bolt','person','shield'][i],accent[i%3])+T(cx-18,cy+31,v,8,'#e3edf5',850);}).join('')
 );
 add('28-mobile-touch-control-cluster',860,460,
  P(5,5,850,450,a,'#091522',17)+T(32,45,'MOBILE TOUCH CONTROLS',12,'#eef6fc',900)+
  '<circle cx="210" cy="268" r="150" fill="#071321" stroke="'+a+'" stroke-width="4"/><circle cx="210" cy="268" r="110" fill="#122c40" stroke="'+b+'" stroke-width="2"/><circle cx="210" cy="268" r="54" fill="#1a3d52" stroke="'+c+'" stroke-width="3"/><path d="M210 137v72m0 118v72m-131-131h72m118 0h72" stroke="'+a+'" stroke-width="5" stroke-linecap="round"/>'+
  [['A',585,150,a],['B',735,235,b],['X',585,330,c],['Y',735,380,a]].map(v=>'<circle cx="'+v[1]+'" cy="'+v[2]+'" r="53" fill="#10263a" stroke="'+v[3]+'" stroke-width="4"/>'+T(v[1]-10,v[2]+8,v[0],26,'#f6f9fc',900)).join('')+
  T(490,440,'TAP  /  HOLD  /  DRAG',8,'#9eb2c4',800)
 );
 add('29-mobile-status-screen',430,780,
  '<rect x="8" y="8" width="414" height="764" rx="34" fill="#050b12" stroke="'+b+'" stroke-width="4"/><rect x="24" y="30" width="382" height="724" rx="25" fill="#0a1725" stroke="'+a+'" stroke-width="2"/><rect x="150" y="42" width="130" height="12" rx="6" fill="#425a6c"/>'+
  T(48,93,'PLAYER STATUS',10,'#eaf3f9',900)+P(42,115,346,108,a,'#102438',12)+G(85,168,34,'person',c)+T(137,157,'NOVA / 07',15,'#fff',900)+T(137,183,'LEVEL 42 / ONLINE',8,c,850)+
  P(42,245,346,148,b,'#0c1c2a',12)+T(60,280,'VITALS',10,'#eaf2f8',850)+B(60,300,300,12,.82,a)+B(60,332,300,12,.68,b)+B(60,364,300,12,.94,c)+
  P(42,413,346,176,a,'#0c1c2a',12)+T(60,448,'QUICK ACCESS',10,'#eaf2f8',850)+
  Array.from({length:4},(_,i)=>'<rect x="'+(60+(i%2)*152)+'" y="'+(469+Math.floor(i/2)*53)+'" width="132" height="42" rx="8" fill="#122b40" stroke="'+accent[i%3]+'"/>'+G(82+(i%2)*152,490+Math.floor(i/2)*53,12,['orbit','diamond','star','bolt'][i],accent[i%3])+T(104+(i%2)*152,495+Math.floor(i/2)*53,['MAP','ITEMS','QUEST','TEAM'][i],8,'#e9f3fa',850)).join('')+
  P(42,610,346,112,a,'#0c1c2a',12)+T(60,646,'MISSIONS',9,c,850)+T(60,678,'Reach the north relay',11,'#edf5fa',800)+B(60,692,300,7,.62,b)
 );
 add('30-loading-progress-screen',960,410,
  P(5,5,950,400,a,'#071321',20)+G(480,126,54,'orbit',c)+T(480,216,'SYNCHRONIZING WORLD',20,'#f3f8ff',900)+T(480,248,'Loading resources / preparing session',10,'#a8bdce',700)+
  '<rect x="120" y="290" width="720" height="18" rx="9" fill="#0d2031" stroke="#40566b"/><rect x="120" y="290" width="525" height="18" rx="9" fill="'+a+'"/><path d="M132 294H630" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>'+T(120,344,'72% / LOADING',9,c,850)+T(700,344,'GENEART UI SYSTEM',8,'#8fa8bc',800)
 );
 add('31-empty-state-panel',760,370,
  P(5,5,750,360,a,'#091522',18)+G(380,130,52,'orbit',b)+T(380,220,'NOTHING HERE YET',16,'#f4f8fb',900)+T(380,250,'Your collection will appear here when items are added.',10,'#a8bbcb',700)+
  '<rect x="244" y="286" width="272" height="48" rx="9" fill="#153247" stroke="'+a+'"/>'+T(320,316,'EXPLORE ITEMS',9,'#f4faff',900)
 );
 add('32-interaction-prompt-panel',760,190,
  P(5,5,750,180,a,'#091522',15)+
  '<rect x="32" y="40" width="62" height="62" rx="12" fill="#15364a" stroke="'+b+'" stroke-width="2"/>'+T(52,80,'E',23,'#fff',900)+
  T(122,68,'INTERACT',9,c,850)+T(122,100,'Open supply container',16,'#f3f8fc',900)+T(122,134,'HOLD TO SEARCH  /  RELEASE TO CANCEL',8,'#a5b8c8',800)+
  '<rect x="560" y="68" width="140" height="12" rx="6" fill="#1b3144"/><rect x="560" y="68" width="92" height="12" rx="6" fill="'+c+'"/>'
 );
 return items;
}

/* ==========================================================
   GENEART PROFESSIONAL UI COLLECTION — INDIVIDUAL CUT-OUTS
   Each download file is a separate transparent vector object.
   PNG preserves transparency; JPG uses a dark matte.
   ========================================================== */
function geneArtUiCutoutSvg(pack,width,height,body){
 const p=pack.palette;
 const defs='<defs>'+
  '<linearGradient id="cut-plate" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#26364b"/><stop offset=".48" stop-color="#152437"/><stop offset="1" stop-color="#0a1422"/></linearGradient>'+
  '<linearGradient id="cut-accent" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p[1]+'"/><stop offset="1" stop-color="'+p[2]+'"/></linearGradient>'+
  '<linearGradient id="cut-accent-soft" x1="0" y1="0" x2="1" y2="0"><stop stop-color="'+p[1]+'" stop-opacity=".32"/><stop offset="1" stop-color="'+p[2]+'" stop-opacity=".12"/></linearGradient>'+
  '<linearGradient id="cut-metal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f7fbff" stop-opacity=".25"/><stop offset=".5" stop-color="#91a7c0" stop-opacity=".06"/><stop offset="1" stop-color="#050a12" stop-opacity=".4"/></linearGradient>'+
  '<filter id="cut-shadow" x="-30%" y="-40%" width="160%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" result="blur"/><feOffset dy="5" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".38"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
  '<filter id="cut-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
  '</defs>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'">'+defs+body+'</svg>';
}
function geneArtUiCutoutGlyph(x,y,size,kind,pack){
 const p=pack.palette;
 const shapes={
  shard:'<path d="M50 9 79 39 63 86 37 86 21 39z" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="4"/><path d="m50 9 0 77 29-47z" fill="'+p[2]+'" fill-opacity=".42"/>',
  shield:'<path d="M50 9 82 22 78 57Q72 78 50 91 28 78 22 57L18 22z" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="4"/><path d="m34 49 11 11 23-26" fill="none" stroke="#f7fbff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
  leaf:'<path d="M18 75Q15 20 82 14 84 77 29 84z" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="4"/><path d="M25 77Q43 52 76 22M43 58l-2-21M55 47l19 1" fill="none" stroke="'+p[2]+'" stroke-width="4" stroke-linecap="round"/>',
  bolt:'<path d="M57 7 25 54h22l-5 39 35-54H53z" fill="url(#cut-accent)" stroke="#f4fbff" stroke-opacity=".7" stroke-width="3" stroke-linejoin="round"/>',
  orbit:'<circle cx="50" cy="50" r="14" fill="'+p[1]+'"/><ellipse cx="50" cy="50" rx="42" ry="17" fill="none" stroke="'+p[1]+'" stroke-width="4" transform="rotate(-32 50 50)"/><ellipse cx="50" cy="50" rx="42" ry="17" fill="none" stroke="'+p[2]+'" stroke-width="3" transform="rotate(48 50 50)"/><circle cx="79" cy="24" r="6" fill="'+p[3]+'"/>',
  petal:'<path d="M50 12Q82 22 50 50Q18 22 50 12ZM88 50Q78 82 50 50Q78 18 88 50ZM50 88Q18 78 50 50Q82 78 50 88ZM12 50Q22 18 50 50Q22 82 12 50Z" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="3"/><circle cx="50" cy="50" r="8" fill="'+p[3]+'"/>',
  star:'<path d="m50 5 12 30 32 2-25 21 8 32-27-18-27 18 8-32L6 37l32-2z" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="4" stroke-linejoin="round"/>',
  wing:'<path d="M15 78Q17 22 85 14 80 71 15 78ZM15 78Q42 68 71 30" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="4"/><path d="M27 66 43 44M42 58 57 38M57 48 70 31" stroke="'+p[2]+'" stroke-width="3" stroke-linecap="round"/>',
  crown:'<path d="m12 72 8-43 22 20 8-35 9 35 21-20 8 43z" fill="url(#cut-accent-soft)" stroke="'+p[1]+'" stroke-width="4" stroke-linejoin="round"/><path d="M17 82h66" stroke="'+p[3]+'" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="25" r="5" fill="'+p[3]+'"/><circle cx="50" cy="12" r="5" fill="'+p[3]+'"/><circle cx="80" cy="25" r="5" fill="'+p[3]+'"/>',
  wave:'<path d="M8 60Q22 22 36 60T64 60 92 60" fill="none" stroke="'+p[1]+'" stroke-width="8" stroke-linecap="round"/><path d="M8 78Q22 40 36 78T64 78 92 78" fill="none" stroke="'+p[2]+'" stroke-width="4" stroke-linecap="round"/>'
 };
 const shape=shapes[kind]||shapes.shard;
 return '<g transform="translate('+x+' '+y+') scale('+(size/100)+')" filter="url(#cut-glow)">'+shape+'</g>';
}
function buildGeneArtUiCutoutComponents(pack){
 const p=pack.palette,a=p[1],b=p[2],c=p[3],items=[];
 const panel=(x,y,w,h,edge,r)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||14)+'" fill="url(#cut-plate)" stroke="'+(edge||a)+'" stroke-opacity=".82" stroke-width="2"/><path d="M'+(x+15)+' '+(y+2)+'H'+(x+w-15)+'" stroke="#fff" stroke-opacity=".17" stroke-width="2"/>';
 const text=(x,y,label,size,color,weight)=>geneArtUiText(x,y,label,size,color,weight);
 const glyph=(x,y,size,kind)=>geneArtUiCutoutGlyph(x,y,size,kind,pack);
 const bar=(x,y,w,h,rate,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(h/2)+'" fill="#060d17" stroke="#34475d"/><rect x="'+x+'" y="'+y+'" width="'+Math.round(w*rate)+'" height="'+h+'" rx="'+(h/2)+'" fill="'+(color||a)+'"/>';
 const add=(name,w,h,body)=>items.push({name:name,width:w,height:h,svg:geneArtUiCutoutSvg(pack,w,h,body)});
 add('01-primary-action-button',390,124,
  '<rect x="9" y="9" width="372" height="106" rx="17" fill="#030812" fill-opacity=".72" stroke="'+a+'" stroke-opacity=".55" filter="url(#cut-shadow)"/><rect x="14" y="5" width="362" height="100" rx="15" fill="url(#cut-accent)" stroke="#f2fbff" stroke-opacity=".72" stroke-width="2"/><rect x="21" y="12" width="348" height="86" rx="11" fill="#071321" fill-opacity=".78"/>'+glyph(34,25,58,pack.glyph)+text(112,47,'PRIMARY ACTION',11,'#a8c3d8',800)+text(112,77,'START / CONFIRM',20,'#ffffff',900)+ '<path d="m328 46 12 12-12 12" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
 );
 add('02-secondary-outline-button',340,112,
  '<rect x="7" y="7" width="326" height="98" rx="14" fill="#0b1421" stroke="'+a+'" stroke-width="2"/><rect x="13" y="13" width="314" height="86" rx="10" fill="none" stroke="'+b+'" stroke-opacity=".7"/>'+glyph(32,27,54,'shield')+text(102,46,'SECONDARY',10,'#9eb4c9',800)+text(102,76,'VIEW DETAILS',18,'#f1f7ff',850)+'<path d="M288 55h23m-8-8 8 8-8 8" fill="none" stroke="'+a+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
 );
 add('03-icon-action-button-set',590,164,
  [0,1,2,3].map((i)=>{const x=12+i*145;return '<rect x="'+x+'" y="8" width="130" height="130" rx="'+(pack.radius||18)+'" fill="url(#cut-plate)" stroke="'+[a,b,c,a][i]+'" stroke-width="2"/><rect x="'+(x+7)+'" y="15" width="116" height="116" rx="'+Math.max(8,(pack.radius||18)-6)+'" fill="url(#cut-accent-soft)"/>'+glyph(x+34,38,62,['orbit','bolt','shield','star'][i])+text(x+34,155,['MAP','SKILL','GUARD','QUEST'][i],9,'#d6e4f4',800);}).join('')
 );
 add('04-avatar-portrait-frame',270,270,
  '<circle cx="135" cy="135" r="120" fill="#06101b" stroke="'+a+'" stroke-width="5"/><circle cx="135" cy="135" r="105" fill="none" stroke="'+b+'" stroke-width="2" stroke-dasharray="4 8"/><circle cx="135" cy="126" r="50" fill="url(#cut-accent-soft)" stroke="'+c+'" stroke-width="3"/><path d="M51 226Q60 168 135 168Q210 168 219 226" fill="#14283a" stroke="'+a+'" stroke-width="4"/><path d="M91 118Q95 57 155 67Q190 80 178 125Q164 94 131 92Q112 112 91 118Z" fill="'+b+'" fill-opacity=".9"/><circle cx="135" cy="135" r="7" fill="'+c+'" filter="url(#cut-glow)"/><path d="M135 5v22M135 243v22M5 135h22M243 135h22" stroke="'+a+'" stroke-width="4" stroke-linecap="round"/>'
 );
 add('05-player-identity-card',540,210,
  panel(8,8,524,194,a,18)+'<circle cx="88" cy="104" r="55" fill="#081321" stroke="'+a+'" stroke-width="3"/>'+glyph(48,64,80,pack.glyph)+text(164,66,'PLAYER / OPERATIVE',10,'#9db9d2',850)+text(164,103,'NOVA / 07',25,'#f5f9ff',900)+text(164,128,'LEVEL 42  ·  ELITE RANK',11,c,800)+bar(164,147,300,12,.76,a)+text(164,180,'XP 18,450 / 24,000',10,'#b3c6d9',700)
 );
 add('06-status-meter-widget',600,206,
  panel(8,8,584,190,a,18)+text(34,44,'STATUS / PERFORMANCE',12,'#c6d8e8',850)+
  [['HEALTH',.86,a],['SHIELD',.68,b],['ENERGY',.94,c]].map((row,i)=>text(34,86+i*43,row[0],10,'#aabed1',800)+bar(148,69+i*43,340,13,row[1],row[2])+text(510,86+i*43,Math.round(row[1]*100)+'%',10,'#f5f9ff',850)).join('')
 );
 add('07-navigation-tabs',660,130,
  '<rect x="8" y="8" width="644" height="114" rx="16" fill="#091321" stroke="'+a+'" stroke-width="2"/>'+
  ['OVERVIEW','INVENTORY','MISSIONS','PROFILE'].map((v,i)=>'<rect x="'+(18+i*158)+'" y="18" width="150" height="94" rx="11" fill="'+(i===0?'url(#cut-accent-soft)':'#101e2e')+'" stroke="'+[a,b,c,a][i]+'" stroke-opacity="'+(i===0?'.95':'.42')+'"/>'+glyph(68+i*158,30,42,['orbit','shard','star','shield'][i])+text(45+i*158,94,v,9,i===0?'#fff':'#b7c9dc',850)).join('')
 );
 add('08-inventory-slot-grid',580,250,
  panel(8,8,564,234,a,18)+text(28,43,'INVENTORY / EQUIPPED ITEMS',11,'#d9e5f1',850)+
  Array.from({length:6},(_,i)=>{const x=28+i*88,co=[a,b,c,a,b,c][i];return '<rect x="'+x+'" y="62" width="76" height="112" rx="10" fill="#07111d" stroke="'+co+'" stroke-width="2"/><rect x="'+(x+6)+'" y="68" width="64" height="100" rx="7" fill="url(#cut-accent-soft)"/>'+glyph(x+16,80,44,['shard','shield','star','bolt','leaf','crown'][i])+text(x+25,193,'0'+(i+1),10,'#e8f2ff',850);}).join('')+
  text(28,226,'SELECTED  /  RARITY-CODED SLOTS',9,'#91a8bf',750)
 );
 add('09-item-tooltip-card',450,222,
  panel(8,8,434,206,b,18)+glyph(30,32,78,'shard')+text(132,55,'ITEM INSPECTOR',10,'#9eb8ce',800)+text(132,88,'AETHER RELIC',21,'#fff',900)+text(132,113,'EPIC / LEVEL 40+',10,c,850)+
  '<path d="M28 133H418" stroke="'+a+'" stroke-opacity=".4"/>'+text(30,164,'POWER',10,'#9fb3c6',750)+text(160,164,'+184',12,'#f1f7ff',850)+text(250,164,'COOLDOWN',10,'#9fb3c6',750)+text(360,164,'08s',12,'#f1f7ff',850)+text(30,192,'A crafted component for advanced builds.',10,'#c5d4e2',700)
 );
 add('10-system-notification-toast',550,158,
  panel(8,8,534,142,a,16)+ '<rect x="20" y="21" width="6" height="116" rx="3" fill="url(#cut-accent)"/>'+glyph(42,45,64,'star')+text(132,50,'SYSTEM NOTIFICATION',10,c,850)+text(132,83,'NEW OBJECTIVE UNLOCKED',17,'#f4f8ff',900)+text(132,110,'A new task has been added to your log.',11,'#afc3d6',700)+text(468,42,'NOW',9,'#8fa8bd',800)
 );
 add('11-quest-objective-card',560,230,
  panel(8,8,544,214,b,18)+text(32,46,'ACTIVE MISSION / 07',10,c,850)+glyph(36,69,72,'crown')+text(132,92,'THE SILENT ARCHIVE',18,'#f8f3e7',900)+text(132,120,'Recover the key from the ancient chamber.',11,'#d8cdb7',700)+bar(32,164,478,12,.72,a)+text(32,199,'OBJECTIVE PROGRESS',9,'#b7c9d7',800)+text(432,199,'72%',10,c,900)
 );
 add('12-modal-panel-frame',660,390,
  panel(8,8,644,374,a,20)+'<path d="M22 73H638" stroke="'+a+'" stroke-opacity=".6"/>'+glyph(32,25,38,pack.glyph)+text(88,51,'CONFIRM ACTION',15,'#f2f7ff',900)+'<circle cx="610" cy="39" r="14" fill="#101e2e" stroke="'+b+'"/>'+text(606,44,'×',15,'#f5f8ff',900)+text(36,126,'Are you sure you want to continue?',19,'#f6f9ff',850)+text(36,158,'This action will update the current mission state.',11,'#a9bdcf',700)+'<rect x="36" y="202" width="588" height="1" fill="'+a+'" fill-opacity=".3"/>'+text(36,240,'ACTION CANNOT BE UNDONE',9,'#91a9be',800)+'<rect x="36" y="280" width="250" height="62" rx="10" fill="url(#cut-accent)" stroke="'+c+'"/>'+text(76,318,'CONFIRM',14,'#07121c',900)+'<rect x="304" y="280" width="320" height="62" rx="10" fill="#0b1928" stroke="'+b+'"/>'+text(405,318,'CANCEL',14,'#edf5ff',850)
 );
 add('13-rarity-badge-set',600,188,
  [0,1,2,3].map((i)=>{const x=10+i*148,co=[a,b,c,'#e8d5a6'][i];return '<path d="M'+(x+12)+' 28h112l10 24-10 78H'+(x+12)+'L2 52z" fill="url(#cut-plate)" stroke="'+co+'" stroke-width="2"/>'+glyph(x+42,38,56,['shard','star','crown','petal'][i])+text(x+28,151,['COMMON','RARE','EPIC','MYTHIC'][i],9,co,900);}).join('')
 );
 add('14-circular-stat-gauge',270,270,
  '<circle cx="135" cy="135" r="112" fill="#081321" stroke="#31485f" stroke-width="16"/><circle cx="135" cy="135" r="112" fill="none" stroke="'+a+'" stroke-width="16" stroke-dasharray="500 704" stroke-linecap="round" transform="rotate(-90 135 135)" filter="url(#cut-glow)"/><circle cx="135" cy="135" r="86" fill="none" stroke="'+b+'" stroke-opacity=".25" stroke-width="2"/>'+text(87,121,'POWER',11,'#9fb5ca',850)+text(83,165,'82',45,'#f6fbff',900)+text(160,165,'%',14,c,850)+text(85,194,'OPTIMAL',9,'#b7c9d8',850)
 );
 add('15-circular-minimap-widget',310,310,
  '<circle cx="155" cy="155" r="142" fill="#081523" stroke="'+a+'" stroke-width="4"/><circle cx="155" cy="155" r="119" fill="#10283a" stroke="'+b+'" stroke-opacity=".55" stroke-width="2"/><circle cx="155" cy="155" r="82" fill="none" stroke="'+a+'" stroke-opacity=".4" stroke-dasharray="5 9"/><path d="M155 20V290M20 155H290M60 60 250 250M250 60 60 250" stroke="#8eb1cb" stroke-opacity=".16" stroke-width="2"/><path d="M62 219 101 168 149 185 198 108 250 86" fill="none" stroke="'+c+'" stroke-width="5" stroke-dasharray="8 7"/><circle cx="155" cy="155" r="12" fill="'+a+'" stroke="#fff" stroke-width="3"/><circle cx="250" cy="86" r="9" fill="'+c+'" filter="url(#cut-glow)"/>'
 );
 add('16-mobile-touch-control-cluster',560,330,
  '<circle cx="150" cy="165" r="124" fill="#07111e" stroke="'+a+'" stroke-width="4"/><circle cx="150" cy="165" r="91" fill="#14283a" stroke="'+b+'" stroke-width="2"/><circle cx="150" cy="165" r="44" fill="url(#cut-accent-soft)" stroke="'+c+'" stroke-width="3"/><path d="M150 75v44m0 92v44M60 165h44m92 0h44" stroke="'+a+'" stroke-width="5" stroke-linecap="round"/>'+
  [['A',385,103,a],['B',465,174,b],['X',385,245,c],['Y',465,103,a]].map((v)=>'<circle cx="'+v[1]+'" cy="'+v[2]+'" r="42" fill="#102034" stroke="'+v[3]+'" stroke-width="3"/>'+text(v[1]-9,v[2]+8,v[0],24,'#f5f9ff',900)).join('')
 );
 add('17-currency-counter-strip',460,128,
  panel(8,8,444,112,a,16)+glyph(28,33,58,'star')+text(110,50,'CREDITS',9,'#a9bdcf',800)+text(110,88,'084,920',25,'#ffffff',900)+'<path d="M286 24V103" stroke="'+a+'" stroke-opacity=".35"/>'+glyph(305,36,48,'shard')+text(365,79,'240',19,c,900)
 );
 add('18-dialogue-message-bubble',560,170,
  '<path d="M26 12H534Q546 12 546 26V120Q546 134 532 134H112L66 160 73 134H26Q12 134 12 120V26Q12 12 26 12Z" fill="url(#cut-plate)" stroke="'+a+'" stroke-width="2"/>'+glyph(32,40,54,pack.glyph)+text(112,52,'COMMANDER / INCOMING',10,c,850)+text(112,88,'We have a signal. Check the map.',17,'#f4f8ff',850)+text(112,112,'Transmission encrypted · just now',9,'#9eb4c9',700)
 );
 add('19-section-header-and-status',600,116,
  '<path d="M10 22H590" stroke="'+a+'" stroke-width="2"/><path d="M10 96H590" stroke="'+b+'" stroke-opacity=".32"/>'+glyph(18,30,46,pack.glyph)+text(92,57,'MISSION CONTROL',18,'#f4f8ff',900)+'<rect x="412" y="35" width="156" height="34" rx="17" fill="url(#cut-accent-soft)" stroke="'+c+'"/><circle cx="433" cy="52" r="5" fill="'+c+'"/>'+text(446,56,'SYSTEM ONLINE',9,'#ecf6ff',850)
 );
 add('20-decorative-hud-corner-set',260,260,
  '<path d="M16 104V18H104M156 18H244V104M16 156V244H104M156 244H244V156" fill="none" stroke="'+a+'" stroke-width="5" stroke-linecap="square"/><path d="M16 55H60M200 55H244M16 205H60M200 205H244" stroke="'+b+'" stroke-width="3"/>'+glyph(88,88,84,pack.glyph)+'<circle cx="130" cy="130" r="108" fill="none" stroke="'+c+'" stroke-opacity=".24" stroke-width="2" stroke-dasharray="3 10"/>'
 );
 if(pack.specializedUi) items.push(...buildGeneArtUiSpecializedComponents(pack));
 return items;
}

function geneArtUiSpecializedSpecs(kind){
 if(kind==='screen-frame') return [
  ['widescreen-game-frame',1920,1080,'frame','WIDESCREEN GAME FRAME'],
  ['ultrawide-cinematic-frame',2560,1080,'frame','ULTRAWIDE CINEMATIC FRAME'],
  ['portrait-game-screen-frame',1080,1920,'frame','PORTRAIT GAME FRAME'],
  ['mobile-game-screen-frame',900,1600,'frame','MOBILE GAME FRAME'],
  ['cinematic-letterbox-overlay',1920,1080,'overlay','CINEMATIC LETTERBOX'],
  ['ornate-corner-bracket-set',520,520,'frame','ORNATE CORNER BRACKETS'],
  ['angular-corner-bracket-set',520,520,'frame','ANGULAR CORNER BRACKETS'],
  ['top-edge-hud-trim',1920,180,'frame','TOP EDGE HUD TRIM'],
  ['bottom-edge-hud-trim',1920,220,'frame','BOTTOM EDGE HUD TRIM'],
  ['left-edge-hud-trim',240,1080,'frame','LEFT EDGE HUD TRIM'],
  ['right-edge-hud-trim',240,1080,'frame','RIGHT EDGE HUD TRIM'],
  ['center-top-title-frame',900,190,'panel','CENTER TITLE FRAME'],
  ['player-status-frame',720,260,'panel','PLAYER STATUS FRAME'],
  ['objective-tracker-frame',680,280,'panel','OBJECTIVE TRACKER FRAME'],
  ['minimap-window-frame',520,520,'map','MINIMAP WINDOW FRAME'],
  ['tactical-map-window-frame',900,760,'map','TACTICAL MAP WINDOW'],
  ['inventory-screen-frame',1120,760,'panel','INVENTORY SCREEN FRAME'],
  ['settings-menu-frame',980,720,'panel','SETTINGS MENU FRAME'],
  ['pause-menu-screen-frame',1200,780,'panel','PAUSE MENU FRAME'],
  ['dialogue-window-frame',1160,300,'panel','DIALOGUE WINDOW FRAME'],
  ['quest-notification-frame',780,220,'panel','QUEST NOTIFICATION'],
  ['boss-health-frame',1200,150,'bar','BOSS HEALTH FRAME'],
  ['health-bar-frame',760,116,'bar','HEALTH BAR FRAME'],
  ['shield-bar-frame',760,116,'bar','SHIELD BAR FRAME'],
  ['mana-energy-bar-frame',760,116,'bar','ENERGY BAR FRAME'],
  ['xp-progress-frame',960,110,'bar','EXPERIENCE PROGRESS FRAME'],
  ['segmented-progress-frame',940,130,'bar','SEGMENTED PROGRESS FRAME'],
  ['primary-action-button-frame',420,150,'button','PRIMARY ACTION BUTTON'],
  ['secondary-action-button-frame',420,150,'button','SECONDARY ACTION BUTTON'],
  ['vertical-action-button-frame',220,320,'button','VERTICAL ACTION BUTTON'],
  ['navigation-tab-strip-frame',900,160,'panel','NAVIGATION TAB STRIP'],
  ['inventory-slot-frame-set',760,230,'panel','INVENTORY SLOT SET'],
  ['rare-item-card-frame',520,700,'panel','RARE ITEM CARD FRAME'],
  ['legendary-item-card-frame',520,700,'panel','LEGENDARY ITEM CARD'],
  ['tooltip-window-frame',680,360,'panel','TOOLTIP WINDOW FRAME'],
  ['notification-banner-frame',900,200,'panel','NOTIFICATION BANNER'],
  ['quest-marker-frame-set',600,240,'marker','QUEST MARKER SET'],
  ['waypoint-marker-frame-set',640,320,'marker','WAYPOINT MARKER SET'],
  ['crosshair-reticle-frame-set',600,600,'reticle','CROSSHAIR RETICLE SET'],
  ['compass-strip-frame',1200,160,'compass','COMPASS STRIP FRAME']
 ];
 return [
  ['battle-royale-full-screen-hud',1920,1080,'overlay','BATTLE ROYALE FULL SCREEN HUD'],
  ['battle-royale-minimap-widget',480,480,'map','BATTLE ROYALE MINIMAP'],
  ['squad-status-stack',620,420,'squad','SQUAD STATUS STACK'],
  ['compass-bearing-strip',1300,160,'compass','COMPASS BEARING STRIP'],
  ['health-armor-boost-bars',820,240,'bar','HEALTH ARMOR BOOST'],
  ['ammo-weapon-display',760,270,'weapon','AMMO WEAPON DISPLAY'],
  ['weapon-slot-strip',920,220,'weapon','WEAPON SLOT STRIP'],
  ['grenade-utility-slots',640,200,'weapon','GRENADE UTILITY SLOTS'],
  ['kill-feed-stack',720,360,'feed','ELIMINATION KILL FEED'],
  ['elimination-confirmation-banner',860,180,'feed','ELIMINATION CONFIRMATION'],
  ['damage-direction-indicator-set',720,620,'indicator','DAMAGE DIRECTION INDICATORS'],
  ['hit-marker-reticle-set',620,620,'reticle','HIT MARKER RETICLES'],
  ['ads-crosshair-sets',520,520,'reticle','AIM DOWN SIGHT CROSSHAIRS'],
  ['jump-parachute-altimeter',420,640,'bar','PARACHUTE ALTITUDE METER'],
  ['safe-zone-shrink-timer',560,240,'panel','SAFE ZONE SHRINK TIMER'],
  ['player-count-survivors-counter',440,180,'badge','SURVIVORS COUNTER'],
  ['kill-counter-widget',440,180,'badge','ELIMINATION COUNTER'],
  ['squad-revive-progress',640,180,'bar','SQUAD REVIVE PROGRESS'],
  ['knocked-state-warning',560,180,'panel','KNOCKED STATE WARNING'],
  ['interaction-prompt-widget',540,180,'button','INTERACTION PROMPT'],
  ['loot-pickup-card-stack',640,360,'panel','LOOT PICKUP CARDS'],
  ['loot-rarity-pickup-labels',600,220,'badge','LOOT RARITY LABELS'],
  ['teammate-marker-set',680,280,'marker','TEAMMATE MARKERS'],
  ['enemy-ping-marker-set',680,280,'marker','ENEMY PING MARKERS'],
  ['map-waypoint-distance-tag',560,180,'marker','WAYPOINT DISTANCE TAG'],
  ['quick-heal-wheel',620,620,'reticle','QUICK HEAL WHEEL'],
  ['tactical-equipment-charge',620,180,'bar','TACTICAL EQUIPMENT CHARGE'],
  ['reload-state-indicator',460,180,'bar','RELOAD STATE INDICATOR'],
  ['low-ammo-warning',460,180,'panel','LOW AMMO WARNING'],
  ['low-health-vignette-overlay',1920,1080,'overlay','LOW HEALTH SCREEN VIGNETTE'],
  ['armor-break-hit-alert',500,180,'panel','ARMOR BREAK ALERT'],
  ['grenade-danger-warning',600,220,'panel','GRENADE DANGER WARNING'],
  ['zone-damage-warning',600,220,'panel','ZONE DAMAGE WARNING'],
  ['air-drop-alert-banner',840,190,'panel','AIR DROP ALERT'],
  ['supply-drop-marker',480,560,'marker','SUPPLY DROP MARKER'],
  ['vehicle-entry-prompt',560,180,'button','VEHICLE ENTRY PROMPT'],
  ['match-phase-notification',740,180,'panel','MATCH PHASE NOTIFICATION'],
  ['squad-voice-status',620,180,'squad','SQUAD VOICE STATUS'],
  ['network-ping-status',480,180,'badge','NETWORK PING STATUS'],
  ['spectator-player-card',720,260,'panel','SPECTATOR PLAYER CARD']
 ];
}
function buildGeneArtUiSpecializedComponents(pack){
 const p=pack.palette,a=p[1],b=p[2],c=p[3],items=[];
 const specs=geneArtUiSpecializedSpecs(pack.specializedUi);
 const txt=(x,y,t,size,color)=>geneArtUiText(x,y,t,size,color||'#f4f8ff',850);
 const add=(name,w,h,body)=>items.push({name:name,width:w,height:h,svg:geneArtUiCutoutSvg(pack,w,h,body)});
 const slug=(v)=>String(v).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 specs.forEach((spec,index)=>{
  const name=String(index+21).padStart(2,'0')+'-'+spec[0],w=spec[1],h=spec[2],type=spec[3],label=spec[4];
  const m=Math.max(8,Math.round(Math.min(w,h)*.035)),cut=Math.max(14,Math.round(Math.min(w,h)*.065)),sw=Math.max(2,Math.round(Math.min(w,h)*.009));
  const outer='M'+(m+cut)+' '+m+'H'+(w-m-cut)+'L'+(w-m)+' '+(m+cut)+'V'+(h-m-cut)+'L'+(w-m-cut)+' '+(h-m)+'H'+(m+cut)+'L'+m+' '+(h-m-cut)+'V'+(h?m+cut:m)+'Z';
  const inner='M'+(m+cut+sw*3)+' '+(m+sw*3)+'H'+(w-m-cut-sw*3)+'L'+(w-m-sw*3)+' '+(m+cut+sw*3)+'V'+(h-m-cut-sw*3)+'L'+(w-m-cut-sw*3)+' '+(h-m-sw*3)+'H'+(m+cut+sw*3)+'L'+(m+sw*3)+' '+(h-m-cut-sw*3)+'V'+(m+cut+sw*3)+'Z';
  const corners='<path d="M'+m+' '+(m+cut)+'V'+m+'H'+(m+cut)+'M'+(w-m-cut)+' '+m+'H'+(w-m)+'V'+(m+cut)+'M'+m+' '+(h-m-cut)+'V'+(h-m)+'H'+(m+cut)+'M'+(w-m-cut)+' '+(h-m)+'H'+(w-m)+'V'+(h-m-cut)+'" fill="none" stroke="'+a+'" stroke-width="'+(sw*2.3)+'" stroke-linecap="square"/>'+
   '<circle cx="'+(m+cut*.48)+'" cy="'+(m+cut*.48)+'" r="'+Math.max(3,sw*1.4)+'" fill="'+c+'"/><circle cx="'+(w-m-cut*.48)+'" cy="'+(m+cut*.48)+'" r="'+Math.max(3,sw*1.4)+'" fill="'+c+'"/><circle cx="'+(m+cut*.48)+'" cy="'+(h-m-cut*.48)+'" r="'+Math.max(3,sw*1.4)+'" fill="'+c+'"/><circle cx="'+(w-m-cut*.48)+'" cy="'+(h-m-cut*.48)+'" r="'+Math.max(3,sw*1.4)+'" fill="'+c+'"/>';
  const frame='<path d="'+outer+'" fill="none" stroke="'+a+'" stroke-width="'+sw*2.2+'" stroke-linejoin="round" filter="url(#cut-shadow)"/><path d="'+inner+'" fill="none" stroke="'+b+'" stroke-opacity=".8" stroke-width="'+sw+'" stroke-dasharray="'+Math.max(8,sw*5)+' '+Math.max(5,sw*3)+'"/>'+corners+
   '<path d="M'+(w*.34)+' '+m+'H'+(w*.44)+'M'+(w*.56)+' '+m+'H'+(w*.66)+'M'+(w*.34)+' '+(h-m)+'H'+(w*.44)+'M'+(w*.56)+' '+(h-m)+'H'+(w*.66)+'" stroke="'+c+'" stroke-width="'+sw*1.7+'" stroke-linecap="round"/>';
  let body='';
  if(type==='frame'){
   body=frame;
   if(h<300||w<300) body+='<path d="M'+(m+cut*.3)+' '+(h*.5)+'H'+(m+cut*1.1)+'M'+(w-m-cut*1.1)+' '+(h*.5)+'H'+(w-m-cut*.3)+'" stroke="'+c+'" stroke-width="'+sw*2+'" stroke-linecap="round"/>';
  }else if(type==='overlay'){
   const topH=Math.max(52,Math.round(h*.115)),botH=Math.max(64,Math.round(h*.16));
   body='<path d="M0 0H'+w+'V'+topH+'L'+(w*.86)+' '+(topH*.76)+'H'+(w*.14)+'L0 '+topH+'Z" fill="#071321" fill-opacity=".78" stroke="'+a+'" stroke-width="'+sw*2+'"/>'+
    '<path d="M0 '+(h-botH)+'L'+(w*.14)+' '+(h-botH*.76)+'H'+(w*.86)+'L'+w+' '+(h-botH)+'V'+h+'H0Z" fill="#071321" fill-opacity=".84" stroke="'+a+'" stroke-width="'+sw*2+'"/>'+
    '<path d="M0 '+topH+'V'+(h-botH)+'M'+w+' '+topH+'V'+(h-botH)+'" stroke="'+b+'" stroke-width="'+sw*1.5+'" stroke-dasharray="12 10"/>'+
    '<path d="M'+(w*.08)+' '+(topH*.66)+'H'+(w*.3)+'M'+(w*.7)+' '+(topH*.66)+'H'+(w*.92)+'M'+(w*.08)+' '+(h-botH*.38)+'H'+(w*.32)+'M'+(w*.68)+' '+(h-botH*.38)+'H'+(w*.92)+'" stroke="'+c+'" stroke-width="'+sw*1.8+'"/>'+
    corners;
   if(pack.specializedUi==='battle-royale') body+='<rect x="0" y="0" width="'+w+'" height="'+h+'" fill="none" stroke="'+b+'" stroke-opacity=".26" stroke-width="'+sw*4+'"/>';
  }else if(type==='panel'){
   const r=Math.max(12,Math.round(Math.min(w,h)*.055)),head=Math.max(34,Math.round(h*.23));
   body='<rect x="'+m+'" y="'+m+'" width="'+(w-m*2)+'" height="'+(h-m*2)+'" rx="'+r+'" fill="url(#cut-plate)" stroke="'+a+'" stroke-width="'+sw*2+'"/>'+
    '<path d="M'+(m+r*.7)+' '+(m+head)+'H'+(w-m-r*.7)+'" stroke="'+b+'" stroke-opacity=".74" stroke-width="'+sw*1.5+'"/>'+
    '<path d="M'+(m+18)+' '+(m+head*.52)+'H'+(w-m-18)+'" stroke="'+c+'" stroke-opacity=".34" stroke-width="'+sw+'"/>'+
    '<circle cx="'+(m+22)+'" cy="'+(m+head*.52)+'" r="'+Math.max(4,sw*1.7)+'" fill="'+c+'" filter="url(#cut-glow)"/>'+
    txt(m+42,m+head*.64,label,Math.max(10,Math.min(21,Math.round(h*.075))),'#e9f2fb')+
    '<path d="M'+(m+26)+' '+(m+head+Math.round(h*.16))+'H'+(w-m-34)+'M'+(m+26)+' '+(m+head+Math.round(h*.3))+'H'+(w-m-90)+'M'+(m+26)+' '+(m+head+Math.round(h*.44))+'H'+(w-m-60)+'" stroke="#9db4c8" stroke-opacity=".46" stroke-width="'+Math.max(2,sw*1.3)+'" stroke-linecap="round"/>'+
    '<path d="M'+(w-m-74)+' '+(h-m-32)+'h48" stroke="'+a+'" stroke-width="'+sw*2+'" stroke-linecap="round"/>';
  }else if(type==='bar'){
   const barX=m+Math.max(18,w*.08),barW=w-2*barX,barH=Math.max(13,Math.min(34,h*.2)),barY=h*.58;
   body='<rect x="'+m+'" y="'+m+'" width="'+(w-m*2)+'" height="'+(h-m*2)+'" rx="'+Math.max(10,h*.1)+'" fill="#081522" fill-opacity=".96" stroke="'+a+'" stroke-width="'+sw*2+'"/>'+
    txt(barX,h*.34,label,Math.max(12,Math.min(23,h*.14)),'#eaf3fc')+
    '<rect x="'+barX+'" y="'+barY+'" width="'+barW+'" height="'+barH+'" rx="'+barH/2+'" fill="#040b13" stroke="#51657a" stroke-width="'+sw+'"/>'+
    '<rect x="'+barX+'" y="'+barY+'" width="'+(barW*(.58+(index%4)*.09))+'" height="'+barH+'" rx="'+barH/2+'" fill="url(#cut-accent)" filter="url(#cut-glow)"/>'+
    Array.from({length:10},(_,i)=>'<path d="M'+(barX+i*barW/9)+' '+(barY-7)+'v'+(barH+14)+'" stroke="#e3eff9" stroke-opacity=".32" stroke-width="'+Math.max(1,sw/2)+'"/>').join('')+
    txt(w-m-68,h*.35,String(58+(index*7)%41)+'% ',Math.max(11,Math.min(20,h*.13)),c);
  }else if(type==='button'){
   const bw=w*.76,bh=h*.48,bx=(w-bw)/2,by=(h-bh)/2;
   body='<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="'+Math.max(10,bh*.22)+'" fill="#071321" stroke="'+a+'" stroke-width="'+sw*2.2+'" filter="url(#cut-shadow)"/>'+
    '<rect x="'+(bx+sw*2)+'" y="'+(by+sw*2)+'" width="'+(bw-sw*4)+'" height="'+(bh-sw*4)+'" rx="'+Math.max(7,bh*.17)+'" fill="url(#cut-accent-soft)" stroke="'+b+'" stroke-width="'+sw+'"/>'+
    '<path d="M'+(bx+18)+' '+(by+bh*.25)+'H'+(bx+bw-18)+'" stroke="'+c+'" stroke-opacity=".4" stroke-width="'+sw+'"/>'+
    txt(w*.25,h*.57,label,Math.max(11,Math.min(22,bh*.28)),'#f5f9ff')+
    '<path d="m'+(bx+bw*.83)+' '+(by+bh*.42)+' 12 10-12 10" fill="none" stroke="'+c+'" stroke-width="'+sw*2+'" stroke-linecap="round" stroke-linejoin="round"/>';
  }else if(type==='map'){
   const cx=w/2,cy=h/2,rad=Math.min(w,h)*.38;
   body='<circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'" fill="#0a1c29" stroke="'+a+'" stroke-width="'+sw*2.2+'"/>'+
    '<circle cx="'+cx+'" cy="'+cy+'" r="'+(rad*.77)+'" fill="none" stroke="'+b+'" stroke-width="'+sw+'" stroke-dasharray="7 7"/>'+
    '<path d="M'+cx+' '+(cy-rad*.94)+'V'+(cy+rad*.94)+'M'+(cx-rad*.94)+' '+cy+'H'+(cx+rad*.94)+'M'+(cx-rad*.65)+' '+(cy-rad*.65)+'L'+(cx+rad*.65)+' '+(cy+rad*.65)+'M'+(cx+rad*.65)+' '+(cy-rad*.65)+'L'+(cx-rad*.65)+' '+(cy+rad*.65)+'" stroke="#91a9bf" stroke-opacity=".22" stroke-width="'+sw+'"/>'+
    '<path d="M'+(cx-rad*.7)+' '+(cy+rad*.5)+'L'+(cx-rad*.25)+' '+(cy+rad*.12)+'L'+(cx+rad*.05)+' '+(cy+rad*.28)+'L'+(cx+rad*.58)+' '+(cy-rad*.5)+'" fill="none" stroke="'+c+'" stroke-width="'+sw*2.5+'" stroke-linecap="round"/>'+
    '<circle cx="'+(cx+rad*.58)+'" cy="'+(cy-rad*.5)+'" r="'+sw*3+'" fill="'+c+'" filter="url(#cut-glow)"/>'+
    '<path d="M'+(cx-rad*.1)+' '+(cy-rad*.9)+'l'+(rad*.12)+' '+(rad*.26)+'h'+(-rad*.24)+'z" fill="'+a+'"/>';
  }else if(type==='compass'){
   const mid=h*.55;
   body='<rect x="'+m+'" y="'+(h*.19)+'" width="'+(w-m*2)+'" height="'+(h*.62)+'" rx="'+(h*.18)+'" fill="#071421" fill-opacity=".9" stroke="'+a+'" stroke-width="'+sw*1.8+'"/>'+
    '<path d="M'+(m+18)+' '+mid+'H'+(w-m-18)+'" stroke="'+b+'" stroke-width="'+sw+'"/>'+
    Array.from({length:25},(_,i)=>{const x=m+30+i*(w-2*m-60)/24,tall=i%6===0? h*.25:i%3===0?h*.16:h*.09;return '<path d="M'+x+' '+(mid-tall/2)+'v'+tall+'" stroke="'+(i%6===0?c:a)+'" stroke-width="'+(i%6===0?sw*1.8:sw)+'"/>';}).join('')+
    ['W','NW','N','NE','E'].map((v,i)=>txt(m+50+i*(w-2*m-100)/4,h*.43,v,Math.max(10,h*.12),i===2?c:'#c2d2df')).join('')+
    '<path d="m'+(w/2)+' '+(h*.72)+'-12 20h24z" fill="'+c+'" filter="url(#cut-glow)"/>';
  }else if(type==='reticle'){
   const cx=w/2,cy=h/2,r=Math.min(w,h)*.28,gap=Math.max(12,r*.2);
   body='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+a+'" stroke-width="'+sw*1.5+'" stroke-dasharray="20 13"/>'+
    '<path d="M'+cx+' '+(cy-r-gap)+'V'+(cy-gap)+'M'+cx+' '+(cy+gap)+'V'+(cy+r+gap)+'M'+(cx-r-gap)+' '+cy+'H'+(cx-gap)+'M'+(cx+gap)+' '+cy+'H'+(cx+r+gap)+'" stroke="'+b+'" stroke-width="'+sw*2.2+'" stroke-linecap="round"/>'+
    '<path d="m'+cx+' '+(cy-10)+' 10 10-10 10-10-10z" fill="none" stroke="'+c+'" stroke-width="'+sw*1.4+'"/>'+
    '<circle cx="'+cx+'" cy="'+cy+'" r="'+sw*1.4+'" fill="'+c+'" filter="url(#cut-glow)"/>'+
    '<path d="M'+(cx-r*.8)+' '+(cy-r*.8)+'l-12-12m'+(cx+r*.8)+' '+(cy-r*.8)+'l12-12m'+(cx-r*.8)+' '+(cy+r*.8)+'l-12 12m'+(cx+r*.8)+' '+(cy+r*.8)+'l12 12" stroke="'+a+'" stroke-width="'+sw*1.8+'" stroke-linecap="round"/>';
  }else if(type==='badge'){
   const cx=w/2,cy=h/2,r=Math.min(w,h)*.33;
   body='<path d="M'+cx+' '+(cy-r*1.35)+'L'+(cx+r*1.18)+' '+(cy-r*.68)+'L'+(cx+r*1.18)+' '+(cy+r*.52)+'L'+cx+' '+(cy+r*1.35)+'L'+(cx-r*1.18)+' '+(cy+r*.52)+'L'+(cx-r*1.18)+' '+(cy-r*.68)+'Z" fill="url(#cut-plate)" stroke="'+a+'" stroke-width="'+sw*2.2+'"/>'+
    '<circle cx="'+cx+'" cy="'+(cy-r*.15)+'" r="'+r*.55+'" fill="url(#cut-accent-soft)" stroke="'+c+'" stroke-width="'+sw+'"/>'+
    '<path d="m'+(cx-r*.24)+' '+(cy-r*.1)+'l'+(r*.2)+' '+(r*.22)+' '+(r*.45)+'-'+(r*.52)+'" fill="none" stroke="#f5fbff" stroke-width="'+sw*2+'" stroke-linecap="round" stroke-linejoin="round"/>'+
    txt(w*.28,h*.86,label,Math.max(9,h*.1),'#eff6fc');
  }else if(type==='weapon'){
   body='<rect x="'+m+'" y="'+(h*.16)+'" width="'+(w-m*2)+'" height="'+(h*.68)+'" rx="'+(h*.16)+'" fill="#071421" stroke="'+a+'" stroke-width="'+sw*1.7+'"/>'+
    '<path d="M'+(w*.12)+' '+(h*.48)+'h'+(w*.2)+'l'+(w*.06)+'-'+(h*.1)+'h'+(w*.26)+'l'+(w*.06)+' '+(h*.1)+'h'+(w*.25)+'v'+(h*.08)+'h-'+(w*.24)+'l-'+(w*.03)+' '+(h*.2)+'h-'+(w*.08)+'l-'+(w*.02)+'-'+(h*.2)+'h-'+(w*.2)+'l-'+(w*.04)+' '+(h*.12)+'h-'+(w*.1)+'v-'+(h*.2)+'h-'+(w*.16)+'z" fill="#536a7d" stroke="'+b+'" stroke-width="'+sw+'"/>'+
    '<path d="M'+(w*.2)+' '+(h*.4)+'h'+(w*.22)+'m'+(w*.05)+' 0h'+(w*.2)+'m'+(w*.1)+' 0h'+(w*.12)+'" stroke="'+c+'" stroke-width="'+sw*1.8+'" stroke-linecap="round"/>'+
    txt(w*.12,h*.31,'WEAPON / READY',Math.max(9,h*.1),'#c8d7e5')+
    txt(w*.64,h*.75,'30  /  180',Math.max(12,h*.16),'#f7fbff');
  }else if(type==='feed'){
   const rows=type==='feed'?3:2;
   body=Array.from({length:rows},(_,i)=>{const y=m+i*(h-2*m)/rows,hh=(h-2*m)/rows-5;return '<rect x="'+m+'" y="'+y+'" width="'+(w-2*m)+'" height="'+hh+'" rx="'+Math.max(6,hh*.2)+'" fill="#081522" fill-opacity=".94" stroke="'+(i===0?a:b)+'" stroke-opacity=".68"/>'+
    '<circle cx="'+(m+hh*.48)+'" cy="'+(y+hh*.5)+'" r="'+hh*.22+'" fill="url(#cut-accent-soft)" stroke="'+c+'"/>'+
    '<path d="M'+(m+hh*.36)+' '+(y+hh*.5)+'h'+(hh*.24)+'m-'+(hh*.12)+'-'+(hh*.12)+'v'+(hh*.24)+'" stroke="'+c+'" stroke-width="'+Math.max(2,sw)+'"/>'+
    txt(m+hh*.95,y+hh*.43,i===0?'NOVA-07':'SQUAD / '+(i+1),Math.max(9,hh*.17),'#edf5fc')+
    txt(w-m-hh*1.5,y+hh*.43,'ELIMINATED',Math.max(8,hh*.14),i===0?c:'#a9bdce');}).join('');
  }else if(type==='squad'){
   body=Array.from({length:4},(_,i)=>{const y=m+i*(h-2*m)/4,hh=(h-2*m)/4-5;return '<rect x="'+m+'" y="'+y+'" width="'+(w-2*m)+'" height="'+hh+'" rx="'+Math.max(6,hh*.2)+'" fill="#091725" stroke="'+[a,b,c,a][i]+'" stroke-opacity=".72"/>'+
    '<circle cx="'+(m+hh*.48)+'" cy="'+(y+hh*.5)+'" r="'+hh*.23+'" fill="'+[a,b,c,a][i]+'" fill-opacity=".18" stroke="'+[a,b,c,a][i]+'"/>'+
    txt(m+hh*.88,y+hh*.42,'TEAM '+(i+1)+'  /  PLAYER 0'+(i+1),Math.max(9,hh*.16),'#f0f6fc')+
    '<rect x="'+(w-m-hh*2.4)+'" y="'+(y+hh*.34)+'" width="'+(hh*1.35)+'" height="'+Math.max(5,hh*.12)+'" rx="4" fill="#263a4b"/><rect x="'+(w-m-hh*2.4)+'" y="'+(y+hh*.34)+'" width="'+(hh*.92)+'" height="'+Math.max(5,hh*.12)+'" rx="4" fill="'+[a,b,c,a][i]+'"/>';}).join('');
  }else if(type==='indicator'){
   const cx=w/2,cy=h/2,r=Math.min(w,h)*.34;
   body='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+b+'" stroke-opacity=".18" stroke-width="'+sw*5+'" stroke-dasharray="24 18"/>'+
    '<path d="M'+cx+' '+(cy-r)+'Q'+(cx+r*.24)+' '+(cy-r*.3)+' '+(cx+r*.72)+' '+(cy-r*.72)+'M'+(cx+r)+' '+cy+'Q'+(cx+r*.3)+' '+(cy+r*.22)+' '+(cx+r*.72)+' '+(cy+r*.72)+'M'+cx+' '+(cy+r)+'Q'+(cx-r*.25)+' '+(cy+r*.3)+' '+(cx-r*.72)+' '+(cy+r*.72)+'M'+(cx-r)+' '+cy+'Q'+(cx-r*.3)+' '+(cy-r*.24)+' '+(cx-r*.72)+' '+(cy-r*.72)+'" fill="none" stroke="'+a+'" stroke-width="'+sw*3+'" stroke-linecap="round"/>'+
    '<path d="m'+cx+' '+(cy-r-20)+'-18 28h36zM'+(cx+r+20)+' '+cy+'l-28-18v36zM'+cx+' '+(cy+r+20)+'l-18-28h36zM'+(cx-r-20)+' '+cy+'l28-18v36z" fill="'+c+'" filter="url(#cut-glow)"/>'+
    '<circle cx="'+cx+'" cy="'+cy+'" r="'+Math.max(5,sw*2)+'" fill="#f7fbff"/>';
  }else if(type==='marker'){
   const cx=w/2,cy=h*.46,r=Math.min(w,h)*.22;
   body='<path d="M'+cx+' '+(cy+r*1.9)+'Q'+(cx-r*1.75)+' '+(cy-r*.15)+' '+(cx-r*1.28)+' '+(cy-r*1.18)+'Q'+cx+' '+(cy-r*2.25)+' '+(cx+r*1.28)+' '+(cy-r*1.18)+'Q'+(cx+r*1.75)+' '+(cy-r*.15)+' '+cx+' '+(cy+r*1.9)+'Z" fill="url(#cut-accent-soft)" stroke="'+a+'" stroke-width="'+sw*2+'"/>'+
    '<circle cx="'+cx+'" cy="'+(cy-r*.65)+'" r="'+r*.56+'" fill="#0a1723" stroke="'+c+'" stroke-width="'+sw*1.5+'"/>'+
    '<path d="M'+(cx-r*.35)+' '+(cy-r*.65)+'h'+(r*.7)+'m-'+(r*.35)+'-'+(r*.35)+'v'+(r*.7)+'" stroke="#f3f8fc" stroke-width="'+sw*1.5+'" stroke-linecap="round"/>'+
    txt(w*.3,h*.91,label,Math.max(9,h*.08),'#edf5fc');
  }
  add(name,w,h,body);
 });
 return items;
}
function geneArtUiSpecializedPreviewSample(type,x,y,a,b,c,idx){
 if(type==='frame'||type==='overlay') return '<path d="M'+(x+20)+' '+(y+66)+'V'+(y+20)+'H'+(x+76)+'M'+(x+286)+' '+(y+20)+'H'+(x+342)+'V'+(y+66)+'M'+(x+20)+' '+(y+110)+'V'+(y+156)+'H'+(x+76)+'M'+(x+286)+' '+(y+156)+'H'+(x+342)+'V'+(y+110)+'" fill="none" stroke="'+a+'" stroke-width="5"/><path d="M'+(x+34)+' '+(y+44)+'H'+(x+328)+'M'+(x+34)+' '+(y+132)+'H'+(x+328)+'" stroke="'+b+'" stroke-width="2" stroke-dasharray="6 6"/>';
 if(type==='bar') return '<rect x="'+(x+28)+'" y="'+(y+72)+'" width="310" height="22" rx="11" fill="#08131f" stroke="'+a+'"/><rect x="'+(x+28)+'" y="'+(y+72)+'" width="'+(180+idx%5*23)+'" height="22" rx="11" fill="url(#cut-accent)"/><path d="M'+(x+28)+' '+(y+50)+'H'+(x+338)+'" stroke="'+b+'" stroke-width="2"/>';
 if(type==='reticle'||type==='indicator') return '<circle cx="'+(x+184)+'" cy="'+(y+98)+'" r="48" fill="none" stroke="'+a+'" stroke-width="4" stroke-dasharray="12 8"/><path d="M'+(x+184)+' '+(y+34)+'v42m0 44v42m-64-64h42m44 0h42" stroke="'+b+'" stroke-width="5"/><circle cx="'+(x+184)+'" cy="'+(y+98)+'" r="7" fill="'+c+'"/>';
 if(type==='compass') return '<path d="M'+(x+28)+' '+(y+100)+'H'+(x+338)+'" stroke="'+a+'" stroke-width="3"/>'+Array.from({length:13},(_,i)=>'<path d="M'+(x+34+i*25)+' '+(y+70)+'v'+(i%3===0?58:28)+'" stroke="'+(i%3===0?c:b)+'" stroke-width="3"/>').join('')+'<path d="m'+(x+184)+' '+(y+56)+'-12 20h24z" fill="'+c+'"/>';
 if(type==='map') return '<circle cx="'+(x+184)+'" cy="'+(y+98)+'" r="65" fill="#0c1f2d" stroke="'+a+'" stroke-width="4"/><circle cx="'+(x+184)+'" cy="'+(y+98)+'" r="40" fill="none" stroke="'+b+'" stroke-dasharray="6 6"/><path d="M'+(x+132)+' '+(y+124)+'l42-50 40 25 42-38" fill="none" stroke="'+c+'" stroke-width="4"/>';
 if(type==='weapon') return '<path d="M'+(x+45)+' '+(y+100)+'h90l22-20h72l20 20h54v20h-68l-12 36h-23l-8-36h-89z" fill="#52697d" stroke="'+a+'" stroke-width="3"/><path d="M'+(x+68)+' '+(y+92)+'h70m42 0h76" stroke="'+c+'" stroke-width="4"/>';
 if(type==='squad'||type==='feed') return Array.from({length:3},(_,i)=>'<rect x="'+(x+32)+'" y="'+(y+45+i*38)+'" width="304" height="28" rx="7" fill="#0a1927" stroke="'+[a,b,c][i]+'"/><circle cx="'+(x+48)+'" cy="'+(y+59+i*38)+'" r="7" fill="'+[a,b,c][i]+'"/><path d="M'+(x+68)+' '+(y+58+i*38)+'h100m18 0h116" stroke="#a8bdd0" stroke-width="4" stroke-linecap="round" opacity=".65"/>').join('');
 if(type==='badge') return '<path d="m184 35 55 32v62l-55 32-55-32V67z" fill="url(#cut-accent-soft)" stroke="'+a+'" stroke-width="4"/><path d="m156 96 20 20 40-45" fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="round"/>';
 if(type==='button') return '<rect x="'+(x+42)+'" y="'+(y+62)+'" width="284" height="74" rx="15" fill="url(#cut-accent-soft)" stroke="'+a+'" stroke-width="3"/><path d="M'+(x+66)+' '+(y+82)+'H'+(x+300)+'" stroke="'+b+'" stroke-width="3"/><path d="m'+(x+285)+' '+(y+102)+' 12 10-12 10" fill="none" stroke="'+c+'" stroke-width="4"/>';
 return '<rect x="'+(x+35)+'" y="'+(y+44)+'" width="300" height="110" rx="14" fill="#0b1826" stroke="'+a+'" stroke-width="3"/><path d="M'+(x+55)+' '+(y+82)+'H'+(x+310)+'M'+(x+55)+' '+(y+112)+'H'+(x+270)+'" stroke="'+b+'" stroke-width="4" stroke-linecap="round"/>';
}
function geneArtUiSpecializedPreviewSvg(pack,slide){
 const p=pack.palette,a=p[1],b=p[2],c=p[3],isBattle=pack.specializedUi==='battle-royale';
 const title=(x,y,t,size,col)=>geneArtUiText(x,y,t,size||16,col||'#f3f7ff',900);
 const panel=(x,y,w,h,edge)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="16" fill="#091725" fill-opacity=".94" stroke="'+edge+'" stroke-opacity=".78" stroke-width="2"/>';
 const bg='<defs><linearGradient id="spec-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="#050a12"/></linearGradient><linearGradient id="spec-accent" x1="0" y1="0" x2="1" y2="0"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient><pattern id="spec-grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#a8bfd5" stroke-opacity=".07"/></pattern><radialGradient id="spec-glow"><stop stop-color="'+a+'" stop-opacity=".25"/><stop offset="1" stop-color="'+a+'" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#spec-bg)"/><rect width="1600" height="1000" fill="url(#spec-grid)"/><circle cx="1220" cy="220" r="480" fill="url(#spec-glow)"/>';
 const header=panel(38,28,1524,78,a)+title(70,74,'GENEART  /  '+(isBattle?'BATTLE ROYALE HUD COLLECTION':'GAME SCREEN BORDER COLLECTION'),15,'#d7e3ed')+title(1060,74,'60 INDIVIDUAL CUT-OUT ASSETS',12,c);
 let body='';
 if(slide===0&& !isBattle){
  body=title(70,151,'01  /  COMPLETE SCREEN FRAME SYSTEM',12,c)+panel(80,184,1440,710,a)+
   '<rect x="112" y="214" width="1376" height="650" rx="12" fill="#07111b" stroke="'+b+'" stroke-opacity=".4"/>'+
   '<path d="M118 308V230H206M1394 230H1482V308M118 770V848H206M1394 848H1482V770" fill="none" stroke="'+a+'" stroke-width="8"/>'+
   '<path d="M118 280H1482M118 802H1482" stroke="'+b+'" stroke-opacity=".45" stroke-width="2"/>'+
   '<path d="M490 230H670M930 230H1110M490 848H670M930 848H1110" stroke="'+c+'" stroke-width="3"/>'+
   panel(154,246,350,110,b)+title(184,284,'PLAYER / OPERATIVE',11,'#a8bdd0')+title(184,322,'NOVA  /  LEVEL 42',22,'#f4f8fc')+
   panel(1110,246,340,110,b)+title(1140,284,'WORLD / SESSION',11,'#a8bdd0')+title(1140,322,'ZONE 07  ·  ONLINE',19,'#f4f8fc')+
   panel(154,700,430,112,a)+title(184,743,'VITALITY  /  SHIELD',11,'#b9c9d8')+
   '<rect x="184" y="760" width="354" height="12" rx="6" fill="#111f2c"/><rect x="184" y="760" width="280" height="12" rx="6" fill="'+a+'"/><rect x="184" y="783" width="354" height="8" rx="4" fill="#111f2c"/><rect x="184" y="783" width="228" height="8" rx="4" fill="'+b+'"/>'+
   panel(1080,700,370,112,b)+title(1110,743,'QUEST / OBJECTIVE',11,'#b9c9d8')+title(1110,779,'Reach the signal tower',16,'#f4f8fc')+
   panel(620,700,360,112,c)+title(650,743,'QUICK ACCESS',11,'#b9c9d8')+
   Array.from({length:4},(_,i)=>'<rect x="'+(650+i*76)+'" y="756" width="60" height="42" rx="8" fill="#0a1724" stroke="'+[a,b,c,a][i]+'"/><path d="m'+(680+i*76)+' 765 12 12-12 12-12-12z" fill="'+[a,b,c,a][i]+'"/>').join('')+
   title(80,930,'MODULAR EDGES  /  CORNER ORNAMENTS  /  PANEL FRAMES  /  BARS  /  BUTTONS',11,'#a9bdcb');
 }else if(slide===0&&isBattle){
  body=title(70,151,'01  /  BATTLEFIELD HUD — FULL MATCH LAYOUT',12,c)+
   '<rect x="64" y="174" width="1472" height="736" rx="18" fill="#101e25" stroke="'+a+'" stroke-width="3"/>'+
   '<rect x="84" y="194" width="1432" height="696" rx="10" fill="#30444a"/>'+
   '<path d="M84 520 260 360 430 470 640 280 840 472 1050 300 1250 470 1516 330V890H84Z" fill="#263c3d"/>'+
   '<path d="M84 680 300 560 500 640 720 520 930 660 1180 540 1516 650V890H84Z" fill="#192e2b"/>'+
   '<path d="M84 794 250 716 470 782 690 690 900 785 1120 706 1335 790 1516 720V890H84Z" fill="#12231f"/>'+
   '<path d="M84 194H1516V260H84Z" fill="#07121c" fill-opacity=".72"/>'+
   '<path d="M84 194V890M1516 194V890" stroke="'+b+'" stroke-opacity=".35" stroke-width="3"/>'+
   panel(105,214,330,236,a)+title(130,250,'SQUAD / 04',12,c)+
   Array.from({length:4},(_,i)=>'<rect x="124" y="'+(270+i*40)+'" width="292" height="32" rx="6" fill="#0e1b25" stroke="'+[a,b,c,a][i]+'" stroke-opacity=".65"/><circle cx="143" cy="'+(286+i*40)+'" r="7" fill="'+[a,b,c,a][i]+'"/>'+title(160,291+i*40,'PLAYER 0'+(i+1),9,'#eaf2f6')+'<rect x="320" y="'+(280+i*40)+'" width="74" height="7" rx="3" fill="#253b42"/><rect x="320" y="'+(280+i*40)+'" width="'+(54-i*5)+'" height="7" rx="3" fill="'+[a,b,c,a][i]+'"/>').join('')+
   panel(1214,214,274,260,b)+title(1240,250,'TACTICAL MAP',11,c)+
   '<circle cx="1352" cy="348" r="86" fill="#172d33" stroke="'+a+'" stroke-width="3"/><circle cx="1352" cy="348" r="62" fill="none" stroke="'+b+'" stroke-width="2" stroke-dasharray="7 6"/><path d="M1270 348H1434M1352 266V430" stroke="#d4e3e7" stroke-opacity=".18"/><path d="M1300 394 1338 360 1366 372 1400 318" fill="none" stroke="'+c+'" stroke-width="4"/><circle cx="1400" cy="318" r="7" fill="'+c+'"/>'+
   panel(610,208,380,72,b)+title(645,253,'N  ·  345     NE  ·  030     E',14,'#eff5f7')+
   panel(1100,500,388,178,b)+title(1128,538,'ELIMINATION FEED',11,c)+
   Array.from({length:3},(_,i)=>title(1128,575+i*34,'SQUAD '+(i+1)+'  /  ELIMINATED',10,'#e5edf0')).join('')+
   '<path d="M800 490v35m0 56v35m-64-63h42m44 0h42" stroke="#e8f4f2" stroke-width="3" opacity=".72"/><circle cx="800" cy="553" r="8" fill="none" stroke="'+c+'" stroke-width="2"/>'+
   panel(110,720,450,144,a)+title(140,758,'VITALS / BOOST',11,c)+
   '<rect x="140" y="776" width="375" height="13" rx="6" fill="#182a2d"/><rect x="140" y="776" width="310" height="13" rx="6" fill="'+a+'"/><rect x="140" y="800" width="375" height="10" rx="5" fill="#182a2d"/><rect x="140" y="800" width="260" height="10" rx="5" fill="'+b+'"/>'+
   panel(1070,714,418,166,a)+title(1100,752,'PRIMARY WEAPON',11,c)+
   '<path d="M1110 794h110l24-18h76l18 18h90v17h-85l-16 32h-28l-10-32h-130l-16 20h-26l4-37z" fill="#647b80" stroke="'+b+'" stroke-width="2"/>'+title(1100,861,'30 / 180     AUTO',12,'#f5f8f8')+
   title(610,925,'ALIVE 24     ELIMS 05     ZONE 02:18',12,'#dbe7e9');
 }else if(slide===1){
  const specs=geneArtUiSpecializedSpecs(pack.specializedUi);
  body=title(58,154,'CUT-OUT COMPONENT LIBRARY  /  '+specs.length+' SPECIALIST ELEMENTS + 20 CORE UI PIECES',17,'#f4f8ff')+
   title(60,184,'Each piece is exported as a separate file with transparent PNG edges and editable SVG.',11,'#a7bdd1')+
   specs.slice(0,16).map((spec,i)=>{const x=44+(i%4)*382,y=210+Math.floor(i/4)*174,co=[a,b,c][i%3];return panel(x,y,364,154,co)+title(x+18,y+29,String(i+21).padStart(2,'0')+'  /  '+spec[4],9,'#dce7f0')+geneArtUiSpecializedPreviewSample(spec[3],x,y,co,b,c,i);}).join('')+
   title(58,930,'60 INDIVIDUAL FILES  /  PNG · JPG · SVG  /  ZIP CONTAINS EACH ELEMENT SEPARATELY',11,c);
 }else{
  body=title(58,154,'RESPONSIVE / DESKTOP + MOBILE HUD LAYOUTS',17,'#f4f8ff')+
   title(60,184,'Use the same visual system across widescreen, ultrawide and portrait game displays.',11,'#a7bdd1')+
   panel(60,218,990,690,a)+'<rect x="82" y="242" width="946" height="650" rx="12" fill="#081521" stroke="'+b+'" stroke-width="2"/>'+
   '<path d="M98 315V258H158M950 258H1010V315M98 820V876H158M950 876H1010V820" fill="none" stroke="'+a+'" stroke-width="6"/>'+
   '<rect x="230" y="270" width="640" height="52" rx="10" fill="#102333" stroke="'+b+'"/>'+title(260,303,isBattle?'SQUAD  /  ZONE  /  COMPASS':'GAME HUD  /  STATUS  /  OBJECTIVES',12,'#f4f8fb')+
   panel(110,354,270,182,b)+title(135,389,'LEFT STATUS PANEL',10,c)+
   Array.from({length:3},(_,i)=>'<rect x="136" y="'+(414+i*34)+'" width="218" height="13" rx="6" fill="#1c3040"/><rect x="136" y="'+(414+i*34)+'" width="'+[172,142,190][i]+'" height="13" rx="6" fill="'+[a,b,c][i]+'"/>').join('')+
   panel(700,354,276,182,c)+title(726,389,'MAP / INFO PANEL',10,c)+
   '<circle cx="838" cy="462" r="60" fill="#142d3a" stroke="'+a+'" stroke-width="2"/><circle cx="838" cy="462" r="38" fill="none" stroke="'+b+'" stroke-dasharray="5 5"/>'+
   panel(110,714,866,128,a)+title(140,755,'BOTTOM STATUS / QUICK SLOTS',11,'#d8e5ee')+
   Array.from({length:6},(_,i)=>'<rect x="'+(140+i*132)+'" y="772" width="108" height="42" rx="7" fill="#0d1e2b" stroke="'+[a,b,c][i%3]+'"/>'+title(174+i*132,799,['01','02','03','04','05','06'][i],10,'#edf4f8')).join('')+
   panel(1090,218,450,690,b)+'<rect x="1110" y="246" width="410" height="640" rx="40" fill="#050c14" stroke="#687b8c" stroke-width="3"/><rect x="1126" y="272" width="378" height="586" rx="30" fill="#0d1c29" stroke="'+a+'" stroke-width="2"/><rect x="1242" y="286" width="146" height="8" rx="4" fill="#5c7182"/>'+
   title(1160,342,'PORTRAIT HUD',12,'#f1f6fa')+
   '<circle cx="1206" cy="690" r="72" fill="#11293a" stroke="'+a+'" stroke-width="3"/><circle cx="1206" cy="690" r="34" fill="url(#cut-accent-soft)" stroke="'+b+'" stroke-width="2"/>'+
   Array.from({length:3},(_,i)=>'<circle cx="'+(1370+i*40)+'" cy="'+(650+i*52)+'" r="25" fill="#142a39" stroke="'+[a,b,c][i]+'" stroke-width="2"/>').join('')+
   title(1160,812,isBattle?'FIRE  /  AIM  /  RELOAD':'TOUCH  /  MENU  /  ACTION',9,'#aebfce');
 }
 const foot=panel(38,944,1524,36,a)+title(62,968,'ZGENE NETWORK STUDIO  /  ORIGINAL GENEART UI ARTWORK',9,'#b7c8d9')+title(1288,968,'PREVIEW 0'+(slide+1)+' / 03',9,c);
 return geneArtUiSvg(1600,1000,pack.palette,bg+header+body+foot,true);
}

function geneArtUiCutoutPreviewSvg(pack,slide){
 if(pack.specializedUi) return geneArtUiSpecializedPreviewSvg(pack,slide);
 const p=pack.palette,a=p[1],b=p[2],c=p[3];
 const bg='<defs><linearGradient id="cut-preview-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="#070b14"/></linearGradient><pattern id="cut-preview-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#a7bfd8" stroke-opacity=".075"/></pattern><radialGradient id="cut-preview-glow"><stop stop-color="'+a+'" stop-opacity=".22"/><stop offset="1" stop-color="'+a+'" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#cut-preview-bg)"/><rect width="1600" height="1000" fill="url(#cut-preview-grid)"/><circle cx="1220" cy="220" r="460" fill="url(#cut-preview-glow)"/>';
 const panel=(x,y,w,h,edge,r)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||18)+'" fill="#0b1726" stroke="'+(edge||a)+'" stroke-opacity=".72" stroke-width="2"/><path d="M'+(x+18)+' '+(y+2)+'H'+(x+w-18)+'" stroke="#fff" stroke-opacity=".14"/>';
 const title=(x,y,t,size,col)=>geneArtUiText(x,y,t,size||16,col||'#f3f7ff',900);
 const top=panel(38,28,1524,78,a,18)+title(72,73,'GENEART  /  PROFESSIONAL UI COLLECTION',15,'#c5d8e8')+title(1090,73,'20 INDIVIDUAL CUT-OUT ASSETS',12,c);
 let body='';
 if(slide===0){
  body=panel(38,130,220,810,a,20)+title(70,184,'WORKSPACE',12,'#9eb5ca')+
   ['OVERVIEW','INVENTORY','MISSIONS','CHARACTER','SETTINGS'].map((v,i)=>'<rect x="58" y="'+(218+i*76)+'" width="180" height="56" rx="10" fill="'+(i===0?'url(#cut-accent-soft)':'#101f30')+'" stroke="'+[a,b,c,a,b][i]+'" stroke-opacity="'+(i===0?'.92':'.3')+'"/>'+title(86,252+i*76,v,10,i===0?'#fff':'#b6c8d8')).join('')+
   panel(284,130,922,560,b,22)+title(322,180,pack.heroTitle.toUpperCase(),16,'#edf5ff')+title(322,213,'A complete interface direction with reusable, separate elements.',12,'#9eb5c8')+
   '<circle cx="747" cy="420" r="198" fill="#10253a" stroke="'+a+'" stroke-width="2"/><circle cx="747" cy="420" r="158" fill="none" stroke="'+b+'" stroke-opacity=".48" stroke-width="2" stroke-dasharray="5 11"/><circle cx="747" cy="420" r="112" fill="none" stroke="'+c+'" stroke-opacity=".55" stroke-width="2"/><path d="M560 520 647 408 736 448 824 315 936 285" fill="none" stroke="'+a+'" stroke-width="5" stroke-linecap="round"/>'+title(680,405,'SECTOR',12,'#a9bfd0')+title(690,442,'07',34,'#f8fbff')+
   panel(1230,130,332,360,b,20)+title(1260,176,'PLAYER STATUS',12,'#c1d5e6')+
   [['VITALITY',.86,a],['SHIELD',.72,b],['ENERGY',.94,c]].map((v,i)=>title(1260,230+i*75,v[0],10,'#a9bdcf')+'<rect x="1260" y="'+(246+i*75)+'" width="268" height="12" rx="6" fill="#07111d"/><rect x="1260" y="'+(246+i*75)+'" width="'+Math.round(268*v[1])+'" height="12" rx="6" fill="'+v[2]+'"/>').join('')+
   panel(1230,510,332,180,c,20)+title(1260,556,'ACTIVE OBJECTIVE',11,'#a9bdcf')+title(1260,595,'Recover the signal core',15,'#fff')+title(1260,632,'PROGRESS / 72%',10,c)+
   panel(284,712,1278,228,a,20)+title(322,758,'EQUIPPED / QUICK ACCESS',12,'#9eb4c8')+
   Array.from({length:6},(_,i)=>{const x=322+i*196;return '<rect x="'+x+'" y="786" width="164" height="112" rx="12" fill="#0a1422" stroke="'+[a,b,c][i%3]+'" stroke-width="2"/><circle cx="'+(x+82)+'" cy="832" r="28" fill="'+[a,b,c][i%3]+'" fill-opacity=".16" stroke="'+[a,b,c][i%3]+'"/><path d="M'+(x+82)+' 808l18 24-18 24-18-24z" fill="'+[a,b,c][i%3]+'"/>'+title(x+56,880,['SLOT 01','SLOT 02','SLOT 03','SLOT 04','SLOT 05','SLOT 06'][i],9,'#dbe8f4');}).join('');
 }else if(slide===1){
  body=title(54,166,'CUT-OUT COMPONENT LIBRARY',19,'#f4f8ff')+title(56,198,'Each element is exported separately. PNG files retain transparent edges.',12,'#a7bdd1')+
   Array.from({length:16},(_,i)=>{const x=48+(i%4)*382,y=230+Math.floor(i/4)*174,co=[a,b,c][i%3],labels=['PRIMARY ACTION','OUTLINE BUTTON','ICON CONTROLS','AVATAR FRAME','PLAYER PROFILE','STATUS METERS','NAVIGATION TABS','INVENTORY SLOTS','ITEM TOOLTIP','SYSTEM TOAST','QUEST CARD','MODAL FRAME','RARITY BADGES','STAT GAUGE','MINIMAP WIDGET','MOBILE CONTROLS'];let art='';
    if(i%4===0)art='<rect x="'+(x+24)+'" y="'+(y+58)+'" width="326" height="56" rx="12" fill="url(#cut-accent-soft)" stroke="'+co+'" stroke-width="2"/><circle cx="'+(x+57)+'" cy="'+(y+86)+'" r="15" fill="'+co+'"/>'+title(x+91,y+93,'CONFIRM / CONTINUE',11,'#fff');
    else if(i%4===1)art='<rect x="'+(x+28)+'" y="'+(y+52)+'" width="92" height="70" rx="12" fill="#091625" stroke="'+co+'" stroke-width="2"/><rect x="'+(x+139)+'" y="'+(y+52)+'" width="92" height="70" rx="12" fill="#091625" stroke="'+b+'" stroke-width="2"/><rect x="'+(x+250)+'" y="'+(y+52)+'" width="92" height="70" rx="12" fill="#091625" stroke="'+c+'" stroke-width="2"/>';
    else if(i%4===2)art='<circle cx="'+(x+82)+'" cy="'+(y+88)+'" r="33" fill="none" stroke="'+co+'" stroke-width="8"/><path d="M'+(x+82)+' '+(y+52)+'v72" stroke="'+b+'" stroke-width="3"/><rect x="'+(x+150)+'" y="'+(y+60)+'" width="186" height="16" rx="8" fill="#20344a"/><rect x="'+(x+150)+'" y="'+(y+60)+'" width="143" height="16" rx="8" fill="'+co+'"/><rect x="'+(x+150)+'" y="'+(y+92)+'" width="186" height="16" rx="8" fill="#20344a"/><rect x="'+(x+150)+'" y="'+(y+92)+'" width="116" height="16" rx="8" fill="'+b+'"/>';
    else art='<path d="M'+(x+40)+' '+(y+98)+'Q'+(x+70)+' '+(y+38)+' '+(x+130)+' '+(y+76)+'T'+(x+228)+' '+(y+67)+'" fill="none" stroke="'+co+'" stroke-width="5"/><circle cx="'+(x+228)+'" cy="'+(y+67)+'" r="10" fill="'+b+'"/><rect x="'+(x+260)+'" y="'+(y+50)+'" width="78" height="72" rx="12" fill="url(#cut-accent-soft)" stroke="'+co+'"/>';
    return panel(x,y,364,154,co,14)+title(x+22,y+31,String(i+1).padStart(2,'0')+'  /  '+labels[i],10,'#d6e3f0')+art;
   }).join('');
 }else{
  body=title(56,166,'RESPONSIVE / DESKTOP + MOBILE',19,'#f4f8ff')+title(58,198,'A consistent design language across screen sizes.',12,'#a7bdd1')+
   panel(66,238,930,674,a,24)+'<rect x="88" y="260" width="886" height="628" rx="18" fill="#081320" stroke="'+b+'"/>'+panel(112,282,838,68,a,12)+title(144,326,'COMMAND / OVERVIEW',13,'#f2f8ff')+
   panel(112,374,520,318,b,18)+title(144,419,'MAIN WORKSPACE',12,'#aec1d4')+'<circle cx="370" cy="540" r="105" fill="#102a3b" stroke="'+a+'" stroke-width="3"/><circle cx="370" cy="540" r="72" fill="none" stroke="'+c+'" stroke-width="2" stroke-dasharray="6 8"/>'+title(341,547,'CORE',18,'#fff')+
   panel(652,374,298,318,c,18)+title(680,419,'STATUS',12,'#aec1d4')+
   ['HEALTH','POWER','SYNC'].map((v,i)=>title(680,473+i*62,v,10,'#b9cbd9')+'<rect x="680" y="'+(489+i*62)+'" width="235" height="11" rx="5" fill="#07111d"/><rect x="680" y="'+(489+i*62)+'" width="'+[205,155,225][i]+'" height="11" rx="5" fill="'+[a,b,c][i]+'"/>').join('')+
   panel(112,712,838,146,a,14)+title(144,754,'QUICK ACCESS',11,'#adc3d4')+
   Array.from({length:5},(_,i)=>'<rect x="'+(146+i*152)+'" y="777" width="124" height="60" rx="10" fill="#0c1b2a" stroke="'+[a,b,c][i%3]+'"/>'+title(178+i*152,813,['MAP','ITEMS','QUEST','SKILLS','MENU'][i],9,'#eaf3fa')).join('')+
   panel(1060,238,474,674,b,26)+'<rect x="1080" y="270" width="434" height="610" rx="46" fill="#050d17" stroke="#70839b" stroke-width="3"/><rect x="1096" y="298" width="402" height="552" rx="32" fill="#0c1929" stroke="'+a+'" stroke-width="2"/><rect x="1210" y="311" width="174" height="9" rx="4" fill="#56697e"/>'+title(1130,372,'MOBILE HUD',14,'#f1f7ff')+
   '<circle cx="1198" cy="660" r="82" fill="#11283a" stroke="'+a+'" stroke-width="3"/><circle cx="1198" cy="660" r="40" fill="url(#cut-accent-soft)" stroke="'+b+'" stroke-width="3"/>'+
   [['A',1390,612,a],['B',1450,690,b],['X',1386,766,c]].map(v=>'<circle cx="'+v[1]+'" cy="'+v[2]+'" r="28" fill="#11263a" stroke="'+v[3]+'" stroke-width="3"/>'+title(v[1]-5,v[2]+5,v[0],14,'#fff')).join('')+
   title(1130,805,'TAP / HOLD / DRAG',9,'#9fb4c7');
 }
 const foot=panel(38,944,1524,36,a,10)+title(62,968,'ZGENE NETWORK STUDIO  /  ORIGINAL UI ARTWORK  /  FREE TO USE',9,'#b7c8d9')+title(1288,968,'PREVIEW 0'+(slide+1)+' / 03',9,c);
 return geneArtUiSvg(1600,1000,pack.palette,bg+top+body+foot,true);
}
function geneArtUiCutoutPreviewDataUrl(pack,slide){
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(geneArtUiCutoutPreviewSvg(pack,slide));
}
const geneArtUiCutoutPackDefinitions=[
 {id:'aurora-fantasy-rpg-ui',name:'Aurora Fantasy RPG Interface Kit',subtitle:'A refined fantasy RPG interface with ornate status panels, quest widgets and item controls.',theme:'fantasy',glyph:'crown',radius:16,palette:['#15212d','#c9a86a','#6fb8b1','#e9d7ac'],heroTitle:'The Aurora Chronicle',tags:['fantasy','RPG','quest','inventory','ornate UI','game interface']},
 {id:'obsidian-tactical-ui',name:'Obsidian Tactical Combat UI Kit',subtitle:'A disciplined military interface for tactical games, squad status, map controls and combat feedback.',theme:'tactical',glyph:'shield',radius:8,palette:['#171d23','#b7c3c5','#d25e55','#b0c486'],heroTitle:'Tactical operations',tags:['tactical','FPS','combat','squad','HUD','military interface']},
 {id:'solstice-cozy-life-ui',name:'Solstice Cozy Life Sim UI Kit',subtitle:'A warm, polished life-simulation interface with friendly cards, garden progress and collection elements.',theme:'cozy',glyph:'leaf',radius:22,palette:['#23352c','#a7c38b','#dfa77c','#f0dfb9'],heroTitle:'Solstice valley / daily life',tags:['cozy','life sim','farming','collection','friendly UI','simulation']},
 {id:'vertex-neon-racing-ui',name:'Vertex Neon Racing UI Kit',subtitle:'A premium motorsport HUD with telemetry, lap status, race controls and performance widgets.',theme:'racing',glyph:'bolt',radius:10,palette:['#111b2b','#42b9f1','#ff8c49','#d4e8f4'],heroTitle:'Vertex racing / circuit 07',tags:['racing','motorsport','telemetry','speedometer','HUD','sports UI']},
 {id:'monolith-saas-dashboard-ui',name:'Monolith Premium Dashboard UI Kit',subtitle:'A clean enterprise dashboard system with metric cards, navigation, activity states and data widgets.',theme:'dashboard',glyph:'orbit',radius:14,palette:['#151a2b','#718ef2','#51c5bd','#e3eaff'],heroTitle:'Monolith / analytics overview',tags:['dashboard','SaaS','admin','analytics','web app','data visualization']},
 {id:'atelier-creator-studio-ui',name:'Atelier Creator Studio UI Kit',subtitle:'A modern creator workspace with editorial panels, asset controls, toolbars and polished notifications.',theme:'creator',glyph:'petal',radius:18,palette:['#25232a','#e59b78','#b6c7ac','#f0e7d9'],heroTitle:'Atelier / creator workspace',tags:['creator','design tool','editor','toolbar','creative app','studio UI']},
 {id:'etherpunk-inventory-ui',name:'Etherpunk Inventory & Crafting UI Kit',subtitle:'A distinctive arcane-tech inventory with crafted item slots, rarity markers and stat modules.',theme:'ether',glyph:'shard',radius:13,palette:['#211b35','#c18af0','#58d5d1','#f0c477'],heroTitle:'Etherpunk / relic vault',tags:['inventory','crafting','RPG','loot','etherpunk','fantasy tech']},
 {id:'celestial-space-command-ui',name:'Celestial Space Command UI Kit',subtitle:'A high-contrast space strategy interface for fleets, star maps, resources and mission control.',theme:'space',glyph:'orbit',radius:12,palette:['#111a32','#79bfff','#a99af2','#f1d38a'],heroTitle:'Celestial fleet command',tags:['space','strategy','fleet','star map','sci-fi','command UI']},
 {id:'sakura-character-collection-ui',name:'Sakura Character Collection UI Kit',subtitle:'A premium character-collection and gacha interface with rarity cards, profile frames and reward states.',theme:'sakura',glyph:'petal',radius:20,palette:['#2a1c32','#e99bbd','#b99ce8','#f5d9a4'],heroTitle:'Sakura archive / collection',tags:['character collection','gacha','anime game','rarity','profile','reward UI']},
 {id:'kinetic-mobile-rpg-ui',name:'Kinetic Mobile RPG Touch UI Kit',subtitle:'A touch-first action RPG interface with mobile controls, compact status widgets and responsive panels.',theme:'mobile',glyph:'bolt',radius:24,palette:['#12222b','#a8d95e','#48c8df','#e7f2dc'],heroTitle:'Kinetic / mobile combat HUD',tags:['mobile','touch controls','RPG','joystick','responsive','action game']},
 {id:'game-screen-border-ui',name:'Game Screen Border & Frame UI Kit',subtitle:'A complete modular frame collection for game screens, cinematic borders, HUD edges, menu panels, map windows, item cards and status displays. Includes 60 separate cut-out elements.',theme:'screen-frame',specializedUi:'screen-frame',glyph:'shield',radius:12,palette:['#111d29','#d9b66c','#65c9c3','#f0e0b8'],heroTitle:'Game screen frame system',tags:['game screen border','screen frame','HUD frame','corner brackets','cinematic overlay','game UI','interface border','Unity','Unreal Engine']},
 {id:'battle-royale-hud-ui',name:'Battle Royale Combat HUD UI Kit',subtitle:'A complete battle royale interface kit with squad panels, minimap, compass, weapon and ammo displays, kill feed, zone alerts, hit markers, loot prompts and survival indicators. Includes 60 separate cut-out elements.',theme:'battle-royale',specializedUi:'battle-royale',glyph:'bolt',radius:10,palette:['#15231f','#c5d66a','#e59a4b','#e5eee3'],heroTitle:'Battle royale / combat HUD',tags:['battle royale','BR HUD','combat HUD','FPS','shooter','minimap','kill feed','ammo HUD','squad status','survival game']}
];
const geneArtUiCutoutAssets=geneArtUiCutoutPackDefinitions.map(pack=>{
 const components=buildGeneArtUiCutoutComponents(pack);
 return {
  id:pack.id,name:pack.name,category:'UI',type:'ui',price:'Free',
  image:geneArtUiCutoutPreviewDataUrl(pack,0),
  previewImages:[geneArtUiCutoutPreviewDataUrl(pack,1),geneArtUiCutoutPreviewDataUrl(pack,2)],
  description:pack.subtitle+' Includes '+components.length+' individually cut-out, reusable UI components as separate files. PNG exports have transparent backgrounds; JPG exports use a dark matte. Also includes editable SVG vectors.',
  format:components.length+' separate cut-out components / transparent PNG / JPG / SVG / 3 preview slides',
  fileSize:'Individual components packaged in a ZIP generated on download',
  compatibility:'Figma · Adobe Illustrator · Inkscape · Affinity Designer · Unity · Unreal Engine · Godot',
  platforms:[{name:'Figma',icon:'F'},{name:'Illustrator',icon:'Ai'},{name:'Inkscape',icon:'I'},{name:'Unity',icon:'◈'},{name:'Unreal Engine',icon:'U'},{name:'Godot',icon:'G'}],
  license:'Free for use in your own projects. Do not resell or redistribute this pack as a standalone asset.',
  creatorName:'ZGene Network Studio',tags:pack.tags,featured:true,date:'2026-12-14',downloads:[],theme:pack.theme,palette:pack.palette,heroTitle:pack.heroTitle,uiComponents:components,
  uiPackKind:'cutout'
 };
});

const geneArtUiPackDefinitions=[
 {id:'neon-rpg-inventory',name:'Neon RPG Inventory & Loot UI',subtitle:'A neon item system for action RPGs',theme:'loot',palette:['#13122c','#32e6cf','#9c76ff','#ffc76b'],heroTitle:'Vault / item collection',modules:['Inventory grid','Rarity loot cards','Equipment profile','Item stat sheet','Shop & currency','Crafting panel'],tags:['RPG','inventory','loot','rarity','neon','game UI']},
 {id:'tactical-fps-hud',name:'Tactical FPS HUD & Combat UI',subtitle:'Precision combat overlays and tactical readouts',theme:'shooter',palette:['#101b25','#55d6bf','#edb75e','#9bb8ce'],heroTitle:'Combat / tactical display',modules:['Combat HUD frame','Ammo & weapon panel','Health armor bars','Target reticle set','Squad status panel','Hit & warning alerts'],tags:['FPS','tactical','HUD','crosshair','combat','shooter']},
 {id:'fantasy-quest-journal',name:'Fantasy Quest Journal & Dialogue UI',subtitle:'A storybook interface for fantasy adventures',theme:'fantasy',palette:['#241b1a','#d5ae6c','#b5a0d8','#f3dca6'],heroTitle:'Quest log / royal archives',modules:['Quest journal','Dialogue window','Fantasy map panel','Character portrait card','Reward & item card','Lore notification'],tags:['fantasy','quest','dialogue','journal','RPG','story']},
 {id:'mobile-game-controls',name:'Mobile Game Controls & HUD UI',subtitle:'Touch-first controls for mobile games',theme:'touch',palette:['#0c2030','#42d3e8','#7d92ff','#a4f3d2'],heroTitle:'Touch layout / player controls',modules:['Virtual joystick','Action button set','Mobile HUD frame','Touch settings panel','Quick inventory wheel','Gesture hint cards'],tags:['mobile','touch controls','joystick','buttons','HUD','responsive']},
 {id:'cozy-farm-sim-ui',name:'Cozy Farm Sim & Life Game UI',subtitle:'Warm, friendly panels for cozy simulation games',theme:'farm',palette:['#183329','#9fd18c','#e7c77d','#f3a77c'],heroTitle:'Farm day / seasonal dashboard',modules:['Crop status cards','Seed inventory','Harvest progress','Animal care panel','Daily task board','Market stall menu'],tags:['cozy','farm','simulation','farming','life sim','game UI']},
 {id:'cyber-analytics-dashboard',name:'Cyber Analytics Dashboard UI',subtitle:'A polished control room for data-heavy apps',theme:'dashboard',palette:['#11152f','#53c6ff','#8f79ff','#65e4c2'],heroTitle:'Command analytics / live metrics',modules:['KPI overview cards','Performance chart','Activity timeline','Network monitor','Data table panel','Alert & filter controls'],tags:['dashboard','analytics','data UI','charts','cyber','admin']},
 {id:'streamer-overlay-kit',name:'Streamer Overlay & Alerts UI',subtitle:'A clean streaming layout for creators',theme:'stream',palette:['#17152c','#4fe0e0','#a77bff','#ffb66f'],heroTitle:'Broadcast studio / live stream',modules:['Camera frame overlay','Live chat panel','Follower alert card','Stream status bar','Recent events list','Starting soon screen'],tags:['streamer','overlay','streaming','alerts','creator','OBS']},
 {id:'fitness-health-hud',name:'Fitness & Health Tracking UI',subtitle:'Readable activity, wellness and performance screens',theme:'health',palette:['#102932','#4ee0bc','#69b8ff','#f18eaa'],heroTitle:'Activity / daily performance',modules:['Activity rings','Heart rate panel','Workout summary','Goal progress cards','Sleep stats panel','Training notification'],tags:['fitness','health','tracking','sports','activity','mobile app']},
 {id:'space-strategy-command-ui',name:'Space Strategy Command UI',subtitle:'A strategic interface for fleets and star systems',theme:'space',palette:['#10172e','#71c8ff','#b69aff','#f1c56e'],heroTitle:'Fleet command / star chart',modules:['Star map panel','Fleet roster','Planet profile card','Mission objectives','Resource counters','Transmission window'],tags:['space','strategy','sci-fi','fleet','star map','command UI']}
];
const geneArtUiAssets=geneArtUiPackDefinitions.map(pack=>{
 const components=buildGeneArtUiComponents(pack);
 return {
  id:pack.id,name:pack.name,category:'UI',type:'ui',price:'Free',
  image:geneArtUiPreviewDataUrl(pack,0),
  previewImages:[geneArtUiPreviewDataUrl(pack,1),geneArtUiPreviewDataUrl(pack,2)],
  description:pack.subtitle+'. Includes '+components.length+' separate, editable UI components rather than one flattened screen image. The ZIP also includes an interactive HTML demo with working tabs, selectable inventory, toggles, sliders, modal and notifications. Export the individual elements as transparent PNG, JPG or editable SVG.',
  format:components.length+' modular components / interactive HTML demo / SVG / PNG / JPG',
  fileSize:'ZIP package generated locally on download',
  compatibility:'Figma · Adobe Illustrator · Inkscape · Affinity Designer · Unity · Unreal Engine · Godot · Web',
  platforms:[{name:'Figma',icon:'F'},{name:'Illustrator',icon:'Ai'},{name:'Inkscape',icon:'I'},{name:'Unity',icon:'◈'},{name:'Unreal Engine',icon:'U'},{name:'Godot',icon:'G'}],
  license:'Free to use in your own projects. Do not resell or redistribute this pack as a standalone asset.',
  creatorName:'ZGene Network Studio',tags:pack.tags,featured:true,date:'2026-12-14',downloads:[],
  theme:pack.theme,palette:pack.palette,heroTitle:pack.heroTitle,
  uiComponents:components,uiPackKind:'modular'
 };
});


/* ==========================================================
   GENEART BUTTON UI LIBRARY — 10 ORIGINAL STYLES
   10 packs × 24 individual button assets = 240 buttons.
   PNG exports are transparent; JPG exports use a dark matte.
   ========================================================== */
const geneArtButtonPackDefinitions = [
 {id:'aurora-glass-button-pack',name:'Aurora Glassmorphism Buttons',subtitle:'Translucent glass surfaces, soft edge light and layered depth for premium interfaces.',theme:'glass',radius:22,palette:['#101b32','#78d9ff','#8c80ff','#d8f5ff'],tags:['buttons','glassmorphism','modern UI','web app','mobile UI']},
 {id:'neon-circuit-button-pack',name:'Neon Circuit Gaming Buttons',subtitle:'High-energy neon buttons for sci-fi games, streaming dashboards and futuristic controls.',theme:'neon',radius:12,palette:['#101427','#28e6d1','#9e6dff','#ff5ebc'],tags:['buttons','neon','gaming','sci-fi','cyberpunk']},
 {id:'arcane-fantasy-button-pack',name:'Arcane Fantasy RPG Buttons',subtitle:'Ornate fantasy action buttons with warm metals, jewel tones and arcane highlights.',theme:'fantasy',radius:18,palette:['#251b1b','#d9ae66','#8db8a6','#f5dfad'],tags:['buttons','fantasy','RPG','gold','ornate UI']},
 {id:'monolith-minimal-button-pack',name:'Monolith Minimal SaaS Buttons',subtitle:'Clean, precise, professional controls for dashboards, productivity tools and SaaS products.',theme:'minimal',radius:14,palette:['#172033','#8ca8ff','#55c4ba','#eef3ff'],tags:['buttons','minimal','SaaS','dashboard','productivity']},
 {id:'sakura-pastel-button-pack',name:'Sakura Pastel App Buttons',subtitle:'Friendly, rounded pastel controls for lifestyle apps, creator tools and social products.',theme:'pastel',radius:28,palette:['#30243c','#f1a9cb','#a8a6f4','#ffe0a9'],tags:['buttons','pastel','cute UI','social app','mobile']},
 {id:'obsidian-luxe-button-pack',name:'Obsidian Luxury Metallic Buttons',subtitle:'Dark polished surfaces with refined metallic trim for luxury, commerce and premium apps.',theme:'luxury',radius:10,palette:['#171719','#d6b66f','#f1e3bd','#9d8a68'],tags:['buttons','luxury','metallic','premium','black and gold']},
 {id:'pixel-arcade-button-pack',name:'Pixel Arcade Retro Buttons',subtitle:'Bold retro arcade controls with crisp edges, saturated color and nostalgic game styling.',theme:'pixel',radius:5,palette:['#1b1630','#71edb1','#ffca62','#ff7197'],tags:['buttons','pixel art','retro','arcade','gaming']},
 {id:'material-mobile-button-pack',name:'Material Mobile Interaction Buttons',subtitle:'Touch-friendly mobile controls with clear hierarchy, readable labels and practical states.',theme:'material',radius:18,palette:['#172538','#79a9ff','#69d5bd','#f1f6ff'],tags:['buttons','material design','mobile','touch UI','app controls']},
 {id:'tactical-command-button-pack',name:'Tactical Command Control Buttons',subtitle:'Rugged command controls with clear status, alert and action states for technical interfaces.',theme:'tactical',radius:8,palette:['#172126','#9eb7a9','#e1b45f','#d96d5e'],tags:['buttons','tactical','HUD','military UI','industrial']},
 {id:'prism-aurora-gradient-button-pack',name:'Prism Aurora Gradient Buttons',subtitle:'Vivid multicolor gradient controls for creator platforms, launch pages and modern products.',theme:'aurora',radius:24,palette:['#17152c','#69caff','#ad83ff','#ff8fae'],tags:['buttons','gradient','colorful UI','creator tools','modern app']}
];
const geneArtButtonVariantDefinitions = [
 {id:'01-primary-create',title:'PRIMARY ACTION',label:'CREATE PROJECT',kind:'primary'},
 {id:'02-secondary-view',title:'SECONDARY ACTION',label:'VIEW DETAILS',kind:'secondary'},
 {id:'03-outline-save',title:'OUTLINE ACTION',label:'SAVE CHANGES',kind:'outline'},
 {id:'04-ghost-skip',title:'GHOST ACTION',label:'SKIP FOR NOW',kind:'ghost'},
 {id:'05-icon-search',title:'ICON CONTROL',label:'SEARCH',kind:'icon-only'},
 {id:'06-compact-add',title:'COMPACT ACTION',label:'ADD ITEM',kind:'compact'},
 {id:'07-pill-follow',title:'PILL ACTION',label:'FOLLOW CREATOR',kind:'pill'},
 {id:'08-split-export',title:'SPLIT ACTION',label:'EXPORT PROJECT',kind:'split'},
 {id:'09-dropdown-preset',title:'DROPDOWN ACTION',label:'SELECT PRESET',kind:'dropdown'},
 {id:'10-loading-process',title:'LOADING STATE',label:'PROCESSING',kind:'loading'},
 {id:'11-success-saved',title:'SUCCESS STATE',label:'SAVED SUCCESSFULLY',kind:'success'},
 {id:'12-warning-review',title:'WARNING STATE',label:'REVIEW CHANGES',kind:'warning'},
 {id:'13-danger-delete',title:'DANGER STATE',label:'DELETE ITEM',kind:'danger'},
 {id:'14-disabled-unavailable',title:'DISABLED STATE',label:'UNAVAILABLE',kind:'disabled'},
 {id:'15-toggle-enabled',title:'TOGGLE ON',label:'ENABLED',kind:'toggle-on'},
 {id:'16-toggle-disabled',title:'TOGGLE OFF',label:'DISABLED',kind:'toggle-off'},
 {id:'17-segmented-period',title:'SEGMENTED CONTROL',label:'MONTHLY / YEARLY',kind:'segmented'},
 {id:'18-navigation-dashboard',title:'NAVIGATION CONTROL',label:'DASHBOARD',kind:'nav'},
 {id:'19-floating-add',title:'FLOATING ACTION',label:'ADD NEW',kind:'fab'},
 {id:'20-large-start',title:'LARGE CALL TO ACTION',label:'START CREATING',kind:'cta'},
 {id:'21-square-favourite',title:'SQUARE ICON BUTTON',label:'FAVOURITE',kind:'square-icon'},
 {id:'22-glass-join',title:'GLASS ACTION',label:'JOIN SESSION',kind:'glass'},
 {id:'23-gradient-upgrade',title:'GRADIENT ACTION',label:'UPGRADE PLAN',kind:'gradient'},
 {id:'24-text-learn',title:'TEXT LINK ACTION',label:'LEARN MORE',kind:'link'}
];
function geneArtButtonIconMarkup(index,x,y,size,color){
 const paths=[
  '<path d="m7 17 6 6L25 10"/>',
  '<path d="M16 5v22M5 16h22"/>',
  '<path d="M7 16h18m-8-8 8 8-8 8"/>',
  '<path d="M8 8h16v16H8z"/><path d="M11 13h10M11 18h7"/>',
  '<circle cx="14" cy="14" r="8"/><path d="m20 20 7 7"/>',
  '<path d="m16 4 3.5 8.5L28 16l-8.5 3.5L16 28l-3.5-8.5L4 16l8.5-3.5z"/>',
  '<path d="m17 3-11 16h8l-1 9 12-17h-9z"/>',
  '<path d="M16 4 27 10v12l-11 6-11-6V10z"/><path d="m10 16 4 4 8-9"/>',
  '<path d="M16 4c-6 0-11 5-11 11s5 11 11 11 11-5 11-11-5-11-11-11Z"/><path d="M16 9v7l5 3"/>',
  '<path d="M5 9h22M5 16h22M5 23h22"/>',
  '<path d="M25 10a10 10 0 1 0 2 8"/><path d="M25 4v7h-7"/>',
  '<path d="m10 13 6 6 6-6"/>',
  '<path d="M5 14 16 4l11 10v12H5z"/><path d="M12 26v-8h8v8"/>',
  '<path d="M6 8h20v16H6z"/><path d="M11 13h10M11 18h6"/>',
  '<path d="M7 9h18v18H7z"/><path d="M11 4v10M21 4v10M7 15h18"/>',
  '<path d="M6 11h20l-2 15H8z"/><path d="M11 11a5 5 0 0 1 10 0"/>',
  '<path d="m7 16 6 6L25 10"/><circle cx="16" cy="16" r="12"/>',
  '<path d="M16 4v24M4 16h24"/>',
  '<path d="M16 4 19 12l9 4-9 4-3 8-3-8-9-4 9-4z"/>',
  '<path d="M7 7h18v18H7z"/><path d="M11 12h10M11 17h10M11 22h6"/>',
  '<path d="M8 16h16M16 8v16"/>',
  '<path d="M8 8h16v16H8z"/><path d="m12 16 3 3 6-7"/>',
  '<path d="M8 8h16v16H8z"/><path d="M12 12l8 8m0-8-8 8"/>',
  '<circle cx="7" cy="16" r="2"/><circle cx="16" cy="16" r="2"/><circle cx="25" cy="16" r="2"/>'
 ];
 const body=paths[index%paths.length];
 return '<g transform="translate('+x+' '+y+') scale('+(size/32)+')" fill="none" stroke="'+color+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>';
}
function geneArtButtonComponentSvg(pack,variant,index){
 const p=pack.palette,theme=pack.theme,uid='gbtn-'+pack.id+'-'+(index+1),grad=uid+'-gradient',glow=uid+'-glow';
 const accent=p[1],secondary=p[2],highlight=p[3],kind=variant.kind;
 const defs='<defs>'+
  '<linearGradient id="'+grad+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+accent+'"/><stop offset=".56" stop-color="'+secondary+'"/><stop offset="1" stop-color="'+(theme==='luxury'?highlight:accent)+'"/></linearGradient>'+
  '<linearGradient id="'+uid+'-shine" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff" stop-opacity=".32"/><stop offset=".48" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'+
  '<filter id="'+glow+'" x="-35%" y="-60%" width="170%" height="230%"><feGaussianBlur stdDeviation="'+(theme==='neon'?8:4)+'" result="blur"/><feColorMatrix in="blur" type="saturate" values="1.4"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
  '<filter id="'+uid+'-shadow" x="-20%" y="-50%" width="140%" height="210%"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="blur"/><feOffset dy="7" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".34"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
  '</defs>';
 let x=24,y=38,w=712,h=116,rx=pack.radius||16;
 if(kind==='icon-only'||kind==='square-icon'||kind==='fab'){w=kind==='fab'?126:124;h=kind==='fab'?126:124;x=(760-w)/2;y=(190-h)/2;rx=kind==='fab'?h/2:Math.min(rx+10,28);}
 if(kind==='pill')rx=58;
 if(kind==='cta'){h=132;y=29;rx=Math.max(10,rx-3);}
 if(theme==='pixel')rx=kind==='pill'?48:5;
 let fill='url(#'+grad+')',stroke=highlight,strokeWidth=2,textColor='#ffffff',fillOpacity=1;
 if(kind==='secondary'){fill='#142338';stroke=accent;textColor='#f2f7ff';}
 if(kind==='outline'){fill='#0b1422';fillOpacity=.52;stroke=accent;textColor='#f4f8ff';}
 if(kind==='ghost'){fill='#0b1422';fillOpacity=.12;stroke='#ffffff';strokeWidth=1;textColor='#f4f8ff';}
 if(kind==='glass'){fill='#b8dfff';fillOpacity=.13;stroke='#c7edff';textColor='#f8fcff';}
 if(kind==='disabled'){fill='#435063';stroke='#68768a';textColor='#c4ccd7';}
 if(kind==='success'){fill='#176e5b';stroke='#67e5bc';}
 if(kind==='warning'){fill='#78551c';stroke='#ffd27a';}
 if(kind==='danger'){fill='#81324a';stroke='#ff91a7';}
 if(kind==='link'){fill='#0b1422';fillOpacity=.02;stroke='none';textColor=highlight;}
 if(kind==='toggle-on'||kind==='toggle-off'){fill='#122338';stroke=accent;textColor='#f7fbff';}
 let body='';
 if(theme==='pixel') body+='<path d="M'+(x+rx)+' '+y+'H'+(x+w-rx)+'V'+(y+7)+'H'+(x+w-5)+'V'+(y+h-7)+'H'+(x+w-rx)+'V'+(y+h)+'H'+(x+rx)+'V'+(y+h-7)+'H'+(x+5)+'V'+(y+7)+'H'+(x+rx)+'Z" fill="'+fill+'" fill-opacity="'+fillOpacity+'" stroke="'+stroke+'" stroke-width="4" shape-rendering="crispEdges" filter="url(#'+uid+'-shadow)"/>';
 else body+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" fill-opacity="'+fillOpacity+'" stroke="'+stroke+'" stroke-width="'+strokeWidth+'" filter="url(#'+uid+'-shadow)"/>';
 if(kind!=='ghost'&&kind!=='link'&&kind!=='disabled') body+='<rect x="'+(x+5)+'" y="'+(y+5)+'" width="'+(w-10)+'" height="'+Math.max(12,h*.42)+'" rx="'+Math.max(3,rx-5)+'" fill="url(#'+uid+'-shine)" opacity="'+(theme==='minimal'?.22:.58)+'"/>';
 if(theme==='neon') body+='<rect x="'+(x+4)+'" y="'+(y+4)+'" width="'+(w-8)+'" height="'+(h-8)+'" rx="'+Math.max(4,rx-4)+'" fill="none" stroke="'+accent+'" stroke-opacity=".55" stroke-width="1.5" filter="url(#'+glow+')"/>';
 if(theme==='fantasy'||theme==='luxury') body+='<path d="m'+(x+18)+' '+(y+18)+' 7 7-7 7-7-7zM'+(x+w-18)+' '+(y+18)+' 7 7-7 7-7-7z" fill="'+highlight+'" stroke="'+accent+'" stroke-width="1.3"/><path d="M'+(x+36)+' '+(y+11)+'H'+(x+w-36)+'M'+(x+36)+' '+(y+h-11)+'H'+(x+w-36)+'" stroke="'+highlight+'" stroke-opacity=".44"/>';
 if(theme==='tactical') body+='<path d="M'+(x+18)+' '+(y+10)+'h24m-24 0v20M'+(x+w-18)+' '+(y+10)+'h-24m24 0v20M'+(x+18)+' '+(y+h-10)+'h24m-24 0v-20M'+(x+w-18)+' '+(y+h-10)+'h-24m24 0v-20" fill="none" stroke="'+highlight+'" stroke-width="2"/>';
 if(kind==='toggle-on'||kind==='toggle-off'){
  const trackX=x+w-132,trackY=y+31,knobX=kind==='toggle-on'?trackX+78:trackX+28;
  body+='<text x="'+(x+30)+'" y="'+(y+71)+'" fill="'+textColor+'" font-family="Arial,sans-serif" font-size="24" font-weight="800">'+variant.label+'</text><rect x="'+trackX+'" y="'+trackY+'" width="106" height="54" rx="27" fill="'+(kind==='toggle-on'?accent:'#25364a')+'" stroke="'+highlight+'" stroke-width="2"/><circle cx="'+knobX+'" cy="'+(trackY+27)+'" r="20" fill="#ffffff" stroke="'+(kind==='toggle-on'?highlight:'#8797a9')+'" stroke-width="2"/>';
 }else if(kind==='segmented'){
  const labels=['OVERVIEW','ACTIVITY','HISTORY'],segmentW=(w-16)/3;
  body+='<rect x="'+(x+8)+'" y="'+(y+8)+'" width="'+(w-16)+'" height="'+(h-16)+'" rx="'+Math.max(6,rx-5)+'" fill="#0b1727" fill-opacity=".9" stroke="'+accent+'" stroke-opacity=".35"/>';
  labels.forEach((label,i)=>{const sx=x+8+i*segmentW;body+='<rect x="'+(sx+3)+'" y="'+(y+11)+'" width="'+(segmentW-6)+'" height="'+(h-22)+'" rx="'+Math.max(4,rx-8)+'" fill="'+(i===0?'url(#'+grad+')':'#152338')+'" stroke="'+(i===0?highlight:'#43556a')+'" stroke-opacity="'+(i===0?'.8':'.35')+'"/><text x="'+(sx+segmentW/2)+'" y="'+(y+67)+'" text-anchor="middle" fill="'+(i===0?'#ffffff':'#b8c7d7')+'" font-family="Arial,sans-serif" font-size="17" font-weight="800">'+label+'</text>';});
 }else if(kind==='split'){
  body+='<rect x="'+(x+w-106)+'" y="'+(y+4)+'" width="102" height="'+(h-8)+'" rx="'+Math.max(5,rx-4)+'" fill="#071321" fill-opacity=".62" stroke="'+highlight+'" stroke-opacity=".68"/><path d="m'+(x+w-70)+' '+(y+51)+' 16 16 16-16" fill="none" stroke="'+highlight+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+geneArtButtonIconMarkup(index,x+36,y+42,34,textColor)+'<text x="'+(x+104)+'" y="'+(y+71)+'" fill="'+textColor+'" font-family="Arial,sans-serif" font-size="24" font-weight="800" letter-spacing=".5">'+variant.label+'</text>';
 }else if(kind==='loading'){
  body+='<circle cx="'+(x+66)+'" cy="'+(y+58)+'" r="24" fill="none" stroke="'+highlight+'" stroke-opacity=".24" stroke-width="7"/><path d="M'+(x+66)+' '+(y+34)+'a24 24 0 0 1 24 24" fill="none" stroke="'+highlight+'" stroke-width="7" stroke-linecap="round"/><text x="'+(x+116)+'" y="'+(y+71)+'" fill="'+textColor+'" font-family="Arial,sans-serif" font-size="24" font-weight="800">'+variant.label+'</text>';
 }else if(kind==='icon-only'||kind==='square-icon'||kind==='fab'){
  body+=geneArtButtonIconMarkup(index,x+(w-54)/2,y+(h-54)/2,54,kind==='fab'?'#ffffff':textColor);
  if(theme==='neon'||theme==='aurora') body+='<circle cx="'+(x+w/2)+'" cy="'+(y+h/2)+'" r="45" fill="none" stroke="'+highlight+'" stroke-opacity=".42" stroke-width="1.5"/>';
 }else if(kind==='nav'){
  body+='<rect x="'+(x+14)+'" y="'+(y+10)+'" width="6" height="'+(h-20)+'" rx="3" fill="'+highlight+'"/>'+geneArtButtonIconMarkup(index,x+43,y+40,34,textColor)+'<text x="'+(x+105)+'" y="'+(y+70)+'" fill="'+textColor+'" font-family="Arial,sans-serif" font-size="25" font-weight="800">'+variant.label+'</text><path d="m'+(x+w-52)+' '+(y+46)+' 14 14-14 14" fill="none" stroke="'+highlight+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
 }else if(kind==='link'){
  body+='<text x="'+(x+54)+'" y="'+(y+72)+'" fill="'+textColor+'" font-family="Arial,sans-serif" font-size="27" font-weight="800">'+variant.label+'</text><path d="M'+(x+53)+' '+(y+88)+'H'+(x+230)+'" stroke="'+highlight+'" stroke-width="3" stroke-linecap="round"/><path d="m'+(x+680)+' '+(y+56)+' 13 12-13 12" fill="none" stroke="'+highlight+'" stroke-width="3"/>';
 }else{
  const iconX=x+40,iconY=y+41,iconSize=kind==='compact'?28:kind==='cta'?42:34;
  body+=geneArtButtonIconMarkup(index,iconX,iconY,iconSize,textColor);
  const fontSize=kind==='compact'?19:kind==='cta'?29:24;
  const textX=x+(kind==='compact'?84:104);
  body+='<text x="'+textX+'" y="'+(y+(kind==='cta'?79:71))+'" fill="'+textColor+'" font-family="Arial,sans-serif" font-size="'+fontSize+'" font-weight="850" letter-spacing="'+(theme==='pixel'?'.8':'.3')+'">'+variant.label+'</text>';
  if(kind==='dropdown') body+='<path d="m'+(x+w-62)+' '+(y+48)+' 16 16 16-16" fill="none" stroke="'+highlight+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  if(kind==='pill') body+='<circle cx="'+(x+w-52)+'" cy="'+(y+h/2)+'" r="25" fill="#ffffff" fill-opacity=".14"/><path d="m'+(x+w-60)+' '+(y+57)+' 8 8 8-8" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
  if(kind==='cta') body+='<path d="m'+(x+w-78)+' '+(y+52)+' 18 16-18 16" fill="none" stroke="'+highlight+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="190" viewBox="0 0 760 190">'+defs+body+'</svg>';
}
function buildGeneArtButtonUiComponents(pack){
 return geneArtButtonVariantDefinitions.map((variant,index)=>({
  name:String(index+1).padStart(2,'0')+'-'+variant.id,
  width:760,height:190,
  svg:geneArtButtonComponentSvg(pack,variant,index)
 }));
}
function geneArtButtonPackPreviewSvg(pack,components,slide){
 const [bg,a,b,c]=pack.palette,start=slide*8,visible=components.slice(start,start+8);
 const header='<rect x="36" y="28" width="1528" height="94" rx="20" fill="#0b1424" stroke="'+a+'" stroke-opacity=".58"/>'+
  geneArtUiText(70,70,'GENEART / ORIGINAL BUTTON UI COLLECTION',15,'#b8cce1',900)+
  geneArtUiText(70,101,pack.name.toUpperCase(),23,'#f7f9ff',900)+
  geneArtUiText(1240,82,'24 INDIVIDUAL BUTTONS',13,c,900);
 let body='';
 visible.forEach((component,index)=>{
  const absolute=start+index,x=36+(index%4)*382,y=148+Math.floor(index/4)*405;
  const tileColor=[a,b,c][absolute%3];
  const inner=component.svg.slice(component.svg.indexOf('>')+1,component.svg.lastIndexOf('</svg>'));
  body+='<rect x="'+x+'" y="'+y+'" width="366" height="382" rx="18" fill="#0a1322" stroke="'+tileColor+'" stroke-opacity=".48"/>'+
   geneArtUiText(x+22,y+36,String(absolute+1).padStart(2,'0')+' / '+geneArtUiXml(geneArtButtonVariantDefinitions[absolute].title),10,'#9fb4cb',850)+
   '<svg x="'+(x+14)+'" y="'+(y+92)+'" width="338" height="85" viewBox="0 0 760 190" preserveAspectRatio="xMidYMid meet">'+inner+'</svg>'+
   geneArtUiText(x+22,y+230,geneArtButtonVariantDefinitions[absolute].label,13,'#edf4ff',850)+
   geneArtUiText(x+22,y+260,'INDIVIDUAL PNG / JPG / SVG FILE',9,tileColor,750)+
   '<path d="M'+(x+22)+' '+(y+292)+'H'+(x+344)+'" stroke="'+tileColor+'" stroke-opacity=".3"/>'+
   geneArtUiText(x+22,y+325,pack.theme.toUpperCase()+' DESIGN SYSTEM',9,'#95a9c0',750);
 });
 const footer=geneArtUiText(56,982,'PNG / TRANSPARENT BACKGROUND     JPG / DARK MATTE     SVG / EDITABLE VECTOR',11,'#9eb3c9',850)+geneArtUiText(1350,982,'PREVIEW 0'+(slide+1)+' / 03',10,c,850);
 return geneArtUiSvg(1600,1000,pack.palette,header+body+footer,true);
}
function geneArtButtonPackPreviewDataUrl(pack,components,slide){
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(geneArtButtonPackPreviewSvg(pack,components,slide));
}
const geneArtButtonPackAssets=geneArtButtonPackDefinitions.map(pack=>{
 const components=buildGeneArtButtonUiComponents(pack);
 return {
  id:pack.id,name:pack.name,category:'UI',type:'ui',price:'Free',
  image:geneArtButtonPackPreviewDataUrl(pack,components,0),
  previewImages:[geneArtButtonPackPreviewDataUrl(pack,components,1),geneArtButtonPackPreviewDataUrl(pack,components,2)],
  description:pack.subtitle+' Includes 24 individual, original button UI designs: primary and secondary actions, icon controls, split and dropdown buttons, loading and feedback states, toggles, navigation and call-to-action controls. Download every button separately as transparent PNG, JPG with a dark matte, or editable SVG.',
  format:'24 individual button designs / transparent PNG / JPG / editable SVG',
  fileSize:'24 standalone files per format; ZIP generated on download',
  compatibility:'Figma · Adobe Illustrator · Inkscape · Affinity Designer · Unity · Unreal Engine · Godot · Web projects',
  platforms:[{name:'Figma',icon:'F'},{name:'Illustrator',icon:'Ai'},{name:'Inkscape',icon:'I'},{name:'Unity',icon:'◈'},{name:'Unreal Engine',icon:'U'},{name:'Godot',icon:'G'}],
  license:'Original GeneArt artwork by ZGene Network Studio. Free for use in your own projects; do not resell or redistribute this pack as a standalone asset.',
  creatorName:'ZGene Network Studio',tags:pack.tags,featured:true,date:'2026-12-14',downloads:[],theme:pack.theme,palette:pack.palette,
  uiComponents:components,uiPackKind:'buttons'
 };
});

// Public catalogue entries: verified third-party tools and GeneArt resources.

const ASSETS = [
  ,
  {
    id: 'sentinel-guardian',
    name: 'LowPoly Anime Character CyberStyle',
    category: '3D Models',
    type: '3d',
    price: 'Free',
    image: 'assets/previews/sentinel-character.svg',
    modelViewer: 'drive-gltf',
    modelViewerUrl: 'assets/3dmodel/scene.gltf',
    modelModes: ['original', 'clay', 'no-texture', 'base-color'],
    fallbackModelViewerUrl: 'assets/LowPoly_Anime_Character_CyberStyle.usdz',
    modelResolutions: [
      { label: 'FBX', size: 'ZIP archive · direct download', url: 'https://drive.google.com/uc?export=download&id=1GU28eVsSmgx0t89r5Un6q2Hs2SYXINDx', direct: true, downloadName: 'LowPoly_Anime_Character_CyberStyle_FBX.zip', downloadLabel: 'FBX ZIP' },
      { label: 'GLB', size: 'ZIP archive · direct download', url: 'https://drive.google.com/uc?export=download&id=1w1xKOd8qud9RBYVaXUosJwYTzIuU77jQ', direct: true, downloadName: 'LowPoly_Anime_Character_CyberStyle_GLB.zip', downloadLabel: 'GLB ZIP' },
      { label: 'glTF', size: 'Direct download', url: 'https://drive.google.com/uc?export=download&id=1H8D6VDPi407PUZB84aJz6DPNziGVfvfA', direct: true, downloadName: 'LowPoly_Anime_Character_CyberStyle_glTF.zip', downloadLabel: 'glTF' },
      { label: 'USDZ', size: '4.1 MB · direct download', url: 'assets/LowPoly_Anime_Character_CyberStyle.usdz', direct: true, downloadName: 'LowPoly_Anime_Character_CyberStyle.usdz' }
    ],
    subcategories: ['Characters', '3D Anime Character'],
    description: 'Low-poly anime-inspired cyberstyle character. The live GeneArt Object Chamber preview uses the uploaded glTF scene, external geometry and seven texture maps, with Idle and Walk animation clips. Download the standalone USDZ version.',
    format: 'glTF 2.0 preview · USDZ 4K download',
    fileSize: 'glTF scene + scene.bin + 7 texture maps; standalone USDZ download available',
    compatibility: 'Blender · Unreal Engine · Unity',
    platforms: [{ name: 'Blender', icon: 'B' }, { name: 'Unreal Engine', icon: 'U' }, { name: 'Unity', icon: '◈' }],
    license: 'CC BY 4.0',
    creatorName: 'DanlyVostok',
    creatorUrl: 'https://sketchfab.com/1799danly',
    tags: ['anime', 'cyberstyle', 'character', '3D', 'low-poly'],
    featured: true,
    date: '2026-12-09',
    downloads: []
  },
  {
    id: "art-allegory-life-death",
    name: "Allegory of Life and Death",
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ["Paintings"], artViewerMode: "slideshow",
    image: "assets/wallpapers/allegory-life-death-preview.webp",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "GeneArt original artwork",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 788,
    imageWidth: 1400,
    wallpaperSource: "assets/wallpapers/allegory-life-death.webp",
    description: "A dark classical allegorical painting exploring mortality, human life stages and the passage from life to death in an aged oil-on-canvas style.",
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 0.23 MB · Preview 163 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'ZGene Network Studio — usage terms to be published',
    creatorName: 'ZGene Network Studio',
    tags: ["painting","classical","allegory","life and death","sepia","gothic","fine art"],
    featured: true, date: '2026-12-12', downloads: []
  },

  // Original GeneArt wallpaper additions — AI-assisted vector artwork.

  // Public source additions — Unsplash License (3 Images) and The Met Open Access CC0 (7 Paintings).
  {
    id: 'art-met-card-players',
    name: 'The Card Players',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-card-players-preview.webp",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/435868",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 3057,
    imageWidth: 3840,
    wallpaperSource: "assets/wallpapers/met-card-players.webp",
    description: 'Paul Cézanne arranges Provençal farmhands around a quiet card game, using carefully balanced forms and varied brushwork.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 2.40 MB · Preview 129 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Paul Cézanne · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/435868',
    tags: ['painting', 'Cézanne', 'post-impressionism', 'card players', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-met-dance-class',
    name: 'The Dance Class',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-dance-class-preview.webp",
    wallpaperOrientation: "Portrait",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/438817",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 3840,
    imageWidth: 3562,
    wallpaperSource: "assets/wallpapers/met-dance-class.webp",
    description: 'Edgar Degas captures a ballet rehearsal, with dancers and their instructor gathered in a Paris opera rehearsal room.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 3.57 MB · Preview 99 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Edgar Degas · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/438817',
    tags: ['painting', 'Degas', 'ballet', 'dance', 'impressionism', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-met-gulf-stream',
    name: 'The Gulf Stream',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-gulf-stream-preview.webp",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/11122",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 2369,
    imageWidth: 3840,
    wallpaperSource: "assets/wallpapers/met-gulf-stream.webp",
    description: 'Winslow Homer depicts a lone sailor aboard a damaged boat in a powerful scene of human struggle against the sea.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 2.53 MB · Preview 118 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Winslow Homer · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/11122',
    tags: ['painting', 'Winslow Homer', 'seascape', 'ocean', 'American art', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-met-dead-christ-with-angels',
    name: 'The Dead Christ with Angels',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-dead-christ-with-angels-preview.webp",
    wallpaperOrientation: "Portrait",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/436950",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 3840,
    imageWidth: 3201,
    wallpaperSource: "assets/wallpapers/met-dead-christ-with-angels.webp",
    description: 'Édouard Manet’s 1864 religious painting presents Christ with two angels in a restrained, carefully composed scene.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 2.02 MB · Preview 87 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Édouard Manet · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/436950',
    tags: ['painting', 'Manet', 'religious art', 'angels', '19th century', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-met-mont-sainte-victoire',
    name: 'Mont Sainte-Victoire and the Viaduct of the Arc River Valley',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-mont-sainte-victoire-preview.webp",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/435877",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 3096,
    imageWidth: 3840,
    wallpaperSource: "assets/wallpapers/met-mont-sainte-victoire.webp",
    description: 'Paul Cézanne’s Provençal landscape studies the mountain, viaduct and valley through structured planes of color.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 4.43 MB · Preview 185 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Paul Cézanne · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/435877',
    tags: ['painting', 'Cézanne', 'landscape', 'Provence', 'mountain', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-met-madame-georges-charpentier',
    name: 'Madame Georges Charpentier and Her Children',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-madame-georges-charpentier-preview.webp",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/438815",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 3124,
    imageWidth: 3840,
    wallpaperSource: "assets/wallpapers/met-madame-georges-charpentier.webp",
    description: 'Auguste Renoir’s commissioned family portrait places Madame Charpentier and her children in an elegant Japanese-style sitting room.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 2.65 MB · Preview 122 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Auguste Renoir · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/438815',
    tags: ['painting', 'Renoir', 'portrait', 'family', 'impressionism', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-met-cypresses',
    name: 'Cypresses',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Paintings'], artViewerMode: 'slideshow',
    image: "assets/wallpapers/met-cypresses-preview.webp",
    wallpaperOrientation: "Portrait",
    wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/437980",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 1861,
    imageWidth: 1476,
    wallpaperSource: "assets/wallpapers/met-cypresses.webp",
    description: 'Vincent van Gogh’s 1889 vertical landscape transforms towering cypress trees into a bold study of line and movement.',
    format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
    fileSize: "Full WebP 1.19 MB · Preview 394 KB",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'CC0 1.0 Universal — The Metropolitan Museum of Art Open Access',
    creatorName: 'Vincent van Gogh · The Metropolitan Museum of Art',
    creatorUrl: 'https://www.metmuseum.org/art/collection/search/437980',
    tags: ['painting', 'Van Gogh', 'cypresses', 'landscape', 'post-impressionism', 'The Met', 'CC0'],
    featured: true, date: '2026-12-13', downloads: []
  },
  {
    id: 'art-autumn-field-hdri',
    name: 'Autumn Field — Morning Sun HDRI',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['HDR Images'], artViewerMode: 'panorama',
    image: 'assets/art-library/autumn-field-preview.webp',
    hdrDownloads: [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/autumn-field_1k.zip","filename":"autumn-field_1k.zip","bytes":1220617},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/autumn-field_2k.zip","filename":"autumn-field_2k.zip","bytes":4951680}],
    panoramaWidth: 1024, panoramaHeight: 512,
    description: 'A human-photographed open grass field in clear morning sun, with long shadows and natural high-contrast lighting.',
    format: "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
    fileSize: "1K ZIP · 1.16 MB · 2K ZIP · 4.72 MB",
    compatibility: 'Blender · Unreal Engine · Unity · Three.js', platforms: [],
    license: 'CC0 1.0 — Public Domain',
    creatorName: 'Sergej Majboroda · Poly Haven',
    tags: ['hdr', 'hdri', 'field', 'grass', 'morning', 'outdoor', 'natural light'],
    featured: true, date: '2026-12-12', downloads: []
  },
  {
    id: 'art-dark-autumn-forest-hdri',
    name: 'Dark Autumn Forest — Woodland HDRI',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['HDR Images'], artViewerMode: 'panorama',
    image: 'assets/art-library/dark-autumn-forest-preview.webp',
    hdrDownloads: [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/dark-autumn-forest_1k.zip","filename":"dark-autumn-forest_1k.zip","bytes":1629429},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/dark-autumn-forest_2k.zip","filename":"dark-autumn-forest_2k.zip","bytes":6448954}],
    panoramaWidth: 1024, panoramaHeight: 512,
    description: 'A natural woodland path beneath tall trees, captured in low warm sunrise and sunset light.',
    format: "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
    fileSize: "1K ZIP · 1.55 MB · 2K ZIP · 6.15 MB",
    compatibility: 'Blender · Unreal Engine · Unity · Three.js', platforms: [],
    license: 'CC0 1.0 — Public Domain',
    creatorName: 'Dimitrios Savva · Photography; Greg Zaal · Processing · Poly Haven',
    tags: ['hdr', 'hdri', 'forest', 'woodland', 'path', 'sunset', 'natural light'],
    featured: true, date: '2026-12-12', downloads: []
  },
  {
    id: 'art-autumn-hill-view-hdri',
    name: 'Autumn Hill View — Valley HDRI',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['HDR Images'], artViewerMode: 'panorama',
    image: 'assets/art-library/autumn-hill-view-preview.webp',
    hdrDownloads: [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/autumn-hill-view_1k.zip","filename":"autumn-hill-view_1k.zip","bytes":1285989},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/autumn-hill-view_2k.zip","filename":"autumn-hill-view_2k.zip","bytes":4993962}],
    panoramaWidth: 1024, panoramaHeight: 512,
    description: 'A wide autumn hilltop panorama with warm low sunlight, open valley views and partly cloudy skies.',
    format: "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
    fileSize: "1K ZIP · 1.23 MB · 2K ZIP · 4.76 MB",
    compatibility: 'Blender · Unreal Engine · Unity · Three.js', platforms: [],
    license: 'CC0 1.0 — Public Domain',
    creatorName: 'Grzegorz Wronkowski · Poly Haven',
    tags: ['hdr', 'hdri', 'hills', 'valley', 'autumn', 'sunlight', 'outdoor'],
    featured: true, date: '2026-12-12', downloads: []
  },
  {
  "id": "art-met-great-wave",
  "name": "The Great Wave off Kanagawa",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "Images"
  ],
  "artViewerMode": "image",
  image: "assets/wallpapers/met-great-wave-preview.webp",
  wallpaperOrientation: "Landscape",
  wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/45434",
  wallpaperUse: "Desktop · tablet · mobile wallpaper",
  wallpaperFormats: ["PNG","JPG","WebP"],
  wallpaper: true,
  imageHeight: 2581,
  imageWidth: 3840,
  wallpaperSource: "assets/wallpapers/met-great-wave.webp",
  "description": "A landmark Japanese ukiyo-e woodblock print from the Metropolitan Museum of Art Open Access collection.",
  format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
  fileSize: "Full WebP 2.90 MB · Preview 222 KB",
  "compatibility": "Windows · macOS · Web",
  "platforms": [],
  "license": "CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access",
  "creatorName": "Katsushika Hokusai",
  "creatorUrl": "https://www.metmuseum.org/art/collection/search/45434",
  "tags": [
    "ukiyo-e",
    "Japanese art",
    "woodblock print",
    "ocean",
    "wave",
    "Hokusai",
    "The Met",
    "Open Access",
    "CC0"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "art-met-van-gogh-self-portrait",
  "name": "Self-Portrait with a Straw Hat",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "Images"
  ],
  "artViewerMode": "image",
  image: "assets/wallpapers/met-van-gogh-self-portrait-preview.webp",
  wallpaperOrientation: "Portrait",
  wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/436532",
  wallpaperUse: "Desktop · tablet · mobile wallpaper",
  wallpaperFormats: ["PNG","JPG","WebP"],
  wallpaper: true,
  imageHeight: 3520,
  imageWidth: 2829,
  wallpaperSource: "assets/wallpapers/met-van-gogh-self-portrait.webp",
  "description": "A post-impressionist self-portrait from the Metropolitan Museum of Art Open Access collection.",
  format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
  fileSize: "Full WebP 3.66 MB · Preview 464 KB",
  "compatibility": "Windows · macOS · Web",
  "platforms": [],
  "license": "CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access",
  "creatorName": "Vincent van Gogh",
  "creatorUrl": "https://www.metmuseum.org/art/collection/search/436532",
  "tags": [
    "portrait",
    "post-impressionism",
    "Van Gogh",
    "fine art",
    "painting",
    "The Met",
    "Open Access",
    "CC0"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "art-met-wheat-field-cypresses",
  "name": "Wheat Field with Cypresses",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "Paintings"
  ],
  "artViewerMode": "slideshow",
  image: "assets/wallpapers/met-wheat-field-with-cypresses-preview.webp",
  wallpaperOrientation: "Landscape",
  wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/436535",
  wallpaperUse: "Desktop · tablet · mobile wallpaper",
  wallpaperFormats: ["PNG","JPG","WebP"],
  wallpaper: true,
  imageHeight: 3057,
  imageWidth: 3840,
  wallpaperSource: "assets/wallpapers/met-wheat-field-with-cypresses.webp",
  "description": "A vibrant landscape painting by Vincent van Gogh, supplied through The Met Open Access collection.",
  format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
  fileSize: "Full WebP 5.60 MB · Preview 379 KB",
  "compatibility": "Windows · macOS · Web",
  "platforms": [],
  "license": "CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access",
  "creatorName": "Vincent van Gogh",
  "creatorUrl": "https://www.metmuseum.org/art/collection/search/436535",
  "tags": [
    "landscape",
    "post-impressionism",
    "Van Gogh",
    "cypresses",
    "wheat field",
    "The Met",
    "Open Access",
    "CC0"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "art-met-harvesters",
  "name": "The Harvesters",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "Paintings"
  ],
  "artViewerMode": "slideshow",
  image: "assets/wallpapers/met-the-harvesters-preview.webp",
  wallpaperOrientation: "Landscape",
  wallpaperSourceUrl: "https://www.metmuseum.org/art/collection/search/435809",
  wallpaperUse: "Desktop · tablet · mobile wallpaper",
  wallpaperFormats: ["PNG","JPG","WebP"],
  wallpaper: true,
  imageHeight: 2809,
  imageWidth: 3811,
  wallpaperSource: "assets/wallpapers/met-the-harvesters.webp",
  "description": "A celebrated Renaissance landscape depicting harvest season, from The Met Open Access collection.",
  format: "Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads",
  fileSize: "Full WebP 2.59 MB · Preview 235 KB",
  "compatibility": "Windows · macOS · Web",
  "platforms": [],
  "license": "CC0 1.0 Public Domain · The Metropolitan Museum of Art Open Access",
  "creatorName": "Pieter Bruegel the Elder",
  "creatorUrl": "https://www.metmuseum.org/art/collection/search/435809",
  "tags": [
    "Renaissance",
    "landscape",
    "harvest",
    "Bruegel",
    "painting",
    "The Met",
    "Open Access",
    "CC0"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
    id: 'art-geneart-wallpaper-aurora-beyond-arctic-peaks',
    name: 'Aurora Beyond the Arctic Peaks',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Wallpapers'], artViewerMode: 'image',
    image: 'assets/wallpapers/aurora-beyond-the-arctic-peaks.webp',
    wallpaperOrientation: 'Landscape',
    wallpaperUse: 'Desktop · tablet · mobile wallpaper',
    wallpaperFormats: ['PNG', 'JPG', 'WebP'],
    wallpaper: true,
    imageHeight: 512, imageWidth: 768,
    wallpaperSource: 'assets/wallpapers/aurora-beyond-the-arctic-peaks.webp',
    description: 'An original GeneArt arctic night wallpaper with luminous teal aurora ribbons, a moonlit alpine lake and snow-covered mountain peaks.',
    format: 'Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads',
    fileSize: 'Optimized WebP · 11 KB',
    compatibility: 'Windows · macOS · desktop · tablet · mobile',
    platforms: [],
    license: 'GeneArt original artwork · Free for personal wallpaper use.',
    creatorName: 'GeneArt',
    tags: ['wallpaper', 'aurora', 'arctic', 'mountains', 'night', 'fantasy', 'landscape'],
    featured: true, date: '2026-12-15', downloads: []
  },
  {
    id: 'art-geneart-wallpaper-cherry-blossom-citadel',
    name: 'Cherry Blossom Citadel at Dusk',
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ['Wallpapers'], artViewerMode: 'image',
    image: 'assets/wallpapers/cherry-blossom-citadel-at-dusk.webp',
    wallpaperOrientation: 'Landscape',
    wallpaperUse: 'Desktop · tablet · mobile wallpaper',
    wallpaperFormats: ['PNG', 'JPG', 'WebP'],
    wallpaper: true,
    imageHeight: 360, imageWidth: 640,
    wallpaperSource: 'assets/wallpapers/cherry-blossom-citadel-at-dusk.webp',
    description: 'An original GeneArt anime fantasy wallpaper of a cherry-blossom lakeside pavilion looking toward an illuminated floating citadel at sunset.',
    format: 'Wallpaper · full-resolution WebP · PNG / JPG / WebP downloads',
    fileSize: 'Optimized WebP · 10 KB',
    compatibility: 'Windows · macOS · desktop · tablet · mobile',
    platforms: [],
    license: 'GeneArt original artwork · Free for personal wallpaper use.',
    creatorName: 'GeneArt',
    tags: ['wallpaper', 'anime', 'cherry blossom', 'citadel', 'sunset', 'fantasy', 'landscape'],
    featured: true, date: '2026-12-15', downloads: []
  },
  {
  "id": "art-polyhaven-hdri-kloofendal-48d-partly-cloudy-puresky",
  "name": "Kloofendal 48d Partly Cloudy (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/kloofendal-48d-partly-cloudy-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/kloofendal-48d-partly-cloudy-puresky_1k.zip",
      "filename": "kloofendal-48d-partly-cloudy-puresky_1k.zip",
      "bytes": 954465
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/kloofendal-48d-partly-cloudy-puresky_2k.zip",
      "filename": "kloofendal-48d-partly-cloudy-puresky_2k.zip",
      "bytes": 3582836
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI - midday partly-cloudy pure sky with bright sun, high-contrast natural light and crisp clouds for realistic outdoor lighting.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.91 MB · 2K ZIP · 3.42 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Original; Jarod Guest · Sky edits · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-moonless-golf",
  "name": "Moonless Golf",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/moonless-golf-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/moonless-golf_1k.zip",
      "filename": "moonless-golf_1k.zip",
      "bytes": 1428161
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/moonless-golf_2k.zip",
      "filename": "moonless-golf_2k.zip",
      "bytes": 5776012
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI of a moonless golf field, clear starry sky with the Milky Way, dim natural starlight with warm clubhouse lamps and medium-contrast night lighting.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.36 MB · 2K ZIP · 5.51 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/moonless_golf",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "grass",
    "golf",
    "stars",
    "milky way",
    "field"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-lilienstein",
  "name": "Lilienstein",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/lilienstein-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/lilienstein_1k.zip",
      "filename": "lilienstein_1k.zip",
      "bytes": 1405265
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/lilienstein_2k.zip",
      "filename": "lilienstein_2k.zip",
      "bytes": 5643334
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 19K unclipped HDRI of a sunlit meadow at sunset: soft warm sun, partly cloudy sky, medium-contrast natural light with long shadows and forest.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.34 MB · 2K ZIP · 5.38 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Andreas Mischok · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/lilienstein",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "grass",
    "field",
    "forest",
    "meadow"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-dikhololo-night",
  "name": "Dikhololo Night",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/dikhololo-night-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/dikhololo-night_1k.zip",
      "filename": "dikhololo-night_1k.zip",
      "bytes": 1517314
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/dikhololo-night_2k.zip",
      "filename": "dikhololo-night_2k.zip",
      "bytes": 6132506
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K unclipped HDRI of a clear, low-contrast safari night - soft natural starlight and Milky Way with subtle horizon glow, trees, grass and a road.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.45 MB · 2K ZIP · 5.85 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/dikhololo_night",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "bush",
    "grass",
    "road",
    "safari",
    "tree",
    "veld",
    "milky way",
    "stars",
    "astronomy"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-the-sky-is-on-fire",
  "name": "The Sky Is On Fire",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/the-sky-is-on-fire-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/the-sky-is-on-fire_1k.zip",
      "filename": "the-sky-is-on-fire_1k.zip",
      "bytes": 1217618
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/the-sky-is-on-fire_2k.zip",
      "filename": "the-sky-is-on-fire_2k.zip",
      "bytes": 4690499
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K HDRI, unclipped - twilight seaside promenade with a fiery sunset, partly cloudy skies, warm reflections on ocean waves and mid-contrast natural light.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.16 MB · 2K ZIP · 4.47 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal; Rico Cilliers · Backplates · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/the_sky_is_on_fire",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "twilight",
    "rail",
    "promenade",
    "path",
    "ocean",
    "wave",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-studio-small-08",
  "name": "Studio Small 08",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/studio-small-08-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/studio-small-08_1k.zip",
      "filename": "studio-small-08_1k.zip",
      "bytes": 991666
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/studio-small-08_2k.zip",
      "filename": "studio-small-08_2k.zip",
      "bytes": 3800624
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K HDRI, unclipped, soft, low-contrast indoor studio lighting with large softboxes and octabox highlights, neutral tone and even wraparound illumination.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.95 MB · 2K ZIP · 3.62 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/studio_small_08",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "umbrella",
    "softbox",
    "infinity",
    "lamp",
    "studio",
    "photo"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-kloppenheim-02",
  "name": "Kloppenheim 02",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/kloppenheim-02-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/kloppenheim-02_1k.zip",
      "filename": "kloppenheim-02_1k.zip",
      "bytes": 1457091
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/kloppenheim-02_2k.zip",
      "filename": "kloppenheim-02_2k.zip",
      "bytes": 5843113
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free, unclipped 24K HDRI of a clear, high-contrast night sky over a grassy plain - bright moon halo, dense stars and faint galaxy with cool natural moonlight.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.39 MB · 2K ZIP · 5.57 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/kloppenheim_02",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "dark",
    "stars",
    "moon",
    "galaxy"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-studio-small-03",
  "name": "Studio Small 03",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/studio-small-03-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/studio-small-03_1k.zip",
      "filename": "studio-small-03_1k.zip",
      "bytes": 1337970
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/studio-small-03_2k.zip",
      "filename": "studio-small-03_2k.zip",
      "bytes": 5267232
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI. Small indoor studio with bright umbrella softbox and ceiling lamp, high-contrast artificial lighting, crisp white floor and deep blacks",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.28 MB · 2K ZIP · 5.02 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/studio_small_03",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "lamp",
    "studio",
    "photo",
    "umbrella"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-spruit-sunrise",
  "name": "Spruit Sunrise",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/spruit-sunrise-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/spruit-sunrise_1k.zip",
      "filename": "spruit-sunrise_1k.zip",
      "bytes": 1219971
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/spruit-sunrise_2k.zip",
      "filename": "spruit-sunrise_2k.zip",
      "bytes": 4837183
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI of a warm golden sunrise with low morning mist over a grassy field, crisp high-contrast light, clear blue sky and distant power lines.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.16 MB · 2K ZIP · 4.61 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/spruit_sunrise",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "tree",
    "sun",
    "grass",
    "path",
    "field",
    "park",
    "mist",
    "power line"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-satara-night-no-lamps",
  "name": "Satara Night (No Lamps)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/satara-night-no-lamps-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/satara-night-no-lamps_1k.zip",
      "filename": "satara-night-no-lamps_1k.zip",
      "bytes": 1652583
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/satara-night-no-lamps_2k.zip",
      "filename": "satara-night-no-lamps_2k.zip",
      "bytes": 6635468
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Unclipped, free 16K HDRI: low-contrast clear night with the Milky Way and stars above silhouetted trees. Edited version with street lamps removed.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.58 MB · 2K ZIP · 6.33 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/satara_night_no_lamps",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "stars",
    "tree",
    "milky way",
    "galaxy"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-meadow-2",
  "name": "Meadow 2",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/meadow-2-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/meadow-2_1k.zip",
      "filename": "meadow-2_1k.zip",
      "bytes": 1294502
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/meadow-2_2k.zip",
      "filename": "meadow-2_2k.zip",
      "bytes": 5199426
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: bright, high-contrast morning/afternoon meadow clearing with clear blue sky, direct sun, scattered clouds and warm natural light.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.23 MB · 2K ZIP · 4.96 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/meadow_2",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "grass",
    "tree",
    "sun",
    "clearing",
    "path",
    "park",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-canary-wharf",
  "name": "Canary Wharf",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/canary-wharf-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/canary-wharf_1k.zip",
      "filename": "canary-wharf_1k.zip",
      "bytes": 1342279
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/canary-wharf_2k.zip",
      "filename": "canary-wharf_2k.zip",
      "bytes": 5358009
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Unclipped, free 16K HDRI of Canary Wharf - overcast morning, soft natural light, low-contrast partly cloudy sky, cool urban reflections and gentle shadows.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.28 MB · 2K ZIP · 5.11 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Andreas Mischok · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/canary_wharf",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "europe",
    "london",
    "architecture",
    "city",
    "building",
    "railing",
    "concrete",
    "street"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-kloppenheim-06-puresky",
  "name": "Kloppenheim 06 (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/kloppenheim-06-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/kloppenheim-06-puresky_1k.zip",
      "filename": "kloppenheim-06-puresky_1k.zip",
      "bytes": 777298
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/kloppenheim-06-puresky_2k.zip",
      "filename": "kloppenheim-06-puresky_2k.zip",
      "bytes": 2901408
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K unclipped HDRI. Soft, low-contrast sunrise with warm sun rays breaking through scattered clouds, cool blue ambient light.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.74 MB · 2K ZIP · 2.77 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Original; Jarod Guest · Sky edits · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/kloppenheim_06_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-kiara-1-dawn",
  "name": "Kiara 1 Dawn",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/kiara-1-dawn-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/kiara-1-dawn_1k.zip",
      "filename": "kiara-1-dawn_1k.zip",
      "bytes": 1156185
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/kiara-1-dawn_2k.zip",
      "filename": "kiara-1-dawn_2k.zip",
      "bytes": 4704231
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI of a rocky mountain valley at dawn, soft pastel sunrise glow, partly cloudy sky, medium-contrast natural light with cool violet tones.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.10 MB · 2K ZIP · 4.49 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/kiara_1_dawn",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "mountain",
    "valley",
    "rock",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-belfast-sunset-puresky",
  "name": "Belfast Sunset (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/belfast-sunset-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/belfast-sunset-puresky_1k.zip",
      "filename": "belfast-sunset-puresky_1k.zip",
      "bytes": 728886
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/belfast-sunset-puresky_2k.zip",
      "filename": "belfast-sunset-puresky_2k.zip",
      "bytes": 2732195
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K unclipped HDRI showing a low-contrast, partly cloudy sunset over calm water, with a warm golden horizon and soft violet-blue light.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.70 MB · 2K ZIP · 2.61 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Processing; Dimitrios Savva · Photography; Jarod Guest · Sky edits · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/belfast_sunset_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-autumn-field-puresky",
  "name": "Autumn Field (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/autumn-field-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/autumn-field-puresky_1k.zip",
      "filename": "autumn-field-puresky_1k.zip",
      "bytes": 632889
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/autumn-field-puresky_2k.zip",
      "filename": "autumn-field-puresky_2k.zip",
      "bytes": 2591913
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K HDRI, unclipped: clear pure-blue sky with strong morning sun, high-contrast cool tones, crisp shadows and soft reflections over a calm horizon.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.60 MB · 2K ZIP · 2.47 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Jarod Guest · Sky Edits; Sergej Majboroda · Original · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/autumn_field_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-venice-sunset",
  "name": "Venice Sunset",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/venice-sunset-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/venice-sunset_1k.zip",
      "filename": "venice-sunset_1k.zip",
      "bytes": 1126682
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/venice-sunset_2k.zip",
      "filename": "venice-sunset_2k.zip",
      "bytes": 4457611
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free, unclipped 16K HDRI of a clear Venice sunset - warm golden horizon, soft natural light, medium contrast, calm water reflections and stone quay.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.07 MB · 2K ZIP · 4.25 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/venice_sunset",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "europe",
    "architecture",
    "building",
    "street",
    "town",
    "ocean",
    "river",
    "cobblestone"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-overcast-soil-puresky",
  "name": "Overcast Soil (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/overcast-soil-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/overcast-soil-puresky_1k.zip",
      "filename": "overcast-soil-puresky_1k.zip",
      "bytes": 723119
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/overcast-soil-puresky_2k.zip",
      "filename": "overcast-soil-puresky_2k.zip",
      "bytes": 2650837
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: soft, low-contrast overcast sky with diffused natural morning/afternoon light and a subtle warm horizon glow, calm moody lighting.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.69 MB · 2K ZIP · 2.53 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Jarod Guest · Sky Edits; Sergej Majboroda · Original · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/overcast_soil_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-noon-grass",
  "name": "Noon Grass",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/noon-grass-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/noon-grass_1k.zip",
      "filename": "noon-grass_1k.zip",
      "bytes": 1259383
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/noon-grass_2k.zip",
      "filename": "noon-grass_2k.zip",
      "bytes": 5075913
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: bright midday sun over an open grassy field with deep blue sky, strong natural light, high-contrast shadows and a warm, neutral outdoor mood.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.20 MB · 2K ZIP · 4.84 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/noon_grass",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "tree",
    "sun",
    "grass"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-citrus-orchard-road-puresky",
  "name": "Citrus Orchard Road (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/citrus-orchard-road-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/citrus-orchard-road-puresky_1k.zip",
      "filename": "citrus-orchard-road-puresky_1k.zip",
      "bytes": 860350
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/citrus-orchard-road-puresky_2k.zip",
      "filename": "citrus-orchard-road-puresky_2k.zip",
      "bytes": 3239376
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Unclipped, free 20K HDRI: low-contrast sunrise with partly cloudy sky, gentle warm light and soft ambient reflections for outdoor, natural lighting.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.82 MB · 2K ZIP · 3.09 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Dimitrios Savva · Photography; Jarod Guest · Processing · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/citrus_orchard_road_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-photo-studio-01",
  "name": "Photo Studio 01",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/photo-studio-01-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/photo-studio-01_1k.zip",
      "filename": "photo-studio-01_1k.zip",
      "bytes": 1162244
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/photo-studio-01_2k.zip",
      "filename": "photo-studio-01_2k.zip",
      "bytes": 4559607
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: cool fluorescent studio lighting with medium contrast, soft white surroundings, subtle floor reflections and indoor studio mood.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.11 MB · 2K ZIP · 4.35 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/photo_studio_01",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "lamp",
    "photo",
    "fluorescent",
    "bed",
    "white",
    "infinity",
    "chair",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-kloppenheim-06",
  "name": "Kloppenheim 06",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/kloppenheim-06-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/kloppenheim-06_1k.zip",
      "filename": "kloppenheim-06_1k.zip",
      "bytes": 1221173
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/kloppenheim-06_2k.zip",
      "filename": "kloppenheim-06_2k.zip",
      "bytes": 4712661
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K unclipped HDRI capturing soft sunset rays breaking through a partly cloudy sky over rocky rolling hills, with god rays.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.16 MB · 2K ZIP · 4.49 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/kloppenheim_06",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "rays",
    "hill",
    "rock",
    "view"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-rural-asphalt-road",
  "name": "Rural Asphalt Road",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/rural-asphalt-road-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/rural-asphalt-road_1k.zip",
      "filename": "rural-asphalt-road_1k.zip",
      "bytes": 1163417
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/rural-asphalt-road_2k.zip",
      "filename": "rural-asphalt-road_2k.zip",
      "bytes": 4594713
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K, unclipped HDRI capturing a high-contrast midday rural asphalt road with bright sun, partly cloudy sky, grassy fields and crisp shadows.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.11 MB · 2K ZIP · 4.38 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Alexander Scholten · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rural_asphalt_road",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "grass",
    "field",
    "tree",
    "asphalt",
    "road"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-rooitou-park",
  "name": "Rooitou Park",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/rooitou-park-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/rooitou-park_1k.zip",
      "filename": "rooitou-park_1k.zip",
      "bytes": 1241833
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/rooitou-park_2k.zip",
      "filename": "rooitou-park_2k.zip",
      "bytes": 5086183
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: Rooitou Park at near-sunset, clear sky and bright sun, high-contrast warm light, long shadows and vibrant green grass.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.18 MB · 2K ZIP · 4.85 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rooitou_park",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "grass",
    "field",
    "park"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-rogland-clear-night",
  "name": "Rogland Clear Night",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/rogland-clear-night-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/rogland-clear-night_1k.zip",
      "filename": "rogland-clear-night_1k.zip",
      "bytes": 1492910
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/rogland-clear-night_2k.zip",
      "filename": "rogland-clear-night_2k.zip",
      "bytes": 6050426
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free, unclipped 24K HDRI: clear, desert night with Milky Way and stars over rocky, arid terrain, soft natural starlight for subtle night lighting.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.42 MB · 2K ZIP · 5.77 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rogland_clear_night",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "stars",
    "milky way",
    "galaxy",
    "astronomy",
    "dark",
    "rocky",
    "arid",
    "desert"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-spiaggia-di-mondello",
  "name": "Spiaggia di Mondello",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/spiaggia-di-mondello-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/spiaggia-di-mondello_1k.zip",
      "filename": "spiaggia-di-mondello_1k.zip",
      "bytes": 1177509
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/spiaggia-di-mondello_2k.zip",
      "filename": "spiaggia-di-mondello_2k.zip",
      "bytes": 4780317
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free, unclipped 20K HDRI, bright afternoon sun with strong directional light, deep blue sky and high-contrast shadows across sunlit sand and coastal trees.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.12 MB · 2K ZIP · 4.56 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Andreas Mischok · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/spiaggia_di_mondello",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "tree",
    "sun",
    "beach",
    "sand"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-sunflowers-puresky",
  "name": "Sunflowers (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/sunflowers-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/sunflowers-puresky_1k.zip",
      "filename": "sunflowers-puresky_1k.zip",
      "bytes": 999102
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/sunflowers-puresky_2k.zip",
      "filename": "sunflowers-puresky_2k.zip",
      "bytes": 3709200
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K, unclipped HDRI. Bright midday partly-cloudy sky with high-contrast sun, crisp blue tones and soft clouds for natural uplifting light.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.95 MB · 2K ZIP · 3.54 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Jarod Guest · Sky Edits; Sergej Majboroda · Original · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/sunflowers_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-autumn-park",
  "name": "Autumn Park",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/autumn-park-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/autumn-park_1k.zip",
      "filename": "autumn-park_1k.zip",
      "bytes": 1271019
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/autumn-park_2k.zip",
      "filename": "autumn-park_2k.zip",
      "bytes": 5053330
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: bright, clear autumn afternoon sun casting warm, contrasty light over a grassy field and treeline beneath a crisp blue sky.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.21 MB · 2K ZIP · 4.82 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/autumn_park",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "tree",
    "sun",
    "grass",
    "field",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-limpopo-golf-course",
  "name": "Limpopo Golf Course",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/limpopo-golf-course-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/limpopo-golf-course_1k.zip",
      "filename": "limpopo-golf-course_1k.zip",
      "bytes": 1362603
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/limpopo-golf-course_2k.zip",
      "filename": "limpopo-golf-course_2k.zip",
      "bytes": 5279539
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K HDRI, unclipped - bright, high-contrast morning sun over a grassy golf course with calm pond reflections and scattered, wispy clouds.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.30 MB · 2K ZIP · 5.03 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Dimitrios Savva · Photography; Jarod Guest · Processing · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/limpopo_golf_course",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "tree",
    "sun",
    "grass",
    "dam",
    "pond",
    "golf"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-symmetrical-garden-02",
  "name": "Symmetrical Garden 02",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/symmetrical-garden-02-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/symmetrical-garden-02_1k.zip",
      "filename": "symmetrical-garden-02_1k.zip",
      "bytes": 1471792
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/symmetrical-garden-02_2k.zip",
      "filename": "symmetrical-garden-02_2k.zip",
      "bytes": 5859248
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 20K unclipped HDRI - bright midday garden with a clear sun and partly cloudy sky, high-contrast sunlight casting sharp shadows across hedges and lawns.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.40 MB · 2K ZIP · 5.59 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Dimitrios Savva · Photography; Jarod Guest · Processing · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/symmetrical_garden_02",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "grass",
    "garden",
    "sun",
    "plants",
    "hedge",
    "park"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-moonlit-golf",
  "name": "Moonlit Golf",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/moonlit-golf-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/moonlit-golf_1k.zip",
      "filename": "moonlit-golf_1k.zip",
      "bytes": 1468548
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/moonlit-golf_2k.zip",
      "filename": "moonlit-golf_2k.zip",
      "bytes": 6089473
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Unclipped, free 16K HDRI: a clear moonlit field with a bright moon, faint stars, silhouetted trees and cool, high-contrast natural night lighting.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.40 MB · 2K ZIP · 5.81 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/moonlit_golf",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "moon",
    "field",
    "stars",
    "grass",
    "tree"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-scythian-tombs-2",
  "name": "Scythian Tombs 2",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/scythian-tombs-2-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/scythian-tombs-2_1k.zip",
      "filename": "scythian-tombs-2_1k.zip",
      "bytes": 1399329
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/scythian-tombs-2_2k.zip",
      "filename": "scythian-tombs-2_2k.zip",
      "bytes": 5394896
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: soft golden sunrise over a grassy field, partly cloudy sky, medium-contrast warm backlight with cool blue cloud tones.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.33 MB · 2K ZIP · 5.14 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/scythian_tombs_2",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "grass",
    "field",
    "sun",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-industrial-sunset-puresky",
  "name": "Industrial Sunset (Pure Sky)",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/industrial-sunset-puresky-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/industrial-sunset-puresky_1k.zip",
      "filename": "industrial-sunset-puresky_1k.zip",
      "bytes": 731108
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/industrial-sunset-puresky_2k.zip",
      "filename": "industrial-sunset-puresky_2k.zip",
      "bytes": 2663283
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free, unclipped 16K HDRI of a low-contrast industrial sunset: soft warm horizon glow, cool blue sky, scattered clouds and gentle natural light.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 0.70 MB · 2K ZIP · 2.54 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Jarod Guest · Sky Edits; Sergej Majboroda · Original · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/industrial_sunset_puresky",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "pure skies"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-preller-drive",
  "name": "Preller Drive",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/preller-drive-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/preller-drive_1k.zip",
      "filename": "preller-drive_1k.zip",
      "bytes": 1609091
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/preller-drive_2k.zip",
      "filename": "preller-drive_2k.zip",
      "bytes": 6496176
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: partly cloudy night over a grassy field with trees, houses and power lines; high-contrast street/house lights and visible stars.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.53 MB · 2K ZIP · 6.20 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/preller_drive",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "tree",
    "long grass",
    "house",
    "street light",
    "power line",
    "stars"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-buikslotermeerplein",
  "name": "Buikslotermeerplein",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/buikslotermeerplein-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/buikslotermeerplein_1k.zip",
      "filename": "buikslotermeerplein_1k.zip",
      "bytes": 1378742
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/buikslotermeerplein_2k.zip",
      "filename": "buikslotermeerplein_2k.zip",
      "bytes": 5419570
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K unclipped HDRI, soft low-contrast morning/afternoon natural light over an Amsterdam urban park and skate plaza, partly cloudy sky with cool, diffuse illumination.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.31 MB · 2K ZIP · 5.17 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/buikslotermeerplein",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "grass",
    "park",
    "skate",
    "graffiti",
    "field",
    "building",
    "architecture",
    "city",
    "europe",
    "amsterdam"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-cannon",
  "name": "Cannon",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/cannon-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/cannon_1k.zip",
      "filename": "cannon_1k.zip",
      "bytes": 1194920
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/cannon_2k.zip",
      "filename": "cannon_2k.zip",
      "bytes": 4487221
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free unclipped 24K HDRI: overcast midday on a rocky coastal hill, soft low-contrast natural light, cool diffused clouds with a distant ocean and mountain view.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.14 MB · 2K ZIP · 4.28 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/cannon",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "rock",
    "hill",
    "view",
    "cannon",
    "ocean",
    "mountain"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-umhlanga-sunrise",
  "name": "Umhlanga Sunrise",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/umhlanga-sunrise-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/umhlanga-sunrise_1k.zip",
      "filename": "umhlanga-sunrise_1k.zip",
      "bytes": 1258866
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/umhlanga-sunrise_2k.zip",
      "filename": "umhlanga-sunrise_2k.zip",
      "bytes": 4837278
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K HDRI, unclipped, soft low-contrast sunrise over a sandy beach - warm sun near the horizon, cool blue sky fill, gentle waves and scattered clouds.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.20 MB · 2K ZIP · 4.61 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/umhlanga_sunrise",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "beach",
    "ocean",
    "wave",
    "sand",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-resting-place",
  "name": "Resting Place",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/resting-place-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/resting-place_1k.zip",
      "filename": "resting-place_1k.zip",
      "bytes": 1354440
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/resting-place_2k.zip",
      "filename": "resting-place_2k.zip",
      "bytes": 5224519
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI capturing warm, high-contrast morning/afternoon sun over a grassy lakeside field with scattered clouds, trees, huts and calm water.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.29 MB · 2K ZIP · 4.98 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/resting_place",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "grass",
    "field",
    "tree",
    "dam",
    "lake",
    "park",
    "hut",
    "cabin"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-alps-field",
  "name": "Alps Field",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/alps-field-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/alps-field_1k.zip",
      "filename": "alps-field_1k.zip",
      "bytes": 1312623
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/alps-field_2k.zip",
      "filename": "alps-field_2k.zip",
      "bytes": 5296236
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Unclipped free 20K HDRI of an Alps field: sunny, partly-cloudy morning/afternoon with high-contrast natural light, crisp alpine valley atmosphere, strong sun.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.25 MB · 2K ZIP · 5.05 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Andreas Mischok · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/alps_field",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sun",
    "grass",
    "field",
    "mountain",
    "forest",
    "alps",
    "valley"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-meadow",
  "name": "Meadow",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/meadow-preview.webp",
  "hdrDownloads": [
    {
      "resolution": "1k",
      "label": "1K HDR · ZIP",
      "url": "assets/art-library/meadow_1k.zip",
      "filename": "meadow_1k.zip",
      "bytes": 1598727
    },
    {
      "resolution": "2k",
      "label": "2K HDR · ZIP",
      "url": "assets/art-library/meadow_2k.zip",
      "filename": "meadow_2k.zip",
      "bytes": 6320900
    }
  ],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: peaceful midday meadow clearing with green grass and tall trees, partly cloudy soft sunlight and low-contrast, dappled shadows.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.52 MB · 2K ZIP · 6.03 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/meadow",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "grass",
    "tree",
    "clearing",
    "green",
    "peaceful",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-studio-small-09",
  "name": "Studio Small 09",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/studio-small-09-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/studio-small-09_1k.zip","filename":"studio-small-09_1k.zip","bytes":1179773},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/studio-small-09_2k.zip","filename":"studio-small-09_2k.zip","bytes":4580038}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Unclipped, free 16K HDRI: small studio with large octaboxes casting soft directional artificial light on a white infinity cyc; medium contrast, neutral tones.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.13 MB · 2K ZIP · 4.37 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/studio_small_09",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "studio",
    "indoor",
    "softbox",
    "product lighting",
    "umbrella",
    "infinity",
    "lamp",
    "photo"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-brown-photostudio-02",
  "name": "Brown Photostudio 02",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/brown-photostudio-02-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/brown-photostudio-02_1k.zip","filename":"brown-photostudio-02_1k.zip","bytes":1286055},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/brown-photostudio-02_2k.zip","filename":"brown-photostudio-02_2k.zip","bytes":5125222}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free unclipped 16K HDRI - warm brown indoor studio lit by large window daylight and cool fluorescent fixtures; medium contrast, soft shadows.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.23 MB · 2K ZIP · 4.89 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/brown_photostudio_02",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "studio",
    "interior",
    "warm light",
    "photography",
    "bed",
    "fluorescent",
    "window",
    "couch",
    "chair",
    "photo",
    "table",
    "kitchen",
    "fridge",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-wide-street-01",
  "name": "Wide Street 01",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/wide-street-01-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/wide-street-01_1k.zip","filename":"wide-street-01_1k.zip","bytes":1080896},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/wide-street-01_2k.zip","filename":"wide-street-01_2k.zip","bytes":4331244}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free, unclipped 16K HDRI of a sunlit wide city avenue at midday - clear sky, strong directional sunlight, high contrast and neutral asphalt tones.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.03 MB · 2K ZIP · 4.13 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/wide_street_01",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "city",
    "street",
    "urban",
    "midday",
    "sunlight",
    "sun",
    "road",
    "asphalt",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-shanghai-bund",
  "name": "Shanghai Bund",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/shanghai-bund-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/shanghai-bund_1k.zip","filename":"shanghai-bund_1k.zip","bytes":1342530},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/shanghai-bund_2k.zip","filename":"shanghai-bund_2k.zip","bytes":5301292}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K HDRI (unclipped) capturing Shanghai Bund at night: high-contrast neon skyline, warm promenade lighting, partly cloudy sky and vivid river reflections.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.28 MB · 2K ZIP · 5.06 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/shanghai_bund",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "city",
    "night",
    "neon",
    "skyline",
    "river",
    "skyscraper",
    "china",
    "promenade",
    "building",
    "architecture",
    "street",
    "square",
    "balcony",
    "shanghai"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-belfast-sunset",
  "name": "Belfast Sunset",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/belfast-sunset-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/belfast-sunset_1k.zip","filename":"belfast-sunset_1k.zip","bytes":1258442},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/belfast-sunset_2k.zip","filename":"belfast-sunset_2k.zip","bytes":4883880}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 24K unclipped HDRI capturing a low-contrast, pastel sunset over dry hilltop grass - soft warm rim light, thin clouds, muted amber hues and a calm, evening mood.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.20 MB · 2K ZIP · 4.66 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Processing; Dimitrios Savva · Photography · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/belfast_sunset",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sunset",
    "hills",
    "grassland",
    "evening",
    "sky",
    "grass",
    "hill",
    "hilltop",
    "field",
    "view",
    "dry",
    "dry grass"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-kloofendal-48d-partly-cloudy",
  "name": "Kloofendal 48d Partly Cloudy",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/kloofendal-48d-partly-cloudy-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/kloofendal-48d-partly-cloudy_1k.zip","filename":"kloofendal-48d-partly-cloudy_1k.zip","bytes":1384509},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/kloofendal-48d-partly-cloudy_2k.zip","filename":"kloofendal-48d-partly-cloudy_2k.zip","bytes":5395058}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K, unclipped HDRI capturing a high-contrast midday sky with sun, scattered cumulus clouds and warm directional light over grassy, rocky hills.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.32 MB · 2K ZIP · 5.15 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/kloofendal_48d_partly_cloudy",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sky",
    "clouds",
    "hills",
    "midday",
    "outdoor",
    "sun",
    "grass",
    "rock",
    "view"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-satara-night",
  "name": "Satara Night",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/satara-night-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/satara-night_1k.zip","filename":"satara-night_1k.zip","bytes":1665750},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/satara-night_2k.zip","filename":"satara-night_2k.zip","bytes":6704826}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: clear, starry night with the Milky Way and bright village lamps, high-contrast warm highlights and silhouetted trees and huts.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.59 MB · 2K ZIP · 6.39 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Greg Zaal · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/satara_night",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "night",
    "stars",
    "milky way",
    "village",
    "outdoor",
    "tree",
    "lamp",
    "galaxy",
    "hut"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-sunflowers",
  "name": "Sunflowers",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/sunflowers-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/sunflowers_1k.zip","filename":"sunflowers_1k.zip","bytes":1432270},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/sunflowers_2k.zip","filename":"sunflowers_2k.zip","bytes":5573221}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI: bright midday sun over a sunflower field and asphalt road, partly cloudy sky with crisp, high-contrast natural light and warm tones.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.37 MB · 2K ZIP · 5.32 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/sunflowers",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "sunflowers",
    "field",
    "summer",
    "midday",
    "outdoor",
    "sun",
    "road",
    "flower",
    "asphalt",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-empty-warehouse-01",
  "name": "Empty Warehouse 01",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/empty-warehouse-01-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/empty-warehouse-01_1k.zip","filename":"empty-warehouse-01_1k.zip","bytes":1459435},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/empty-warehouse-01_2k.zip","filename":"empty-warehouse-01_2k.zip","bytes":5661197}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 16K unclipped HDRI of an empty warehouse interior, cool fluorescent ceiling light with a warm side window glow, medium contrast and an industrial mood.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.39 MB · 2K ZIP · 5.40 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/empty_warehouse_01",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "warehouse",
    "industrial",
    "interior",
    "fluorescent",
    "window light",
    "derelict",
    "concrete",
    "backplates"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},
  {
  "id": "art-polyhaven-hdri-golden-gate-hills",
  "name": "Golden Gate Hills",
  "category": "Art",
  "type": "art",
  "price": "Free",
  "subcategories": [
    "HDR Images"
  ],
  "artViewerMode": "panorama",
  "image": "assets/art-library/golden-gate-hills-preview.webp",
  "hdrDownloads": [{"resolution":"1k","label":"1K HDR · ZIP","url":"assets/art-library/golden-gate-hills_1k.zip","filename":"golden-gate-hills_1k.zip","bytes":1361496},{"resolution":"2k","label":"2K HDR · ZIP","url":"assets/art-library/golden-gate-hills_2k.zip","filename":"golden-gate-hills_2k.zip","bytes":5361341}],
  "panoramaWidth": 1024,
  "panoramaHeight": 512,
  "description": "Free 20K unclipped HDRI. Bright, high-contrast midday sun with a crisp sun‑star and scattered cumulus clouds; warm, directional light over green hilltops, rocky grassland and distant mountains.",
  "format": "WebP 360° preview · original Radiance HDR in 1K / 2K ZIP",
  "fileSize": "1K ZIP · 1.30 MB · 2K ZIP · 5.11 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [],
  "license": "CC0 1.0 Universal — Public Domain · Poly Haven",
  "creatorName": "Dimitrios Savva · Photography; Jarod Guest · Processing · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/golden_gate_hills",
  "tags": [
    "hdr",
    "hdri",
    "environment",
    "panorama",
    "hills",
    "grassland",
    "mountains",
    "midday",
    "partly cloudy",
    "sun",
    "grass",
    "hilltop",
    "mountain",
    "view",
    "rock"
  ],
  "featured": true,
  "date": "2026-12-13",
  "downloads": []
},

  {
    "id": "kinemiq-free-humanoid-animation-pack",
    "name": "KinemIQ — 35 Humanoid Game Animations",
    "category": "Animation",
    "type": "animation",
    "price": "Free",
    "image": "assets/animations/kinemiq-animation-cover.svg",
    "subcategories": [
      "3D Character Animations",
      "Humanoid",
      "Locomotion",
      "Combat",
      "Actions & Emotes"
    ],
    "shortDescription": "35 humanoid game animations · 66-bone rig · 30 fps · FBX + GLB · CC0 1.0.",
    "description": "A real downloadable set of 35 humanoid game animations prepared by KinemIQ from Quaternius' Universal Animation Library. The pack includes idle, walk, run, sprint, crouch, jumps (take-off, airborne and landing), roll, punches, hit reactions, death, get-up, sit-down / stand-up, dance, climb, pick-up, and sword slash / idle / block moves. All clips share one 66-bone humanoid skeleton and are exported at 30 fps, with a mannequin character included. The animations are supplied under CC0 1.0 (public domain), so they may be used in commercial games without a required credit. Credit to KinemIQ and Quaternius is appreciated.",
    "previewImages": [
      "https://kinemiq.app/wp-content/themes/kinemiq/assets/app-timeline.webp?v=1792189566"
    ],
    "animationPreviewLabels": [
      "GENEART COVER ART · ILLUSTRATIVE",
      "KINEMIQ STUDIO · OFFICIAL SCREENSHOT"
    ],
    "previewNote": "The first image is original GeneArt promotional artwork, not a frame extracted from the pack. The second is an official KinemIQ Studio screenshot showing a humanoid character and animation timeline. The online studio contains a larger 460-clip library with mixed CC0 and CC BY licences; only the 35 clips in these downloadable ZIPs are CC0. This page uses static images only and does not autoplay animation.",
    "previewUrl": "https://kinemiq.app/free-game-animations/",
    "officialReleaseUrl": "https://github.com/Kinemiq/free-game-animations/releases/tag/v1.0",
    "sourceUrl": "https://github.com/Kinemiq/free-game-animations",
    "licenseUrl": "https://github.com/Kinemiq/free-game-animations/blob/main/LICENSE",
    "creatorUrl": "https://kinemiq.app/free-game-animations/",
    "creatorName": "KinemIQ (retargeting and packaging) · Quaternius (original animation source)",
    "developer": "KinemIQ · Quaternius Universal Animation Library",
    "license": "CC0 1.0 Universal · Public Domain",
    "appVersion": "1.0",
    "version": "1.0",
    "updatedDate": "November 7, 2026 · Official v1.0 release",
    "format": "FBX and GLB / glTF ZIP packages",
    "fileSize": "FBX ZIP · 2.59 MB  |  GLB ZIP · 2.22 MB",
    "compatibility": "Unity (Humanoid) · Unreal Engine · Blender · Godot",
    "platforms": [
      {
        "name": "Unity · Humanoid",
        "icon": "unity"
      },
      {
        "name": "Unreal Engine",
        "icon": "unreal"
      },
      {
        "name": "Blender",
        "icon": "blender"
      },
      {
        "name": "Godot",
        "icon": "godot"
      }
    ],
    "animationCount": 35,
    "clipCount": 35,
    "animationFps": 30,
    "animationSkeletonBones": 66,
    "animationSkeleton": "One shared humanoid skeleton · 66 bones",
    "animationSourceType": "3D humanoid character animation · FBX + GLB",
    "animationClipGroups": [
      "Locomotion: idle, walk, run, sprint and crouch.",
      "Jumping and traversal: take-off, airborne, landing, roll and climb.",
      "Combat: punches, hit reactions and sword slash / idle / block.",
      "Character actions: death, get-up, sit-down / stand-up, dance and pick-up."
    ],
    "systemRequirements": [
      "35 animation clips and a mannequin character are included in the downloadable pack.",
      "All clips share one 66-bone humanoid skeleton and run at 30 fps.",
      "Unity: import KinemIQ_Mannequin.fbx, set the rig to Humanoid, then set each animation clip to Copy From Other Avatar.",
      "Unreal Engine, Blender and Godot: import the supplied FBX or GLB / glTF files and retarget to your character where needed."
    ],
    "features": [
      "35 humanoid game animation clips in one shared skeleton.",
      "66-bone rig at 30 frames per second.",
      "Idle, walk, run, sprint and crouch movement.",
      "Jump take-off, airborne, landing and roll actions.",
      "Punches, hit reactions, death and get-up animations.",
      "Dance, climb, pick-up and sword moves.",
      "Includes a mannequin character for testing and retargeting.",
      "CC0 1.0 public-domain licence for personal and commercial use."
    ],
    "installationSteps": [
      "Download the FBX ZIP for Unity, Unreal Engine or Blender, or the GLB ZIP for Godot, Blender and other glTF-compatible tools.",
      "Extract the downloaded ZIP into a project folder.",
      "Unity: import KinemIQ_Mannequin.fbx and set its rig to Humanoid. For each clip, choose Copy From Other Avatar.",
      "Unreal Engine: import the FBX files and retarget the shared humanoid skeleton to your project's character skeleton.",
      "Blender: use File → Import → FBX or glTF 2.0, then inspect the imported actions in the Action Editor.",
      "Godot: import the GLB / glTF pack and use the included humanoid mannequin and animation clips."
    ],
    "tags": [
      "3D Animation",
      "Game Ready",
      "Humanoid",
      "FBX",
      "GLB",
      "Unity",
      "Unreal Engine",
      "Blender",
      "Godot",
      "CC0 1.0",
      "Commercial Use"
    ],
    "featured": true,
    "date": "2026-12-14",
    "downloads": [
      {
        "label": "Download FBX Animation Pack · ZIP",
        "platform": "2.59 MB · Unity Humanoid · Unreal Engine · Blender",
        "url": "https://github.com/Kinemiq/free-game-animations/releases/download/v1.0/KinemIQ_Free_Animations_CC0_FBX.zip"
      },
      {
        "label": "Download GLB / glTF Animation Pack · ZIP",
        "platform": "2.22 MB · Godot · Blender · glTF compatible tools",
        "url": "https://github.com/Kinemiq/free-game-animations/releases/download/v1.0/KinemIQ_Free_Animations_CC0_GLB.zip"
      }
    ]
  },
  {
    id: 'vfx-kenney-particle-pack',
    name: 'Kenney Particle Pack — 80 VFX Textures',
    category: 'VFX',
    type: 'vfx',
    price: 'Free',
    image: 'assets/vfx/kenney-particle-pack/preview.png',
    vfxAssetPack: true,
    downloadUrl: 'assets/vfx/kenney-particle-pack/kenney_particle-pack.zip',
    downloadFilename: 'kenney-particle-pack-cc0.zip',
    subcategories: ['Particles', 'Textures', 'Shader Masks'],
    vfxType: '2D Particle Sprite & Texture Atlas',
    vfxPipeline: '80 transparent 512 × 512 PNG images · alpha overlays · suitable for additive or alpha-blended particle materials',
    vfxQuality: 'Original Kenney source pack · 80 PNG textures · official preview atlas',
    vfxPreviewCaption: 'OFFICIAL KENNEY PREVIEW · 80 TRANSPARENT 512 × 512 PNG TEXTURES · CC0 1.0',
    vfxPackDetails: [
      { label: 'Included files', value: '80 original transparent PNG particle textures' },
      { label: 'Texture dimensions', value: '512 × 512 pixels per source texture' },
      { label: 'Effect families', value: 'Smoke, puffs, sparks, lightning, stars, flares, rings, glows, magic and shader masks' },
      { label: 'Archive', value: 'Original ZIP · 4.71 MB (4.50 MiB) · CC0 licence included' }
    ],
    vfxWorkflowGuidance: [
      { label: 'Unity', value: 'Import the PNG files as sprites or textures. Use them in the Particle System, sprite renderers or materials.' },
      { label: 'Unreal Engine', value: 'Use the PNG textures in sprite materials and Niagara sprite renderers. No prebuilt Niagara system is included.' },
      { label: 'Godot', value: 'Use the transparent PNGs in GPUParticles2D, Sprite2D or CanvasItem materials. Select alpha or additive blending as needed.' },
      { label: 'Blender', value: 'Use the PNGs as image textures on planes, cards or particle instances. No Blender project file is included.' }
    ],
    description: 'Kenney’s original Particle Pack contains 80 transparent 512 × 512 PNG textures for game visual effects. The atlas includes smoke puffs, soft glows, sparks, lightning streaks, stars, lens flares, rings, magic shapes and shader-mask textures. Use the individual images as sprite textures, particle materials, overlays or light-mask inputs in your own projects. The original ZIP archive and its CC0 licence text are included in GeneArt.',
    shortDescription: '80 transparent 512 × 512 particle PNGs · original ZIP included · CC0 1.0 · free for commercial use.',
    format: 'ZIP · 80 original transparent PNG textures + CC0 licence text',
    fileSize: 'Original ZIP · 4.71 MB (4.50 MiB)',
    compatibility: 'PNG texture pack for Unity, Unreal Engine, Godot, Blender and other tools that support transparent PNGs. These are source textures only; no native Niagara systems, Unity VFX Graph projects, Godot scenes or Blender files are included.',
    platforms: [
      { name: 'Unity', icon: 'unity' },
      { name: 'Unreal Engine', icon: 'U' },
      { name: 'Godot', icon: 'G' },
      { name: 'Blender', icon: 'B' },
      { name: 'Transparent PNG', icon: 'PNG' }
    ],
    license: 'CC0 1.0 Universal — public domain; attribution is not required.',
    licenseNote: 'The official Kenney Particle Pack page identifies these assets as Creative Commons CC0. You may use, modify and redistribute the textures, including in commercial projects. Attribution is not required; credit to Kenney is appreciated. The original ZIP includes the licence text.',
    sourceUrl: 'https://kenney.nl/assets/particle-pack',
    creatorName: 'Kenney Vleugels (Kenney.nl)',
    attributionText: 'Asset: Kenney Particle Pack | Creator: Kenney Vleugels (Kenney.nl) | License: CC0 1.0 Universal (attribution not required; credit appreciated) | Source: https://kenney.nl/assets/particle-pack',
    tags: ['VFX', 'Particles', '80 PNG Textures', '512x512', 'Smoke', 'Sparks', 'Lightning', 'Magic', 'Shader Masks', 'CC0', 'Commercial Use'],
    featured: true,
    date: '2026-12-15',
    downloads: []
  },
  {
    id: 'vfx-kenney-smoke-particles', name: 'Kenney Smoke Particles', category: 'VFX', type: 'vfx', price: 'Free',
    image: 'assets/vfx/kenney-smoke-particles/preview.png', vfxAssetPack: true,
    downloadUrl: 'assets/vfx/kenney-smoke-particles/kenney_smoke-particles.zip',
    downloadFilename: 'kenney-smoke-particles-cc0.zip',
    subcategories: ['Smoke', 'Explosions', 'Particles'],
    vfxType: 'Smoke & Explosion Particle Textures', vfxPipeline: 'Transparent PNG smoke · puffs · flash and explosion frames',
    vfxQuality: 'Original source pack · static texture preview',
    description: 'Kenney’s Smoke Particles pack contains original PNG effects for black smoke, explosions, flashes and soft white puffs. The original source archive is included for direct download.',
    format: 'ZIP · original PNG particle files + license',
    fileSize: 'Original ZIP · checked against 25 MB upload limit',
    compatibility: 'PNG texture assets only. They can be imported into engines and tools that support PNG textures; this download does not include native Unreal Niagara systems, Unity VFX Graph assets, Godot scenes or Blender project files.',
    platforms: [{ name: 'PNG Texture Workflow', icon: 'PNG' }],
    license: 'CC0 1.0 — no attribution required; credit to Kenney is appreciated.',
    licenseNote: 'Original smoke and explosion particle textures by Kenney Vleugels. The official pack page identifies the assets as Creative Commons CC0. The original ZIP is preserved; no native engine project is included.',
    sourceUrl: 'https://kenney.nl/assets/smoke-particles',
    creatorName: 'Kenney Vleugels (Kenney.nl)',
    attributionText: 'Asset: Kenney Smoke Particles | Creator: Kenney Vleugels (Kenney.nl) | License: CC0 1.0 (attribution not required; credit appreciated) | Source: https://kenney.nl/assets/smoke-particles',
    tags: ['VFX', 'CC0', 'smoke', 'explosions', 'particles', 'puffs', 'PNG'],
    featured: false, date: '2026-12-14', downloads: []
  },
  {
    id: 'vfx-kenney-light-masks', name: 'Kenney Light Masks', category: 'VFX', type: 'vfx', price: 'Free',
    image: 'assets/vfx/kenney-light-masks/preview.png', vfxAssetPack: true,
    downloadUrl: 'assets/vfx/kenney-light-masks/kenney_light-masks.zip', downloadFilename: 'kenney-light-masks-cc0.zip',
    subcategories: ['Light Masks', 'Shader Masks', 'Lighting'],
    vfxType: 'Light Cookie & Shader Mask Texture Library', vfxPipeline: 'PNG light cookies · streak, ring, cone, blur and noise variants',
    vfxQuality: 'Original source pack · static texture preview',
    description: 'A Kenney light-mask library for stylized spotlight cookies, 2D lighting overlays and shader-driven effects. Includes Default, Inverted and Transparent PNG variants.',
    format: 'ZIP · 456 original PNG light-mask variants + license', fileSize: 'Original source textures · under 25 MB upload limit',
    compatibility: 'PNG texture masks only. Import them into any engine or DCC tool that supports PNG textures. No native Unreal material/Niagara projects, Unity VFX Graph assets, Godot scenes or Blender projects are included.',
    platforms: [{ name: 'PNG Texture Workflow', icon: 'PNG' }],
    license: 'CC0 1.0 — attribution is not required; credit to Kenney is appreciated.',
    licenseNote: 'Original Kenney Light Masks package. The included License.txt states Creative Commons Zero (CC0), allowing personal, educational and commercial use. Credit is appreciated but not required.',
    sourceUrl: 'https://kenney.nl/assets/light-masks', creatorName: 'Kenney (Kenney.nl)',
    attributionText: 'Asset: Kenney Light Masks | Creator: Kenney (Kenney.nl) | License: CC0 1.0 (attribution not required; credit appreciated) | Source: https://kenney.nl/assets/light-masks',
    tags: ['VFX', 'CC0', 'light masks', 'cookies', 'shader', 'lighting', 'PNG'],
    featured: false, date: '2026-12-14', downloads: []
  },
  {
    id: 'vfx-kenney-splat-pack', name: 'Kenney Splat Pack', category: 'VFX', type: 'vfx', price: 'Free',
    image: 'assets/vfx/kenney-splat-pack/preview.png', vfxAssetPack: true,
    downloadUrl: 'assets/vfx/kenney-splat-pack/kenney_splat-pack.zip', downloadFilename: 'kenney-splat-pack-cc0.zip',
    subcategories: ['Splats', 'Impacts', 'Textures'],
    vfxType: 'Impact & Splat Texture Library', vfxPipeline: 'PNG splat sprites · 256 px and 512 px variants',
    vfxQuality: 'Original source pack · static texture preview',
    description: 'Kenney’s Splat Pack contains splat, slime, mud and impact textures for game effects, decals and UI feedback. Includes the original PNG variants and license.',
    format: 'ZIP · 72 original PNG textures + license', fileSize: 'Original source textures · under 25 MB upload limit',
    compatibility: 'PNG texture assets only. Import them into engines and tools that support PNG textures. No native engine project or effect simulation is included.',
    platforms: [{ name: 'PNG Texture Workflow', icon: 'PNG' }],
    license: 'CC0 1.0 — attribution is not required; credit to Kenney is appreciated.',
    licenseNote: 'Original Kenney Splat Pack. The included License.txt states Creative Commons Zero (CC0), allowing personal, educational and commercial use. Credit is appreciated but not required.',
    sourceUrl: 'https://kenney.nl/assets/splat-pack', creatorName: 'Kenney (Kenney.nl)',
    attributionText: 'Asset: Kenney Splat Pack | Creator: Kenney (Kenney.nl) | License: CC0 1.0 (attribution not required; credit appreciated) | Source: https://kenney.nl/assets/splat-pack',
    tags: ['VFX', 'CC0', 'splats', 'impacts', 'slime', 'mud', 'PNG'],
    featured: false, date: '2026-12-14', downloads: []
  },
  {
    id: 'cad-sketcher-blender',
    name: 'CAD Sketcher',
    category: 'Tools',
    type: 'tool',
    toolType: 'Blender Extension',
    price: 'Free',
    image: 'assets/tools/cad-sketcher/core-dark.svg',
    subcategories: ['Blender Add-ons', 'CAD & Modeling', 'Parametric Modeling'],
    shortDescription: 'Free, open-source parametric CAD-style sketching and precision modelling tools for Blender.',
    description: 'CAD Sketcher is a constraint-based, parametric 2D sketching extension for Blender. Draw points, lines, arcs and circles, then add geometric and dimensional constraints such as coincident, horizontal, vertical, parallel, perpendicular, equal, tangent, midpoint, distance, angle and diameter. It uses native Blender Curves for sketch geometry and supports workplanes attached to empties or mesh faces, projection of external geometry, snapping, parametric Extrude and Revolve, linear arrays and Boolean operations.\n\nImportant stability note: the upstream developer describes this extension as experimental and still in active development, and advises users not to use it on production files without a backup. Test it on copies of your projects before relying on it for important work.\n\nDeveloper: hlorus and contributors. GeneArt links to the unmodified official release packages hosted by the original project. License: GNU GPL v3.0 or later.',
    toolPreviewImages: [
      'assets/tools/cad-sketcher/workspace-tools.png',
      'assets/tools/cad-sketcher/dimensioned-rectangle.png',
      'assets/tools/cad-sketcher/sidebar.png'
    ],
    previewNote: 'Official screenshots from the CAD Sketcher documentation, showing the Blender sketching workspace, dimensional constraints and tool panel.',
    previewVideoUrl: '',
    appVersion: '0.32.1',
    version: '0.32.1',
    updatedDate: 'September 28, 2026 · Official upstream release',
    format: 'Platform-specific Blender Extension ZIP',
    fileSize: 'Windows 1.22 MiB · macOS Intel 1.21 MiB · macOS Apple Silicon 1.15 MiB · Linux 13.32 MiB',
    compatibility: 'Blender 5.0 or newer · Windows x64 · macOS Intel / Apple Silicon · Linux x64',
    platforms: [
      { name: 'Blender 5.0+', icon: 'B' },
      { name: 'Windows x64', icon: '⊞' },
      { name: 'macOS Intel / Apple Silicon', icon: '⌘' },
      { name: 'Linux x64', icon: 'L' }
    ],
    license: 'GNU General Public License v3.0 or later (GPL-3.0-or-later)',
    licenseUrl: 'https://github.com/hlorus/CAD_Sketcher/blob/v0.32.1/LICENSE',
    creatorName: 'hlorus',
    developer: 'hlorus',
    creatorUrl: 'https://github.com/hlorus',
    sourceUrl: 'https://github.com/hlorus/CAD_Sketcher/tree/v0.32.1',
    documentationUrl: 'https://hlorus.github.io/CAD_Sketcher/',
    officialExtensionUrl: 'https://extensions.blender.org/add-ons/cad-sketcher/',
    systemRequirements: [
      'Blender 5.0 or newer; Blender 4.x is not supported by this release.',
      'Windows x64, macOS Intel, macOS Apple Silicon or Linux x64.',
      'The official extension packages bundle the SolveSpace solver wheels; a separate solver installation is normally not required.',
      'Use an official Blender build with a supported bundled Python version. The upstream documentation notes that Python 3.14 is not supported by the bundled solver wheels.'
    ],
    features: [
      'Constraint-based sketching with live geometric and dimensional constraints.',
      'Draw points, lines, arcs and circles with snapping and automatic constraints.',
      'Coincident, horizontal, vertical, parallel, perpendicular, equal, tangent, midpoint, ratio, distance, angle and diameter constraints.',
      'Native Blender Curves as editable sketch geometry.',
      'Workplanes attached to empties or mesh faces.',
      'Parametric Extrude and Revolve operations.',
      'Project external geometry into sketches and keep references linked to their source.',
      'Linear Array and Boolean modelling tools.'
    ],
    installationSteps: [
      'Choose the ZIP that matches your operating system from the download links. Keep the ZIP compressed; do not extract it.',
      'Open Blender 5.0 or newer and go to Edit → Preferences → Get Extensions.',
      'Open the Extensions settings menu in the top-right corner and choose Install from Disk.',
      'Select the downloaded CAD_Sketcher ZIP package and confirm Install from Disk.',
      'For the in-app alternative, search for CAD Sketcher under Get Extensions and press Install.'
    ],
    tags: ['Blender', 'Blender Extension', 'Blender Add-on', 'CAD', 'Parametric Modeling', 'Constraints', '3D Modeling', 'Open Source', 'GPL-3.0-or-later'],
    featured: true,
    date: '2026-12-14',
    downloads: [
      { label: 'Windows x64 · ZIP', platform: '1.22 MiB · Blender 5.0+', url: 'https://github.com/hlorus/CAD_Sketcher/releases/download/v0.32.1/CAD_Sketcher-0.32.1-windows_x64.zip' },
      { label: 'macOS Intel · ZIP', platform: '1.21 MiB · Blender 5.0+', url: 'https://github.com/hlorus/CAD_Sketcher/releases/download/v0.32.1/CAD_Sketcher-0.32.1-macos_x64.zip' },
      { label: 'macOS Apple Silicon · ZIP', platform: '1.15 MiB · Blender 5.0+', url: 'https://github.com/hlorus/CAD_Sketcher/releases/download/v0.32.1/CAD_Sketcher-0.32.1-macos_arm64.zip' },
      { label: 'Linux x64 · ZIP', platform: '13.32 MiB · Blender 5.0+', url: 'https://github.com/hlorus/CAD_Sketcher/releases/download/v0.32.1/CAD_Sketcher-0.32.1-linux_x64.zip' }
    ]
  },
  {
    "id": "bool-tool-blender",
    "name": "Bool Tool",
    "category": "Tools",
    "type": "tool",
    "toolType": "Blender Extension · Hard-surface Modeling",
    "price": "Free",
    "image": "assets/tools/bool-tool/cover.svg",
    "subcategories": [
      "Blender Add-ons",
      "Hard Surface Modeling",
      "Boolean Modeling"
    ],
    "shortDescription": "Free open-source Boolean and cutter-management toolkit for Blender hard-surface modeling.",
    "description": "Bool Tool adds a practical set of Boolean workflows to Blender. It includes quick Boolean operators, utilities for managing cutters and canvases, and Carver tools for drawing cutters interactively. The current 2.1.0 release includes updated workflows for Blender 5.2, including improved cutter management and safeguards for objects with shape keys. The Blender Extensions listing marks it free, GPL-3.0-or-later, and requiring no special permissions. GeneArt links to the official Blender Extensions listing; the package is downloaded from the original platform, not re-hosted by GeneArt.",
    "previewNote": "GeneArt-created cover artwork for identification only; this is not an official screenshot or a modified copy of Bool Tool. Open the official Blender Extensions page for project information and the current package.",
    "previewHeading": "GENEART COVER ART",
    "previewModeLabel": "PRODUCT IDENTIFIER · NOT A UI SCREENSHOT",
    "previewVideoUrl": "",
    "appVersion": "2.1.0",
    "version": "2.1.0",
    "updatedDate": "July 14, 2026 · Official 2.1.0 release",
    "format": "Official Blender Extension ZIP",
    "fileSize": "169.0 KB",
    "compatibility": "Blender 4.5 LTS and newer · release adapted to Blender 5.2",
    "platforms": [
      {
        "name": "Blender 4.5 LTS+",
        "icon": "B"
      }
    ],
    "license": "GNU General Public License v3.0 or later (GPL-3.0-or-later)",
    "licenseUrl": "https://extensions.blender.org/add-ons/bool-tool/",
    "creatorName": "nickberckley",
    "developer": "nickberckley",
    "creatorUrl": "https://github.com/nickberckley",
    "sourceUrl": "https://github.com/nickberckley/bool_tool",
    "documentationUrl": "https://nickberckley.github.io/bool_tool/",
    "officialExtensionUrl": "https://extensions.blender.org/add-ons/bool-tool/",
    "systemRequirements": [
      "Blender 4.5 LTS or newer.",
      "Internet access to install through Blender's official Extensions repository, or open the official listing to download the package.",
      "The official listing declares no special permissions."
    ],
    "features": [
      "Quick Boolean operations for hard-surface modeling.",
      "Cutter and canvas management utilities.",
      "Interactive Carver tools for drawing cutters.",
      "Cut, Slice, Make, Join and Intersect workflows.",
      "Improved cutter selection and modifier management."
    ],
    "installationSteps": [
      "Open Blender 4.5 LTS or newer.",
      "Go to Edit → Preferences → Get Extensions and allow online access if Blender asks.",
      "Search for Bool Tool and choose Install; or open the official listing and select Get Add-on.",
      "Enable the extension, then use its Boolean tools in the 3D Viewport."
    ],
    "tags": [
      "Blender",
      "Boolean",
      "Hard Surface",
      "Modeling",
      "Open Source",
      "GPL-3.0-or-later"
    ],
    "featured": true,
    "date": "2026-12-14",
    "downloadButtonLabel": "OPEN OFFICIAL DOWNLOAD PAGE",
    "downloads": [
      {
        "label": "Official Blender Extensions page · Get Add-on",
        "platform": "Blender 4.5+ · 169.0 KB · click Get Add-on to download",
        "url": "https://extensions.blender.org/add-ons/bool-tool/"
      }
    ]
  },
  {
  "id": "looptools-blender",
  "name": "LoopTools",
  "category": "Tools",
  "type": "tool",
  "toolType": "Blender Extension · Mesh Modeling",
  "price": "Free",
  "image": "https://blenderartists.org/uploads/default/original/4X/e/6/d/e6dca59e8fb280f474130c12d9d35ea8387fc9cd.jpeg",
  "subcategories": [
    "Blender Add-ons",
    "Mesh Modeling",
    "Edit Mode"
  ],
  "shortDescription": "A free mesh-modeling toolkit for bridging, relaxing, flattening and spacing selected loops.",
  "description": "LoopTools adds a collection of mesh-editing utilities to Blender's Edit Mode. Its familiar tools include Bridge, Circle, Curve, Flatten, Loft, Relax and Space, helping artists refine edge loops and selected mesh regions. The official listing states Blender 4.2 LTS and newer, a GPL-2.0-or-later license, and no special permissions. The Blender Extensions page notes that this was previously bundled with Blender 4.1 and is now provided as-is with limited support. GeneArt links to the official package listing rather than repackaging the extension.",
  "previewNote": "Authentic Blender Edit Mode screenshot showing the LoopTools context menu and Circle, Curve, Loft, Relax and Space operators. Screenshot source: Blender Artists community discussion.",
  "previewHeading": "REAL BLENDER WORKFLOW SCREENSHOT",
  "previewModeLabel": "LOOPTOOLS · EDIT MODE",
  "previewVideoUrl": "",
  "appVersion": "4.7.7",
  "version": "4.7.7",
  "updatedDate": "May 14, 2024 · Official 4.7.7 release",
  "format": "Official Blender Extension ZIP",
  "fileSize": "29.8 KB",
  "compatibility": "Blender 4.2 LTS and newer",
  "platforms": [
    {
      "name": "Blender 4.2 LTS+",
      "icon": "B"
    }
  ],
  "license": "GNU General Public License v2.0 or later (GPL-2.0-or-later)",
  "licenseUrl": "https://extensions.blender.org/add-ons/looptools/",
  "creatorName": "Blender Extensions Community",
  "developer": "Blender Extensions Community · original authors Bart Crouch and Vladimir Spivak",
  "creatorUrl": "https://extensions.blender.org/team/community/",
  "sourceUrl": "https://projects.blender.org/extensions/mesh_looptools",
  "documentationUrl": "https://docs.blender.org/manual/en/4.1/addons/mesh/looptools.html",
  "officialExtensionUrl": "https://extensions.blender.org/add-ons/looptools/",
  "systemRequirements": [
    "Blender 4.2 LTS or newer.",
    "A mesh object selected in the 3D Viewport; tools are used in Edit Mode.",
    "The official listing declares no special permissions.",
    "Support note: the official listing describes the extension as provided as-is with limited support."
  ],
  "features": [
    "Bridge selected edge loops or face regions.",
    "Create circular and curved loop arrangements.",
    "Flatten selected vertices or edge loops.",
    "Loft between multiple selected loops.",
    "Relax and space vertices along selected loops."
  ],
  "installationSteps": [
    "Open Blender 4.2 LTS or newer.",
    "Go to Edit → Preferences → Get Extensions and allow online access if requested.",
    "Search for LoopTools and choose Install; or open the official listing and select Get Add-on.",
    "Select a mesh, enter Edit Mode, then find LoopTools in the 3D Viewport Sidebar Edit tab or the Edit Mode context menu."
  ],
  "tags": [
    "Blender",
    "Mesh Modeling",
    "Edit Mode",
    "Loops",
    "Open Source",
    "GPL-2.0-or-later"
  ],
  "featured": true,
  "date": "2026-12-14",
  "downloadButtonLabel": "OPEN OFFICIAL DOWNLOAD PAGE",
  "downloads": [
    {
      "label": "Official Blender Extensions page · Get Add-on",
      "platform": "Blender 4.2+ · 29.8 KB · click Get Add-on to download",
      "url": "https://extensions.blender.org/add-ons/looptools/"
    }
  ],
  "previewSourceUrl": "https://blenderartists.org/t/how-do-i-improve-my-topology-and-techniques/1476535"
},
  {
    "id": "f2-blender",
    "name": "F2",
    "category": "Tools",
    "type": "tool",
    "toolType": "Blender Extension · Mesh Modeling",
    "price": "Free",
    "image": "assets/tools/f2/cover.svg",
    "subcategories": [
      "Blender Add-ons",
      "Mesh Modeling",
      "Retopology"
    ],
    "shortDescription": "Speed up Edit Mode face creation with an extended Make Edge/Face workflow.",
    "description": "F2 extends Blender's Make Edge/Face functionality to make creating faces from selected vertices and edges more efficient. It is useful for polygon modeling and retopology workflows where artists build faces progressively from mesh selections. The official Blender Extensions listing shows version 1.8.5, Blender 4.2 LTS and newer, and a GPL-3.0-or-later license. The listing also notes that the extension was part of Blender 4.1's bundled add-ons and is now offered with limited support. GeneArt links to the official extension source and download page.",
    "previewNote": "GeneArt-created cover artwork for identification only; this is not an official screenshot or a modified copy of F2. Open the official Blender Extensions page for product details and installation.",
    "previewHeading": "GENEART COVER ART",
    "previewModeLabel": "PRODUCT IDENTIFIER · NOT A UI SCREENSHOT",
    "previewVideoUrl": "",
    "appVersion": "1.8.5",
    "version": "1.8.5",
    "updatedDate": "May 14, 2024 · Official 1.8.5 release",
    "format": "Official Blender Extension ZIP",
    "fileSize": "5.4 KB",
    "compatibility": "Blender 4.2 LTS and newer",
    "platforms": [
      {
        "name": "Blender 4.2 LTS+",
        "icon": "B"
      }
    ],
    "license": "GNU General Public License v3.0 or later (GPL-3.0-or-later)",
    "licenseUrl": "https://extensions.blender.org/add-ons/f2/",
    "creatorName": "Blender Extensions Community",
    "developer": "Blender Extensions Community · original authors Bart Crouch, Alexander Nedovizin and Adrian Rutkowski",
    "creatorUrl": "https://extensions.blender.org/team/community/",
    "sourceUrl": "https://projects.blender.org/extensions/mesh_f2",
    "officialExtensionUrl": "https://extensions.blender.org/add-ons/f2/",
    "systemRequirements": [
      "Blender 4.2 LTS or newer.",
      "A mesh object in Edit Mode.",
      "The official listing declares no special permissions."
    ],
    "features": [
      "Extends the Make Edge/Face workflow.",
      "Create faces more quickly from vertex and edge selections.",
      "Useful for polygon modeling and retopology.",
      "Available from Edit Mode using the F shortcut."
    ],
    "installationSteps": [
      "Open Blender 4.2 LTS or newer.",
      "Go to Edit → Preferences → Get Extensions and allow online access if requested.",
      "Search for F2 and choose Install; or open the official listing and select Get Add-on.",
      "Select a mesh, enter Edit Mode, and use the F face-creation workflow."
    ],
    "tags": [
      "Blender",
      "F2",
      "Mesh Modeling",
      "Edit Mode",
      "Retopology",
      "Open Source",
      "GPL-3.0-or-later"
    ],
    "featured": false,
    "date": "2026-12-14",
    "downloadButtonLabel": "OPEN OFFICIAL DOWNLOAD PAGE",
    "downloads": [
      {
        "label": "Official Blender Extensions page · Get Add-on",
        "platform": "Blender 4.2+ · 5.4 KB · click Get Add-on to download",
        "url": "https://extensions.blender.org/add-ons/f2/"
      }
    ]
  },
  {
  "id": "texel-density-checker-blender",
  "name": "Texel Density Checker",
  "category": "Tools",
  "type": "tool",
  "toolType": "Blender Extension · UV & Texture Workflow",
  "price": "Free",
  "image": "https://assets-global.website-files.com/5e9033e54576bc13f0b47167/641b7da79965f4aa5288b78e_image18-min.jpg",
  "subcategories": [
    "Blender Add-ons",
    "UV Tools",
    "Texture Workflow"
  ],
  "shortDescription": "Measure, match and visualize texel density across Blender meshes and UV layouts.",
  "description": "Texel Density Checker helps artists keep texture resolution consistent across a 3D asset. It can calculate texel density for square and non-square texture sizes, rescale UVs to a target density, copy density from one object to another, select faces by matching density or UV-space size, and visualize density with checker materials and vertex colors. The official Blender Extensions package is version 2026.1.1, supports Blender 4.2 LTS and newer, and is licensed GPL-3.0-or-later. Important package note: the official Extensions build does not include the project's optional C++ backend. GeneArt links to the official package page.",
  "previewNote": "Real Blender screenshot showing the Texel Density Checker panel beside a checker-textured UV layout. Screenshot source: GarageFarm tutorial; the official Extensions build does not include the optional C++ backend.",
  "previewHeading": "REAL BLENDER WORKFLOW SCREENSHOT",
  "previewModeLabel": "TEXEL DENSITY · UV WORKFLOW",
  "previewVideoUrl": "",
  "appVersion": "2026.1.1",
  "version": "2026.1.1",
  "updatedDate": "July 6, 2026 · Official 2026.1.1 release",
  "format": "Official Blender Extension ZIP",
  "fileSize": "25.6 KB",
  "compatibility": "Blender 4.2 LTS and newer",
  "platforms": [
    {
      "name": "Blender 4.2 LTS+",
      "icon": "B"
    }
  ],
  "license": "GNU General Public License v3.0 or later (GPL-3.0-or-later)",
  "licenseUrl": "https://github.com/mrven/Blender-Texel-Density-Checker/blob/master/LICENSE",
  "creatorName": "Ivan Vostrikov",
  "developer": "Ivan Vostrikov",
  "creatorUrl": "https://github.com/mrven",
  "sourceUrl": "https://github.com/mrven/Blender-Texel-Density-Checker",
  "documentationUrl": "https://github.com/mrven/Blender-Texel-Density-Checker#readme",
  "officialExtensionUrl": "https://extensions.blender.org/add-ons/texel-density-checker/",
  "systemRequirements": [
    "Blender 4.2 LTS or newer.",
    "A mesh with UV coordinates to inspect or adjust.",
    "The Blender Extensions edition does not include the optional C++ backend.",
    "The official listing declares no special permissions."
  ],
  "features": [
    "Calculate texel density for square, non-square and custom texture sizes.",
    "Rescale UVs to a target texel density.",
    "Copy texel density between objects.",
    "Select faces with matching density or UV-space usage.",
    "Visualize density, UVs and islands using checker materials and vertex colors."
  ],
  "installationSteps": [
    "Open Blender 4.2 LTS or newer.",
    "Go to Edit → Preferences → Get Extensions and allow online access if requested.",
    "Search for Texel Density Checker and choose Install; or open the official listing and select Get Add-on.",
    "Select a mesh or mesh faces, set the target texture dimensions and run the required density operation."
  ],
  "tags": [
    "Blender",
    "Texel Density",
    "UV",
    "Game Art",
    "Texture Resolution",
    "Open Source",
    "GPL-3.0-or-later"
  ],
  "featured": true,
  "date": "2026-12-14",
  "downloadButtonLabel": "OPEN OFFICIAL DOWNLOAD PAGE",
  "downloads": [
    {
      "label": "Official Blender Extensions page · Get Add-on",
      "platform": "Blender 4.2+ · 25.6 KB · click Get Add-on to download",
      "url": "https://extensions.blender.org/add-ons/texel-density-checker/"
    }
  ],
  "previewSourceUrl": "https://garagefarm.net/blog/a-texel-density-walkthrough-for-blender-artists"
},
  {
  "id": "ucupaint-blender",
  "name": "Ucupaint",
  "category": "Tools",
  "type": "tool",
  "toolType": "Blender Extension · Layer-based Texture Painting",
  "price": "Free",
  "image": "https://extensions.blender.org/media/thumbnails/ab/abcf1cdb03867f3ca3eb80700b2855b3b315fce4df195457d75aef220880c2c9_1920x1080.webp",
  "subcategories": [
    "Blender Add-ons",
    "Materials & Texturing",
    "Texture Painting"
  ],
  "shortDescription": "Free layer-based painting and material workflow tools for Blender Eevee and Cycles.",
  "description": "Ucupaint is a layer-based painting extension for Blender materials in Eevee and Cycles. It lets artists build editable texture stacks with channels, layers, masks and baking tools, helping manage complex material painting workflows without flattening the source layer setup. The official Blender Extensions listing shows version 2.4.9, Blender 4.2 LTS and newer, and a GPL-3.0-or-later license. The current listing declares filesystem access for loading and saving images. GeneArt links to the original project's official extension page, documentation and source code; no modified package is distributed here.",
  "previewNote": "Authentic Ucupaint interface screenshot from the official Blender Extensions listing, showing material channels, layers and mask controls on a textured character.",
  "previewHeading": "OFFICIAL EXTENSION SCREENSHOT",
  "previewModeLabel": "UCUPAINT · LAYERED MATERIALS",
  "previewVideoUrl": "",
  "appVersion": "2.4.9",
  "version": "2.4.9",
  "updatedDate": "Version 2.4.9 · Official Blender Extensions release",
  "format": "Official Blender Extension ZIP",
  "fileSize": "1.9 MB",
  "compatibility": "Blender 4.2 LTS and newer",
  "platforms": [
    {
      "name": "Blender 4.2 LTS+",
      "icon": "B"
    }
  ],
  "license": "GNU General Public License v3.0 or later (GPL-3.0-or-later)",
  "licenseUrl": "https://github.com/ucupumar/ucupaint/blob/master/COPYING",
  "creatorName": "ucupumar",
  "developer": "ucupumar",
  "creatorUrl": "https://github.com/ucupumar",
  "sourceUrl": "https://github.com/ucupumar/ucupaint",
  "documentationUrl": "https://ucupumar.github.io/ucupaint-wiki/",
  "officialExtensionUrl": "https://extensions.blender.org/add-ons/ucupaint/",
  "systemRequirements": [
    "Blender 4.2 LTS or newer.",
    "Filesystem permission is used to load and save image files.",
    "Use a Blender build compatible with the extension's published Blender 4.2+ support."
  ],
  "features": [
    "Layer-based texture painting for Eevee and Cycles materials.",
    "Organize material channels into editable layers and groups.",
    "Use masks and painting tools to control layer contributions.",
    "Bake material channels and texture results.",
    "Manage complex material painting workflows while keeping layer structure editable."
  ],
  "installationSteps": [
    "Open Blender 4.2 LTS or newer.",
    "Go to Edit → Preferences → Get Extensions and allow online access if requested.",
    "Search for Ucupaint and choose Install; or open the official listing and select Get Add-on.",
    "Enable the extension and use its layer-based painting tools in the Shader Editor and related panels."
  ],
  "tags": [
    "Blender",
    "Texture Painting",
    "Eevee",
    "Cycles",
    "PBR Materials",
    "Layered Materials",
    "Open Source",
    "GPL-3.0-or-later"
  ],
  "featured": true,
  "date": "2026-12-14",
  "downloadButtonLabel": "OPEN OFFICIAL DOWNLOAD PAGE",
  "downloads": [
    {
      "label": "Official Blender Extensions page · Get Add-on",
      "platform": "Blender 4.2+ · 1.9 MB · click Get Add-on to download",
      "url": "https://extensions.blender.org/add-ons/ucupaint/"
    }
  ],
  "previewSourceUrl": "https://extensions.blender.org/add-ons/ucupaint/"
},
  {
    id: 'unciv-5-0-7',
    name: 'Unciv',
    category: 'Apps & Games',
    type: 'game',
    price: 'Free',
    image: 'assets/app-demo/unciv/icon.png',
    developer: 'Yair Morgenstern',
    creatorName: 'Yair Morgenstern',
    creatorUrl: 'https://github.com/yairm210',
    websiteUrl: 'https://github.com/yairm210/Unciv',
    supportUrl: 'https://github.com/yairm210/Unciv/issues',
    packageUrl: 'https://github.com/yairm210/Unciv/releases/tag/5.0.7',
    appVersion: '5.0.7',
    releaseDate: '2026-12-13',
    updatedDate: 'December 13, 2026',
    shortDescription: 'A free, open-source, turn-based 4X strategy game for Android and desktop.',
    description: 'Unciv is an open-source, turn-based 4X civilization strategy game. Explore a world map, found and grow cities, research technologies, expand your territory, manage diplomacy and build an army. Play solo against AI or use online multiplayer; single-player can also be played offline. This is an independent open-source reimplementation, not an official Civilization product. The developer describes the game as free and ad-free. Google Play currently lists the content rating as Everyone and reports no data collected or shared; internet access is used for multiplayer and user-initiated downloads.',
    subcategories: ['Strategy', '4X', 'Turn-Based', 'Single Player', 'Multiplayer'],
    features: [
      'Turn-based 4X civilization strategy gameplay',
      'Explore maps, establish cities and expand an empire',
      'Research technologies and manage military units',
      'Single-player matches against AI',
      'Online multiplayer support',
      'Offline single-player mode',
      'Moddable game with community translations'
    ],
    platforms: [
      { name: 'Android', icon: 'A' },
      { name: 'Windows 64-bit', icon: '⊞' },
      { name: 'Linux 64-bit', icon: 'L' }
    ],
    screenshots: [
      'assets/app-demo/unciv/screenshot-01-world.jpg',
      'assets/app-demo/unciv/screenshot-02-city.jpg',
      'assets/app-demo/unciv/screenshot-03-civilizations.jpg',
      'assets/app-demo/unciv/screenshot-04-technology.jpg'
    ],
    format: 'Android APK · Windows ZIP/MSI · Linux ZIP · Java JAR',
    fileSize: 'Android APK 26.4 MiB · desktop packages 55.4–100.3 MiB',
    compatibility: 'Android 5.0+ · Windows 64-bit · Linux 64-bit',
    systemRequirements: [
      'Android: Android 5.0 or newer; supported ABIs include arm64-v8a, armeabi-v7a, x86 and x86_64 (F-Droid package metadata).',
      'Windows: use the official 64-bit ZIP or MSI release package.',
      'Linux: use the official 64-bit ZIP release package.',
      'Java desktop archive: requires a compatible Java runtime.',
      'Internet connection is required for online multiplayer and user-initiated downloads; single-player supports offline play.',
      'The developer does not publish a verified minimum CPU, RAM or GPU specification.'
    ],
    contentRating: 'Everyone',
    license: 'Open source · Mozilla Public License 2.0 (MPL-2.0)',
    licenseNotes: 'The Unciv project lists MPL-2.0 and CC0-1.0 licenses. Screenshots and icon are copied from the project’s own Fastlane store artwork folder for this reference listing; see the upstream repository and license notices before reusing or redistributing any game artwork or mods.',
    rating: 4.5,
    reviewCount: '55K Google Play reviews',
    downloadCount: '1M+ Google Play downloads',
    releaseNotes: 'Version 5.0.7 · released December 13, 2026. Includes combat-promotion corrections, CPU performance improvements, trade-cloning fixes, unit-selection improvements, chat fixes, worker automation fixes, notification scrolling fixes and save-location test refactoring.',
    tags: ['Unciv', 'Strategy', '4X', 'Turn-Based', 'Civilization', 'Open Source', 'MPL-2.0', 'Android', 'Windows', 'Linux', 'Offline', 'Multiplayer'],
    downloads: [
      { label: 'Android APK · 5.0.7', format: 'APK', platform: 'Android 5.0+ · 26.4 MiB', size: '26.4 MiB', url: 'https://github.com/yairm210/Unciv/releases/download/5.0.7/Unciv-signed.apk' },
      { label: 'Windows 64-bit ZIP · 5.0.7', format: 'ZIP', platform: 'Windows x64 · 100.3 MiB', size: '100.3 MiB', url: 'https://github.com/yairm210/Unciv/releases/download/5.0.7/Unciv-Windows64.zip' },
      { label: 'Windows installer · 5.0.7', format: 'MSI', platform: 'Windows x64 · 86.2 MiB', size: '86.2 MiB', url: 'https://github.com/yairm210/Unciv/releases/download/5.0.7/Unciv.msi' },
      { label: 'Linux 64-bit ZIP · 5.0.7', format: 'ZIP', platform: 'Linux x64 · 103.9 MiB', size: '103.9 MiB', url: 'https://github.com/yairm210/Unciv/releases/download/5.0.7/Unciv-Linux64.zip' },
      { label: 'Java desktop archive · 5.0.7', format: 'JAR', platform: 'Desktop · compatible Java runtime · 55.4 MiB', size: '55.4 MiB', url: 'https://github.com/yairm210/Unciv/releases/download/5.0.7/Unciv.jar' }
    ],
    featured: false,
    date: '2026-12-14'
  },

  {
    id: 'mindustry-v160-8',
    name: 'Mindustry',
    category: 'Apps & Games',
    type: 'game',
    price: 'Free',
    image: 'assets/app-demo/mindustry/icon.png',
    developer: 'Anuke',
    creatorName: 'Anuke',
    creatorUrl: 'https://github.com/Anuken',
    websiteUrl: 'https://mindustrygame.github.io/',
    supportUrl: 'https://github.com/Anuken/Mindustry/issues',
    packageUrl: 'https://anuke.itch.io/mindustry',
    appVersion: '160.8',
    releaseDate: '2026-11-18',
    updatedDate: 'November 18, 2026',
    shortDescription: 'A factory-building tower-defense strategy game with automation, resource chains and multiplayer.',
    description: 'Mindustry combines tower defense, factory automation and real-time strategy. Build conveyor networks and production chains, supply turrets with resources, defend your base against waves of enemies, explore campaign maps and create custom maps. It also supports cooperative and competitive multiplayer. Official version 160.8 provides separate builds for Windows, macOS, Linux and Android. This is the original Mindustry project by Anuke.',
    subcategories: ['Strategy', 'Tower Defense', 'Automation', 'Factory Building', 'Multiplayer'],
    features: [
      'Build automated production chains using conveyors and distribution systems',
      'Mine, transport and process resources to supply defensive structures',
      'Defend bases from increasingly difficult enemy waves',
      'Campaign maps, custom maps and an in-game map editor',
      'Cooperative and competitive multiplayer modes',
      'Customizable logic and community mod support'
    ],
    platforms: [
      { name: 'Windows 64-bit', icon: '⊞' },
      { name: 'macOS', icon: '⌘' },
      { name: 'Linux 64-bit', icon: 'L' },
      { name: 'Android', icon: 'A' }
    ],
    screenshots: [
      'https://mindustrygame.github.io/1.d25af17a.webp',
      'https://mindustrygame.github.io/2.0d4f9a35.webp',
      'https://mindustrygame.github.io/3.88567664.webp'
    ],
    format: 'Windows/macOS/Linux ZIP · Android APK · desktop JAR',
    fileSize: 'Android APK about 74 MB · desktop packages about 96–100 MB',
    compatibility: 'Windows 64-bit · macOS · Linux 64-bit · Android',
    systemRequirements: [
      'Use the official package matching your operating system or Android device.',
      'The developer does not publish a verified minimum CPU, RAM or GPU specification for end users.',
      'The source-build instructions specify JDK 17 for compiling the desktop project; this is a developer build requirement, not a published minimum for the packaged game.'
    ],
    contentRating: 'No formal age rating supplied on the official download page',
    license: 'Open source · GNU General Public License v3.0 (GPL-3.0)',
    licenseNotes: 'The source repository contains the GPL-3.0 license. Check notices for bundled or third-party content before redistributing modified packages.',
    rating: 4.8,
    reviewCount: '2,641 itch.io ratings',
    releaseNotes: 'Version 160.8 · November 18, 2026. Includes performance improvements and fixes for campaign lag, unit assemblers, unit pathfinding, logic instruction parsing, mod update detection and several gameplay issues, along with security fixes.',
    tags: ['Mindustry', 'Factory', 'Tower Defense', 'Automation', 'Strategy', 'Multiplayer', 'GPL-3.0', 'Anuke'],
    downloads: [
      { label: 'Official platform downloads · 160.8', format: 'ZIP / APK', platform: 'Windows · macOS · Linux · Android', size: 'About 74–100 MB', url: 'https://anuke.itch.io/mindustry' },
      { label: 'Android · Google Play', format: 'Store listing', platform: 'Android', size: 'Store-managed download', url: 'https://play.google.com/store/apps/details?id=io.anuke.mindustry' },
      { label: 'Desktop Java archive · 160.8', format: 'JAR', platform: 'Desktop', size: 'About 84.5 MiB', url: 'https://github.com/Anuken/Mindustry/releases/download/v160.8/Mindustry.jar' }
    ],
    featured: false,
    date: '2026-12-14'
  },
  {
    id: 'luanti-5-18-1',
    name: 'Luanti (formerly Minetest)',
    category: 'Apps & Games',
    type: 'game',
    price: 'Free',
    image: 'assets/app-demo/luanti/icon.png',
    developer: 'Perttu Ahola and contributors',
    creatorName: 'Luanti contributors',
    creatorUrl: 'https://github.com/luanti-org',
    websiteUrl: 'https://www.luanti.org/',
    supportUrl: 'https://forum.luanti.org/',
    packageUrl: 'https://github.com/luanti-org/luanti/releases/tag/5.18.1',
    appVersion: '5.18.1',
    releaseDate: '2026-12-01',
    updatedDate: 'December 1, 2026',
    shortDescription: 'An open-source voxel game engine for exploring, playing and creating block-based worlds.',
    description: 'Luanti is a free, open-source voxel game engine (formerly known as Minetest). Use it to play community-made worlds and games, explore or build block-based environments, join multiplayer servers, install mods and texture packs, or create your own voxel game. The engine is not a single fixed game: available gameplay depends on the game packages and content installed. Version 5.18.1 is a security and bug-fix release.',
    subcategories: ['Voxel', 'Sandbox', 'Game Engine', 'Multiplayer', 'Modding'],
    features: [
      'Explore and build in large voxel worlds',
      'Play community-created games and install mods',
      'Join multiplayer servers or create a local world',
      'Customizable controls and settings',
      'Open engine for creating and distributing new games',
      'Texture packs and community content'
    ],
    platforms: [
      { name: 'Android', icon: 'A' },
      { name: 'Windows', icon: '⊞' },
      { name: 'macOS', icon: '⌘' },
      { name: 'Linux / BSD', icon: 'L' }
    ],
    screenshots: [
      'assets/app-demo/luanti/screenshot-01.jpg',
      'assets/app-demo/luanti/screenshot-02.jpg',
      'assets/app-demo/luanti/screenshot-03.jpg'
    ],
    format: 'Android APK · Windows EXE/ZIP · macOS ZIP · Linux/BSD packages',
    fileSize: 'Android about 16–17 MB · Windows ZIP about 17 MB · macOS ZIP about 13–14 MB',
    compatibility: 'Windows 8/8.1/10/11 · Android 6+ recommended · macOS 12.3+ recommended · Linux and BSD packages',
    systemRequirements: [
      'Windows: Windows 8, 8.1, 10 or 11 are officially supported.',
      'Android: Android 6 or later is recommended; choose the APK matching the device architecture.',
      'macOS: macOS 12.3 or later is recommended.',
      'Linux and BSD: packages are available for several distributions; check the official downloads page for the relevant package.',
      'The project does not publish one universal minimum CPU/RAM/GPU specification.'
    ],
    contentRating: 'No formal age rating supplied by the project',
    license: 'Open source · LGPL-2.1-or-later (engine)',
    licenseNotes: 'The engine is LGPL-2.1-or-later. Bundled textures and sounds have separate notices, primarily CC BY-SA 3.0 and 4.0 with named exceptions. Check LICENSE.txt before reusing or redistributing artwork or media.',
    releaseNotes: 'Version 5.18.1 · December 1, 2026. Security and bug-fix release; the project specifically notes that it fixes client security vulnerabilities.',
    tags: ['Luanti', 'Minetest', 'Voxel', 'Sandbox', 'Game Engine', 'Modding', 'Multiplayer', 'LGPL'],
    downloads: [
      { label: 'Android ARM64 APK · 5.18.1', format: 'APK', platform: 'Android ARM64', size: '17.0 MiB', url: 'https://github.com/luanti-org/luanti/releases/download/5.18.1/luanti-5.18.1-arm64-v8a.apk' },
      { label: 'Android ARM 32-bit APK · 5.18.1', format: 'APK', platform: 'Android ARMv7', size: '16.2 MiB', url: 'https://github.com/luanti-org/luanti/releases/download/5.18.1/luanti-5.18.1-armeabi-v7a.apk' },
      { label: 'Windows 64-bit portable ZIP · 5.18.1', format: 'ZIP', platform: 'Windows x64', size: '17.0 MiB', url: 'https://github.com/luanti-org/luanti/releases/download/5.18.1/luanti-5.18.1-win64.zip' },
      { label: 'Windows 64-bit installer · 5.18.1', format: 'EXE', platform: 'Windows x64', size: '11.8 MiB', url: 'https://github.com/luanti-org/luanti/releases/download/5.18.1/luanti-5.18.1.exe' },
      { label: 'macOS Apple Silicon · 5.18.1', format: 'ZIP', platform: 'macOS ARM64', size: '13.1 MiB', url: 'https://github.com/luanti-org/luanti/releases/download/5.18.1/luanti_5.18.1_macos12.3_arm64.zip' },
      { label: 'macOS Intel · 5.18.1', format: 'ZIP', platform: 'macOS x86_64', size: '13.7 MiB', url: 'https://github.com/luanti-org/luanti/releases/download/5.18.1/luanti_5.18.1_macos12.3_x86_64.zip' },
      { label: 'Linux and BSD download options', format: 'Official download page', platform: 'Linux · BSD', size: 'Distribution packages', url: 'https://www.luanti.org/downloads/' }
    ],
    featured: false,
    date: '2026-12-14'
  },
  {
    id: 'cataclysm-dark-days-ahead-0i1',
    name: 'Cataclysm: Dark Days Ahead',
    category: 'Apps & Games',
    type: 'game',
    price: 'Free',
    image: 'assets/app-demo/cataclysm/icon.png',
    developer: 'The Cataclysm: Dark Days Ahead community',
    creatorName: 'CleverRaven contributors',
    creatorUrl: 'https://github.com/CleverRaven/Cataclysm-DDA',
    websiteUrl: 'https://cataclysmdda.org/',
    supportUrl: 'https://discourse.cataclysmdda.org/',
    packageUrl: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/tag/0.I-1',
    appVersion: '0.I-1',
    releaseDate: '2026-09-20',
    updatedDate: 'September 20, 2026',
    shortDescription: 'A deep, turn-based survival game set in a procedurally generated post-apocalyptic world.',
    description: 'Cataclysm: Dark Days Ahead is a turn-based survival game in a persistent, procedurally generated post-apocalyptic world. Scavenge for food, clothing, tools and equipment; craft items; repair or build vehicles; explore abandoned locations; and decide how to survive against zombies, mutants, hostile survivors and other dangers. The game combines survival simulation, exploration, crafting and tactical combat. It is a free community-developed open-source project.',
    subcategories: ['Survival', 'Roguelike', 'Post-Apocalyptic', 'Crafting', 'Turn-Based'],
    features: [
      'Procedurally generated persistent world',
      'Scavenge, craft, repair and manage supplies',
      'Build, modify and maintain vehicles',
      'Complex survival systems including food, shelter and injuries',
      'Turn-based tactical combat and stealth',
      'Multiple creatures, factions and hostile environments'
    ],
    platforms: [
      { name: 'Android', icon: 'A' },
      { name: 'Windows 64-bit', icon: '⊞' },
      { name: 'Linux 64-bit', icon: 'L' },
      { name: 'macOS', icon: '⌘' }
    ],
    screenshots: [
      'assets/app-demo/cataclysm/screenshot-01-game.png',
      'assets/app-demo/cataclysm/screenshot-02-menu.png',
      'assets/app-demo/cataclysm/screenshot-03-tileset.png'
    ],
    format: 'Android APK · Windows ZIP · Linux TAR.GZ · macOS DMG',
    fileSize: 'Android about 160–161 MiB · Windows with graphics and sound about 320 MiB · Linux with graphics and sound about 330 MiB',
    compatibility: 'Android ARM32/ARM64 · Windows x64 · Linux x64 · macOS universal',
    systemRequirements: [
      'Choose the build for the target platform and architecture; the release provides Android x32/x64 and desktop x64/universal packages.',
      'The project does not publish a single verified minimum CPU, RAM or GPU specification for all builds.',
      'The graphical builds require a compatible display environment; terminal-only Linux and macOS builds are also published.',
      'Allow several hundred megabytes of free storage for the full graphical release.'
    ],
    contentRating: 'Not formally rated; contains mature survival horror, violence and post-apocalyptic themes',
    license: 'Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)',
    licenseNotes: 'The project LICENSE.txt applies CC BY-SA 3.0 to Cataclysm content. Some bundled code, fonts and other components carry separate license notices in their respective files.',
    releaseNotes: 'Version 0.I-1 · September 20, 2026. Point release with fixes to item information scrolling, tileset loading, terminal CPU usage, save loading and other gameplay systems.',
    tags: ['Cataclysm DDA', 'Survival', 'Post-Apocalyptic', 'Roguelike', 'Crafting', 'Open Source', 'CC BY-SA 3.0'],
    downloads: [
      { label: 'Android ARM64 APK · 0.I-1', format: 'APK', platform: 'Android ARM64', size: '160.7 MiB', url: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/download/0.I-1/cdda-android-x64-2026-09-19-2324.apk' },
      { label: 'Android ARM32 APK · 0.I-1', format: 'APK', platform: 'Android ARM32', size: '159.6 MiB', url: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/download/0.I-1/cdda-android-x32-2026-09-19-2324.apk' },
      { label: 'Windows x64 · graphics and sound · 0.I-1', format: 'ZIP', platform: 'Windows x64', size: '320.1 MiB', url: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/download/0.I-1/cdda-windows-with-graphics-and-sounds-x64-2026-09-19-2324.zip' },
      { label: 'Linux x64 · graphics and sound · 0.I-1', format: 'TAR.GZ', platform: 'Linux x64', size: '330.0 MiB', url: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/download/0.I-1/cdda-linux-with-graphics-and-sounds-x64-2026-09-19-2324.tar.gz' },
      { label: 'macOS universal · graphics · 0.I-1', format: 'DMG', platform: 'macOS universal', size: '149.7 MiB', url: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/download/0.I-1/cdda-osx-with-graphics-universal-2026-09-19-2324.dmg' },
      { label: 'All official builds and release notes', format: 'Release page', platform: 'All supported platforms', size: 'Multiple packages', url: 'https://github.com/CleverRaven/Cataclysm-DDA/releases/tag/0.I-1' }
    ],
    featured: false,
    date: '2026-12-14'
  },
  {
    id: 'openrct2-0-5-8',
    name: 'OpenRCT2',
    category: 'Apps & Games',
    type: 'game',
    price: 'Free',
    image: 'assets/app-demo/openrct2/icon.png',
    developer: 'OpenRCT2 contributors',
    creatorName: 'OpenRCT2 contributors',
    creatorUrl: 'https://github.com/OpenRCT2',
    websiteUrl: 'https://openrct2.io/',
    supportUrl: 'https://github.com/OpenRCT2/OpenRCT2/issues',
    packageUrl: 'https://github.com/OpenRCT2/OpenRCT2/releases/tag/v0.5.8',
    appVersion: '0.5.8',
    releaseDate: '2026-12-06',
    updatedDate: 'December 6, 2026',
    shortDescription: 'An open-source theme-park construction and management game inspired by RollerCoaster Tycoon 2.',
    description: 'OpenRCT2 is an open-source reimplementation of RollerCoaster Tycoon 2. Design and manage an amusement park, build rides and roller coasters, place scenery and facilities, look after guests and staff, and complete scenarios or use sandbox mode. The project adds modern platform support, interface improvements, scripting and multiplayer features. Important: OpenRCT2 does not include the original RollerCoaster Tycoon 2 game data. You must provide a legally obtained copy of the original game files for the full game to run.',
    subcategories: ['Simulation', 'Theme Park', 'Construction', 'Management', 'Sandbox'],
    features: [
      'Design and build roller coasters, rides and themed park areas',
      'Manage guests, staff, finances and park reputation',
      'Scenario objectives and sandbox play',
      'Improved interface and modern platform support',
      'Multiplayer and plugin scripting features',
      'Import and manage supported original RCT2 park files and objects'
    ],
    platforms: [
      { name: 'Windows 10+ 64-bit', icon: '⊞' },
      { name: 'macOS 10.13+', icon: '⌘' },
      { name: 'Linux 64-bit', icon: 'L' },
      { name: 'Android (experimental port)', icon: 'A' }
    ],
    screenshots: [
      'https://github.com/user-attachments/assets/fa893cc8-1484-4751-94be-4ead00a6c8f9',
      'assets/app-demo/openrct2/preview-alpine-track.png',
      'assets/app-demo/openrct2/preview-rmc-track.png'
    ],
    format: 'Windows EXE/ZIP · macOS ZIP · Linux AppImage/TAR.GZ · Android APK',
    fileSize: 'Windows x64 installer about 74 MiB · macOS about 111 MiB · Linux AppImage about 108 MiB · Android about 208 MiB',
    compatibility: 'Windows 10+ · macOS 10.13+ · modern Linux distributions · experimental Android port',
    systemRequirements: [
      'Windows 10 or newer; macOS 10.13 (High Sierra) or newer; modern Linux distributions.',
      'Android is an experimental port and may have platform-specific limitations.',
      'About 500 MB free RAM is required; 2 GB RAM or more is recommended. Around 1 GB free disk space is recommended.',
      'A simple video chip is sufficient in default software-rendering mode; OpenGL mode is also available.',
      'Requires original RollerCoaster Tycoon 2 game files, which are not included in the OpenRCT2 download.'
    ],
    contentRating: 'No formal age rating supplied by the project',
    license: 'Open source · GNU General Public License v3.0 (GPL-3.0)',
    licenseNotes: 'OpenRCT2 engine source is GPL-3.0. The original RollerCoaster Tycoon 2 data files are separate proprietary game content and must be obtained legally; they are not included or licensed by OpenRCT2.',
    releaseNotes: 'Version 0.5.8 · December 6, 2026. Adds track and terrain-selection improvements, plugin scripting updates, improved multiplayer/server interfaces and general performance and usability fixes.',
    tags: ['OpenRCT2', 'RollerCoaster Tycoon 2', 'Theme Park', 'Simulation', 'Management', 'Sandbox', 'GPL-3.0'],
    downloads: [
      { label: 'Windows x64 installer · 0.5.8', format: 'EXE', platform: 'Windows 10+ x64', size: '74.2 MiB', url: 'https://github.com/OpenRCT2/OpenRCT2/releases/download/v0.5.8/OpenRCT2-v0.5.8-windows-installer-x64.exe' },
      { label: 'macOS universal package · 0.5.8', format: 'ZIP', platform: 'macOS Intel / Apple Silicon', size: '110.8 MiB', url: 'https://github.com/OpenRCT2/OpenRCT2/releases/download/v0.5.8/OpenRCT2-v0.5.8-macos-universal.zip' },
      { label: 'Linux x64 AppImage · 0.5.8', format: 'AppImage', platform: 'Linux x64', size: '108.2 MiB', url: 'https://github.com/OpenRCT2/OpenRCT2/releases/download/v0.5.8/OpenRCT2-v0.5.8-linux-x86_64.AppImage' },
      { label: 'Android universal APK · 0.5.8', format: 'APK', platform: 'Android · experimental', size: '208.1 MiB', url: 'https://github.com/OpenRCT2/OpenRCT2/releases/download/v0.5.8/OpenRCT2-v0.5.8-android.apk' },
      { label: 'All official builds and release notes', format: 'Release page', platform: 'All supported platforms', size: 'Multiple packages', url: 'https://github.com/OpenRCT2/OpenRCT2/releases/tag/v0.5.8' }
    ],
    featured: false,
    date: '2026-12-14'
  },
  {
    id: 'shattered-pixel-dungeon-4-0-3',
    name: 'Shattered Pixel Dungeon',
    category: 'Apps & Games',
    type: 'game',
    price: 'Free',
    image: 'assets/app-demo/shattered-pixel-dungeon/icon.png',
    developer: 'Shattered Pixel',
    creatorName: 'Shattered Pixel',
    creatorUrl: 'https://github.com/00-Evan',
    websiteUrl: 'https://shatteredpixel.com/shatteredpd/',
    supportUrl: 'https://github.com/00-Evan/shattered-pixel-dungeon/issues',
    packageUrl: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/tag/v4.0.3',
    appVersion: '4.0.3',
    releaseDate: '2026-11-25',
    updatedDate: 'November 25, 2026',
    shortDescription: 'A challenging, turn-based pixel-art roguelike dungeon crawler with randomized levels and heroes.',
    description: 'Shattered Pixel Dungeon is an open-source traditional roguelike dungeon crawler. Explore randomly generated dungeon floors, fight enemies, avoid traps, collect and identify hundreds of items, and develop one of several heroes with distinct abilities. Each run changes the layout and encounters, so survival depends on exploration and tactical decisions. Version 4.0.3 includes a major quest, new in-game art, new enchantments and numerous fixes.',
    subcategories: ['Roguelike', 'Dungeon Crawler', 'RPG', 'Pixel Art', 'Turn-Based'],
    features: [
      'Procedurally generated dungeon floors, rooms and encounters',
      'Six playable heroes with different abilities and play styles',
      'Hundreds of items, equipment, potions and scrolls',
      'Turn-based tactical combat and traps',
      'Permanent-death roguelike progression',
      'Community translations and open-source code'
    ],
    platforms: [
      { name: 'Android 5.0+', icon: 'A' },
      { name: 'iOS 13+', icon: '●' },
      { name: 'Windows 10+', icon: '⊞' },
      { name: 'macOS 10.12+', icon: '⌘' },
      { name: 'Linux', icon: 'L' }
    ],
    screenshots: [
      'assets/app-demo/shattered-pixel-dungeon/screenshot-01.png',
      'assets/app-demo/shattered-pixel-dungeon/screenshot-02.png',
      'assets/app-demo/shattered-pixel-dungeon/screenshot-03.png'
    ],
    format: 'Android APK · Windows ZIP · macOS ZIP · Linux ZIP · Java JAR',
    fileSize: 'Android APK about 29–30 MiB · Windows about 104 MiB · macOS about 105 MiB · Linux about 108 MiB',
    compatibility: 'Android 5.0+ · iOS 13+ · Windows 10+ · macOS 10.12+ · Linux with glibc 2.17+',
    systemRequirements: [
      'Android: Android 5.0 (API 21) or newer.',
      'iOS: iOS 13 or newer; obtain the iOS version from the App Store.',
      'Windows: Windows 10 or newer.',
      'macOS: macOS 10.12 or newer.',
      'Linux: glibc 2.17 or newer.',
      'Desktop builds require an OpenGL 2.0-compatible GPU. The Java JAR requires a separate Java 11+ installation.'
    ],
    contentRating: 'No formal age rating supplied on the project download page',
    license: 'Open source · GPL-3.0 code; CC BY-SA 4.0 game assets',
    licenseNotes: 'The source code is GPL-3.0. The official project page identifies game assets as Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0). Respect attribution and share-alike terms when reusing assets.',
    rating: 4.9,
    reviewCount: '176 itch.io ratings',
    releaseNotes: 'Version 4.0.3 · November 25, 2026. Version 4.0 adds a major quest, new in-game art and six new enchantments; 4.0.3 is a follow-up patch with fixes and adjustments.',
    tags: ['Shattered Pixel Dungeon', 'Roguelike', 'Dungeon Crawler', 'RPG', 'Pixel Art', 'Turn-Based', 'GPL-3.0', 'CC BY-SA 4.0'],
    downloads: [
      { label: 'Android open-source APK · 4.0.3', format: 'APK', platform: 'Android 5.0+', size: '29.1 MiB', url: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/download/v4.0.3/ShatteredPD-v4.0.3-Android.apk' },
      { label: 'Android Google Play build · 4.0.3', format: 'APK', platform: 'Android 5.0+', size: '30.2 MiB', url: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/download/v4.0.3/ShatteredPD-v4.0.3-GPlay.apk' },
      { label: 'Windows ZIP · 4.0.3', format: 'ZIP', platform: 'Windows 10+', size: '103.7 MiB', url: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/download/v4.0.3/ShatteredPD-v4.0.3-Windows.zip' },
      { label: 'macOS ZIP · 4.0.3', format: 'ZIP', platform: 'macOS 10.12+', size: '104.8 MiB', url: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/download/v4.0.3/ShatteredPD-v4.0.3-macOS.zip' },
      { label: 'Linux ZIP · 4.0.3', format: 'ZIP', platform: 'Linux · glibc 2.17+', size: '107.8 MiB', url: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/download/v4.0.3/ShatteredPD-v4.0.3-Linux.zip' },
      { label: 'Java desktop archive · 4.0.3', format: 'JAR', platform: 'Desktop · Java 11+', size: '52.3 MiB', url: 'https://github.com/00-Evan/shattered-pixel-dungeon/releases/download/v4.0.3/ShatteredPD-v4.0.3-Java.jar' },
      { label: 'iOS App Store page', format: 'App Store', platform: 'iOS 13+', size: 'Store-managed download', url: 'https://apps.apple.com/app/shattered-pixel-dungeon/id1563121109' }
    ],
    featured: false,
    date: '2026-12-14'
  },

  ,
  ,
  ,
  {
  "id": "polyhaven-brick-floor",
  "name": "Brick Floor",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/brick-floor/preview.webp",
  "materialMaps": {
    "base": "assets/materials/brick-floor/brick_floor_diff_1k.png",
    "normal": "assets/materials/brick-floor/brick_floor_nor_gl_1k.png",
    "roughness": "assets/materials/brick-floor/brick_floor_arm_1k.png",
    "metallic": "assets/materials/brick-floor/brick_floor_arm_1k.png",
    "ao": "assets/materials/brick-floor/brick_floor_ao_1k.png",
    "height": "assets/materials/brick-floor/brick_floor_disp_1k.png"
  },
  "description": "CC0 1K physically based brick floor material from Poly Haven. Includes local diffuse, OpenGL normal, packed ARM, ambient occlusion and displacement maps for real-time material workflows.",
  "format": "PNG · 1K PBR texture maps",
  "fileSize": "Five local 1K maps · downloadable ZIP bundle",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/brick_floor",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/brick-floor/brick_floor_1k.zip"
    }
  ],
  "subcategories": [
    "Brick"
  ],
  "tags": [
    "brick",
    "floor",
    "masonry",
    "paving",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "polyhaven-concrete-floor-02",
  "name": "Concrete Floor 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/concrete-floor-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/concrete-floor-02/concrete_floor_02_diff_1k.png",
    "normal": "assets/materials/concrete-floor-02/concrete_floor_02_nor_gl_1k.png",
    "roughness": "assets/materials/concrete-floor-02/concrete_floor_02_arm_1k.png",
    "metallic": "assets/materials/concrete-floor-02/concrete_floor_02_arm_1k.png",
    "ao": "assets/materials/concrete-floor-02/concrete_floor_02_ao_1k.png",
    "height": "assets/materials/concrete-floor-02/concrete_floor_02_disp_1k.png"
  },
  "description": "CC0 1K physically based concrete floor 02 material from Poly Haven. Includes local diffuse, OpenGL normal, packed ARM, ambient occlusion and displacement maps for real-time material workflows.",
  "format": "PNG · 1K PBR texture maps",
  "fileSize": "Five local 1K maps · downloadable ZIP bundle",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "eye-candy.xyz · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/concrete_floor_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/concrete-floor-02/concrete_floor_02_1k.zip"
    }
  ],
  "subcategories": [
    "Concrete"
  ],
  "tags": [
    "concrete",
    "floor",
    "industrial",
    "cement",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "polyhaven-stone-tiles",
  "name": "Stone Tiles",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/stone-tiles/preview.webp",
  "materialMaps": {
    "base": "assets/materials/stone-tiles/stone_tiles_diff_1k.png",
    "normal": "assets/materials/stone-tiles/stone_tiles_nor_gl_1k.png",
    "roughness": "assets/materials/stone-tiles/stone_tiles_arm_1k.png",
    "metallic": "assets/materials/stone-tiles/stone_tiles_arm_1k.png",
    "ao": "assets/materials/stone-tiles/stone_tiles_ao_1k.png",
    "height": "assets/materials/stone-tiles/stone_tiles_disp_1k.png"
  },
  "description": "CC0 1K physically based stone tiles material from Poly Haven. Includes local diffuse, OpenGL normal, packed ARM, ambient occlusion and displacement maps for real-time material workflows.",
  "format": "PNG · 1K PBR texture maps",
  "fileSize": "Five local 1K maps · downloadable ZIP bundle",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Christopher Melani · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/stone_tiles",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/stone-tiles/stone_tiles_1k.zip"
    }
  ],
  "subcategories": [
    "Stone"
  ],
  "tags": [
    "stone",
    "tiles",
    "masonry",
    "floor",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "polyhaven-wooden-planks",
  "name": "Wooden Planks",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/wooden-planks/preview.webp",
  "materialMaps": {
    "base": "assets/materials/wooden-planks/wooden_planks_diff_1k.png",
    "normal": "assets/materials/wooden-planks/wooden_planks_nor_gl_1k.png",
    "roughness": "assets/materials/wooden-planks/wooden_planks_arm_1k.png",
    "metallic": "assets/materials/wooden-planks/wooden_planks_arm_1k.png",
    "ao": "assets/materials/wooden-planks/wooden_planks_ao_1k.png",
    "height": "assets/materials/wooden-planks/wooden_planks_disp_1k.png"
  },
  "description": "CC0 1K physically based wooden planks material from Poly Haven. Includes local diffuse, OpenGL normal, packed ARM, ambient occlusion and displacement maps for real-time material workflows.",
  "format": "PNG · 1K PBR texture maps",
  "fileSize": "Five local 1K maps · downloadable ZIP bundle",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni & Dario Barresi · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/wooden_planks",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/wooden-planks/wooden_planks_1k.zip"
    }
  ],
  "subcategories": [
    "Wood"
  ],
  "tags": [
    "wood",
    "planks",
    "timber",
    "floor",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "polyhaven-metal-plate",
  "name": "Metal Plate",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/metal-plate/preview.webp",
  "materialMaps": {
    "base": "assets/materials/metal-plate/metal_plate_diff_1k.png",
    "normal": "assets/materials/metal-plate/metal_plate_nor_gl_1k.png",
    "roughness": "assets/materials/metal-plate/metal_plate_arm_1k.png",
    "metallic": "assets/materials/metal-plate/metal_plate_arm_1k.png",
    "ao": "assets/materials/metal-plate/metal_plate_ao_1k.png",
    "height": "assets/materials/metal-plate/metal_plate_disp_1k.png"
  },
  "description": "CC0 1K physically based metal plate material from Poly Haven. Includes local diffuse, OpenGL normal, packed ARM, ambient occlusion and displacement maps for real-time material workflows.",
  "format": "PNG · 1K PBR texture maps",
  "fileSize": "Five local 1K maps · downloadable ZIP bundle",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/metal_plate",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/metal-plate/metal_plate_1k.zip"
    }
  ],
  "subcategories": [
    "Metal"
  ],
  "tags": [
    "metal",
    "steel",
    "plate",
    "industrial",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "polyhaven-wood-chips",
  "name": "Wood Chips",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/wood-chips/preview.webp",
  "materialMaps": {
    "base": "assets/materials/wood-chips/wood_chips_diff_1k.png",
    "normal": "assets/materials/wood-chips/wood_chips_nor_gl_1k.png",
    "roughness": "assets/materials/wood-chips/wood_chips_arm_1k.png",
    "metallic": "assets/materials/wood-chips/wood_chips_arm_1k.png",
    "ao": "assets/materials/wood-chips/wood_chips_ao_1k.png",
    "height": "assets/materials/wood-chips/wood_chips_disp_1k.png"
  },
  "description": "CC0 1K physically based wood chips material from Poly Haven. Includes local diffuse, OpenGL normal, packed ARM, ambient occlusion and displacement maps for real-time material workflows.",
  "format": "PNG · 1K PBR texture maps",
  "fileSize": "Five local 1K maps · downloadable ZIP bundle",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "eye-candy.xyz · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/wood_chips",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/wood-chips/wood_chips_1k.zip"
    }
  ],
  "subcategories": [
    "Ground"
  ],
  "tags": [
    "wood chips",
    "mulch",
    "ground",
    "organic",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": true,
  "date": "2026-12-12",
  "downloads": []
},
  {
  "id": "polyhaven-metal-green_metal_rust",
  "name": "Green Metal Rust",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-green_metal_rust/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-green_metal_rust/base.webp",
    "normal": "assets/materials/polyhaven-metal-green_metal_rust/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-green_metal_rust/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-green_metal_rust/arm.webp",
    "ao": "assets/materials/polyhaven-metal-green_metal_rust/ao.webp",
    "height": "assets/materials/polyhaven-metal-green_metal_rust/height.webp"
  },
  "description": "Free 8K texture of painted green metal with worn, scratched surface, subtle rust streaks around fasteners and peeling, low-sheen, weathered industrial finish. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 2.8 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/green_metal_rust",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-green_metal_rust/green_metal_rust_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 2.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-green_metal_rust/green_metal_rust_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "painted",
    "ship",
    "tank",
    "industrial",
    "canister",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rust_coarse_01",
  "name": "Rust Coarse 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rust_coarse_01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rust_coarse_01/base.webp",
    "normal": "assets/materials/polyhaven-metal-rust_coarse_01/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rust_coarse_01/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rust_coarse_01/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rust_coarse_01/ao.webp",
    "height": "assets/materials/polyhaven-metal-rust_coarse_01/height.webp"
  },
  "description": "Free 16K texture of coarse, weathered rust - red-brown stained, pitted and gritty iron/steel with a rough, grungy surface and subtle scuffs. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.2 MB · 2K ZIP 5.9 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva & Rico Cilliers · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rust_coarse_01",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.2 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rust_coarse_01/rust_coarse_01_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 5.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rust_coarse_01/rust_coarse_01_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "coarse",
    "rusty",
    "rust",
    "red",
    "stained",
    "grunge",
    "old",
    "weathered",
    "iron",
    "metal",
    "steel",
    "rough",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal_02",
  "name": "Rusty Metal 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal_02/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal_02/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal_02/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal_02/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal_02/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal_02/height.webp"
  },
  "description": "Free 8K texture of weathered painted metal with orange-brown rust speckles, flaking paint, subtle pitting and a rough, slightly matte finish. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.3 MB · 2K ZIP 4.9 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal_02",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.3 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_02/rusty_metal_02_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 4.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_02/rusty_metal_02_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "rust",
    "old",
    "weathered",
    "painted",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal_04",
  "name": "Rusty Metal 04",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal_04/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal_04/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal_04/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal_04/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal_04/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal_04/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal_04/height.webp"
  },
  "description": "Free 16K texture of corroded steel sheeting with flaking paint, coarse rust patches, pitted oxidized surface and faint blue undercoat. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.3 MB · 2K ZIP 5.0 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal_04",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.3 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_04/rusty_metal_04_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 5.0 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_04/rusty_metal_04_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "metal sheet",
    "metal",
    "rusted",
    "rusty",
    "rust",
    "steel",
    "oxidized",
    "corrosion",
    "oxidized metal",
    "corroded",
    "iron",
    "metallic",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-factory_wall",
  "name": "Factory Wall",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-factory_wall/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-factory_wall/base.webp",
    "normal": "assets/materials/polyhaven-metal-factory_wall/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-factory_wall/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-factory_wall/arm.webp",
    "ao": "assets/materials/polyhaven-metal-factory_wall/ao.webp",
    "height": "assets/materials/polyhaven-metal-factory_wall/height.webp"
  },
  "description": "Free 8K texture: green corrugated metal wall with painted finish, subtle weathering, fine scratches and rivets, soft specular sheen and moderate roughness. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.0 MB · 2K ZIP 3.7 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/factory_wall",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.0 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-factory_wall/factory_wall_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-factory_wall/factory_wall_2k.zip"
    }
  ],
  "subcategories": [
    "Corrugated Iron",
    "Metal"
  ],
  "tags": [
    "wall",
    "fence",
    "industrial",
    "corrugated",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-blue_metal_plate",
  "name": "Blue Metal Plate",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-blue_metal_plate/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-blue_metal_plate/base.webp",
    "normal": "assets/materials/polyhaven-metal-blue_metal_plate/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-blue_metal_plate/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-blue_metal_plate/arm.webp",
    "ao": "assets/materials/polyhaven-metal-blue_metal_plate/ao.webp",
    "height": "assets/materials/polyhaven-metal-blue_metal_plate/height.webp"
  },
  "description": "Free 16K texture of painted blue steel plate with scuffs, fine scratches, abrasion marks and seam lines; semi-gloss, worn industrial surface. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.3 MB · 2K ZIP 1.1 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/blue_metal_plate",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.3 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-blue_metal_plate/blue_metal_plate_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 1.1 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-blue_metal_plate/blue_metal_plate_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "scratched",
    "metal sheet",
    "metal",
    "painted",
    "industrial",
    "scratches",
    "scuffed",
    "steel panel",
    "abrasion marks",
    "blue",
    "metal plate",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-corrugated_iron",
  "name": "Corrugated Iron",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-corrugated_iron/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-corrugated_iron/base.webp",
    "normal": "assets/materials/polyhaven-metal-corrugated_iron/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-corrugated_iron/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-corrugated_iron/arm.webp",
    "ao": "assets/materials/polyhaven-metal-corrugated_iron/ao.webp",
    "height": "assets/materials/polyhaven-metal-corrugated_iron/height.webp"
  },
  "description": "Free 16K corrugated iron texture - weathered galvanized steel roofing with deep ridges, subtle rust, gritty surface, metallic sheen for roofs/walls. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 3.2 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Jenelle van Heerden & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/corrugated_iron",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-corrugated_iron/corrugated_iron_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.2 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-corrugated_iron/corrugated_iron_2k.zip"
    }
  ],
  "subcategories": [
    "Corrugated Iron",
    "Metal"
  ],
  "tags": [
    "metal",
    "corrugated",
    "roof",
    "roofing",
    "steel",
    "metallic",
    "sheet",
    "metal sheet",
    "weathered",
    "rusty",
    "iron",
    "galvanized",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal_sheet",
  "name": "Rusty Metal Sheet",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal_sheet/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal_sheet/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal_sheet/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal_sheet/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal_sheet/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal_sheet/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal_sheet/height.webp"
  },
  "description": "Free 16K texture of a corroded metal sheet: bluish-gray painted steel with orange-brown rust streaks, pitted, scratched surface and muted metallic sheen. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 3.4 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal_sheet",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_sheet/rusty_metal_sheet_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_sheet/rusty_metal_sheet_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "metal",
    "rusty",
    "rust",
    "rusted",
    "corroded",
    "sheet",
    "tarnished",
    "oxidized",
    "corroded metal sheet",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-corrugated_iron_02",
  "name": "Corrugated Iron 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-corrugated_iron_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-corrugated_iron_02/base.webp",
    "normal": "assets/materials/polyhaven-metal-corrugated_iron_02/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-corrugated_iron_02/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-corrugated_iron_02/arm.webp",
    "ao": "assets/materials/polyhaven-metal-corrugated_iron_02/ao.webp",
    "height": "assets/materials/polyhaven-metal-corrugated_iron_02/height.webp"
  },
  "description": "Free 16K texture of corrugated galvanized iron roofing - metallic sheet with pronounced ribs, subtle weathering, rivets and realistic metallic sheen. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.9 MB · 2K ZIP 3.7 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Jenelle van Heerden & Sergej Majboroda · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/corrugated_iron_02",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-corrugated_iron_02/corrugated_iron_02_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-corrugated_iron_02/corrugated_iron_02_2k.zip"
    }
  ],
  "subcategories": [
    "Corrugated Iron",
    "Metal"
  ],
  "tags": [
    "metal",
    "metallic",
    "metal sheet",
    "steel sheeting",
    "corrugation",
    "galvanized",
    "sheet",
    "roofing",
    "roof",
    "iron",
    "corrugated",
    "corrugated iron",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-metal_plate_02",
  "name": "Metal Plate 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-metal_plate_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-metal_plate_02/base.webp",
    "normal": "assets/materials/polyhaven-metal-metal_plate_02/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-metal_plate_02/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-metal_plate_02/arm.webp",
    "ao": "assets/materials/polyhaven-metal-metal_plate_02/ao.webp",
    "height": "assets/materials/polyhaven-metal-metal_plate_02/height.webp"
  },
  "description": "Free 8K texture: worn, corroded steel plate with rusty, oxidized iron surfaces, scraped paint, subtle metallic sheen and industrial grunge details. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.9 MB · 2K ZIP 3.6 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/metal_plate_02",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-metal_plate_02/metal_plate_02_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-metal_plate_02/metal_plate_02_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "worn",
    "metal sheet",
    "corroded metal sheet",
    "metal sheet ",
    "steel sheeting",
    "rusted",
    "rusty",
    "iron",
    "industrial",
    "grunge",
    "oxidized metal",
    "steel",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal_03",
  "name": "Rusty Metal 03",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal_03/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal_03/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal_03/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal_03/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal_03/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal_03/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal_03/height.webp"
  },
  "description": "Free 16K texture of yellow painted metal with heavy brown rust: streaked, flaking, pitted and granular corroded patches over a worn, oxidized surface. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.9 MB · 2K ZIP 3.8 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal_03",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_03/rusty_metal_03_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_03/rusty_metal_03_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "rough",
    "weathered",
    "worn",
    "old",
    "metal",
    "rusted",
    "rusty",
    "rust",
    "metal sheet",
    "corroded",
    "corroded metal sheet",
    "oxidized",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-painted_metal_shutter",
  "name": "Painted Metal Shutter",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-painted_metal_shutter/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-painted_metal_shutter/base.webp",
    "normal": "assets/materials/polyhaven-metal-painted_metal_shutter/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-painted_metal_shutter/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-painted_metal_shutter/arm.webp",
    "ao": "assets/materials/polyhaven-metal-painted_metal_shutter/ao.webp",
    "height": "assets/materials/polyhaven-metal-painted_metal_shutter/height.webp"
  },
  "description": "Free 8K texture of a painted corrugated metal shutter, weathered and worn with scratches, dirt, stains and subtle discoloration across ridged painted metal. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 3.3 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dario Barresi & Rico Cilliers & Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/painted_metal_shutter",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-painted_metal_shutter/painted_metal_shutter_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.3 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-painted_metal_shutter/painted_metal_shutter_2k.zip"
    }
  ],
  "subcategories": [
    "Shutters & Doors",
    "Metal"
  ],
  "tags": [
    "weathered",
    "worn",
    "dirty",
    "stained",
    "scratched",
    "discolored",
    "painted",
    "metal",
    "corrugated",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal",
  "name": "Rusty Metal",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal/height.webp"
  },
  "description": "Free 8K rusty metal shutter texture - weathered, dented corrugated metal with brown-orange corrosion, roughened paint and dirt. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.1 MB · 2K ZIP 4.6 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.1 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal/rusty_metal_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 4.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal/rusty_metal_2k.zip"
    }
  ],
  "subcategories": [
    "Shutters & Doors",
    "Metal"
  ],
  "tags": [
    "rust",
    "old",
    "rusty",
    "shutter",
    "metal shutter",
    "corrosion",
    "weathered",
    "dented",
    "metal",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-box_profile_metal_sheet",
  "name": "Box Profile Metal Sheet",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-box_profile_metal_sheet/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-box_profile_metal_sheet/base.webp",
    "normal": "assets/materials/polyhaven-metal-box_profile_metal_sheet/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-box_profile_metal_sheet/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-box_profile_metal_sheet/arm.webp",
    "ao": "assets/materials/polyhaven-metal-box_profile_metal_sheet/ao.webp",
    "height": "assets/materials/polyhaven-metal-box_profile_metal_sheet/height.webp"
  },
  "description": "Free 16K metal texture: red box-profile corrugated steel with painted, slightly weathered finish, visible screws, subtle scratches, dents and a soft reflective sheen. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.6 MB · 2K ZIP 2.6 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/box_profile_metal_sheet",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-box_profile_metal_sheet/box_profile_metal_sheet_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 2.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-box_profile_metal_sheet/box_profile_metal_sheet_2k.zip"
    }
  ],
  "subcategories": [
    "Corrugated Iron",
    "Metal"
  ],
  "tags": [
    "sheet",
    "metal sheet",
    "box profile",
    "industrial",
    "corrugated",
    "steel",
    "red",
    "roofing material",
    "metal roofing sheet",
    "galvanized steel",
    "corrugated iron",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-metal_grate_rusty",
  "name": "Metal Grate Rusty",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-metal_grate_rusty/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-metal_grate_rusty/base.webp",
    "normal": "assets/materials/polyhaven-metal-metal_grate_rusty/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-metal_grate_rusty/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-metal_grate_rusty/arm.webp",
    "ao": "assets/materials/polyhaven-metal-metal_grate_rusty/ao.webp",
    "height": "assets/materials/polyhaven-metal-metal_grate_rusty/height.webp"
  },
  "description": "Free 8K texture of a rusty metal grate, with raised tread pattern, pitted, rough iron, orange-brown corrosion and darker crevice grime. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.4 MB · 2K ZIP 5.5 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/metal_grate_rusty",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-metal_grate_rusty/metal_grate_rusty_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 5.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-metal_grate_rusty/metal_grate_rusty_2k.zip"
    }
  ],
  "subcategories": [
    "Grating & Mesh",
    "Metal"
  ],
  "tags": [
    "rusty",
    "rust",
    "metallic",
    "grate",
    "weathered",
    "worn",
    "old",
    "manhole",
    "pattern",
    "pavement",
    "iron",
    "urban",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal_grid",
  "name": "Rusty Metal Grid",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal_grid/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal_grid/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal_grid/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal_grid/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal_grid/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal_grid/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal_grid/height.webp"
  },
  "description": "Free 16K rusty metal grid texture: painted steel panels with faded turquoise paint, heavy rust streaks, scratches, pitting and corroded ribs. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 2.8 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal_grid",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_grid/rusty_metal_grid_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 2.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_grid/rusty_metal_grid_2k.zip"
    }
  ],
  "subcategories": [
    "Grating & Mesh",
    "Metal"
  ],
  "tags": [
    "rusted",
    "metal sheet",
    "metal",
    "painted",
    "rusty",
    "rust",
    "corroded metal sheet",
    "rusty metal",
    "grunge",
    "corrosion",
    "scratched",
    "steel sheeting",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-worn_corrugated_iron",
  "name": "Worn Corrugated Iron",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-worn_corrugated_iron/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-worn_corrugated_iron/base.webp",
    "normal": "assets/materials/polyhaven-metal-worn_corrugated_iron/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-worn_corrugated_iron/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-worn_corrugated_iron/arm.webp",
    "ao": "assets/materials/polyhaven-metal-worn_corrugated_iron/ao.webp",
    "height": "assets/materials/polyhaven-metal-worn_corrugated_iron/height.webp"
  },
  "description": "Free 16K material: worn corrugated iron with rough, weathered surface, peeling and cracked paint, chipped galvanized steel and realistic metallic roofing corrugation. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.5 MB · 2K ZIP 5.7 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Jenelle van Heerden & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/worn_corrugated_iron",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 1.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-worn_corrugated_iron/worn_corrugated_iron_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 5.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-worn_corrugated_iron/worn_corrugated_iron_2k.zip"
    }
  ],
  "subcategories": [
    "Corrugated Iron",
    "Metal"
  ],
  "tags": [
    "rough",
    "weathered",
    "worn",
    "chipped",
    "corrugated",
    "corrugation",
    "metal",
    "metal sheet",
    "iron",
    "steel sheeting",
    "roof",
    "sheet",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-rusty_metal_05",
  "name": "Rusty Metal 05",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-rusty_metal_05/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-rusty_metal_05/base.webp",
    "normal": "assets/materials/polyhaven-metal-rusty_metal_05/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-rusty_metal_05/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-rusty_metal_05/arm.webp",
    "ao": "assets/materials/polyhaven-metal-rusty_metal_05/ao.webp",
    "height": "assets/materials/polyhaven-metal-rusty_metal_05/height.webp"
  },
  "description": "Free 16K rusty metal texture: rough, corroded steel sheet with heavy orange-brown rust, pitting and blue-green oxidation - perfect for aged industrial props. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 3.1 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rusty_metal_05",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_05/rusty_metal_05_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 3.1 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-rusty_metal_05/rusty_metal_05_2k.zip"
    }
  ],
  "subcategories": [
    "Flat Sheet",
    "Metal"
  ],
  "tags": [
    "rough",
    "rusted",
    "metal sheet",
    "metal",
    "sheet metal",
    "corroded",
    "corroded metal sheet",
    "corroded surface",
    "rust",
    "oxidized metal",
    "steel sheeting",
    "rusty metal",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-container_side",
  "name": "Container Side",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-container_side/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-container_side/base.webp",
    "normal": "assets/materials/polyhaven-metal-container_side/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-container_side/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-container_side/arm.webp",
    "ao": "assets/materials/polyhaven-metal-container_side/ao.webp",
    "height": "assets/materials/polyhaven-metal-container_side/height.webp"
  },
  "description": "Free 8K texture of green corrugated metal container side, worn, chipped paint with subtle dents, scratches and light grime on an industrial, battered surface. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.5 MB · 2K ZIP 2.3 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/container_side",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-container_side/container_side_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 2.3 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-container_side/container_side_2k.zip"
    }
  ],
  "subcategories": [
    "Container Panels",
    "Metal"
  ],
  "tags": [
    "damaged",
    "worn",
    "metal",
    "container",
    "shipping container",
    "battered",
    "green",
    "industrial",
    "transport container",
    "freight container",
    "corrugated",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-metal-worn_shutter",
  "name": "Worn Shutter",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-metal-worn_shutter/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-metal-worn_shutter/base.webp",
    "normal": "assets/materials/polyhaven-metal-worn_shutter/normal.webp",
    "roughness": "assets/materials/polyhaven-metal-worn_shutter/arm.webp",
    "metallic": "assets/materials/polyhaven-metal-worn_shutter/arm.webp",
    "ao": "assets/materials/polyhaven-metal-worn_shutter/ao.webp",
    "height": "assets/materials/polyhaven-metal-worn_shutter/height.webp"
  },
  "description": "Free 8K texture of a weathered corrugated metal shutter with dark matte paint, fine scratches, edge wear and grime collected in the grooves. The local Material Lab preview uses optimized WebP maps. Download complete 1K or 2K PBR packages from GeneArt. Original asset licensed CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 2.8 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/worn_shutter",
  "resolutions": [
    {
      "label": "1K",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-worn_shutter/worn_shutter_1k.zip"
    },
    {
      "label": "2K",
      "size": "2048 × 2048 PBR maps · 2.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-metal-worn_shutter/worn_shutter_2k.zip"
    }
  ],
  "subcategories": [
    "Shutters & Doors",
    "Metal"
  ],
  "tags": [
    "weathered",
    "metal sheet",
    "metal",
    "shutter",
    "corrugated",
    "metal shutter",
    "corrugation",
    "Metal",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-asphalt_02",
  "name": "Asphalt 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-asphalt_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-asphalt_02/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-asphalt_02/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-asphalt_02/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-asphalt_02/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-asphalt_02/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-asphalt_02/height.webp"
  },
  "description": "Free 8K texture of weathered grey asphalt: gritty coarse aggregate, subtle tar cracks, rough matte surface with uneven wear. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 2.4 MB · 2K ZIP 9.8 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/asphalt_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 2.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-asphalt_02/asphalt_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 9.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-asphalt_02/asphalt_02_2k.zip"
    }
  ],
  "subcategories": [
    "Asphalt & Bitumen",
    "Cracked Asphalt"
  ],
  "tags": [
    "asphalt",
    "cracked",
    "flat",
    "road",
    "asphalt road",
    "tarmac road",
    "gritty",
    "weathered",
    "grey",
    "cracking",
    "tar",
    "cracks",
    "Asphalt & Bitumen",
    "Cracked Asphalt",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-red_brick",
  "name": "Red Brick",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-red_brick/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-red_brick/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-red_brick/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-red_brick/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-red_brick/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-red_brick/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-red_brick/height.webp"
  },
  "description": "Free 16K texture of red brick wall with rough, weathered surfaces, varied warm tones and recessed grey mortar, strong surface detail and subtle chipped edges. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.5 MB · 2K ZIP 5.9 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/red_brick",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-red_brick/red_brick_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 5.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-red_brick/red_brick_2k.zip"
    }
  ],
  "subcategories": [
    "Brick & Block",
    "Running-Bond"
  ],
  "tags": [
    "brick",
    "bricks",
    "wall",
    "red brick",
    "brick wall",
    "rough",
    "exterior",
    "Brick & Block",
    "Running-Bond",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-tiled_floor_001",
  "name": "Tiled Floor 001",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-tiled_floor_001/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-tiled_floor_001/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-tiled_floor_001/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-tiled_floor_001/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-tiled_floor_001/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-tiled_floor_001/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-tiled_floor_001/height.webp"
  },
  "description": "Free 8K material of large square ceramic tiles with warm brown tones, smooth but slightly uneven faces, thin recessed grout lines and subtle wear with fine micro-roughness. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 3.6 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/tiled_floor_001",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-tiled_floor_001/tiled_floor_001_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 3.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-tiled_floor_001/tiled_floor_001_2k.zip"
    }
  ],
  "subcategories": [
    "Ceramic",
    "Glossy Glazed"
  ],
  "tags": [
    "tiles",
    "clean",
    "uneven",
    "smooth",
    "square",
    "large",
    "Ceramic",
    "Glossy Glazed",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-concrete_floor_worn_001",
  "name": "Concrete Floor Worn 001",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/height.webp"
  },
  "description": "Free 16K concrete floor texture, worn grey slab with fine scratches, chips, stains and subtle roughness and discoloration. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.7 MB · 2K ZIP 3.8 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva & Rico Cilliers · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/concrete_floor_worn_001",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/concrete_floor_worn_001_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 3.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-concrete_floor_worn_001/concrete_floor_worn_001_2k.zip"
    }
  ],
  "subcategories": [
    "Concrete",
    "Bare Cast"
  ],
  "tags": [
    "worn",
    "old",
    "plain",
    "grey",
    "weathered",
    "bare",
    "discolored",
    "Concrete",
    "Bare Cast",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-rocky_terrain_02",
  "name": "Rocky Terrain 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-rocky_terrain_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-rocky_terrain_02/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-rocky_terrain_02/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-rocky_terrain_02/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-rocky_terrain_02/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-rocky_terrain_02/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-rocky_terrain_02/height.webp"
  },
  "description": "Free, 8K terrain texture of uneven grassy ground with scattered rocks and boulder clusters, subtle height variation and soil patches GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.1 MB · 2K ZIP 4.5 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rocky_terrain_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.1 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-rocky_terrain_02/rocky_terrain_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 4.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-rocky_terrain_02/rocky_terrain_02_2k.zip"
    }
  ],
  "subcategories": [
    "Ground & Terrain",
    "Rocky Landscape"
  ],
  "tags": [
    "rocky",
    "terrain",
    "uneven terrain",
    "grass",
    "drone",
    "landscape",
    "nature",
    "boulders",
    "wilderness",
    "scenic",
    "mountain",
    "landform",
    "natural landscape",
    "Ground & Terrain",
    "Rocky Landscape",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-thatch_roof_angled",
  "name": "Thatch Roof Angled",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-thatch_roof_angled/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-thatch_roof_angled/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-thatch_roof_angled/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-thatch_roof_angled/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-thatch_roof_angled/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-thatch_roof_angled/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-thatch_roof_angled/height.webp"
  },
  "description": "Free 8K texture: weathered thatch roof material with dense vertical reed bundles, rough fibrous straw, deep creases and subtle dry, aged color variation. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 2.0 MB · 2K ZIP 7.2 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/thatch_roof_angled",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 2.0 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-thatch_roof_angled/thatch_roof_angled_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 7.2 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-thatch_roof_angled/thatch_roof_angled_2k.zip"
    }
  ],
  "subcategories": [
    "Organic",
    "Thatched Roofing"
  ],
  "tags": [
    "rough",
    "thatch",
    "reed",
    "roof",
    "roofing",
    "structure",
    "structural",
    "weathered",
    "straw",
    "grass",
    "hut",
    "medieval",
    "village",
    "house",
    "hay",
    "Organic",
    "Thatched Roofing",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-decrepit_wallpaper",
  "name": "Decrepit Wallpaper",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/height.webp"
  },
  "description": "Free 8K texture of decrepit wallpaper with flaking, peeling, scratched and discolored surface, grime streaks and subtle cracks, worn, grungy wall material. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 3.6 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/decrepit_wallpaper",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/decrepit_wallpaper_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 3.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-decrepit_wallpaper/decrepit_wallpaper_2k.zip"
    }
  ],
  "subcategories": [
    "Paper & Card",
    "Peeling & Distressed Wallpaper"
  ],
  "tags": [
    "weathered",
    "wall",
    "discolored",
    "peeling",
    "scratched",
    "wallpaper",
    "dilapidated",
    "worn",
    "grungy",
    "flaking",
    "distressed",
    "dirty",
    "Paper & Card",
    "Peeling & Distressed Wallpaper",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-rubber_tiles",
  "name": "Rubber Tiles",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-rubber_tiles/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-rubber_tiles/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-rubber_tiles/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-rubber_tiles/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-rubber_tiles/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-rubber_tiles/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-rubber_tiles/height.webp"
  },
  "description": "Free 16K rubber tile texture - smooth dark matte tiles with shallow seams, dense waterproof surface with subtle scuffs and stains. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.4 MB · 2K ZIP 2.2 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rubber_tiles",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-rubber_tiles/rubber_tiles_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 2.2 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-rubber_tiles/rubber_tiles_2k.zip"
    }
  ],
  "subcategories": [
    "Plastic & Rubber",
    "Rubber Flooring"
  ],
  "tags": [
    "tiles",
    "smooth",
    "rubber",
    "durable flooring",
    "waterproof tiles",
    "gym floor",
    "gym",
    "square",
    "Plastic & Rubber",
    "Rubber Flooring",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-coast_sand_rocks_02",
  "name": "Coast Sand Rocks 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/height.webp"
  },
  "description": "Free 8K texture of weathered coastal sand-rock: rough, uneven rock faces with scattered stones, brown sandy soil and patchy green moss coverage. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.8 MB · 2K ZIP 6.7 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/coast_sand_rocks_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/coast_sand_rocks_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 6.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-coast_sand_rocks_02/coast_sand_rocks_02_2k.zip"
    }
  ],
  "subcategories": [
    "Stone",
    "Coastal Rock"
  ],
  "tags": [
    "grass",
    "rock face",
    "rock",
    "moss",
    "rough",
    "uneven",
    "weathered",
    "stones",
    "cliff",
    "ground",
    "seaside",
    "coastal",
    "Stone",
    "Coastal Rock",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-plywood",
  "name": "Plywood",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-plywood/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-plywood/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-plywood/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-plywood/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-plywood/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-plywood/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-plywood/height.webp"
  },
  "description": "Free 8K plywood texture, light warm-brown with smooth, even, continuous linear grain and a flat, low-sheen raw wood surface. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.5 MB · 2K ZIP 6.7 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/plywood",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-plywood/plywood_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 6.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-plywood/plywood_2k.zip"
    }
  ],
  "subcategories": [
    "Wood",
    "Plywood"
  ],
  "tags": [
    "clean",
    "even",
    "smooth",
    "flat",
    "continuous",
    "consistent",
    "Wood",
    "Plywood",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-aerial_asphalt_01",
  "name": "Aerial Asphalt 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/height.webp"
  },
  "description": "Free 8K asphalt texture of a flat, worn road with subtle cracks, faint tire marks and gritty surface - ideal for aerial, outdoor, road and floor scenes. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.4 MB · 2K ZIP 6.5 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/aerial_asphalt_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/aerial_asphalt_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 6.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-aerial_asphalt_01/aerial_asphalt_01_2k.zip"
    }
  ],
  "subcategories": [
    "Asphalt & Bitumen",
    "Worn Road Surface"
  ],
  "tags": [
    "road",
    "flat",
    "cracked",
    "Asphalt & Bitumen",
    "Worn Road Surface",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-red_brick_03",
  "name": "Red Brick 03",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-red_brick_03/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-red_brick_03/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-red_brick_03/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-red_brick_03/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-red_brick_03/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-red_brick_03/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-red_brick_03/height.webp"
  },
  "description": "Free 8K red brick texture with weathered industrial bricks, rough matte surface, defined mortar joints, slight soot and brownish color variation. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.7 MB · 2K ZIP 7.1 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/red_brick_03",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-red_brick_03/red_brick_03_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 7.1 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-red_brick_03/red_brick_03_2k.zip"
    }
  ],
  "subcategories": [
    "Brick & Block",
    "Running-Bond"
  ],
  "tags": [
    "red",
    "industrial",
    "factory",
    "brown",
    "Brick & Block",
    "Running-Bond",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-floor_tiles_08",
  "name": "Floor Tiles 08",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-floor_tiles_08/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-floor_tiles_08/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-floor_tiles_08/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-floor_tiles_08/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-floor_tiles_08/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-floor_tiles_08/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-floor_tiles_08/height.webp"
  },
  "description": "Free 8K texture of beige ceramic square tiles in a regular grid, matte finish with subtle wear, shallow grout lines, tiny chips and fine surface roughness. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.7 MB · 2K ZIP 3.5 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/floor_tiles_08",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-floor_tiles_08/floor_tiles_08_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 3.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-floor_tiles_08/floor_tiles_08_2k.zip"
    }
  ],
  "subcategories": [
    "Ceramic",
    "Quarry & Unglazed"
  ],
  "tags": [
    "tiles",
    "square",
    "ceramic",
    "regular",
    "grid",
    "beige",
    "Ceramic",
    "Quarry & Unglazed",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-beige_wall_001",
  "name": "Beige Wall 001",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-beige_wall_001/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-beige_wall_001/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-beige_wall_001/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-beige_wall_001/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-beige_wall_001/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-beige_wall_001/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-beige_wall_001/height.webp"
  },
  "description": "Free 16K texture of smooth beige painted plaster with subtle grain and a matte finish, showing soft color variation and surface blemishes. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.6 MB · 2K ZIP 3.0 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva & Rico Cilliers · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/beige_wall_001",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.6 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-beige_wall_001/beige_wall_001_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 3.0 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-beige_wall_001/beige_wall_001_2k.zip"
    }
  ],
  "subcategories": [
    "Concrete",
    "Painted Plaster"
  ],
  "tags": [
    "beige",
    "painted",
    "smooth",
    "suburb",
    "house",
    "home",
    "Concrete",
    "Painted Plaster",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-forest_leaves_02",
  "name": "Forest Leaves 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-forest_leaves_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-forest_leaves_02/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-forest_leaves_02/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-forest_leaves_02/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-forest_leaves_02/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-forest_leaves_02/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-forest_leaves_02/height.webp"
  },
  "description": "Free 8K texture of a mossy forest floor: lumpy moss patches, fallen leaves, twigs and organic debris with a rough, high-detail surface. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 2.4 MB · 2K ZIP 8.9 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/forest_leaves_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 2.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-forest_leaves_02/forest_leaves_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 8.9 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-forest_leaves_02/forest_leaves_02_2k.zip"
    }
  ],
  "subcategories": [
    "Ground & Terrain",
    "Mossy Ground"
  ],
  "tags": [
    "moss",
    "sticks",
    "leaves",
    "twigs",
    "autumn",
    "mossy",
    "mosscovered",
    "mossy patches",
    "forest floor",
    "fallen leaves",
    "leaf litter",
    "organic",
    "plant debris",
    "Ground & Terrain",
    "Mossy Ground",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-reed_roof_04",
  "name": "Reed Roof 04",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-reed_roof_04/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-reed_roof_04/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-reed_roof_04/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-reed_roof_04/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-reed_roof_04/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-reed_roof_04/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-reed_roof_04/height.webp"
  },
  "description": "Free 8K texture of weathered reed thatch - dense, rough straw bundles with fibrous surface, muted brown tones and subtle mossy highlights. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 2.4 MB · 2K ZIP 8.7 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/reed_roof_04",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 2.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-reed_roof_04/reed_roof_04_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 8.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-reed_roof_04/reed_roof_04_2k.zip"
    }
  ],
  "subcategories": [
    "Organic",
    "Thatched Roofing"
  ],
  "tags": [
    "reed",
    "rough",
    "village",
    "thatch",
    "hay",
    "straw",
    "hut",
    "medieval",
    "Organic",
    "Thatched Roofing",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-polystyrene",
  "name": "Polystyrene",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-polystyrene/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-polystyrene/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-polystyrene/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-polystyrene/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-polystyrene/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-polystyrene/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-polystyrene/height.webp"
  },
  "description": "Free 8K texture of worn white polystyrene foam: flat, slightly discolored, scratched and pitted with subtle seams, scuffs and a rough bead-like surface. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 1.7 MB · 2K ZIP 6.5 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dario Barresi & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/polystyrene",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 1.7 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-polystyrene/polystyrene_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 6.5 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-polystyrene/polystyrene_2k.zip"
    }
  ],
  "subcategories": [
    "Plastic & Rubber",
    "Foam"
  ],
  "tags": [
    "damaged",
    "discolored",
    "worn",
    "white",
    "scratched",
    "flat",
    "Plastic & Rubber",
    "Foam",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-aerial_rocks_02",
  "name": "Aerial Rocks 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-aerial_rocks_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-aerial_rocks_02/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-aerial_rocks_02/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-aerial_rocks_02/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-aerial_rocks_02/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-aerial_rocks_02/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-aerial_rocks_02/height.webp"
  },
  "description": "Free 8K texture of rough weathered cliff rock, showing coarse stone faces, deep fractures and patches of green moss. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 2.0 MB · 2K ZIP 7.4 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/aerial_rocks_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 2.0 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-aerial_rocks_02/aerial_rocks_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 7.4 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-aerial_rocks_02/aerial_rocks_02_2k.zip"
    }
  ],
  "subcategories": [
    "Stone",
    "Rough Rock Faces"
  ],
  "tags": [
    "rocks",
    "rough",
    "moss",
    "cliff",
    "rock face",
    "cave",
    "Stone",
    "Rough Rock Faces",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-laminate_floor_02",
  "name": "Laminate Floor 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-laminate_floor_02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-laminate_floor_02/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-laminate_floor_02/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-laminate_floor_02/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-laminate_floor_02/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-laminate_floor_02/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-laminate_floor_02/height.webp"
  },
  "description": "Free 8K laminate floor texture. Smooth, even brown wood-plank material with subtle grain, light satin sheen and fine seams, clean indoor appearance. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 0.8 MB · 2K ZIP 4.3 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dario Barresi & Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/laminate_floor_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 0.8 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-laminate_floor_02/laminate_floor_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 4.3 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-laminate_floor_02/laminate_floor_02_2k.zip"
    }
  ],
  "subcategories": [
    "Wood",
    "Laminate"
  ],
  "tags": [
    "even",
    "flat",
    "wooden",
    "floor",
    "laminate",
    "smooth",
    "tiles",
    "brown",
    "wood",
    "planks",
    "Wood",
    "Laminate",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-new-texture-asphalt_01",
  "name": "Asphalt 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-new-texture-asphalt_01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-new-texture-asphalt_01/base.webp",
    "normal": "assets/materials/polyhaven-new-texture-asphalt_01/normal.webp",
    "roughness": "assets/materials/polyhaven-new-texture-asphalt_01/arm.webp",
    "metallic": "assets/materials/polyhaven-new-texture-asphalt_01/arm.webp",
    "ao": "assets/materials/polyhaven-new-texture-asphalt_01/ao.webp",
    "height": "assets/materials/polyhaven-new-texture-asphalt_01/height.webp"
  },
  "description": "Free 8K asphalt texture: worn, dirty road surface with a coarse, rough aggregate, compacted bumps and subtle grime discoloration. GeneArt hosts optimized WebP Material Lab previews and local 1K / 2K PBR packages. CC0 1.0 Universal. Powered by Poly Haven.",
  "format": "WebP preview maps · JPEG PBR ZIP",
  "fileSize": "1K ZIP 2.1 MB · 2K ZIP 8.0 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dario Barresi & Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/asphalt_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 PBR maps · 2.1 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-asphalt_01/asphalt_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 PBR maps · 8.0 MB ZIP",
      "kind": "file",
      "url": "assets/materials/polyhaven-new-texture-asphalt_01/asphalt_01_2k.zip"
    }
  ],
  "subcategories": [
    "Asphalt & Bitumen",
    "Worn Road Surface"
  ],
  "tags": [
    "rough",
    "dirty",
    "asphalt",
    "road",
    "worn",
    "Asphalt & Bitumen",
    "Worn Road Surface",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {id:'clean-asphalt',name:'Clean Asphalt',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/texture_image_preview/Clean%20Asphalt%20PREVIEW/clean_asphalt_diff_1k.webp',materialMaps:{base:'assets/texture_image_preview/Clean%20Asphalt%20PREVIEW/clean_asphalt_diff_1k.webp',roughness:'assets/texture_image_preview/Clean%20Asphalt%20PREVIEW/clean_asphalt_arm_1k.webp',metallic:'assets/texture_image_preview/Clean%20Asphalt%20PREVIEW/clean_asphalt_arm_1k.webp',ao:'assets/texture_image_preview/Clean%20Asphalt%20PREVIEW/clean_asphalt_ao_1k.webp',height:'assets/texture_image_preview/Clean%20Asphalt%20PREVIEW/clean_asphalt_disp_1k.webp'},description:'Clean Asphalt PBR surface material. Inspect the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab preview.',format:'PNG / JPG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=1ZluEdhGr9JTFFou5Vimb_q4r0BbvP9zA&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1-PEfBgrUoQRS1-Hwh5HH9MoAkhr4c4Bn&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['asphalt','road','concrete','PBR'],featured:true,date:'2026-12-07',downloads:[]},
  {id:'asphalt-02',name:'Asphalt_02',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/asphalt_02_1k/asphalt_02_diff_1k.webp',materialMaps:{base:'assets/asphalt_02_1k/asphalt_02_diff_1k.webp',roughness:'assets/asphalt_02_1k/asphalt_02_arm_1k.webp',metallic:'assets/asphalt_02_1k/asphalt_02_arm_1k.webp',ao:'assets/asphalt_02_1k/asphalt_02_ao_1k.webp',height:'assets/asphalt_02_1k/asphalt_02_disp_1k.webp'},description:'Asphalt_02 PBR surface material. Inspect the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab preview.',format:'PNG / JPG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=12S5C-pyFPP81_IIQD0P76ggVzE6iUS6R&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1MCw3uA6UiRDTrBLScPytYaegc__7u1mv&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['asphalt','road','surface','PBR'],featured:false,date:'2026-12-08',downloads:[]},
  {id:'asphalt-06',name:'asphalt_06',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/asphalt_06/asphalt_06_diff_1k.webp',materialMaps:{base:'assets/asphalt_06/asphalt_06_diff_1k.webp',roughness:'assets/asphalt_06/asphalt_06_arm_1k.webp',metallic:'assets/asphalt_06/asphalt_06_arm_1k.webp',ao:'assets/asphalt_06/asphalt_06_ao_1k.webp',height:'assets/asphalt_06/asphalt_06_disp_1k.webp'},description:'asphalt_06 PBR surface material. Inspect the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab preview.',format:'PNG / JPG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=1f3QWt1NKrBmc-J9IIlLL9gtTmybCrOj2&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1RxocjZDDOUr4kRaE8xoWxU01EYIQ-IeO&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['asphalt','road','surface','PBR'],featured:false,date:'2026-12-08',downloads:[]},

  {id:'road-damaged-clean',name:'road_damaged_clean',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/road_damaged_clean/road_damaged_clean_diff_1k.webp',materialMaps:{base:'assets/road_damaged_clean/road_damaged_clean_diff_1k.webp',roughness:'assets/road_damaged_clean/road_damaged_clean_arm_1k.webp',metallic:'assets/road_damaged_clean/road_damaged_clean_arm_1k.webp',ao:'assets/road_damaged_clean/road_damaged_clean_ao_1k.webp',height:'assets/road_damaged_clean/road_damaged_clean_disp_1k.webp'},description:'road_damaged_clean PBR road surface material. Inspect the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab preview.',format:'PNG / JPG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=1RKeZt0GGV3QpnRfrPyQsFGI8rjt4wh1b&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1p-5yumizTAC9BHzlVd_yeemPWGd8bg-T&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['road','damaged','asphalt','surface','PBR'],featured:false,date:'2026-12-08',downloads:[]},


  {id:'aerial-asphalt-01',name:'aerial_asphalt_01',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/aerial_asphalt_01/aerial_asphalt_01_diff_1k.webp',materialMaps:{base:'assets/aerial_asphalt_01/aerial_asphalt_01_diff_1k.webp',roughness:'assets/aerial_asphalt_01/aerial_asphalt_01_arm_1k.webp',metallic:'assets/aerial_asphalt_01/aerial_asphalt_01_arm_1k.webp',ao:'assets/aerial_asphalt_01/aerial_asphalt_01_ao_1k.webp',height:'assets/aerial_asphalt_01/aerial_asphalt_01_disp_1k.webp'},description:'aerial_asphalt_01 PBR road surface material. Inspect the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab preview.',format:'PNG / JPG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=1IaymqLqBrUg5aBsvhvxURhWEeC0Tvd75&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1iW7XHVYDm8AvMt0So-WRIeIbVhzMi-VN&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['aerial','asphalt','road','surface','PBR'],featured:false,date:'2026-12-08',downloads:[]},
  {id:'asphalt-01',name:'asphalt_01',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/asphalt_01/asphalt_01_diff_1k.webp',materialMaps:{base:'assets/asphalt_01/asphalt_01_diff_1k.webp',roughness:'assets/asphalt_01/asphalt_01_arm_1k.webp',metallic:'assets/asphalt_01/asphalt_01_arm_1k.webp',ao:'assets/asphalt_01/asphalt_01_ao_1k.webp',height:'assets/asphalt_01/asphalt_01_disp_1k.webp'},description:'asphalt_01 PBR asphalt surface material. Inspect the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab preview.',format:'PNG / JPG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0 1.0 Universal',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=1eueYa8RwGw3j5obQOy7kfAglgeD48pxy&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1-T01xNP0ulMLhIB7hKQ-zMkeISUXAn1r&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['asphalt','road','surface','PBR'],featured:false,date:'2026-12-08',downloads:[]},

  
  {id:'worn-asphalt',name:'worn_asphalt',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/worn_asphalt/worn_asphalt_diff_1k.webp',materialMaps:{base:'assets/worn_asphalt/worn_asphalt_diff_1k.webp',roughness:'assets/worn_asphalt/worn_asphalt_arm_1k.webp',metallic:'assets/worn_asphalt/worn_asphalt_arm_1k.webp',ao:'assets/worn_asphalt/worn_asphalt_ao_1k.webp',height:'assets/worn_asphalt/worn_asphalt_disp_1k.webp'},description:'worn_asphalt PBR road surface texture. Preview the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab.',format:'PNG',fileSize:'1K and 2K texture packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',kind:'file',url:'https://drive.usercontent.google.com/download?id=1cVo-POf5douFdwAZ9JiGtu1QTWrU5-Ar&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',kind:'file',url:'https://drive.usercontent.google.com/download?id=1pF-yvaxHcu-GKkDTROz5kEb2UorNdNo8&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['worn','asphalt','road','surface','PBR'],featured:true,date:'2026-12-08',downloads:[]},
  {id:'bitumen',name:'bitumen',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/bitumen/bitumen_diff_1k.webp',materialMaps:{base:'assets/bitumen/bitumen_diff_1k.webp',roughness:'assets/bitumen/bitumen_arm_1k.webp',metallic:'assets/bitumen/bitumen_arm_1k.webp',ao:'assets/bitumen/bitumen_ao_1k.webp',height:'assets/bitumen/bitumen_disp_1k.webp'},description:'bitumen PBR surface texture. Preview the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab.',format:'PNG',fileSize:'1K and 2K texture files linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',url:'https://drive.usercontent.google.com/download?id=1NgRwNe4LUsa1AIFelQvQiA-PsjMy8feV&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',url:'https://drive.usercontent.google.com/download?id=1F7AJI1WWb0xkzEuf7ba1xeiRUn-Yhmts&export=download&confirm=t'}],subcategories:['Bitumen'],tags:['bitumen','asphalt','road','surface','PBR'],featured:true,date:'2026-12-08',downloads:[]},
  {id:'asphalt-floor',name:'asphalt_floor',category:'Textures & Materials',type:'3d',price:'Free',image:'assets/asphalt_floor/asphalt_floor_diff_1k.webp',materialMaps:{base:'assets/asphalt_floor/asphalt_floor_diff_1k.webp',roughness:'assets/asphalt_floor/asphalt_floor_arm_1k.webp',metallic:'assets/asphalt_floor/asphalt_floor_arm_1k.webp',ao:'assets/asphalt_floor/asphalt_floor_ao_1k.webp',height:'assets/asphalt_floor/asphalt_floor_disp_1k.webp'},description:'asphalt_floor PBR floor surface texture. Preview the uploaded 1K diffuse, packed ARM, ambient occlusion and displacement maps in the Material Lab.',format:'PNG',fileSize:'1K and 2K ZIP packages linked',compatibility:'Blender · Unreal Engine · Unity',platforms:[{name:'Blender',icon:'B'},{name:'Unreal Engine',icon:'U'},{name:'Unity',icon:'◈'}],license:'CC0',creatorName:'Creator',creatorUrl:'',resolutions:[{label:'1K',size:'1024 × 1024',kind:'file',url:'https://drive.usercontent.google.com/download?id=15KyhuxD1oNoFLC_fw7xO0Ml_e4rM7-Vd&export=download&confirm=t'},{label:'2K',size:'2048 × 2048',kind:'file',url:'https://drive.usercontent.google.com/download?id=1QErk0_nyRm9Og9zr6AMIbMH5fdgvRtyr&export=download&confirm=t'}],subcategories:['Asphalt'],tags:['asphalt','floor','surface','PBR'],featured:true,date:'2026-12-08',downloads:[]},
  {
  "id": "polyhaven-environment-forest-ground-01",
  "name": "Forest Ground 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/forest-ground-01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/forest-ground-01/forrest_ground_01_diff_1k.jpg",
    "normal": "assets/materials/environment/forest-ground-01/forrest_ground_01_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/forest-ground-01/forrest_ground_01_arm_1k.jpg",
    "metallic": "assets/materials/environment/forest-ground-01/forrest_ground_01_arm_1k.jpg",
    "ao": "assets/materials/environment/forest-ground-01/forrest_ground_01_ao_1k.jpg",
    "height": "assets/materials/environment/forest-ground-01/forrest_ground_01_disp_1k.jpg"
  },
  "description": "Free 8K texture of forest floor with dry grass, leaf litter, scattered twigs and mossy soil, detailed surface relief and natural earthy tones. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.38 MB · 2K ZIP · 12.69 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/forrest_ground_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/forest-ground-01/forrest_ground_01_1k.zip",
      "downloadName": "forrest_ground_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/forest-ground-01/forrest_ground_01_2k.zip",
      "downloadName": "forrest_ground_01_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Forest Floor"
  ],
  "tags": [
    "grass",
    "twigs",
    "forest",
    "leaves",
    "sticks",
    "foliage",
    "dead grass",
    "plant litter",
    "underbrush",
    "underbrush",
    "organic",
    "dry grass",
    "dry leaves",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-forest-ground-04",
  "name": "Forest Ground 04",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/forest-ground-04/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/forest-ground-04/forest_ground_04_diff_1k.jpg",
    "normal": "assets/materials/environment/forest-ground-04/forest_ground_04_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/forest-ground-04/forest_ground_04_arm_1k.jpg",
    "metallic": "assets/materials/environment/forest-ground-04/forest_ground_04_arm_1k.jpg",
    "ao": "assets/materials/environment/forest-ground-04/forest_ground_04_ao_1k.jpg",
    "height": "assets/materials/environment/forest-ground-04/forest_ground_04_disp_1k.jpg"
  },
  "description": "Free 8K texture of dry brown forest ground - rough, uneven dirt with scattered stones and gravel, high-detail rocky surface. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.16 MB · 2K ZIP · 16.04 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel & Rico Cilliers · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/forest_ground_04",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/forest-ground-04/forest_ground_04_1k.zip",
      "downloadName": "forest_ground_04_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/forest-ground-04/forest_ground_04_2k.zip",
      "downloadName": "forest_ground_04_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Forest Floor"
  ],
  "tags": [
    "rough",
    "uneven",
    "stones",
    "ground",
    "forest",
    "dry",
    "brown",
    "gravel",
    "rock",
    "debris",
    "nature",
    "dirt",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-leaves-forest-ground",
  "name": "Leaves Forest Ground",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/leaves-forest-ground/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_diff_1k.jpg",
    "normal": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_arm_1k.jpg",
    "metallic": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_arm_1k.jpg",
    "ao": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_ao_1k.jpg",
    "height": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_disp_1k.jpg"
  },
  "description": "Free 8K texture of dense autumn leaf litter: layered brown, yellow and green leaves, twigs and soil with rough, highly detailed surface and natural depth. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.74 MB · 2K ZIP · 17.24 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dario Barresi & Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/leaves_forest_ground",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_1k.zip",
      "downloadName": "leaves_forest_ground_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/leaves-forest-ground/leaves_forest_ground_2k.zip",
      "downloadName": "leaves_forest_ground_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Leaf Litter"
  ],
  "tags": [
    "dirt",
    "forest",
    "leaves",
    "twigs",
    "yellow",
    "green",
    "sticks",
    "autumn",
    "nature",
    "brown",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-brown-mud-leaves-01",
  "name": "Brown Mud Leaves 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/brown-mud-leaves-01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_diff_1k.jpg",
    "normal": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_arm_1k.jpg",
    "metallic": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_arm_1k.jpg",
    "ao": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_ao_1k.jpg",
    "height": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_disp_1k.jpg"
  },
  "description": "Free 8K texture of brown muddy ground with scattered leaves, moss patches, small pebbles and a damp, rough surface with fine organic detail. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.99 MB · 2K ZIP · 18.56 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/brown_mud_leaves_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_1k.zip",
      "downloadName": "brown_mud_leaves_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/brown-mud-leaves-01/brown_mud_leaves_01_2k.zip",
      "downloadName": "brown_mud_leaves_01_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Soil & Mud"
  ],
  "tags": [
    "grass",
    "mud",
    "moss",
    "stones",
    "orange",
    "forest",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-farm-furrows",
  "name": "Farm Furrows",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/farm-furrows/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/farm-furrows/farm_furrows_diff_1k.jpg",
    "normal": "assets/materials/environment/farm-furrows/farm_furrows_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/farm-furrows/farm_furrows_arm_1k.jpg",
    "metallic": "assets/materials/environment/farm-furrows/farm_furrows_arm_1k.jpg",
    "ao": "assets/materials/environment/farm-furrows/farm_furrows_ao_1k.jpg",
    "height": "assets/materials/environment/farm-furrows/farm_furrows_disp_1k.jpg"
  },
  "description": "Free 8K texture of plowed farm soil with deep ridged furrows, damp brown earth, rough clods and scattered straw bits, rich micro detail and subtle sheen. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.75 MB · 2K ZIP · 14.37 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/farm_furrows",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/farm-furrows/farm_furrows_1k.zip",
      "downloadName": "farm_furrows_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/farm-furrows/farm_furrows_2k.zip",
      "downloadName": "farm_furrows_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Soil & Mud"
  ],
  "tags": [
    "rough",
    "uneven",
    "dirt",
    "dirty",
    "dirt soil",
    "soil",
    "farm",
    "sticks",
    "twigs",
    "small twigs",
    "ploughed",
    "furrows",
    "rutted",
    "earthy",
    "cloddy",
    "compacted earth",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-leafy-grass",
  "name": "Leafy Grass",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/leafy-grass/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/leafy-grass/leafy_grass_diff_1k.jpg",
    "normal": "assets/materials/environment/leafy-grass/leafy_grass_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/leafy-grass/leafy_grass_arm_1k.jpg",
    "metallic": "assets/materials/environment/leafy-grass/leafy_grass_arm_1k.jpg",
    "ao": "assets/materials/environment/leafy-grass/leafy_grass_ao_1k.jpg",
    "height": "assets/materials/environment/leafy-grass/leafy_grass_disp_1k.jpg"
  },
  "description": "Free 8K leafy grass texture: trampled green blades with scattered brown leaves and twigs, low-relief rough soil surface with a natural matte finish. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 5.19 MB · 2K ZIP · 20.54 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/leafy_grass",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/leafy-grass/leafy_grass_1k.zip",
      "downloadName": "leafy_grass_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/leafy-grass/leafy_grass_2k.zip",
      "downloadName": "leafy_grass_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Grass & Vegetation"
  ],
  "tags": [
    "grass",
    "green",
    "nature",
    "ground",
    "foliage",
    "leaves",
    "plants",
    "outdoors",
    "twigs",
    "sticks",
    "trampled",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-grass-ground",
  "name": "Grass Ground",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/grass-ground/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/grass-ground/grass_ground_diff_1k.jpg",
    "normal": "assets/materials/environment/grass-ground/grass_ground_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/grass-ground/grass_ground_arm_1k.jpg",
    "metallic": "assets/materials/environment/grass-ground/grass_ground_arm_1k.jpg",
    "ao": "assets/materials/environment/grass-ground/grass_ground_ao_1k.jpg",
    "height": "assets/materials/environment/grass-ground/grass_ground_disp_1k.jpg"
  },
  "description": "Free 16K texture of worn grass on soil, matte and rough, with fine micro-bumps, subtle height, and natural brown-green variation. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.54 MB · 2K ZIP · 19.28 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/grass_ground",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/grass-ground/grass_ground_1k.zip",
      "downloadName": "grass_ground_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/grass-ground/grass_ground_2k.zip",
      "downloadName": "grass_ground_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Grass & Vegetation"
  ],
  "tags": [
    "grass",
    "dry grass",
    "dirt",
    "root",
    "dead grass",
    "turf",
    "dry",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-rocky-trail",
  "name": "Rocky Trail",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/rocky-trail/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/rocky-trail/rocky_trail_diff_1k.jpg",
    "normal": "assets/materials/environment/rocky-trail/rocky_trail_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/rocky-trail/rocky_trail_arm_1k.jpg",
    "metallic": "assets/materials/environment/rocky-trail/rocky_trail_arm_1k.jpg",
    "ao": "assets/materials/environment/rocky-trail/rocky_trail_ao_1k.jpg",
    "height": "assets/materials/environment/rocky-trail/rocky_trail_disp_1k.jpg"
  },
  "description": "Free 8K texture of a rough, uneven rocky trail - compacted earth with mixed gravel, chipped stones and weathered rock in warm brown-gray tones, high detail. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.71 MB · 2K ZIP · 17.54 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rocky_trail",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocky-trail/rocky_trail_1k.zip",
      "downloadName": "rocky_trail_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocky-trail/rocky_trail_2k.zip",
      "downloadName": "rocky_trail_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Rocky Paths & Trails"
  ],
  "tags": [
    "rough",
    "uneven",
    "stones",
    "rock",
    "gravel",
    "chipped",
    "rocks",
    "nature",
    "path",
    "broken",
    "cliff",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-rocky-trail-02",
  "name": "Rocky Trail 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/rocky-trail-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/rocky-trail-02/rocky_trail_02_diff_1k.jpg",
    "normal": "assets/materials/environment/rocky-trail-02/rocky_trail_02_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/rocky-trail-02/rocky_trail_02_arm_1k.jpg",
    "metallic": "assets/materials/environment/rocky-trail-02/rocky_trail_02_arm_1k.jpg",
    "ao": "assets/materials/environment/rocky-trail-02/rocky_trail_02_ao_1k.jpg",
    "height": "assets/materials/environment/rocky-trail-02/rocky_trail_02_disp_1k.jpg"
  },
  "description": "Free 16K texture: rugged, dusty rocky trail with mixed gravel and compacted dirt - gritty stones, fine sand and scattered pebbles on a dry, uneven surface. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.66 MB · 2K ZIP · 17.73 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rocky_trail_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocky-trail-02/rocky_trail_02_1k.zip",
      "downloadName": "rocky_trail_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocky-trail-02/rocky_trail_02_2k.zip",
      "downloadName": "rocky_trail_02_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Rocky Paths & Trails"
  ],
  "tags": [
    "stones",
    "earthy",
    "rugged",
    "rough",
    "terrain",
    "gravelly",
    "pathway",
    "gritty",
    "dusty",
    "rocky",
    "outdoors",
    "dirt",
    "rocks",
    "ground",
    "sand",
    "gravel",
    "footprints",
    "dusty",
    "dry",
    "stony",
    "rocky",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-rocky-terrain",
  "name": "Rocky Terrain",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/rocky-terrain/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/rocky-terrain/rocky_terrain_diff_1k.jpg",
    "normal": "assets/materials/environment/rocky-terrain/rocky_terrain_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/rocky-terrain/rocky_terrain_arm_1k.jpg",
    "metallic": "assets/materials/environment/rocky-terrain/rocky_terrain_arm_1k.jpg",
    "ao": "assets/materials/environment/rocky-terrain/rocky_terrain_ao_1k.jpg",
    "height": "assets/materials/environment/rocky-terrain/rocky_terrain_disp_1k.jpg"
  },
  "description": "Free 8K texture of rugged rocky terrain with layered stone slabs, compacted soil and grass patches; detailed uneven terrain CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.28 MB · 2K ZIP · 12.14 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rocky_terrain",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocky-terrain/rocky_terrain_1k.zip",
      "downloadName": "rocky_terrain_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocky-terrain/rocky_terrain_2k.zip",
      "downloadName": "rocky_terrain_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Rocky Ground"
  ],
  "tags": [
    "rock face",
    "rocky",
    "solid rock",
    "nature",
    "grass",
    "terrain",
    "wilderness",
    "uneven terrain",
    "mountain",
    "rugged",
    "landscape",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-rocks-ground-02",
  "name": "Rocks Ground 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/rocks-ground-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/rocks-ground-02/rocks_ground_02_diff_1k.jpg",
    "normal": "assets/materials/environment/rocks-ground-02/rocks_ground_02_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/rocks-ground-02/rocks_ground_02_arm_1k.jpg",
    "metallic": "assets/materials/environment/rocks-ground-02/rocks_ground_02_arm_1k.jpg",
    "ao": "assets/materials/environment/rocks-ground-02/rocks_ground_02_ao_1k.jpg",
    "height": "assets/materials/environment/rocks-ground-02/rocks_ground_02_disp_1k.jpg"
  },
  "description": "Free 8K texture of rocky ground: earthy packed soil with exposed rock, scattered stones, gravel and mud, featuring uneven, highly detailed rough surface. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.18 MB · 2K ZIP · 11.75 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rocks_ground_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocks-ground-02/rocks_ground_02_1k.zip",
      "downloadName": "rocks_ground_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocks-ground-02/rocks_ground_02_2k.zip",
      "downloadName": "rocks_ground_02_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Rocky Ground"
  ],
  "tags": [
    "rough",
    "mud",
    "rock",
    "stones",
    "uneven",
    "rocks",
    "scattered rocks",
    "gravel",
    "dirt",
    "exposed rock",
    "earthy",
    "soil",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-rock-ground",
  "name": "Rock Ground",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/rock-ground/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/rock-ground/rock_ground_diff_1k.jpg",
    "normal": "assets/materials/environment/rock-ground/rock_ground_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/rock-ground/rock_ground_arm_1k.jpg",
    "metallic": "assets/materials/environment/rock-ground/rock_ground_arm_1k.jpg",
    "ao": "assets/materials/environment/rock-ground/rock_ground_ao_1k.jpg",
    "height": "assets/materials/environment/rock-ground/rock_ground_disp_1k.jpg"
  },
  "description": "Free 8K texture of rough, broken rock and gravel ground with varied pebbles, coarse soil and matte, rugged stone surfaces. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.37 MB · 2K ZIP · 12.66 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rock_ground",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/rock-ground/rock_ground_1k.zip",
      "downloadName": "rock_ground_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/rock-ground/rock_ground_2k.zip",
      "downloadName": "rock_ground_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Rocky Ground"
  ],
  "tags": [
    "gravel",
    "rough",
    "broken",
    "rock",
    "ground",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-rocks-ground-01",
  "name": "Rocks Ground 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/rocks-ground-01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/rocks-ground-01/rocks_ground_01_diff_1k.jpg",
    "normal": "assets/materials/environment/rocks-ground-01/rocks_ground_01_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/rocks-ground-01/rocks_ground_01_arm_1k.jpg",
    "metallic": "assets/materials/environment/rocks-ground-01/rocks_ground_01_arm_1k.jpg",
    "ao": "assets/materials/environment/rocks-ground-01/rocks_ground_01_ao_1k.jpg",
    "height": "assets/materials/environment/rocks-ground-01/rocks_ground_01_disp_1k.jpg"
  },
  "description": "Free 8K texture of rough, cracked rocky ground with dense angular stones and gravel. Neutral gray-brown tones, deep cavities and gritty soil between rocks. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 2.93 MB · 2K ZIP · 10.49 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/rocks_ground_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocks-ground-01/rocks_ground_01_1k.zip",
      "downloadName": "rocks_ground_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/rocks-ground-01/rocks_ground_01_2k.zip",
      "downloadName": "rocks_ground_01_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Rocky Ground"
  ],
  "tags": [
    "rough",
    "rock",
    "cracked",
    "stones",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-gravel",
  "name": "Gravel",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/gravel/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/gravel/gravel_diff_1k.jpg",
    "normal": "assets/materials/environment/gravel/gravel_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/gravel/gravel_arm_1k.jpg",
    "metallic": "assets/materials/environment/gravel/gravel_arm_1k.jpg",
    "ao": "assets/materials/environment/gravel/gravel_ao_1k.jpg",
    "height": "assets/materials/environment/gravel/gravel_disp_1k.jpg"
  },
  "description": "Free 8k gravel texture of dark, compacted driveway stones with mixed pebbles, dirt, scattered leaves and bits of plant debris. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.83 MB · 2K ZIP · 17.40 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/gravel",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/gravel/gravel_1k.zip",
      "downloadName": "gravel_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/gravel/gravel_2k.zip",
      "downloadName": "gravel_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Gravel & Pebbles"
  ],
  "tags": [
    "rock",
    "stones",
    "driveway gravel",
    "gravel",
    "gravelly",
    "gravelly ground",
    "stony",
    "scattered leaves",
    "plant debris",
    "dirt",
    "fallen leaves",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-dry-river-pebbles",
  "name": "Dry River Pebbles",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/dry-river-pebbles/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_diff_1k.jpg",
    "normal": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_arm_1k.jpg",
    "metallic": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_arm_1k.jpg",
    "ao": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_ao_1k.jpg",
    "height": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_disp_1k.jpg"
  },
  "description": "Free 8K texture of dry river pebbles: rounded stones and gravel in beige to charcoal tones, dusty matte surface with worn edges and crisp, varied sizes. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.75 MB · 2K ZIP · 13.31 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/dry_river_pebbles",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_1k.zip",
      "downloadName": "dry_river_pebbles_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/dry-river-pebbles/dry_river_pebbles_2k.zip",
      "downloadName": "dry_river_pebbles_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Gravel & Pebbles"
  ],
  "tags": [
    "river",
    "rocks",
    "pebbles",
    "loose stones",
    "loose rocks",
    "rounded rocks",
    "rounded pebbles",
    "debris",
    "riverbed",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-leaf-scattered-gravel",
  "name": "Leaf Scattered Gravel",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/leaf-scattered-gravel/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_diff_1k.jpg",
    "normal": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_arm_1k.jpg",
    "metallic": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_arm_1k.jpg",
    "ao": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_ao_1k.jpg",
    "height": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_disp_1k.jpg"
  },
  "description": "Free 8K texture of leaf-littered gravel: dark stones mixed with dried brown leaves and twigs, damp, rough and uneven surface with rich micro detail. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 4.70 MB · 2K ZIP · 17.18 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/leaf_scattered_gravel",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_1k.zip",
      "downloadName": "leaf_scattered_gravel_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/leaf-scattered-gravel/leaf_scattered_gravel_2k.zip",
      "downloadName": "leaf_scattered_gravel_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Gravel & Pebbles"
  ],
  "tags": [
    "forest",
    "nature",
    "stones",
    "autumn",
    "leaves",
    "stone-fragments",
    "organic-debris",
    "organic-debris",
    "loose pebbles",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-snow-01",
  "name": "Snow 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/snow-01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/snow-01/snow_01_diff_1k.jpg",
    "normal": "assets/materials/environment/snow-01/snow_01_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/snow-01/snow_01_arm_1k.jpg",
    "metallic": "assets/materials/environment/snow-01/snow_01_arm_1k.jpg",
    "ao": "assets/materials/environment/snow-01/snow_01_ao_1k.jpg",
    "height": "assets/materials/environment/snow-01/snow_01_disp_1k.jpg"
  },
  "description": "Free 8K texture of powdery, uneven snow with footprints and trail ruts, showing rough granular surface, compacted furrows, and subtle wind-blown detail. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 2.40 MB · 2K ZIP · 9.32 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/snow_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/snow-01/snow_01_1k.zip",
      "downloadName": "snow_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/snow-01/snow_01_2k.zip",
      "downloadName": "snow_01_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Snow"
  ],
  "tags": [
    "snow",
    "rough",
    "uneven",
    "footprints",
    "powdery",
    "trail",
    "snowfield",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-snow-02",
  "name": "Snow 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/snow-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/snow-02/snow_02_diff_1k.jpg",
    "normal": "assets/materials/environment/snow-02/snow_02_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/snow-02/snow_02_arm_1k.jpg",
    "metallic": "assets/materials/environment/snow-02/snow_02_arm_1k.jpg",
    "ao": "assets/materials/environment/snow-02/snow_02_ao_1k.jpg",
    "height": "assets/materials/environment/snow-02/snow_02_disp_1k.jpg"
  },
  "description": "Free 8K texture of soft, powdery snow: smooth yet uneven drifts, frosty fine granularity, subtle ridges and sparse dark specks. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 1.84 MB · 2K ZIP · 7.87 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Rob Tuytel · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/snow_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/snow-02/snow_02_1k.zip",
      "downloadName": "snow_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/snow-02/snow_02_2k.zip",
      "downloadName": "snow_02_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Snow"
  ],
  "tags": [
    "snow",
    "uneven",
    "smooth",
    "powdery",
    "frosty",
    "snowfield",
    "soft",
    "wintery",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-dense-sand",
  "name": "Dense Sand",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/dense-sand/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/dense-sand/dense_sand_diff_1k.jpg",
    "normal": "assets/materials/environment/dense-sand/dense_sand_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/dense-sand/dense_sand_arm_1k.jpg",
    "metallic": "assets/materials/environment/dense-sand/dense_sand_arm_1k.jpg",
    "ao": "assets/materials/environment/dense-sand/dense_sand_ao_1k.jpg",
    "height": "assets/materials/environment/dense-sand/dense_sand_disp_1k.jpg"
  },
  "description": "Free 8K texture of compacted tan sand with crusted clumps, shallow pits and subtle granular detail. Dry, matte roughness with slight color variation. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 3.13 MB · 2K ZIP · 12.09 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/dense_sand",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/dense-sand/dense_sand_1k.zip",
      "downloadName": "dense_sand_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/dense-sand/dense_sand_2k.zip",
      "downloadName": "dense_sand_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Sand"
  ],
  "tags": [
    "rough",
    "sand",
    "sandy",
    "sandpit",
    "granular",
    "coarse",
    "gritty",
    "compact",
    "footprints",
    "tan",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
  "id": "polyhaven-environment-damp-beach-sand",
  "name": "Damp Beach Sand",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/environment/damp-beach-sand/preview.webp",
  "materialMaps": {
    "base": "assets/materials/environment/damp-beach-sand/damp_beach_sand_diff_1k.jpg",
    "normal": "assets/materials/environment/damp-beach-sand/damp_beach_sand_nor_gl_1k.jpg",
    "roughness": "assets/materials/environment/damp-beach-sand/damp_beach_sand_arm_1k.jpg",
    "metallic": "assets/materials/environment/damp-beach-sand/damp_beach_sand_arm_1k.jpg",
    "ao": "assets/materials/environment/damp-beach-sand/damp_beach_sand_ao_1k.jpg",
    "height": "assets/materials/environment/damp-beach-sand/damp_beach_sand_disp_1k.jpg"
  },
  "description": "Free 8K texture of damp beach sand: compacted fine grains with subtle ripples, tiny pits and dark speckling, soft sheen and gentle color variation. CC0 environment PBR material from Poly Haven. Includes locally hosted diffuse, OpenGL normal, packed AO/roughness/metallic, ambient occlusion and displacement maps.",
  "format": "WebP preview · PNG/JPG PBR maps in 1K and 2K ZIP bundles",
  "fileSize": "1K ZIP · 2.99 MB · 2K ZIP · 13.77 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/damp_beach_sand",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 × 1024 maps",
      "kind": "file",
      "url": "assets/materials/environment/damp-beach-sand/damp_beach_sand_1k.zip",
      "downloadName": "damp_beach_sand_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 × 2048 maps",
      "kind": "file",
      "url": "assets/materials/environment/damp-beach-sand/damp_beach_sand_2k.zip",
      "downloadName": "damp_beach_sand_2k.zip"
    }
  ],
  "subcategories": [
    "Environment",
    "Sand"
  ],
  "tags": [
    "wet",
    "beach",
    "sandy",
    "sandy beach",
    "compact soil",
    "beach sediment",
    "gritty",
    "pitted",
    "imprinted",
    "Environment",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-14",
  "downloads": []
},
  {
    id: 'app-blender-5-3-0',
    name: 'Blender',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/blender/E87D0D',
    developer: 'Blender Foundation',
    creatorName: 'Blender Foundation',
    creatorUrl: 'https://www.blender.org/',
    websiteUrl: 'https://www.blender.org/',
    supportUrl: 'https://docs.blender.org/manual/en/latest/',
    packageUrl: 'https://www.blender.org/download/',
    appVersion: '5.3.0',
    releaseDate: '2026-11-10',
    shortDescription: 'A complete open-source 3D creation suite for modelling, sculpting, animation, rendering, compositing and video editing.',
    description: 'Blender is a professional 3D creation suite used for modelling, sculpting, UV mapping, texturing, rigging, animation, simulation, rendering, compositing and video editing. It supports the full 3D pipeline and a large ecosystem of extensions. Official builds are available for Windows, macOS and Linux.',
    subcategories: ["3D Creation","Modelling","Animation","Rendering","VFX"],
    features: ["Polygon and sculpt modelling with UV tools","Materials, texture painting and node-based shading","Character rigging and 2D/3D animation tools","Cycles and EEVEE rendering engines","Compositing, motion tracking and video sequencing","Python scripting and community extensions"],
    platforms: [{"name":"Windows 64-bit","icon":"⊞"},{"name":"macOS","icon":"◉"},{"name":"Linux","icon":"◆"}],
    systemRequirements: ["Windows: 64-bit Windows 8.1 or newer; 4-core CPU with SSE4.2; 8 GB RAM minimum; GPU with 2 GB VRAM and OpenGL 4.3 minimum.","macOS: macOS 13 or newer on Apple Silicon for Blender 5.x; 8 GB RAM minimum.","Linux: 64-bit distribution with glibc 2.28 or newer; 4-core CPU with SSE4.2; 8 GB RAM minimum; GPU with 2 GB VRAM and OpenGL 4.3 minimum.","More demanding scenes require stronger CPU, GPU and memory."],
    format: 'Windows installer/portable ZIP · macOS package · Linux archive',
    fileSize: 'Varies by operating system; official download page lists package sizes.',
    compatibility: 'Windows 64-bit · macOS · Linux',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["Blender","3D Creation","Modelling","Animation","Rendering","VFX","Free","Open Source","Windows 64-bit","macOS","Linux"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · Blender 5.3.0', format: 'Official installer / package', platform: 'Windows 64-bit · macOS · Linux', url: 'https://www.blender.org/download/' }
    ]
  },
  {
    id: 'app-krita-5-3-4-1',
    name: 'Krita',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/krita/3BABFF',
    developer: 'Krita Foundation and KDE contributors',
    creatorName: 'Krita Foundation and KDE contributors',
    creatorUrl: 'https://krita.org/',
    websiteUrl: 'https://krita.org/',
    supportUrl: 'https://docs.krita.org/',
    packageUrl: 'https://krita.org/en/download/',
    appVersion: '5.3.4.1',
    releaseDate: '2026-10-07',
    shortDescription: 'A free digital painting and illustration application for concept art, comics, textures and 2D animation.',
    description: 'Krita is a professional digital painting application designed for illustrators, concept artists, comic artists, texture painters and animation artists. It includes customizable brushes, layers, masks, stabilizers, colour management, animation tools and a tablet-focused workflow.',
    subcategories: ["Digital Painting","Illustration","Concept Art","2D Animation"],
    features: ["Customizable brush engines and brush stabilizers","Layer, mask, filter and vector tools","Comic panels, assistants and perspective guides","Colour management and HDR painting support","Frame-by-frame 2D animation workspace","PSD and common image-format support"],
    platforms: [{"name":"Windows","icon":"⊞"},{"name":"macOS","icon":"◉"},{"name":"Linux","icon":"◆"},{"name":"Android","icon":"▶"}],
    systemRequirements: ["Windows 8.1 or newer; 4 GB RAM minimum and 16 GB recommended.","macOS 10.15 or newer.","Linux desktop distribution.","OpenGL 3.0 or Direct3D 11 capable graphics; a compatible drawing tablet is optional."],
    format: 'Windows installer/portable · macOS installer · Linux AppImage/Flatpak/Snap · Android builds',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows · macOS · Linux · Android',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["Krita","Digital Painting","Illustration","Concept Art","2D Animation","Free","Open Source","Windows","macOS","Linux","Android"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · Krita 5.3.4.1', format: 'Official installer / package', platform: 'Windows · macOS · Linux · Android', url: 'https://krita.org/en/download/' }
    ]
  },
  {
    id: 'app-gimp-3-2-6',
    name: 'GIMP',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/gimp/5C5543',
    developer: 'The GIMP Development Team',
    creatorName: 'The GIMP Development Team',
    creatorUrl: 'https://www.gimp.org/',
    websiteUrl: 'https://www.gimp.org/',
    supportUrl: 'https://www.gimp.org/docs/',
    packageUrl: 'https://www.gimp.org/downloads/',
    appVersion: '3.2.6',
    releaseDate: '2026-09-10',
    shortDescription: 'A powerful open-source raster image editor for photo retouching, image composition and graphic design.',
    description: 'GIMP is a cross-platform image editor for photo retouching, image manipulation, compositing, digital painting and graphic design. It supports layers, masks, selections, colour adjustments, filters, scripting and a wide range of image formats. Official installers and packages are provided for Windows, macOS and Linux.',
    subcategories: ["Image Editing","Photo Retouching","Graphic Design","Raster Art"],
    features: ["Layer-based image composition and editing","Photo retouching, colour correction and transforms","Selection, masking, paths and painting tools","Filters, effects and non-destructive workflows","Extensible through plug-ins and scripting","Import and export for many image formats"],
    platforms: [{"name":"Windows 10 1903+","icon":"⊞"},{"name":"macOS 11+","icon":"◉"},{"name":"Linux","icon":"◆"}],
    systemRequirements: ["Windows: Windows 10 build 1903 or newer for the official installer.","macOS: macOS 11 Big Sur or newer.","Linux: AppImage, Flatpak or Snap availability depends on distribution; check the official download page for distro compatibility.","Hardware requirements vary with image dimensions, layers and plug-ins."],
    format: 'Windows installer · macOS DMG · Linux AppImage/Flatpak/Snap',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows 10 1903+ · macOS 11+ · Linux',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["GIMP","Image Editing","Photo Retouching","Graphic Design","Raster Art","Free","Open Source","Windows 10 1903+","macOS 11+","Linux"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · GIMP 3.2.6', format: 'Official installer / package', platform: 'Windows 10 1903+ · macOS 11+ · Linux', url: 'https://www.gimp.org/downloads/' }
    ]
  },
  {
    id: 'app-inkscape-1-4-4',
    name: 'Inkscape',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/inkscape/000000',
    developer: 'Inkscape Project',
    creatorName: 'Inkscape Project',
    creatorUrl: 'https://inkscape.org/',
    websiteUrl: 'https://inkscape.org/',
    supportUrl: 'https://inkscape.org/learn/',
    packageUrl: 'https://inkscape.org/release/inkscape-1.4.4/',
    appVersion: '1.4.4',
    releaseDate: '2026-05-06',
    shortDescription: 'A free vector graphics editor for illustrations, logos, icons, diagrams and scalable SVG artwork.',
    description: 'Inkscape is a vector graphics editor built around the SVG format. It provides drawing and Bezier tools, node editing, text layout, shape operations, path effects, gradients and page tools for illustration, logo design, diagrams and print-ready artwork. Version 1.4.4 is the stable maintenance release; 1.5 alpha is a testing preview.',
    subcategories: ["Vector Design","SVG","Illustration","Logo Design"],
    features: ["Bezier and freehand vector drawing","Node editing, paths and boolean operations","Text layout and typography tools","Gradients, patterns, clones and filters","Multi-page document and export workflows","SVG-first workflow with PDF and other format support"],
    platforms: [{"name":"Windows","icon":"⊞"},{"name":"macOS","icon":"◉"},{"name":"Linux","icon":"◆"}],
    systemRequirements: ["Windows, macOS and Linux builds are available; select the package matching your operating system and CPU architecture.","Windows on ARM packages are available in the 1.4.4 release.","Hardware requirements depend on document complexity; consult the official installation guidance for platform-specific notes."],
    format: 'Windows installer · macOS DMG · Linux packages/AppImage',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'GNU GPL 2.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["Inkscape","Vector Design","SVG","Illustration","Logo Design","Free","Open Source","Windows","macOS","Linux"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · Inkscape 1.4.4', format: 'Official installer / package', platform: 'Windows · macOS · Linux', url: 'https://inkscape.org/release/inkscape-1.4.4/' }
    ]
  },
  {
    id: 'app-obs-studio-33-0-3',
    name: 'OBS Studio',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/obsstudio/302E31',
    developer: 'OBS Project',
    creatorName: 'OBS Project',
    creatorUrl: 'https://obsproject.com/',
    websiteUrl: 'https://obsproject.com/',
    supportUrl: 'https://obsproject.com/kb/',
    packageUrl: 'https://obsproject.com/download',
    appVersion: '33.0.3',
    releaseDate: '2026-10-29',
    shortDescription: 'Free open-source software for live streaming, screen recording and real-time video production.',
    description: 'OBS Studio is a real-time video and audio production application. Create scenes from windows, displays, webcams, capture cards, images, browser sources and audio inputs, then record locally or stream to supported services. It includes audio mixing, transitions, filters and a plug-in ecosystem.',
    subcategories: ["Screen Recording","Live Streaming","Video Production","Broadcast"],
    features: ["Scene and source composition","Display, window, webcam and capture-card sources","Audio mixer with filters and monitoring","Recording and live streaming output","Studio Mode, transitions and hotkeys","Extensible plug-in and script ecosystem"],
    platforms: [{"name":"Windows 10/11","icon":"⊞"},{"name":"macOS 13+","icon":"◉"},{"name":"Linux","icon":"◆"}],
    systemRequirements: ["Windows: Windows 10 or 11.","macOS: macOS 13.0 or newer; Intel and Apple Silicon installers are provided.","Linux: official Flatpak distribution and supported Ubuntu PPA; other distributions may use community packages.","Encoding performance depends on CPU/GPU, encoder choice, resolution and frame rate."],
    format: 'Windows installer/ZIP · macOS installer · Linux Flatpak/PPA',
    fileSize: 'Varies by operating system and installer.',
    compatibility: 'Windows 10/11 · macOS 13+ · Linux',
    license: 'GNU GPL 2.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["OBS Studio","Screen Recording","Live Streaming","Video Production","Broadcast","Free","Open Source","Windows 10/11","macOS 13+","Linux"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · OBS Studio 33.0.3', format: 'Official installer / package', platform: 'Windows 10/11 · macOS 13+ · Linux', url: 'https://obsproject.com/download' }
    ]
  },
  {
    id: 'app-audacity-4-0-1',
    name: 'Audacity',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/audacity/0000CC',
    developer: 'Audacity Team',
    creatorName: 'Audacity Team',
    creatorUrl: 'https://www.audacityteam.org/',
    websiteUrl: 'https://www.audacityteam.org/',
    supportUrl: 'https://support.audacityteam.org/',
    packageUrl: 'https://www.audacityteam.org/download/',
    appVersion: '4.0.1',
    shortDescription: 'A multi-track audio editor and recorder for music, voice, podcasts, sound effects and audio restoration.',
    description: 'Audacity is a free, open-source audio workstation for recording, editing and processing audio. Work with multiple tracks, cut and arrange recordings, apply effects, clean up noise, analyse audio and export to common formats. Official downloads are available for Windows, macOS and Linux.',
    subcategories: ["Audio Editing","Recording","Podcasting","Sound Design"],
    features: ["Multi-track audio recording and editing","Cut, trim, split, align and mix clips","Noise reduction, EQ and audio effects","Spectrogram and waveform analysis","Plug-in support and batch processing","Import and export of common audio formats"],
    platforms: [{"name":"Windows x86_64/ARM64","icon":"⊞"},{"name":"macOS Intel/Apple Silicon","icon":"◉"},{"name":"Linux x86_64/ARM64","icon":"◆"}],
    systemRequirements: ["Official installers are provided for Windows x86_64 and ARM64, macOS Universal and Linux x86_64 and ARM64 AppImages.","A compatible audio device and sufficient storage for recordings are required.","Exact minimum CPU and RAM specifications are not stated on the download page; requirements increase with track count and effects."],
    format: 'Windows installer · macOS Universal · Linux AppImage',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows x86_64/ARM64 · macOS Intel/Apple Silicon · Linux x86_64/ARM64',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["Audacity","Audio Editing","Recording","Podcasting","Sound Design","Free","Open Source","Windows x86_64/ARM64","macOS Intel/Apple Silicon","Linux x86_64/ARM64"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · Audacity 4.0.1', format: 'Official installer / package', platform: 'Windows x86_64/ARM64 · macOS Intel/Apple Silicon · Linux x86_64/ARM64', url: 'https://www.audacityteam.org/download/' }
    ]
  },
  {
    id: 'app-kdenlive-26-08-3',
    name: 'Kdenlive',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/kdenlive/527EB2',
    developer: 'KDE Community',
    creatorName: 'KDE Community',
    creatorUrl: 'https://kdenlive.org/',
    websiteUrl: 'https://kdenlive.org/',
    supportUrl: 'https://docs.kdenlive.org/',
    packageUrl: 'https://kdenlive.org/en/download/',
    appVersion: '26.08.3',
    shortDescription: 'A non-linear video editor with multi-track timelines, effects, transitions, titles and audio tools.',
    description: 'Kdenlive is a free, open-source non-linear video editor for assembling video and audio on a multi-track timeline. It offers a broad set of effects and transitions, title tools, proxy editing, keyframes, colour workflows and export profiles. Stable builds are available for Windows, Linux and macOS.',
    subcategories: ["Video Editing","Non-Linear Editing","Motion Graphics","Post-Production"],
    features: ["Multi-track video and audio timeline","Effects, transitions and keyframe animation","Title editor and subtitle workflows","Proxy editing for demanding footage","Colour correction and audio processing","Export profiles and render queue"],
    platforms: [{"name":"Windows 10+","icon":"⊞"},{"name":"Linux","icon":"◉"},{"name":"macOS 13+","icon":"◆"}],
    systemRequirements: ["Windows: Windows 10 or newer.","macOS: macOS 13 Ventura or newer; Apple Silicon and Intel builds are listed.","Linux: AppImage and Flatpak packages are available.","Performance depends on video codec, resolution, effects and proxy workflow."],
    format: 'Windows installer/standalone · Linux AppImage/Flatpak · macOS packages',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows 10+ · Linux · macOS 13+',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["Kdenlive","Video Editing","Non-Linear Editing","Motion Graphics","Post-Production","Free","Open Source","Windows 10+","Linux","macOS 13+"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · Kdenlive 26.08.3', format: 'Official installer / package', platform: 'Windows 10+ · Linux · macOS 13+', url: 'https://kdenlive.org/en/download/' }
    ]
  },
  {
    id: 'app-shotcut-26-11-15',
    name: 'Shotcut',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/shotcut/115C9B',
    developer: 'Shotcut Project',
    creatorName: 'Shotcut Project',
    creatorUrl: 'https://shotcut.org/',
    websiteUrl: 'https://shotcut.org/',
    supportUrl: 'https://forum.shotcut.org/',
    packageUrl: 'https://shotcut.org/download/',
    appVersion: '26.11.15',
    releaseDate: '2026-11-15',
    shortDescription: 'A free cross-platform video editor with native timeline editing, filters, transitions and broad format support.',
    description: 'Shotcut is a free, open-source video editor for Windows, macOS and Linux. It supports a wide range of media formats, native timeline editing without mandatory importing, video and audio filters, transitions, keyframes, 4K workflows and export presets. Version 26.11.15 includes the Audio Mixing Assistant and stability fixes.',
    subcategories: ["Video Editing","Timeline Editing","Audio Mixing","Post-Production"],
    features: ["Native timeline editing with multi-track support","Wide format support through FFmpeg","Video filters, transitions and keyframes","Audio filters and mixing assistant","4K and hardware-accelerated workflows where supported","Portable packages and export presets"],
    platforms: [{"name":"Windows 10/11","icon":"⊞"},{"name":"macOS 12+","icon":"◉"},{"name":"Linux","icon":"◆"}],
    systemRequirements: ["Windows: Windows 10/11 on Intel/AMD or ARM; Intel/AMD minimum Windows 10 build 1809.","macOS: macOS 12 through 27; 64-bit Universal package.","Linux: AppImage, portable archive, Flatpak or distribution packages.","Video resolution and effects determine practical CPU, GPU and RAM needs."],
    format: 'Windows installer/portable ZIP · macOS Universal · Linux AppImage/tar/Flatpak',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows 10/11 · macOS 12+ · Linux',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["Shotcut","Video Editing","Timeline Editing","Audio Mixing","Post-Production","Free","Open Source","Windows 10/11","macOS 12+","Linux"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · Shotcut 26.11.15', format: 'Official installer / package', platform: 'Windows 10/11 · macOS 12+ · Linux', url: 'https://shotcut.org/download/' }
    ]
  },
  {
    id: 'app-vlc-3-0-24',
    name: 'VLC media player',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/vlcmediaplayer/FF8800',
    developer: 'VideoLAN Organization',
    creatorName: 'VideoLAN Organization',
    creatorUrl: 'https://www.videolan.org/',
    websiteUrl: 'https://www.videolan.org/',
    supportUrl: 'https://www.videolan.org/support/',
    packageUrl: 'https://www.videolan.org/vlc/',
    appVersion: '3.0.24',
    releaseDate: '2026-09-22',
    shortDescription: 'A free media player for video, music, discs, network streams and a wide range of codecs.',
    description: 'VLC media player is a cross-platform multimedia player that plays many audio and video formats, DVDs, CDs, network streams and media files without requiring most external codec packs. It also includes subtitle controls, playback filters, streaming features and conversion utilities.',
    subcategories: ["Media Player","Video Playback","Audio Playback","Streaming"],
    features: ["Playback for a broad range of media formats and codecs","Subtitle, audio-track and playback-speed controls","DVD, CD and network-stream playback","Audio and video filters","Media conversion and streaming tools","Windows, macOS, Linux and mobile editions"],
    platforms: [{"name":"Windows","icon":"⊞"},{"name":"macOS","icon":"◉"},{"name":"Linux","icon":"◆"},{"name":"Android","icon":"▶"},{"name":"iOS","icon":"●"}],
    systemRequirements: ["Choose the official build for your operating system and CPU architecture.","Desktop builds are available for Windows, macOS and Linux; mobile editions are distributed separately.","Hardware decoding support depends on the device, GPU and media codec."],
    format: 'Windows installer · macOS package · Linux packages · Android/iOS apps',
    fileSize: 'Varies by platform and package.',
    compatibility: 'Windows · macOS · Linux · Android · iOS',
    license: 'GNU GPL 2.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["VLC media player","Media Player","Video Playback","Audio Playback","Streaming","Free","Open Source","Windows","macOS","Linux","Android","iOS"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · VLC media player 3.0.24', format: 'Official installer / package', platform: 'Windows · macOS · Linux · Android · iOS', url: 'https://www.videolan.org/vlc/' }
    ]
  },
  {
    id: 'app-handbrake-1-11-2',
    name: 'HandBrake',
    category: 'Apps & Games',
    type: 'app',
    price: 'Free',
    image: 'https://cdn.simpleicons.org/handbrake/E95420',
    developer: 'HandBrake Community',
    creatorName: 'HandBrake Community',
    creatorUrl: 'https://handbrake.fr/',
    websiteUrl: 'https://handbrake.fr/',
    supportUrl: 'https://handbrake.fr/docs/',
    packageUrl: 'https://handbrake.fr/downloads.php',
    appVersion: '1.11.2',
    shortDescription: 'An open-source video transcoder for converting video files, compressing footage and preparing media for devices.',
    description: 'HandBrake is a video transcoder that converts video from common source formats into widely supported output formats. It provides encoding presets, quality controls, filters, subtitles, audio-track selection, batch queues and hardware-accelerated encoding when supported. Official downloads are available for Windows, macOS and Linux.',
    subcategories: ["Video Conversion","Transcoding","Compression","Media Preparation"],
    features: ["Convert video files to widely supported formats","Device and general-purpose encoding presets","Constant-quality and bitrate controls","Subtitle, chapter and audio-track selection","Filters for deinterlacing, denoising and scaling","Batch queue and hardware encoding where supported"],
    platforms: [{"name":"Windows","icon":"⊞"},{"name":"macOS","icon":"◉"},{"name":"Linux","icon":"◆"}],
    systemRequirements: ["Official downloads are available for Windows, macOS and Linux.","Most modern computers can run HandBrake; consult the official system requirements for OS and CPU architecture details.","Encoding speed depends heavily on CPU/GPU, source codec, resolution and selected encoder."],
    format: 'Windows installer · macOS package · Linux Flatpak/other packages',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'GNU GPL 2.0 or later',
    licenseNotes: 'GeneArt links to the publisher’s official download page. Software is not mirrored or repackaged by GeneArt; review the publisher’s licence and installer notes before installing or redistributing.',
    tags: ["HandBrake","Video Conversion","Transcoding","Compression","Media Preparation","Free","Open Source","Windows","macOS","Linux"],
    featured: false,
    date: '2026-12-15',
    downloads: [
      { label: 'Official download · HandBrake 1.11.2', format: 'Official installer / package', platform: 'Windows · macOS · Linux', url: 'https://handbrake.fr/downloads.php' }
    ]
  }
,
  {
  "id": "polyhaven-extra-stadium-limestone-gravel-floor",
  "name": "Stadium Limestone Gravel Floor",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_height_1k.jpg"
  },
  "description": "Free 8K texture of a compacted beige limestone gravel floor with fine dust, scattered stones, and a rough, uneven surface. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.80 MB · 2K ZIP · 17.92 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/stadium_limestone_gravel_floor",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_1k.zip",
      "downloadName": "stadium_limestone_gravel_floor_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/stadium-limestone-gravel-floor/stadium_limestone_gravel_floor_2k.zip",
      "downloadName": "stadium_limestone_gravel_floor_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Ground & Terrain/Gravel & Pebbles/Crushed Aggregate"
  ],
  "tags": [
    "gravel",
    "stones",
    "rough",
    "gravelly",
    "uneven",
    "stony",
    "limestone",
    "crushed stone",
    "rocks",
    "dirt",
    "rock",
    "gravelly ground",
    "scattered rocks",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-red-brick-floor",
  "name": "Red Brick Floor",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/red-brick-floor/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_height_1k.jpg"
  },
  "description": "Free 8K texture of a red brick floor in a running bond pattern, with recessed gray mortar, subtle wear, and chipped edges. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.03 MB · 2K ZIP · 11.84 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/red_brick_floor",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_1k.zip",
      "downloadName": "red_brick_floor_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/red-brick-floor/red_brick_floor_2k.zip",
      "downloadName": "red_brick_floor_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Clay Brick/Running-Bond"
  ],
  "tags": [
    "bricks",
    "brick",
    "red brick",
    "floor",
    "exterior",
    "mortar lines",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-diamond-concrete-pavers",
  "name": "Diamond Concrete Pavers",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_height_1k.jpg"
  },
  "description": "Free 8K texture of dark concrete pavers in a raised diamond pattern, with deep seams, subtle grain, worn edges, and light surface scuffs. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.49 MB · 2K ZIP · 13.80 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/diamond_concrete_pavers",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_1k.zip",
      "downloadName": "diamond_concrete_pavers_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/diamond-concrete-pavers/diamond_concrete_pavers_2k.zip",
      "downloadName": "diamond_concrete_pavers_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Concrete Block & Paver"
  ],
  "tags": [
    "concrete",
    "pavers",
    "urban",
    "exterior",
    "patterned",
    "diamond pattern",
    "outdoor",
    "paving",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-dashed-anti-skid-tiles",
  "name": "Dashed Anti Skid Tiles",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_height_1k.jpg"
  },
  "description": "Free 8K texture of beige anti-skid tiles with raised diagonal dashes, subtle wear, and dark recessed grout lines. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.14 MB · 2K ZIP · 14.47 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/dashed_anti_skid_tiles",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_1k.zip",
      "downloadName": "dashed_anti_skid_tiles_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/dashed-anti-skid-tiles/dashed_anti_skid_tiles_2k.zip",
      "downloadName": "dashed_anti_skid_tiles_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Plastic & Rubber/Rubber/Rubber Flooring"
  ],
  "tags": [
    "square",
    "floor",
    "antislip",
    "rubber",
    "slipresistant",
    "antiskid",
    "durable",
    "gym floor",
    "gym",
    "dashed pattern",
    "raised dashes",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-tatami-mat-borderless",
  "name": "Tatami Mat Borderless",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_height_1k.jpg"
  },
  "description": "Free 8K texture of a tatami mat with tightly woven beige straw fibers, a fine linear pattern, and subtle natural color variation. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 2.71 MB · 2K ZIP · 11.28 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/tatami_mat_borderless",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_1k.zip",
      "downloadName": "tatami_mat_borderless_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/tatami-mat-borderless/tatami_mat_borderless_2k.zip",
      "downloadName": "tatami_mat_borderless_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Textiles & Leather/Carpet & Matting/Woven Mats & Tatami"
  ],
  "tags": [
    "cultural",
    "floor",
    "japanese",
    "mat",
    "padding",
    "tatami",
    "traditional",
    "woven",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-weathered-pvc-tank",
  "name": "Weathered Pvc Tank",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_height_1k.jpg"
  },
  "description": "Free 8K texture of weathered off-white PVC with a rough molded surface, raised horizontal bands, discoloration, and vertical runoff stains. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 2.18 MB · 2K ZIP · 9.47 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/weathered_pvc_tank",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_1k.zip",
      "downloadName": "weathered_pvc_tank_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/weathered-pvc-tank/weathered_pvc_tank_2k.zip",
      "downloadName": "weathered_pvc_tank_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Plastic & Rubber/Plastic/Textured Plastic"
  ],
  "tags": [
    "weathered",
    "rough",
    "old",
    "discolored",
    "plastic",
    "pvc",
    "water tank",
    "industrial",
    "molded",
    "stained",
    "runoff marks",
    "drip stains",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-ribbed-block-wall",
  "name": "Ribbed Block Wall",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_height_1k.jpg"
  },
  "description": "Free 8K texture of a weathered tan block wall with horizontal ribbing, uneven mortar joints, rough edges, and subtle stains. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.00 MB · 2K ZIP · 11.97 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/ribbed_block_wall",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_1k.zip",
      "downloadName": "ribbed_block_wall_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/ribbed-block-wall/ribbed_block_wall_2k.zip",
      "downloadName": "ribbed_block_wall_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Concrete Block & Paver/Concrete Block (CMU)"
  ],
  "tags": [
    "wall",
    "weathered",
    "rough",
    "concrete",
    "uneven",
    "exterior",
    "discolored",
    "cement",
    "ribbed",
    "blocks",
    "mortar",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-raw-wooden-floor-01",
  "name": "Raw Wooden Floor 01",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_height_1k.jpg"
  },
  "description": "Free 16K raw wooden floor texture with weathered planks, visible grain, dark knots, nail holes, scratches, and scattered pale stains. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 2.96 MB · 2K ZIP · 12.61 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/raw_wooden_floor_01",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_1k.zip",
      "downloadName": "raw_wooden_floor_01_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/raw-wooden-floor-01/raw_wooden_floor_01_2k.zip",
      "downloadName": "raw_wooden_floor_01_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Wood/Boards & Planks/Raw Sawn Timber"
  ],
  "tags": [
    "wood",
    "planks",
    "weathered",
    "rough-sawn",
    "unfinished",
    "knotty",
    "nail holes",
    "worn",
    "old",
    "timber",
    "hardwood",
    "rustic flooring",
    "farmhouse style",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-gravel-embedded-concrete-02",
  "name": "Gravel Embedded Concrete 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_height_1k.jpg"
  },
  "description": "Free 16K concrete texture with a rough gray surface, dense embedded gravel, fine pits, and scattered brown and charcoal aggregate. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.73 MB · 2K ZIP · 16.94 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/gravel_embedded_concrete_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_1k.zip",
      "downloadName": "gravel_embedded_concrete_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/gravel-embedded-concrete-02/gravel_embedded_concrete_02_2k.zip",
      "downloadName": "gravel_embedded_concrete_02_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Concrete/Cast Walls & Floors/Exposed Aggregate"
  ],
  "tags": [
    "rough",
    "concrete",
    "pavement",
    "coarse",
    "cement",
    "sidewalk",
    "urban",
    "stone embedded",
    "gritty",
    "granular",
    "rough surface",
    "pitted",
    "embedded pebble",
    "embedded rock",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-square-pavers",
  "name": "Square Pavers",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/square-pavers/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_height_1k.jpg"
  },
  "description": "Free 8K texture of reddish-brown square pavers with rough, worn surfaces, uneven edges, and dark recessed joints. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.42 MB · 2K ZIP · 17.74 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dario Barresi · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/square_pavers",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_1k.zip",
      "downloadName": "square_pavers_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/square-pavers/square_pavers_2k.zip",
      "downloadName": "square_pavers_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Clay Brick"
  ],
  "tags": [
    "brick",
    "bricks",
    "pavement",
    "weathered",
    "floor",
    "paving",
    "paving stones",
    "recessed seams",
    "rounded corners",
    "walkway",
    "exterior",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-herringbone-concrete-tile-03",
  "name": "Herringbone Concrete Tile 03",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_height_1k.jpg"
  },
  "description": "Free 8K texture of dark gray concrete tiles in a herringbone pattern, with worn mottling, rough edges, and deep recessed grout lines. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 2.57 MB · 2K ZIP · 10.27 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/herringbone_concrete_tile_03",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_1k.zip",
      "downloadName": "herringbone_concrete_tile_03_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/herringbone-concrete-tile-03/herringbone_concrete_tile_03_2k.zip",
      "downloadName": "herringbone_concrete_tile_03_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Concrete Block & Paver/Herringbone Pavers"
  ],
  "tags": [
    "herringbone",
    "weathered",
    "wet patches",
    "herringbone pattern",
    "exterior",
    "urban",
    "concrete pavers",
    "concrete blocks",
    "mottled",
    "discolored",
    "retaining wall",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-white-stucco-02",
  "name": "White Stucco 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/white-stucco-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_height_1k.jpg"
  },
  "description": "Free 8K texture: white stucco material with rough, pitted grain, soft matte sheen and subtle gray variation, crisp normal detail and natural plaster relief. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.52 MB · 2K ZIP · 17.04 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/white_stucco_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_1k.zip",
      "downloadName": "white_stucco_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/white-stucco-02/white_stucco_02_2k.zip",
      "downloadName": "white_stucco_02_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Concrete/Plaster & Stucco/Bare Plaster"
  ],
  "tags": [
    "stucco",
    "rough",
    "coarse",
    "exterior",
    "architectural",
    "rendered",
    "skim-coat",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-multicolored-pebble-floor",
  "name": "Multicolored Pebble Floor",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_height_1k.jpg"
  },
  "description": "Free 8K pebble floor texture of multicolored rounded stones in cement, subtle gloss on stones, rough grout, natural gray/brown tones, strong relief. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.87 MB · 2K ZIP · 14.08 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/multicolored_pebble_floor",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_1k.zip",
      "downloadName": "multicolored_pebble_floor_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/multicolored-pebble-floor/multicolored_pebble_floor_2k.zip",
      "downloadName": "multicolored_pebble_floor_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Stone/Cobblestone & Paving/Rounded Cobbles & Pebbles"
  ],
  "tags": [
    "pebble mosaic",
    "rounded stones",
    "stone paving",
    "street",
    "embedded stones",
    "natural stone",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-eucalyptus-bark",
  "name": "Eucalyptus Bark",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_height_1k.jpg"
  },
  "description": "Free 8K eucalyptus bark texture with rough, peeling strips, deep vertical ridges and mossy green patches. Warm brown tones, matte, high-detail normals. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.24 MB · 2K ZIP · 15.79 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/eucalyptus_bark",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_1k.zip",
      "downloadName": "eucalyptus_bark_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/eucalyptus-bark/eucalyptus_bark_2k.zip",
      "downloadName": "eucalyptus_bark_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Wood/Bark/Smooth & Peeling Bark"
  ],
  "tags": [
    "rough",
    "weathered",
    "uneven",
    "moss",
    "lichen",
    "bark",
    "tree",
    "tree bark",
    "eucalyptus",
    "trunk",
    "mossy",
    "flaky",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-brick-pavement-04",
  "name": "Brick Pavement 04",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_height_1k.jpg"
  },
  "description": "Free, 16K dark brick pavement texture with narrow recessed joints, matte rough grain, subtle red-brown color variation and clean rectangular blocks. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.11 MB · 2K ZIP · 17.55 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/brick_pavement_04",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_1k.zip",
      "downloadName": "brick_pavement_04_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/brick-pavement-04/brick_pavement_04_2k.zip",
      "downloadName": "brick_pavement_04_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Clay Brick/Running-Bond"
  ],
  "tags": [
    "rough",
    "brick",
    "bricks",
    "pavement",
    "exterior",
    "rough  ",
    "outdoor walkway",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-stacked-brick-wall",
  "name": "Stacked Brick Wall",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_height_1k.jpg"
  },
  "description": "Free 8K texture of a stacked brick wall with rough, weathered blocks, chipped edges, deep joints, rich red-brown color variation and dirt stains. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.47 MB · 2K ZIP · 12.49 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/stacked_brick_wall",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_1k.zip",
      "downloadName": "stacked_brick_wall_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/stacked-brick-wall/stacked_brick_wall_2k.zip",
      "downloadName": "stacked_brick_wall_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Brick & Block/Clay Brick"
  ],
  "tags": [
    "rough",
    "weathered",
    "uneven",
    "old",
    "coarse",
    "brick",
    "bricks",
    "stacked bricks",
    "aged",
    "irregular pattern",
    "stacked",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-farm-soil",
  "name": "Farm Soil",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/farm-soil/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_height_1k.jpg"
  },
  "description": "Free 8K farm soil texture with dark brown, slightly damp earth, crumbly clods, fine grit and stray roots; rough, matte surface with rich micro detail. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 4.86 MB · 2K ZIP · 18.09 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Amal Kumar · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/farm_soil",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_1k.zip",
      "downloadName": "farm_soil_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/farm-soil/farm_soil_2k.zip",
      "downloadName": "farm_soil_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Ground & Terrain/Soil & Mud/Bare Dirt & Soil"
  ],
  "tags": [
    "uneven",
    "sand",
    "sandy",
    "dusty",
    "ploughed",
    "soil",
    "earth",
    "ground",
    "granulated",
    "cloddy",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-dark-paneled-wood",
  "name": "Dark Paneled Wood",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_height_1k.jpg"
  },
  "description": "Free 8K texture of dark paneled wood: deep brown with red undertones, recessed square panels with crisp bevels, fine grain and subtle sheen. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.65 MB · 2K ZIP · 14.67 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/dark_paneled_wood",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_1k.zip",
      "downloadName": "dark_paneled_wood_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/dark-paneled-wood/dark_paneled_wood_2k.zip",
      "downloadName": "dark_paneled_wood_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Wood/Boards & Planks/Finished & Varnished"
  ],
  "tags": [
    "rough",
    "wood",
    "painted wood",
    "lacquered",
    "paneling",
    "wood panel ",
    "inlaid",
    "door",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-hinoki-planks",
  "name": "Hinoki Planks",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/hinoki-planks/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_height_1k.jpg"
  },
  "description": "Free 16K hinoki wood plank texture with warm honey tone, straight grain, scattered knots and fine seams, smooth satin sheen and subtle surface variation. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 2.20 MB · 2K ZIP · 9.39 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Charlotte Baglioni · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/hinoki_planks",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_1k.zip",
      "downloadName": "hinoki_planks_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/hinoki-planks/hinoki_planks_2k.zip",
      "downloadName": "hinoki_planks_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Wood/Boards & Planks/Finished & Varnished"
  ],
  "tags": [
    "grain",
    "wood",
    "wooden planks",
    "wooden plank",
    "hinoki",
    "knotty wood",
    "knots",
    "wooden",
    "wooden knots",
    "timber",
    "plank",
    "lumber",
    "wood siding",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},
  {
  "id": "polyhaven-extra-damp-beach-sand-02",
  "name": "Damp Beach Sand 02",
  "category": "Textures & Materials",
  "type": "3d",
  "price": "Free",
  "image": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/preview.webp",
  "materialMaps": {
    "base": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_base_1k.jpg",
    "normal": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_normal_1k.jpg",
    "roughness": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_roughness_1k.jpg",
    "ao": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_ao_1k.jpg",
    "height": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_height_1k.jpg"
  },
  "description": "Free 8K damp beach sand texture with compacted, slightly glossy wet grit, subtle striations, small pits and dark speckling in a muted brown tone. CC0 1.0 Universal from Poly Haven. Powered by Poly Haven; original maps hosted locally by GeneArt.",
  "format": "WebP preview · local 1K / 2K PBR ZIP",
  "fileSize": "1K ZIP · 3.64 MB · 2K ZIP · 16.16 MB",
  "compatibility": "Blender · Unreal Engine · Unity · Three.js",
  "platforms": [
    {
      "name": "Blender",
      "icon": "B"
    },
    {
      "name": "Unreal Engine",
      "icon": "U"
    },
    {
      "name": "Unity",
      "icon": "◈"
    }
  ],
  "license": "CC0 1.0 Universal · Poly Haven",
  "creatorName": "Dimitrios Savva · Poly Haven",
  "creatorUrl": "https://polyhaven.com/a/damp_beach_sand_02",
  "resolutions": [
    {
      "label": "1K PBR ZIP",
      "size": "1024 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_1k.zip",
      "downloadName": "damp_beach_sand_02_1k.zip"
    },
    {
      "label": "2K PBR ZIP",
      "size": "2048 px maps",
      "kind": "file",
      "url": "assets/materials/polyhaven-extra-20261215/damp-beach-sand-02/damp_beach_sand_02_2k.zip",
      "downloadName": "damp_beach_sand_02_2k.zip"
    }
  ],
  "subcategories": [
    "Poly Haven",
    "Ground & Terrain/Sand/Beach & Coastal Sand"
  ],
  "tags": [
    "sand",
    "sandy",
    "beach",
    "sandy beach",
    "damp",
    "tidal",
    "striated",
    "pitted",
    "impressions",
    "imprinted",
    "compact",
    "shore",
    "PBR",
    "CC0",
    "Poly Haven"
  ],
  "featured": false,
  "date": "2026-12-15",
  "downloads": []
},


  // Additional verified third-party applications — official publisher download links.
  {
    id: 'app-libreoffice-2026',
    name: 'LibreOffice',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/libreoffice.svg?v=20261215-brand-02',
    developer: 'The Document Foundation', creatorName: 'The Document Foundation',
    appMark: 'LO',
    screenshots: ['https://joshmuller.ca/img/libreoffice-default.png'],
    creatorUrl: 'https://www.documentfoundation.org/',
    websiteUrl: 'https://www.libreoffice.org/',
    supportUrl: 'https://help.libreoffice.org/',
    packageUrl: 'https://www.libreoffice.org/download/download-libreoffice/',
    shortDescription: 'A complete free office suite for documents, spreadsheets, presentations, diagrams and databases.',
    description: 'LibreOffice is a cross-platform office productivity suite. It includes Writer for documents, Calc for spreadsheets, Impress for presentations, Draw for diagrams, Base for databases and Math for formula editing. It supports common Microsoft Office formats as well as open document standards. GeneArt links to the official publisher download page; choose the installer that matches your operating system.',
    subcategories: ['Office Suite', 'Documents', 'Spreadsheets', 'Presentations', 'Productivity'],
    features: ['Create and edit text documents with Writer', 'Build spreadsheets, formulas and charts with Calc', 'Design slide decks with Impress', 'Create diagrams and vector drawings with Draw', 'Work with database front ends and mathematical formulas', 'Import and export common office file formats'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'}],
    systemRequirements: ['Desktop builds are available for supported Windows, macOS and Linux systems.', 'Select the current installer for your operating system and architecture on the official download page.', 'Memory and storage needs depend on document size and installed components.'],
    format: 'Windows installer · macOS package · Linux packages',
    fileSize: 'Varies by operating system and selected package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'MPL 2.0 / LGPL 3.0 or later',
    licenseNotes: 'Free and open-source office software. Check the publisher documentation for component-specific licensing and redistribution terms.',
    tags: ['LibreOffice','Office Suite','Writer','Calc','Impress','Documents','Spreadsheets','Free','Open Source','Windows','macOS','Linux'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-7zip-2026',
    name: '7-Zip',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/7zip.svg?v=20261215-brand-02',
    developer: 'Igor Pavlov', creatorName: 'Igor Pavlov',
    appMark: '7z',
    screenshots: ['https://upload.wikimedia.org/wikipedia/commons/5/55/7-Zip.png'],
    creatorUrl: 'https://www.7-zip.org/',
    websiteUrl: 'https://www.7-zip.org/',
    supportUrl: 'https://www.7-zip.org/faq.html',
    packageUrl: 'https://www.7-zip.org/download.html',
    shortDescription: 'A lightweight file archiver for creating and extracting compressed archives.',
    description: '7-Zip is a file archiver with a high-compression 7z format and support for many common archive types. It can create, open, test and extract archives, encrypt supported archives with a password, and integrate with Windows File Explorer. The official publisher page provides current installers and command-line packages.',
    subcategories: ['File Compression', 'Archive Manager', 'File Extraction', 'Utilities'],
    features: ['Create 7z, ZIP and other supported archives', 'Extract many common archive formats', 'AES-256 encryption for supported archive formats', 'Windows File Explorer context-menu integration', 'Command-line version for automation', 'File manager and archive integrity testing'],
    platforms: [{name:'Windows',icon:'⊞'}],
    systemRequirements: ['Official desktop builds are provided for supported Windows x86, x64 and ARM64 systems.', 'Use the official download page to select the correct architecture.'],
    format: 'Windows installer · portable packages · command-line package',
    fileSize: 'Varies by architecture and package.',
    compatibility: 'Windows',
    license: 'GNU LGPL 2.1 or later; unRAR restriction applies to the relevant code',
    licenseNotes: 'Review the 7-Zip licence and unRAR restriction on the official site before redistribution or commercial bundling.',
    tags: ['7-Zip','Compression','Archive','ZIP','7z','Extraction','Utilities','Free','Windows'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-vscode-2026',
    name: 'Visual Studio Code',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/vscode.svg?v=20261215-brand-02',
    developer: 'Microsoft', creatorName: 'Microsoft',
    appMark: 'VS',
    screenshots: ['https://legacy-us-images.foundryco.app/images/article/2024/01/welcome-100956498-large.jpg?auto=webp&quality=85%2C70'],
    creatorUrl: 'https://github.com/microsoft',
    websiteUrl: 'https://code.visualstudio.com/',
    supportUrl: 'https://code.visualstudio.com/docs',
    packageUrl: 'https://code.visualstudio.com/Download',
    shortDescription: 'A lightweight source-code editor with debugging, Git integration, extensions and language tooling.',
    description: 'Visual Studio Code is a code editor for building and maintaining software projects. It provides syntax highlighting, IntelliSense, debugging, integrated terminal, source control, workspace search and a large extension marketplace. It supports many programming languages and project types. GeneArt links to Microsoft’s official download page; extensions and some online services have their own terms.',
    subcategories: ['Code Editor', 'Programming', 'Web Development', 'Developer Tools'],
    features: ['Syntax highlighting and IntelliSense', 'Integrated debugger and terminal', 'Git source control and change review', 'Extensions for languages, themes and workflows', 'Workspace search, refactoring and navigation', 'Remote development features through supported extensions'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'}],
    systemRequirements: ['Official desktop builds are available for supported Windows, macOS and Linux distributions.', 'Check Microsoft’s current requirements for supported OS versions, CPU architecture and dependencies.'],
    format: 'Windows installer/ZIP · macOS package · Linux DEB/RPM/tar packages',
    fileSize: 'Varies by platform and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'Microsoft Visual Studio Code product licence (source code components are MIT-licensed)',
    licenseNotes: 'The Microsoft-branded distribution is free to use but is not wholly open source. Review Microsoft’s product licence and telemetry documentation.',
    tags: ['Visual Studio Code','VS Code','Code Editor','Programming','Web Development','Git','Extensions','Free','Windows','macOS','Linux'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-thunderbird-2026',
    name: 'Mozilla Thunderbird',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/thunderbird.svg?v=20261215-brand-02',
    developer: 'MZLA Technologies Corporation / Mozilla community', creatorName: 'Thunderbird',
    appMark: 'TB',
    screenshots: ['https://img.creativemark.co.uk/uploads/images/561/14561/img3File.png'],
    creatorUrl: 'https://www.thunderbird.net/',
    websiteUrl: 'https://www.thunderbird.net/',
    supportUrl: 'https://support.mozilla.org/products/thunderbird',
    packageUrl: 'https://www.thunderbird.net/download/',
    shortDescription: 'A desktop email client with account management, calendars, contacts and add-ons.',
    description: 'Mozilla Thunderbird is a free desktop email application for managing multiple email accounts in one place. It supports common mail protocols, message search, address books, calendar functions, encryption options and add-ons. Use the official download page to obtain the current build for your operating system.',
    subcategories: ['Email Client', 'Calendar', 'Communication', 'Productivity'],
    features: ['Manage multiple email accounts and inboxes', 'Search, filter and organize messages', 'Address books and contact management', 'Calendar and task features', 'Add-ons and interface customization', 'Support for common mail protocols and encryption options'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'}],
    systemRequirements: ['Desktop builds are available for supported Windows, macOS and Linux systems.', 'Check the official download page for the current minimum OS version and CPU architecture.'],
    format: 'Windows installer · macOS package · Linux packages',
    fileSize: 'Varies by platform and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'Mozilla Public License 2.0',
    licenseNotes: 'Open-source software. Review the Mozilla Public License and any third-party add-on terms.',
    tags: ['Thunderbird','Email','Mail Client','Calendar','Contacts','Productivity','Free','Open Source','Windows','macOS','Linux'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-freecad-2026',
    name: 'FreeCAD',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/freecad.svg?v=20261215-brand-02',
    developer: 'FreeCAD community', creatorName: 'FreeCAD contributors',
    appMark: 'FC',
    screenshots: ['https://rdnlsmith.com/posts/2025/001/img/1x/freecad-rook.png'],
    creatorUrl: 'https://github.com/FreeCAD',
    websiteUrl: 'https://www.freecad.org/',
    supportUrl: 'https://wiki.freecad.org/',
    packageUrl: 'https://www.freecad.org/downloads.php',
    shortDescription: 'A parametric 3D CAD application for mechanical design, architecture and engineering workflows.',
    description: 'FreeCAD is a parametric computer-aided design application for creating editable 3D models and technical drawings. Its workbenches support part design, assemblies, architecture, technical documentation, mesh handling and scripting. Models can be built from sketches and constraints, then revised by changing their parameters. Download packages are provided through the official project site.',
    subcategories: ['3D CAD', 'Engineering', 'Product Design', 'Architecture', '3D Modelling'],
    features: ['Parametric solid modelling and feature history', 'Sketcher with geometric constraints', 'Part Design and Part workbenches', 'Technical drawings and dimensioned documentation', 'Architecture and engineering workbenches', 'Python scripting and extensible workbench ecosystem'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'}],
    systemRequirements: ['Official packages are available for supported Windows, macOS and Linux systems.', '3D graphics capability and additional memory are recommended for complex assemblies and models.', 'Consult the official downloads and documentation for current OS and hardware requirements.'],
    format: 'Windows installer · macOS package · Linux AppImage/packages',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'LGPL 2.1 or later',
    licenseNotes: 'Free and open-source project. Review the project licence and bundled component notices before redistribution.',
    tags: ['FreeCAD','CAD','3D Modelling','Engineering','Architecture','Product Design','Parametric','Free','Open Source','Windows','macOS','Linux'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-keepassxc-2026',
    name: 'KeePassXC',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/keepassxc.svg?v=20261215-brand-02',
    developer: 'KeePassXC Team', creatorName: 'KeePassXC Team',
    appMark: 'KP',
    screenshots: ['https://content-webapi.tuni.fi/image-style/max_1300x1300/proxy/public/2024-04/keepassxc1.png?itok=gLlTrRH-'],
    creatorUrl: 'https://github.com/keepassxreboot',
    websiteUrl: 'https://keepassxc.org/',
    supportUrl: 'https://keepassxc.org/docs/',
    packageUrl: 'https://keepassxc.org/download/',
    shortDescription: 'An offline password manager that stores credentials in an encrypted local database.',
    description: 'KeePassXC is an open-source password manager that stores passwords and other sensitive entries in an encrypted database file controlled by the user. It includes password generation, database organization, browser integration options and import/export tools. The database can be backed up and moved between supported systems. Download only from the official project page.',
    subcategories: ['Password Manager', 'Security', 'Privacy', 'Utilities'],
    features: ['Encrypted local password database', 'Password and passphrase generator', 'Groups, entries, attachments and custom fields', 'Optional browser integration and auto-type', 'Import and export tools', 'Cross-platform database compatibility'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'}],
    systemRequirements: ['Official desktop builds are available for supported Windows, macOS and Linux systems.', 'Use the project download page for current OS and architecture requirements.'],
    format: 'Windows installer · macOS package · Linux packages/AppImage',
    fileSize: 'Varies by platform and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'GNU GPL 2.0 or later',
    licenseNotes: 'Open-source password manager. Keep the database master password private and maintain a secure backup of the database file.',
    tags: ['KeePassXC','Password Manager','Passwords','Encryption','Privacy','Security','Free','Open Source','Windows','macOS','Linux'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-sharex-2026',
    name: 'ShareX',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/sharex.svg?v=20261215-brand-02',
    developer: 'ShareX Team', creatorName: 'ShareX Team',
    appMark: 'SX',
    screenshots: ['https://getsharex.com/img/screenshots/MainWindow.png'],
    creatorUrl: 'https://github.com/ShareX',
    websiteUrl: 'https://getsharex.com/',
    supportUrl: 'https://getsharex.com/docs/',
    packageUrl: 'https://getsharex.com/downloads/',
    shortDescription: 'A Windows capture and productivity utility for screenshots, screen recordings, annotations and workflows.',
    description: 'ShareX is a free, open-source Windows utility for capturing screenshots and screen recordings, annotating images, extracting text with OCR and automating post-capture tasks. It can save files locally or send them to configured destinations. Upload providers and destinations are optional; review their privacy and account requirements before use.',
    subcategories: ['Screenshot Tool', 'Screen Recording', 'Image Annotation', 'Productivity'],
    features: ['Capture full screen, windows, regions and scrolling pages', 'Screen recording and GIF capture options', 'Image annotation and editing tools', 'OCR text capture and colour picker utilities', 'Customizable hotkeys and automated workflows', 'Optional upload destinations and task actions'],
    platforms: [{name:'Windows',icon:'⊞'}],
    systemRequirements: ['Official desktop application for supported Windows versions.', 'Some capture, recording and upload functions depend on Windows components, codecs or third-party destinations.'],
    format: 'Windows installer · portable ZIP',
    fileSize: 'Varies by installer or portable package.',
    compatibility: 'Windows',
    license: 'GNU GPL 3.0 or later',
    licenseNotes: 'Open-source software. Optional upload destinations are third-party services and have separate terms and privacy policies.',
    tags: ['ShareX','Screenshots','Screen Recording','OCR','Image Annotation','Productivity','Free','Open Source','Windows'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-filezilla-client-2026',
    name: 'FileZilla Client',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/filezilla.svg?v=20261215-brand-02',
    developer: 'FileZilla Project', creatorName: 'FileZilla Project',
    appMark: 'FZ',
    screenshots: ['https://api.devtutorial.io/uploads/2023-12-02/656ad6c54e523.png'],
    creatorUrl: 'https://filezilla-project.org/',
    websiteUrl: 'https://filezilla-project.org/',
    supportUrl: 'https://wiki.filezilla-project.org/',
    packageUrl: 'https://filezilla-project.org/download.php?type=client',
    shortDescription: 'A cross-platform file-transfer client for FTP, FTPS and SFTP connections.',
    description: 'FileZilla Client is a graphical file-transfer application for connecting to remote servers and moving files between local and remote systems. It supports FTP, FTP over TLS and SFTP, a site manager, transfer queues, directory comparison and resumable transfers where supported by the server. Download the Client edition from the official FileZilla site and review installer options carefully.',
    subcategories: ['File Transfer', 'FTP Client', 'SFTP', 'Developer Tools'],
    features: ['FTP, FTPS and SFTP connection support', 'Site Manager for saved server profiles', 'Transfer queue and bandwidth controls', 'Directory comparison and synchronized browsing', 'Resume and manage supported transfers', 'Tabbed connections and remote file search'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'}],
    systemRequirements: ['Official Client builds are available for supported Windows, macOS and Linux systems.', 'Use the official site to choose the correct operating system package.'],
    format: 'Windows installer · macOS package · Linux packages',
    fileSize: 'Varies by platform and package.',
    compatibility: 'Windows · macOS · Linux',
    license: 'GNU GPL 2.0 or later',
    licenseNotes: 'This listing is for FileZilla Client, not FileZilla Server or paid FileZilla Pro features. Check the official download page and installer options.',
    tags: ['FileZilla Client','FTP','FTPS','SFTP','File Transfer','Server Connection','Free','Open Source','Windows','macOS','Linux'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-firefox-2026',
    name: 'Mozilla Firefox',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/firefox.svg?v=20261215-brand-02',
    developer: 'Mozilla Corporation', creatorName: 'Mozilla',
    appMark: 'Fx',
    screenshots: ['https://assets-prod.sumo.prod.webservices.mozgcp.net/media/uploads/gallery/images/2023-09-17-16-31-05-7a5a40.png'],
    creatorUrl: 'https://www.mozilla.org/',
    websiteUrl: 'https://www.mozilla.org/firefox/',
    supportUrl: 'https://support.mozilla.org/products/firefox',
    packageUrl: 'https://www.mozilla.org/firefox/new/',
    shortDescription: 'A free web browser with tracking protection, private browsing, extensions and cross-device sync.',
    description: 'Mozilla Firefox is a web browser for accessing websites and web applications. It includes enhanced tracking protection, private browsing, tab management, password tools, reader features and a browser extension ecosystem. Optional Mozilla account services can synchronize selected data across devices. Obtain the current release from Mozilla’s official download page.',
    subcategories: ['Web Browser', 'Internet', 'Privacy', 'Communication'],
    features: ['Browse websites and web applications', 'Enhanced Tracking Protection and private windows', 'Extensions, themes and customization', 'Tab management, bookmarks and reader features', 'Password management and form filling', 'Optional synchronization through a Mozilla account'],
    platforms: [{name:'Windows',icon:'⊞'},{name:'macOS',icon:'◉'},{name:'Linux',icon:'◆'},{name:'Android',icon:'▶'},{name:'iOS',icon:'●'}],
    systemRequirements: ['Desktop and mobile builds are available for supported operating systems.', 'Check Mozilla’s official download page for current minimum OS versions and supported architectures.'],
    format: 'Windows installer · macOS package · Linux packages · Android/iOS apps',
    fileSize: 'Varies by operating system and package.',
    compatibility: 'Windows · macOS · Linux · Android · iOS',
    license: 'Mozilla Public License 2.0',
    licenseNotes: 'Open-source browser. Optional extensions and online services may have separate terms and privacy policies.',
    tags: ['Firefox','Web Browser','Internet','Privacy','Tracking Protection','Extensions','Free','Open Source','Windows','macOS','Linux','Android','iOS'],
    featured: false, date: '2026-12-15', downloads: []
  },
  {
    id: 'app-powertoys-2026',
    name: 'Microsoft PowerToys',
    category: 'Apps & Games', type: 'app', price: 'Free',
    image: 'assets/apps/logos/powertoys.svg?v=20261215-brand-02',
    developer: 'Microsoft', creatorName: 'Microsoft',
    appMark: 'PT',
    screenshots: ['https://learn.microsoft.com/nb-no/windows/images/pt-general.png'],
    creatorUrl: 'https://github.com/microsoft/PowerToys',
    websiteUrl: 'https://learn.microsoft.com/windows/powertoys/',
    supportUrl: 'https://github.com/microsoft/PowerToys/issues',
    packageUrl: 'https://github.com/microsoft/PowerToys/releases',
    shortDescription: 'A collection of Windows utilities for window management, keyboard shortcuts, file tools and productivity.',
    description: 'Microsoft PowerToys is a set of advanced utilities for customizing and improving Windows workflows. Depending on the installed release, tools include FancyZones window layouts, PowerToys Run, Keyboard Manager, PowerRename, image resizing, colour picking, file previews and other workflow helpers. It is maintained as an open-source project by Microsoft and the community.',
    subcategories: ['Windows Utilities', 'Productivity', 'Window Management', 'Developer Tools'],
    features: ['FancyZones custom window layouts', 'PowerToys Run quick launcher', 'Keyboard Manager and shortcut remapping', 'PowerRename batch file renaming', 'Image Resizer and Color Picker utilities', 'Additional file and desktop workflow tools'],
    platforms: [{name:'Windows 10/11',icon:'⊞'}],
    systemRequirements: ['For supported Windows 10 and Windows 11 versions; exact minimum build depends on the PowerToys release.', 'Some utilities require elevated permissions or Windows shell integration.'],
    format: 'Windows installer · Microsoft Store · GitHub release packages',
    fileSize: 'Varies by release and installation method.',
    compatibility: 'Windows 10/11',
    license: 'MIT License',
    licenseNotes: 'Open-source project. Individual bundled components and dependencies may carry their own notices.',
    tags: ['Microsoft PowerToys','Windows Utilities','Productivity','FancyZones','PowerRename','Keyboard Manager','Free','Open Source','Windows 10','Windows 11'],
    featured: false, date: '2026-12-15', downloads: []
  },

  // Curated scenic Sakura wallpapers — real high-resolution photos from Unsplash.
  {
    id: "art-geneart-sakura-moonrise-fuji",
    name: "Sakura Moonrise at Mount Fuji",
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ["Wallpapers"], artViewerMode: "image",
    image: "https://images.unsplash.com/photo-1762018824220-d4a9ebda2b28?auto=format&fit=crop&crop=entropy&fm=jpg&ixlib=rb-4.1.0&q=90&w=3840&h=2160",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://unsplash.com/photos/pagoda-with-mount-fuji-and-cherry-blossoms-Y0A9rXbn4x0",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 2160,
    imageWidth: 3840,
    wallpaperSource: "https://images.unsplash.com/photo-1762018824220-d4a9ebda2b28?auto=format&fit=crop&crop=entropy&fm=jpg&ixlib=rb-4.1.0&q=90&w=3840&h=2160",
    description: "A high-resolution Japanese spring landscape with cherry blossoms, Chureito Pagoda and snow-capped Mount Fuji in the distance.",
    format: "Wallpaper · high-resolution JPG · PNG / JPG / WebP downloads",
    fileSize: "Up to 3840 × 2160 · Unsplash CDN",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'Unsplash License',
    creatorName: 'Fabio Montello · Unsplash',
    creatorUrl: "https://unsplash.com/photos/pagoda-with-mount-fuji-and-cherry-blossoms-Y0A9rXbn4x0",
    creatorOrigin: 'human',
    tags: ["sakura","mount fuji","pagoda","japan","spring","landscape","wallpaper"],
    featured: true, date: '2026-12-15', downloads: []
  },
  {
    id: "art-geneart-sakura-lake-kyoto",
    name: "Sakura Reflections at Kyoto Lake",
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ["Wallpapers"], artViewerMode: "image",
    image: "https://images.unsplash.com/photo-1775924545260-b281993d8748?auto=format&fit=crop&crop=entropy&fm=jpg&ixlib=rb-4.1.0&q=90&w=3840&h=2160",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://unsplash.com/photos/cherry-blossoms-frame-a-tranquil-lake-and-traditional-building-x1xZInV53_E",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 2160,
    imageWidth: 3840,
    wallpaperSource: "https://images.unsplash.com/photo-1775924545260-b281993d8748?auto=format&fit=crop&crop=entropy&fm=jpg&ixlib=rb-4.1.0&q=90&w=3840&h=2160",
    description: "A peaceful lake framed by blooming cherry trees and traditional Kyoto architecture, with spring colors reflected on calm water.",
    format: "Wallpaper · high-resolution JPG · PNG / JPG / WebP downloads",
    fileSize: "Up to 3840 × 2160 · Unsplash CDN",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'Unsplash License',
    creatorName: 'Ryuta · Unsplash',
    creatorUrl: "https://unsplash.com/photos/cherry-blossoms-frame-a-tranquil-lake-and-traditional-building-x1xZInV53_E",
    creatorOrigin: 'human',
    tags: ["sakura","kyoto","lake","reflection","japanese garden","spring","wallpaper"],
    featured: true, date: '2026-12-15', downloads: []
  },
  {
    id: "art-geneart-sakura-pagoda-night",
    name: "Cherry Blossoms over Lake Fuji",
    category: 'Art', type: 'art', price: 'Free',
    subcategories: ["Wallpapers"], artViewerMode: "image",
    image: "https://images.unsplash.com/photo-1741015012270-4f96ab06583a?auto=format&fit=crop&crop=entropy&fm=jpg&ixlib=rb-4.1.0&q=90&w=3840&h=2160",
    wallpaperOrientation: "Landscape",
    wallpaperSourceUrl: "https://unsplash.com/photos/cherry-blossoms-frame-mount-fuji-over-the-lake-YwQK-oY1p9A",
    wallpaperUse: "Desktop · tablet · mobile wallpaper",
    wallpaperFormats: ["PNG","JPG","WebP"],
    wallpaper: true,
    imageHeight: 2160,
    imageWidth: 3840,
    wallpaperSource: "https://images.unsplash.com/photo-1741015012270-4f96ab06583a?auto=format&fit=crop&crop=entropy&fm=jpg&ixlib=rb-4.1.0&q=90&w=3840&h=2160",
    description: "A high-resolution spring landscape with cherry blossoms framing Mount Fuji and a calm lake.",
    format: "Wallpaper · high-resolution JPG · PNG / JPG / WebP downloads",
    fileSize: "Up to 3840 × 2160 · Unsplash CDN",
    compatibility: 'Windows · macOS · Web', platforms: [],
    license: 'Unsplash License',
    creatorName: 'Kai King · Unsplash',
    creatorUrl: "https://unsplash.com/photos/cherry-blossoms-frame-mount-fuji-over-the-lake-YwQK-oY1p9A",
    creatorOrigin: 'human',
    tags: ["sakura","mount fuji","lake","japan","blossom","spring","wallpaper"],
    featured: true, date: '2026-12-15', downloads: []
  },
  {
    "id": "bonsai-bim-blender",
    "name": "Bonsai BIM",
    "category": "Tools",
    "type": "tool",
    "toolType": "Blender Add-on · BIM / IFC Authoring",
    "price": "Free",
    "image": "https://extensions.blender.org/media/thumbnails/dd/dd133623fd8fa254a5e4c77a09256e61ccab66a66d44b16aa69c3394167ecccf_1920x1080.webp",
    "subcategories": [
      "Blender Add-ons",
      "BIM & Architecture",
      "CAD & Modeling"
    ],
    "shortDescription": "A native open-source Building Information Modeling workflow inside Blender, built around the open IFC standard.",
    "description": "Bonsai (formerly BlenderBIM) turns Blender into an IFC-native BIM authoring environment. Create, inspect and edit building elements while preserving IFC properties and relationships; produce drawings, schedules and quantities; coordinate architecture, structure and MEP; and manage project information in an open BIM workflow. The Blender Extensions catalogue lists release 0.9.0 for Blender 5.1 and newer. The older 0.9.0-post1-py311 package is for Blender 4.2 LTS and is explicitly unsupported on Blender 5.1+, so choose the package that matches your Blender version.",
    "previewNote": "Authentic Bonsai interface screenshot from the official Blender Extensions listing, showing an architectural IFC model and Blender workspace.",
    "previewHeading": "OFFICIAL EXTENSION SCREENSHOT",
    "previewModeLabel": "BONSAI · BIM WORKSPACE",
    "appVersion": "0.9.0",
    "version": "0.9.0",
    "updatedDate": "September 29, 2026 · Official Blender Extensions release",
    "format": "Platform-specific Blender Extension packages",
    "fileSize": "Windows 143.9 MB · macOS Apple Silicon 140.0 MB · Linux 170.9 MB",
    "compatibility": "Blender 5.1 and newer for v0.9.0 · Windows · macOS Apple Silicon · Linux",
    "platforms": [
      {
        "name": "Blender 5.1+",
        "icon": "B"
      },
      {
        "name": "Windows",
        "icon": "⊞"
      },
      {
        "name": "macOS Apple Silicon",
        "icon": "⌘"
      },
      {
        "name": "Linux",
        "icon": "L"
      }
    ],
    "license": "GNU General Public License v3.0 or later (GPL-3.0-or-later)",
    "licenseUrl": "https://extensions.blender.org/add-ons/bonsai/",
    "creatorName": "IfcOpenShell Team",
    "developer": "IfcOpenShell",
    "creatorUrl": "https://bonsaibim.org/",
    "sourceUrl": "https://github.com/IfcOpenShell/IfcOpenShell",
    "documentationUrl": "https://docs.bonsaibim.org/",
    "officialExtensionUrl": "https://extensions.blender.org/add-ons/bonsai/",
    "systemRequirements": [
      "Blender 5.1 or newer for the v0.9.0 package.",
      "Windows, macOS Apple Silicon or Linux; choose the matching package.",
      "IFC, IDS and BCF files are read from and saved to disk.",
      "Bonsai is a substantial BIM extension and may conflict with add-ons that override the same hotkeys or dependencies."
    ],
    "features": [
      "Author and edit native IFC building elements and properties.",
      "Create architectural, structural and MEP model components.",
      "Generate coordinated 2D drawings, schedules and quantity take-offs.",
      "Manage classifications, documents, costs, tasks and construction sequencing.",
      "Coordinate project models and issues using open BIM data."
    ],
    "installationSteps": [
      "Confirm Blender 5.1 or newer before choosing the v0.9.0 release.",
      "Open Edit → Preferences → Get Extensions and allow online access if requested.",
      "Search for Bonsai and choose Install, or open the official extension page to select the matching platform package.",
      "Enable Bonsai, then open or create an IFC project from Blender's File menu."
    ],
    "tags": [
      "Blender",
      "BIM",
      "IFC",
      "Architecture",
      "MEP",
      "Open BIM",
      "GPL-3.0-or-later"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloadButtonLabel": "OPEN OFFICIAL DOWNLOAD PAGE",
    "downloads": [
      {
        "label": "Official Blender Extensions · v0.9.0",
        "platform": "Choose Windows, macOS Apple Silicon or Linux · Blender 5.1+",
        "url": "https://extensions.blender.org/add-ons/bonsai/"
      }
    ]
  },
  {
    "id": "node-wrangler-blender",
    "name": "Node Wrangler",
    "category": "Tools",
    "type": "tool",
    "toolType": "Blender Add-on · Node Editor Productivity",
    "price": "Free",
    "image": "https://docs.blender.org/manual/ja/4.1/_images/addons_node_node_wrangler_menu.png",
    "subcategories": [
      "Blender Add-ons",
      "Materials & Shading",
      "Node Workflow"
    ],
    "shortDescription": "A keyboard-driven toolkit for speeding up Blender shader, compositor and node-based workflows.",
    "description": "Node Wrangler adds shortcuts and context-menu actions for common node-editor tasks. It can quickly connect and arrange nodes, add Principled shader setups, create texture connections, reroute links, detach outputs, frame selections and reload images. The Blender Extensions version history lists version 3.54.0 for Blender 4.2 LTS and newer under GPL-2.0-or-later. Important availability note: the extension page currently marks it as unlisted by the author and not yet reviewed; use the official page/version history, inspect the source and install only if it suits your setup.",
    "previewNote": "Screenshot from the Blender 4.1 Manual showing the real Node Wrangler menu and node-editor commands. The current listed package is v3.54.0; the manual screenshot is an earlier UI reference.",
    "previewHeading": "BLENDER MANUAL SCREENSHOT",
    "previewModeLabel": "NODE WRANGLER · NODE EDITOR",
    "appVersion": "3.54.0",
    "version": "3.54.0",
    "updatedDate": "May 31, 2024 · Official Blender Extensions version history",
    "format": "Blender Extension package · historical version listing",
    "fileSize": "36.5 KB",
    "compatibility": "Blender 4.2 LTS and newer · author currently marks extension unlisted",
    "platforms": [
      {
        "name": "Blender 4.2 LTS+",
        "icon": "B"
      }
    ],
    "license": "GNU General Public License v2.0 or later (GPL-2.0-or-later)",
    "licenseUrl": "https://extensions.blender.org/add-ons/node-wrangler/versions/",
    "creatorName": "Blender Extensions Community",
    "developer": "Blender Extensions Community",
    "creatorUrl": "https://extensions.blender.org/add-ons/node-wrangler/",
    "sourceUrl": "https://projects.blender.org/blender/blender-addons",
    "documentationUrl": "https://docs.blender.org/manual/en/4.1/addons/node/node_wrangler.html",
    "officialExtensionUrl": "https://extensions.blender.org/add-ons/node-wrangler/versions/",
    "systemRequirements": [
      "Blender 4.2 LTS or newer according to the published extension metadata.",
      "Use the Shader Editor, Geometry Node Editor or Compositor with nodes enabled.",
      "Availability caution: currently unlisted by the author and marked not yet reviewed by Blender Extensions."
    ],
    "features": [
      "Quickly connect texture and shader nodes.",
      "Create common Principled BSDF and texture setups.",
      "Merge, detach, reroute and reconnect selected nodes.",
      "Frame selections, align nodes and clean up node trees.",
      "Reload linked images and use context-menu workflow shortcuts."
    ],
    "installationSteps": [
      "Open the official Node Wrangler version-history page and check whether the v3.54.0 package is still available.",
      "Review the unlisted/unreviewed status and the source code before installing.",
      "If the package is available, install it through Blender Preferences → Get Extensions or Install from Disk.",
      "Enable Node Wrangler and open a node editor to access its commands and shortcuts."
    ],
    "tags": [
      "Blender",
      "Node Wrangler",
      "Shader Editor",
      "Compositor",
      "Geometry Nodes",
      "Productivity",
      "GPL-2.0-or-later"
    ],
    "featured": false,
    "date": "2026-12-15",
    "downloadButtonLabel": "OPEN VERSION HISTORY",
    "downloads": [
      {
        "label": "Official version history · v3.54.0",
        "platform": "Unlisted by author · not yet reviewed · Blender 4.2+",
        "url": "https://extensions.blender.org/add-ons/node-wrangler/versions/"
      }
    ]
  },
  {
    "id": "material-maker",
    "name": "Material Maker",
    "category": "Tools",
    "type": "tool",
    "toolType": "Standalone Application · Procedural Materials",
    "price": "Free",
    "image": "https://raw.githubusercontent.com/RodZill4/material-maker/master/material_maker/doc/images/screenshot.png",
    "subcategories": [
      "Design & Workflow Tools",
      "Materials & Texturing",
      "Procedural Textures"
    ],
    "shortDescription": "A node-based procedural material authoring tool for generating PBR textures and reusable material graphs.",
    "description": "Material Maker is a free, open-source procedural material authoring application. Build materials from a node graph, preview the result on 3D meshes, edit pixels, use sub-nodes and modifiers, and export texture maps for game and rendering workflows. Version 1.8 was published on October 25, 2026. Official release packages are provided for Windows, Linux and macOS. The project is licensed under the MIT License.",
    "previewNote": "Real Material Maker node-graph screenshot from the official project's documentation repository.",
    "previewHeading": "OFFICIAL PROJECT SCREENSHOT",
    "previewModeLabel": "MATERIAL MAKER · NODE GRAPH",
    "appVersion": "1.8",
    "version": "1.8",
    "updatedDate": "October 25, 2026 · Official release",
    "format": "Standalone desktop application · Windows ZIP · Linux TAR.GZ · macOS DMG",
    "fileSize": "Windows 109.6 MB · Linux 98.9 MB · macOS 137.7 MB",
    "compatibility": "Windows · Linux · macOS",
    "platforms": [
      {
        "name": "Windows",
        "icon": "⊞"
      },
      {
        "name": "Linux",
        "icon": "L"
      },
      {
        "name": "macOS",
        "icon": "⌘"
      }
    ],
    "license": "MIT License",
    "licenseUrl": "https://github.com/RodZill4/material-maker/blob/master/LICENSE.md",
    "creatorName": "Rodolphe Suescun and contributors",
    "developer": "Rodolphe Suescun and contributors",
    "creatorUrl": "https://github.com/RodZill4/material-maker",
    "sourceUrl": "https://github.com/RodZill4/material-maker",
    "documentationUrl": "https://rodzilla.itch.io/material-maker",
    "officialExtensionUrl": "https://github.com/RodZill4/material-maker",
    "systemRequirements": [
      "Windows, Linux or macOS; choose the matching release package.",
      "Desktop graphics hardware suitable for 3D material previews.",
      "Downloaded release archives should be extracted or installed according to the included platform instructions."
    ],
    "features": [
      "Create procedural materials using a visual node graph.",
      "Preview materials on 3D meshes and inspect generated textures.",
      "Build reusable graphs with sub-nodes and modifiers.",
      "Export generated texture maps for downstream workflows.",
      "Use the pixel editor and customizable interface themes."
    ],
    "installationSteps": [
      "Open the official Material Maker 1.8 release page.",
      "Download the Windows ZIP, Linux TAR.GZ or macOS DMG matching your system.",
      "Extract the archive or open the DMG and follow the packaged instructions.",
      "Launch Material Maker and create a material graph or open an example."
    ],
    "tags": [
      "Procedural Materials",
      "PBR",
      "Node Graph",
      "Texture Generation",
      "Material Authoring",
      "MIT"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloadButtonLabel": "DOWNLOAD MATERIAL MAKER",
    "downloads": [
      {
        "label": "Windows · ZIP",
        "platform": "109.6 MB · v1.8",
        "url": "https://github.com/RodZill4/material-maker/releases/download/1.8/material_maker_1_8_windows.zip"
      },
      {
        "label": "Linux · TAR.GZ",
        "platform": "98.9 MB · v1.8",
        "url": "https://github.com/RodZill4/material-maker/releases/download/1.8/material_maker_1_8_linux.tar.gz"
      },
      {
        "label": "macOS · DMG",
        "platform": "137.7 MB · v1.8",
        "url": "https://github.com/RodZill4/material-maker/releases/download/1.8/material_maker_1_8.dmg"
      }
    ]
  },
  {
    "id": "godot-engine",
    "name": "Godot Engine",
    "category": "Tools",
    "type": "tool",
    "toolType": "Game Engine · Development SDK",
    "price": "Free",
    "image": "https://docs.godotengine.org/en/4.5/_images/editor_intro_editor_empty.webp",
    "subcategories": [
      "Game Engine Tools",
      "SDKs & APIs",
      "Developer Tools"
    ],
    "shortDescription": "A free, open-source 2D and 3D game engine with visual scene editing, scripting and cross-platform export.",
    "description": "Godot is a general-purpose game engine for creating 2D and 3D games and interactive applications. It includes a scene system, visual editor, animation tools, physics, UI controls, GDScript, C# support in the .NET build, and export pipelines for supported platforms. Godot 4.8 is the stable release published on December 10, 2026. The engine is MIT-licensed; third-party components may carry their own notices.",
    "previewNote": "Screenshot from the official Godot documentation showing the editor workspace. This reference image is from the Godot 4.5 manual; the listed current stable release is Godot 4.8.",
    "previewHeading": "OFFICIAL DOCUMENTATION SCREENSHOT",
    "previewModeLabel": "GODOT · EDITOR WORKSPACE",
    "appVersion": "4.8-stable",
    "version": "4.8-stable",
    "updatedDate": "December 10, 2026 · Stable release",
    "format": "Standalone desktop application · Standard and .NET builds",
    "fileSize": "Platform and build dependent · Windows x64 about 68 MB",
    "compatibility": "Windows · macOS · Linux · export targets depend on templates and SDKs",
    "platforms": [
      {
        "name": "Windows",
        "icon": "⊞"
      },
      {
        "name": "macOS",
        "icon": "⌘"
      },
      {
        "name": "Linux",
        "icon": "L"
      }
    ],
    "license": "MIT License · third-party notices apply",
    "licenseUrl": "https://godotengine.org/license/",
    "creatorName": "Godot Engine contributors",
    "developer": "Godot Engine contributors",
    "creatorUrl": "https://godotengine.org/",
    "sourceUrl": "https://github.com/godotengine/godot",
    "documentationUrl": "https://docs.godotengine.org/en/stable/",
    "officialExtensionUrl": "https://godotengine.org/download/archive/",
    "systemRequirements": [
      "64-bit Windows, macOS or Linux build; choose the correct architecture.",
      "Godot 4.8 recommends Vulkan 1.0-compatible hardware; OpenGL 3.3 / OpenGL ES 3.0 is the stated minimum.",
      "The .NET build requires a compatible .NET SDK for C# projects.",
      "Exporting to some platforms requires their respective export templates and platform SDKs."
    ],
    "features": [
      "Build 2D and 3D games with a scene-based editor.",
      "Write gameplay in GDScript or use C# with the .NET build.",
      "Use built-in animation, physics, UI, audio and rendering tools.",
      "Create reusable nodes, scenes and custom editor tools.",
      "Export projects to multiple desktop, mobile and web targets."
    ],
    "installationSteps": [
      "Open the official Godot 4.8 download archive.",
      "Choose the standard or .NET build for your OS and architecture.",
      "Extract the downloaded archive; the standard desktop build is self-contained.",
      "Launch Godot, create a project and install export templates when you need to publish."
    ],
    "tags": [
      "Godot",
      "Game Engine",
      "2D",
      "3D",
      "GDScript",
      "C#",
      "Open Source",
      "MIT"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloadButtonLabel": "DOWNLOAD GODOT 4.8",
    "downloads": [
      {
        "label": "Official Godot 4.8 downloads",
        "platform": "Windows · macOS · Linux · standard and .NET builds",
        "url": "https://godotengine.org/download/archive/"
      }
    ]
  },
  {
    "id": "vulkan-sdk-lunarg",
    "name": "Vulkan SDK",
    "category": "Tools",
    "type": "tool",
    "toolType": "Graphics SDK · Developer Tools",
    "price": "Free",
    "image": "https://vulkan.lunarg.com/doc/view/1.4.335.0/windows/images/1-layers.png",
    "subcategories": [
      "SDKs & APIs",
      "Developer Tools",
      "Game Engine Tools"
    ],
    "shortDescription": "A cross-platform Vulkan development kit with validation layers, shader tools, loaders and graphics debugging utilities.",
    "description": "The LunarG Vulkan SDK is a curated developer toolkit for applications using the Vulkan graphics and compute API. It bundles Vulkan headers and loader components, validation layers, shader compilers and tools such as Vulkan Configurator, GFXReconstruct and the Vulkan Profiles toolset. The newest version found in LunarG's official download portal is 1.4.363.1, released November 3, 2026. It is free to download, but the SDK contains multiple components with their own open-source or third-party license notices; do not treat the whole SDK as having one blanket license.",
    "previewNote": "Real Vulkan Configurator screenshot from LunarG documentation. This screenshot is from SDK 1.4.335.0 and shows the validation-layer configuration interface; the listing points to the newer 1.4.363.1 SDK.",
    "previewHeading": "LUNARG DOCUMENTATION SCREENSHOT",
    "previewModeLabel": "VULKAN CONFIGURATOR · VALIDATION LAYERS",
    "appVersion": "1.4.363.1",
    "version": "1.4.363.1",
    "updatedDate": "November 3, 2026 · Official SDK portal release",
    "format": "Platform SDK installer / archive",
    "fileSize": "Windows x64 about 289 MB · Linux x86_64 about 349 MB · varies by platform",
    "compatibility": "Windows · Linux · macOS via LunarG's KosmicKrisp support; GPU/driver support is hardware-dependent",
    "platforms": [
      {
        "name": "Windows x64",
        "icon": "⊞"
      },
      {
        "name": "Linux x86_64",
        "icon": "L"
      },
      {
        "name": "macOS / Apple Silicon",
        "icon": "⌘"
      }
    ],
    "license": "Free SDK · individual components have separate licenses; consult the installed third-party notices",
    "licenseUrl": "https://www.lunarg.com/products/vulkan-sdk/",
    "creatorName": "LunarG · Vulkan / Khronos ecosystem",
    "developer": "LunarG",
    "creatorUrl": "https://www.lunarg.com/",
    "sourceUrl": "https://github.com/KhronosGroup/Vulkan-Samples",
    "documentationUrl": "https://vulkan.lunarg.com/doc/sdk/latest/windows/getting_started.html",
    "officialExtensionUrl": "https://vulkan.lunarg.com/sdk/home/",
    "systemRequirements": [
      "A supported Windows, Linux or macOS development environment.",
      "A Vulkan-capable graphics driver and GPU for running Vulkan applications.",
      "Platform compiler and build tools for the selected SDK workflow.",
      "The macOS path uses the SDK's KosmicKrisp Vulkan-over-Metal implementation; check its support status for your hardware."
    ],
    "features": [
      "Vulkan headers, loader and API support for native graphics and compute development.",
      "Validation layers for detecting API misuse and debugging.",
      "Vulkan Configurator for enabling and ordering layers.",
      "Shader compilers and SPIR-V tools for shader development.",
      "GFXReconstruct and additional capture, replay and diagnostics tools."
    ],
    "installationSteps": [
      "Open LunarG's official Vulkan SDK download portal.",
      "Choose your operating system and architecture; verify the listed release is 1.4.363.1 or newer.",
      "Download and run the installer or extract the platform archive.",
      "Follow the Getting Started Guide to configure environment variables, validation layers and build tools."
    ],
    "tags": [
      "Vulkan",
      "Graphics API",
      "GPU",
      "Shader Tools",
      "Validation Layers",
      "Debugging",
      "SDK"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloadButtonLabel": "OPEN VULKAN SDK DOWNLOADS",
    "downloads": [
      {
        "label": "Official LunarG SDK portal",
        "platform": "Current installers for Windows, Linux and macOS",
        "url": "https://vulkan.lunarg.com/sdk/home/"
      }
    ]
  },
  {
    "id": "openxr-sdk",
    "name": "OpenXR SDK",
    "category": "Tools",
    "type": "tool",
    "toolType": "XR SDK · Cross-platform API",
    "price": "Free",
    "image": "https://developer-docs.magicleap.cloud/assets/ideal-img/hello_xr_virtual.bf23c3c.640.jpg",
    "subcategories": [
      "SDKs & APIs",
      "Game Engine Tools",
      "Developer Tools"
    ],
    "shortDescription": "The Khronos open-source SDK for developing applications against the OpenXR cross-platform XR API.",
    "description": "The OpenXR SDK provides headers, loader components, API layers, generated bindings and sample code for applications using the OpenXR standard. The current official GitHub release is 1.1.65, published October 16, 2026. It helps developers target compatible VR and AR runtimes through one API. Important: the SDK is not an XR runtime and does not by itself make a headset work; the target device or platform must provide a compatible OpenXR runtime.",
    "previewNote": "Hello XR sample screenshot from Magic Leap developer documentation. It shows the simple colored-cube scene used to demonstrate OpenXR rendering and controller/head-pose tracking.",
    "previewHeading": "OPENXR SAMPLE APPLICATION",
    "previewModeLabel": "HELLO XR · SAMPLE SCENE",
    "appVersion": "1.1.65",
    "version": "1.1.65",
    "updatedDate": "October 16, 2026 · Official Khronos release",
    "format": "Source SDK · C/C++ headers and loader · .NET loader NuGet package",
    "fileSize": "Source build size varies · NuGet loader package about 1.9 MB",
    "compatibility": "Windows · Linux · Android and other platforms supported by the chosen runtime and build configuration",
    "platforms": [
      {
        "name": "Windows",
        "icon": "⊞"
      },
      {
        "name": "Linux",
        "icon": "L"
      },
      {
        "name": "Android / XR devices",
        "icon": "▣"
      }
    ],
    "license": "Apache License 2.0",
    "licenseUrl": "https://github.com/KhronosGroup/OpenXR-SDK/blob/main/LICENSE",
    "creatorName": "Khronos Group",
    "developer": "Khronos Group",
    "creatorUrl": "https://www.khronos.org/openxr/",
    "sourceUrl": "https://github.com/KhronosGroup/OpenXR-SDK",
    "documentationUrl": "https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html",
    "officialExtensionUrl": "https://github.com/KhronosGroup/OpenXR-SDK/releases",
    "systemRequirements": [
      "C/C++ toolchain and CMake for building the SDK from source.",
      "A compatible OpenXR runtime supplied by the target headset, OS or platform.",
      "Hardware and graphics drivers supported by the selected runtime.",
      "The SDK package does not include the device runtime."
    ],
    "features": [
      "OpenXR headers and loader for the cross-platform XR API.",
      "API layers and generated extension support.",
      "Hello XR sample application for testing a runtime.",
      "Support for core and extension API workflows across XR vendors.",
      "Loader package and source code for application developers."
    ],
    "installationSteps": [
      "Open the official Khronos OpenXR SDK release page and select v1.1.65.",
      "Download the source release or the loader package appropriate to your build system.",
      "Build the SDK using the project's CMake instructions if using the source distribution.",
      "Install or enable a compatible OpenXR runtime from your headset or platform vendor.",
      "Build and run the Hello XR sample to test your runtime."
    ],
    "tags": [
      "OpenXR",
      "VR",
      "AR",
      "XR",
      "Khronos",
      "SDK",
      "Apache-2.0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloadButtonLabel": "OPEN OPENXR SDK RELEASES",
    "downloads": [
      {
        "label": "OpenXR SDK · Official releases",
        "platform": "Source SDK, release notes and loader package",
        "url": "https://github.com/KhronosGroup/OpenXR-SDK/releases"
      },
      {
        "label": "OpenXR Loader · NuGet",
        "platform": "v1.1.65 · .NET loader package",
        "url": "https://github.com/KhronosGroup/OpenXR-SDK/releases/download/release-1.1.65/OpenXR.Loader.1.1.65.nupkg"
      }
    ]
  },
  {
    "id": "opencolorio-sdk",
    "name": "OpenColorIO",
    "category": "Tools",
    "type": "tool",
    "toolType": "Color Management SDK · Pipeline API",
    "price": "Free",
    "image": "https://community.acescentral.com/uploads/default/original/2X/6/61de7ecebea223e81a049aaa5102324f5b0503be.jpeg",
    "subcategories": [
      "SDKs & APIs",
      "Pipeline Tools",
      "Design & Workflow Tools"
    ],
    "shortDescription": "An open-source color-management library for consistent color spaces and display transforms across creative pipelines.",
    "description": "OpenColorIO (OCIO) is a color-management library and configuration system used in visual effects, animation, games and post-production. It provides color-space and display/view transforms, supports ACES workflows, and integrates into applications through its C++ and Python APIs. Version 2.6.0 is the current official release and was published October 1, 2026. OpenColorIO is licensed under BSD 3-Clause. This is a developer library and pipeline component, not a standalone image editor.",
    "previewNote": "Screenshot from the ACES community showing OpenColorIO controls inside an application. It illustrates an OCIO integration and color-management workflow; OpenColorIO itself is a library/API rather than a standalone desktop GUI.",
    "previewHeading": "OPENCOLORIO IN-APPLICATION SCREENSHOT",
    "previewModeLabel": "OCIO · COLOR MANAGEMENT PANEL",
    "appVersion": "2.6.0",
    "version": "2.6.0",
    "updatedDate": "October 1, 2026 · Official release",
    "format": "Source archive · C++ library · Python bindings",
    "fileSize": "Source archive 13.6 MB · compiled package size depends on platform and build",
    "compatibility": "Cross-platform C++ build · Windows · Linux · macOS; application integrations depend on their own builds",
    "platforms": [
      {
        "name": "Windows",
        "icon": "⊞"
      },
      {
        "name": "Linux",
        "icon": "L"
      },
      {
        "name": "macOS",
        "icon": "⌘"
      },
      {
        "name": "C++ / Python",
        "icon": "{}"
      }
    ],
    "license": "BSD 3-Clause License",
    "licenseUrl": "https://github.com/AcademySoftwareFoundation/OpenColorIO/blob/main/LICENSE",
    "creatorName": "Academy Software Foundation · OpenColorIO contributors",
    "developer": "Academy Software Foundation",
    "creatorUrl": "https://opencolorio.org/",
    "sourceUrl": "https://github.com/AcademySoftwareFoundation/OpenColorIO",
    "documentationUrl": "https://opencolorio.readthedocs.io/en/latest/",
    "officialExtensionUrl": "https://github.com/AcademySoftwareFoundation/OpenColorIO/releases",
    "systemRequirements": [
      "C++ development environment and CMake for building from source.",
      "Python support is available through the project's bindings and build configuration.",
      "Applications must be built with or otherwise integrate a compatible OCIO version.",
      "The library does not provide a general-purpose standalone image-editing interface."
    ],
    "features": [
      "Consistent color-space conversions across DCC, VFX and post-production applications.",
      "Display and view transforms for monitor and output workflows.",
      "ACES-based CG and Studio configuration support.",
      "C++ API and Python bindings for pipeline integration.",
      "Configuration compatibility validation and improved color interoperability."
    ],
    "installationSteps": [
      "Open the official OpenColorIO v2.6.0 release page.",
      "Download the source archive or use the package manager supported by your development environment.",
      "Build with the project's CMake instructions and required dependencies.",
      "Configure your application or pipeline to use the desired OCIO config; the documentation describes built-in ACES configurations and config paths."
    ],
    "tags": [
      "OpenColorIO",
      "OCIO",
      "ACES",
      "Color Management",
      "VFX",
      "Pipeline",
      "C++",
      "Python",
      "BSD-3-Clause"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloadButtonLabel": "DOWNLOAD OPENCOLORIO SOURCE",
    "downloads": [
      {
        "label": "OpenColorIO 2.6.0 · Source TAR.GZ",
        "platform": "14.2 MB · official source archive",
        "url": "https://github.com/AcademySoftwareFoundation/OpenColorIO/releases/download/v2.6.0/OpenColorIO-2.6.0.tar.gz"
      },
      {
        "label": "Official GitHub releases",
        "platform": "Source archives and release notes",
        "url": "https://github.com/AcademySoftwareFoundation/OpenColorIO/releases"
      }
    ]
  },
  {
    "id": "art-polyhaven-hdri-kloofendal_overcast",
    "name": "Kloofendal Overcast",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/kloofendal_overcast.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "kloofendal_overcast",
    "polyhavenPage": "https://polyhaven.com/a/kloofendal_overcast",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_overcast_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/kloofendal_overcast_2k.hdr"
    },
    "description": "Soft overcast daylight over a rocky grassland hilltop, with broad diffused natural illumination.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/kloofendal_overcast",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-kloofendal_misty_morning",
    "name": "Kloofendal Misty Morning",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/kloofendal_misty_morning.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "kloofendal_misty_morning",
    "polyhavenPage": "https://polyhaven.com/a/kloofendal_misty_morning",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_misty_morning_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/kloofendal_misty_morning_2k.hdr"
    },
    "description": "A misty early-morning outdoor environment with subdued sky light and atmospheric depth.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/kloofendal_misty_morning",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-kloofendal_43d_clear",
    "name": "Kloofendal 43D Clear",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/kloofendal_43d_clear.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "kloofendal_43d_clear",
    "polyhavenPage": "https://polyhaven.com/a/kloofendal_43d_clear",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_43d_clear_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/kloofendal_43d_clear_2k.hdr"
    },
    "description": "Clear natural daylight with a bright open sky for outdoor lighting and reflections.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/kloofendal_43d_clear",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-kloofendal_38d_partly_cloudy",
    "name": "Kloofendal 38D Partly Cloudy",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/kloofendal_38d_partly_cloudy.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "kloofendal_38d_partly_cloudy",
    "polyhavenPage": "https://polyhaven.com/a/kloofendal_38d_partly_cloudy",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloofendal_38d_partly_cloudy_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/kloofendal_38d_partly_cloudy_2k.hdr"
    },
    "description": "Open outdoor landscape under broken cloud cover with natural directional daylight.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/kloofendal_38d_partly_cloudy",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-brown_photostudio_02",
    "name": "Brown Photostudio 02",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/brown_photostudio_02.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "brown_photostudio_02",
    "polyhavenPage": "https://polyhaven.com/a/brown_photostudio_02",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/brown_photostudio_02_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/brown_photostudio_02_2k.hdr"
    },
    "description": "A warm brown studio environment for product rendering, portraits and controlled reflections.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/brown_photostudio_02",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-studio_small_03",
    "name": "Studio Small 03",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/studio_small_03.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "studio_small_03",
    "polyhavenPage": "https://polyhaven.com/a/studio_small_03",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_03_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_03_2k.hdr"
    },
    "description": "A compact photographic studio environment with soft, balanced studio lighting.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/studio_small_03",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-qwantani_dusk_2",
    "name": "Qwantani Dusk 2",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/qwantani_dusk_2.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "qwantani_dusk_2",
    "polyhavenPage": "https://polyhaven.com/a/qwantani_dusk_2",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/qwantani_dusk_2_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/qwantani_dusk_2_2k.hdr"
    },
    "description": "A dusk environment with warm low-angle sunlight and a dramatic outdoor sky.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/qwantani_dusk_2",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-autumn_meadow",
    "name": "Autumn Meadow",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/autumn_meadow.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "autumn_meadow",
    "polyhavenPage": "https://polyhaven.com/a/autumn_meadow",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/autumn_meadow_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/autumn_meadow_2k.hdr"
    },
    "description": "A calm autumn meadow environment with warm seasonal light and natural landscape detail.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/autumn_meadow",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-autumn_hill_view",
    "name": "Autumn Hill View",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/autumn_hill_view.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "autumn_hill_view",
    "polyhavenPage": "https://polyhaven.com/a/autumn_hill_view",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/autumn_hill_view_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/autumn_hill_view_2k.hdr"
    },
    "description": "A broad autumn hillside and valley environment under warm natural sunlight.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/autumn_hill_view",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-hdri-sunset_jhbcentral",
    "name": "Sunset Johannesburg Central",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Environment Images"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/sunset_jhbcentral.png?width=1280&height=720&format=webp",
    "polyhavenType": "hdri",
    "polyhavenId": "sunset_jhbcentral",
    "polyhavenPage": "https://polyhaven.com/a/sunset_jhbcentral",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/sunset_jhbcentral_1k.hdr",
      "2k": "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/sunset_jhbcentral_2k.hdr"
    },
    "description": "An urban sunset environment with warm late-day sky and city reflections.",
    "format": "Equirectangular 32-bit Radiance HDR · 1K / 2K",
    "fileSize": "Original 1K and 2K HDR files",
    "wallpaperUse": "Environment lighting · reflections · sky backgrounds",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/sunset_jhbcentral",
    "tags": [
      "Poly Haven",
      "HDRI",
      "environment",
      "lighting",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-rusty_metal_02",
    "name": "Rusty Metal 02",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/rusty_metal_02.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "rusty_metal_02",
    "polyhavenPage": "https://polyhaven.com/a/rusty_metal_02",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/rusty_metal_02/rusty_metal_02_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/rusty_metal_02/rusty_metal_02_diff_2k.jpg"
    },
    "description": "Weathered orange-brown painted metal with rust blooms and worn surface detail.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/rusty_metal_02",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-aerial_beach_01",
    "name": "Aerial Beach 01",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/aerial_beach_01.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "aerial_beach_01",
    "polyhavenPage": "https://polyhaven.com/a/aerial_beach_01",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/aerial_beach_01/aerial_beach_01_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/aerial_beach_01/aerial_beach_01_diff_2k.jpg"
    },
    "description": "Aerial sand and shallow coastal water with natural ripples and shoreline variation.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/aerial_beach_01",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-marble_01",
    "name": "Marble 01",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/marble_01.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "marble_01",
    "polyhavenPage": "https://polyhaven.com/a/marble_01",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/marble_01/marble_01_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/marble_01/marble_01_diff_2k.jpg"
    },
    "description": "Polished natural marble with fine veining and subtle mineral variation.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/marble_01",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-snow_02",
    "name": "Snow 02",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/snow_02.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "snow_02",
    "polyhavenPage": "https://polyhaven.com/a/snow_02",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/snow_02/snow_02_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/snow_02/snow_02_diff_2k.jpg"
    },
    "description": "Photogrammetry-based snow surface with soft granular detail and natural undulation.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/snow_02",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-concrete_floor_01",
    "name": "Concrete Floor 01",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/concrete_floor_01.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "concrete_floor_01",
    "polyhavenPage": "https://polyhaven.com/a/concrete_floor_01",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_floor_01/concrete_floor_01_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/concrete_floor_01/concrete_floor_01_diff_2k.jpg"
    },
    "description": "Scanned concrete floor with subtle aggregate, wear and surface roughness.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/concrete_floor_01",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-metal_plate",
    "name": "Metal Plate",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/metal_plate.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "metal_plate",
    "polyhavenPage": "https://polyhaven.com/a/metal_plate",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/metal_plate/metal_plate_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/metal_plate/metal_plate_diff_2k.jpg"
    },
    "description": "Industrial metal plate with fine surface marks and realistic reflectance.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/metal_plate",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-rocky_terrain_02",
    "name": "Rocky Terrain 02",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/rocky_terrain_02.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "rocky_terrain_02",
    "polyhavenPage": "https://polyhaven.com/a/rocky_terrain_02",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/rocky_terrain_02/rocky_terrain_02_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/rocky_terrain_02/rocky_terrain_02_diff_2k.jpg"
    },
    "description": "Natural rocky ground material with varied stone fragments and fine relief.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/rocky_terrain_02",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-forrest_ground_01",
    "name": "Forest Ground 01",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/forrest_ground_01.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "forrest_ground_01",
    "polyhavenPage": "https://polyhaven.com/a/forrest_ground_01",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/forrest_ground_01/forrest_ground_01_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/forrest_ground_01/forrest_ground_01_diff_2k.jpg"
    },
    "description": "Forest floor with soil, small stones, leaf litter and organic detail.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/forrest_ground_01",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-metal_plate_02",
    "name": "Metal Plate 02",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/metal_plate_02.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "metal_plate_02",
    "polyhavenPage": "https://polyhaven.com/a/metal_plate_02",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/metal_plate_02/metal_plate_02_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/metal_plate_02/metal_plate_02_diff_2k.jpg"
    },
    "description": "A second industrial sheet-metal surface with realistic wear and material response.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/metal_plate_02",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  },
  {
    "id": "art-polyhaven-texture-concrete_floor_02",
    "name": "Concrete Floor 02",
    "category": "Art",
    "type": "art",
    "price": "Free",
    "subcategories": [
      "Textures"
    ],
    "artViewerMode": "image",
    "image": "https://cdn.polyhaven.com/asset_img/primary/concrete_floor_02.png?width=960&height=960&format=webp",
    "polyhavenType": "texture",
    "polyhavenId": "concrete_floor_02",
    "polyhavenPage": "https://polyhaven.com/a/concrete_floor_02",
    "polyhavenDownloads": {
      "1k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/concrete_floor_02/concrete_floor_02_diff_1k.jpg",
      "2k": "https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/concrete_floor_02/concrete_floor_02_diff_2k.jpg"
    },
    "description": "A scanned concrete floor surface for architectural and game environments.",
    "format": "PBR surface texture · 1K / 2K JPG diffuse map",
    "fileSize": "1K and 2K diffuse maps · full PBR map sets on source page",
    "wallpaperUse": "3D materials · Blender · Unreal Engine · Unity",
    "license": "CC0 1.0 · Poly Haven",
    "creatorName": "Poly Haven contributors",
    "creatorUrl": "https://polyhaven.com/a/concrete_floor_02",
    "tags": [
      "Poly Haven",
      "PBR",
      "texture",
      "material",
      "CC0"
    ],
    "featured": true,
    "date": "2026-12-15",
    "downloads": []
  }
];
 
// Real UI Audio files uploaded individually to assets/sound-1.
const UI_AUDIO_MANIFEST = [
  {
    "fileName": "click1.ogg",
    "sizeBytes": 4983,
    "name": "Button Click 01",
    "subcategory": "Button Clicks",
    "audioType": "Button Click",
    "description": "A short user-interface click sound for button activation, menu selection and general interaction feedback.",
    "tags": [
      "ui",
      "interface",
      "button",
      "click",
      "menu",
      "game ui"
    ]
  },
  {
    "fileName": "click2.ogg",
    "sizeBytes": 4656,
    "name": "Button Click 02",
    "subcategory": "Button Clicks",
    "audioType": "Button Click",
    "description": "A short user-interface click sound for button activation, menu selection and general interaction feedback.",
    "tags": [
      "ui",
      "interface",
      "button",
      "click",
      "menu",
      "game ui"
    ]
  },
  {
    "fileName": "click3.ogg",
    "sizeBytes": 4880,
    "name": "Button Click 03",
    "subcategory": "Button Clicks",
    "audioType": "Button Click",
    "description": "A short user-interface click sound for button activation, menu selection and general interaction feedback.",
    "tags": [
      "ui",
      "interface",
      "button",
      "click",
      "menu",
      "game ui"
    ]
  },
  {
    "fileName": "click4.ogg",
    "sizeBytes": 4558,
    "name": "Button Click 04",
    "subcategory": "Button Clicks",
    "audioType": "Button Click",
    "description": "A short user-interface click sound for button activation, menu selection and general interaction feedback.",
    "tags": [
      "ui",
      "interface",
      "button",
      "click",
      "menu",
      "game ui"
    ]
  },
  {
    "fileName": "click5.ogg",
    "sizeBytes": 4532,
    "name": "Button Click 05",
    "subcategory": "Button Clicks",
    "audioType": "Button Click",
    "description": "A short user-interface click sound for button activation, menu selection and general interaction feedback.",
    "tags": [
      "ui",
      "interface",
      "button",
      "click",
      "menu",
      "game ui"
    ]
  },
  {
    "fileName": "mouseclick1.ogg",
    "sizeBytes": 4686,
    "name": "Mouse Click",
    "subcategory": "Mouse Actions",
    "audioType": "Mouse Press",
    "description": "A short mouse-button press sound for pointer interaction and interface feedback.",
    "tags": [
      "ui",
      "interface",
      "mouse",
      "click",
      "press",
      "pointer"
    ]
  },
  {
    "fileName": "mouserelease1.ogg",
    "sizeBytes": 4775,
    "name": "Mouse Release",
    "subcategory": "Mouse Actions",
    "audioType": "Mouse Release",
    "description": "A short mouse-button release sound for pointer interaction and interface feedback.",
    "tags": [
      "ui",
      "interface",
      "mouse",
      "release",
      "pointer"
    ]
  },
  {
    "fileName": "rollover1.ogg",
    "sizeBytes": 5932,
    "name": "Hover Rollover 01",
    "subcategory": "Hover & Rollover",
    "audioType": "Hover Sound",
    "description": "A short hover or rollover sound for menu items, selectable controls and interface focus feedback.",
    "tags": [
      "ui",
      "interface",
      "hover",
      "rollover",
      "menu",
      "focus"
    ]
  },
  {
    "fileName": "rollover2.ogg",
    "sizeBytes": 4701,
    "name": "Hover Rollover 02",
    "subcategory": "Hover & Rollover",
    "audioType": "Hover Sound",
    "description": "A short hover or rollover sound for menu items, selectable controls and interface focus feedback.",
    "tags": [
      "ui",
      "interface",
      "hover",
      "rollover",
      "menu",
      "focus"
    ]
  },
  {
    "fileName": "rollover3.ogg",
    "sizeBytes": 4778,
    "name": "Hover Rollover 03",
    "subcategory": "Hover & Rollover",
    "audioType": "Hover Sound",
    "description": "A short hover or rollover sound for menu items, selectable controls and interface focus feedback.",
    "tags": [
      "ui",
      "interface",
      "hover",
      "rollover",
      "menu",
      "focus"
    ]
  },
  {
    "fileName": "rollover4.ogg",
    "sizeBytes": 5188,
    "name": "Hover Rollover 04",
    "subcategory": "Hover & Rollover",
    "audioType": "Hover Sound",
    "description": "A short hover or rollover sound for menu items, selectable controls and interface focus feedback.",
    "tags": [
      "ui",
      "interface",
      "hover",
      "rollover",
      "menu",
      "focus"
    ]
  },
  {
    "fileName": "rollover5.ogg",
    "sizeBytes": 5258,
    "name": "Hover Rollover 05",
    "subcategory": "Hover & Rollover",
    "audioType": "Hover Sound",
    "description": "A short hover or rollover sound for menu items, selectable controls and interface focus feedback.",
    "tags": [
      "ui",
      "interface",
      "hover",
      "rollover",
      "menu",
      "focus"
    ]
  },
  {
    "fileName": "rollover6.ogg",
    "sizeBytes": 5385,
    "name": "Hover Rollover 06",
    "subcategory": "Hover & Rollover",
    "audioType": "Hover Sound",
    "description": "A short hover or rollover sound for menu items, selectable controls and interface focus feedback.",
    "tags": [
      "ui",
      "interface",
      "hover",
      "rollover",
      "menu",
      "focus"
    ]
  },
  {
    "fileName": "switch1.ogg",
    "sizeBytes": 6104,
    "name": "Switch Toggle 01",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch2.ogg",
    "sizeBytes": 6042,
    "name": "Switch Toggle 02",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch3.ogg",
    "sizeBytes": 6270,
    "name": "Switch Toggle 03",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch4.ogg",
    "sizeBytes": 6477,
    "name": "Switch Toggle 04",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch5.ogg",
    "sizeBytes": 6181,
    "name": "Switch Toggle 05",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch6.ogg",
    "sizeBytes": 6610,
    "name": "Switch Toggle 06",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch7.ogg",
    "sizeBytes": 5707,
    "name": "Switch Toggle 07",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch8.ogg",
    "sizeBytes": 6253,
    "name": "Switch Toggle 08",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch9.ogg",
    "sizeBytes": 6009,
    "name": "Switch Toggle 09",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch10.ogg",
    "sizeBytes": 6456,
    "name": "Switch Toggle 10",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch11.ogg",
    "sizeBytes": 6248,
    "name": "Switch Toggle 11",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch12.ogg",
    "sizeBytes": 4588,
    "name": "Switch Toggle 12",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch13.ogg",
    "sizeBytes": 4467,
    "name": "Switch Toggle 13",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch14.ogg",
    "sizeBytes": 4522,
    "name": "Switch Toggle 14",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch15.ogg",
    "sizeBytes": 6325,
    "name": "Switch Toggle 15",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch16.ogg",
    "sizeBytes": 6991,
    "name": "Switch Toggle 16",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch17.ogg",
    "sizeBytes": 6686,
    "name": "Switch Toggle 17",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch18.ogg",
    "sizeBytes": 7633,
    "name": "Switch Toggle 18",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch19.ogg",
    "sizeBytes": 7177,
    "name": "Switch Toggle 19",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch20.ogg",
    "sizeBytes": 6965,
    "name": "Switch Toggle 20",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch21.ogg",
    "sizeBytes": 7453,
    "name": "Switch Toggle 21",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch22.ogg",
    "sizeBytes": 7116,
    "name": "Switch Toggle 22",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch23.ogg",
    "sizeBytes": 7177,
    "name": "Switch Toggle 23",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch24.ogg",
    "sizeBytes": 6340,
    "name": "Switch Toggle 24",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch25.ogg",
    "sizeBytes": 7130,
    "name": "Switch Toggle 25",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch26.ogg",
    "sizeBytes": 6031,
    "name": "Switch Toggle 26",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch27.ogg",
    "sizeBytes": 6445,
    "name": "Switch Toggle 27",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch28.ogg",
    "sizeBytes": 5916,
    "name": "Switch Toggle 28",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch29.ogg",
    "sizeBytes": 6769,
    "name": "Switch Toggle 29",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch30.ogg",
    "sizeBytes": 7151,
    "name": "Switch Toggle 30",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch31.ogg",
    "sizeBytes": 8180,
    "name": "Switch Toggle 31",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch32.ogg",
    "sizeBytes": 7868,
    "name": "Switch Toggle 32",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch33.ogg",
    "sizeBytes": 8530,
    "name": "Switch Toggle 33",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch34.ogg",
    "sizeBytes": 7910,
    "name": "Switch Toggle 34",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch35.ogg",
    "sizeBytes": 6935,
    "name": "Switch Toggle 35",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch36.ogg",
    "sizeBytes": 6616,
    "name": "Switch Toggle 36",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch37.ogg",
    "sizeBytes": 6822,
    "name": "Switch Toggle 37",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  },
  {
    "fileName": "switch38.ogg",
    "sizeBytes": 7303,
    "name": "Switch Toggle 38",
    "subcategory": "Switches & Toggles",
    "audioType": "Switch / Toggle",
    "description": "A short switch or toggle sound for changing interface settings, options and on/off controls.",
    "tags": [
      "ui",
      "interface",
      "switch",
      "toggle",
      "on",
      "off"
    ]
  }
];
function formatGeneArtAudioFileSize(bytes) {
  const size = Number(bytes) || 0;
  return size < 1024 ? size + ' B' : (size / 1024).toFixed(1) + ' KB';
}
function formatGeneArtAudioDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return 'Not available';
  if (seconds < 10) return seconds.toFixed(1) + ' sec';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return minutes + ':' + String(remainder).padStart(2, '0');
}
const UI_AUDIO_ASSETS = UI_AUDIO_MANIFEST.map(file => ({
  id: 'ui-audio-' + file.fileName.replace(/\.ogg$/i, ''),
  name: file.name,
  category: 'Audio',
  type: 'audio',
  price: 'Free',
  image: 'assets/audio-previews/ambient-soundscape.svg',
  audioFile: 'assets/sound-1/' + file.fileName,
  audioFilename: file.fileName,
  sizeBytes: file.sizeBytes,
  description: file.description,
  format: 'OGG Vorbis (.ogg)',
  fileSize: formatGeneArtAudioFileSize(file.sizeBytes),
  compatibility: 'Web browsers and game engines supporting OGG Vorbis',
  audioType: file.audioType,
  duration: 'Read from the audio file',
  // Add durationSeconds (numeric seconds) to new manifest entries when known.
  durationSeconds: typeof file.durationSeconds === 'number' ? file.durationSeconds : null,
  sampleRate: 'Original OGG Vorbis encoding',
  subcategories: [file.subcategory],
  downloadFormats: ['OGG'],
  creatorName: 'Kenney Vleugels (Kenney.nl)',
  creatorUrl: 'https://kenney.nl',
  creatorOrigin: 'human',
  license: 'CC0 1.0 Universal',
  platforms: [{ name: 'Web', icon: '◎' }, { name: 'Unreal Engine', icon: 'U' }, { name: 'Unity', icon: '◈' }],
  tags: file.tags,
  featured: false,
  date: '2026-12-11',
  downloads: []
}));
for (let audioIndex = ASSETS.length - 1; audioIndex >= 0; audioIndex--) {
  if (ASSETS[audioIndex] && ASSETS[audioIndex].category === 'Audio') ASSETS.splice(audioIndex, 1);
}
ASSETS.push(...UI_AUDIO_ASSETS);
 

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const STORAGE_KEY = 'geneart_saved_assets_v3';
const SOUND_KEY = 'geneart_interface_sound_v1';
const state = {
  category: 'all', subcategory: 'all', quickFilter: 'all', search: '', type: 'all', sort: 'featured', audioVisibleLimit: 30,
  saved: readSaved(), soundEnabled: readSoundPreference()
};
let toastTimer = 0;
let downloadAnimationTimer = 0;
let lastFocusedElement = null;
let geneArtHomeScrollY = 0;
let geneArtHomeScrollAnchor = null;
let geneArtHomeScrollAnchorTop = 0;
let audioContext = null;
let lastScrollSound = 0;
let lastHoverSound = 0;

function readSaved() {
  try {
    const data = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(data) ? data.filter(id => typeof id === 'string') : [];
  } catch (_) { return []; }
}
function persistSaved() {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved)); }
  catch (error) { console.warn('GeneArt could not save favourites in this browser.', error); }
}
function readSoundPreference() {
  try { return window.localStorage.getItem(SOUND_KEY) !== 'off'; }
  catch (_) { return true; }
}
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function getCreatorOriginInfo(asset) {
  const origin = String(asset && asset.creatorOrigin || '').trim().toLowerCase();
  if (origin === 'ai') return { key: 'ai', label: 'MADE BY AI' };
  if (origin === 'human') return { key: 'human', label: 'MADE BY HUMAN' };
  return { key: 'unset', label: 'ORIGIN NOT SET' };
}
function creatorOriginBadgeMarkup(asset) {
  const origin = getCreatorOriginInfo(asset);
  if (origin.key === 'unset') return '';
  return '<span class="asset-origin-badge is-' + origin.key + '">' + escapeHTML(origin.label) + '</span>';
}
function relatedItemsMarkup(asset) {
  const category = String(asset && asset.category || 'Assets').trim();
  const isAudio = category === 'Audio';
  const is3DModel = category === '3D Models';
  const isTexture = category === 'Textures & Materials';
  const isAnimation = category === 'Animation';
  const isVfx = category === 'VFX';
  // Recommendations are category-specific: never mix different asset categories.
  // Keep the related area deliberately small: show only three same-category picks.
  let related = ASSETS.filter(item =>
    item && item.id !== asset.id && item.category === category &&
    (asset.type !== 'app' || item.type === 'app')
  );
  if (asset.type === 'app') {
    const preferred = new Set((Array.isArray(asset.subcategories) ? asset.subcategories : []).map(value => String(value).toLowerCase()));
    related.sort((a,b) => {
      const score = item => (Array.isArray(item.subcategories) ? item.subcategories : []).filter(value => preferred.has(String(value).toLowerCase())).length;
      return score(b) - score(a) || String(a.name).localeCompare(String(b.name));
    });
  }
  related = related.slice(0, 3);
  const heading = isAudio ? 'More music & sound'
    : is3DModel ? 'More 3D Models'
    : isTexture ? 'More textures & materials'
    : isAnimation ? 'More animation packs'
    : isVfx ? 'Similar VFX References'
    : 'More ' + category;
  const openLabel = isAudio ? 'OPEN AUDIO TRACK ↗'
    : is3DModel ? 'OPEN 3D MODEL ↗'
    : isTexture ? 'OPEN MATERIAL LAB ↗'
    : isVfx ? 'VIEW SIMILAR VFX ↗'
    : 'OPEN ' + category.toUpperCase() + ' ASSET ↗';
  const empty = isVfx
    ? 'More VFX examples and visual references will appear here as the VFX library grows.'
    : 'More ' + category + ' assets will appear here as creators add them.';
  const cards = related.map((item, index) => {
    const origin = isAudio || is3DModel ? creatorOriginBadgeMarkup(item) : '';
    const subcategory = Array.isArray(item.subcategories) && item.subcategories.length
      ? item.subcategories[0]
      : (item.audioType || item.type || item.category);
    const vfxDescription = isVfx
      ? String(item.vfxType || item.description || subcategory).split(/[.!?]/)[0]
      : '';
    const preview = isAudio
      ? audioArtworkMarkup(item)
      : isVfx
        ? vfxCardPreviewMarkup(item) +
          '<span class="ga-vfx-reference-stamp">REFERENCE ' + String(index + 1).padStart(2, '0') + '</span>' +
          '<span class="ga-vfx-reference-scene">' + escapeHTML(item.vfxType || subcategory) + '</span>'
        : is3DModel
          ? modelCardPreviewMarkup(item)
          : '<img src="' + escapeHTML(geneArtResolveAssetUrl(item.image || '')) + '" alt="' + escapeHTML(item.name) + ' preview" loading="lazy" decoding="async" onerror="this.style.opacity=.2">';
    return '<button class="mat-related-card ga-related-card' + (isVfx ? ' ga-vfx-reference-card' : '') + '" type="button" data-open-asset="' + escapeHTML(item.id) + '" aria-label="Open ' + escapeHTML(item.name) + '">' +
      '<span class="mat-related-preview' + (isVfx ? ' ga-vfx-reference-preview' : '') + '">' + preview + '</span>' +
      '<span class="mat-related-copy"><strong>' + escapeHTML(item.name) + '</strong><small>' + (isVfx ? 'VFX EXAMPLE · ' : '') + escapeHTML(subcategory) + (origin ? ' · ' + origin : '') + '</small>' +
      (isVfx ? '<span class="ga-vfx-reference-description">' + escapeHTML(vfxDescription) + '</span>' : '') +
      '<em>' + openLabel + '</em></span></button>';
  }).join('');
  const relatedHeading = '<div class="mat-related-heading"><div><span class="mat-section-label">' + (isVfx ? 'VISUAL INSPIRATION' : 'KEEP EXPLORING') + '</span><h3>' + escapeHTML(heading) + '</h3>' + (isVfx ? '<p class="ga-vfx-reference-intro">Explore other effect styles from the VFX library. Every reference below opens another VFX preview.</p>' : '') + '</div><span>' + (isVfx ? 'VFX ONLY' : 'RELATED ' + escapeHTML(category.toUpperCase())) + '</span></div>';
  const relatedSection = cards
    ? '<section class="mat-related-section ga-related-section' + (isVfx ? ' ga-vfx-reference-section' : '') + '">' + relatedHeading + '<div class="mat-related-grid ga-related-grid">' + cards + '</div></section>'
    : (isAnimation ? '' : '<section class="mat-related-section ga-related-section' + (isVfx ? ' ga-vfx-reference-section' : '') + '">' + relatedHeading + '<div class="mat-related-grid ga-related-grid"><div class="ga-related-empty">' + escapeHTML(empty) + '</div></div></section>');
  return relatedSection;
}

function getAssetAttribution(asset) {
  if (asset && asset.attributionText) return String(asset.attributionText).trim();
  const details = [];
  const assetName = String(asset && asset.name || '').trim();
  const creatorName = String(asset && (asset.creatorName || asset.creator || asset.author) || '').trim();
  const licenseType = String(asset && (asset.license || asset.licence) || '').trim();
  if (assetName) details.push('Asset: ' + assetName);
  if (creatorName) details.push('Creator: ' + creatorName);
  if (licenseType) details.push('License: ' + licenseType);
  return details.join(' | ');
}
function safeDownloadURL(rawUrl) {
  const candidate = String(rawUrl || '').trim();
  if (!candidate) return '';
  try {
    const parsed = new URL(candidate, window.location.href);
    return ['http:', 'https:'].includes(parsed.protocol) ? candidate : '';
  } catch (_) { return ''; }
}
async function copyTextToClipboard(value) {
  const text = String(value ?? '');
  if (!text.trim()) throw new Error('No license text is available to copy.');

  if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Use the legacy copy method when browser permissions block Clipboard API.
    }
  }

  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.setAttribute('aria-hidden', 'true');
  field.style.position = 'fixed';
  field.style.left = '-9999px';
  field.style.top = '0';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.focus();
  field.select();
  field.setSelectionRange(0, field.value.length);

  let copied = false;
  try {
    copied = typeof document.execCommand === 'function' && document.execCommand('copy');
  } finally {
    field.remove();
  }
  if (!copied) throw new Error('Clipboard copy was blocked by the browser.');
  return true;
}
async function handleLicenseCopy(button) {
  if (!button || button.disabled) return;
  const license = button.dataset.copyLicense || '';
  if (!license.trim() || license === '—' || license === 'Not supplied') {
    showToast('No license information is available to copy.');
    return;
  }

  const originalLabel = button.dataset.copyLabel || button.textContent.trim() || 'COPY';
  button.dataset.copyLabel = originalLabel;
  button.disabled = true;
  button.textContent = 'COPYING…';
  try {
    await copyTextToClipboard(license);
    button.textContent = 'COPIED ✓';
    button.classList.add('is-copied');
    button.setAttribute('aria-label', 'License copied');
    showToast('License copied: ' + license);
  } catch (error) {
    button.textContent = 'RETRY';
    showToast('Could not copy license. Check your browser permissions.');
  }
  window.setTimeout(() => {
    if (!button.isConnected) return;
    button.disabled = false;
    button.textContent = originalLabel;
    button.classList.remove('is-copied');
    button.setAttribute('aria-label', 'Copy license');
  }, 1600);
}
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
}
function showGeneArtDownloadAnimation(assetName, resolution) {
  let overlay = $('#geneartDownloadOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'geneartDownloadOverlay';
    overlay.className = 'ga-download-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="ga-download-card" role="status" aria-live="polite">
        <div class="ga-download-bird">
          <span class="ga-download-orbit ga-download-orbit-one"></span>
          <span class="ga-download-orbit ga-download-orbit-two"></span>
          <img src="assets/branding/geneart-logo.webp" alt="GeneArt">
        </div>
        <span class="ga-download-kicker">GENEART / DIGITAL ASSET DELIVERY</span>
        <h2 data-ga-download-title>DOWNLOAD STARTED</h2>
        <p data-ga-download-detail></p>
        <div class="ga-download-progress" aria-hidden="true"><span data-ga-download-progress></span></div>
        <div class="ga-download-foot"><span>DOWNLOAD STARTED</span><span>GENEART</span></div>
      </div>`;
    document.body.appendChild(overlay);
  }

  const detail = $('[data-ga-download-detail]', overlay);
  if (detail) detail.textContent = [assetName, resolution].filter(Boolean).join(' · ') + ' is being sent to your browser.';
  const progress = $('[data-ga-download-progress]', overlay);

  window.clearTimeout(downloadAnimationTimer);
  overlay.hidden = false;
  overlay.classList.remove('is-visible');
  if (progress) progress.style.animation = 'none';
  void overlay.offsetWidth;

  window.requestAnimationFrame(() => {
    overlay.classList.add('is-visible');
    if (progress) progress.style.animation = 'gaDownloadProgress 5s linear forwards';
  });

  downloadAnimationTimer = window.setTimeout(() => {
    overlay.classList.remove('is-visible');
    window.setTimeout(() => {
      if (!overlay.classList.contains('is-visible')) overlay.hidden = true;
    }, 280);
  }, 5000);
}
function hideLoader() {
  const loader = $('#pageLoader');
  if (loader) loader.classList.add('is-done');
}

/* Soft interface audio is synthesized locally; no audio files or autoplay are used. */
function unlockAudioFromGesture() {
  if (!state.soundEnabled) return Promise.resolve(null);
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return Promise.resolve(null);
  try {
    if (!audioContext) audioContext = new AudioContextClass();
    if (audioContext.state === 'suspended') {
      return audioContext.resume().then(() => audioContext).catch(() => null);
    }
    return Promise.resolve(audioContext);
  } catch (_) { return Promise.resolve(null); }
}
function getAudioContext() {
  if (!state.soundEnabled || !audioContext || audioContext.state !== 'running') return null;
  return audioContext;
}
function playInterfaceSound(kind = 'click') {
  const context = getAudioContext();
  if (!context) return;
  const now = context.currentTime;

  const addTone = (startFrequency, endFrequency, waveform, peak, duration, delay = 0) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const start = now + delay;
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(startFrequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), start + duration * 0.82);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + Math.min(0.008, duration * 0.2));
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.012);
  };

  if (kind === 'hover') {
    // A quiet, airy confirmation tone: deliberately much softer than a click.
    addTone(760, 1040, 'sine', 0.006, 0.052);
    addTone(1180, 1420, 'sine', 0.0022, 0.036, 0.012);
    return;
  }

  if (kind === 'open') {
    // A gentle ascending two-note transition for opening a page or category.
    addTone(490, 650, 'sine', 0.012, 0.11);
    addTone(730, 930, 'sine', 0.008, 0.105, 0.045);
    return;
  }

  if (kind === 'scroll') {
    addTone(330, 285, 'sine', 0.0028, 0.045);
    return;
  }

  // A refined tactile click: a tiny filtered transient layered with a warm tone.
  const clickOscillator = context.createOscillator();
  const clickEnvelope = context.createGain();
  clickOscillator.type = 'triangle';
  clickOscillator.frequency.setValueAtTime(980, now);
  clickOscillator.frequency.exponentialRampToValueAtTime(610, now + 0.062);
  clickEnvelope.gain.setValueAtTime(0.0001, now);
  clickEnvelope.gain.exponentialRampToValueAtTime(0.014, now + 0.004);
  clickEnvelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.078);
  clickOscillator.connect(clickEnvelope);
  clickEnvelope.connect(context.destination);
  clickOscillator.start(now);
  clickOscillator.stop(now + 0.09);

  addTone(410, 325, 'sine', 0.005, 0.068, 0.002);

  // Very short high-frequency noise gives the button a subtle physical edge.
  const noiseBuffer = context.createBuffer(1, Math.max(1, Math.floor(context.sampleRate * 0.018)), context.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let index = 0; index < noiseData.length; index++) {
    noiseData[index] = (Math.random() * 2 - 1) * (1 - index / noiseData.length);
  }
  const noise = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const noiseEnvelope = context.createGain();
  noise.buffer = noiseBuffer;
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(1900, now);
  noiseEnvelope.gain.setValueAtTime(0.0001, now);
  noiseEnvelope.gain.exponentialRampToValueAtTime(0.007, now + 0.002);
  noiseEnvelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.019);
  noise.connect(filter);
  filter.connect(noiseEnvelope);
  noiseEnvelope.connect(context.destination);
  noise.start(now);
  noise.stop(now + 0.021);
}
function updateSoundButton() {
  const button = $('#soundToggle');
  if (!button) return;
  button.setAttribute('aria-pressed', String(state.soundEnabled));
  button.setAttribute('aria-label', state.soundEnabled ? 'Turn interface sounds off' : 'Turn interface sounds on');
  button.title = state.soundEnabled ? 'Interface sounds on' : 'Interface sounds off';
  button.classList.toggle('is-muted', !state.soundEnabled);
}
function categoryCard(category) {
  const art = `
    <span class="category-art">
      <span class="category-fallback">
        ${escapeHTML(category.mark)}
      </span>
      <img src="${escapeHTML(category.image)}"
           alt=""
           loading="lazy"
           decoding="async"
           onerror="this.remove();this.parentElement.classList.add('image-failed')">
    </span>`;

  if (category.restricted) {
    return `
      <button class="category-card category-card-restricted"
              type="button"
              data-age-gate-open
              aria-haspopup="dialog"
              aria-label="Open age restriction information">
        ${art}
        <span class="category-meta">
          <strong>18+ Restricted</strong>
          <span class="category-arrow">🔒</span>
        </span>
      </button>`;
  }

  return `
    <button class="category-card"
      type="button"
      data-category="${escapeHTML(category.name)}">
      ${art}
      <span class="category-meta">
        <span class="category-meta-copy"><strong>${escapeHTML(category.name)}</strong></span>
        <span class="category-arrow">↗</span>
      </span>
    </button>`;
}
function showAgeGate() {
  const existing = $('#geneartAgeGate');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'age-gate-backdrop';
  overlay.id = 'geneartAgeGate';
  overlay.innerHTML = `
    <section class="age-gate-panel" role="dialog" aria-modal="true" aria-labelledby="ageGateTitle" tabindex="-1">
      <span class="age-gate-mark" aria-hidden="true">18+</span>
      <div class="age-gate-kicker">GENEART CONTENT NOTICE</div>
      <h2 id="ageGateTitle">Age-restricted category</h2>
      <p>This area is intended only for adults. Are you 18 years of age or older?</p>
      <div class="age-gate-actions">
        <button type="button" class="age-gate-no" data-age-gate-no>NO — GO BACK</button>
        <button type="button" class="age-gate-yes" data-age-gate-yes>YES, I AM 18+</button>
      </div>
      <p class="age-gate-status" data-age-gate-status hidden>This category is currently locked on GeneArt. Age confirmation does not unlock restricted material.</p>
    </section>`;
  document.body.appendChild(overlay);
  overlay.querySelector('[data-age-gate-no]')?.focus();
}

function renderCategories() {
  const grid = $('#categoryGrid');
  if (!grid) return;
  // Category selection is handled once by the document-level delegated listener
  // in initEvents(), so replacing this grid never creates duplicate click handlers.
  grid.innerHTML = CATEGORIES.map(categoryCard).join('');
}
function textureBadgeMarkup(asset) {
  if (!asset || asset.category !== 'Textures & Materials') return '';
  const hasCC0 = String(asset.license || '').trim().toUpperCase().startsWith('CC0');
  const has2K = Array.isArray(asset.resolutions) && asset.resolutions.some(item => item && item.label === '2K' && typeof item.url === 'string' && item.url.trim());
  if (!hasCC0 && !has2K) return '';
  const cc0 = hasCC0 ? '<span class="ga-texture-badge ga-texture-badge-cc0" title="CC0 license"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 1.2 11 2.5l2.4-.1 1 2.2 2 1.4-.4 2.4.4 2.4-2 1.4-1 2.2-2.4-.1L9 15.6l-2-1.3-2.4.1-1-2.2-2-1.4.4-2.4-.4-2.4 2-1.4 1-2.2 2.4.1L9 1.2Z"/><path d="m5.7 8.8 2.1 2.1 4.5-4.5"/></svg><span>CC0</span></span>' : '';
  const twoK = has2K ? '<span class="ga-texture-badge ga-texture-badge-2k">2K</span>' : '';
  return '<span class="ga-texture-badges" aria-label="Texture license and resolution">' + cc0 + twoK + '</span>';
}

const GA_MODEL_VIEWER_URLS = [
  'https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js',
  'https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js',
  'https://unpkg.com/@google/model-viewer@4.4.0/dist/model-viewer.min.js'
];
function ensureGeneArtModelViewer() {
  if (customElements.get('model-viewer')) return Promise.resolve();
  if (window.__geneArtModelViewerPromise) return window.__geneArtModelViewerPromise;
  window.__geneArtModelViewerPromise = (async () => {
    const failures = [];
    for (const url of GA_MODEL_VIEWER_URLS) {
      try {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.type = 'module';
          script.src = url;
          script.crossOrigin = 'anonymous';
          script.onload = resolve;
          script.onerror = () => {
            script.remove();
            reject(new Error('Could not load the 3D viewer from ' + new URL(url).hostname));
          };
          document.head.appendChild(script);
        });
        await customElements.whenDefined('model-viewer');
        if (customElements.get('model-viewer')) return;
        throw new Error('The 3D viewer custom element was not registered.');
      } catch (error) {
        failures.push(String(error && error.message || error));
      }
    }
    throw new Error('The 3D viewer could not load from the available CDNs. ' + failures.join(' | '));
  })().catch(error => {
    window.__geneArtModelViewerPromise = null;
    throw error;
  });
  return window.__geneArtModelViewerPromise;
}
function getGeneArtModelPoster(id) {
  try { return localStorage.getItem('geneart:model-poster:v2:' + id) || ''; }
  catch (_) { return ''; }
}
function saveGeneArtModelPoster(id, imageData) {
  if (!imageData || !imageData.startsWith('data:image/')) return;
  try { localStorage.setItem('geneart:model-poster:v2:' + id, imageData); }
  catch (_) { /* Keep the live model preview when local storage is unavailable. */ }
}
function getSketchfabModelId(asset) {
  const source = String(asset && asset.originalSourceUrl || '').trim();
  if (!source) return '';
  try {
    const parsed = new URL(source);
    if (parsed.hostname !== 'sketchfab.com' && !parsed.hostname.endsWith('.sketchfab.com')) return '';
    const finalPathPart = parsed.pathname.split('/').filter(Boolean).pop() || '';
    const match = finalPathPart.match(/([a-f0-9]{32})$/i);
    return match ? match[1].toLowerCase() : '';
  } catch (_) {
    return '';
  }
}
function getSketchfabEmbedUrl(asset, compact = false) {
  const modelId = getSketchfabModelId(asset);
  if (!modelId) return '';
  const params = new URLSearchParams({
    autostart: '1',
    autospin: compact ? '0.18' : '0.12',
    camera: '0',
    dnt: '1',
    preload: '1',
    transparent: '1',
    ui_color: '65c9ef',
    ui_theme: 'dark',
    ui_infos: '0',
    ui_controls: compact ? '0' : '1',
    ui_watermark: '1',
    ui_watermark_link: '1'
  });
  return 'https://sketchfab.com/models/' + modelId + '/embed?' + params.toString();
}
function modelCardPreviewMarkup(asset) {
  const sketchfabId = getSketchfabModelId(asset);
  if (sketchfabId) {
    return '<div class="ga-model-card-art ga-model-card-sketchfab" aria-label="Interactive Sketchfab 3D model preview">' +
      '<iframe class="ga-model-card-sketchfab-frame" data-ga-sketchfab-src="' + escapeHTML(getSketchfabEmbedUrl(asset, true)) + '"' +
      ' src="about:blank" title="' + escapeHTML(asset.name) + ' interactive 3D preview" loading="lazy"' +
      ' referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; xr-spatial-tracking"' +
      ' allowfullscreen tabindex="-1" aria-hidden="true"></iframe>' +
      '<div class="ga-model-card-loading" data-ga-sketchfab-loading>3D MODEL READYING</div>' +
      '<small>LIVE 3D MODEL / OPEN OBJECT CHAMBER</small></div>';
  }
  return '<div class="ga-model-card-art ga-model-card-live" aria-label="Live 3D model preview">' +
    '<model-viewer class="ga-model-card-viewer" data-ga-model-card-viewer data-model-id="' + escapeHTML(asset.id) + '"' +
      ' data-ga-model-src="' + escapeHTML(asset.modelViewerUrl) + '" alt="' + escapeHTML(asset.name) + '"' +
      ' loading="lazy" reveal="auto" auto-rotate rotation-per-second="22deg" shadow-intensity="1"' +
      ' exposure="1.08" camera-orbit="0deg 75deg auto" interaction-prompt="none"></model-viewer>' +
    '<div class="ga-model-card-loading" data-ga-model-card-loading>3D PREVIEW READY · LOADING WHEN VISIBLE</div>' +
    '<small>LIVE 3D MODEL / OPEN VIEWER</small></div>';
}

function bootGeneArtSketchfabPreviews(root) {
  const scope = root || document;
  const frames = Array.from(scope.querySelectorAll('iframe[data-ga-sketchfab-src]'));
  if (!frames.length) return;
  const queue = [];
  let active = 0;
  const pump = () => {
    while (active < 2 && queue.length) {
      const frame = queue.shift();
      if (!frame || !frame.isConnected || frame.dataset.gaSketchfabStarted === 'true') continue;
      const url = frame.dataset.gaSketchfabSrc;
      if (!url) continue;
      frame.dataset.gaSketchfabStarted = 'true';
      active += 1;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        active = Math.max(0, active - 1);
        const loading = frame.closest('.ga-model-card-art')?.querySelector('[data-ga-sketchfab-loading]');
        if (loading) loading.classList.add('is-hidden');
        pump();
      };
      frame.addEventListener('load', finish, { once: true });
      frame.addEventListener('error', finish, { once: true });
      window.setTimeout(finish, 12000);
      frame.src = url;
      delete frame.dataset.gaSketchfabSrc;
    }
  };
  const enqueue = frame => {
    if (!frame || frame.dataset.gaSketchfabQueued === 'true') return;
    frame.dataset.gaSketchfabQueued = 'true';
    queue.push(frame);
    pump();
  };
  if (!('IntersectionObserver' in window)) {
    frames.forEach(enqueue);
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      enqueue(entry.target);
      observer.unobserve(entry.target);
    });
  }, { root: null, rootMargin: '280px 0px', threshold: 0.01 });
  frames.forEach(frame => observer.observe(frame));
}
function bootGeneArtModelCardPreviews(root) {
  const scope = root || document;
  const viewers = Array.from(scope.querySelectorAll('model-viewer[data-ga-model-card-viewer][data-ga-model-src]'));
  if (!viewers.length) return;

  // Only fetch the viewer runtime and model files as their cards approach the viewport.
  // Keep at most two model downloads active so a large category cannot flood the network.
  const queue = [];
  let active = 0;
  let runtimePromise = null;

  const pump = () => {
    while (active < 2 && queue.length) {
      const viewer = queue.shift();
      if (!viewer || !viewer.isConnected || viewer.dataset.gaPreviewStarted === 'true') continue;

      viewer.dataset.gaPreviewStarted = 'true';
      active += 1;
      const loading = viewer.closest('.ga-model-card-art')?.querySelector('[data-ga-model-card-loading]');
      let finished = false;
      let timeoutId = 0;

      const finish = () => {
        if (finished) return;
        finished = true;
        if (timeoutId) window.clearTimeout(timeoutId);
        active = Math.max(0, active - 1);
        pump();
      };

      const startModel = async () => {
        try {
          runtimePromise = runtimePromise || ensureGeneArtModelViewer();
          await runtimePromise;
          if (!viewer.isConnected) {
            finish();
            return;
          }

          viewer.addEventListener('progress', event => {
            if (!loading || loading.classList.contains('is-hidden')) return;
            const percent = Math.round(((event.detail && event.detail.totalProgress) || 0) * 100);
            loading.textContent = 'LOADING 3D MODEL ' + percent + '%';
          });

          viewer.addEventListener('load', () => {
            if (loading) loading.classList.add('is-hidden');
            finish();
          }, { once: true });

          viewer.addEventListener('error', () => {
            if (loading) {
              loading.textContent = '3D MODEL PREVIEW UNAVAILABLE';
              loading.classList.add('is-error');
            }
            finish();
          }, { once: true });

          viewer.setAttribute('loading', 'eager');
          viewer.setAttribute('src', viewer.dataset.gaModelSrc);
          delete viewer.dataset.gaModelSrc;

          timeoutId = window.setTimeout(() => {
            if (loading && !loading.classList.contains('is-hidden')) {
              loading.textContent = 'MODEL TAKING LONGER TO LOAD · OPEN VIEWER';
            }
            finish();
          }, 20000);
        } catch (error) {
          if (loading) {
            loading.textContent = '3D VIEWER UNAVAILABLE · CHECK CONNECTION';
            loading.classList.add('is-error');
          }
          console.error('GeneArt model preview runtime error:', error);
          finish();
        }
      };

      startModel();
    }
  };

  const enqueue = viewer => {
    if (!viewer || viewer.dataset.gaPreviewQueued === 'true' || viewer.dataset.gaPreviewStarted === 'true') return;
    viewer.dataset.gaPreviewQueued = 'true';
    queue.push(viewer);
    pump();
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        enqueue(entry.target);
        observer.unobserve(entry.target);
      });
    }, { root: null, rootMargin: '180px 0px', threshold: 0.01 });

    viewers.forEach(viewer => observer.observe(viewer));
  } else {
    // Older browsers still get previews, but the two-at-a-time queue prevents a load spike.
    viewers.forEach(enqueue);
  }
}

function audioArtworkMarkup(asset) {
  const rawKey = String(asset.id || asset.audioFilename || 'geneart-audio');
  const key = rawKey.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  const seed = rawKey.split('').reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 17);
  const hue = seed % 360;
  const hue2 = (hue + 58 + (seed % 47)) % 360;
  const bars = Array.from({ length: 27 }, (_, index) => {
    const height = 22 + ((seed * (index + 5) + index * index * 13) % 118);
    const x = 40 + index * 21;
    const opacity = (0.34 + ((seed + index * 7) % 55) / 100).toFixed(2);
    const speed = (0.72 + ((seed + index * 13) % 70) / 100).toFixed(2);
    const delay = (-((seed + index * 17) % 130) / 100).toFixed(2);
    return '<rect class="ga-audio-equalizer-bar" style="--ga-audio-bar-speed:' + speed + 's;--ga-audio-bar-delay:' + delay + 's" x="' + x + '" y="' + (170 - height / 2) + '" width="9" height="' + height + '" rx="4.5" fill="#fff" opacity="' + opacity + '"/>';
  }).join('');
  const subcategory = Array.isArray(asset.subcategories) && asset.subcategories.length
    ? asset.subcategories[0] : 'AUDIO';
  const iconRotation = (seed % 13) - 6;
  const iconScale = 0.88 + ((seed % 19) / 100);
  let soundIcon = '';
  if (subcategory === 'Button Clicks') {
    soundIcon = '<g stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><rect x="-88" y="-58" width="176" height="116" rx="22" fill="#fff" fill-opacity=".13"/><path d="M-8-28 L-8 33 L8 17 L26 48 L42 40 L24 9 L48 8 Z" fill="#fff" stroke="none"/><path d="M-116-68 l-17-17 M-122-20 h-22 M98-65 l18-18 M115-14 h23" opacity=".72"/></g><circle cx="76" cy="57" r="12" fill="#fff" fill-opacity=".68"/>';
  } else if (subcategory === 'Mouse Actions') {
    soundIcon = '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M0-88 C-47-88-66-58-66-20 V32 C-66 76-39 94 0 94 S66 76 66 32 V-20 C66-58 47-88 0-88Z" fill="#fff" fill-opacity=".13"/><path d="M0-82 V-30 M-66-14 H66" opacity=".82"/><path d="M-95-10 l-20-12 M95-10 l20-12" opacity=".62"/></g><circle cx="0" cy="-48" r="8" fill="#fff"/>';
  } else if (subcategory === 'Hover & Rollover') {
    soundIcon = '<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M-22-86 L-22 72 L15 36 L43 82 L65 70 L38 27 L82 18 Z" fill="#fff" fill-opacity=".15"/><path d="M-94-60 l-20-20 M0-112 v-24 M95-60 l20-20 M114 2 h27 M-102 10 h-27" opacity=".78"/><circle cx="88" cy="-88" r="12" fill="#fff" fill-opacity=".35" stroke="none"/></g>';
  } else {
    const knobX = seed % 2 ? 40 : -40;
    soundIcon = '<g stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><rect x="-112" y="-58" width="224" height="116" rx="58" fill="#fff" fill-opacity=".13"/><circle cx="' + knobX + '" cy="0" r="43" fill="#fff" fill-opacity=".9" stroke="none"/><path d="M-154-88 h-22 M154-88 h22 M-154 88 h-22 M154 88 h22" fill="none" opacity=".72"/></g><path d="M-128 0 H-160 M128 0 H160" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>';
  }
  return '<div class="ga-audio-art" style="--ga-audio-hue:' + hue + ';--ga-audio-hue2:' + hue2 + '" role="img" aria-label="' + escapeHTML(asset.name) + ' unique audio artwork">' +
    '<svg class="ga-audio-art-svg" viewBox="0 0 640 340" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<linearGradient id="' + key + '-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(' + hue + ',78%,36%)"/><stop offset="1" stop-color="hsl(' + hue2 + ',75%,13%)"/></linearGradient>' +
        '<radialGradient id="' + key + '-glow"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="640" height="340" fill="url(#' + key + '-bg)"/>' +
      '<circle cx="' + (150 + seed % 330) + '" cy="' + (95 + seed % 120) + '" r="' + (92 + seed % 65) + '" fill="url(#' + key + '-glow)"/>' +
      '<circle cx="470" cy="170" r="' + (105 + seed % 19) + '" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="2"/>' +
      '<circle cx="470" cy="170" r="' + (78 + seed % 13) + '" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.5" stroke-dasharray="5 10"/>' +
      '<g transform="translate(470 170) rotate(' + iconRotation + ') scale(' + iconScale + ')">' + soundIcon + '</g>' +
      '<path d="M0 250 C90 ' + (180 + seed % 50) + ', 150 ' + (315 - seed % 60) + ', 245 230 S420 110,640 215" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>' +
      '<g transform="translate(0 0)">' + bars + '</g>' +
      '<path d="M30 34 H610 M30 306 H610" stroke="#fff" stroke-opacity=".2" stroke-width="1"/>' +
      '<path d="M30 44 H' + (120 + seed % 270) + '" stroke="#fff" stroke-opacity=".72" stroke-width="3"/>' +
    '</svg>' +
    '<div class="ga-audio-art-copy"><span>GENEART / AUDIO ASSET</span><strong>' + escapeHTML(asset.audioFilename || asset.id) + '</strong><small>' + escapeHTML(subcategory.toUpperCase()) + '</small></div>' +
  '</div>';
}

function audioTrackCardMarkup(asset, featureLabel) {
  const saved = state.saved.includes(asset.id);
  const subcategory = Array.isArray(asset.subcategories) && asset.subcategories.length
    ? asset.subcategories[0] : 'Audio';
  const filename = asset.audioFilename || 'audio.ogg';
  const origin = creatorOriginBadgeMarkup(asset);
  const description = asset.description || 'Individual audio asset. Open to listen and view full details.';
  const audioSize = asset.fileSize || 'Size not supplied';
  return '<article class="asset-card asset-card-audio ga-audio-track-card" data-audio-asset="' + escapeHTML(asset.id) + '">' +
    '<div class="ga-audio-art-wrap">' +
      '<button class="ga-audio-art-open" type="button" data-open-asset="' + escapeHTML(asset.id) + '" aria-label="Open ' + escapeHTML(asset.name) + ' details">' +
        audioArtworkMarkup(asset) +
        (featureLabel ? '<span class="ga-audio-feature-badge">' + escapeHTML(featureLabel) + '</span>' : '') +
      '</button>' +
      '<button class="asset-save ' + (saved ? 'is-saved' : '') + '" type="button" data-save="' + escapeHTML(asset.id) + '" aria-label="' + (saved ? 'Remove from' : 'Save to') + ' saved assets" aria-pressed="' + saved + '">' + (saved ? '♥' : '♡') + '</button>' +
    '</div>' +
    '<button class="ga-audio-track-open" type="button" data-open-asset="' + escapeHTML(asset.id) + '" aria-label="Open ' + escapeHTML(asset.name) + ' audio details">' +
      '<span class="ga-audio-track-eyebrow"><span>' + escapeHTML(subcategory.toUpperCase()) + '</span><span>OGG · CC0</span></span>' +
      '<strong class="ga-audio-track-title">' + escapeHTML(asset.name) + '</strong>' +
      '<span class="ga-audio-card-description">' + escapeHTML(description) + '</span>' +
      '<span class="ga-audio-track-footer"><span>' + escapeHTML(audioSize) + '</span><b>VIEW DETAILS ↗</b></span>' +
    '</button>' +
    (origin ? '<div class="ga-audio-origin-row"><small>CREATION ORIGIN</small>' + origin + '</div>' : '') +
  '</article>';
}


/* Short UI sounds are grouped into one pack. Tracks over 60 seconds use the full detail page. */
function getGeneArtAudioDurationSeconds(asset) {
  if (!asset) return null;
  if (typeof asset.durationSeconds === 'number' && Number.isFinite(asset.durationSeconds)) {
    return asset.durationSeconds;
  }
  const durationText = String(asset.duration || '').trim();
  const clock = durationText.match(/^(?:(\d+)\s*:\s*)?(\d{1,2})(?:\.(\d+))?$/);
  if (clock) {
    const minutes = Number(clock[1] || 0);
    const seconds = Number(clock[2] || 0);
    const fraction = clock[3] ? Number('0.' + clock[3]) : 0;
    return minutes * 60 + seconds + fraction;
  }
  const secondsText = durationText.match(/^(\d+(?:\.\d+)?)\s*(?:sec|seconds?)$/i);
  return secondsText ? Number(secondsText[1]) : null;
}
function isGeneArtLongAudio(asset) {
  const seconds = getGeneArtAudioDurationSeconds(asset);
  return Number.isFinite(seconds) && seconds > 60;
}
function getGeneArtShortAudioAssets() {
  return ASSETS.filter(asset =>
    asset && asset.category === 'Audio' && asset.audioFile && !isGeneArtLongAudio(asset)
  );
}
function audioPackCardMarkup(items) {
  const pack = Array.isArray(items) ? items.filter(item => item && item.audioFile) : [];
  if (!pack.length) return '';
  const ids = pack.map(item => item.id).join(',');
  const categories = Array.from(new Set(pack.flatMap(item => item.subcategories || [])));
  const title = pack.length === getGeneArtShortAudioAssets().length ? 'UI Sound Effects Pack' : 'Sound Preview Pack';
  return '<article class="asset-card asset-card-audio ga-audio-pack-card">' +
    '<button class="ga-audio-pack-open" type="button" data-open-audio-pack="' + escapeHTML(ids) + '" aria-label="Open sound pack with ' + pack.length + ' sounds">' +
      '<span class="ga-audio-pack-art">' + audioArtworkMarkup(pack[0]) + '<b>' + pack.length + ' SOUNDS</b></span>' +
      '<span class="ga-audio-pack-copy"><small>GENEART / AUDIO COLLECTION</small><strong>' + escapeHTML(title) + '</strong>' +
        '<span>' + escapeHTML(categories.join(' · ') || 'Audio') + '</span>' +
        '<em>OPEN PACK &amp; LISTEN <b>↗</b></em></span>' +
    '</button>' +
  '</article>';
}
function bindAudioPackOpeners(root) {
  if (!root) return;
  root.querySelectorAll('[data-open-audio-pack]').forEach(opener => {
    if (opener.dataset.audioPackBound === 'true') return;
    opener.dataset.audioPackBound = 'true';
    opener.addEventListener('click', event => {
      event.preventDefault();
      const ids = String(opener.dataset.openAudioPack || '').split(',').filter(Boolean);
      const items = ids.map(id => ASSETS.find(asset => asset && asset.id === id)).filter(asset =>
        asset && asset.category === 'Audio' && asset.audioFile && !isGeneArtLongAudio(asset)
      );
      showAudioPack(items.length ? items : getGeneArtShortAudioAssets());
    });
  });
}
function showAudioPack(assets, selectedId) {
  const packAssets = (Array.isArray(assets) ? assets : getGeneArtShortAudioAssets())
    .filter(asset => asset && asset.category === 'Audio' && asset.audioFile && !isGeneArtLongAudio(asset));
  if (!packAssets.length) {
    showToast('No short sounds are available in this pack.');
    return;
  }
  let currentIndex = Math.max(0, packAssets.findIndex(asset => asset.id === selectedId));
  const firstAsset = packAssets[currentIndex];
  const waveBars = Array.from({ length: 46 }, (_, index) => {
    const height = 18 + Math.round(Math.abs(Math.sin(index * 1.71) * Math.cos(index * 0.39)) * 68);
    return '<i style="--audio-bar-height:' + height + '%"></i>';
  }).join('');
  const initialHue = String(firstAsset.id).split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  openModal(
    '<div class="audio-detail-page ga-audio-pack-page">' +
      '<header class="audio-detail-header">' +
        '<a class="audio-back-link" href="./index.html#explore" aria-label="Back to Audio library">← <span>BACK TO AUDIO LIBRARY</span></a>' +
        '<div class="audio-header-title"><span>GENEART / AUDIO LIBRARY</span><strong>SHORT SOUND EFFECTS PACK</strong></div>' +
        '<span class="audio-demo-badge">' + packAssets.length + ' SOUNDS · OGG</span>' +
      '</header>' +
      '<div class="audio-detail-layout">' +
        '<section class="audio-player-panel" aria-label="Sound pack player">' +
          '<div class="audio-player-topline"><span><i></i> GENEART PACK PLAYER</span><span data-audio-pack-position>01 / ' + String(packAssets.length).padStart(2, '0') + '</span></div>' +
          '<div class="audio-vinyl-scene ga-audio-pack-scene" style="--vinyl-hue:' + initialHue + '" aria-label="Animated sound pack player">' +
            '<div class="audio-cover-backdrop audio-cover-backdrop-generated" data-audio-pack-art>' + audioArtworkMarkup(firstAsset) + '</div>' +
            '<div class="audio-cover-shade" aria-hidden="true"></div><div class="audio-vinyl-halo"></div>' +
            Array.from({length:22},(_,index)=>'<i class="audio-vinyl-particle" style="--particle-index:'+index+';--particle-delay:'+((index%7)*-.43)+'s"></i>').join('') +
            '<div class="audio-vinyl-record"><div class="audio-vinyl-grooves"></div><div class="audio-vinyl-label"><span>GENEART</span><small>SOUND PACK</small><i></i></div><div class="audio-vinyl-spindle"></div></div>' +
            '<div class="audio-vinyl-caption"><span>SHORT SOUND EFFECTS</span><span>PACK PLAYER</span></div>' +
          '</div>' +
          '<div class="audio-player-track-line"><div><span data-audio-pack-subcategory>' + escapeHTML((firstAsset.subcategories || ['Audio'])[0].toUpperCase()) + '</span><strong data-audio-pack-title>' + escapeHTML(firstAsset.name) + '</strong></div><span class="audio-player-duration" data-audio-pack-duration>—</span></div>' +
          '<div class="ga-audio-pack-slider-wrap">' +
            '<div class="ga-audio-pack-slider-label"><span>SELECT A SOUND</span><strong data-audio-pack-counter>01 / ' + String(packAssets.length).padStart(2, '0') + '</strong></div>' +
            '<input class="ga-audio-pack-slider" type="range" min="0" max="' + (packAssets.length - 1) + '" value="' + currentIndex + '" step="1" data-audio-pack-slider aria-label="Browse sounds in this pack">' +
            '<div class="ga-audio-pack-slider-ends"><span>FIRST SOUND</span><span>LAST SOUND</span></div>' +
          '</div>' +
          '<div class="ga-audio-pack-nav"><button type="button" data-audio-pack-step="-1">← PREVIOUS</button><button type="button" data-audio-pack-step="1">NEXT SOUND →</button></div>' +
          '<div class="audio-waveform" aria-hidden="true">' + waveBars + '</div>' +
          '<audio class="ga-audio-detail-player" data-audio-pack-player controls preload="metadata" playsinline aria-label="Listen to selected sound"></audio>' +
          '<div class="ga-audio-playback-actions">' +
            '<button class="audio-play-button" type="button" data-audio-pack-play><span class="audio-play-icon" aria-hidden="true">▶</span> PLAY SELECTED SOUND</button>' +
            '<a class="ga-audio-open-file" data-audio-pack-download href="' + escapeHTML(new URL(firstAsset.audioFile, window.location.href).href) + '" download>DOWNLOAD THIS SOUND ↓</a>' +
          '</div>' +
          '<p class="audio-player-note" data-audio-pack-status>SELECT A SOUND OR PRESS PLAY</p>' +
        '</section>' +
        '<section class="audio-information-panel">' +
          '<div class="audio-info-kicker"><span>ONE COMBINED PACK</span><i></i><span>INDIVIDUAL PREVIEWS</span></div>' +
          '<h2 id="modalTitle">UI Sound Effects Pack</h2>' +
          '<p class="audio-description">All short interface sounds are collected in one place. Use the slider or Previous / Next to browse each sound, then play or download the selected file. Sounds longer than one minute open on their own detail page.</p>' +
          '<div class="audio-metadata-grid">' +
            '<div><small>PACK CONTENTS</small><strong>' + packAssets.length + ' individual sounds</strong></div>' +
            '<div><small>SELECTED SOUND</small><strong data-audio-pack-selected>' + escapeHTML(firstAsset.name) + '</strong></div>' +
            '<div><small>SUBCATEGORY</small><strong data-audio-pack-category>' + escapeHTML((firstAsset.subcategories || ['Audio'])[0]) + '</strong></div>' +
            '<div><small>FILE FORMAT</small><strong>OGG Vorbis</strong></div>' +
            '<div><small>CREATOR</small><strong>Kenney Vleugels</strong></div>' +
            '<div><small>LICENSE</small><strong>CC0 1.0 Universal</strong></div>' +
          '</div>' +
          '<div class="audio-download-panel">' +
            '<div class="audio-download-heading"><span>DOWNLOAD THE COMPLETE PACK</span><small>ALL UI AUDIO FILES</small></div>' +
            '<button class="ga-audio-zip-button ga-audio-zip-button-modal" type="button" data-download-ui-audio data-default-label="↓ DOWNLOAD ALL ' + getGeneArtShortAudioAssets().length + ' SOUNDS (.ZIP)"><span>↓ DOWNLOAD ALL ' + getGeneArtShortAudioAssets().length + ' SOUNDS</span><small>Creates one ZIP with every short OGG file and its details</small></button>' +
          '</div>' +
          '<div class="audio-save-row"><button type="button" class="audio-save-button" data-audio-pack-save>♡ SAVE SELECTED SOUND</button><span>GENEART / DIGITAL AUDIO PACK</span></div>' +
        '</section>' +
      '</div>' +
      '<footer class="audio-detail-footer"><span>GENEART AUDIO PACK</span><span>SLIDE · LISTEN · DOWNLOAD</span></footer>' +
    '</div>'
  );
  const panel = $('.modal-panel');
  if (panel) panel.classList.add('audio-viewer-panel','ga-app-store-modal-panel');
  const page = $('.ga-audio-pack-page');
  if (!page) return;
  const player = page.querySelector('[data-audio-pack-player]');
  const slider = page.querySelector('[data-audio-pack-slider]');
  const title = page.querySelector('[data-audio-pack-title]');
  const selectedName = page.querySelector('[data-audio-pack-selected]');
  const category = page.querySelector('[data-audio-pack-category]');
  const subcategory = page.querySelector('[data-audio-pack-subcategory]');
  const duration = page.querySelector('[data-audio-pack-duration]');
  const counter = page.querySelector('[data-audio-pack-counter]');
  const position = page.querySelector('[data-audio-pack-position]');
  const art = page.querySelector('[data-audio-pack-art]');
  const status = page.querySelector('[data-audio-pack-status]');
  const playButton = page.querySelector('[data-audio-pack-play]');
  const singleDownload = page.querySelector('[data-audio-pack-download]');
  const saveButton = page.querySelector('[data-audio-pack-save]');
  let activeAsset = null;
  function selectTrack(index) {
    currentIndex = Math.max(0, Math.min(packAssets.length - 1, Number(index) || 0));
    activeAsset = packAssets[currentIndex];
    const itemPosition = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(packAssets.length).padStart(2, '0');
    const itemCategory = (activeAsset.subcategories || ['Audio'])[0];
    const hue = String(activeAsset.id).split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
    if (player) {
      player.pause();
      player.src = new URL(activeAsset.audioFile, window.location.href).href;
      player.load();
    }
    if (art) art.innerHTML = audioArtworkMarkup(activeAsset);
    const scene = page.querySelector('.ga-audio-pack-scene');
    if (scene) scene.style.setProperty('--vinyl-hue', hue);
    if (title) title.textContent = activeAsset.name;
    if (selectedName) selectedName.textContent = activeAsset.name;
    if (subcategory) subcategory.textContent = itemCategory.toUpperCase();
    if (category) category.textContent = itemCategory;
    if (duration) duration.textContent = '—';
    if (slider) slider.value = String(currentIndex);
    if (counter) counter.textContent = itemPosition;
    if (position) position.textContent = itemPosition;
    if (singleDownload) {
      singleDownload.href = new URL(activeAsset.audioFile, window.location.href).href;
      singleDownload.download = activeAsset.audioFilename || '';
    }
    if (saveButton) {
      const saved = state.saved.includes(activeAsset.id);
      saveButton.textContent = saved ? '♥ SAVED TO LIBRARY' : '♡ SAVE SELECTED SOUND';
      saveButton.dataset.modalSave = activeAsset.id;
    }
    if (playButton) playButton.innerHTML = '<span class="audio-play-icon" aria-hidden="true">▶</span> PLAY SELECTED SOUND';
    page.classList.remove('is-playing');
    if (status) status.textContent = 'LOADING SELECTED SOUND…';
    if (player && isGeneArtLongAudio(activeAsset)) {
      showAudioAsset(activeAsset);
      return;
    }
  }
  if (player) {
    player.addEventListener('loadedmetadata', () => {
      if (!activeAsset || !Number.isFinite(player.duration)) return;
      activeAsset.durationSeconds = player.duration;
      if (player.duration > 60) {
        showToast('This sound is longer than one minute. Opening its dedicated detail page.');
        showAudioAsset(activeAsset);
        return;
      }
      if (duration) duration.textContent = formatGeneArtAudioDuration(player.duration);
      if (status) status.textContent = 'READY · PRESS PLAY TO PREVIEW';
    });
    player.addEventListener('play', () => {
      document.querySelectorAll('audio').forEach(other => {
        if (other !== player && !other.paused) other.pause();
      });
      page.classList.add('is-playing');
      if (status) status.textContent = 'NOW PLAYING';
      if (playButton) playButton.innerHTML = '<span class="audio-play-icon" aria-hidden="true">Ⅱ</span> PAUSE SOUND';
    });
    player.addEventListener('pause', () => {
      page.classList.remove('is-playing');
      if (status && !player.ended) status.textContent = 'PAUSED';
      if (playButton) playButton.innerHTML = '<span class="audio-play-icon" aria-hidden="true">▶</span> PLAY SELECTED SOUND';
    });
    player.addEventListener('ended', () => {
      page.classList.remove('is-playing');
      if (status) status.textContent = 'SOUND COMPLETE · USE THE SLIDER FOR THE NEXT ONE';
      if (playButton) playButton.innerHTML = '<span class="audio-play-icon" aria-hidden="true">↻</span> PLAY AGAIN';
    });
    player.addEventListener('error', () => {
      if (status) status.textContent = 'AUDIO COULD NOT LOAD · CHECK THE FILE URL';
    });
  }
  if (slider) slider.addEventListener('input', () => selectTrack(slider.value));
  page.addEventListener('click', event => {
    const backLink = event.target.closest('.audio-back-link');
    if (backLink) {
      event.preventDefault();
      event.stopPropagation();
      closeModal();
      return;
    }
    const step = event.target.closest('[data-audio-pack-step]');
    if (step) {
      selectTrack(currentIndex + Number(step.dataset.audioPackStep || 0));
      return;
    }
    const play = event.target.closest('[data-audio-pack-play]');
    if (play && player) {
      if (player.paused) {
        const attempt = player.play();
        if (attempt && typeof attempt.catch === 'function') attempt.catch(error => {
          if (status) status.textContent = 'PLAYBACK FAILED · ' + String(error && error.name || 'BROWSER ERROR').toUpperCase();
        });
      } else player.pause();
    }
  });
  selectTrack(currentIndex);
}

function bindGeneArtAudioTrackPlayers(root) {
  if (!root) return;
  root.querySelectorAll('audio[data-ga-audio-track-player]').forEach(player => {
    if (player.dataset.gaAudioBound === 'true') return;
    player.dataset.gaAudioBound = 'true';
    const card = player.closest('[data-audio-asset]');
    const status = card && card.querySelector('[data-ga-audio-status]');
    const duration = card && card.querySelector('[data-audio-duration]');
    player.addEventListener('play', () => {
      document.querySelectorAll('audio[data-ga-audio-track-player]').forEach(other => {
        if (other !== player && !other.paused) other.pause();
      });
      if (status) status.textContent = 'NOW PLAYING';
      if (card) card.classList.add('is-playing');
    });
    player.addEventListener('pause', () => {
      if (status && !player.ended) status.textContent = 'PAUSED';
      if (card) card.classList.remove('is-playing');
    });
    player.addEventListener('ended', () => {
      if (status) status.textContent = 'PLAYBACK COMPLETE';
      if (card) card.classList.remove('is-playing');
    });
    player.addEventListener('loadedmetadata', () => {
      if (duration) duration.textContent = formatGeneArtAudioDuration(player.duration);
      if (status && player.paused) status.textContent = 'READY TO PREVIEW';
    }, { once: true });
    player.addEventListener('error', () => {
      if (status) status.textContent = 'AUDIO FILE COULD NOT LOAD';
      if (duration) duration.textContent = 'Preview unavailable';
    });
  });
}

function audioHomeFeaturePicks(items) {
  if (!items.length) return [];
  const latestFirst = [...items].sort((a, b) => {
    const dateOrder = String(b.date || '').localeCompare(String(a.date || ''));
    if (dateOrder) return dateOrder;
    return String(b.audioFilename || b.id).localeCompare(String(a.audioFilename || a.id), undefined, { numeric: true, sensitivity: 'base' });
  });
  const latest = latestFirst[0];
  const usageMetric = asset => Number(asset.downloadCount || asset.downloadsCount || asset.usageCount || 0);
  const hasUsageData = items.some(asset => usageMetric(asset) > 0);
  let featured = hasUsageData
    ? [...items].sort((a, b) => usageMetric(b) - usageMetric(a))[0]
    : (items.find(asset => asset.featured) || [...items].sort((a, b) =>
        String(a.audioFilename || a.name).localeCompare(String(b.audioFilename || b.name), undefined, { numeric: true, sensitivity: 'base' })
      )[0]);
  if (featured && latest && featured.id === latest.id) {
    featured = items.find(asset => asset.id !== latest.id) || null;
  }
  const result = [{ asset: latest, label: 'LATEST' }];
  if (featured) result.push({ asset: featured, label: hasUsageData ? 'MOST DOWNLOADED' : 'FEATURED PICK' });
  return result;
}

function vfxCardPreviewMarkup(asset) {
  if (asset && asset.vfxAssetPack && asset.image) {
    return '<img class="ga-vfx-card-pack-cover" src="' + escapeHTML(asset.image) + '" alt="' + escapeHTML(asset.name) + ' original source preview" loading="lazy" decoding="async">';
  }
  const scene = String(asset && asset.vfxScene || 'particles').toLowerCase();
  return '<div class="ga-vfx-card-art" data-vfx-card-scene="' + escapeHTML(scene) + '" aria-hidden="true">' +
    '<span class="ga-vfx-card-halo"></span><span class="ga-vfx-card-ring"></span>' +
    '<span class="ga-vfx-card-core"></span><span class="ga-vfx-card-streak"></span>' +
    '<span class="ga-vfx-card-sparks"></span><span class="ga-vfx-card-orbit"></span></div>';
}

function assetCard(asset) {
  const saved = state.saved.includes(asset.id);
  const isAudioAsset = asset.category === 'Audio';
  const is3DModelAsset = asset.category === '3D Models' &&
    (asset.modelViewer === 'drive-gltf' || asset.modelViewer === 'usdz');
  const isAnimationAsset = asset.category === 'Animation' && !!asset.animationPreviewSheet;
  const animationCardColumn = Math.min(5,Math.max(0,Number(asset.animationPreviewColumn)||0));
  const animationCardPreview = isAnimationAsset ? '<div class="ga-animation-card-static" role="img" aria-label="'+escapeHTML(asset.name)+' still image preview" style="background-image:url(&quot;'+escapeHTML(geneArtResolveAssetUrl(asset.animationPreviewSheet))+'&quot;);background-size:600% 400%;background-position:'+String(animationCardColumn*20)+'% 0%;"></div>' : '';
  const isArtAsset = asset.category === 'Art';
  const isAppListing = asset.category === 'Apps & Games' && asset.type === 'app';
  const isUiAsset = asset.category === 'UI' && Array.isArray(asset.uiComponents);
  const isArtPainting = isArtAsset && asset.artViewerMode === 'slideshow';
  if (isAudioAsset && asset.audioFile) return audioTrackCardMarkup(asset, '');
  const previewSrc = (isArtAsset || isAppListing) ? geneArtResolveAssetUrl(asset.image || '') : (asset.image || '');
  const previewContent = asset.category === 'VFX'
    ? vfxCardPreviewMarkup(asset)
    : isAppListing
      ? '<div class="ga-app-card-art"><img src="' + escapeHTML(previewSrc) + '" alt="' + escapeHTML(asset.name) + ' app artwork" loading="lazy" decoding="async" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>' + escapeHTML(geneArtAppMark(asset)) + '</span></div>'
      : isAnimationAsset
      ? animationCardPreview
      : asset.modelViewer === 'drive-gltf' || asset.modelViewer === 'usdz'
        ? modelCardPreviewMarkup(asset)
        : '<img src="' + escapeHTML(previewSrc) + '" alt="' + escapeHTML(asset.name) + ' artwork preview" loading="lazy" decoding="async" fetchpriority="low">';

  // 3D catalogue cards are intentionally minimal. The complete information,
  // save action and download controls remain inside the Object Chamber page.
  if (is3DModelAsset) {
    return '<article class="asset-card asset-card-3d-model">' +
      '<a class="asset-card-link" href="#asset-' + escapeHTML(asset.id) + '" data-open-asset="' + escapeHTML(asset.id) + '" aria-label="Open ' + escapeHTML(asset.name) + ' details">' +
        '<div class="asset-preview asset-preview-3d-model">' + previewContent + '</div>' +
        '<div class="asset-body asset-body-3d-model">' +
          '<h3 title="' + escapeHTML(asset.name) + '">' + escapeHTML(asset.name) + '</h3>' +
        '</div>' +
      '</a>' +
    '</article>';
  }

  const showsCreatorOrigin = isAudioAsset;
  const originMarkup = showsCreatorOrigin ? creatorOriginBadgeMarkup(asset) : '';
  return '<article class="asset-card ' + (isAudioAsset ? 'asset-card-audio' : '') + (isAppListing ? ' asset-card-app' : '') + (isArtAsset ? ' asset-card-art' : '') + (isArtPainting ? ' asset-card-art-painting' : '') + (isUiAsset ? ' asset-card-ui' : '') + '">' +
    '<a class="asset-card-link" href="#asset-' + escapeHTML(asset.id) + '" data-open-asset="' + escapeHTML(asset.id) + '" aria-label="Open ' + escapeHTML(asset.name) + ' details">' +
      '<div class="asset-preview ' + (isAudioAsset ? 'asset-preview-audio' : '') + (isArtAsset ? ' asset-preview-art' : '') + (isUiAsset ? ' asset-preview-ui' : '') + '">' +
        previewContent + (isArtAsset ? '<span class="ga-art-preview-fallback" hidden>ARTWORK PREVIEW UNAVAILABLE</span>' : '') + (isUiAsset ? '<span class="ga-ui-card-stamp">' + (asset.uiPackKind === 'cutout' ? 'CUT-OUT ELEMENTS' : asset.uiPackKind === 'buttons' ? 'BUTTON PACK' : 'FREE UI PACK') + '</span><span class="ga-ui-card-formats">' + (asset.uiPackKind === 'cutout' ? 'SEPARATE PNG · JPG · SVG' : asset.uiPackKind === 'buttons' ? asset.uiComponents.length + ' BUTTONS · PNG · JPG' : 'SVG · PNG · JPG') + '</span>' : '') + textureBadgeMarkup(asset) +
        '<span class="asset-kind">' + escapeHTML(asset.category) + '</span>' +
        '<span class="asset-hover-hint" aria-hidden="true">OPEN ASSET <b>↗</b></span>' +
      '</div>' +
      '<div class="asset-body">' +
        '<span class="asset-category">' + escapeHTML(asset.category) + '</span>' +
        (originMarkup ? '<div class="asset-origin-line">' + originMarkup + '</div>' : '') +
        '<h3 title="' + escapeHTML(asset.name) + '">' + escapeHTML(asset.name) + '</h3>' +
        '<div class="asset-foot"><span class="asset-price free">FREE RESOURCE</span><span class="asset-card-arrow" aria-hidden="true">↗</span></div>' +
      '</div>' +
    '</a>' +
    '<button class="asset-save ' + (saved ? 'is-saved' : '') + '" type="button" data-save="' + escapeHTML(asset.id) + '" aria-label="' + (saved ? 'Remove from' : 'Save to') + ' saved assets" aria-pressed="' + saved + '">' + (saved ? '♥' : '♡') + '</button>' +
  '</article>';
}
function filteredAssets() {
  let list = ASSETS.filter(asset => {
    if (!asset) return false;
    const tagText = Array.isArray(asset.tags) ? asset.tags.join(' ') : '';
    const platformText = Array.isArray(asset.platforms) ? asset.platforms.map(platform => platform && platform.name || '').join(' ') : '';
    const searchable = String(asset.name || '') + ' ' + String(asset.category || '') + ' ' + String(asset.description || '') + ' ' + tagText + ' ' + platformText;
    const matchesSearch = !state.search || searchable.toLowerCase().includes(state.search.toLowerCase());
    const matchesCategory = state.category === 'all' || asset.category === state.category;
    // UI Audio subcategories are intentionally combined in one shared sound-pack detail page.
    const supportsSubcategoryFilter = state.category === 'Textures & Materials' || state.category === '3D Models' || state.category === 'Art' || state.category === 'VFX';
    const matchesSubcategory = !supportsSubcategoryFilter || state.subcategory === 'all' || (Array.isArray(asset.subcategories) && asset.subcategories.includes(state.subcategory));
    const matchesType = state.type === 'all' || asset.type === state.type;
    const matchesQuick = state.quickFilter === 'all' ||
      state.quickFilter === 'free' ||
      (state.quickFilter === 'featured' && asset.featured) ||
      (state.quickFilter === 'saved' && state.saved.includes(asset.id));
    return matchesSearch && matchesCategory && matchesSubcategory && matchesType && matchesQuick;
  });
  if (state.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (state.sort === 'newest') list.sort((a, b) => b.date.localeCompare(a.date));
  else list.sort((a, b) => Number(b.featured) - Number(a.featured));
  return list;
}
function bindAssetOpeners(root) {
  if (!root || root.dataset.assetOpenDelegationBound === 'true') return;
  root.dataset.assetOpenDelegationBound = 'true';

  // Delegate from the stable container instead of attaching handlers to cards
  // that are destroyed and rebuilt whenever category or subcategory filters change.
  root.addEventListener('error', event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.matches('.asset-card-art .asset-preview-art > img')) return;
    image.hidden = true;
    const fallback = image.parentElement?.querySelector('.ga-art-preview-fallback');
    if (fallback) fallback.hidden = false;
  }, true);

  root.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const opener = target?.closest('[data-open-asset]');
    if (!opener || !root.contains(opener)) return;

    event.preventDefault();
    event.stopPropagation();

    const id = opener.dataset.openAsset;
    const asset = id ? ASSETS.find(item => item && item.id === id) : null;
    if (!asset) {
      showToast('This asset could not be found. Please refresh the page.');
      return;
    }

    try {
      showAsset(id);
    } catch (error) {
      console.error('GeneArt could not open the asset preview:', error);
      showToast('This preview could not open. Please refresh the page and try again.');
    }
  });
}
function renderMaterialSubcategoryFilters() {
  const toolbar = $('.market-toolbar');
  if (!toolbar) return;
  let host = $('#materialSubcategoryFilters');
  if (!host) {
    host = document.createElement('section');
    host.id = 'materialSubcategoryFilters';
    host.className = 'material-subcategory-filter-panel';
    host.setAttribute('aria-label', 'Asset subcategories');
    toolbar.insertAdjacentElement('afterend', host);
  }

  const categoryConfig = {
    'Textures & Materials': {
      eyebrow: 'TEXTURE COLLECTION',
      title: 'Browse by surface type',
      allLabel: 'All Materials',
      groupLabel: 'Filter textures by subcategory'
    },
    '3D Models': {
      eyebrow: '3D MODEL COLLECTION',
      title: 'Browse by model type',
      allLabel: 'All 3D Models',
      groupLabel: 'Filter 3D models by subcategory'
    },
    'Audio': {
      eyebrow: 'GENEART AUDIO LIBRARY',
      title: 'Choose your audio collection',
      allLabel: 'All Audio',
      groupLabel: 'Filter audio by subcategory'
    },
    'Tools': {
      eyebrow: 'GENEART TOOLS LIBRARY',
      title: 'Browse tools by type',
      allLabel: 'All Tools',
      groupLabel: 'Filter tools by subcategory',
      subcategories: ['Blender Add-ons', 'Web Tools', 'Plugins', 'SDKs & APIs', 'Scripts & Utilities', 'Developer Tools', 'Pipeline Tools', 'Game Engine Tools', 'Design & Workflow Tools']
    },
    'Art': {
      eyebrow: 'GENEART ART LIBRARY',
      title: 'Explore art by type',
      allLabel: 'All Art',
      groupLabel: 'Filter art by subcategory',
      subcategories: ['Images', 'Paintings', 'Wallpapers', 'HDR Images', 'Environment Images', 'Textures']
    },
    'VFX': {
      eyebrow: 'GENEART VFX LIBRARY',
      title: 'Explore effects by simulation type',
      allLabel: 'All VFX',
      groupLabel: 'Filter VFX by effect family',
      subcategories: ['Particles', 'Lightning', 'Portals', 'Energy', 'Fire', 'Atmosphere', 'Storms']
    }
  };
  // Do not split Button Clicks, Mouse Actions, Hover & Rollover, or Switches into separate Audio collections.
  // All short UI sounds are browsed together inside the single UI Audio pack player.
  if (state.category === 'Audio') {
    host.hidden = true;
    host.innerHTML = '';
    return;
  }
  const config = categoryConfig[state.category];
  if (!config) {
    host.hidden = true;
    host.innerHTML = '';
    return;
  }

  const categoryAssets = ASSETS.filter(asset => asset && asset.category === state.category);
  const discoveredSubcategories = Array.from(new Set(categoryAssets.flatMap(asset =>
    Array.isArray(asset.subcategories) ? asset.subcategories : []
  ))).sort((a, b) => a.localeCompare(b));
  const subcategories = Array.isArray(config.subcategories) ? config.subcategories : discoveredSubcategories;
  const countFor = name => name === 'all'
    ? categoryAssets.length
    : categoryAssets.filter(asset => Array.isArray(asset.subcategories) && asset.subcategories.includes(name)).length;
  const renderChip = (value, label) => {
    const active = state.subcategory === value;
    return `<button class="mat-subcat-chip ${active ? 'is-active' : ''}" type="button"
      data-asset-subcategory="${escapeHTML(value)}" aria-pressed="${active}">
      <span>${escapeHTML(label)}</span><b>${countFor(value)}</b>
    </button>`;
  };

  host.hidden = false;
  host.classList.toggle('ga-art-subcategory-panel', state.category === 'Art');
  host.innerHTML = `
    <div class="mat-subcat-filter-heading${state.category === 'Audio' ? '' : ' mat-subcat-filter-heading-plain'}">
      <div class="mat-subcat-filter-intro">
        <span>${config.eyebrow}</span>
        <strong>${config.title}</strong>
      </div>
      ${state.category === 'Audio' ? '<button class="ga-audio-zip-button" type="button" data-download-ui-audio data-default-label="↓ DOWNLOAD SHORT SOUND PACK (.ZIP)"><span>↓ DOWNLOAD SHORT SOUND PACK</span><small>${getGeneArtShortAudioAssets().length} short OGG sounds · ZIP generated on click</small></button>' : ''}
    </div>
    <div class="mat-subcat-filter-options" role="group" aria-label="${config.groupLabel}">
      ${renderChip('all', config.allLabel)}
      ${subcategories.map(name => renderChip(name, name)).join('')}
    </div>`;
}

let geneArtAudioZipLibraryPromise = null;
function loadGeneArtJSZip() {
  if (window.JSZip) return Promise.resolve(window.JSZip);
  if (geneArtAudioZipLibraryPromise) return geneArtAudioZipLibraryPromise;
  geneArtAudioZipLibraryPromise = new Promise((resolve, reject) => {
    const sources = [
      'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',
      'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'
    ];
    let sourceIndex = 0;
    const tryNextSource = () => {
      if (sourceIndex >= sources.length) {
        geneArtAudioZipLibraryPromise = null;
        reject(new Error('The ZIP library could not be loaded. Please check your connection and try again.'));
        return;
      }
      const script = document.createElement('script');
      script.src = sources[sourceIndex++];
      script.async = true;
      script.onload = () => window.JSZip ? resolve(window.JSZip) : tryNextSource();
      script.onerror = () => tryNextSource();
      document.head.appendChild(script);
    };
    tryNextSource();
  });
  return geneArtAudioZipLibraryPromise;
}
async function downloadGeneArtUIAudioZip(button) {
  if (!button || button.disabled) return;
  const originalLabel = button.dataset.defaultLabel || button.textContent.trim() || '↓ DOWNLOAD SHORT SOUND PACK (.ZIP)';
  const zipAssets = getGeneArtShortAudioAssets();
  button.disabled = true;
  button.textContent = 'PREPARING AUDIO ZIP…';
  try {
    const JSZipConstructor = await loadGeneArtJSZip();
    const zip = new JSZipConstructor();
    const collection = zip.folder('GeneArt-UI-Audio');
    const audioFolder = collection.folder('Audio');
    const batchSize = 6;
    let completed = 0;
    for (let index = 0; index < zipAssets.length; index += batchSize) {
      const batch = zipAssets.slice(index, index + batchSize);
      const downloaded = await Promise.all(batch.map(async asset => {
        const response = await fetch(new URL(asset.audioFile, document.baseURI).href);
        if (!response.ok) throw new Error('Could not retrieve ' + asset.audioFilename + ' (HTTP ' + response.status + ').');
        return { asset, blob: await response.blob() };
      }));
      downloaded.forEach(item => {
        audioFolder.file(item.asset.audioFilename, item.blob);
        completed++;
      });
      button.textContent = 'ADDING SOUNDS ' + completed + '/' + zipAssets.length;
    }
    const csvCell = value => '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
    const csvRows = [
      ['Filename','Title','Main category','Subcategory','Audio type','Description','Duration','Format','File size','Creator','License','Creation origin','Tags'],
      ...zipAssets.map(asset => [
        asset.audioFilename, asset.name, asset.category, asset.subcategories[0], asset.audioType,
        asset.description, 'Read by the browser player', asset.format, asset.fileSize,
        asset.creatorName, asset.license, asset.creatorOrigin || 'Unknown', asset.tags.join(', ')
      ])
    ];
    collection.file('GeneArt-Audio-Details.csv', csvRows.map(row => row.map(csvCell).join(',')).join('\r\n'));
    collection.file('README.txt',
      'GENEART — UI AUDIO COLLECTION\n' +
      'Files included: ' + zipAssets.length + ' individual short OGG sound effects.\n' +
      'Main category: Audio\n' +
      'Subcategories: Button Clicks, Mouse Actions, Hover & Rollover, Switches & Toggles.\n' +
      'Creator: Kenney Vleugels (Kenney.nl).\n' +
      'License: Creative Commons Zero (CC0 1.0 Universal).\n' +
      'Original source: https://kenney.nl/assets/ui-audio\n' +
      'The CSV contains the title, description, category, technical format and tags for every file.\n'
    );
    collection.file('LICENSE.txt',
      'UI SFX Set\n\n' +
      'by Kenney Vleugels (Kenney.nl)\n\n' +
      'License (Creative Commons Zero, CC0)\n' +
      'http://creativecommons.org/publicdomain/zero/1.0/\n\n' +
      'You may use these assets in personal and commercial projects.\n' +
      'Credit (Kenney or www.kenney.nl) would be nice but is not mandatory.\n\n' +
      'Original asset page: https://kenney.nl/assets/ui-audio\n'
    );
    button.textContent = 'BUILDING ZIP…';
    const archive = await zip.generateAsync(
      { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 5 } },
      metadata => { button.textContent = 'BUILDING ZIP ' + Math.round(metadata.percent) + '%'; }
    );
    const downloadUrl = URL.createObjectURL(archive);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'GeneArt-UI-Audio-CC0.zip';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 60000);
    showToast('GeneArt UI Audio ZIP is ready — ' + zipAssets.length + ' sounds.');
  } catch (error) {
    console.error('GeneArt could not create the UI Audio ZIP:', error);
    showToast(error && error.message ? error.message : 'Could not create the audio ZIP. Please try again.');
  } finally {
    button.disabled = false;
    button.textContent = originalLabel;
  }
}


function renderAssets() {
  renderMaterialSubcategoryFilters();
  const grid = $('#assetGrid');
  if (!grid) return;
  const list = filteredAssets();
  const isAudioPage = state.category === 'Audio';
  if (isAudioPage) state.subcategory = 'all';
  const isAudioLanding = isAudioPage && !String(state.search || '').trim() && state.quickFilter === 'all';
  let displayedCount = 0;

  grid.classList.toggle('ga-audio-home-groups', isAudioLanding);
  grid.classList.toggle('ga-audio-selected-view', isAudioPage && !isAudioLanding);
  grid.classList.toggle('ga-art-library-grid', state.category === 'Art');

  if (isAudioPage) {
    const shortSounds = list.filter(asset => asset.category === 'Audio' && !isGeneArtLongAudio(asset));
    const longSounds = list.filter(asset => asset.category === 'Audio' && isGeneArtLongAudio(asset));
    grid.innerHTML = (shortSounds.length ? audioPackCardMarkup(shortSounds) : '') +
      longSounds.map(assetCard).join('');
    displayedCount = (shortSounds.length ? 1 : 0) + longSounds.length;
  } else if (state.category === 'all' && String(state.search || '').trim()) {
    const audioSounds = list.filter(asset => asset.category === 'Audio');
    const shortSounds = audioSounds.filter(asset => !isGeneArtLongAudio(asset));
    const longSounds = audioSounds.filter(asset => isGeneArtLongAudio(asset));
    const otherAssets = list.filter(asset => asset.category !== 'Audio');
    grid.innerHTML = otherAssets.map(assetCard).join('') +
      (shortSounds.length ? audioPackCardMarkup(shortSounds) : '') +
      longSounds.map(assetCard).join('');
    displayedCount = otherAssets.length + (shortSounds.length ? 1 : 0) + longSounds.length;
  } else if (state.category === 'all' && !String(state.search || '').trim()) {
    // The homepage overview shows one representative asset per top-level category.
    // Opening a category or searching still reveals its full matching catalogue.
    const categoryPicks = new Map();
    list.forEach(asset => {
      if (!categoryPicks.has(asset.category)) categoryPicks.set(asset.category, asset);
    });
    const homepageAssets = Array.from(categoryPicks.values());
    displayedCount = homepageAssets.length;
    grid.innerHTML = homepageAssets.map(asset =>
      asset.category === 'Audio'
        ? (getGeneArtShortAudioAssets().length ? audioPackCardMarkup(getGeneArtShortAudioAssets()) : assetCard(asset))
        : assetCard(asset)
    ).join('');
  } else {
    displayedCount = list.length;
    grid.innerHTML = list.map(assetCard).join('');
  }

  bindAudioPackOpeners(grid);
  bindAssetOpeners(grid);
  bindGeneArtAudioTrackPlayers(grid);
  bootGeneArtModelCardPreviews(grid);
  bootGeneArtSketchfabPreviews(grid);
  const empty = $('#emptyState');
  if (empty) empty.hidden = displayedCount !== 0;
  grid.hidden = displayedCount === 0;
  const results = $('#resultsLabel');
  if (results) {
    if (isAudioPage) {
      const shortCount = list.filter(asset => asset.category === 'Audio' && !isGeneArtLongAudio(asset)).length;
      const longCount = list.filter(asset => asset.category === 'Audio' && isGeneArtLongAudio(asset)).length;
      results.textContent = (shortCount ? shortCount + ' short UI sounds in one shared player' : 'No short sounds') +
        (longCount ? ' · ' + longCount + ' long-form sound' + (longCount === 1 ? '' : 's') + ' shown separately' : '');
    } else {
      results.textContent = displayedCount + ' ' + (displayedCount === 1 ? 'asset' : 'assets') + ' · ' +
        (state.category === 'all' ? 'all categories' : state.category) +
        ((state.category === 'Textures & Materials' || state.category === '3D Models' || state.category === 'Audio' || state.category === 'Art' || state.category === 'VFX') && state.subcategory !== 'all' ? ' · ' + state.subcategory : '');
    }
  }
  const count = $('#savedCount');
  if (count) { count.textContent = state.saved.length; count.hidden = state.saved.length === 0; }
  $$('.filter-chip').forEach(button => button.classList.toggle('active', button.dataset.filter === state.quickFilter));
}
function syncControls() {
  const pairs = [['#assetSearch', state.search], ['#typeFilter', state.type], ['#sortSelect', state.sort]];
  pairs.forEach(([selector, value]) => { const control = $(selector); if (control) control.value = value; });
}
function clearFilters() {
  Object.assign(state, { category: 'all', subcategory: 'all', quickFilter: 'all', search: '', type: 'all', sort: 'featured', audioVisibleLimit: 30 });
  syncControls();
  renderAssets();
}
function decorateGeneArtOpenDownloadActions(root) {
  if (!root) return;
  root.querySelectorAll('a, button').forEach(control => {
    if (control.disabled || control.getAttribute('aria-disabled') === 'true') return;
    if (control.matches('.mat-related-card, .ga-related-card, .asset-card-link')) return;
    const label = [
      control.textContent || '',
      control.getAttribute('aria-label') || '',
      control.getAttribute('title') || ''
    ].join(' ').replace(/\s+/g, ' ').trim();
    if (!/\b(open|download|launch)\b/i.test(label)) return;
    control.classList.add('ga-red-rotating-action');
    control.setAttribute('data-ga-action-animated', 'true');
  });
}

function captureGeneArtHomePosition(trigger) {
  const scrolling = document.scrollingElement || document.documentElement;
  geneArtHomeScrollY = Math.max(
    0,
    Number(window.scrollY) || 0,
    Number(scrolling.scrollTop) || 0,
    Number(document.body && document.body.scrollTop) || 0
  );
  const backdrop = $('#modalBackdrop');
  const candidate = trigger && typeof trigger.closest === 'function'
    ? trigger.closest('.asset-card-link, .asset-card, [data-open-asset]')
    : null;
  if (candidate && !(backdrop && backdrop.contains(candidate))) {
    geneArtHomeScrollAnchor = candidate;
    geneArtHomeScrollAnchorTop = candidate.getBoundingClientRect().top;
  } else if (!geneArtHomeScrollAnchor || !geneArtHomeScrollAnchor.isConnected) {
    geneArtHomeScrollAnchor = null;
    geneArtHomeScrollAnchorTop = 0;
  }
}
function openModal(content) {
  const backdrop = $('#modalBackdrop');
  if (backdrop) backdrop.classList.remove('ga-art-fullscreen-backdrop');
  const contentHost = $('#modalContent');
  const panel = $('.modal-panel');
  if (!backdrop || !contentHost || !panel) return;
  if (backdrop.hidden || backdrop.getAttribute('aria-hidden') === 'true') {
    captureGeneArtHomePosition(document.activeElement);
  }
  lastFocusedElement = document.activeElement;
  backdrop.classList.remove('ga-fullscreen-detail-open');
  panel.classList.remove('features-modal-panel','material-viewer-panel','ga-model-modal-panel','audio-viewer-panel','ga-vrm-modal-panel','ga-app-store-modal-panel','ga-app-submit-modal-panel','ga-art-modal-panel','ga-vfx-modal-panel');
  contentHost.innerHTML = content;
  decorateGeneArtOpenDownloadActions(contentHost);
  panel.scrollTop = 0;
  contentHost.scrollTop = 0;
  backdrop.hidden = false;
  backdrop.removeAttribute('aria-hidden');
  document.body.classList.add('modal-open');
  panel.focus({ preventScroll: true });
}
function restoreHomeScroll() {
  const html = document.documentElement;
  const body = document.body;
  const backdrop = $('#modalBackdrop');
  const panel = $('.modal-panel');

  // Clear every page-level scroll lock used by modal and image-preview viewers.
  body.classList.remove('modal-open', 'about-open', 'ga-preview-open');
  html.classList.remove('modal-open', 'audio-viewer-open', 'ga-preview-open');

  [body, html].forEach(element => {
    element.style.removeProperty('overflow');
    element.style.removeProperty('overflow-x');
    element.style.removeProperty('overflow-y');
    element.style.removeProperty('position');
    element.style.removeProperty('top');
    element.style.removeProperty('height');
    element.style.removeProperty('touch-action');
  });

  if (panel) {
    panel.classList.remove('features-modal-panel','ga-model-modal-panel','material-viewer-panel','audio-viewer-panel','ga-app-store-modal-panel','ga-app-submit-modal-panel','ga-art-modal-panel','ga-vfx-modal-panel');
    panel.removeAttribute('style');
  }
  if (backdrop) {
    backdrop.classList.remove('ga-fullscreen-detail-open', 'ga-art-fullscreen-backdrop');
    backdrop.hidden = true;
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.removeAttribute('style');
  }

  // The homepage must scroll on the document, never on BODY or a hidden modal.
  html.style.setProperty('overflow-y', 'auto', 'important');
  html.style.setProperty('overflow-x', 'clip', 'important');
  body.style.setProperty('overflow', 'visible', 'important');
  body.style.removeProperty('position');
  body.style.removeProperty('top');
  body.style.removeProperty('height');

  const scrolling = document.scrollingElement || html;
  const anchor = geneArtHomeScrollAnchor;
  let returnToY = Math.max(0, Number(geneArtHomeScrollY) || 0);
  if (anchor && anchor.isConnected) {
    returnToY += anchor.getBoundingClientRect().top - geneArtHomeScrollAnchorTop;
  }

  const oldHtmlBehavior = html.style.scrollBehavior;
  const oldBodyBehavior = body.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  body.style.scrollBehavior = 'auto';

  const applyReturnPosition = () => {
    // Explicitly restore the root scroller after the modal has left the DOM.
    const maxScroll = Math.max(0, scrolling.scrollHeight - html.clientHeight);
    const safeY = Math.max(0, Math.min(maxScroll, returnToY));
    scrolling.scrollTop = safeY;
    html.scrollTop = safeY;
    window.scrollTo(0, safeY);
  };

  applyReturnPosition();
  window.requestAnimationFrame(() => {
    applyReturnPosition();
    window.requestAnimationFrame(() => {
      applyReturnPosition();
      html.style.scrollBehavior = oldHtmlBehavior;
      body.style.scrollBehavior = oldBodyBehavior;
    });
  });

  geneArtHomeScrollY = returnToY;
  geneArtHomeScrollAnchor = null;
  geneArtHomeScrollAnchorTop = 0;
}

function closeModal() {
  cleanupGeneArtArtRuntime();
  cleanupGeneArtVFXRuntime();
  document.body.classList.remove('ga-preview-open', 'modal-open', 'about-open');
  document.documentElement.classList.remove('ga-preview-open', 'modal-open', 'audio-viewer-open');
  $('#modalBackdrop')?.classList.remove('ga-art-fullscreen-backdrop');
  window.clearInterval(geneArtToolGalleryTimer);
  geneArtToolGalleryTimer = null;
  window.clearInterval(geneArtAnimationPlayerTimer);
  geneArtAnimationPlayerTimer = null;
  const backdrop = $('#modalBackdrop');
  if (!backdrop) return;
  backdrop.classList.remove('ga-fullscreen-detail-open');
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  $('.asset-card-link.is-loading, .mat-related-card.is-loading').forEach(item => {
    item.classList.remove('is-loading');
    item.removeAttribute('aria-busy');
  });
  const panel = $('.modal-panel');
  if (panel) {
    panel.classList.remove('features-modal-panel', 'ga-model-modal-panel', 'material-viewer-panel', 'audio-viewer-panel', 'ga-vrm-modal-panel','ga-app-store-modal-panel','ga-app-submit-modal-panel','ga-art-modal-panel','ga-vfx-modal-panel');
    panel.removeAttribute('style');
  }
  const contentHost = $('#modalContent');
  if (contentHost) contentHost.replaceChildren();
  const home = $('#top') || document.querySelector('.site-header');
  if (home) home.focus?.({ preventScroll: true });
  restoreHomeScroll();
}
function platformMarkup(platform) {
  return `<span class="platform-chip"><i>${escapeHTML(platform.icon || '•')}</i><span>${escapeHTML(platform.name)}</span></span>`;
}
function downloadMarkup(asset) {
  if (asset && Array.isArray(asset.uiComponents) && asset.uiComponents.length) {
    const count = asset.uiComponents.length;
    const packId = escapeHTML(asset.id);
    const cutout = asset.uiPackKind === 'cutout';
    const buttonPack = asset.uiPackKind === 'buttons';
    const componentLabel = buttonPack ? 'individual buttons' : cutout ? 'separate cut-out elements' : 'vector components';
    const pngLabel = buttonPack ? 'One transparent PNG per button' : cutout ? 'One transparent PNG per element' : 'Transparent backgrounds';
    const jpgLabel = buttonPack ? 'Individual JPGs with dark matte' : cutout ? 'Individual JPGs with dark matte' : 'Dark background included';
    return '<div class="download-options ga-ui-download-grid">' +
      '<button type="button" class="download-option ga-ui-pack-button" data-ga-ui-pack-asset="' + packId + '" data-ga-ui-pack-format="svg"><span class="download-option-icon">SVG</span><span><strong>Editable SVG pack</strong><small>' + count + ' ' + componentLabel + '</small></span><b>↓</b></button>' +
      '<button type="button" class="download-option ga-ui-pack-button" data-ga-ui-pack-asset="' + packId + '" data-ga-ui-pack-format="png"><span class="download-option-icon">PNG</span><span><strong>PNG image pack</strong><small>' + pngLabel + '</small></span><b>↓</b></button>' +
      '<button type="button" class="download-option ga-ui-pack-button" data-ga-ui-pack-asset="' + packId + '" data-ga-ui-pack-format="jpg"><span class="download-option-icon">JPG</span><span><strong>JPG image pack</strong><small>' + jpgLabel + '</small></span><b>↓</b></button>' +
      '</div><p class="ga-ui-pack-status" data-ga-ui-pack-status aria-live="polite">Choose a format. The ZIP includes separate UI elements plus an interactive browser demo in DEMO/index.html.</p>';
  }
  const validDownloads = (Array.isArray(asset.downloads) ? asset.downloads : [])
    .map(item => ({ ...item, safeUrl: safeDownloadURL(item.url) }))
    .filter(item => item.safeUrl);
  if (!validDownloads.length) {
    return '<div class="download-unavailable"><div class="download-state-icon">↓</div><div><strong>Download not connected yet</strong><small>This is a demonstration listing. Add the real file URL in the ASSETS section of app.js to activate downloads.</small></div><button class="download-disabled" type="button" disabled>Unavailable</button></div>';
  }
  return '<div class="download-options">' + validDownloads.map(item => '<a class="download-option" href="' + escapeHTML(item.safeUrl) + '" target="_blank" rel="noopener noreferrer" download><span class="download-option-icon">' + escapeHTML(item.icon || '↓') + '</span><span><strong>' + escapeHTML(item.label || 'Download') + '</strong><small>' + escapeHTML(item.platform || item.format || 'File') + '</small></span><b>↓</b></a>').join('') + '</div>';
}


async function rasterizeOrbitComponent(component, format) {
  const svgBlob = new Blob([component.svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = component.width || image.naturalWidth || 1024;
    canvas.height = component.height || image.naturalHeight || 1024;
    const context = canvas.getContext('2d');
    if (format === 'jpg') {
      context.fillStyle = '#0a1422';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve, reject) => canvas.toBlob(
      value => value ? resolve(value) : reject(new Error('The browser could not export this image.')),
      format === 'png' ? 'image/png' : 'image/jpeg',
      0.94
    ));
    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}
function orbitCrc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc ^= bytes[i];
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function orbitZipNumber(value, byteCount) {
  const result = [];
  for (let i = 0; i < byteCount; i += 1) result.push((value >>> (i * 8)) & 255);
  return result;
}
function createOrbitZip(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const entry of entries) {
    const name = encoder.encode(entry.name);
    const data = entry.bytes instanceof Uint8Array ? entry.bytes : encoder.encode(String(entry.bytes));
    const crc = orbitCrc32(data);
    const flags = 0x0800;
    const localHeader = new Uint8Array([
      ...orbitZipNumber(0x04034b50,4), ...orbitZipNumber(20,2), ...orbitZipNumber(flags,2),
      ...orbitZipNumber(0,2), ...orbitZipNumber(0,2), ...orbitZipNumber(0x21,2),
      ...orbitZipNumber(crc,4), ...orbitZipNumber(data.length,4), ...orbitZipNumber(data.length,4),
      ...orbitZipNumber(name.length,2), ...orbitZipNumber(0,2), ...name, ...data
    ]);
    localParts.push(localHeader);
    const centralHeader = new Uint8Array([
      ...orbitZipNumber(0x02014b50,4), ...orbitZipNumber(20,2), ...orbitZipNumber(20,2),
      ...orbitZipNumber(flags,2), ...orbitZipNumber(0,2), ...orbitZipNumber(0,2), ...orbitZipNumber(0x21,2),
      ...orbitZipNumber(crc,4), ...orbitZipNumber(data.length,4), ...orbitZipNumber(data.length,4),
      ...orbitZipNumber(name.length,2), ...orbitZipNumber(0,2), ...orbitZipNumber(0,2),
      ...orbitZipNumber(0,2), ...orbitZipNumber(0,2), ...orbitZipNumber(0,4), ...orbitZipNumber(offset,4), ...name
    ]);
    centralParts.push(centralHeader);
    offset += localHeader.length;
  }
  const centralSize = centralParts.reduce((sum,part) => sum + part.length, 0);
  const end = new Uint8Array([
    ...orbitZipNumber(0x06054b50,4), ...orbitZipNumber(0,2), ...orbitZipNumber(0,2),
    ...orbitZipNumber(entries.length,2), ...orbitZipNumber(entries.length,2),
    ...orbitZipNumber(centralSize,4), ...orbitZipNumber(offset,4), ...orbitZipNumber(0,2)
  ]);
  return new Blob([...localParts,...centralParts,end], { type: 'application/zip' });
}
function buildGeneArtUiInteractiveDemoHtml(asset){
 const p=Array.isArray(asset&&asset.palette)&&asset.palette.length>=4?asset.palette:['#10192a','#66d7e8','#9b83f2','#e6c77d'];
 const name=escapeHTML(asset&&asset.name||'GeneArt UI Kit');
 const accent=p[1],secondary=p[2],highlight=p[3],base=p[0];
 return [
  '<!doctype html>',
  '<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+name+' — Interactive UI Demo</title>',
  '<style>',
  ':root{--bg:'+base+';--accent:'+accent+';--secondary:'+secondary+';--highlight:'+highlight+';--panel:#0c1725;--panel2:#111f30;--line:rgba(173,205,228,.16);--text:#eff6fb;--muted:#9db0c2}',
  '*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 82% 0, color-mix(in srgb,var(--secondary) 22%,transparent),transparent 36%),linear-gradient(135deg,#070c14,var(--bg));color:var(--text);font:14px/1.5 Inter,Segoe UI,Arial,sans-serif}',
  'button,input{font:inherit}button{cursor:pointer}.app{width:min(1440px,calc(100% - 34px));min-height:calc(100vh - 34px);margin:17px auto;display:grid;grid-template-columns:236px minmax(0,1fr);border:1px solid var(--line);border-radius:20px;overflow:hidden;background:rgba(6,13,22,.82);box-shadow:0 30px 90px rgba(0,0,0,.4)}',
  '.side{padding:22px 15px;border-right:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.035),transparent)}.brand{display:flex;align-items:center;gap:10px;margin:0 0 30px 6px}.brand-mark{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--accent),var(--secondary));box-shadow:0 0 22px color-mix(in srgb,var(--accent) 25%,transparent)}.brand strong{display:block;font-size:12px;letter-spacing:.12em}.brand small{color:var(--muted);font-size:9px;letter-spacing:.1em}.nav-label{margin:20px 10px 8px;color:#73889c;font-size:9px;font-weight:800;letter-spacing:.17em}.nav{width:100%;display:flex;align-items:center;gap:11px;margin:4px 0;padding:12px 12px;border:1px solid transparent;border-radius:10px;background:transparent;color:#b7c8d6;text-align:left;font-size:11px;font-weight:750}.nav:hover,.nav.active{border-color:color-mix(in srgb,var(--accent) 45%,transparent);background:color-mix(in srgb,var(--accent) 12%,#0b1725);color:#fff}.nav .glyph{display:grid;place-items:center;width:24px;height:24px;border-radius:7px;background:rgba(255,255,255,.05);color:var(--accent);font-size:14px}.side-foot{margin:38px 6px 0;padding:13px;border:1px solid var(--line);border-radius:11px;color:var(--muted);font-size:9px}.side-foot b{display:block;color:var(--accent);font-size:10px;margin-bottom:4px}',
  '.main{min-width:0;padding:24px clamp(16px,3vw,38px) 30px}.top{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:28px}.kicker{color:var(--accent);font-size:9px;font-weight:900;letter-spacing:.18em}.top h1{margin:5px 0 0;font-size:clamp(20px,3vw,30px);letter-spacing:-.04em}.top-actions{display:flex;gap:8px}.btn{border:1px solid var(--line);border-radius:9px;padding:10px 13px;background:#0e1c2b;color:#eaf2f8;font-size:10px;font-weight:850}.btn.primary{background:linear-gradient(120deg,var(--accent),var(--secondary));border-color:transparent;color:#07121c}.btn:hover{filter:brightness(1.12);transform:translateY(-1px)}',
  '.screen{display:none}.screen.active{display:block;animation:enter .22s ease}@keyframes enter{from{opacity:.4;transform:translateY(5px)}to{opacity:1;transform:none}}.screen-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 16px}.screen-head h2{margin:0;font-size:18px;letter-spacing:-.03em}.screen-head p{margin:4px 0 0;color:var(--muted);font-size:10px}.eyebrow{color:var(--muted);font-size:9px;font-weight:800;letter-spacing:.14em}',
  '.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:15px}.panel,.stat{min-width:0;border:1px solid var(--line);border-radius:14px;background:linear-gradient(145deg,rgba(255,255,255,.045),rgba(7,15,25,.86));box-shadow:inset 0 1px rgba(255,255,255,.04)}.stat{padding:17px}.stat span{display:block;color:var(--muted);font-size:9px;font-weight:800;letter-spacing:.12em}.stat strong{display:block;margin-top:7px;font-size:23px;letter-spacing:-.04em}.stat small{color:var(--accent);font-size:9px}.overview-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(230px,.75fr);gap:14px}.panel{padding:18px}.panel h3{margin:0 0 15px;font-size:12px;letter-spacing:.04em}.bar-row{display:grid;grid-template-columns:76px minmax(0,1fr) 42px;align-items:center;gap:10px;margin:16px 0;color:#bdcbd8;font-size:10px}.track{height:9px;overflow:hidden;border-radius:20px;background:#07101a;border:1px solid rgba(176,204,224,.17)}.fill{height:100%;border-radius:20px;background:linear-gradient(90deg,var(--accent),var(--secondary));width:var(--w)}.event{display:flex;gap:10px;align-items:flex-start;padding:11px 0;border-bottom:1px solid var(--line);font-size:10px}.event:last-child{border:0}.dot{flex:0 0 8px;width:8px;height:8px;margin-top:4px;border-radius:50%;background:var(--accent);box-shadow:0 0 12px var(--accent)}',
  '.inventory-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(230px,.75fr);gap:14px}.slots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}.slot{aspect-ratio:1/1;display:grid;place-items:center;position:relative;border:1px solid var(--line);border-radius:10px;background:linear-gradient(145deg,#122439,#08121e);color:#fff}.slot .item-glyph{font-size:25px;color:var(--accent);filter:drop-shadow(0 0 8px color-mix(in srgb,var(--accent) 55%,transparent))}.slot small{position:absolute;left:7px;bottom:5px;color:#a8bbc9;font-size:8px}.slot.selected{outline:2px solid var(--highlight);border-color:var(--highlight);background:color-mix(in srgb,var(--highlight) 13%,#0d1a29)}.selection h3{margin-bottom:5px}.selection p{color:var(--muted);font-size:10px}.selection .rarity{color:var(--highlight);font-size:9px;font-weight:900;letter-spacing:.15em}.selection dl{display:grid;grid-template-columns:1fr auto;gap:9px;margin-top:18px;font-size:10px}.selection dt{color:var(--muted)}.selection dd{margin:0;font-weight:800}',
  '.quest{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center;padding:14px;margin:9px 0;border:1px solid var(--line);border-radius:11px;background:#0c1927}.quest strong{font-size:11px}.quest small{display:block;margin-top:4px;color:var(--muted);font-size:9px}.quest button{border:1px solid var(--line);border-radius:7px;padding:8px 10px;background:#12283a;color:var(--accent);font-size:9px;font-weight:850}.control-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:15px 0;border-bottom:1px solid var(--line)}.control-row strong{display:block;font-size:11px}.control-row small{display:block;color:var(--muted);font-size:9px;margin-top:3px}.toggle{width:48px;height:26px;border:1px solid #4b5e70;border-radius:30px;background:#1a2b3b;padding:3px;text-align:left}.toggle:after{content:\"\";display:block;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .18s}.toggle[aria-pressed=true]{background:var(--accent);border-color:var(--accent)}.toggle[aria-pressed=true]:after{transform:translateX(20px)}input[type=range]{width:min(420px,65%);accent-color:var(--accent)}',
  '.actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:17px}.modal{width:min(460px,calc(100% - 30px));border:1px solid color-mix(in srgb,var(--accent) 60%,transparent);border-radius:17px;background:#0b1725;color:var(--text);padding:24px;box-shadow:0 25px 80px rgba(0,0,0,.6)}.modal::backdrop{background:rgba(0,0,0,.7);backdrop-filter:blur(5px)}.modal h2{margin:0 0 8px;font-size:19px}.modal p{color:var(--muted);font-size:11px;line-height:1.7}.toast{position:fixed;right:22px;bottom:22px;z-index:10;padding:13px 17px;border:1px solid color-mix(in srgb,var(--accent) 55%,transparent);border-radius:10px;background:#102236;color:#fff;font-size:10px;font-weight:800;opacity:0;transform:translateY(10px);pointer-events:none;transition:.2s}.toast.show{opacity:1;transform:none}',
  '@media(max-width:850px){.app{grid-template-columns:1fr}.side{display:flex;gap:6px;align-items:center;overflow:auto;padding:10px;border-right:0;border-bottom:1px solid var(--line)}.brand,.nav-label,.side-foot{display:none}.nav{width:auto;white-space:nowrap;margin:0;padding:9px}.nav .glyph{display:none}.main{padding:20px 16px}.overview-grid,.inventory-layout{grid-template-columns:1fr}}@media(max-width:560px){.app{width:100%;min-height:100vh;margin:0;border-radius:0;border:0}.stats{grid-template-columns:1fr}.top{align-items:flex-start;flex-direction:column}.top-actions{width:100%}.top-actions .btn{flex:1}.slots{grid-template-columns:repeat(3,minmax(0,1fr))}.main{padding:16px 12px}}',
  '</style></head><body>',
  '<div class="app"><aside class="side"><div class="brand"><span class="brand-mark"></span><span><strong>GENEART / DEMO</strong><small>INTERACTIVE UI TEMPLATE</small></span></div><div class="nav-label">WORKSPACE</div>',
  '<button class="nav active" data-screen-button="overview" aria-pressed="true"><span class="glyph">⌂</span>OVERVIEW</button><button class="nav" data-screen-button="inventory" aria-pressed="false"><span class="glyph">◇</span>INVENTORY</button><button class="nav" data-screen-button="missions" aria-pressed="false"><span class="glyph">✦</span>MISSIONS</button><button class="nav" data-screen-button="controls" aria-pressed="false"><span class="glyph">⚙</span>SETTINGS</button>',
  '<div class="side-foot"><b>LIVE DEMO</b>Tabs, item selection, toggles, sliders, modal and notifications are interactive.</div></aside>',
  '<main class="main"><header class="top"><div><div class="kicker">GENEART / '+escapeHTML(asset&&asset.theme||'UI KIT').toUpperCase()+'</div><h1>'+name+'</h1></div><div class="top-actions"><button class="btn" data-toast="Current layout saved.">SAVE LAYOUT</button><button class="btn primary" data-open-modal>TEST ACTION ↗</button></div></header>',
  '<section class="screen active" id="screen-overview"><div class="screen-head"><div><h2>Command overview</h2><p>A working sample layout built from modular interface patterns.</p></div><span class="eyebrow">SYSTEM / ONLINE</span></div>',
  '<div class="stats"><article class="stat"><span>PLAYER LEVEL</span><strong>42</strong><small>+2 this session</small></article><article class="stat"><span>ACTIVE MISSIONS</span><strong>08</strong><small>3 ready to claim</small></article><article class="stat"><span>RESOURCES</span><strong>084,920</strong><small>+1,240 collected</small></article></div>',
  '<div class="overview-grid"><article class="panel"><h3>PLAYER VITALS</h3><div class="bar-row"><b>HEALTH</b><div class="track"><div class="fill" style="--w:86%"></div></div><strong>86%</strong></div><div class="bar-row"><b>SHIELD</b><div class="track"><div class="fill" style="--w:68%"></div></div><strong>68%</strong></div><div class="bar-row"><b>ENERGY</b><div class="track"><div class="fill" style="--w:94%"></div></div><strong>94%</strong></div><div class="control-row"><div><strong>SESSION PROGRESS</strong><small>Move the slider in Settings to test a live control.</small></div><span class="eyebrow">72%</span></div></article>',
  '<article class="panel"><h3>RECENT ACTIVITY</h3><div class="event"><i class="dot"></i><span><b>New objective unlocked</b><br><small>North relay / just now</small></span></div><div class="event"><i class="dot"></i><span><b>Rare item collected</b><br><small>Inventory / 2 min ago</small></span></div><div class="event"><i class="dot"></i><span><b>Squad synchronized</b><br><small>Network / 5 min ago</small></span></div><button class="btn" data-toast="All activity items are up to date.">VIEW ACTIVITY</button></article></div></section>',
  '<section class="screen" id="screen-inventory"><div class="screen-head"><div><h2>Inventory</h2><p>Select any slot to update the item inspector.</p></div><span class="eyebrow">12 SLOTS / 04 EQUIPPED</span></div><div class="inventory-layout"><article class="panel"><div class="slots">',
  Array.from({length:12},(_,i)=>'<button class="slot'+(i===0?' selected':'')+'" data-item="'+i+'" aria-pressed="'+(i===0?'true':'false')+'"><span class="item-glyph">'+['◇','⬡','✦','⌁','✧','⬢','✚','◈','✺','⬟','✦','◇'][i]+'</span><small>'+String(i+1).padStart(2,'0')+'</small></button>').join(''),
  '</div></article><article class="panel selection"><span class="eyebrow">SELECTED ITEM</span><h3 id="item-title">Aether Relic</h3><p class="rarity" id="item-rarity">EPIC / LEVEL 40+</p><p id="item-description">A crafted component for advanced builds. Select another slot to inspect it.</p><dl><dt>POWER</dt><dd id="item-power">+184</dd><dt>COOLDOWN</dt><dd>08 sec</dd><dt>DURABILITY</dt><dd>96%</dd></dl><button class="btn primary" data-toast="Item equipped successfully.">EQUIP ITEM</button></article></div></section>',
  '<section class="screen" id="screen-missions"><div class="screen-head"><div><h2>Mission tracker</h2><p>Mark objectives complete and test their states.</p></div><span class="eyebrow">3 OBJECTIVES</span></div>',
  '<article class="panel"><div class="quest"><div><strong>Reach the relay tower</strong><small>North ridge / main story</small></div><button data-quest>MARK COMPLETE</button></div><div class="quest"><div><strong>Recover the signal core</strong><small>Archive chamber / optional</small></div><button data-quest>MARK COMPLETE</button></div><div class="quest"><div><strong>Return to the outpost</strong><small>Extraction / pending</small></div><button data-quest>MARK COMPLETE</button></div></article></section>',
  '<section class="screen" id="screen-controls"><div class="screen-head"><div><h2>Settings & controls</h2><p>These example controls respond to clicks and input.</p></div><span class="eyebrow">LIVE INPUTS</span></div><article class="panel">',
  '<div class="control-row"><div><strong>V-SYNC</strong><small>Synchronize display refresh.</small></div><button class="toggle on" data-toggle aria-label="Toggle V-SYNC" aria-pressed="true"></button></div><div class="control-row"><div><strong>SCREEN SHAKE</strong><small>Enable combat feedback.</small></div><button class="toggle" data-toggle aria-label="Toggle screen shake" aria-pressed="false"></button></div><div class="control-row"><div><strong>MASTER VOLUME</strong><small>Adjust the overall output level.</small></div><input type="range" min="0" max="100" value="72" data-volume><b id="volume-value">72%</b></div><div class="actions"><button class="btn primary" data-toast="Settings applied.">APPLY SETTINGS</button><button class="btn" data-toast="Settings restored to defaults.">RESET</button><button class="btn" data-open-modal>OPEN CONFIRMATION</button></div></article></section>',
  '</main></div><dialog class="modal" id="confirm-dialog"><h2>Confirm action</h2><p>This is a working modal component. Choose an action to close it.</p><div class="actions"><button class="btn primary" data-close-modal>CONFIRM</button><button class="btn" data-close-modal>CANCEL</button></div></dialog><div class="toast" id="toast" role="status" aria-live="polite"></div>',
  '<script>',
  "const screenButtons=[...document.querySelectorAll('[data-screen-button]')];screenButtons.forEach(button=>button.addEventListener('click',()=>{screenButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});document.querySelectorAll('.screen').forEach(screen=>screen.classList.toggle('active',screen.id==='screen-'+button.dataset.screenButton));}));",
  "const itemNames=['Aether Relic','Sentinel Shield','Nova Shard','Pulse Module','Solar Key','Arc Core','Med Kit','Phase Blade','Star Map','Power Cell','Signal Stone','Void Token'];document.querySelectorAll('[data-item]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-item]').forEach(item=>{const active=item===button;item.classList.toggle('selected',active);item.setAttribute('aria-pressed',String(active));});const index=Number(button.dataset.item);document.getElementById('item-title').textContent=itemNames[index];document.getElementById('item-rarity').textContent=['EPIC','RARE','LEGENDARY'][index%3]+' / LEVEL '+(30+index);document.getElementById('item-power').textContent='+'+(124+index*13);document.getElementById('item-description').textContent='Selected component '+String(index+1).padStart(2,'0')+' / inspect, equip or replace this item.';}));",
  "document.querySelectorAll('[data-toggle]').forEach(button=>button.addEventListener('click',()=>{const on=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(on));button.classList.toggle('on',on);}));",
  "document.querySelector('[data-volume]').addEventListener('input',event=>{document.getElementById('volume-value').textContent=event.target.value+'%';});",
  "document.querySelectorAll('[data-quest]').forEach(button=>button.addEventListener('click',()=>{const done=button.textContent==='COMPLETED';button.textContent=done?'MARK COMPLETE':'COMPLETED';button.style.color=done?'var(--accent)':'#8be4bd';}));",
  "let toastTimer;function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);}document.querySelectorAll('[data-toast]').forEach(button=>button.addEventListener('click',()=>showToast(button.dataset.toast)));",
  "const dialog=document.getElementById('confirm-dialog');document.querySelectorAll('[data-open-modal]').forEach(button=>button.addEventListener('click',()=>dialog.showModal()));document.querySelectorAll('[data-close-modal]').forEach(button=>button.addEventListener('click',()=>{dialog.close();showToast('Action confirmed in the demo.');}));",
  '</script></body></html>'
 ].join('\\n');
}

async function downloadOrbitUiPack(format, button) {
  const assetId = button.dataset.gaUiPackAsset || 'orbit-game-kit';
  const asset = ASSETS.find(item => item && item.id === assetId);
  if (!asset || !Array.isArray(asset.uiComponents) || !asset.uiComponents.length) return;
  const status = button.closest('.detail-download-panel')?.querySelector('[data-ga-ui-pack-status]');
  const buttons = Array.from(button.closest('.ga-ui-download-grid')?.querySelectorAll('button') || []);
  buttons.forEach(item => { item.disabled = true; });
  if (status) status.textContent = 'Preparing ' + format.toUpperCase() + ' files locally...';
  const folder = asset.id.replace(/[^a-z0-9-]+/gi,'-');
  try {
    const entries = [];
    for (let index = 0; index < asset.uiComponents.length; index += 1) {
      const component = asset.uiComponents[index];
      const bytes = format === 'svg' ? new TextEncoder().encode(component.svg) : await rasterizeOrbitComponent(component, format);
      entries.push({ name: folder + '/' + component.name + '.' + format, bytes });
      if (status) status.textContent = 'Preparing ' + format.toUpperCase() + ' files... ' + (index + 1) + ' / ' + asset.uiComponents.length;
    }
    entries.push({ name: folder + '/DEMO/index.html', bytes: new TextEncoder().encode(buildGeneArtUiInteractiveDemoHtml(asset)) });
    const readme = [
      asset.name.toUpperCase(),
      'GeneArt / ZGene Network Studio',
      '',
      asset.uiComponents.length + ' individually downloadable UI components.',
      asset.uiPackKind === 'buttons' ? 'Each file is one standalone button design. The preview board is not included as a flattened button sheet.' : asset.uiPackKind === 'cutout' ? 'Each component is a separate cut-out element, not a flattened preview image.' : 'Each component is a separate, editable UI element, not a flattened screen image.',
      'INTERACTIVE DEMO: Open DEMO/index.html in a modern browser. Tabs, inventory selection, quest states, toggles, slider, modal and toast notifications are interactive.',
      'PNG files preserve transparent backgrounds. JPG files use a dark matte because JPG does not support transparency.',
      'SVG files are editable vector artwork.',
      '',
      'FILES IN THIS PACK:',
      ...asset.uiComponents.map(component => component.name + '  (' + component.width + ' x ' + component.height + ')'),
      '',
      'Free for use in your own projects. Do not resell or redistribute this pack as a standalone asset.',
      'Original GeneArt artwork by ZGene Network Studio.'
    ].join('\n');
    entries.push({ name: folder + '/README.txt', bytes: new TextEncoder().encode(readme) });
    const zip = createOrbitZip(entries);
    const url = URL.createObjectURL(zip);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = folder + '-' + format.toUpperCase() + '.zip';
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    if (status) status.textContent = format.toUpperCase() + ' package downloaded. ' + asset.uiComponents.length + ' components included.';
  } catch (error) {
    if (status) status.textContent = 'Export failed. ' + (error && error.message ? error.message : 'Please try again in a modern browser') + '.';
  } finally { buttons.forEach(item => { item.disabled = false; }); }
}
document.addEventListener('click', event => {
  const button = event.target.closest && event.target.closest('[data-ga-ui-pack-format]');
  if (!button) return;
  event.preventDefault();
  const format = button.dataset.gaUiPackFormat;
  if (['svg','png','jpg'].includes(format)) downloadOrbitUiPack(format,button);
});

function materialMapCanvas(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const palettes = {
    base: ['#10152c','#27c4c9','#9b59e8'],
    normal: ['#37205f','#b67cff','#31c8e8'],
    roughness: ['#171923','#777b88','#e6e7ee'],
    metallic: ['#10121b','#6e778c','#f4f6ff'],
    ao: ['#070910','#45495a','#b8bac7'],
    height: ['#11131d','#737b91','#f5f5fb']
  };
  const p = palettes[kind] || palettes.base;
  const g = ctx.createLinearGradient(0,0,256,256);
  g.addColorStop(0,p[0]); g.addColorStop(.5,p[1]); g.addColorStop(1,p[2]);
  ctx.fillStyle = g; ctx.fillRect(0,0,256,256);
  for(let i=0;i<38;i++){
    const x=(i*67)%256, y=(i*113)%256;
    ctx.beginPath(); ctx.arc(x,y,8+(i%6)*4,0,Math.PI*2);
    ctx.fillStyle = kind==='normal' ? 'rgba(220,190,255,.18)' : 'rgba(255,255,255,'+(0.025+(i%4)*.018)+')';
    ctx.fill();
  }
  ctx.strokeStyle = kind==='normal' ? 'rgba(230,210,255,.28)' : 'rgba(255,255,255,.12)';
  ctx.lineWidth=2;
  for(let y=18;y<256;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(70,y-22,160,y+24,256,y-8);ctx.stroke();}
  return canvas;
}
function showMaterialAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const creatorName = escapeHTML(asset.creatorName || asset.creator || 'Creator');
  const creatorUrl = safeDownloadURL(asset.creatorUrl);
  const creatorMarkup = creatorUrl
    ? `<a class="mat-creator-link" href="${escapeHTML(creatorUrl)}" target="_blank" rel="noopener noreferrer">VIEW CREATOR PAGE ↗</a>`
    : `<span class="mat-creator-unavailable">Creator page not provided</span>`;
  const channels = [
    ['base','Base Color'],['normal','Normal'],['roughness','Roughness'],
    ['metallic','Metallic'],['ao','Ambient Occlusion'],['height','Height']
  ];
  const availableMaps = asset.materialMaps ? channels.filter(([key]) => Boolean(asset.materialMaps[key])) : channels;
  const channelButtons = availableMaps.map(([key,label],index)=>{const mapSrc=asset.materialMaps&&asset.materialMaps[key];return `
    <button class="mat-map-card ${index===0?'is-active':''}" type="button" data-material-map="${key}" aria-pressed="${index===0}">
      ${mapSrc?`<span class="mat-map-image-wrap"><img class="mat-map-thumb mat-map-image" src="${escapeHTML(mapSrc)}" alt="${escapeHTML(label)} texture map" loading="eager" decoding="async"></span>`:`<span class="mat-map-thumb mat-map-${key}"></span>`}<strong>${label}</strong><small>${key.toUpperCase()} MAP</small>
    </button>`;}).join('');
  // Show only three compact examples instead of the complete texture catalogue.
  const related = ASSETS.filter(item=>item.category==='Textures & Materials' && item.id!==asset.id).slice(0,3);
  const relatedMarkup = related.length ? related.map(item=>`
    <button class="mat-related-card" type="button" data-open-asset="${escapeHTML(item.id)}" aria-label="Open ${escapeHTML(item.name)} in Material Lab">
      <span class="mat-related-preview"><img src="${escapeHTML(item.image)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none';this.parentElement.classList.add('image-failed')}">${textureBadgeMarkup(item)}</span>
      <span class="mat-related-copy"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.format)} · FREE RESOURCE</small><p>${escapeHTML(item.description)}</p><em>OPEN MATERIAL LAB ↗</em></span>
    </button>`).join('') : '<p class="mat-related-empty">No related material packs are currently listed.</p>';
  openModal(`
    <div class="material-detail-page">
      <div class="mat-topbar"><div><span class="mat-kicker">GENEART / MATERIAL LAB</span><span class="mat-breadcrumb">TEXTURES & MATERIALS <i>/</i> PBR PREVIEW</span></div><span class="mat-demo-tag"><i></i> LIVE MATERIAL LAB</span></div>
      <div class="mat-title-row"><div><h2 id="modalTitle">${escapeHTML(asset.name)}</h2><p>Inspect the surface, switch texture maps and explore the material in real time.</p></div><button class="mat-save-button" type="button" data-modal-save="${escapeHTML(asset.id)}">${saved?'♥ Saved':'♡ Save asset'}</button></div>
      <section class="mat-workspace">
        <div class="mat-viewer-panel">
          <div class="mat-viewer-head"><span><i></i> LIVE MATERIAL VIEWPORT</span><span class="mat-viewer-hint">DRAG TO ROTATE</span></div>
          <div class="mat-stage" data-material-stage data-material-environment="space">
            <div class="mat-space-scene" aria-hidden="true"><div class="mat-space-stars"></div><div class="mat-space-nebula"></div><div class="mat-space-grid"></div><div class="mat-space-orbit mat-space-orbit-a"></div><div class="mat-space-orbit mat-space-orbit-b"></div></div>
            <div class="mat-stage-glow"></div>
            <canvas class="mat-three-canvas" data-material-canvas aria-label="Interactive 3D material preview"></canvas>
            <div class="mat-stage-loading" data-material-loading><span></span> Preparing 3D material preview…</div>
            <div class="mat-stage-caption"><span data-material-shape-label>SPHERE / PBR</span><span>GENEART MATERIAL LAB</span></div>
          </div>
          <div class="mat-view-controls">
            <div class="mat-shape-switch" role="group" aria-label="Preview shape">
              <button class="is-active" type="button" data-material-shape="sphere" aria-pressed="true">◉ Sphere</button>
              <button type="button" data-material-shape="cube" aria-pressed="false">◇ Cube</button>
              <button type="button" data-material-zoom-out aria-label="Zoom out">−</button>
              <button type="button" data-material-zoom-in aria-label="Zoom in">＋</button>
              <span class="mat-zoom-value" data-material-zoom-value>100%</span>
              <button type="button" data-material-reset>↺ Reset</button>
              <button class="mat-apply-all" type="button" data-material-apply-all>＋ Apply all maps</button>
            </div>
            <div class="mat-light-controls">
              <span>LIGHTING</span>
              <button type="button" data-material-light="dark" aria-pressed="false">Dark</button>
              <button type="button" data-material-light="bright" aria-pressed="false">Bright</button>
              <button class="is-active" type="button" data-material-light="studio" aria-pressed="true">Studio</button>
              <button type="button" data-material-light="warm" aria-pressed="false">Warm</button>
              <button type="button" data-material-light="cool" aria-pressed="false">Cool</button>
              <label for="mat-light-range">Brightness</label>
              <input id="mat-light-range" data-material-brightness type="range" min="25" max="160" value="100" aria-label="Preview brightness">
            </div>
            <div class="mat-environment-controls" role="group" aria-label="Preview environment">
              <span>ENVIRONMENT</span>
              <button class="is-active" type="button" data-material-environment-choice="space" aria-pressed="true"><i class="mat-env-icon mat-env-space"></i>Deep Space</button>
              <button type="button" data-material-environment-choice="grid" aria-pressed="false"><i class="mat-env-icon mat-env-grid"></i>Sci-Fi Grid</button>
              <button type="button" data-material-environment-choice="nebula" aria-pressed="false"><i class="mat-env-icon mat-env-nebula"></i>Nebula</button>
              <button type="button" data-material-environment-choice="cyber" aria-pressed="false"><i class="mat-env-icon mat-env-cyber"></i>Cyber Lab</button>
              <button type="button" data-material-environment-choice="holo" aria-pressed="false"><i class="mat-env-icon mat-env-holo"></i>Holographic</button>
            </div>
            <span class="mat-drag-tip">Drag to rotate · adjust lighting and environment to inspect the finish</span>
          </div>
        </div>
        <aside class="mat-maps-panel">
          <div class="mat-panel-heading"><div><span>TEXTURE CHANNELS</span><small>Choose a map to inspect</small></div><b>${availableMaps.length.toString().padStart(2,'0')} MAPS</b></div>
          <div class="mat-map-grid">${channelButtons}</div>
          <div class="mat-channel-note"><span class="mat-channel-indicator"></span><div><strong data-material-channel-name>Base Color</strong><small data-material-channel-description>Surface color and visual finish</small></div></div>
        </aside>
      </section>
      <section class="mat-info-grid">
        <div class="mat-spec-panel mat-spec-panel-minimal"><span class="mat-section-label">MATERIAL DETAILS</span><div class="mat-spec-list">
          <div><small>SUBCATEGORIES</small><strong>${(asset.subcategories||[]).length ? (asset.subcategories||[]).map(t=>escapeHTML(t)).join(' · ') : '—'}</strong></div>
          <div><small>FORMAT</small><strong>${escapeHTML(asset.format||'—')}</strong></div>
          <div><small>LICENCE</small><div class="mat-license-copy-row"><strong>${escapeHTML(asset.license||'—')}</strong><button type="button" data-copy-license="${escapeHTML(getAssetAttribution(asset))}" aria-label="Copy license" title="Copy license">COPY</button></div></div>
        </div></div>
      </section>
      <section class="mat-download-row"><div><span class="mat-section-label">GET THIS ASSET</span><strong>Download this material</strong><small>${asset.mapDownloads2k&&asset.mapDownloads2k.length?'Choose the 1K package or download individual 2K maps. Preview images are optimized WebP.':'Choose an available resolution and download the original package.'}</small></div><div class="mat-download-actions mat-download-column"><div class="mat-download-inline mat-download-primary-row"><select data-material-resolution aria-label="Select texture resolution"><option value="">Select resolution</option>${(asset.resolutions||[]).map(item=>`<option value="${escapeHTML(item.label)}" ${item.url?'':'disabled'}>${escapeHTML(item.label)} · ${item.url?(item.kind==='folder'?'Drive folder':'ZIP ready'):'ZIP not uploaded yet'}</option>`).join('')}</select><button class="mat-open-download" type="button" data-download-material>${(asset.resolutions||[]).some(item=>item.kind==='folder')?'↗ OPEN DRIVE FOLDER':'↓ DOWNLOAD 1K ZIP'}</button></div>${asset.mapDownloads2k&&asset.mapDownloads2k.length?`<div class="mat-download-2k-label">2K TEXTURE MAPS · DOWNLOAD INDIVIDUALLY</div><div class="mat-download-2k-grid">${asset.mapDownloads2k.map(item=>`<a class="mat-open-download mat-download-map-link" href="${escapeHTML(safeDownloadURL(item.url))}" download="${escapeHTML(item.filename)}">${escapeHTML(item.label)}</a>`).join('')}</div>`:''}</div></section>
      <section class="mat-related-section"><div class="mat-related-heading"><div><span class="mat-section-label">KEEP EXPLORING</span><h3>More textures & materials</h3></div><span>RELATED MATERIALS</span></div><div class="mat-related-grid">${relatedMarkup}</div></section>
      <div class="mat-footer-line"><span>GENEART MATERIAL LAB</span><span>PBR MATERIAL INSPECTION · ORIGINAL TEXTURE MAPS</span></div>
    </div>`);
  const panel=$('.modal-panel');
  if(panel) panel.classList.add('material-viewer-panel');
  bindAssetOpeners($('#modalContent'));
  initMaterialViewer(asset);
}
function initMaterialViewer(asset) {
  const canvas=$('[data-material-canvas]');
  const stage=$('[data-material-stage]');
  const loading=$('[data-material-loading]');
  if(!canvas||!stage)return;
  let THREE=window.THREE||null;
  const descriptions={
    base:['Base Color','Surface color and visual finish'],
    normal:['Normal','Surface direction and fine detail'],
    roughness:['Roughness','Controls how soft or sharp reflections appear'],
    metallic:['Metallic','Metalness response across the surface'],
    ao:['Ambient Occlusion','Contact shadows and surface depth'],
    height:['Height','Raised and recessed surface detail']
  };
  let activeMap='base',shape='sphere',renderer,scene,camera,mesh,material,frame=0,dragging=false,lastX=0,lastY=0,rotX=-.2,rotY=.4,resizeObserver,hemisphere,keyLight,rimLight,cyanLight,fillLight,brightness=1,lightMode='studio',zoom=6.3;
  let textureLoader=null;
  const realMaps=asset&&asset.materialMaps?asset.materialMaps:null;
  const loadedMaps={};
  const loadRealMap=(kind)=>new Promise((resolve,reject)=>{
    const source=realMaps&&realMaps[kind];
    if(!source){reject(new Error('No uploaded file is assigned to the '+kind+' channel.'));return;}
    if(loadedMaps[kind]){resolve(loadedMaps[kind]);return;}
    let url;
    try{url=new URL(source,document.baseURI).href;}catch(_){reject(new Error('Invalid texture URL for '+kind+': '+source));return;}
    textureLoader.load(url,texture=>{
      texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
      texture.colorSpace=kind==='base'?THREE.SRGBColorSpace:THREE.NoColorSpace;
      loadedMaps[kind]=texture;resolve(texture);
    },undefined,error=>reject(new Error('Could not load '+kind+' texture at '+url)));
  });
  const paint=kind=>new THREE.CanvasTexture(materialMapCanvas(kind));
  const clearMaterialMaps=()=>{['map','normalMap','roughnessMap','metalnessMap','aoMap','bumpMap'].forEach(key=>{if(material[key]){if(!Object.values(loadedMaps).includes(material[key]))material[key].dispose();material[key]=null;}});};
  let mapRequestId=0;
  const applyMap=async kind=>{
    if(!material)return;
    const requestId=++mapRequestId;
    activeMap=kind;
    // Load the selected source before clearing the current material, so a slow
    // image request never leaves the sphere blank or stuck on an old channel.
    const baseTexture=realMaps?await loadRealMap('base'):paint('base');
    let selectedTexture=null;
    if(realMaps&&kind==='roughness')selectedTexture=await loadRealMap('roughness');
    else if(realMaps&&kind==='metallic')selectedTexture=await loadRealMap('metallic');
    else if(realMaps&&kind==='ao')selectedTexture=await loadRealMap('ao');
    else if(realMaps&&kind==='height')selectedTexture=await loadRealMap('height');
    else if(!realMaps&&kind==='normal')selectedTexture=paint('normal');
    else if(!realMaps&&kind==='roughness')selectedTexture=paint('roughness');
    else if(!realMaps&&kind==='metallic')selectedTexture=paint('metallic');
    if(requestId!==mapRequestId||!material)return;
    clearMaterialMaps();
    material.map=baseTexture;
    if(realMaps&&kind==='roughness'){material.roughnessMap=selectedTexture;material.roughness=.85;}
    else if(realMaps&&kind==='metallic'){material.metalnessMap=selectedTexture;material.metalness=.8;}
    else if(realMaps&&kind==='ao'){material.aoMap=selectedTexture;material.aoMapIntensity=1.15;}
    else if(realMaps&&kind==='height'){material.bumpMap=selectedTexture;material.bumpScale=.065;}
    else if(!realMaps&&kind==='normal')material.normalMap=selectedTexture;
    else if(!realMaps&&kind==='roughness')material.roughnessMap=selectedTexture;
    else if(!realMaps&&kind==='metallic')material.metalnessMap=selectedTexture;
    material.color.set('#ffffff');
    if(!realMaps){material.roughness=kind==='roughness'?.92:(kind==='metallic'?.22:.38);material.metalness=kind==='metallic'?.9:.28;}
    material.needsUpdate=true;
    const info=descriptions[kind],name=$('[data-material-channel-name]'),desc=$('[data-material-channel-description]');
    if(name)name.textContent=info[0];if(desc)desc.textContent=info[1];
    $$('[data-material-map]',stage.closest('.material-detail-page')).forEach(btn=>{
      const on=btn.dataset.materialMap===kind;btn.classList.toggle('is-active',on);btn.setAttribute('aria-pressed',String(on));
    });
  };
  const applyAllMaps=async()=>{
    if(realMaps){clearMaterialMaps();material.map=await loadRealMap('base');material.roughnessMap=realMaps.roughness?await loadRealMap('roughness'):null;material.metalnessMap=realMaps.metallic?await loadRealMap('metallic'):null;material.aoMap=realMaps.ao?await loadRealMap('ao'):null;material.bumpMap=realMaps.height?await loadRealMap('height'):null;material.bumpScale=.065;material.aoMapIntensity=1.15;material.roughness=.82;material.metalness=.35;}
    else{const base=paint('base'),normal=paint('normal'),rough=paint('roughness'),metal=paint('metallic'),height=paint('height');clearMaterialMaps();material.map=base;material.normalMap=normal;material.roughnessMap=rough;material.metalnessMap=metal;material.bumpMap=height;material.bumpScale=.075;material.roughness=.42;material.metalness=.45;}
    material.color.set('#ffffff');material.needsUpdate=true;activeMap='all';
    $$('[data-material-map]',stage.closest('.material-detail-page')).forEach(btn=>{btn.classList.remove('is-active');btn.setAttribute('aria-pressed','false');});
    const name=$('[data-material-channel-name]'),desc=$('[data-material-channel-description]');
    if(name)name.textContent='All texture maps';if(desc)desc.textContent='Base color, normal, roughness, metallic and height applied together';
    showToast('All available texture maps applied');
  };
  const setBrightness=value=>{
    brightness=Number(value)/100;
    const presets={
      dark:{factor:.52,key:'#d7dfff',rim:'#8d59ff',fill:'#35cfff'},
      bright:{factor:1.18,key:'#ffffff',rim:'#a978ff',fill:'#45dfff'},
      studio:{factor:1.35,key:'#fff4df',rim:'#9c7bff',fill:'#65dff5'},
      warm:{factor:1.2,key:'#ffd3a1',rim:'#ff9a62',fill:'#ffe2b7'},
      cool:{factor:1.28,key:'#d9eaff',rim:'#6f82ff',fill:'#39dfff'}
    };
    const preset=presets[lightMode]||presets.studio,level=brightness*preset.factor;
    if(hemisphere)hemisphere.intensity=1.65*level;
    if(keyLight){keyLight.intensity=3.2*level;keyLight.color.set(preset.key);}
    if(rimLight){rimLight.intensity=29*level;rimLight.color.set(preset.rim);}
    if(cyanLight){cyanLight.intensity=22*level;cyanLight.color.set(preset.fill);}
    if(fillLight)fillLight.intensity=13*level;
  };
  const setZoom=next=>{
    zoom=Math.max(3.25,Math.min(10.5,Number(next)||6.3));
    if(camera){camera.position.z=zoom;camera.updateProjectionMatrix();}
    const readout=$('[data-material-zoom-value]',root);
    if(readout)readout.textContent=Math.round((6.3/zoom)*100)+'%';
  };
  const setShape=next=>{
    shape=next;
    const geometry=next==='cube'?new THREE.BoxGeometry(2.15,2.15,2.15,5,5,5):new THREE.SphereGeometry(1.42,96,96);
    if(geometry.attributes.uv)geometry.setAttribute('uv2',geometry.attributes.uv.clone());
    if(mesh){mesh.geometry.dispose();scene.remove(mesh);}
    mesh=new THREE.Mesh(geometry,material);scene.add(mesh);
    const label=$('[data-material-shape-label]');if(label)label.textContent=next.toUpperCase()+' / PBR';
    $$('[data-material-shape]',stage.closest('.material-detail-page')).forEach(btn=>{
      const on=btn.dataset.materialShape===next;btn.classList.toggle('is-active',on);btn.setAttribute('aria-pressed',String(on));
    });
  };
  const boot=()=>{
    if(!THREE||!canvas.isConnected)return;
    try{
      scene=new THREE.Scene();
      camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(0,0,6.3);
      renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.outputColorSpace=THREE.SRGBColorSpace;
      hemisphere=new THREE.HemisphereLight(0xdceaff,0x34304f,1.65);scene.add(hemisphere);
      keyLight=new THREE.DirectionalLight(0xfff4df,3.2);keyLight.position.set(3,4,5);scene.add(keyLight);
      rimLight=new THREE.PointLight(0x9c7bff,29,12);rimLight.position.set(-3,1,2);scene.add(rimLight);
      cyanLight=new THREE.PointLight(0x65dff5,22,10);cyanLight.position.set(2,-2,2);scene.add(cyanLight);
      fillLight=new THREE.PointLight(0xffffff,13,14);fillLight.position.set(0,-3,4);scene.add(fillLight);
      material=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.38,metalness:.28});
      setShape('sphere');applyMap(activeMap).catch(err=>console.warn('Texture map could not be loaded:',err));setBrightness(100);
      const brightnessInput=$('[data-material-brightness]',root);if(brightnessInput)brightnessInput.addEventListener('input',e=>setBrightness(e.target.value));
      const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
      if('ResizeObserver'in window){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);}
      window.addEventListener('resize',resize,{passive:true});resize();
      if(loading)loading.remove();
      const animate=()=>{
        if(!canvas.isConnected||!$('#modalBackdrop')||$('#modalBackdrop').hidden){
          cancelAnimationFrame(frame);if(resizeObserver)resizeObserver.disconnect();renderer.dispose();return;
        }
        if(!dragging)rotY+=.008;
        if(mesh){mesh.rotation.x=rotX;mesh.rotation.y=rotY;}
        renderer.render(scene,camera);frame=requestAnimationFrame(animate);
      };
      animate();
    }catch(err){
      console.error('GeneArt Material Lab 3D preview failed:',err);
      if(loading){loading.textContent='3D preview could not start. Please refresh the page.';loading.classList.add('is-error');}
    }
  };
  const start=async()=>{
    try{
      if(!THREE){
        try{THREE=await import('https://cdn.jsdelivr.net/npm/three@0.183.0/build/three.module.js');}
        catch(firstError){THREE=await import('https://unpkg.com/three@0.183.0/build/three.module.js');}
      }
      if(!THREE||!THREE.WebGLRenderer||!THREE.TextureLoader)throw new Error('Three.js modules did not expose the required WebGL classes');
      textureLoader=new THREE.TextureLoader();
      boot();
    }catch(err){
      console.error('GeneArt could not load Three.js:',err);
      if(loading){loading.textContent='3D preview could not load. Please check your connection and refresh.';loading.classList.add('is-error');}
    }
  };
  stage.addEventListener('wheel',e=>{
    if(!camera)return;
    e.preventDefault();
    setZoom(zoom+(e.deltaY>0?.38:-.38));
  },{passive:false});
  stage.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;stage.setPointerCapture(e.pointerId);});
  stage.addEventListener('pointermove',e=>{if(!dragging)return;rotY+=(e.clientX-lastX)*.009;rotX+=(e.clientY-lastY)*.009;lastX=e.clientX;lastY=e.clientY;});
  const stop=()=>{dragging=false;};stage.addEventListener('pointerup',stop);stage.addEventListener('pointercancel',stop);stage.addEventListener('lostpointercapture',stop);
  const root=stage.closest('.material-detail-page');
  root.addEventListener('click',e=>{
    if(e.target.closest('[data-download-material]')){const select=$('[data-material-resolution]',root);const chosen=(asset.resolutions||[]).find(item=>item.label===(select&&select.value));if(!chosen||!chosen.url){showToast('Choose an available texture resolution first.');return;}const directUrl=safeDownloadURL(chosen.url);if(!directUrl){showToast('This download link is not valid.');return;}const link=document.createElement('a');link.href=directUrl;link.style.display='none';if(chosen.kind==='folder'){link.target='_blank';link.rel='noopener noreferrer';}else{link.download='';}document.body.appendChild(link);link.click();link.remove();showGeneArtDownloadAnimation(asset.name,chosen.label);return;}
    const map=e.target.closest('[data-material-map]');
    if(map){
      if(!material){showToast('3D preview is still starting. Try again in a moment.');return;}
      applyMap(map.dataset.materialMap).catch(err=>{
        console.error('Could not apply selected texture map:',err);
        showToast('Texture could not load. Check the uploaded image path.');
      });
      return;
    }
    const sh=e.target.closest('[data-material-shape]');if(sh&&material)setShape(sh.dataset.materialShape);
    if(e.target.closest('[data-material-apply-all]')&&material)applyAllMaps();
    const environment=e.target.closest('[data-material-environment-choice]');
    if(environment){
      const mode=environment.dataset.materialEnvironmentChoice;
      stage.dataset.materialEnvironment=mode;
      $$('[data-material-environment-choice]',root).forEach(btn=>{const on=btn===environment;btn.classList.toggle('is-active',on);btn.setAttribute('aria-pressed',String(on));});
      return;
    }
    const light=e.target.closest('[data-material-light]');
    if(light){lightMode=light.dataset.materialLight;$$('[data-material-light]',root).forEach(btn=>{const on=btn===light;btn.classList.toggle('is-active',on);btn.setAttribute('aria-pressed',String(on));});const slider=$('[data-material-brightness]',root);setBrightness(slider?slider.value:100);}
    if(e.target.closest('[data-material-zoom-in]'))setZoom(zoom-.55);
    if(e.target.closest('[data-material-zoom-out]'))setZoom(zoom+.55);
    if(e.target.closest('[data-material-reset]')){rotX=-.2;rotY=.4;setZoom(6.3);setShape('sphere');}
  });
  start();
}


function show3DModelAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const modes = [
    { id: 'original', label: 'Original', icon: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.6 8-4.6M12 12v9"/></svg>' },
    { id: 'clay', label: 'Clay', icon: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/></svg>' },
    { id: 'no-texture', label: 'No Texture', icon: '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A11 11 0 0 1 21 12s-3.5 6-9 6a10 10 0 0 1-4.1-.9"/></svg>' },
    { id: 'base-color', label: 'Base Color', icon: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.7 1.7 0 0 1 1.2-2.9H17a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z"/></svg>' }
  ];
  const supportedModes = Array.isArray(asset.modelModes) ? asset.modelModes : ['original'];
  const availableModes = modes.filter(mode => supportedModes.includes(mode.id));
  const modeMarkup = availableModes.map((m, i) =>
    '<button class="ga-model-mode ' + (i === 0 ? 'is-active' : '') + '" type="button" data-ga-model-mode="' + m.id + '" aria-pressed="' + (i === 0) + '">' + m.icon + '<span>' + m.label + '</span></button>'
  ).join('');
  const resolutions = Array.isArray(asset.modelResolutions) ? asset.modelResolutions : [];
  const optionsMarkup = resolutions.map(item =>
    '<option value="' + escapeHTML(item.label) + '"' + (item.default ? ' selected' : '') + '>' +
    escapeHTML(item.label) + (item.direct ? (item.downloadName && item.downloadName.endsWith('.zip') ? ' · ZIP · DIRECT DOWNLOAD' : ' · DIRECT DOWNLOAD') : ' · Google Drive folder') + '</option>'
  ).join('');
  openModal(
    '<div class="ga-model-detail-page">' +
      '<header class="ga-model-header">' +
        '<a class="ga-model-exit" href="./index.html#top" aria-label="Return to GeneArt home">× <span>BACK TO HOME</span></a>' +
        '<div class="ga-model-title-block"><span class="ga-model-kicker">GENEART / OBJECT CHAMBER</span><h2 id="modalTitle">' + escapeHTML(asset.name) + '</h2><p>Interactive live 3D model preview · rotate, zoom and inspect</p></div>' +
        '<div class="ga-model-header-badges"><span class="ga-model-badge">GLB / LIVE PREVIEW</span><span class="ga-model-badge">' + escapeHTML(asset.license || 'GLB · glTF 2.0') + '</span><button class="ga-model-save" type="button" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? '♥ SAVED' : '♡ SAVE') + '</button></div>' +
      '</header>' +
      '<div class="ga-model-workspace"><div class="ga-model-left-column">' +
      '<section class="ga-model-viewport-section"><div class="ga-model-viewport-label"><span><i></i> 01 / LIVE 3D MODEL</span><span data-ga-model-status>LOADING 3D MODEL</span></div>' +
        '<div class="ga-model-viewport-shell"><div class="ga-model-viewport" data-ga-model-stage data-background="dark"><canvas data-ga-model-canvas aria-label="Interactive 3D model preview"></canvas><div class="ga-model-grid-glass"></div><div class="ga-model-hud ga-model-hud-top"><span>OBJECT / GENEART-3D</span><span>XYZ · PERSPECTIVE</span></div><div class="ga-model-loading" data-ga-model-loading><span></span> LOADING HIGH-RESOLUTION MODEL…</div><div class="ga-model-hud ga-model-hud-bottom"><span>DRAG TO ROTATE · SCROLL TO ZOOM</span><span>GENEART VIEWPORT</span></div><div class="ga-model-viewport-corner ga-model-corner-tl"></div><div class="ga-model-viewport-corner ga-model-corner-tr"></div><div class="ga-model-viewport-corner ga-model-corner-bl"></div><div class="ga-model-viewport-corner ga-model-corner-br"></div></div></div>' +
        '<div class="ga-model-camera-tools"><button type="button" class="is-active" data-ga-model-action="rotate" aria-pressed="true"><b>↻</b> Auto Rotate</button><button type="button" data-ga-model-action="zoom-in"><b>＋</b> Zoom In</button><button type="button" data-ga-model-action="zoom-out"><b>−</b> Zoom Out</button><button type="button" data-ga-model-action="reset"><b>⌖</b> Reset View</button><button type="button" data-ga-model-action="fullscreen"><b>⛶</b> Fullscreen</button></div>' +
        '<div class="ga-model-animation-tools" role="group" aria-label="Character animation controls"><span class="ga-model-animation-heading"><i></i> ANIMATION</span><div class="ga-model-animation-switch"><button type="button" class="is-active" data-ga-model-animation="idle" aria-pressed="true" disabled><i></i><span>IDLE</span></button><button type="button" data-ga-model-animation="walk" aria-pressed="false" disabled><i></i><span>WALK</span></button></div><button type="button" class="ga-model-playback-button" data-ga-model-playback aria-pressed="false" disabled><span aria-hidden="true">Ⅱ</span> PAUSE</button><small data-ga-model-animation-status>LOADING ANIMATIONS…</small></div>' +
        '<div class="ga-model-background-tools"><span>VIEWPORT BACKGROUND</span><button type="button" class="is-active" data-ga-model-background="dark">Dark</button><button type="button" data-ga-model-background="light">Light</button><button type="button" data-ga-model-background="sky">Sky</button><button type="button" data-ga-model-background="space">Space</button></div></section>' +
      '</div><div class="ga-model-right-column">' +
      '<div class="ga-model-description-card"><span>MODEL OVERVIEW</span><p>' + escapeHTML(asset.description || 'Explore this 3D model in the interactive GeneArt viewer.') + '</p></div>' +
      '<section class="ga-model-inspection-section"><div class="ga-model-section-heading"><span>02 / SURFACE INSPECTION</span><small>SELECT A RENDER MODE</small></div><div class="ga-model-modes">' + modeMarkup + '</div><div class="ga-model-mode-readout"><span>ACTIVE DISPLAY</span><strong data-ga-model-mode-label>ORIGINAL MATERIAL</strong><small data-ga-model-mode-description>Original imported model materials and textures</small></div></section>' +
      '<section class="ga-model-spec-section"><div class="ga-model-section-heading"><span>03 / MODEL PROFILE</span><small>IMPORTED MODEL DATA</small></div><div class="ga-model-spec-grid"><div><small>SUBCATEGORY</small><strong>3D Asset</strong></div><div><small>GEOMETRY</small><strong data-ga-model-triangles>Reading model…</strong></div><div><small>MODEL FORMAT</small><strong>GLB · glTF 2.0</strong></div><div><small>ANIMATIONS</small><strong data-ga-model-animation-count>Checking…</strong></div><div><small>TEXTURES</small><strong data-ga-model-texture-count>Checking…</strong></div><div><small>COMPATIBILITY</small><strong>Blender · Unity · Unreal</strong></div></div><div class="ga-model-meta-line"><span>CREATION ORIGIN</span>' + creatorOriginBadgeMarkup(asset) + '<span>LICENCE</span><strong>' + escapeHTML(asset.license || 'Not supplied') + '</strong><button class="ga-license-copy" type="button" data-copy-license="' + escapeHTML(getAssetAttribution(asset)) + '" aria-label="Copy license" title="Copy license">COPY</button><span>CREATOR</span><strong>' + escapeHTML(asset.creatorName || 'Not supplied') + '</strong></div></section>' +
      '<section class="ga-model-download-section"><div class="ga-model-section-heading"><span>04 / DOWNLOAD CONSOLE</span><small>DIRECT FILE DOWNLOADS</small></div><div class="ga-model-download-row"><div class="ga-model-download-copy"><strong>Choose download format</strong><small>Direct GLB download · Review creator attribution and licence before reuse.'+ (asset.sourcePageUrl ? ' · <a href="' + escapeHTML(asset.sourcePageUrl) + '" target="_blank" rel="noopener noreferrer">SOURCE &amp; LICENCE ↗</a>' : '') + (asset.originalSourceUrl ? ' · <a href="' + escapeHTML(asset.originalSourceUrl) + '" target="_blank" rel="noopener noreferrer">ORIGINAL UPLOAD ↗</a>' : '') +'</small></div><div class="ga-model-download-controls"><select data-ga-model-format aria-label="Choose model resolution">' + optionsMarkup + '</select><button type="button" data-ga-model-download>↓ OPEN glTF FOLDER</button></div></div></section>' +
      '</div></div>' +
      relatedItemsMarkup(asset) +
      '<footer class="ga-model-footer"><span>GENEART / OBJECT CHAMBER</span><span>INSPECT · ROTATE · EXAMINE</span></footer>' +
    '</div>'
  );
  const panel = $('.modal-panel');
  if (panel) panel.classList.add('ga-model-modal-panel');
  bindAssetOpeners($('#modalContent'));
  bootGeneArtSketchfabPreviews($('#modalContent'));
  init3DModelViewer(asset);
}


function showVRMAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const profile = [
    ['VRM VERSION', asset.vrmVersion || 'Not supplied'],
    ['ASSET VERSION', asset.assetVersion || 'Not supplied'],
    ['FILE FORMAT', asset.format || 'VRM 0.0 (.vrm)'],
    ['MODEL TYPE', asset.modelType || 'Not supplied'],
    ['INTENDED USE', asset.modelUsage || 'Not supplied'],
    ['SOURCE TOOL', asset.sourceTool || 'Not supplied'],
    ['HUMANOID RIG', asset.rigType || 'Not supplied'],
    ['EXPRESSIONS', asset.expressions || 'Not supplied'],
    ['PHYSICS', asset.physics || 'Not supplied'],
    ['FILE SIZE', asset.fileSize || 'Not supplied'],
    ['COMPATIBILITY', asset.compatibility || 'Not supplied']
  ];
  const profileMarkup = profile.map(([label, value]) =>
    '<div class="ga-vrm-profile-card"><small>' + escapeHTML(label) + '</small><strong>' + escapeHTML(value) + '</strong></div>'
  ).join('');

  const conditionsOfUse = asset.conditionsOfUse || {};
  const conditionRows = [
    ['Commercial use', 'commercialUse'],
    ['Modification', 'modification'],
    ['Redistribution', 'redistribution'],
    ['Eye tracking', 'eyeTracking'],
    ['Lip sync', 'lipSync'],
    ['Spring bones / physics', 'springBones'],
    ['Avatar Use', 'avatarUse'],
    ['Violent acts', 'violentActs'],
    ['Sexual acts', 'sexualActs'],
    ['Corporate use', 'corporateUse'],
    ['Individual commercial use', 'individualCommercialUse'],
    ['Alterations', 'alterations'],
    ['Attribution', 'attribution']
  ];
  const conditionsMarkup = conditionRows.map(([label, key]) => {
    const value = String(conditionsOfUse[key] || 'Not specified');
    const normalized = value.toLowerCase();
    const stateClass = normalized === 'allow' || normalized === 'allowed' || normalized === 'not required'
      ? 'is-allowed'
      : normalized === 'disallow' || normalized === 'not allowed'
        ? 'is-disallowed'
        : 'is-unspecified';
    return '<div class="ga-vrm-condition-item"><span>' + escapeHTML(label) + '</span><strong class="ga-vrm-condition-value ' + stateClass + '">' + escapeHTML(value) + '</strong></div>';
  }).join('');

  const previewImages = (Array.isArray(asset.vrmPreviewImages) ? asset.vrmPreviewImages : []).filter(Boolean).slice(0, 5);
  const downloadUrl = String(asset.vrmDownloadUrl || '').trim();
  const firstImage = previewImages[0] || asset.image || '';
  const slideMarkup = previewImages.map((src, index) =>
    '<button class="ga-vrm-gallery-thumb' + (index === 0 ? ' is-active' : '') + '" type="button" data-vrm-thumb="' + index + '" aria-label="Show preview image ' + (index + 1) + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '">' +
      '<img src="' + escapeHTML(src) + '" alt="" loading="lazy" decoding="async">' +
      '<span>0' + (index + 1) + '</span>' +
    '</button>'
  ).join('');

  openModal(
    '<div class="ga-vrm-detail-page ga-vrm-image-detail-page">' +
      '<header class="ga-vrm-header">' +
        '<a class="ga-vrm-back" href="./index.html#top" aria-label="Return to GeneArt home">← <span>BACK TO LIBRARY</span></a>' +
        '<div class="ga-vrm-title"><span>GENEART / AVATAR COLLECTION</span><h2 id="modalTitle">' + escapeHTML(asset.name) + '</h2><p>VRoid / VRM character asset</p></div>' +
        '<div class="ga-vrm-header-actions"><span class="ga-vrm-version-chip">' + escapeHTML(asset.vrmVersion || 'VRM 0.0') + '</span><button class="ga-vrm-save" type="button" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? '♥ SAVED' : '♡ SAVE') + '</button></div>' +
      '</header>' +
      '<div class="ga-vrm-workspace">' +
        '<section class="ga-vrm-left-column">' +
          '<div class="ga-vrm-gallery-card">' +
            '<div class="ga-vrm-gallery-topline"><span><i></i> MODEL IMAGE GALLERY</span><span data-vrm-slide-count>01 / ' + String(previewImages.length).padStart(2, '0') + '</span></div>' +
            '<div class="ga-vrm-gallery-main">' +
              '<img data-vrm-slide-image src="' + escapeHTML(firstImage) + '" alt="' + escapeHTML(asset.name) + ' preview 1" decoding="async">' +
              '<div class="ga-vrm-gallery-shine" aria-hidden="true"></div>' +
              '<span class="ga-vrm-gallery-index">GENEART / VRM</span>' +
              '<button type="button" class="ga-vrm-gallery-arrow ga-vrm-gallery-prev" data-vrm-slide-step="-1" aria-label="Previous image">‹</button>' +
              '<button type="button" class="ga-vrm-gallery-arrow ga-vrm-gallery-next" data-vrm-slide-step="1" aria-label="Next image">›</button>' +
            '</div>' +
            '<div class="ga-vrm-gallery-bottom"><span>MODEL PREVIEW</span><span>IMAGE <b data-vrm-slide-current>01</b> / ' + String(previewImages.length).padStart(2, '0') + '</span></div>' +
            '<div class="ga-vrm-gallery-thumbs">' + slideMarkup + '</div>' +
          '</div>' +
        '</section>' +
        '<aside class="ga-vrm-right-column">' +
          '<section class="ga-vrm-panel ga-vrm-overview"><span class="ga-vrm-eyebrow">AVATAR OVERVIEW</span><h3>' + escapeHTML(asset.name) + '</h3><p>' + escapeHTML(asset.description || 'VRoid / VRM character listing.') + '</p></section>' +
          '<section class="ga-vrm-panel"><div class="ga-vrm-section-head"><span>01 / MODEL INFORMATION</span><small>TECHNICAL PROFILE</small></div><div class="ga-vrm-profile-grid">' + profileMarkup + '</div><div class="ga-vrm-attribution">' +
            (String(asset.creatorName || asset.creator || asset.author || '').trim() ? '<div><small>CREATOR</small><strong>' + escapeHTML(asset.creatorName || asset.creator || asset.author) + '</strong></div>' : '') +
            (String(asset.license || asset.licence || '').trim() ? '<div><small>LICENSE</small><strong>' + escapeHTML(asset.license || asset.licence) + '</strong></div>' : '') +
            (creatorOriginBadgeMarkup(asset) ? '<div><small>CREATION ORIGIN</small>' + creatorOriginBadgeMarkup(asset) + '</div>' : '') +
            (getAssetAttribution(asset) ? '<button type="button" class="ga-vrm-copy" data-copy-license="' + escapeHTML(getAssetAttribution(asset)) + '">COPY ATTRIBUTION</button>' : '') +
          '</div></section>' +
          '<section class="ga-vrm-panel"><div class="ga-vrm-section-head"><span>02 / CONDITIONS OF USE</span><small>THIS MODEL ONLY</small></div><div class="ga-vrm-conditions-grid">' + conditionsMarkup + '</div><p class="ga-vrm-conditions-note">These values are shown as provided for this model.</p></section>' +
          '<section class="ga-vrm-panel ga-vrm-download-panel"><div class="ga-vrm-section-head"><span>03 / GET THIS AVATAR</span><small>VRM FILE</small></div><p>Download the original ' + escapeHTML(asset.vrmVersion || 'VRM') + ' avatar file.</p><button class="ga-vrm-download" type="button" data-vrm-download ' + (downloadUrl ? '' : 'disabled') + ' >↓ DOWNLOAD VRM</button><small class="ga-vrm-download-note">' + (downloadUrl ? 'Direct VRM file download' : 'Download file not supplied.') + '</small></section>' +
        '</aside>' +
      '</div>' +
      relatedItemsMarkup(asset) +
      '<footer class="ga-vrm-footer"><span>GENEART / VRM LIBRARY</span><span>PREVIEW · CONDITIONS · DOWNLOAD</span></footer>' +
    '</div>'
  );

  const panel = $('.modal-panel');
  if (panel) panel.classList.add('ga-vrm-modal-panel','ga-app-store-modal-panel');
  bindAssetOpeners($('#modalContent'));

  const page = $('.ga-vrm-detail-page');
  if (!page) return;

  let currentSlide = 0;
  const image = page.querySelector('[data-vrm-slide-image]');
  const count = page.querySelector('[data-vrm-slide-count]');
  const currentLabel = page.querySelector('[data-vrm-slide-current]');
  const thumbs = Array.from(page.querySelectorAll('[data-vrm-thumb]'));

  function showSlide(index) {
    if (!previewImages.length || !image) return;
    currentSlide = (index + previewImages.length) % previewImages.length;
    image.src = previewImages[currentSlide];
    image.alt = asset.name + ' preview ' + (currentSlide + 1);
    if (count) count.textContent = String(currentSlide + 1).padStart(2, '0') + ' / ' + String(previewImages.length).padStart(2, '0');
    if (currentLabel) currentLabel.textContent = String(currentSlide + 1).padStart(2, '0');
    thumbs.forEach((thumb, thumbIndex) => {
      const active = thumbIndex === currentSlide;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-pressed', String(active));
    });
  }

  page.addEventListener('click', event => {
    const thumb = event.target.closest('[data-vrm-thumb]');
    if (thumb) {
      showSlide(Number(thumb.dataset.vrmThumb) || 0);
      return;
    }
    const step = event.target.closest('[data-vrm-slide-step]');
    if (step) {
      showSlide(currentSlide + Number(step.dataset.vrmSlideStep || 0));
      return;
    }
    const downloadButton = event.target.closest('[data-vrm-download]');
    if (downloadButton) {
      const url = safeDownloadURL(downloadUrl);
      if (!url) return;
      // Use the Drive direct-download endpoint; the server's attachment response handles the file save.
      const link = document.createElement('a');
      link.href = url;
      link.rel = 'noopener noreferrer';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      showGeneArtDownloadAnimation(asset.name, 'VRM ZIP');
    }
  });

  if (previewImages.length > 1) {
    const slideshowTimer = window.setInterval(() => {
      if (!page.isConnected) {
        window.clearInterval(slideshowTimer);
        return;
      }
      if (!page.matches(':hover') && !page.contains(document.activeElement)) showSlide(currentSlide + 1);
    }, 4800);
  }
}

async function initVRMPreview(asset) {
  const page = $('.ga-vrm-detail-page');
  const stage = page && page.querySelector('[data-ga-vrm-stage]');
  const canvas = page && page.querySelector('[data-ga-vrm-canvas]');
  const status = page && page.querySelector('[data-ga-vrm-status]');
  const placeholder = page && page.querySelector('[data-ga-vrm-placeholder]');
  const progress = page && page.querySelector('[data-ga-vrm-progress]');
  if (!page || !stage || !canvas) return;

  let renderer;
  let controls;
  let pmrem;
  let vrm;
  let mixer;
  let frameId = 0;
  let resizeObserver;

  try {
    if (status) status.textContent = 'STARTING VRM VIEWER';
    if (progress) progress.hidden = false;
    const [THREE, loaderModule, controlsModule, environmentModule, vrmModule] = await Promise.all([
      import('three'),
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/controls/OrbitControls.js'),
      import('three/addons/environments/RoomEnvironment.js'),
      import('@pixiv/three-vrm')
    ]);
    if (!page.isConnected) return;

    const { GLTFLoader } = loaderModule;
    const { OrbitControls } = controlsModule;
    const { RoomEnvironment } = environmentModule;
    const { VRMLoaderPlugin, VRMUtils } = vrmModule;

    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeaf6ff);

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 1.15, 3.6);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0xeaf6ff, 1);

    pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    scene.environment = pmrem.fromScene(room, 0.04).texture;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xc8e4fa, 2.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(3.5, 5, 4);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x75bdff, 2.2);
    fillLight.position.set(-4, 2.7, 2);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xd8f1ff, 2.4);
    rimLight.position.set(0.5, 3.5, -4);
    scene.add(rimLight);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(1.45, 80),
      new THREE.MeshStandardMaterial({ color: 0xf8fcff, metalness: 0.22, roughness: 0.24, envMapIntensity: 1.35 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.012;
    scene.add(floor);
    const grid = new THREE.GridHelper(8, 28, 0x94c9ef, 0xc6e5fa);
    grid.position.y = 0.002;
    grid.material.transparent = true;
    grid.material.opacity = 0.25;
    scene.add(grid);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.15;
    controls.enablePan = false;
    controls.minDistance = 0.7;
    controls.maxDistance = 8;
    controls.target.set(0, 1, 0);

    const loader = new GLTFLoader();
    loader.register(parser => new VRMLoaderPlugin(parser));
    const absoluteUrl = new URL(asset.vrmPreviewUrl, document.baseURI).href;
    const gltf = await loader.loadAsync(absoluteUrl, event => {
      if (status && page.isConnected && event.total) {
        const percent = Math.round((event.loaded / event.total) * 100);
        status.textContent = 'LOADING VRM · ' + percent + '%';
      }
    });
    vrm = gltf.userData && gltf.userData.vrm;
    if (!vrm) throw new Error('This file does not contain a supported VRM avatar.');
    if (!page.isConnected) {
      VRMUtils.deepDispose(vrm.scene);
      renderer.dispose();
      controls.dispose();
      pmrem.dispose();
      return;
    }

    VRMUtils.rotateVRM0(vrm);
    vrm.scene.traverse(object => {
      object.frustumCulled = false;
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    scene.add(vrm.scene);

    const bounds = new THREE.Box3().setFromObject(vrm.scene);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    vrm.scene.position.x -= center.x;
    vrm.scene.position.z -= center.z;
    vrm.scene.position.y -= bounds.min.y;
    const modelHeight = Math.max(1, size.y);
    const homeTarget = new THREE.Vector3(0, modelHeight * 0.52, 0);
    const homePosition = new THREE.Vector3(0, modelHeight * 0.66, modelHeight * 2.8);
    camera.position.copy(homePosition);
    camera.near = Math.max(0.01, modelHeight / 150);
    camera.far = modelHeight * 80;
    camera.updateProjectionMatrix();
    controls.target.copy(homeTarget);
    controls.update();

    if (Array.isArray(gltf.animations) && gltf.animations.length) {
      mixer = new THREE.AnimationMixer(vrm.scene);
      mixer.clipAction(gltf.animations[0]).play();
      const playback = page.querySelector('[data-ga-vrm-playback]');
      if (playback) {
        playback.disabled = false;
        playback.textContent = 'Ⅱ PAUSE ANIMATION';
      }
      const animationNote = page.querySelector('[data-ga-vrm-animation-note]');
      if (animationNote) animationNote.textContent = gltf.animations.length + ' animation clip(s) detected';
    } else {
      const animationNote = page.querySelector('[data-ga-vrm-animation-note]');
      if (animationNote) animationNote.textContent = 'No embedded animation clips';
    }

    if (placeholder) placeholder.classList.remove('is-visible');
    if (progress) progress.hidden = true;
    if (status) status.textContent = 'VRM ' + ((vrm.meta && vrm.meta.metaVersion) === '0' ? '0.0' : '1.0') + ' · CHARACTER READY';

    page.__geneArtVRMViewer = {
      THREE, scene, camera, renderer, controls, mixer, pmrem,
      homePosition: homePosition.clone(),
      homeTarget: homeTarget.clone(),
      playing: true
    };

    const clock = new THREE.Clock();
    const render = () => {
      if (!page.isConnected) {
        cancelAnimationFrame(frameId);
        controls.dispose();
        VRMUtils.deepDispose(vrm.scene);
        renderer.dispose();
        pmrem.dispose();
        resizeObserver?.disconnect();
        return;
      }
      const delta = Math.min(clock.getDelta(), 0.05);
      mixer?.update(delta);
      vrm.update(delta);
      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(render);
    };
    render();

    const resize = () => {
      if (!page.isConnected) return;
      const w = Math.max(1, stage.clientWidth);
      const h = Math.max(1, stage.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(stage);
    } else {
      window.addEventListener('resize', resize);
    }
  } catch (error) {
    console.error('GeneArt VRM preview failed:', error);
    if (progress) progress.hidden = true;
    if (status) status.textContent = 'VRM PREVIEW COULD NOT LOAD';
    if (placeholder) {
      placeholder.classList.add('is-visible');
      const note = placeholder.querySelector('span');
      if (note) note.textContent = String(error && error.message || 'Check the .vrm file path and format.');
      const title = placeholder.querySelector('strong');
      if (title) title.textContent = 'VRM FILE COULD NOT BE OPENED';
    }
    if (renderer) renderer.dispose();
    controls?.dispose();
    pmrem?.dispose();
  }
}

function init3DModelViewer(asset) {
  const stage = $('[data-ga-model-stage]');
  const canvas = $('[data-ga-model-canvas]');
  const loading = $('[data-ga-model-loading]');
  const status = $('[data-ga-model-status]');
  const page = $('.ga-model-detail-page');
  const sketchfabId = getSketchfabModelId(asset);
  if (sketchfabId && stage && canvas && page) {
    const embed = document.createElement('iframe');
    embed.className = 'ga-model-sketchfab-viewport';
    embed.title = (asset.name || 'GeneArt') + ' interactive 3D model';
    embed.loading = 'eager';
    embed.referrerPolicy = 'strict-origin-when-cross-origin';
    embed.allow = 'autoplay; fullscreen; xr-spatial-tracking';
    embed.allowFullscreen = true;
    embed.setAttribute('frameborder', '0');
    embed.addEventListener('load', () => {
      if (status) status.textContent = 'LIVE 3D MODEL';
      if (loading) loading.classList.add('is-hidden');
    }, { once: true });
    canvas.replaceWith(embed);
    page.classList.add('ga-model-sketchfab-mode');
    if (loading) loading.classList.add('is-hidden');
    if (status) status.textContent = 'CONNECTING TO 3D MODEL';
    embed.src = getSketchfabEmbedUrl(asset, false);
    return;
  }
  if (!stage || !canvas || !page) return;

  // Keep the allowed inspection modes in the same scope as setMode().
  const supportedModes = Array.isArray(asset.modelModes) ? asset.modelModes : ['original'];

  let viewer = null;
  let autoRotate = true;
  let materialSnapshots = [];
  let currentMode = 'original';
  let isLoaded = false;
  let currentAnimation = '';
  let animationPaused = false;

  const setAnimation = (kind, silent = false) => {
    if (!viewer || !viewer.loaded) return false;
    const animations = Array.isArray(viewer.availableAnimations) ? viewer.availableAnimations : [];
    const pattern = kind === 'walk' ? /walk/i : /idle/i;
    const animationName = animations.find(name => pattern.test(name));
    if (!animationName) {
      if (!silent) showToast((kind === 'walk' ? 'Walk' : 'Idle') + ' animation is not available in this model.');
      return false;
    }

    viewer.animationName = animationName;
    viewer.setAttribute('autoplay', '');
    if (typeof viewer.play === 'function') viewer.play();
    currentAnimation = kind;
    animationPaused = false;

    page.querySelectorAll('[data-ga-model-animation]').forEach(button => {
      const active = button.dataset.gaModelAnimation === kind;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      button.disabled = !animations.some(name => (button.dataset.gaModelAnimation === 'walk' ? /walk/i : /idle/i).test(name));
    });
    const playbackButton = page.querySelector('[data-ga-model-playback]');
    if (playbackButton) {
      playbackButton.disabled = false;
      playbackButton.innerHTML = '<span aria-hidden="true">Ⅱ</span> PAUSE';
      playbackButton.setAttribute('aria-pressed', 'false');
    }
    const animationStatus = page.querySelector('[data-ga-model-animation-status]');
    if (animationStatus) animationStatus.textContent = 'PLAYING · ' + (kind === 'walk' ? 'WALK' : 'IDLE');
    return true;
  };

  const modeInfo = {
    original: ['ORIGINAL MATERIAL', 'Original imported model materials and textures'],
    clay: ['CLAY / NEUTRAL', 'Neutral matte surface for checking the model silhouette'],
    'no-texture': ['NO TEXTURE', 'Texture maps removed for a clean geometry inspection'],
    'base-color': ['BASE COLOR', 'Original model base-colour texture maps']
  };

  const setMode = mode => {
    if (!viewer || !isLoaded || !modeInfo[mode] || !supportedModes.includes(mode)) return;

    materialSnapshots.forEach(snapshot => {
      const pbr = snapshot.material.pbrMetallicRoughness;
      if (!pbr) return;
      if (mode === 'original' || mode === 'base-color') {
        if (snapshot.baseColorTextureInfo && snapshot.baseColorTexture) snapshot.baseColorTextureInfo.setTexture(snapshot.baseColorTexture);
        if (snapshot.metallicRoughnessTextureInfo && snapshot.metallicRoughnessTexture) snapshot.metallicRoughnessTextureInfo.setTexture(snapshot.metallicRoughnessTexture);
        pbr.setBaseColorFactor(snapshot.baseColorFactor);
        pbr.setMetallicFactor(snapshot.metallicFactor);
        pbr.setRoughnessFactor(snapshot.roughnessFactor);
      } else {
        if (snapshot.baseColorTextureInfo) snapshot.baseColorTextureInfo.setTexture(null);
        if (snapshot.metallicRoughnessTextureInfo) snapshot.metallicRoughnessTextureInfo.setTexture(null);
        pbr.setBaseColorFactor(mode === 'clay' ? [0.58, 0.64, 0.70, 1] : [0.68, 0.73, 0.78, 1]);
        pbr.setMetallicFactor(0);
        pbr.setRoughnessFactor(0.92);
      }
    });

    currentMode = mode;
    page.querySelectorAll('[data-ga-model-mode]').forEach(button => {
      const active = button.dataset.gaModelMode === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const info = modeInfo[mode] || modeInfo.original;
    const label = page.querySelector('[data-ga-model-mode-label]');
    const description = page.querySelector('[data-ga-model-mode-description]');
    if (label) label.textContent = info[0];
    if (description) description.textContent = info[1];
  };

  const setBackground = mode => {
    if (!['dark', 'light', 'sky', 'space'].includes(mode)) return;
    stage.dataset.background = mode;
    page.querySelectorAll('[data-ga-model-background]').forEach(button => {
      const active = button.dataset.gaModelBackground === mode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  const zoomBy = factor => {
    if (!viewer || !viewer.loaded || typeof viewer.getCameraOrbit !== 'function') return;
    const orbit = viewer.getCameraOrbit();
    const radius = Math.max(0.35, Math.min(80, orbit.radius * factor));
    viewer.cameraOrbit = orbit.theta + 'rad ' + orbit.phi + 'rad ' + radius + 'm';
  };

  const setModelStats = () => {
    if (!viewer || !viewer.model) return;
    const animations = Array.isArray(viewer.availableAnimations) ? viewer.availableAnimations : [];
    const idle = animations.find(name => /idle/i.test(name));
    if (idle) setAnimation('idle', true);
    else if (animations.length) {
      viewer.animationName = animations[0];
      viewer.setAttribute('autoplay', '');
      if (typeof viewer.play === 'function') viewer.play();
      currentAnimation = 'idle';
    }

    const idleButton = page.querySelector('[data-ga-model-animation="idle"]');
    const walkButton = page.querySelector('[data-ga-model-animation="walk"]');
    const playbackButton = page.querySelector('[data-ga-model-playback]');
    if (idleButton) idleButton.disabled = !animations.some(name => /idle/i.test(name));
    if (walkButton) walkButton.disabled = !animations.some(name => /walk/i.test(name));
    if (playbackButton) playbackButton.disabled = animations.length === 0;
    const animationStatus = page.querySelector('[data-ga-model-animation-status]');
    if (animationStatus) animationStatus.textContent = animations.length
      ? 'READY · ' + animations.length + ' CLIPS'
      : 'NO ANIMATIONS FOUND';

    const materials = viewer.model.materials || [];
    materialSnapshots = materials.map(material => {
      const pbr = material.pbrMetallicRoughness;
      if (!pbr) return null;
      return {
        material,
        baseColorFactor: Array.from(pbr.baseColorFactor || [1, 1, 1, 1]),
        metallicFactor: Number(pbr.metallicFactor || 0),
        roughnessFactor: Number(pbr.roughnessFactor ?? 1),
        baseColorTextureInfo: pbr.baseColorTexture,
        baseColorTexture: pbr.baseColorTexture ? pbr.baseColorTexture.texture : null,
        metallicRoughnessTextureInfo: pbr.metallicRoughnessTexture,
        metallicRoughnessTexture: pbr.metallicRoughnessTexture ? pbr.metallicRoughnessTexture.texture : null
      };
    }).filter(Boolean);
    const triangleLabel = page.querySelector('[data-ga-model-triangles]');
    if (triangleLabel) triangleLabel.textContent = asset.triangleCount ? Number(asset.triangleCount).toLocaleString('en-US') + ' triangles' + (asset.vertexCount ? ' · ' + Number(asset.vertexCount).toLocaleString('en-US') + ' vertices' : '') : 'glTF mesh loaded';
    const animationLabel = page.querySelector('[data-ga-model-animation-count]');
    if (animationLabel) animationLabel.textContent = animations.length
      ? animations.length + ' clips · Idle / Walk controls'
      : 'No clips';
    const textureLabel = page.querySelector('[data-ga-model-texture-count]');
    if (textureLabel) textureLabel.textContent = materials.length + ' materials loaded';
  };

  const markLoaded = () => {
    if (isLoaded) return;
    isLoaded = true;
    setModelStats();
    if (loading) loading.classList.add('is-hidden');
    if (status) status.textContent = '3D MODEL READY';
    // Frame the actual loaded bounds after the viewport has completed its layout.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!page.isConnected || !viewer || !viewer.isConnected || !viewer.loaded) return;
      try {
        if (typeof viewer.updateFraming === 'function') viewer.updateFraming();
        viewer.cameraTarget = 'auto';
        viewer.cameraOrbit = '0deg 75deg auto';
      } catch (error) {
        console.warn('GeneArt could not auto-frame the loaded model:', error);
      }
    }));
  };

  const modelViewer = document.createElement('model-viewer');
  modelViewer.className = 'ga-model-live-viewer';
  modelViewer.setAttribute('alt', asset.name || 'GeneArt 3D character');
  modelViewer.setAttribute('camera-controls', '');
  modelViewer.setAttribute('auto-rotate', '');
  modelViewer.setAttribute('rotation-per-second', '18deg');
  modelViewer.setAttribute('autoplay', '');
  modelViewer.setAttribute('shadow-intensity', '1.15');
  modelViewer.setAttribute('shadow-softness', '0.85');
  modelViewer.setAttribute('exposure', '1.12');
  modelViewer.setAttribute('environment-image', 'neutral');
  modelViewer.setAttribute('interaction-prompt', 'none');
  modelViewer.setAttribute('loading', 'eager');
  modelViewer.setAttribute('reveal', 'auto');
  modelViewer.setAttribute('camera-orbit', '0deg 75deg auto');
  modelViewer.setAttribute('camera-target', 'auto');
  modelViewer.setAttribute('field-of-view', '30deg');
  modelViewer.style.cssText = 'position:absolute;inset:0;z-index:2;width:100%;height:100%;background:transparent;--poster-color:transparent;';
  modelViewer.addEventListener('load', markLoaded);
  modelViewer.addEventListener('progress', event => {
    if (!loading || isLoaded) return;
    const progress = Math.round(((event.detail && event.detail.totalProgress) || 0) * 100);
    loading.textContent = 'LOADING 3D MODEL… ' + progress + '%';
  });
  modelViewer.addEventListener('error', event => {
    const sourceError = event && event.detail && event.detail.sourceError;
    const reason = sourceError && sourceError.message ? sourceError.message : 'Check the model files and network access.';
    console.error('GeneArt model-viewer failed to load glTF:', event);
    if (loading) {
      loading.textContent = 'MODEL LOAD FAILED · ' + String(reason).slice(0, 105);
      loading.classList.add('is-error');
    }
    if (status) status.textContent = 'MODEL FILE ERROR';
  });
  canvas.replaceWith(modelViewer);
  viewer = modelViewer;

  const updateFormatButton = () => {
    const select = page.querySelector('[data-ga-model-format]');
    const button = page.querySelector('[data-ga-model-download]');
    const selected = (asset.modelResolutions || []).find(item => item.label === (select && select.value));
    if (button) button.textContent = selected && selected.direct ? '↓ DOWNLOAD ' + (selected.downloadLabel || selected.label) : '↗ OPEN ' + ((selected && selected.label) || 'MODEL') + ' FOLDER';
  };
  const formatSelect = page.querySelector('[data-ga-model-format]');
  if (formatSelect) formatSelect.addEventListener('change', updateFormatButton);
  updateFormatButton();

  page.addEventListener('click', event => {
    const downloadButton = event.target.closest('[data-ga-model-download]');
    if (downloadButton) {
      const select = page.querySelector('[data-ga-model-format]');
      const selected = (asset.modelResolutions || []).find(item => item.label === (select && select.value));
      if (!selected || !selected.url) {
        showToast('That model format is not available yet.');
        return;
      }
      const link = document.createElement('a');
      link.href = selected.url;
      if (selected.direct) {
        link.download = selected.downloadName || 'LowPoly_Anime_Character_CyberStyle_' + selected.label + '.zip';
      } else {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (selected.direct) showGeneArtDownloadAnimation(asset.name, selected.label);
      return;
    }
    const animationButton = event.target.closest('[data-ga-model-animation]');
    if (animationButton) {
      setAnimation(animationButton.dataset.gaModelAnimation);
      return;
    }
    const playbackButton = event.target.closest('[data-ga-model-playback]');
    if (playbackButton) {
      if (!viewer || !viewer.loaded) {
        showToast('The 3D model is still loading.');
        return;
      }
      if (animationPaused) {
        if (typeof viewer.play === 'function') viewer.play();
        animationPaused = false;
        playbackButton.textContent = 'Ⅱ Pause';
        playbackButton.setAttribute('aria-pressed', 'false');
        const animationStatus = page.querySelector('[data-ga-model-animation-status]');
        if (animationStatus) animationStatus.textContent = 'PLAYING · ' + (currentAnimation === 'walk' ? 'WALK' : 'IDLE');
      } else {
        if (typeof viewer.pause === 'function') viewer.pause();
        animationPaused = true;
        playbackButton.innerHTML = '<span aria-hidden="true">▶</span> PLAY';
        playbackButton.setAttribute('aria-pressed', 'true');
        const animationStatus = page.querySelector('[data-ga-model-animation-status]');
        if (animationStatus) animationStatus.textContent = 'PAUSED · ' + (currentAnimation === 'walk' ? 'WALK' : 'IDLE');
      }
      return;
    }
    const backgroundButton = event.target.closest('[data-ga-model-background]');
    if (backgroundButton) {
      setBackground(backgroundButton.dataset.gaModelBackground);
      return;
    }
    const modeButton = event.target.closest('[data-ga-model-mode]');
    if (modeButton) {
      setMode(modeButton.dataset.gaModelMode);
      return;
    }
    const control = event.target.closest('[data-ga-model-action]');
    if (control) {
      const action = control.dataset.gaModelAction;
      if (action === 'rotate') {
        autoRotate = !autoRotate;
        control.classList.toggle('is-active', autoRotate);
        control.setAttribute('aria-pressed', String(autoRotate));
        if (autoRotate) viewer.setAttribute('auto-rotate', '');
        else viewer.removeAttribute('auto-rotate');
      } else if (action === 'zoom-in') {
        zoomBy(0.82);
      } else if (action === 'zoom-out') {
        zoomBy(1.22);
      } else if (action === 'reset') {
        viewer.cameraOrbit = '0deg 75deg auto';
        viewer.cameraTarget = 'auto';
        viewer.fieldOfView = '30deg';
        if (typeof viewer.updateFraming === 'function') viewer.updateFraming();
      } else if (action === 'fullscreen') {
        if (document.fullscreenElement) document.exitFullscreen?.();
        else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => showToast('Fullscreen is not available in this browser.'));
      }
    }
  });

  ensureGeneArtModelViewer().then(() => {
    if (!page.isConnected || !viewer.isConnected) return;
    viewer.setAttribute('src', new URL(asset.modelViewerUrl, document.baseURI).href);
    if (status) status.textContent = 'LOADING glTF CHARACTER';
  }).catch(error => {
    console.error('GeneArt could not start the 3D viewer:', error);
    if (loading) {
      loading.textContent = '3D VIEWER COULD NOT START · ' + String(error.message || error).slice(0, 120);
      loading.classList.add('is-error');
    }
    if (status) status.textContent = '3D VIEWER UNAVAILABLE';
  });
}

function showAudioAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const subcategory = Array.isArray(asset.subcategories) && asset.subcategories.length
    ? asset.subcategories[0]
    : 'Audio';
  const formats = Array.isArray(asset.downloadFormats) && asset.downloadFormats.length
    ? asset.downloadFormats
    : ['WAV', 'MP3'];
  const audioSourceUrl = asset.audioFile ? new URL(asset.audioFile, window.location.href).href : '';
  const audioArtwork = audioArtworkMarkup(asset);
  const formatOptions = formats.map((format, index) =>
    '<option value="' + escapeHTML(format) + '"' + (index === 0 ? ' selected' : '') + '>' + escapeHTML(format) + '</option>'
  ).join('');
  const waveBars = Array.from({ length: 46 }, (_, index) => {
    const height = 18 + Math.round((Math.abs(Math.sin(index * 1.71) * Math.cos(index * 0.39)) * 68));
    return '<i style="--audio-bar-height:' + height + '%"></i>';
  }).join('');
  const tags = (asset.tags || []).map(tag => '<span>#' + escapeHTML(tag) + '</span>').join('');
  const vinylPalette = [42, 188, 265, 156, 210, 330, 18];
  const vinylSeed = String(asset.id || asset.name || 'audio').split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const vinylHue = vinylPalette[vinylSeed % vinylPalette.length];
  const vinylParticles = Array.from({ length: 22 }, (_, index) =>
    '<i class="audio-vinyl-particle" style="--particle-index:' + index + ';--particle-delay:' + ((index % 7) * -0.43) + 's"></i>'
  ).join('');

  openModal(
    '<div class="audio-detail-page">' +
      '<header class="audio-detail-header">' +
        '<a class="audio-back-link" href="./index.html#top" aria-label="Back to GeneArt home">× <span>BACK TO LIBRARY</span></a>' +
        '<div class="audio-header-title"><span>GENEART / AUDIO LIBRARY</span><strong>' + escapeHTML(subcategory.toUpperCase()) + ' COLLECTION</strong></div>' +
        '<span class="audio-demo-badge">CC0 · OGG AUDIO</span>' +
      '</header>' +
      '<div class="audio-detail-layout">' +
        '<section class="audio-player-panel" aria-label="Audio player preview">' +
          '<div class="audio-player-topline"><span><i></i> GENEART PLAYER / 001</span><span>' + escapeHTML(asset.duration || '00:00') + '</span></div>' +
          '<div class="audio-vinyl-scene" style="--vinyl-hue:' + vinylHue + '" aria-label="Animated vinyl record player">' +
            '<div class="audio-cover-backdrop audio-cover-backdrop-generated" aria-label="' + escapeHTML(asset.name) + ' individual artwork">' + audioArtwork + '</div>' +
            '<div class="audio-cover-shade" aria-hidden="true"></div>' +
            '<div class="audio-vinyl-halo"></div>' + vinylParticles +
            '<div class="audio-vinyl-record">' +
              '<div class="audio-vinyl-grooves"></div>' +
              '<div class="audio-vinyl-label"><span>GENEART</span><small>' + escapeHTML(subcategory.toUpperCase()) + '</small><i></i></div>' +
              '<div class="audio-vinyl-spindle"></div>' +
            '</div>' +
            '<div class="audio-vinyl-caption"><span>GENEART PRESSING</span><span>33⅓ RPM</span></div>' +
          '</div>' +
          '<div class="audio-player-track-line"><div><span>NOW SELECTED</span><strong>' + escapeHTML(asset.name) + '</strong></div><span class="audio-player-duration">' + escapeHTML(asset.duration || '—') + '</span></div>' +
          '<div class="audio-waveform" aria-hidden="true">' + waveBars + '</div>' +
          '<audio class="ga-audio-detail-player" data-audio-detail-player controls preload="auto" playsinline aria-label="Listen to ' + escapeHTML(asset.name) + '">' +
            '<source src="' + escapeHTML(audioSourceUrl) + '" type="audio/ogg; codecs=vorbis">' +
            'Your browser does not support OGG audio playback.</audio>' +
          '<div class="ga-audio-playback-actions">' +
            '<button class="audio-play-button" type="button" data-audio-play-action><span class="audio-play-icon" aria-hidden="true">▶</span> PLAY THIS SOUND</button>' +
            '<a class="ga-audio-open-file" href="' + escapeHTML(audioSourceUrl) + '" target="_blank" rel="noopener noreferrer">OPEN AUDIO FILE ↗</a>' +
          '</div>' +
          '<p class="audio-player-note" data-audio-player-status>LOADING AUDIO FILE…</p>' +
        '</section>' +
        '<section class="audio-information-panel">' +
          '<div class="audio-info-kicker"><span>' + escapeHTML(subcategory.toUpperCase()) + '</span><i></i><span>' + escapeHTML(asset.audioType || 'Audio Asset') + '</span></div>' +
          '<h2 id="modalTitle">' + escapeHTML(asset.name) + '</h2>' +
          '<p class="audio-description">' + escapeHTML(asset.description || 'Audio asset preview.') + '</p>' +
          '<div class="audio-info-tags">' + tags + '</div>' +
          '<div class="audio-metadata-grid">' +
            '<div><small>SUBCATEGORY</small><strong>' + escapeHTML(subcategory) + '</strong></div>' +
            '<div><small>TYPE</small><strong>' + escapeHTML(asset.audioType || 'Not specified') + '</strong></div>' +
            '<div><small>DURATION</small><strong data-audio-duration>Loading audio metadata…</strong></div>' +
            '<div><small>QUALITY</small><strong>' + escapeHTML(asset.sampleRate || 'Not supplied') + '</strong></div>' +
            '<div><small>FILE FORMATS</small><strong>' + escapeHTML(asset.format || formats.join(' · ')) + '</strong></div>' +
            '<div><small>CREATION ORIGIN</small>' + creatorOriginBadgeMarkup(asset) + '</div>' +
          '</div>' +
          '<div class="audio-attribution-panel">' +
            '<div class="audio-attribution-row"><div><small>CREATOR</small><strong>' + escapeHTML(asset.creatorName || 'Creator not supplied') + '</strong></div>' +
              (asset.creatorUrl ? '<a href="' + escapeHTML(asset.creatorUrl) + '" target="_blank" rel="noopener noreferrer">CREATOR PAGE ↗</a>' : '') +
            '</div>' +
            '<div class="audio-attribution-row audio-license-row"><div><small>LICENSE</small><strong>' + escapeHTML(asset.license || 'License not supplied') + '</strong></div>' +
              '<button class="ga-license-copy" type="button" data-copy-license="' + escapeHTML(getAssetAttribution(asset)) + '" aria-label="Copy full asset attribution" title="Copy asset name, creator and license">COPY ATTRIBUTION</button>' +
            '</div>' +
          '</div>' +
          '<div class="audio-download-panel">' +
            '<div class="audio-download-heading"><span>DOWNLOAD COLLECTION</span><small>ALL UI AUDIO FILES</small></div>' +
            '<button class="ga-audio-zip-button ga-audio-zip-button-modal" type="button" data-download-ui-audio data-default-label="↓ DOWNLOAD ALL 51 SOUNDS (.ZIP)"><span>↓ DOWNLOAD ALL 51 SOUNDS</span><small>Creates one ZIP with all individual OGG files and details</small></button>' +
          '</div>' +
          '<div class="audio-save-row"><button type="button" class="audio-save-button" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? '♥ SAVED TO LIBRARY' : '♡ SAVE TO LIBRARY') + '</button><span>GENEART / DIGITAL AUDIO ASSET</span></div>' +
        '</section>' +
      '</div>' +
      relatedItemsMarkup(asset) +
      '<footer class="audio-detail-footer"><span>GENEART AUDIO EXPERIENCE</span><span>LISTEN · INSPECT · DOWNLOAD</span></footer>' +
    '</div>'
  );

  const panel = $('.modal-panel');
  if (panel) panel.classList.add('audio-viewer-panel','ga-app-store-modal-panel');
  bindAssetOpeners($('#modalContent'));
  const page = $('.audio-detail-page');
  if (!page) return;
  const detailPlayer = page.querySelector('[data-audio-detail-player]');
  const durationOutput = page.querySelector('[data-audio-duration]');
  const playerStatus = page.querySelector('[data-audio-player-status]');
  const playAction = page.querySelector('[data-audio-play-action]');
  const describeAudioError = () => {
    if (!playerStatus) return;
    const code = detailPlayer && detailPlayer.error ? detailPlayer.error.code : 0;
    const messages = {
      1: 'PLAYBACK WAS ABORTED · TRY AGAIN',
      2: 'NETWORK ERROR · CHECK THE AUDIO FILE URL',
      3: 'AUDIO DECODE ERROR · FILE MAY BE DAMAGED',
      4: 'OGG SOURCE NOT SUPPORTED OR FILE NOT FOUND'
    };
    playerStatus.textContent = messages[code] || 'AUDIO COULD NOT LOAD · USE OPEN AUDIO FILE TO TEST THE SOURCE';
    if (playAction) playAction.textContent = '↻ RETRY PLAYBACK';
  };
  if (detailPlayer) {
    detailPlayer.addEventListener('loadedmetadata', () => {
      if (durationOutput) durationOutput.textContent = formatGeneArtAudioDuration(detailPlayer.duration);
      if (playerStatus) playerStatus.textContent = 'AUDIO READY · PRESS PLAY';
      if (playAction) playAction.innerHTML = '<span class="audio-play-icon" aria-hidden="true">▶</span> PLAY THIS SOUND';
    }, { once: true });
    detailPlayer.addEventListener('canplay', () => {
      if (playerStatus && !detailPlayer.paused) playerStatus.textContent = 'PLAYING · REAL OGG AUDIO';
    });
    detailPlayer.addEventListener('playing', () => {
      if (playerStatus) playerStatus.textContent = 'PLAYING · REAL OGG AUDIO';
      if (playAction) playAction.innerHTML = '<span class="audio-play-icon" aria-hidden="true">Ⅱ</span> PAUSE SOUND';
      page.classList.add('is-playing');
    });
    detailPlayer.addEventListener('pause', () => {
      if (playerStatus && !detailPlayer.ended && !detailPlayer.error) playerStatus.textContent = 'PAUSED';
      if (playAction) playAction.innerHTML = '<span class="audio-play-icon" aria-hidden="true">▶</span> PLAY THIS SOUND';
      page.classList.remove('is-playing');
    });
    detailPlayer.addEventListener('ended', () => {
      if (playerStatus) playerStatus.textContent = 'PLAYBACK COMPLETE';
      if (playAction) playAction.innerHTML = '<span class="audio-play-icon" aria-hidden="true">↻</span> PLAY AGAIN';
      page.classList.remove('is-playing');
    });
    detailPlayer.addEventListener('error', describeAudioError);
    detailPlayer.addEventListener('stalled', () => {
      if (playerStatus && !detailPlayer.error) playerStatus.textContent = 'AUDIO STREAM STALLED · CHECK CONNECTION';
    });
    detailPlayer.load();
  }

  page.addEventListener('click', event => {
    const backLink = event.target.closest('.audio-back-link');
    if (backLink) {
      event.preventDefault();
      event.stopPropagation();
      closeModal();
      return;
    }
    const playButton = event.target.closest('[data-audio-play-action]');
    if (playButton && detailPlayer) {
      event.preventDefault();
      if (!detailPlayer.paused) {
        detailPlayer.pause();
        return;
      }
      const playback = detailPlayer.play();
      if (playback && typeof playback.then === 'function') {
        playback.then(() => {
          if (playerStatus) playerStatus.textContent = 'PLAYING · REAL OGG AUDIO';
        }).catch(error => {
          if (playerStatus) playerStatus.textContent = 'PLAY FAILED · ' + String(error && error.name || 'BROWSER ERROR').toUpperCase();
          console.warn('GeneArt audio playback failed:', error);
        });
      }
    }
  });
}

function geneArtAppMark(asset) {
  if (asset && asset.appMark) return String(asset.appMark);
  const words = String(asset && asset.name || 'App').replace(/[^A-Za-z0-9 ]/g,' ').trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words.slice(0,2).map(word=>word[0]).join('') : (words[0]||'A').slice(0,2)).toUpperCase();
}
function bindGeneArtAppPreviewLightbox(root) {
  if (!root || root.dataset.appPreviewLightboxBound === 'true') return;
  root.dataset.appPreviewLightboxBound = 'true';
  root.addEventListener('click', event => {
    const button = event.target instanceof Element ? event.target.closest('[data-app-preview-image]') : null;
    if (!button || !root.contains(button)) return;
    const imageUrl = safeDownloadURL(button.dataset.appPreviewImage);
    if (!imageUrl) return;
    let viewer = document.getElementById('geneArtAppPreviewLightbox');
    if (!viewer) {
      viewer = document.createElement('div');
      viewer.id = 'geneArtAppPreviewLightbox';
      viewer.className = 'ga-app-preview-lightbox';
      viewer.hidden = true;
      viewer.innerHTML = '<button type="button" class="ga-app-preview-lightbox-close" aria-label="Close image preview">×</button><figure><img alt=""><figcaption></figcaption></figure>';
      document.body.appendChild(viewer);
      viewer.addEventListener('click', closeEvent => {
        if (closeEvent.target === viewer || closeEvent.target.closest('.ga-app-preview-lightbox-close')) {
          viewer.hidden = true;
          document.body.classList.remove('ga-app-preview-open');
        }
      });
      document.addEventListener('keydown', keyEvent => {
        if (keyEvent.key === 'Escape' && !viewer.hidden) {
          viewer.hidden = true;
          document.body.classList.remove('ga-app-preview-open');
        }
      });
    }
    const image = viewer.querySelector('img');
    const caption = viewer.querySelector('figcaption');
    if (image) { image.src = imageUrl; image.alt = button.dataset.appPreviewAlt || 'Application screenshot'; }
    if (caption) caption.textContent = button.dataset.appPreviewAlt || 'Application screenshot';
    viewer.hidden = false;
    document.body.classList.add('ga-app-preview-open');
  });
}
function showAppGameAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const clean = value => {
    const text = String(value ?? '').trim();
    return !text || /^(not supplied|not specified|unknown|n\/a|none)$/i.test(text) ? '' : text;
  };
  const text = value => clean(value) ? escapeHTML(clean(value)) : '';
  const developer = asset.developer || asset.creatorName || asset.creator || asset.author || '';
  const platforms = Array.isArray(asset.platforms) ? asset.platforms.filter(p => p && clean(p.name)) : [];
  const screenshots = (Array.isArray(asset.screenshots) ? asset.screenshots : [])
    .concat(Array.isArray(asset.previewImages) ? asset.previewImages : []).filter(Boolean).slice(0, 12);
  const downloads = (Array.isArray(asset.downloads) ? asset.downloads : [])
    .map(item => ({ ...item, safeUrl: safeDownloadURL(item && item.url) }))
    .filter(item => item.safeUrl);
  const ratingValue = Number(asset.rating);
  const hasRating = Number.isFinite(ratingValue) && ratingValue > 0 && ratingValue <= 5;
  const rating = hasRating ? ratingValue.toFixed(1) : '';
  const reviewCount = clean(asset.reviewCount || asset.reviewsCount);
  const userReviews = Array.isArray(asset.userReviews) ? asset.userReviews.filter(review => review && clean(review.text || review.body)).slice(0, 6) : [];
  const reviewCards = userReviews.length ? '<div class="ga-play-review-grid">' + userReviews.map(review => {
    const score = Number(review.rating);
    const validScore = Number.isFinite(score) && score >= 1 && score <= 5;
    return '<article class="ga-play-review-card"><div class="ga-play-review-card-top"><strong>' + escapeHTML(clean(review.author || review.name) || 'Verified reviewer') + '</strong>' +
      (validScore ? '<span>' + '★'.repeat(Math.round(score)) + '☆'.repeat(5-Math.round(score)) + '</span>' : '') +
      '</div>' + (clean(review.title) ? '<h3>' + escapeHTML(review.title) + '</h3>' : '') +
      '<p>' + escapeHTML(review.text || review.body) + '</p>' +
      (clean(review.date) ? '<small>' + escapeHTML(review.date) + '</small>' : '') + '</article>';
  }).join('') + '</div>' : '<div class="ga-play-review-empty"><strong>No written reviews supplied yet</strong><p>GeneArt only displays reviews provided by the publisher or verified review source. No customer reviews have been invented for this listing.</p></div>';
  const ratingsMarkup = '<section class="ga-play-section ga-play-rating-section"><div class="ga-play-section-heading"><h2>Ratings &amp; reviews</h2><span>' + (reviewCount ? escapeHTML(reviewCount) : 'Not yet rated') + '</span></div>' +
    (hasRating ? '<div class="ga-play-rating-summary"><strong>' + rating + '</strong><span>' + '★'.repeat(Math.round(ratingValue)) + '☆'.repeat(5 - Math.round(ratingValue)) + '</span><small>' + (reviewCount ? escapeHTML(reviewCount) : 'Publisher-supplied rating') + '</small></div>' : '') +
    reviewCards + '</section>';
  const downloadCount = clean(asset.downloadCount);
  const stats = [];
  if (hasRating) stats.push('<div class="ga-play-stat"><strong>' + rating + ' <span>★</span></strong><small>' + (reviewCount ? escapeHTML(reviewCount) : 'Rating') + '</small></div>');
  if (downloadCount) stats.push('<div class="ga-play-stat"><strong>' + escapeHTML(downloadCount) + '</strong><small>Downloads</small></div>');
  if (clean(asset.fileSize)) stats.push('<div class="ga-play-stat"><strong>' + escapeHTML(asset.fileSize) + '</strong><small>Download size</small></div>');
  if (clean(asset.contentRating)) stats.push('<div class="ga-play-stat"><strong>' + escapeHTML(asset.contentRating) + '</strong><small>Content rating</small></div>');

  const primaryDownload = downloads.length
    ? '<a class="ga-play-download-button" href="' + escapeHTML(downloads[0].safeUrl) + '" rel="noopener" download><span>↓</span> DOWNLOAD' + (downloads.length > 1 ? ' FILE' : '') + '</a>'
    : '<button class="ga-play-download-button is-unavailable" type="button" disabled><span>↓</span> DOWNLOAD NOT ADDED</button>';
  const downloadList = downloads.length
    ? '<div class="ga-play-file-list">' + downloads.map(item =>
        '<a class="ga-play-file-row" href="' + escapeHTML(item.safeUrl) + '" rel="noopener"><span><strong>' +
        escapeHTML(item.label || item.format || 'Download') + '</strong><small>' +
        escapeHTML(item.platform || item.format || 'Application file') +
        '</small></span><b>↓</b></a>'
      ).join('') + '</div>'
    : '<p class="ga-play-muted">The official app package will appear here when its publisher adds a download link.</p>';

  const screenshotMarkup = screenshots.length
    ? '<section class="ga-play-section ga-play-screenshots"><div class="ga-play-section-heading"><h2>Application previews</h2><span>' + screenshots.length + ' reference images</span></div><div class="ga-play-screenshot-strip">' +
      screenshots.map((src, index) => '<button type="button" class="ga-play-screenshot-card" data-app-preview-image="' + escapeHTML(src) + '" data-app-preview-alt="' + escapeHTML(asset.name) + ' · application preview ' + (index + 1) + '" aria-label="Open application preview ' + (index + 1) + '"><img src="' + escapeHTML(src) + '" alt="' + escapeHTML(asset.name) + ' application preview ' + (index + 1) + '" loading="lazy" decoding="async" onerror="this.parentElement.classList.add(&quot;is-broken&quot;);this.parentElement.disabled=true;this.remove()"><span>VIEW PREVIEW ↗</span></button>').join('') +
      '</div><p class="ga-play-preview-note">Reference images show the application interface; layouts may differ between versions.</p></section>'
    : '';

  const infoRows = [
    ['Version', asset.appVersion || asset.version],
    ['Updated', asset.updatedDate],
    ['Developer', developer],
    ['Category', (asset.subcategories || []).filter(Boolean).join(' · ') || asset.category],
    ['Platform', platforms.map(p => p.name).join(', ')],
    ['File format', asset.format],
    ['File size', asset.fileSize],
    ['Content rating', asset.contentRating],
    ['License', asset.license],
    ['Compatibility', asset.compatibility]
  ].filter(([, value]) => clean(value));
  const infoMarkup = infoRows.length
    ? '<div class="ga-play-info-grid">' + infoRows.map(([label, value]) =>
        '<div><span>' + escapeHTML(label) + '</span><strong>' + escapeHTML(value) + '</strong></div>'
      ).join('') + '</div>'
    : '<p class="ga-play-muted">App information will be added by the developer.</p>';

  const requirements = Array.isArray(asset.systemRequirements)
    ? asset.systemRequirements.filter(Boolean)
    : (Array.isArray(asset.requirements) ? asset.requirements.filter(Boolean) : []);
  const tags = (Array.isArray(asset.tags) ? asset.tags : []).filter(Boolean)
    .map(tag => '<span class="ga-play-chip">' + escapeHTML(tag) + '</span>').join('');
  const privacy = clean(asset.privacyPolicyUrl)
    ? '<a class="ga-play-link" href="' + escapeHTML(asset.privacyPolicyUrl) + '" target="_blank" rel="noopener noreferrer">Privacy policy ↗</a>'
    : '';
  openModal(
    '<div class="ga-app-store-page">' +
      '<header class="ga-play-topbar"><span><b>GENEART</b> <i>/</i> APPS &amp; GAMES</span><span>APP DETAILS</span></header>' +
      '<main class="ga-play-page-content">' +
        '<section class="ga-play-app-head">' +
          '<div class="ga-play-icon"><img src="' + escapeHTML(geneArtResolveAssetUrl(asset.image || '')) + '" alt="' + escapeHTML(asset.name) + ' app artwork" onerror="this.remove();this.parentElement.classList.add(\'is-fallback\');this.parentElement.textContent=\'' + escapeHTML(geneArtAppMark(asset)) + '\'" decoding="async"></div>' +
          '<div class="ga-play-app-title">' +
            '<h1 id="modalTitle">' + escapeHTML(asset.name) + '</h1>' +
            (clean(developer) ? '<a class="ga-play-developer">' + escapeHTML(developer) + '</a>' : '') +
            '<p>' + escapeHTML((asset.subcategories || []).filter(Boolean).join(' · ') || asset.category || 'Apps & Games') + '</p>' +
          '</div>' +
        '</section>' +
        (stats.length ? '<section class="ga-play-stats">' + stats.join('') + '</section>' : '') +
        '<section class="ga-play-actions">' + primaryDownload +
          '<button class="ga-play-save" type="button" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? '♥ Saved' : '♡ Save') + '</button>' +
          '<span class="ga-play-free-tag">' + escapeHTML(clean(asset.price) || 'Free') + '</span>' +
        '</section>' +
        screenshotMarkup +
        '<section class="ga-play-section"><div class="ga-play-section-heading"><h2>About this app</h2><span>⌄</span></div>' +
          (clean(asset.description) ? '<p class="ga-play-description">' + escapeHTML(asset.description) + '</p>' : '<p class="ga-play-muted">The developer has not added a description yet.</p>') +
        '</section>' +
        (clean(asset.releaseNotes || asset.whatsNew) ? '<section class="ga-play-section"><div class="ga-play-section-heading"><h2>What’s new</h2><span>' + text(asset.appVersion || asset.version) + '</span></div><p class="ga-play-description">' + escapeHTML(asset.releaseNotes || asset.whatsNew) + '</p></section>' : '') +
        (requirements.length ? '<section class="ga-play-section"><div class="ga-play-section-heading"><h2>Requirements</h2></div><ul class="ga-play-list">' + requirements.map(x => '<li>' + escapeHTML(x) + '</li>').join('') + '</ul></section>' : '') +
        (tags ? '<section class="ga-play-section"><div class="ga-play-section-heading"><h2>Tags</h2></div><div class="ga-play-chips">' + tags + '</div></section>' : '') +
        '<section class="ga-play-section"><div class="ga-play-section-heading"><h2>App support &amp; information</h2><span>⌄</span></div>' + infoMarkup + (privacy ? '<div class="ga-play-privacy">' + privacy + '</div>' : '') + '</section>' +
        '<section class="ga-play-section"><div class="ga-play-section-heading"><h2>Download</h2></div>' + downloadList + '</section>' +
        ratingsMarkup +
        relatedItemsMarkup(asset) +
        '<footer class="ga-play-footer"><span>GENEART · APPS &amp; GAMES</span><span>All GeneArt resources are free.</span></footer>' +
      '</main>' +
    '</div>'
  );
  const panel = $('.modal-panel');
  if (panel) panel.classList.add('ga-app-store-modal-panel');
  const backdrop = $('#modalBackdrop');
  if (backdrop) backdrop.classList.add('ga-fullscreen-detail-open');
  const appDetailRoot = $('#modalContent');
  bindAssetOpeners(appDetailRoot);
  bindGeneArtAppPreviewLightbox(appDetailRoot);
}


function showToolAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const clean = value => {
    const text = String(value ?? '').trim();
    return !text || /^(not supplied|not specified|unknown|n\/a|none)$/i.test(text) ? '' : text;
  };
  const previews = (Array.isArray(asset.toolPreviewImages) ? asset.toolPreviewImages : [])
    .concat(Array.isArray(asset.previewImages) ? asset.previewImages : [])
    .concat(asset.image ? [asset.image] : [])
    .filter(Boolean);
  const videoUrl = safeDownloadURL(asset.previewVideoUrl || asset.demoVideoUrl);
  const firstImage = previews[0] || '';
  const type = clean(asset.toolType) || (Array.isArray(asset.subcategories) ? asset.subcategories[0] : '') || 'Creative Tool';
  const downloads = (Array.isArray(asset.downloads) ? asset.downloads : [])
    .map(item => ({ ...item, safeUrl: safeDownloadURL(item && item.url) }))
    .filter(item => item.safeUrl);
  const downloadMarkup = downloads.length
    ? '<div class="ga-tool-download-list">' + downloads.map(item =>
        '<a class="ga-tool-download-row" href="' + escapeHTML(item.safeUrl) + '" rel="noopener"><span><strong>' +
        escapeHTML(item.label || item.format || 'Download') + '</strong><small>' +
        escapeHTML(item.platform || item.format || 'Tool package') +
        '</small></span><b>↓</b></a>'
      ).join('') + '</div>'
    : '<div class="ga-tool-download-empty"><span class="ga-tool-download-icon">↓</span><span><strong>Official download not linked</strong><small>The publisher has not supplied a verified package link for this listing.</small></span></div>';
  const primaryDownload = downloads.length
    ? '<a class="ga-tool-download-button" href="' + escapeHTML(downloads[0].safeUrl) + '" target="_blank" rel="noopener noreferrer">↓ &nbsp; ' + escapeHTML(asset.downloadButtonLabel || 'DOWNLOAD TOOL') + '</a>'
    : '<button class="ga-tool-download-button is-disabled" type="button" disabled>↓ &nbsp; DOWNLOAD NOT ADDED</button>';
  const videoMarkup = videoUrl
    ? '<video class="ga-tool-video" controls autoplay muted loop playsinline poster="' + escapeHTML(firstImage) + '"><source src="' + escapeHTML(videoUrl) + '">Your browser does not support embedded video.</video><span class="ga-tool-preview-mode">HOW IT WORKS · VIDEO</span>'
    : '<div class="ga-tool-image-stage"><img data-tool-slide-image src="' + escapeHTML(firstImage) + '" alt="' + escapeHTML(asset.name) + ' workflow preview 1" decoding="async">' +
      (previews.length > 1
        ? '<button type="button" class="ga-tool-slide-arrow is-prev" data-tool-slide-step="-1" aria-label="Previous preview image">‹</button><button type="button" class="ga-tool-slide-arrow is-next" data-tool-slide-step="1" aria-label="Next preview image">›</button>'
        : '') +
      '<span class="ga-tool-preview-mode">' + escapeHTML(asset.previewModeLabel || 'HOW IT WORKS · IMAGE WALKTHROUGH') + '</span>' +
      '<span class="ga-tool-slide-counter" data-tool-slide-counter>01 / ' + String(previews.length).padStart(2, '0') + '</span></div>';
  const thumbMarkup = !videoUrl && previews.length > 1
    ? '<div class="ga-tool-preview-thumbs" role="group" aria-label="Tool preview images">' +
      previews.map((src,index) =>
        '<button type="button" class="ga-tool-preview-thumb' + (index === 0 ? ' is-active' : '') +
        '" data-tool-thumb="' + index + '" aria-label="Show preview image ' + (index + 1) +
        '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '"><img src="' + escapeHTML(src) +
        '" alt="" loading="lazy" decoding="async"><span>0' + (index + 1) + '</span></button>'
      ).join('') + '</div>'
    : '';
  const infoRows = [
    ['Tool type', type],
    ['Developer', asset.developer || asset.creatorName || asset.creator],
    ['Version', asset.appVersion || asset.version],
    ['Updated', asset.updatedDate],
    ['Package format', asset.format],
    ['File size', asset.fileSize],
    ['Compatibility', asset.compatibility],
    ['License', asset.license]
  ].filter(([,value]) => clean(value));
  const infoMarkup = infoRows.map(([label,value]) =>
    '<div class="ga-tool-info-row"><span>' + escapeHTML(label) + '</span><strong>' + escapeHTML(value) + '</strong></div>'
  ).join('');
  const platforms = (Array.isArray(asset.platforms) ? asset.platforms : []).filter(item => item && clean(item.name));
  const platformMarkupList = platforms.length
    ? '<div class="ga-tool-platform-list">' + platforms.map(platformMarkup).join('') + '</div>'
    : '';
  const features = (Array.isArray(asset.features) ? asset.features : []).filter(Boolean);
  const featureMarkup = features.length
    ? '<ul class="ga-tool-bullet-list">' + features.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ul>'
    : '<p class="ga-tool-muted">Feature details will be added with the tool listing.</p>';
  const requirements = (Array.isArray(asset.systemRequirements) ? asset.systemRequirements : []).filter(Boolean);
  const requirementsMarkup = requirements.length
    ? '<ul class="ga-tool-bullet-list">' + requirements.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ul>'
    : '<p class="ga-tool-muted">System requirements will be shown when supplied.</p>';
  const steps = (Array.isArray(asset.installationSteps) ? asset.installationSteps : []).filter(Boolean);
  const stepsMarkup = steps.length
    ? '<ol class="ga-tool-step-list">' + steps.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ol>'
    : '';
  const tags = (Array.isArray(asset.tags) ? asset.tags : []).filter(Boolean)
    .map(item => '<span class="ga-tool-tag">' + escapeHTML(item) + '</span>').join('');
  const resourceLinks = [
    { url: asset.documentationUrl, label: 'OPEN DOCUMENTATION' },
    { url: asset.officialExtensionUrl, label: 'OFFICIAL EXTENSION PAGE' },
    { url: asset.sourceUrl, label: 'SOURCE CODE' },
    { url: asset.creatorUrl, label: 'DEVELOPER PAGE' },
    { url: asset.licenseUrl, label: 'LICENSE DETAILS' }
  ].map(item => ({ url: safeDownloadURL(item.url), label: item.label })).filter(item => item.url);
  const resourceLinksMarkup = resourceLinks.length
    ? '<div class="ga-tools-docs-link">' + resourceLinks.map(item =>
        '<a class="ga-tool-secondary-link" href="' + escapeHTML(item.url) + '" target="_blank" rel="noopener noreferrer">' + item.label + ' ↗</a>'
      ).join('<span aria-hidden="true"> · </span>') + '</div>'
    : '';
  const previewNote = clean(asset.previewNote) || (videoUrl
    ? 'Watch the tool workflow in the video preview.'
    : 'No video preview is attached. Browse the screenshots to review the tool workflow.');

  openModal(
    '<div class="ga-tools-detail-page">' +
      '<header class="ga-tools-topbar">' +
        '<button type="button" class="ga-tools-back" data-tool-back>← <span>BACK TO LIBRARY</span></button>' +
        '<span class="ga-tools-topbar-center">GENEART <i>/</i> TOOLS LIBRARY</span>' +
        '<span class="ga-tools-topbar-end">FEATURE DETAILS</span>' +
      '</header>' +
      '<main class="ga-tools-content">' +
        '<div class="ga-tools-main-grid">' +
          '<section class="ga-tools-preview-column">' +
            '<div class="ga-tools-preview-card">' +
              '<div class="ga-tools-section-heading"><span><i></i> ' + (videoUrl ? 'VIDEO DEMONSTRATION' : (asset.previewHeading || 'VISUAL WALKTHROUGH')) + '</span><small>' + (videoUrl ? 'PLAYING PREVIEW' : String(previews.length).padStart(2, '0') + ' IMAGES') + '</small></div>' +
              '<div class="ga-tools-preview-frame">' + (videoUrl ? videoMarkup : (firstImage ? videoMarkup : '<div class="ga-tool-no-preview">TOOL PREVIEW WILL APPEAR HERE</div>')) + '</div>' +
              thumbMarkup +
            '</div>' +
            '<div class="ga-tools-preview-note"><span>✦</span><p>' + escapeHTML(previewNote) + '</p></div>' +
          '</section>' +
          '<aside class="ga-tools-product-panel">' +
            '<div class="ga-tools-product-head">' +
              '<div class="ga-tools-product-icon"><img src="' + escapeHTML(asset.image || '') + '" alt="' + escapeHTML(asset.name) + ' icon" decoding="async"></div>' +
              '<div class="ga-tools-product-title"><span>GENEART TOOL LISTING</span><h1 id="modalTitle">' + escapeHTML(asset.name) + '</h1><p>' + escapeHTML(type) + '</p></div>' +
            '</div>' +
            '<div class="ga-tools-demo-label">' + (asset.sourceUrl ? 'OFFICIAL THIRD-PARTY TOOL' : 'SOURCE DETAILS NOT PROVIDED') + '</div>' +
            '<p class="ga-tools-short-description">' + escapeHTML(asset.shortDescription || asset.description || 'Tool information will be added by the creator.') + '</p>' +
            '<div class="ga-tools-meta-grid">' +
              '<div><small>VERSION</small><strong>' + escapeHTML(clean(asset.appVersion || asset.version) || '—') + '</strong></div>' +
              '<div><small>FILE SIZE</small><strong>' + escapeHTML(clean(asset.fileSize) || '—') + '</strong></div>' +
            '</div>' +
            '<div class="ga-tools-primary-actions">' + primaryDownload +
              '<button type="button" class="ga-tools-save" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? '♥ SAVED' : '♡ SAVE') + '</button>' +
            '</div>' +
            '<div class="ga-tools-info-list">' + infoMarkup + '</div>' +
            (platformMarkupList ? '<section class="ga-tools-side-section"><h2>SUPPORTED PLATFORMS</h2>' + platformMarkupList + '</section>' : '') +
            resourceLinksMarkup +
            (tags ? '<div class="ga-tools-tags">' + tags + '</div>' : '') +
          '</aside>' +
        '</div>' +
        '<div class="ga-tools-lower-grid">' +
          '<section class="ga-tools-info-card"><div class="ga-tools-section-heading"><span>01 / ABOUT THIS TOOL</span><small>OVERVIEW</small></div><p class="ga-tools-body-copy">' + escapeHTML(asset.description || '') + '</p>' +
            (features.length ? '<h3>WHAT IT INCLUDES</h3>' + featureMarkup : '') +
          '</section>' +
          '<section class="ga-tools-info-card"><div class="ga-tools-section-heading"><span>02 / SETUP INFORMATION</span><small>REQUIREMENTS</small></div><h3>SYSTEM REQUIREMENTS</h3>' + requirementsMarkup +
            (stepsMarkup ? '<h3>INSTALLATION OVERVIEW</h3>' + stepsMarkup : '') +
          '</section>' +
        '</div>' +
        relatedItemsMarkup(asset) +
        '<footer class="ga-tools-footer"><span>GENEART · TOOLS</span><span>All GeneArt resources are free.</span></footer>' +
      '</main>' +
    '</div>'
  );
  const panel = $('.modal-panel');
  if (panel) panel.classList.add('ga-app-store-modal-panel');
  const backdrop = $('#modalBackdrop');
  if (backdrop) backdrop.classList.add('ga-fullscreen-detail-open');
  const root = $('#modalContent');
  bindAssetOpeners(root);
  const back = root && root.querySelector('[data-tool-back]');
  if (back) back.addEventListener('click', closeModal);
  if (!videoUrl && previews.length > 1 && root) {
    let current = 0;
    const setSlide = next => {
      current = (next + previews.length) % previews.length;
      const image = root.querySelector('[data-tool-slide-image]');
      if (image) {
        image.src = previews[current];
        image.alt = asset.name + ' workflow preview ' + (current + 1);
      }
      const counter = root.querySelector('[data-tool-slide-counter]');
      if (counter) counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(previews.length).padStart(2, '0');
      root.querySelectorAll('[data-tool-thumb]').forEach(button => {
        const active = Number(button.dataset.toolThumb) === current;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    };
    root.querySelectorAll('[data-tool-slide-step]').forEach(button => {
      button.addEventListener('click', () => setSlide(current + Number(button.dataset.toolSlideStep)));
    });
    root.querySelectorAll('[data-tool-thumb]').forEach(button => {
      button.addEventListener('click', () => setSlide(Number(button.dataset.toolThumb)));
    });
    window.clearInterval(geneArtToolGalleryTimer);
    geneArtToolGalleryTimer = window.setInterval(() => setSlide(current + 1), 5200);
  }
}

let geneArtToolGalleryTimer = null;


let geneArtAnimationPlayerTimer = null;

function showAnimationAsset(asset) {
  const saved = state.saved.includes(asset.id);
  const clean = value => {
    const text = String(value ?? '').trim();
    return !text || /^(not supplied|not specified|unknown|n\/a|none)$/i.test(text) ? '' : text;
  };
  const previews = Array.from(new Set([asset.image, ...(Array.isArray(asset.previewImages) ? asset.previewImages : [])].filter(Boolean)));
  const labels = (Array.isArray(asset.animationPreviewLabels) ? asset.animationPreviewLabels : []).slice(0, previews.length);
  while (labels.length < previews.length) labels.push('PREVIEW ' + String(labels.length + 1).padStart(2, '0'));
  const count = Number(asset.animationCount || asset.clipCount);
  const downloads = (Array.isArray(asset.downloads) ? asset.downloads : [])
    .map(item => ({ ...item, safeUrl: safeDownloadURL(item && item.url) }))
    .filter(item => item.safeUrl);
  const license = clean(asset.license || asset.licence);
  const attribution = getAssetAttribution(asset);
  const firstPreview = previews[0] || '';

  const previewMarkup = firstPreview
    ? '<div class="ga-animation-image-stage">' +
        '<img data-animation-slide-image src="' + escapeHTML(firstPreview) + '" alt="' + escapeHTML(asset.name) + ' preview image 1" decoding="async">' +
        (previews.length > 1
          ? '<button type="button" data-animation-step="-1" class="ga-animation-image-arrow is-prev" aria-label="Previous preview">‹</button>' +
            '<button type="button" data-animation-step="1" class="ga-animation-image-arrow is-next" aria-label="Next preview">›</button>'
          : '') +
        '<span class="ga-animation-preview-label">' + escapeHTML(labels[0]) + '</span>' +
        '<span class="ga-animation-image-counter" data-animation-image-counter>01 / ' + String(previews.length).padStart(2, '0') + '</span>' +
      '</div>'
    : '<div class="ga-animation-empty-preview"><span>✦</span><strong>PREVIEW NOT ADDED</strong></div>';

  const thumbMarkup = previews.length > 1
    ? '<div class="ga-animation-thumbnails" role="group" aria-label="Animation pack preview images">' +
        previews.map((src, index) =>
          '<button type="button" data-animation-thumb="' + index + '"' + (index === 0 ? ' class="is-active"' : '') +
          ' aria-label="Show ' + escapeHTML(labels[index]) + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '">' +
          '<img src="' + escapeHTML(src) + '" alt="" loading="lazy" decoding="async">' +
          '<span>' + String(index + 1).padStart(2, '0') + '</span></button>'
        ).join('') + '</div>'
    : '';

  const infoRows = [
    ['Version', asset.appVersion || asset.version],
    ['Included animations', Number.isFinite(count) && count > 0 ? count + ' clips' : ''],
    ['Skeleton', asset.animationSkeleton],
    ['Frame rate', asset.animationFps ? asset.animationFps + ' fps' : ''],
    ['File formats', asset.format],
    ['File sizes', asset.fileSize],
    ['Compatibility', asset.compatibility],
    ['License', license]
  ].filter(([, value]) => clean(value));
  const infoMarkup = infoRows.length
    ? '<div class="ga-animation-info-list">' + infoRows.map(([label, value]) =>
        '<div class="ga-animation-info-row"><span>' + escapeHTML(label) + '</span><strong>' + escapeHTML(value) + '</strong></div>'
      ).join('') + '</div>'
    : '<p class="ga-animation-muted">Pack information is not available.</p>';

  const downloadMarkup = downloads.length
    ? '<div class="ga-animation-download-list">' + downloads.map(item =>
        '<a class="ga-animation-download-row" href="' + escapeHTML(item.safeUrl) + '" target="_blank" rel="noopener noreferrer">' +
        '<span><strong>' + escapeHTML(item.label || 'Download pack') + '</strong><small>' +
        escapeHTML(item.platform || item.format || 'Official package') +
        '</small></span><b>↓</b></a>'
      ).join('') + '</div>'
    : '<div class="ga-animation-download-empty"><span>↓</span><div><strong>Official download not linked</strong><small>The publisher has not supplied a verified package link.</small></div></div>';

  const resourceLinks = [
    { url: asset.previewUrl, label: 'LIVE ANIMATION PREVIEW' },
    { url: asset.officialReleaseUrl, label: 'OFFICIAL RELEASE' },
    { url: asset.sourceUrl, label: 'SOURCE FILES & README' },
    { url: asset.licenseUrl, label: 'CC0 LICENSE' }
  ].map(item => ({ ...item, safeUrl: safeDownloadURL(item.url) })).filter(item => item.safeUrl);
  const linksMarkup = resourceLinks.length
    ? '<div class="ga-animation-extra-links">' + resourceLinks.map(item =>
        '<a class="ga-animation-docs" href="' + escapeHTML(item.safeUrl) + '" target="_blank" rel="noopener noreferrer">' +
        escapeHTML(item.label) + ' ↗</a>'
      ).join('') + '</div>'
    : '';

  const licenseMarkup = license
    ? '<div class="ga-animation-license-row"><span class="ga-animation-license-chip">' + escapeHTML(license) +
      '</span><button type="button" class="ga-animation-copy" data-copy-license="' + escapeHTML(attribution) +
      '" aria-label="Copy asset attribution and license" title="Copy asset attribution and license">COPY CREDIT</button></div>'
    : '';
  const features = Array.isArray(asset.features) ? asset.features.filter(Boolean) : [];
  const featuresMarkup = features.length
    ? '<section class="ga-animation-features"><div><span>PACK CONTENTS</span><h2>35 game-ready clips</h2></div><ul class="ga-animation-list">' +
      features.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ul></section>'
    : '';
  const groups = Array.isArray(asset.animationClipGroups) ? asset.animationClipGroups.filter(Boolean) : [];
  const groupsMarkup = groups.length
    ? '<section class="ga-animation-detail-block"><h2>ANIMATION CATEGORIES</h2><ul class="ga-animation-list">' +
      groups.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ul></section>'
    : '';
  const requirements = Array.isArray(asset.systemRequirements) ? asset.systemRequirements.filter(Boolean) : [];
  const requirementsMarkup = requirements.length
    ? '<section class="ga-animation-detail-block"><h2>COMPATIBILITY & IMPORT NOTES</h2><ul class="ga-animation-list">' +
      requirements.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ul></section>'
    : '';
  const steps = Array.isArray(asset.installationSteps) ? asset.installationSteps.filter(Boolean) : [];
  const stepsMarkup = steps.length
    ? '<section class="ga-animation-detail-block"><h2>INSTALLATION</h2><ol class="ga-animation-list">' +
      steps.map(item => '<li>' + escapeHTML(item) + '</li>').join('') + '</ol></section>'
    : '';
  const tags = (Array.isArray(asset.tags) ? asset.tags : []).filter(Boolean);
  const tagsMarkup = tags.length
    ? '<div class="ga-animation-tags">' + tags.map(tag => '<span>' + escapeHTML(tag) + '</span>').join('') + '</div>'
    : '';

  const primaryDownload = downloads.length
    ? '<a class="ga-animation-download-button" href="' + escapeHTML(downloads[0].safeUrl) +
      '" target="_blank" rel="noopener noreferrer"><span>DOWNLOAD FBX PACK</span><b>↓</b></a>'
    : '<button class="ga-animation-download-button is-disabled" type="button" disabled><span>DOWNLOAD</span><b>↓</b></button>';

  openModal(
    '<div class="ga-animation-detail-page">' +
      '<header class="ga-animation-topbar">' +
        '<button type="button" data-animation-back aria-label="Back to library">← <span>BACK TO LIBRARY</span></button>' +
        '<span>GENEART <i>/</i> ANIMATION</span><small>VERIFIED FREE PACK</small>' +
      '</header>' +
      '<main class="ga-animation-content">' +
        '<div class="ga-animation-main-grid">' +
          '<section class="ga-animation-preview-column">' +
            '<div class="ga-animation-preview-card">' +
              '<div class="ga-animation-preview-heading"><span><i></i> PACK PREVIEW GALLERY</span><small>' +
                String(previews.length).padStart(2, '0') + ' IMAGES</small></div>' +
              '<div class="ga-animation-viewport">' + previewMarkup + '</div>' +
              thumbMarkup +
            '</div>' +
            '<div class="ga-animation-preview-footnote"><span>ⓘ</span><p>' +
              escapeHTML(asset.previewNote || 'Static preview images only. No auto-playing animation is used on this page.') +
            '</p></div>' +
          '</section>' +
          '<aside class="ga-animation-product-panel">' +
            '<div class="ga-animation-title-row"><div class="ga-animation-icon ga-animation-icon-static" role="img" aria-label="Animation pack cover" style="background-image:url(&quot;' +
              escapeHTML(asset.image || '') + '&quot;);background-size:cover;background-position:center"></div>' +
              '<div><h1 id="modalTitle">' + escapeHTML(asset.name) + '</h1><p class="ga-animation-description">' +
                escapeHTML(asset.shortDescription || '') + '</p></div></div>' +
            '<div class="ga-animation-pack-count"><strong>' + (Number.isFinite(count) ? escapeHTML(count) : '—') +
              '</strong><span>ANIMATIONS</span></div>' +
            '<div class="ga-animation-action-row">' + primaryDownload +
              '<button type="button" class="ga-animation-save" data-modal-save="' + escapeHTML(asset.id) +
                '" aria-label="' + (saved ? 'Remove from saved' : 'Save animation pack') + '">' + (saved ? '♥ SAVED' : '♡ SAVE') + '</button>' +
            '</div>' +
            '<section class="ga-animation-detail-block"><h2>PACK INFORMATION</h2>' + infoMarkup + '</section>' +
            (licenseMarkup ? '<section class="ga-animation-detail-block"><h2>LICENSE & ATTRIBUTION</h2>' + licenseMarkup + '</section>' : '') +
            '<section class="ga-animation-detail-block"><h2>DOWNLOAD FILES</h2>' + downloadMarkup + '</section>' +
            linksMarkup +
            tagsMarkup +
          '</aside>' +
        '</div>' +
        '<section class="ga-animation-detail-block"><h2>ABOUT THIS PACK</h2><p class="ga-animation-description">' +
          escapeHTML(asset.description || '') + '</p></section>' +
        groupsMarkup + requirementsMarkup + stepsMarkup +
        featuresMarkup +
        relatedItemsMarkup(asset) +
        '<footer class="ga-animation-footer"><span>GENEART / ANIMATION</span><span>ONE VERIFIED CC0 PACK · FBX + GLB</span></footer>' +
      '</main>' +
    '</div>'
  );

  const panel = $('.modal-panel');
  if (panel) panel.classList.add('ga-app-store-modal-panel');
  const backdrop = $('#modalBackdrop');
  if (backdrop) backdrop.classList.add('ga-fullscreen-detail-open');
  const root = $('#modalContent');
  bindAssetOpeners(root);
  const back = root && root.querySelector('[data-animation-back]');
  if (back) back.addEventListener('click', closeModal);

  if (root && previews.length > 1) {
    let current = 0;
    const setSlide = next => {
      current = (next + previews.length) % previews.length;
      const image = root.querySelector('[data-animation-slide-image]');
      if (image) {
        image.src = previews[current];
        image.alt = asset.name + ' preview image ' + (current + 1);
      }
      const label = root.querySelector('.ga-animation-preview-label');
      if (label) label.textContent = labels[current];
      const counter = root.querySelector('[data-animation-image-counter]');
      if (counter) counter.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(previews.length).padStart(2, '0');
      root.querySelectorAll('[data-animation-thumb]').forEach(button => {
        const active = Number(button.dataset.animationThumb) === current;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    };
    root.querySelectorAll('[data-animation-step]').forEach(button =>
      button.addEventListener('click', () => setSlide(current + Number(button.dataset.animationStep)))
    );
    root.querySelectorAll('[data-animation-thumb]').forEach(button =>
      button.addEventListener('click', () => setSlide(Number(button.dataset.animationThumb)))
    );
  }
}
function geneArtResolveAssetUrl(path) {
  if (!path) return '';
  try {
    const appScript = Array.from(document.scripts).find(script => /(?:^|\/)app\.js(?:[?#]|$)/i.test(script.src || ''));
    const base = appScript && appScript.src ? new URL('.', appScript.src) : new URL('.', document.baseURI);
    return new URL(path, base).href;
  } catch (error) {
    return path;
  }
}
function geneArtDisposePanorama(runtime) {
  if (!runtime) return;
  if (runtime.raf) cancelAnimationFrame(runtime.raf);
  if (runtime.resizeHandler) window.removeEventListener('resize',runtime.resizeHandler);
  if (runtime.resizeObserver) runtime.resizeObserver.disconnect();
  if (runtime.cleanupControls) runtime.cleanupControls();
  if (runtime.panoramaGroup) {
    runtime.panoramaGroup.traverse(node => {
      if (node.geometry) node.geometry.dispose();
      const materials=Array.isArray(node.material)?node.material:(node.material?[node.material]:[]);
      materials.forEach(material=>material.dispose());
    });
    runtime.panoramaGroup=null;
  } else {
    if (runtime.material) runtime.material.dispose();
    if (runtime.geometry) runtime.geometry.dispose();
  }
  if (runtime.texture) runtime.texture.dispose();
  if (runtime.renderer) {
    runtime.renderer.dispose();runtime.renderer.forceContextLoss();runtime.renderer.domElement.remove();
  }
  runtime.raf=0;runtime.resizeHandler=null;runtime.resizeObserver=null;runtime.cleanupControls=null;
  runtime.texture=null;runtime.material=null;runtime.geometry=null;runtime.renderer=null;runtime.panoramaAsset=null;runtime.panoramaCamera=null;runtime.panoramaMaterial=null;runtime.setPanoramaView=null;
}
function cleanupGeneArtArtRuntime() {
  const runtime=geneArtArtRuntime;
  if (!runtime) return;
  if (runtime.slideshowTimer) window.clearInterval(runtime.slideshowTimer);
  if (runtime.keyHandler) document.removeEventListener('keydown',runtime.keyHandler);
  geneArtDisposePanorama(runtime);
  geneArtArtRuntime=null;
}
function geneArtArtCollection(asset) {
  const subcategory=(Array.isArray(asset.subcategories)&&asset.subcategories[0])||'Images';
  return ASSETS.filter(item=>item&&item.category==='Art'&&Array.isArray(item.subcategories)&&item.subcategories.includes(subcategory))
    .sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||a.name.localeCompare(b.name));
}
function geneArtShowPanoramaFallback(asset,host,runtime,error) {
  if(geneArtArtRuntime!==runtime||!host)return;
  if(error)console.warn('GeneArt HDR panorama switched to its static image preview:',error);
  const previewUrl=geneArtResolveAssetUrl(asset.panoramaImage||asset.image);
  host.innerHTML='<div class="ga-art-panorama-static-fallback"><img src="'+escapeHTML(previewUrl)+'" alt="'+escapeHTML(asset.name)+' 360-degree environment preview"><span>STATIC 360° PREVIEW · INTERACTIVE SPHERE UNAVAILABLE</span></div>';
  host.hidden=false;
}
async function geneArtInitArtPanorama(asset,host,runtime) {
  host.innerHTML='';
  host.setAttribute('aria-label','Rotatable three-dimensional HDR environment sphere. Drag to rotate and scroll to zoom.');
  let THREE;
  try {
    try { THREE=await import('three'); }
    catch(firstImportError) { THREE=await import('https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.js'); }
  } catch(error) {
    geneArtShowPanoramaFallback(asset,host,runtime,error);
    return;
  }
  if(geneArtArtRuntime!==runtime||host.hidden)return;
  try {
    const scene=new THREE.Scene();scene.background=new THREE.Color(0x07140f);
    const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,3.55);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
    host.appendChild(renderer.domElement);
    let texture=null,isHDR=false;
    const previewUrl=geneArtResolveAssetUrl(asset.panoramaImage||asset.image);
    try{
      texture=await new THREE.TextureLoader().loadAsync(previewUrl);
      texture.colorSpace=THREE.SRGBColorSpace;
    }catch(previewError){
      console.warn('HDR preview image failed; trying the original HDR file.',previewError);
    }
    if(geneArtArtRuntime!==runtime){if(texture)texture.dispose();renderer.dispose();return;}
    if(!texture&&asset.hdrUrl){
      try{
        let RGBELoader;
        try{({RGBELoader}=await import('three/addons/loaders/RGBELoader.js'));}
        catch(loaderError){({RGBELoader}=await import('https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/loaders/RGBELoader.js'));}
        texture=await new RGBELoader().loadAsync(geneArtResolveAssetUrl(asset.hdrUrl));
        texture.mapping=THREE.UVMapping;texture.colorSpace=THREE.LinearSRGBColorSpace;isHDR=true;
      }catch(hdrError){
        console.warn('Original HDR failed to load.',hdrError);
      }
    }
    if(!texture)throw new Error('Neither the HDR environment nor its preview image could be loaded.');
    const group=new THREE.Group();
    const sphereGeometry=new THREE.SphereGeometry(1.12,128,96);
    const sphereMaterial=new THREE.MeshBasicMaterial({map:texture,toneMapped:isHDR,side:THREE.FrontSide});
    group.add(new THREE.Mesh(sphereGeometry,sphereMaterial));
    scene.add(group);
    runtime.panoramaGroup=group;runtime.renderer=renderer;runtime.texture=texture;runtime.material=sphereMaterial;runtime.geometry=sphereGeometry;runtime.panoramaCamera=camera;runtime.panoramaMaterial=sphereMaterial;
    let longitude=-18,latitude=-7,dragging=false,lastX=0,lastY=0;
    const applyPanoramaView=mode=>{
      const inside=mode==='inside';
      sphereMaterial.side=inside?THREE.BackSide:THREE.FrontSide;
      sphereMaterial.needsUpdate=true;
      camera.fov=inside?78:42;
      camera.position.set(0,0,inside?0:3.55);
      camera.updateProjectionMatrix();
      runtime.panoramaViewMode=inside?'inside':'outside';
      const detail=host.closest('.ga-art-detail');
      if(detail){
        detail.querySelectorAll('[data-art-panorama-view]').forEach(button=>{const active=button.dataset.artPanoramaView===runtime.panoramaViewMode;button.classList.toggle('is-primary',active);button.setAttribute('aria-pressed',String(active));});
        const label=detail.querySelector('[data-art-stage-label]');
        if(label)label.textContent=inside?'360° ENVIRONMENT / INSIDE SPHERE':'360° ENVIRONMENT / OUTSIDE SPHERE';
      }
    };
    runtime.setPanoramaView=applyPanoramaView;
    applyPanoramaView(runtime.panoramaViewMode||'outside');
    const resize=()=>{if(geneArtArtRuntime!==runtime)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    const down=e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;host.classList.add('is-dragging');host.setPointerCapture?.(e.pointerId);};
    const move=e=>{if(!dragging)return;longitude+=(e.clientX-lastX)*.42;latitude=Math.max(-82,Math.min(82,latitude+(e.clientY-lastY)*.42));lastX=e.clientX;lastY=e.clientY;};
    const up=()=>{dragging=false;host.classList.remove('is-dragging');};
    const wheel=e=>{e.preventDefault();if(runtime.panoramaViewMode==='inside'){camera.fov=Math.max(48,Math.min(112,camera.fov+e.deltaY*.035));camera.updateProjectionMatrix();}else{camera.position.z=Math.max(2.05,Math.min(5.6,camera.position.z+e.deltaY*.0022));}};
    host.addEventListener('pointerdown',down);host.addEventListener('pointermove',move);host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);host.addEventListener('lostpointercapture',up);host.addEventListener('wheel',wheel,{passive:false});
    runtime.cleanupControls=()=>{host.removeEventListener('pointerdown',down);host.removeEventListener('pointermove',move);host.removeEventListener('pointerup',up);host.removeEventListener('pointercancel',up);host.removeEventListener('lostpointercapture',up);host.removeEventListener('wheel',wheel);};
    runtime.resizeHandler=resize;window.addEventListener('resize',resize,{passive:true});
    if('ResizeObserver'in window){runtime.resizeObserver=new ResizeObserver(resize);runtime.resizeObserver.observe(host);}
    resize();
    const animate=()=>{if(geneArtArtRuntime!==runtime)return;if(!dragging)longitude+=.11;group.rotation.y=THREE.MathUtils.degToRad(longitude);group.rotation.x=THREE.MathUtils.degToRad(latitude);renderer.render(scene,camera);runtime.raf=requestAnimationFrame(animate);};
    animate();
  }catch(error){
    console.error('GeneArt 3D HDR sphere viewer:',error);
    if(runtime.renderer){runtime.renderer.dispose();runtime.renderer.domElement.remove();runtime.renderer=null;}
    geneArtShowPanoramaFallback(asset,host,runtime,error);
  }
}
function showGeneArtArtAsset(asset) {
  cleanupGeneArtArtRuntime();
  const items=geneArtArtCollection(asset);
  const collection=items.length?items:[asset];
  const initialIndex=Math.max(0,collection.findIndex(item=>item.id===asset.id));
  const subcategory=(asset.subcategories&&asset.subcategories[0])||'Images';
  const isPainting=subcategory==='Paintings';
  const runtime={items:collection,index:initialIndex,slideshowTimer:null,renderer:null,texture:null,geometry:null,material:null,raf:0,resizeHandler:null,cleanupControls:null,keyHandler:null,panoramaAsset:null,panoramaViewMode:'outside',setPanoramaView:null};
  geneArtArtRuntime=runtime;
  const thumbMarkup=collection.map((item,index)=>
    '<button class="ga-art-thumb'+(index===initialIndex?' is-active':'')+'" type="button" data-art-select="'+index+'" aria-pressed="'+(index===initialIndex)+'" aria-label="Show '+escapeHTML(item.name)+'"><img src="'+escapeHTML(geneArtResolveAssetUrl(item.image))+'" alt="" loading="lazy"><span>'+String(index+1).padStart(2,'0')+'</span></button>'
  ).join('');
  const markup =
    '<div class="ga-art-detail">'+
      '<header class="ga-art-detail-head"><div><span>GENEART / ART LIBRARY</span><strong>'+escapeHTML(subcategory.toUpperCase())+'</strong></div><span class="ga-art-original-tag" data-art-source-tag>'+(subcategory==='HDR Images'?'ZGENE NETWORK STUDIO / HDR ENVIRONMENT':'ZGENE NETWORK STUDIO / LIBRARY ART')+'</span></header>'+
      '<div class="ga-art-detail-grid">'+
        '<section class="ga-art-visual-column">'+
          '<div class="ga-art-main-stage" data-art-stage>'+
            '<img data-art-main-preview src="'+escapeHTML(geneArtResolveAssetUrl(asset.image))+'" alt="'+escapeHTML(asset.name)+' preview">'+
            '<div class="ga-art-image-fallback" data-art-image-fallback hidden>Artwork preview could not be loaded. Check the source file and refresh.</div>'+
            '<div class="ga-art-panorama" data-art-panorama hidden></div>'+
            '<div class="ga-art-stage-label" data-art-stage-label>'+(subcategory==='HDR Images'?'360° PANORAMA / 3D SPHERE':isPainting?'PAINTING / SLIDESHOW VIEW':'DIGITAL IMAGE / FULL PREVIEW')+'</div>'+
          '</div>'+
          '<div class="ga-art-view-controls">'+
            (subcategory==='HDR Images'?'<button type="button" class="is-primary" data-art-panorama-view="outside" aria-pressed="true">OUTSIDE SPHERE</button><button type="button" data-art-panorama-view="inside" aria-pressed="false">INSIDE SPHERE</button>':'')+
            '<button type="button" data-art-step="-1">← PREVIOUS</button>'+
            (isPainting?'<button type="button" class="is-primary" data-art-slideshow>▶ START SLIDESHOW</button>':'')+
            '<button type="button" data-art-step="1">NEXT →</button><button type="button" data-art-fullscreen>⛶ FULL SCREEN</button></div>'+
          '<div class="ga-art-thumb-strip'+(subcategory==='HDR Images'?' ga-art-thumb-strip--hdr':'')+'" aria-label="Artwork previews">'+thumbMarkup+'</div>'+
          (subcategory==='HDR Images'?'<div class="ga-art-panorama-hint">DRAG TO ROTATE · SCROLL TO ZOOM · AUTO ROTATION</div>':'')+
        '</section>'+
        '<aside class="ga-art-info-panel">'+
          '<span class="ga-art-eyebrow" data-art-subcategory>'+escapeHTML(subcategory.toUpperCase())+'</span>'+
          '<h2 data-art-title>'+escapeHTML(asset.name)+'</h2><p data-art-description>'+escapeHTML(asset.description||'Explore this GeneArt artwork preview.')+'</p>'+
          '<div class="ga-art-specs"><div><small>COLLECTION</small><strong>Art / '+escapeHTML(subcategory)+'</strong></div>'+
            '<div><small>PREVIEW FORMAT</small><strong data-art-format>'+escapeHTML(asset.format||'PNG · JPG · WebP')+'</strong></div>'+
            '<div><small>IMAGE SIZE</small><strong data-art-resolution>'+escapeHTML(asset.panoramaWidth?asset.panoramaWidth+' × '+asset.panoramaHeight:'2048 × 1152 preview')+'</strong></div>'+
            '<div><small>FILE SIZE</small><strong data-art-file-size>'+escapeHTML(asset.fileSize||'Not supplied')+'</strong></div><div><small>USAGE</small><strong data-art-wallpaper-use>'+escapeHTML(asset.wallpaperUse||'Artwork preview')+'</strong></div><div><small>LICENSE</small><strong data-art-license>'+escapeHTML(asset.license||'GeneArt Network Studio')+'</strong></div></div>'+
          (asset.polyhavenType?'<div class="ga-art-download-title" data-art-polyhaven-title>DOWNLOAD 1K / 2K FILES</div><div class="ga-art-download-grid"><a class="ga-art-download-png" data-art-polyhaven-download="1k" target="_blank" rel="noopener noreferrer">↓ DOWNLOAD 1K</a><a class="ga-art-download-png" data-art-polyhaven-download="2k" target="_blank" rel="noopener noreferrer">↓ DOWNLOAD 2K</a><a class="ga-art-convert-button" data-art-polyhaven-source target="_blank" rel="noopener noreferrer">FULL MAPS &amp; SOURCE ↗</a></div><p class="ga-art-download-note" data-art-polyhaven-note>Original CC0 asset from Poly Haven. Choose 1K or 2K; the source page provides the complete map set.</p>':(subcategory==='HDR Images'?'<div class="ga-art-download-title">DOWNLOAD ORIGINAL HDR ENVIRONMENT</div><div class="ga-art-hdr-downloads"><a data-art-hdr-download="1k">↓ DOWNLOAD 1K HDR · ZIP</a><a data-art-hdr-download="2k">↓ DOWNLOAD 2K HDR · ZIP</a></div><p class="ga-art-download-note">Each ZIP contains the original 32-bit Radiance HDR file. The interactive preview uses optimized WebP.</p>':(asset.wallpaperSource?'<div class="ga-art-download-title">DOWNLOAD FULL-RES WALLPAPER</div><div class="ga-art-download-grid"><button type="button" class="ga-art-download-png" data-art-download="png">↓ PNG</button><button type="button" class="ga-art-download-png" data-art-download="jpg">↓ JPG</button><button type="button" class="ga-art-download-png" data-art-download="webp">↓ WEBP</button></div><p class="ga-art-download-note">Full-resolution wallpaper. PNG for lossless quality, JPG for broad compatibility, or WebP for a smaller file. Suitable for desktop, tablet and mobile backgrounds.</p>':'<div class="ga-art-download-title">DOWNLOAD THIS ARTWORK</div><div class="ga-art-download-grid"><button type="button" class="ga-art-download-png" data-art-download="png">↓ DOWNLOAD PNG</button><button type="button" class="ga-art-convert-button" data-art-convert>CONVERT OTHER FORMATS ↗</button></div><p class="ga-art-download-note">Download a PNG directly, or open this artwork in ConvertHub with the file already loaded to choose JPG, WebP and other supported formats.</p>')))+
          '<div class="ga-art-creator"><span>GENEART / CREATOR</span><strong data-art-creator>'+escapeHTML(asset.creatorName||'Creator details pending')+'</strong><a data-art-creator-link target="_blank" rel="noopener noreferrer" hidden>VIEW ORIGINAL SOURCE ↗</a></div>'+
          '<div class="ga-art-tag-list" data-art-tags>'+ (asset.tags||[]).slice(0,8).map(tag=>'<span>#'+escapeHTML(tag)+'</span>').join('') +'</div>'+
        '</aside>'+
      '</div>'+
    '</div>';
  openModal(markup);
  const panel=$('.modal-panel');
  if(panel)panel.classList.add('ga-art-modal-panel');
  const artBackdrop=$('#modalBackdrop');
  if(artBackdrop)artBackdrop.classList.add('ga-art-fullscreen-backdrop');
  const root=$('#modalContent .ga-art-detail');
  if(!root)return;
  const image=root.querySelector('[data-art-main-preview]');
  const imageFallback=root.querySelector('[data-art-image-fallback]');
  const panorama=root.querySelector('[data-art-panorama]');
  image?.addEventListener('error',()=>{
    if(runtime.items[runtime.index]?.artViewerMode==='panorama')return;
    image.hidden=true;
    if(imageFallback)imageFallback.hidden=false;
  });
  image?.addEventListener('load',()=>{
    if(runtime.items[runtime.index]?.artViewerMode==='panorama'){
      image.hidden=true;
      return;
    }
    if(imageFallback)imageFallback.hidden=true;
    image.hidden=false;
  });
  const title=root.querySelector('[data-art-title]');
  const description=root.querySelector('[data-art-description]');
  const format=root.querySelector('[data-art-format]');
  const resolution=root.querySelector('[data-art-resolution]');
  const creator=root.querySelector('[data-art-creator]');
  const creatorLink=root.querySelector('[data-art-creator-link]');
  const tags=root.querySelector('[data-art-tags]');
  const license=root.querySelector('[data-art-license]');
  const hdrDownloads=root.querySelector('.ga-art-hdr-downloads');
  const polyDownloads=root.querySelectorAll('[data-art-polyhaven-download]');
  const polySource=root.querySelector('[data-art-polyhaven-source]');
  const polyTitle=root.querySelector('[data-art-polyhaven-title]');
  const polyNote=root.querySelector('[data-art-polyhaven-note]');
  const sourceTag=root.querySelector('[data-art-source-tag]');
  const stageLabel=root.querySelector('[data-art-stage-label]');
  const renderSlide=()=>{
    const current=runtime.items[runtime.index];
    const hdr=current.artViewerMode==='panorama';
    if(hdr){
      image.hidden=true;panorama.hidden=false;
      if(!runtime.panoramaAsset||runtime.panoramaAsset.id!==current.id){
        geneArtDisposePanorama(runtime);
        runtime.panoramaAsset=current;
        geneArtInitArtPanorama(current,panorama,runtime);
      }
    } else {
      if(runtime.panoramaAsset)geneArtDisposePanorama(runtime);
      panorama.hidden=true;image.hidden=false;
      if(imageFallback)imageFallback.hidden=true;
      image.alt=current.name+' preview';
      image.src=geneArtResolveAssetUrl(current.image);
    }
    title.textContent=current.name;
    description.textContent=current.description||'';
    format.textContent=current.polyhavenType==='hdri'?'Environment image · 32-bit HDR · 1K / 2K':current.polyhavenType==='texture'?'PBR texture · 1K / 2K diffuse maps':current.hdrDownloads?'WebP 360° panorama · original 1K / 2K HDR ZIP':(current.wallpaperSource?'Full-resolution wallpaper · PNG / JPG / WebP':'WebP · PNG export · ConvertHub');
    resolution.textContent=(current.panoramaWidth||current.imageWidth)?(current.panoramaWidth||current.imageWidth)+' × '+(current.panoramaHeight||current.imageHeight):'Image dimensions unavailable';
    creator.textContent=current.creatorName||'ZGene Network Studio';
    if(creatorLink){creatorLink.hidden=!current.creatorUrl;if(current.creatorUrl)creatorLink.href=current.creatorUrl;}
    tags.innerHTML=(current.tags||[]).slice(0,8).map(tag=>'<span>#'+escapeHTML(tag)+'</span>').join('');
    if(license)license.textContent=current.license||'GeneArt Network Studio';const fileSize=root.querySelector('[data-art-file-size]');if(fileSize)fileSize.textContent=current.fileSize||'Not supplied';const wallpaperUse=root.querySelector('[data-art-wallpaper-use]');if(wallpaperUse)wallpaperUse.textContent=current.wallpaperUse||'Artwork preview';
    if(sourceTag)sourceTag.textContent=current.polyhavenType?'POLY HAVEN / CC0 LIBRARY':(current.subcategories&&current.subcategories[0]==='HDR Images'?'ZGENE NETWORK STUDIO / HDR ENVIRONMENT':'ZGENE NETWORK STUDIO / LIBRARY ART');
    polyDownloads.forEach(link=>{
      const resolution=link.dataset.artPolyhavenDownload;
      const url=current.polyhavenDownloads&&current.polyhavenDownloads[resolution];
      link.hidden=!url;
      if(url){link.href=url;link.download=current.polyhavenType==='hdri'?current.polyhavenId+'_'+resolution+'.hdr':current.polyhavenId+'_diff_'+resolution+'.jpg';link.textContent=current.polyhavenType==='hdri'?'↓ DOWNLOAD '+resolution.toUpperCase()+' HDR':'↓ '+resolution.toUpperCase()+' DIFFUSE MAP';}
      else link.removeAttribute('href');
    });
    if(polySource){polySource.hidden=!current.polyhavenPage;if(current.polyhavenPage)polySource.href=current.polyhavenPage;}
    if(polyTitle)polyTitle.textContent=current.polyhavenType==='texture'?'DOWNLOAD PBR TEXTURE MAPS':'DOWNLOAD ENVIRONMENT IMAGE';
    if(polyNote)polyNote.textContent=current.polyhavenType==='texture'?'The 1K and 2K buttons download the diffuse map directly. Open the source page for normal, roughness, ambient-occlusion and displacement maps.':'Download the original 32-bit Radiance HDR environment at 1K or 2K. Source and CC0 details are available on Poly Haven.';
    if(hdrDownloads){
      const options=current.hdrDownloads||[];
      ['1k','2k'].forEach(resolution=>{
        const link=hdrDownloads.querySelector('[data-art-hdr-download="'+resolution+'"]');
        const option=options.find(item=>item.resolution===resolution);
        if(link){link.hidden=!option;if(option){link.href=geneArtResolveAssetUrl(option.url);link.download=option.filename||('geneart-hdri-'+resolution+'.zip');}}
      });
      hdrDownloads.hidden=options.length!==2;
    }
    const stage=root.querySelector('[data-art-stage]');
    if(stage)stage.classList.toggle('is-painting-frame',current.artViewerMode==='slideshow');
    stageLabel.textContent=hdr?(runtime.panoramaViewMode==='inside'?'360° ENVIRONMENT / INSIDE SPHERE':'360° ENVIRONMENT / OUTSIDE SPHERE'):current.polyhavenType==='hdri'?'REAL ENVIRONMENT IMAGE / POLY HAVEN':current.polyhavenType==='texture'?'SCANNED PBR MATERIAL / POLY HAVEN':current.artViewerMode==='slideshow'?'FRAMED PAINTING / GALLERY VIEW':'DIGITAL IMAGE / FULL PREVIEW';
    root.querySelectorAll('[data-art-select]').forEach((button,index)=>{
      const active=index===runtime.index;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));
    });
  };
  const step=delta=>{runtime.index=(runtime.index+delta+runtime.items.length)%runtime.items.length;renderSlide();};
  const stopSlideshow=()=>{
    if(runtime.slideshowTimer)window.clearInterval(runtime.slideshowTimer);
    runtime.slideshowTimer=null;
    const play=root.querySelector('[data-art-slideshow]');
    if(play)play.textContent='▶ START SLIDESHOW';
  };
  const startSlideshow=()=>{
    if(runtime.slideshowTimer){stopSlideshow();return;}
    const play=root.querySelector('[data-art-slideshow]');
    if(play)play.textContent='Ⅱ PAUSE SLIDESHOW';
    runtime.slideshowTimer=window.setInterval(()=>step(1),3500);
  };
  const downloadArtAsset=async(current,button)=>{
    const ext=button.dataset.artDownload;
    const mime={png:'image/png',jpg:'image/jpeg',webp:'image/webp'}[ext];
    const original=button.textContent;button.disabled=true;button.textContent='PREPARING…';
    try{
      let width=Number(current.panoramaWidth||current.imageWidth)||0,height=Number(current.panoramaHeight||current.imageHeight)||0;
      const canvas=document.createElement('canvas');
      if(current.hdrUrl&&runtime.renderer){
        width=runtime.renderer.domElement.width;height=runtime.renderer.domElement.height;
        canvas.width=width;canvas.height=height;
        canvas.getContext('2d').drawImage(runtime.renderer.domElement,0,0);
      } else {
        const img=new Image();img.crossOrigin='anonymous';img.src=geneArtResolveAssetUrl(current.wallpaperSource||current.panoramaImage||current.image);await img.decode();
        width=width||img.naturalWidth||img.width||2048;height=height||img.naturalHeight||img.height||1152;
        canvas.width=width;canvas.height=height;
        const ctx=canvas.getContext('2d');
        if(ext==='jpg'){ctx.fillStyle='#08120d';ctx.fillRect(0,0,width,height);}
        ctx.drawImage(img,0,0,width,height);
      }
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,mime,.94));
      if(!blob)throw new Error('This browser could not export that image format.');
      const url=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=url;link.download=current.id+'.'+ext;document.body.appendChild(link);link.click();link.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),30000);
      button.textContent='✓ READY';window.setTimeout(()=>{if(button.isConnected)button.textContent=original;},1400);
    }catch(error){showToast(error.message||'The artwork could not be exported.');button.textContent=original;}
    finally{button.disabled=false;}
  };
  root.addEventListener('click',async event=>{
    const panoramaMode=event.target.closest('[data-art-panorama-view]');
    if(panoramaMode){runtime.setPanoramaView?.(panoramaMode.dataset.artPanoramaView);return;}
    const stepButton=event.target.closest('[data-art-step]');
    if(stepButton){step(Number(stepButton.dataset.artStep)||0);return;}
    const selectButton=event.target.closest('[data-art-select]');
    if(selectButton){runtime.index=Number(selectButton.dataset.artSelect)||0;stopSlideshow();renderSlide();return;}
    if(event.target.closest('[data-art-slideshow]')){startSlideshow();return;}
    if(event.target.closest('[data-art-fullscreen]')){
      const stage=root.querySelector('[data-art-stage]');
      if(document.fullscreenElement) {
        document.exitFullscreen?.();
      } else if(stage && typeof stage.requestFullscreen==='function') {
        stage.requestFullscreen().catch(()=>showToast('Fullscreen is not available in this browser.'));
      } else {
        showToast('Fullscreen is not available in this browser.');
      }
      return;
    }
    const downloadButton=event.target.closest('[data-art-download]');
    if(downloadButton){await downloadArtAsset(runtime.items[runtime.index],downloadButton);return;}
    if(event.target.closest('[data-art-convert]')){
      const current=runtime.items[runtime.index];
      try{
        const converterUrl=new URL('converthub/tools/image.html',window.location.href);
        const sourceUrl=new URL(current.image,window.location.href);
        converterUrl.searchParams.set('source',sourceUrl.href);
        converterUrl.searchParams.set('filename',(current.id||'geneart-artwork')+'.'+(sourceUrl.pathname.split('.').pop()||'svg'));
        window.location.href=converterUrl.href;
      }catch(error){showToast('Could not open ConvertHub for this artwork.');}
      return;
    }
  });
  renderSlide();
  const keyHandler=event=>{
    if(!$('#modalBackdrop')||$('#modalBackdrop').hidden)return;
    if(event.key==='ArrowLeft')step(-1);
    if(event.key==='ArrowRight')step(1);
  };
  runtime.keyHandler=keyHandler;
  document.addEventListener('keydown',keyHandler);
}

function showAsset(id) {
  const asset = ASSETS.find(item => item && item.id === id);
  if (!asset) return;
  if (asset.category === "Textures & Materials") { showMaterialAsset(asset); return; }
  if (asset.category === "VRoid / VRM") { showVRMAsset(asset); return; }
  if (asset.category === "3D Models" && (asset.modelViewer === "drive-gltf" || asset.modelViewer === "usdz")) { show3DModelAsset(asset); return; }
  if (asset.category === "Apps & Games") { showAppGameAsset(asset); return; }
  if (asset.category === "Audio") {
    if (isGeneArtLongAudio(asset)) showAudioAsset(asset);
    else showAudioPack(getGeneArtShortAudioAssets(), asset.id);
    return;
  }
  if (asset.category === "Tools") { showToolAsset(asset); return; }
  if (asset.category === "VFX") { showGeneArtVFXAsset(asset); return; }
  if (asset.category === "Art") {
    try {
      showGeneArtArtAsset(asset);
    } catch (error) {
      console.error('GeneArt Art preview failed to open:', error);
      showToast('The artwork preview could not open. Please refresh and try again.');
    }
    return;
  }
  if (asset.category === "Animation") { showAnimationAsset(asset); return; }

  const saved = state.saved.includes(asset.id);
  const platforms = (Array.isArray(asset.platforms) ? asset.platforms : []).map(platformMarkup).join("");
  const tags = (Array.isArray(asset.tags) ? asset.tags : []).map(tag => '<span class="detail-tag">#' + escapeHTML(tag) + '</span>').join("");
  const previewCandidates = [
    asset.image,
    ...(Array.isArray(asset.previewImages) ? asset.previewImages : []),
    ...(Array.isArray(asset.screenshots) ? asset.screenshots : []),
    ...(Array.isArray(asset.gallery) ? asset.gallery : [])
  ].map(item => typeof item === "string" ? item : (item && (item.src || item.url || item.image)) || "").filter(Boolean);
  const previewImages = Array.from(new Set(previewCandidates)).slice(0, 8);
  const firstPreview = previewImages[0] || asset.image || "";
  const previewCount = String(previewImages.length || 1).padStart(2, "0");
  const previewThumbs = previewImages.length > 1
    ? '<div class="ga-asset-gallery" role="group" aria-label="Asset preview images">' +
      previewImages.map((src,index) => '<button class="ga-asset-gallery-thumb' + (index === 0 ? " is-active" : "") + '" type="button" data-ga-preview-thumb="' + index + '" aria-label="Show preview image ' + (index + 1) + '" aria-pressed="' + (index === 0 ? "true" : "false") + '"><img src="' + escapeHTML(src) + '" alt="" loading="lazy" decoding="async"><span>0' + (index + 1) + '</span></button>').join("") +
      "</div>"
    : '<div class="ga-asset-gallery-note"><span>GENEART PREVIEW</span><span>ORIGINAL ASSET IMAGE</span></div>';

  let markup = '<div class="asset-detail-page">';
  markup += '<div class="detail-topline"><div class="ga-asset-top-ident"><span>GENEART / ASSET LIBRARY</span><span class="ga-asset-top-category">' + escapeHTML(String(asset.category || "ASSET").toUpperCase()) + '</span></div><button class="ga-asset-top-close" type="button" data-modal-close aria-label="Close asset details">CLOSE <b>×</b></button></div>';
  markup += '<div class="detail-hero-grid" id="gaAssetOverview"><div class="ga-asset-preview-column">';
  markup += '<div class="detail-visual ga-asset-main-preview" data-ga-asset-preview>';
  markup += '<div class="ga-asset-preview-toolbar"><span><i></i> LIVE ASSET PREVIEW</span><span data-ga-preview-count>01 / ' + previewCount + '</span></div>';
  markup += '<img data-ga-preview-main src="' + escapeHTML(firstPreview) + '" alt="' + escapeHTML(asset.name) + ' preview" onerror="this.alt=\'Preview unavailable\';this.style.opacity=\'.2\'">';
  markup += '<span class="detail-visual-shine"></span><span class="detail-visual-label">GENEART / ' + escapeHTML(String(asset.type || "ASSET").toUpperCase()) + '</span>';
  markup += '<div class="ga-asset-preview-stepper"><button type="button" data-ga-preview-step="prev" aria-label="Previous preview" title="Previous preview">‹</button><button type="button" data-ga-preview-step="next" aria-label="Next preview" title="Next preview">›</button></div><div class="ga-asset-preview-controls"><button type="button" data-ga-preview-zoom="out" aria-label="Zoom out" title="Zoom out">−</button><button type="button" data-ga-preview-zoom="reset" aria-label="Reset zoom" title="Reset zoom">100%</button><button type="button" data-ga-preview-zoom="in" aria-label="Zoom in" title="Zoom in">＋</button><button type="button" data-ga-preview-fit title="Toggle fit and fill">FIT</button><button type="button" class="ga-asset-expand-button" data-ga-preview-expand>OPEN FULL PREVIEW ↗</button></div>';
  markup += '</div>' + previewThumbs + '</div>';
  markup += '<div class="detail-heading"><div class="detail-category-line">' + escapeHTML(asset.category || "Digital asset") + ' <span>·</span> ' + escapeHTML(String(asset.type || "ASSET").toUpperCase()) + '</div>';
  markup += '<h2 id="modalTitle">' + escapeHTML(asset.name) + '</h2><div class="detail-price-line"><strong class="free">FREE RESOURCE</strong><span>AVAILABLE TO EVERYONE</span></div>';
  markup += '<p class="detail-description">' + escapeHTML(asset.description || "Explore this GeneArt digital resource and its available details.") + '</p>';
  markup += '<div class="ga-asset-quick-facts"><span><i>✓</i> Preview available</span><span><i>◇</i> ' + escapeHTML(asset.format || "Digital file") + '</span><span><i>↓</i> ' + (Array.isArray(asset.uiComponents) ? '3 download formats' : (Array.isArray(asset.downloads) && asset.downloads.length ? asset.downloads.length + " download options" : "Details and preview")) + '</span></div>';
  markup += '<div class="detail-heading-actions"><button class="button button-dark" type="button" data-modal-save="' + escapeHTML(asset.id) + '">' + (saved ? "♥ Saved to library" : "♡ Save to library") + '</button><button class="ga-asset-share-button" type="button" data-ga-share-asset>SHARE ASSET ↗</button><button class="ga-asset-copy-link" type="button" data-ga-copy-asset-link>COPY LINK</button><button class="ga-asset-copy-details" type="button" data-ga-copy-details>COPY DETAILS</button><span class="detail-live-note"><i></i> PREVIEW AVAILABLE</span></div><div class="detail-download-panel ga-hero-download-panel" id="gaAssetDownloads"><div class="ga-hero-download-heading">DOWNLOAD OPTIONS <span>FILES &amp; FORMATS</span></div>' + downloadMarkup(asset) + '</div></div></div>';
  markup += '<nav class="ga-asset-section-nav" aria-label="Asset details sections"><button type="button" class="is-active" data-ga-detail-jump="gaAssetOverview">Overview</button><button type="button" data-ga-detail-jump="gaAssetSpecs">Specifications</button><button type="button" data-ga-detail-jump="gaAssetCompatibility">Compatibility</button><button type="button" data-ga-detail-jump="gaAssetCreator">Creator &amp; License</button><button type="button" data-ga-detail-jump="gaAssetDownloads">Downloads</button><button type="button" data-ga-detail-jump="gaAssetRelated">Related assets</button></nav>';
  markup += '<div class="detail-section-heading" id="gaAssetSpecs"><span>01 / SPECIFICATIONS</span><i></i></div><div class="detail-spec-grid">';
  markup += '<div><small>CATEGORY</small><strong>' + escapeHTML(asset.category || "—") + '</strong></div><div><small>FILE FORMAT</small><strong>' + escapeHTML(asset.format || "Not supplied") + '</strong></div><div><small>FILE SIZE</small><strong>' + escapeHTML(asset.fileSize || "Not supplied") + '</strong></div>';
  markup += '<div><small>LICENSE</small><div class="ga-license-value"><strong>' + escapeHTML(asset.license || "Not supplied") + '</strong><button class="ga-license-copy" type="button" data-copy-license="' + escapeHTML(getAssetAttribution(asset)) + '" aria-label="Copy license" title="Copy license">COPY</button></div></div>';
  markup += '<div><small>RELEASE DATE</small><strong>' + escapeHTML(asset.date || "Not supplied") + '</strong></div><div><small>ASSET ID</small><strong class="ga-asset-id-value">' + escapeHTML(asset.id) + '</strong></div></div>';
  markup += '<div class="detail-section-heading" id="gaAssetCompatibility"><span>02 / PLATFORMS & COMPATIBILITY</span><i></i></div>';
  markup += '<p class="detail-section-note">' + (asset.compatibility ? escapeHTML(asset.compatibility) : "Platform tags are provided as listing guidance. Verify exact support and version requirements before publishing.") + '</p><div class="platform-list">' + platforms + '</div>';
  markup += '<div class="detail-section-heading" id="gaAssetCreator"><span>03 / CREATOR &amp; USAGE</span><i></i></div>';
  const creatorName = String(asset.creatorName || asset.creator || asset.author || "").trim();
  const creatorUrl = safeDownloadURL(asset.creatorUrl);
  const creatorOrigin = creatorOriginBadgeMarkup(asset);
  const licenseName = String(asset.license || asset.licence || "").trim();
  const licenseNeedsReview = !licenseName || /demo|not supplied|not yet assigned|see model-specific/i.test(licenseName);
  const creatorVersion = [asset.assetVersion, asset.updatedDate].filter(Boolean).map(value => escapeHTML(value)).join(" · ");
  markup += '<div class="ga-asset-owner-grid"><article class="ga-asset-owner-card"><div class="ga-asset-owner-icon">✦</div><div class="ga-asset-owner-copy"><small>CREATED BY</small><strong>' + escapeHTML(creatorName || "Creator details not supplied") + '</strong><p>' + (creatorName ? "Creator attribution provided with this listing." : "A creator name has not been added to this listing yet.") + '</p>' + (creatorOrigin ? '<div class="ga-asset-origin-line">' + creatorOrigin + '</div>' : '') + (creatorUrl ? '<a class="ga-asset-creator-link" href="' + escapeHTML(creatorUrl) + '" target="_blank" rel="noopener noreferrer">VISIT CREATOR PAGE ↗</a>' : '') + '</div></article><article class="ga-asset-owner-card ga-asset-license-card"><div class="ga-asset-owner-icon">◇</div><div class="ga-asset-owner-copy"><small>LICENSE &amp; USAGE</small><strong>' + escapeHTML(licenseName || "License not supplied") + '</strong><span class="ga-asset-license-status ' + (licenseNeedsReview ? 'is-review' : 'is-listed') + '">' + (licenseNeedsReview ? 'REVIEW TERMS' : 'LICENSE LISTED') + '</span><p>' + (licenseNeedsReview ? "Confirm the original license and permissions with the creator before using or redistributing this asset." : "Review the license’s original terms before redistribution or commercial use.") + '</p><button class="ga-asset-attribution-copy" type="button" data-copy-license="' + escapeHTML(getAssetAttribution(asset)) + '" title="Copy asset name, creator and license">COPY ATTRIBUTION</button></div></article>' + (creatorVersion ? '<article class="ga-asset-owner-card ga-asset-release-card"><div class="ga-asset-owner-icon">⌁</div><div class="ga-asset-owner-copy"><small>RELEASE INFORMATION</small><strong>' + creatorVersion + '</strong><p>Version and update information supplied by the listing.</p></div></article>' : '') + '</div>';
  markup += '<div class="detail-section-heading" id="gaAssetTags"><span>03 / TAGS</span><i></i></div><div class="detail-tags">' + (tags || '<span class="detail-tag">#GeneArt</span>') + '</div>';
  
  markup += '<div id="gaAssetRelated">' + relatedItemsMarkup(asset) + '</div><div class="detail-bottom-actions"><button class="button button-outline" type="button" data-modal-close>Close asset view</button><span>GENEART / DIGITAL ASSET MARKETPLACE</span></div>';
  markup += '<div class="ga-asset-lightbox" data-ga-asset-lightbox hidden role="dialog" aria-modal="true" aria-label="Expanded asset preview"><div class="ga-asset-lightbox-bar"><div><span>GENEART / FULL PREVIEW</span><strong data-ga-lightbox-title>' + escapeHTML(asset.name) + '</strong></div><div class="ga-asset-lightbox-actions"><button type="button" data-ga-preview-zoom="out" aria-label="Zoom out">−</button><button type="button" data-ga-preview-zoom="reset">100%</button><button type="button" data-ga-preview-zoom="in" aria-label="Zoom in">＋</button><button type="button" data-ga-preview-open-file title="Open original image file">↗</button><button type="button" data-ga-preview-close aria-label="Close preview">×</button></div></div><div class="ga-asset-lightbox-stage"><button type="button" class="ga-lightbox-step ga-lightbox-step-prev" data-ga-preview-step="prev" aria-label="Previous image">‹</button><img data-ga-lightbox-image src="' + escapeHTML(firstPreview) + '" alt="' + escapeHTML(asset.name) + ' full preview"><button type="button" class="ga-lightbox-step ga-lightbox-step-next" data-ga-preview-step="next" aria-label="Next image">›</button></div><div class="ga-asset-lightbox-footer"><span data-ga-lightbox-count>IMAGE 01 / ' + previewCount + '</span><span>SCROLL TO ZOOM · ← / → CHANGE IMAGE · ESC CLOSE</span></div></div>';
  markup += '</div>';
  openModal(markup);

  const page = $("#modalContent .asset-detail-page");
  if (!page) return;
  const mainImage = page.querySelector("[data-ga-preview-main]");
  const lightbox = page.querySelector("[data-ga-asset-lightbox]");
  const lightboxImage = page.querySelector("[data-ga-lightbox-image]");
  const zoomButtons = Array.from(page.querySelectorAll("[data-ga-preview-zoom]"));
  const thumbButtons = Array.from(page.querySelectorAll("[data-ga-preview-thumb]"));
  let previewIndex = 0;
  let previewZoom = 1;
  let previewFill = false;

  const applyPreviewZoom = () => {
    const transform = "scale(" + previewZoom + ")";
    [mainImage, lightboxImage].forEach(image => { if (image) image.style.transform = transform; });
    zoomButtons.forEach(button => { if (button.dataset.gaPreviewZoom === "reset") button.textContent = Math.round(previewZoom * 100) + "%"; });
  };
  const showPreview = index => {
    if (!previewImages.length) return;
    previewIndex = (index + previewImages.length) % previewImages.length;
    const src = previewImages[previewIndex];
    if (mainImage) { mainImage.src = src; mainImage.alt = asset.name + " preview " + (previewIndex + 1); }
    if (lightboxImage) { lightboxImage.src = src; lightboxImage.alt = asset.name + " full preview " + (previewIndex + 1); }
    const count = String(previewIndex + 1).padStart(2,"0") + " / " + String(previewImages.length).padStart(2,"0");
    const output = page.querySelector("[data-ga-preview-count]");
    const fullCount = page.querySelector("[data-ga-lightbox-count]");
    if (output) output.textContent = count;
    if (fullCount) fullCount.textContent = "IMAGE " + count;
    thumbButtons.forEach((button,i) => { const active = i === previewIndex; button.classList.toggle("is-active",active); button.setAttribute("aria-pressed",String(active)); });
    previewZoom = 1;
    applyPreviewZoom();
  };
  let previewOpener = null;
  const openPreview = () => { if (!lightbox) return; previewOpener = document.activeElement; showPreview(previewIndex); lightbox.hidden = false; document.body.classList.add("ga-preview-open"); lightbox.querySelector("[data-ga-preview-close]")?.focus({preventScroll:true}); };
  const closePreview = () => { if (!lightbox) return; lightbox.hidden = true; document.body.classList.remove("ga-preview-open"); if (previewOpener && previewOpener.isConnected) previewOpener.focus({preventScroll:true}); previewOpener = null; };

  page.addEventListener("click", async event => {
    const openOriginal = event.target.closest("[data-ga-preview-open-file]");
    if (openOriginal) {
      const sourceImage = previewImages[previewIndex];
      if (sourceImage) window.open(sourceImage, "_blank", "noopener,noreferrer");
      return;
    }
    const step = event.target.closest("[data-ga-preview-step]");
    if (step) { showPreview(previewIndex + (step.dataset.gaPreviewStep === "next" ? 1 : -1)); return; }
    const thumb = event.target.closest("[data-ga-preview-thumb]");
    if (thumb) { showPreview(Number(thumb.dataset.gaPreviewThumb) || 0); return; }
    const zoom = event.target.closest("[data-ga-preview-zoom]");
    if (zoom) {
      const action = zoom.dataset.gaPreviewZoom;
      previewZoom = action === "reset" ? 1 : action === "in" ? Math.min(3,previewZoom + .25) : Math.max(.5,previewZoom - .25);
      applyPreviewZoom(); return;
    }
    if (event.target.closest("[data-ga-preview-fit]")) {
      previewFill = !previewFill;
      if (mainImage) mainImage.classList.toggle("is-fill",previewFill);
      if (lightboxImage) lightboxImage.classList.toggle("is-fill",previewFill);
      const fitButton = page.querySelector("[data-ga-preview-fit]");
      if (fitButton) fitButton.textContent = previewFill ? "FILL" : "FIT";
      previewZoom = 1; applyPreviewZoom(); return;
    }
    if (event.target.closest("[data-ga-preview-expand]") || event.target === mainImage) { openPreview(); return; }
    if (event.target.closest("[data-ga-preview-close]") || event.target.classList.contains("ga-asset-lightbox")) { closePreview(); return; }
    const jump = event.target.closest("[data-ga-detail-jump]");
    if (jump) {
      const target = page.querySelector("#" + jump.dataset.gaDetailJump);
      if (target) target.scrollIntoView({behavior:"smooth",block:"start"});
      page.querySelectorAll("[data-ga-detail-jump]").forEach(button => button.classList.toggle("is-active",button === jump));
      return;
    }
    const share = event.target.closest("[data-ga-share-asset]");
    const copy = event.target.closest("[data-ga-copy-asset-link]");
    if (share || copy) {
      const shareUrl = new URL(window.location.href);
      shareUrl.hash = "asset-" + encodeURIComponent(asset.id);
      const payload = {title:asset.name,text:asset.description || "View this GeneArt asset.",url:shareUrl.toString()};
      try {
        if (share && navigator.share) await navigator.share(payload);
        else {
          if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(shareUrl.toString());
          else {
            const field = document.createElement("textarea");field.value = shareUrl.toString();field.style.position = "fixed";field.style.opacity = "0";document.body.appendChild(field);field.select();
            const copied = document.execCommand("copy");field.remove();if (!copied) throw new Error("Clipboard unavailable");
          }
          const button = share || copy, oldLabel = button.textContent;
          button.textContent = "LINK COPIED ✓";
          window.setTimeout(() => { if (button.isConnected) button.textContent = oldLabel; },1800);
        }
      } catch (error) { if (error && error.name !== "AbortError") showToast("Could not share the link. Use Copy Link instead."); }
    }
  });
  const assetModalPanel = $(".modal-panel");
  const navItems = Array.from(page.querySelectorAll("[data-ga-detail-jump]"));
  const syncActiveSection = () => {
    if (!assetModalPanel || !navItems.length) return;
    const panelTop = assetModalPanel.getBoundingClientRect().top + 115;
    let active = navItems[0];
    navItems.forEach(button => {
      const target = page.querySelector("#" + button.dataset.gaDetailJump);
      if (target && target.getBoundingClientRect().top <= panelTop) active = button;
    });
    navItems.forEach(button => {
      const selected = button === active;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-current", selected ? "location" : "false");
    });
  };
  if (assetModalPanel) assetModalPanel.addEventListener("scroll", syncActiveSection, {passive:true});
  window.requestAnimationFrame(syncActiveSection);

  const copyAssetText = async value => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Clipboard unavailable");
  };
  page.addEventListener("click", async event => {
    const copyDetails = event.target.closest("[data-ga-copy-details]");
    if (!copyDetails) return;
    const shareUrl = new URL(window.location.href);
    shareUrl.hash = "asset-" + encodeURIComponent(asset.id);
    const detailsText = [
      asset.name,
      "Asset ID: " + asset.id,
      "Category: " + (asset.category || "Not supplied"),
      "Format: " + (asset.format || "Not supplied"),
      "File size: " + (asset.fileSize || "Not supplied"),
      "License: " + (asset.license || "Not supplied"),
      "Compatibility: " + (asset.compatibility || "Not supplied"),
      "Creator: " + (asset.creatorName || asset.creator || "Not supplied"),
      "Asset link: " + shareUrl.toString(),
      "",
      asset.description || ""
    ].join("\n");
    try {
      await copyAssetText(detailsText);
      const oldLabel = copyDetails.textContent;
      copyDetails.textContent = "DETAILS COPIED ✓";
      copyDetails.classList.add("is-copied");
      window.setTimeout(() => {
        if (copyDetails.isConnected) {
          copyDetails.textContent = oldLabel;
          copyDetails.classList.remove("is-copied");
        }
      }, 1800);
    } catch (_) {
      showToast("Could not copy asset details on this browser.");
    }
  });
  page.addEventListener("wheel",event=>{
    if (!event.target.closest(".ga-asset-lightbox-stage")) return;
    event.preventDefault();
    previewZoom = Math.max(.5,Math.min(3,previewZoom + (event.deltaY < 0 ? .1 : -.1)));
    applyPreviewZoom();
  },{passive:false});
  const closeOnEscape = event => {
    if (!page.isConnected || !lightbox) return;
    if (event.key === "Escape" && !lightbox.hidden) {
      event.stopPropagation();
      closePreview();
      return;
    }
    if (!lightbox.hidden && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      event.stopPropagation();
      showPreview(previewIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  };
  document.addEventListener("keydown",closeOnEscape);
}
function showSaved() {
  const savedAssets = ASSETS.filter(asset => state.saved.includes(asset.id));
  openModal(`<div class="modal-info"><div class="eyebrow">YOUR PERSONAL SHORTLIST</div><h2 id="modalTitle">Saved assets</h2><p>${savedAssets.length ? 'Your saved assets are collected here on this device.' : 'You have not saved any assets yet. Select the heart on an asset card to add one here.'}</p></div><div class="asset-grid saved-modal-grid">${savedAssets.map(assetCard).join('')}</div>`);
}
function showSupport() {
  openModal(`<div class="support-popup">

    <div class="support-popup-scene" aria-hidden="true">
      <span class="support-orb support-orb-one"></span>
      <span class="support-orb support-orb-two"></span>
      <span class="support-orbit support-orbit-one"></span>
      <span class="support-orbit support-orbit-two"></span>
      <span class="support-grid-lines"></span>
      <span class="support-particle support-particle-one"></span>
      <span class="support-particle support-particle-two"></span>
      <span class="support-particle support-particle-three"></span>
    </div>

    <div class="support-popup-content">

      <div class="support-popup-topline">
        <div class="support-popup-brand">
          <span class="support-popup-mark">GA</span>
          <span>
            <strong>GENEART</strong>
            <small>COMMUNITY / SUPPORT CENTER</small>
          </span>
        </div>

        <span class="support-live-status">
          <i></i> SUPPORT CHANNELS OPEN
        </span>
      </div>

      <div class="support-popup-heading">
        <div class="support-kicker">
          INDEPENDENT STUDIO / COMMUNITY FUNDED
        </div>

        <h2 id="modalTitle">
          HELP BUILD <em>WHAT'S NEXT.</em>
        </h2>

        <p>
          GeneArt is built by a small studio team. Your contribution
          helps us develop and maintain the platform, support hosting,
          improve creator safety and build more useful free resources.
        </p>
      </div>

      <div class="support-impact-strip" aria-label="How your support helps">
        <div class="support-impact-item">
          <span>01</span>
          <strong>Platform &amp; hosting</strong>
          <small>Keep the library available and improving.</small>
        </div>
        <div class="support-impact-item">
          <span>02</span>
          <strong>New free resources</strong>
          <small>Create and curate more useful assets.</small>
        </div>
        <div class="support-impact-item">
          <span>03</span>
          <strong>Safety &amp; maintenance</strong>
          <small>Improve review, licensing and reliability.</small>
        </div>
      </div>

      <div class="support-energy-divider">
        <span></span>
      </div>

      <div class="support-options-heading">
        <span>01 / SELECT A SUPPORT PLATFORM</span>
        <span>SECURE EXTERNAL CHECKOUT</span>
      </div>

      <div class="support-modal-grid">

        <a class="support-link support-link-coffee"
           href="https://buymeacoffee.com/zgenenetworkstudio"
           target="_blank"
           rel="noopener noreferrer">

          <span class="support-link-icon">☕</span>

          <span class="support-link-copy">
            <strong>BUY ME A COFFEE</strong>
            <small>Make a one-time contribution</small>
          </span>

          <span class="support-link-arrow">↗</span>
        </a>

        <a class="support-link support-link-kofi"
           href="https://ko-fi.com/zgenenetwork"
           target="_blank"
           rel="noopener noreferrer">

          <span class="support-link-icon">✦</span>

          <span class="support-link-copy">
            <strong>SUPPORT ON KO-FI</strong>
            <small>Support tools and free resources</small>
          </span>

          <span class="support-link-arrow">↗</span>
        </a>

        <a class="support-link support-link-patreon"
           href="https://www.patreon.com/cw/ZGeneNetworkStudio"
           target="_blank"
           rel="noopener noreferrer">

          <span class="support-link-icon">◈</span>

          <span class="support-link-copy">
            <strong>JOIN ON PATREON</strong>
            <small>Help fund long-term development</small>
          </span>

          <span class="support-link-arrow">↗</span>
        </a>

      </div>

      <div class="support-popup-footer">
        <span>✧ BUILT FOR DIGITAL CREATIVITY</span>
        <span>GENEART / THANK YOU</span>
      </div>

    </div>
  </div>`);
}

function showFeatures() {
  const featureItems = FEATURE_ITEMS;

  const FEATURE_CAPABILITIES = {
 artora:['Image editing and retouching tools','Brush, eraser, lasso and selection tools','Layers, history and canvas controls','Text and typography controls','UI design and component layouts','YouTube thumbnail workspace','Starter templates and creator assets','Signature and decorative badge studio','Background remover workflow','PNG, JPEG and WebP export'],
 converthub:['Image Converter — PNG, JPG, WebP, AVIF and resize','Audio Converter — WAV and MP3','Video Converter — local video to WebM','PDF Tools — images to PDF, merge, split and PNG','Document Converter — TXT, HTML, Markdown and DOCX','Data Converter — CSV, JSON, XML, YAML and TSV','Archive Tools — ZIP, extract and GZIP','3D Model Converter — GLB, OBJ, STL and PLY','2D to 3D — image relief, raised text and STL','Vector & Technical — SVG, GeoJSON, KML and CSV'],
 vibeedit:['Local video, image and audio import','Video, overlay, title and audio timeline tracks','Trim, move, split, duplicate and delete clips','Preview monitor with 16:9, 9:16, 1:1 and 4:3 formats','Text titles, subtitles, font and placement controls','Image crop, fit, scale, position and opacity','Nine visual looks, brightness, contrast and saturation','Basic green-screen colour key','Clip speed, volume, mute and audio fades','Offline-ready local projects and undo / redo','WebM or MP4 export when the browser supports it'],
 '3d-clone-studio':['Import GLB, GLTF, FBX, OBJ, STL, PLY, 3DS, DAE, VRM and USDZ references','Inspect the reference in an interactive 3D viewer','Generate a separate editable geometry variant','Adjust width, height, depth and shape variation','Apply base color, roughness, metalness and glow','Apply and adjust image textures across clone surfaces','Choose all surfaces or a specific mesh','Export the new variant as GLB, OBJ or STL']
};
function renderFeatureCapabilities(item) {
 const features=FEATURE_CAPABILITIES[item.id]||[];
 return `<section class="feature-app-capabilities" aria-label="${escapeHTML(item.name)} features">
  <div class="feature-app-section-heading"><div><span>02 / WHAT'S INCLUDED</span><h4>Features &amp; tools</h4>
   <p>${features.length?'A clear list of currently available tools and workflows.':'Detailed features will be published when this application has a working preview.'}</p></div>
   <small>${features.length?String(features.length).padStart(2,'0')+' FEATURES':'IN DEVELOPMENT'}</small>
  </div>
  ${features.length?'<ul class="feature-app-capability-list">'+features.map((feature,index)=>'<li><span>'+String(index+1).padStart(2,'0')+'</span><strong>'+escapeHTML(feature)+'</strong></li>').join('')+'</ul>':'<div class="feature-app-capability-empty">This listing is reserved for real application screenshots, feature details and a verified download when available.</div>'}
 </section>`;
}

const renderFeatureDetail = item => `
    <section class="feature-app-detail" aria-live="polite">
      <header class="feature-app-identity">
        <div class="feature-app-identity-art ${item.id === 'artora' ? 'artora-feature-identity-mark' : ''}">
          ${item.id === 'artora' ? '<img class="artora-feature-logo" src="assets/features/cards/artora.svg?v=20261212-neon-brand-05" alt="Artora Beta Version logo"><span class="artora-feature-monogram-caption">ARTORA BETA VERSION</span>' : `<img src="${escapeHTML(item.image)}" alt="Feature artwork for ${escapeHTML(item.name)}">`}
        </div>
        <div class="feature-app-identity-copy">
          <span class="feature-app-kicker">FEATURE ${item.number} / GENEART APPLICATION</span>
          <h3>${escapeHTML(item.name)}</h3>
          <p>${escapeHTML(item.detail)}</p>
        </div>
        <span class="feature-app-status"><i></i> ${item.id === 'converthub' ? 'BETA VERSION' : item.id === 'artora' ? 'OPEN IN EDITOR' : item.id === 'vtuber-kit' ? 'BETA VERSION' : item.id === 'vibeedit' ? 'BETA VERSION · BROWSER EDITOR READY' : item.id === '3d-clone-studio' ? 'BROWSER STUDIO READY' : item.id === 'gtv' ? 'BETA VERSION · FREE ON WEB' : 'NOT CONNECTED YET'}</span>
      </header>

      <section class="feature-app-preview-section" aria-label="Application workflow previews">
        <div class="feature-app-section-heading">
          <div>
            <span>01 / TOOL PREVIEWS</span>
            <h4>${item.id === 'artora' ? 'Real screenshots from Artora Beta Version' : item.id === 'vtuber-kit' ? 'VTube Kit interactive studio demo' : item.id === 'vibeedit' ? 'VibeEdit Beta Version video editing studio' : item.id === '3d-clone-studio' ? 'A complete reference-to-variant workflow' : item.id === 'gtv' ? 'GTV Beta Version home page layout' : 'Application screenshots'}</h4>
            <p>${item.id === 'converthub' ? 'A real rendered preview of the current ConvertHub workspace.' : item.id === 'artora' ? 'These images were captured directly from the running Artora Beta Version editor. They show the actual image, UI design, YouTube, template and creator-tool workspaces.' : item.id === 'vtuber-kit' ? 'Explore the new VTube Kit interface demo: avatar controls, expressions and poses, scene presets, browser input setup and recording workflow. The workspace uses a sample 2D avatar for this approval stage.' : item.id === 'vibeedit' ? 'An offline-ready, mobile-responsive multi-track editing foundation with local media import, free project templates, crop/fit controls, chroma key, titles, audio controls, clip timing and browser video export. Long source timelines are supported; long exports depend on device and browser capabilities.' : item.id === '3d-clone-studio' ? 'Import GLB, GLTF, OBJ, FBX, STL, PLY, 3DS or DAE files (including linked .bin and image files), scan the reference, copy exact geometry or make a variation, inspect vertices and topology, adjust materials and proportions, then export GLB, OBJ or STL.' : item.id === 'gtv' ? 'GTV Beta Version is a free web beta for video sharing and discovery, with creator subscriptions, Shorts and video playback.' : 'These spaces are reserved for real screenshots from the tools we build.'}</p>
          </div>
          <small>${item.id === 'converthub' ? '10 STUDIOS / LIVE PREVIEW' : item.id === 'artora' ? '10 REAL WORKSPACE CAPTURES' : item.id === 'vtuber-kit' ? 'INTERACTIVE WORKSPACE / DEMO' : item.id === 'vibeedit' ? 'VIDEO EDITOR / STARTER PRESETS' : item.id === '3d-clone-studio' ? 'IMPORT / SCAN / TOPOLOGY / MATERIALS / EXPORT' : item.id === 'gtv' ? 'BETA VERSION · FREE ON WEB · HOME / SHORTS / CREATOR LIBRARY' : 'PREVIEW IMAGES COMING SOON'}</small>
        </div>
        ${item.id === 'converthub' ? `
        <div class="feature-app-preview-grid feature-app-preview-grid-live">
          <figure class="feature-app-preview-shot">
            <img src="assets/features/screenshots/converthub-home.webp" alt="ConvertHub workspace preview showing its conversion studios" loading="lazy" decoding="async">
            <figcaption><strong>ConvertHub workspace</strong><span>10 conversion studios</span></figcaption>
          </figure>
        </div>` : item.id === 'artora' ? `
        <section class="artora-access-panel artora-visual-panel" aria-label="Actual Artora Beta Version application screenshots">
  <div class="artora-visual-gallery">
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-image-workspace.png" alt="Actual Artora Beta Version image editor with canvas, toolbar, layers and properties" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">01</span><span class="artora-visual-copy"><strong>Image editor</strong><small>Canvas, tools, layers and properties</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-background-remover.png" alt="Actual Artora Beta Version Background Remover showing source image and transparent cutout" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">02</span><span class="artora-visual-copy"><strong>Background Remover</strong><small>Original and transparent result preview</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-template-library.png" alt="Actual Artora Beta Version template library and starter designs" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">03</span><span class="artora-visual-copy"><strong>Template library</strong><small>Browse ready-to-edit starter layouts</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-template-on-canvas.png" alt="Actual Artora Beta Version editor with a selected editable design template" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">04</span><span class="artora-visual-copy"><strong>Editable templates</strong><small>Open a design and continue editing on canvas</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-ui-design-workspace.png" alt="Actual Artora Beta Version UI Design workspace with component library" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">05</span><span class="artora-visual-copy"><strong>UI Design workspace</strong><small>Interface canvas and component palette</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-ui-template-library.png" alt="Actual Artora Beta Version UI template collection" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">06</span><span class="artora-visual-copy"><strong>UI templates</strong><small>Dashboard, mobile app, login and web layouts</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-youtube-workspace.png" alt="Actual Artora Beta Version YouTube thumbnail design workspace" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">07</span><span class="artora-visual-copy"><strong>YouTube workspace</strong><small>Thumbnail canvas and editing controls</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-youtube-template-library.png" alt="Actual Artora Beta Version YouTube thumbnail template collection" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">08</span><span class="artora-visual-copy"><strong>YouTube templates</strong><small>Gaming, tutorial, vlog and review layouts</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-signature-studio.png" alt="Actual Artora Beta Version Signature Studio with transparent drawing canvas" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">09</span><span class="artora-visual-copy"><strong>Signature Studio</strong><small>Draw or type a signature for your artwork</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
    <figure class="artora-visual-card">
      <div class="artora-visual-image"><img src="assets/features/screenshots/real/artora-tick-library.png" alt="Actual Artora Beta Version Tick and Badge Library" loading="lazy" decoding="async"></div>
      <figcaption class="artora-visual-caption"><span class="artora-visual-mark" aria-hidden="true">10</span><span class="artora-visual-copy"><strong>Tick &amp; Badge Library</strong><small>Decorative creator marks and custom badges</small></span><span class="artora-visual-arrow" aria-hidden="true">↗</span></figcaption>
    </figure>
  </div>
</section>
` : item.id === 'vibeedit' ? `
        <div class="feature-app-preview-grid feature-app-preview-grid-live vibeedit-feature-gallery">
          <figure class="feature-app-preview-shot vibeedit-preview-card">
            <img src="assets/features/screenshots/vibeedit-workspace-v2.svg" alt="VibeEdit Beta Version video editing workspace showing media bin, large program monitor, editable timeline tracks and properties inspector" loading="lazy" decoding="async" width="1200" height="675">
            <figcaption><strong>01 · EDITOR WORKSPACE</strong><span>Import media · Preview · Multi-track timeline · Properties</span></figcaption>
          </figure>
          <figure class="feature-app-preview-shot vibeedit-preview-card">
            <img src="assets/features/screenshots/vibeedit-crop-colour.svg" alt="VibeEdit Beta Version crop and colour tools with seven aspect ratios, a visible crop frame, image background choices, filters and adjustment sliders" loading="lazy" decoding="async" width="1200" height="675">
            <figcaption><strong>02 · CROP &amp; COLOUR</strong><span>7 crop ratios · Platform formats · Filters · Adjustable colour</span></figcaption>
          </figure>
          <figure class="feature-app-preview-shot vibeedit-preview-card">
            <img src="assets/features/screenshots/vibeedit-creator-tools.svg" alt="VibeEdit Beta Version creator tools showing animated text styles, creator stickers, emoji graphics, particle effects, audio trimming and transitions" loading="lazy" decoding="async" width="1200" height="675">
            <figcaption><strong>03 · CREATOR TOOLKIT</strong><span>Animated text · Stickers · Particle FX · Audio · Transitions</span></figcaption>
          </figure>
        </div>` : item.id === '3d-clone-studio' ? `
        <div class="feature-app-preview-grid feature-app-preview-grid-live feature-app-preview-grid-3d" aria-label="3D Clone Studio feature previews">
          <figure class="feature-app-preview-shot">
            <img src="assets/features/screenshots/3d-clone-studio/reference-scan.svg" alt="3D Clone Studio reference import with cyan surface scanning animation and exact clone comparison" loading="lazy" decoding="async" width="1600" height="900">
            <figcaption><strong>01 · REFERENCE IMPORT & SCAN</strong><span>Multi-format models · linked glTF files · animated surface scan · exact clone</span></figcaption>
          </figure>
          <figure class="feature-app-preview-shot">
            <img src="assets/features/screenshots/3d-clone-studio/topology-study.svg" alt="Topology study preview with wireframe, vertex points, geometry attributes and vertex coordinate CSV export" loading="lazy" decoding="async" width="1600" height="900">
            <figcaption><strong>02 · TOPOLOGY & VERTEX STUDY</strong><span>Inspect mesh points · face connectivity · wireframe · coordinate CSV</span></figcaption>
          </figure>
          <figure class="feature-app-preview-shot">
            <img src="assets/features/screenshots/3d-clone-studio/material-inspector.svg" alt="Live material inspector with color presets, roughness, metalness and shape controls beside the 3D model" loading="lazy" decoding="async" width="1600" height="900">
            <figcaption><strong>03 · LIVE MATERIAL & SHAPE</strong><span>Color presets · roughness · metalness · width, height and depth</span></figcaption>
          </figure>
          <figure class="feature-app-preview-shot">
            <img src="assets/features/screenshots/3d-clone-studio/export-formats.svg" alt="Clone verification and export preview showing exact match and GLB OBJ STL and vertex CSV formats" loading="lazy" decoding="async" width="1600" height="900">
            <figcaption><strong>04 · VERIFY & EXPORT</strong><span>Geometry match verification · GLB · OBJ · STL · vertex CSV</span></figcaption>
          </figure>
        </div>` : item.id === 'gtv' ? `
        <div class="feature-app-capability-empty">GTV Beta Version preview. The free web beta includes a test video feed, Shorts, creator subscriptions, creator profiles and video detail pages.</div>` : `
        <div class="feature-app-preview-grid">
          <div class="feature-app-preview-slot">
            <span class="feature-app-preview-index">PREVIEW 01</span>
            <span class="feature-app-preview-plus" aria-hidden="true">+</span>
            <strong>Tool image space</strong>
            <small>Real screenshot to be added</small>
          </div>
          <div class="feature-app-preview-slot">
            <span class="feature-app-preview-index">PREVIEW 02</span>
            <span class="feature-app-preview-plus" aria-hidden="true">+</span>
            <strong>Tool image space</strong>
            <small>Real screenshot to be added</small>
          </div>
          <div class="feature-app-preview-slot">
            <span class="feature-app-preview-index">PREVIEW 03</span>
            <span class="feature-app-preview-plus" aria-hidden="true">+</span>
            <strong>Tool image space</strong>
            <small>Real screenshot to be added</small>
          </div>
        </div>`}
      </section>

      ${item.id === 'gtv' ? '' : renderFeatureCapabilities(item)}
      <section class="feature-app-bottom">
        <div class="feature-app-about">
          <span>03 / INFORMATION</span>
          <h4>About ${escapeHTML(item.name)}</h4>
          <p>${escapeHTML(item.detail)}</p>
          <small>${item.id === 'artora' ? 'Artora Beta Version is GeneArt’s full-screen image and creator-design workspace. The standard editor interface includes Move, rectangular and elliptical selection, Lasso, Brush, Eraser, Pencil, Line, Ellipse, Gradient, Magic Wand, Fill, Colour Picker, Clone Stamp, Recolour, Crop, Text, Image Insert and Zoom tools. The workspace provides page tabs, Layers, History, colour controls, font family/size/weight/style settings, image-adjustment and effects menus, and PNG/JPEG/WebP export controls. Separate modes provide UI Design and YouTube thumbnail workspaces. Creator features include original starter templates, a UI component palette, drawn or typed Signature Studio, and a decorative Tick & Badge Library. The Background Remover workflow includes upload, original/result preview, edge-softness adjustment, transparent PNG download and Edit in Artora Beta Version.' : item.id === 'vtuber-kit' ? 'VTube Kit is currently an interactive browser UI demo. It includes a built-in 2D sample avatar, image import, expression and pose preview presets, four scene templates, background and canvas controls, browser camera and screen-sharing previews, PNG snapshot export, WebM canvas recording, and local browser setup saving. The current sample pose and expression controls are visual presets only. Full 3D VRM loading, live facial tracking, skeletal animation, microphone audio mixing, direct OBS control and streaming platform connections are not included in this demo.' : item.id === 'vibeedit' ? 'VibeEdit Beta Version is a free, offline-ready editing foundation with separate video, overlay, text and audio tracks; local media import; six built-in starter templates; landscape, portrait, square and 4:3 formats; crop/fit, scale and position controls; colour adjustments; a basic green-screen key; text titles; clip speed, fades, volume and mute; local project storage; and browser video export. The timeline does not impose a 30-minute cap. Long exports are rendered in real time and depend on device memory, codecs and browser file-writing support. Advanced keyframe animation, motion tracking, AI background removal, auto captions, professional colour grading, collaboration and guaranteed cross-device 4K export are not implemented yet.' : item.id === '3d-clone-studio' ? '3D Clone Studio is a browser-based reference and material workspace. It imports common formats including GLB, GLTF, FBX, OBJ, STL, PLY, 3DS, DAE, VRM and USDZ, displays the reference, creates a separate mesh and geometry variant, and provides proportion controls, per-surface or all-surface material editing, image-texture adjustments and GLB/OBJ/STL export. The current version performs local geometry variation and material editing; it is not yet a trained AI system that reconstructs unseen geometry or invents an entirely new character from prompts. Image-texture placement works best on models with UV maps.' : item.id === 'gtv' ? 'GTV Beta Version is GeneArt’s free-to-try web video discovery beta. It includes creator registration, browser-local G-Codes, creator profiles, platform links, video and Shorts submissions, subscriptions, a category-filtered feed, a video detail player, same-creator libraries and related videos. Creator records and subscriptions are currently browser-local, and playback depends on third-party embed availability.' : 'Further information will be added from the actual application as it is developed. No unbuilt tools or capabilities are shown here.'}</small>
        </div>

        <div class="feature-app-actions">
          ${item.id === 'converthub' ? '<button class="feature-app-use" type="button" data-launch-converthub>Use Now <span aria-hidden="true">↗</span></button>' : item.id === 'artora' ? '<a class="feature-app-use" href="/artora/" data-launch-artora>Open Artora Beta Version <span aria-hidden="true">↗</span></a>' : item.id === 'vtuber-kit' ? '<a class="feature-app-use" href="vtuber-kit/index.html" target="_blank" rel="noopener noreferrer" aria-label="Open VTube Kit studio demo in a new tab">Open Editor <span aria-hidden="true">↗</span></a>' : item.id === 'vibeedit' ? '<a class="feature-app-use" href="vibeedit/index.html" target="_blank" rel="noopener noreferrer" aria-label="Open VibeEdit Beta Version video editor in a new tab">Open VibeEdit Beta Version <span aria-hidden="true">↗</span></a>' : item.id === '3d-clone-studio' ? '<a class="feature-app-use" href="3d-clone-studio/index.html">Open 3D Clone Studio <span aria-hidden="true">↗</span></a>' : item.id === 'gtv' ? '<a class="feature-app-use" href="gtv/index.html">Open GTV Beta Version <span aria-hidden="true">↗</span></a>' : '<button class="feature-app-use" type="button" disabled aria-disabled="true">Use Now <span aria-hidden="true">↗</span></button>'}
          <small>Open this feature directly through GeneArt. No separate app download is provided.</small>
        </div>
      </section>
    </section>`;

  openModal(`<div class="features-popup-content feature-app-launcher">
    <section class="features-ip-notice" aria-label="Beta testing and intellectual property notice">
      <div class="features-ip-notice-top"><span class="features-ip-live-dot" aria-hidden="true"></span><span>OFFICIAL GENEART NOTICE</span><span class="features-ip-beta-tag">BETA / TEST RELEASE</span></div>
      <h2>ALL FEATURE APPS ARE CURRENTLY IN BETA TESTING</h2>
      <p class="features-ip-release">Final versions will be released soon. Features and availability may change during testing.</p>
      <div class="features-ip-divider" aria-hidden="true"></div>
      <p><strong>GeneArt is made by ZGene Network Studio.</strong> The original app designs, interface layouts, visual styles, branding, graphics and written materials presented for these apps are the work of ZGene Network Studio. All rights in those original materials are reserved by ZGene Network Studio.</p>
      <p>Copying, reproducing, reusing, redistributing, or presenting these apps or their original designs and materials as your own without written permission is prohibited and may result in legal action, where permitted by applicable law.</p>
    </section>
    <div class="features-popup-heading">
      <div>
        <div class="eyebrow">GENEART / APPLICATIONS</div>
        <h2>Explore the <em>GeneArt apps.</em></h2>
        <p>Explore the features available inside each GeneArt workspace, then open the tools you want to use.</p>
      </div>
      <span class="features-popup-count">06 APPLICATIONS</span>
    </div>

    <div class="feature-app-switcher" role="group" aria-label="Choose a GeneArt application">
      ${featureItems.map(item => `<button class="feature-app-tab" type="button" data-feature-id="${escapeHTML(item.id)}" aria-pressed="false" aria-label="Show ${escapeHTML(item.name)}">
        <span class="feature-app-tab-art ${item.id === 'artora' ? 'artora-feature-tab-mark' : ''}">${item.id === 'artora' ? '<img src="assets/features/cards/artora.svg?v=20261212-neon-brand-05" alt="Artora Beta Version logo">' : `<img src="${escapeHTML(item.image)}" alt="" loading="lazy" decoding="async">`}</span>
        <strong>${escapeHTML(item.name)}</strong>
        <small>${escapeHTML(item.detail)}</small>
      </button>`).join('')}
    </div>

    <div id="featureAppDetail"></div>
    <div class="features-popup-foot">
      <span>GENEART / FEATURE APPLICATIONS</span>
      <span id="featureAppFooterNote">REAL TOOL PREVIEWS WILL BE ADDED AS EACH APP IS BUILT</span>
    </div>
  </div>`);

  const panel = $('.modal-panel');
  if (panel) panel.classList.add('features-modal-panel');

  const detailHost = $('#featureAppDetail', $('#modalContent'));
  const tabButtons = $$('[data-feature-id]', $('#modalContent'));
  let activeFeatureId = 'artora';
  const activateFeature = id => {
    const selected = featureItems.find(item => item.id === id) || featureItems[0];
    activeFeatureId = selected.id;
    tabButtons.forEach(button => {
      const active = button.dataset.featureId === selected.id;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const footerNote = $('#featureAppFooterNote', $('#modalContent'));
    try {
      if (!detailHost) throw new Error('The feature detail panel was not created.');
      detailHost.innerHTML = renderFeatureDetail(selected);
      if (footerNote) footerNote.textContent = selected.id === 'artora'
        ? 'ARTORA BETA VERSION / OPEN ACCESS FEATURES / SOURCE ZIP AVAILABLE'
        : selected.id === 'vibeedit'
          ? 'VIBEEDIT BETA VERSION / BROWSER EDITOR + SOURCE ZIP READY'
          : selected.id === 'converthub'
            ? 'CONVERTHUB / BETA VERSION'
            : selected.id === 'vtuber-kit'
              ? 'VTUBE KIT / BETA VERSION'
              : selected.id === '3d-clone-studio'
              ? '3D CLONE STUDIO / BROWSER WORKSPACE READY'
              : selected.id === 'gtv'
                ? 'GTV BETA VERSION · FREE ON WEB / GOLD & WHITE HOME PAGE PREVIEW'
                : 'FEATURE PREVIEW';
    } catch (error) {
      const host = detailHost || $('#modalContent');
      if (host) {
        host.innerHTML = '<section class="feature-app-load-error"><strong>Preview could not be rendered</strong><p></p><button type="button" data-retry-feature>Retry preview</button></section>';
        const message = host.querySelector('p');
        if (message) message.textContent = error && error.message ? error.message : 'An unexpected preview error occurred.';
      }
      if (footerNote) footerNote.textContent = 'PREVIEW ERROR / RETRY AVAILABLE';
    }
  };

  tabButtons.forEach(button => {
    button.addEventListener('click', () => activateFeature(button.dataset.featureId));
  });
  if (detailHost) detailHost.addEventListener('click', event => {
    if (event.target.closest('[data-retry-feature]')) activateFeature(activeFeatureId);
  });

  activateFeature('artora');
}
function toggleSaved(id) {
  if (state.saved.includes(id)) {
    state.saved = state.saved.filter(item => item !== id);
    showToast('Removed from saved assets');
  } else {
    state.saved.push(id);
    showToast('Added to saved assets');
  }
  persistSaved();
  renderAssets();
}

function chooseCategory(name) {
  // Category cards should open the full category, not inherit an unrelated
  // search query, asset-type filter or quick filter from a previous visit.
  Object.assign(state, {
    category: name,
    subcategory: 'all',
    quickFilter: 'all',
    search: '',
    type: 'all',
    audioVisibleLimit: 30
  });
  syncControls();
  renderAssets();
  const section = $('#explore');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function showAbout() {
  const overlay = $('#aboutOverlay');
  if (!overlay) return;
  lastFocusedElement = document.activeElement;
  overlay.hidden = false;
  document.body.classList.add('about-open');
  overlay.focus({ preventScroll: true });
}
function closeAbout() {
  const overlay = $('#aboutOverlay');
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  document.body.classList.remove('about-open');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus({ preventScroll: true });
}

function initSound() {
  updateSoundButton();
  const soundToggle = $('#soundToggle');

  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      try { window.localStorage.setItem(SOUND_KEY, state.soundEnabled ? 'on' : 'off'); } catch (_) {}
      updateSoundButton();

      if (state.soundEnabled) {
        unlockAudioFromGesture().then(context => {
          if (context) playInterfaceSound('open');
        });
      }
      showToast(state.soundEnabled ? 'Interface sounds enabled' : 'Interface sounds muted');
    });
  }

  document.addEventListener('pointerover', event => {
    if (!state.soundEnabled || event.pointerType === 'touch') return;
    const interactive = event.target.closest('button, a, .asset-card, .category-card, select, [role="button"]');
    if (!interactive || interactive.matches('#soundToggle, :disabled, [aria-disabled="true"]')) return;
    if (event.relatedTarget && interactive.contains(event.relatedTarget)) return;
    if (!audioContext || audioContext.state !== 'running') return;

    const now = performance.now();
    if (now - lastHoverSound < 85) return;
    lastHoverSound = now;
    playInterfaceSound('hover');
  }, true);

  document.addEventListener('click', event => {
    if (!state.soundEnabled || event.target.closest('#soundToggle')) return;
    const interactive = event.target.closest('button, a, .asset-card, .category-card, select');
    if (!interactive) return;

    unlockAudioFromGesture().then(context => {
      if (!context) return;
      playInterfaceSound(interactive.matches('.asset-card, .category-card, [data-open-asset]') ? 'open' : 'click');
    });
  }, true);

  window.addEventListener('scroll', () => {
    const now = performance.now();
    if (!state.soundEnabled || !audioContext || audioContext.state !== 'running' || now - lastScrollSound < 850 || window.scrollY < 80) return;
    lastScrollSound = now;
    playInterfaceSound('scroll');
  }, { passive: true });
}


function initHeroShowcase() {
  const root = $('[data-hero-showcase]');
  if (!root) return;

  const screen = $('.hero-showcase-screen', root);
  const dotsHost = $('.hero-showcase-dots', root);
  const counter = $('[data-hero-count]', root);
  const progress = $('[data-hero-progress]', root);
  const previous = $('[data-hero-prev]', root);
  const next = $('[data-hero-next]', root);
  if (!screen || !dotsHost) return;

  const categoryCopy = {
    'Textures & Materials': { headline: 'Surfaces with', emphasis: 'real character.', detail: 'PBR materials and texture resources for detailed digital worlds.' },
    '3D Models': { headline: 'Build beyond', emphasis: 'the ordinary.', detail: 'Explore 3D models for scenes, games and creative projects.' },
    'VRoid / VRM': { headline: 'Create a new', emphasis: 'digital identity.', detail: 'Discover avatar-ready characters and virtual character resources.' },
    'Apps & Games': { headline: 'Power your', emphasis: 'next world.', detail: 'Explore resources for interactive experiences and games.' },
    'Tools': { headline: 'Make your', emphasis: 'workflow smarter.', detail: 'Find practical tools for creative production.' },
    'Art': { headline: 'Ideas become', emphasis: 'visual worlds.', detail: 'Explore digital art and creative visual resources.' },
    'Audio': { headline: 'Sound shapes', emphasis: 'the experience.', detail: 'Music, sound effects and audio resources in one category.' },
    'VFX': { headline: 'Add impact', emphasis: 'to every frame.', detail: 'Discover visual effects and atmosphere-building resources.' },
    'Animation': { headline: 'Bring every', emphasis: 'frame to life.', detail: 'Explore motion and animation resources.' },
    'UI': { headline: 'Design the', emphasis: 'next experience.', detail: 'Discover interface concepts, HUD elements and UI resources.' }
  };

  const featureCopy = {
    'artora': { headline: 'Create with', emphasis: 'every pixel.', detail: 'Professional Image Editor' },
    'converthub': { headline: 'Move between', emphasis: 'file formats.', detail: 'File Conversion' },
    'vtuber-kit': { headline: 'Create. Stream.', emphasis: 'Share.', detail: 'Create · Stream · Share' },
    'vibeedit': { headline: 'Shape your', emphasis: 'video story.', detail: 'Video Editing' },
    'gtv': { headline: 'Discover videos', emphasis: 'from creators.', detail: 'Video Sharing & Discovery · Beta Version · Free on Web' },
    '3d-clone-studio': { headline: 'Explore 3D', emphasis: 'model workflows.', detail: '3D Model Cloning & Texture Studio' }
  };

  const categorySlides = CATEGORIES
    .filter(category => !category.restricted)
    .map(category => {
      const copy = categoryCopy[category.name] || {
        headline: 'Explore the', emphasis: category.name + ' collection.',
        detail: 'Discover GeneArt resources in ' + category.name + '.'
      };
      return {
        kind: 'category', name: category.name, category: category.name, image: category.image,
        label: 'CATEGORY SPOTLIGHT',
        eyebrow: category.name.toUpperCase() + ' / GENEART CATEGORY',
        headline: copy.headline, emphasis: copy.emphasis, detail: copy.detail,
        alt: category.name + ' category artwork'
      };
    });

  const featureSlides = FEATURE_ITEMS.map(item => {
    const copy = featureCopy[item.id] || {
      headline: 'Explore', emphasis: item.name, detail: item.detail
    };
    return {
      kind: 'feature', name: item.name, featureId: item.id, image: item.image,
      label: 'GENEART FEATURE',
      eyebrow: item.name.toUpperCase() + ' / GENEART APPLICATION',
      headline: copy.headline, emphasis: copy.emphasis, detail: copy.detail,
      alt: item.name + ' GeneArt feature artwork'
    };
  });

  const featureRoutes = {
    artora: '/artora/',
    converthub: 'converthub/index.html',
    'vtuber-kit': 'vtuber-kit/index.html',
    vibeedit: 'vibeedit/index.html',
    gtv: 'gtv/index.html',
    '3d-clone-studio': '3d-clone-studio/index.html'
  };

  const deck = [...categorySlides, ...featureSlides];
  if (!deck.length) return;

  // Shuffle once per page load, then visit every item before repeating.
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  screen.innerHTML = deck.map((item, index) => {
    const destinationAttribute = item.kind === 'feature'
      ? `data-hero-feature="${escapeHTML(item.featureId)}"`
      : `data-hero-category="${escapeHTML(item.category)}"`;
    const destinationLabel = item.kind === 'feature' ? item.name : item.name + ' category';
    const actionLabel = item.kind === 'feature' ? 'OPEN APPLICATION ↗' : 'BROWSE CATEGORY ↗';
    return `
    <article class="hero-showcase-slide${index === 0 ? ' is-active' : ''}" data-hero-slide ${destinationAttribute}
      role="link" tabindex="${index === 0 ? '0' : '-1'}"
      aria-label="Open ${escapeHTML(destinationLabel)}" aria-hidden="${index === 0 ? 'false' : 'true'}">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
      <div class="hero-slide-shade"></div>
      <div class="hero-slide-top-label"><span>${String(index + 1).padStart(2, '0')}</span> ${escapeHTML(item.label)}</div>
      <div class="hero-slide-copy">
        <span>${escapeHTML(item.eyebrow)}</span>
        <h2>${escapeHTML(item.headline)}<br><em>${escapeHTML(item.emphasis)}</em></h2>
        <p>${escapeHTML(item.detail)}</p>
      </div>
      <span class="hero-slide-action" aria-hidden="true">${actionLabel}</span>
    </article>`;
  }).join('') + `
    <div class="hero-showcase-glass-sweep" aria-hidden="true"></div>
    <div class="hero-showcase-corner" aria-hidden="true">GA / 2026</div>`;

  dotsHost.innerHTML = deck.map((item, index) =>
    `<button class="${index === 0 ? 'is-active' : ''}" type="button" data-hero-dot="${index}" aria-label="Show ${escapeHTML(item.name)}${item.kind === 'feature' ? ' feature' : ' category'}"${index === 0 ? ' aria-current="true"' : ''}></button>`
  ).join('');

  const slides = $$('[data-hero-slide]', root);
  const dots = $$('[data-hero-dot]', root);
  const duration = 6200;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer = null;
  let paused = false;

  function setProgress() {
    if (!progress || reducedMotion || paused || document.hidden) return;
    progress.style.animation = 'none';
    void progress.offsetWidth;
    progress.style.animation = `heroShowcaseProgress ${duration}ms linear forwards`;
  }

  function stopTimer() {
    if (timer) window.clearInterval(timer);
    timer = null;
    if (progress) progress.style.animationPlayState = 'paused';
  }

  function schedule() {
    stopTimer();
    if (reducedMotion || paused || document.hidden) return;
    setProgress();
    timer = window.setInterval(() => show(current + 1), duration);
  }

  function activateSlide(slide) {
    if (!slide || !slide.classList.contains('is-active')) return;
    const category = slide.dataset.heroCategory;
    if (category) {
      chooseCategory(category);
      return;
    }
    const destination = featureRoutes[slide.dataset.heroFeature];
    if (destination) window.location.assign(destination);
  }

  screen.addEventListener('click', event => {
    const slide = event.target.closest('[data-hero-slide]');
    if (slide) activateSlide(slide);
  });
  screen.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const slide = event.target.closest('[data-hero-slide]');
    if (!slide) return;
    event.preventDefault();
    activateSlide(slide);
  });

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.tabIndex = active ? 0 : -1;
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (counter) counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    schedule();
  }

  if (previous) previous.addEventListener('click', () => show(current - 1));
  if (next) next.addEventListener('click', () => show(current + 1));
  dots.forEach(dot => dot.addEventListener('click', () => show(Number(dot.dataset.heroDot) || 0)));
  root.addEventListener('pointerenter', () => { paused = true; stopTimer(); });
  root.addEventListener('pointerleave', () => { paused = false; schedule(); });
  root.addEventListener('focusin', () => { paused = true; stopTimer(); });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) { paused = false; schedule(); }
  });
  document.addEventListener('visibilitychange', schedule);
  show(0);
}

function initEvents() {
  document.addEventListener('click', event => {
    const backdrop = $('#modalBackdrop');
    if (backdrop && !backdrop.hidden && backdrop.getAttribute('aria-hidden') !== 'true') return;
    const trigger = event.target.closest?.('.asset-card-link, .asset-card, [data-open-asset]');
    if (trigger) captureGeneArtHomePosition(trigger);
  }, true);
  document.addEventListener('click', event => {
    const zipButton = event.target.closest?.('[data-download-ui-audio]');
    if (!zipButton) return;
    event.preventDefault();
    downloadGeneArtUIAudioZip(zipButton);
  }, true);
  // Open catalogue cards in the capture phase at document level. The grid's
  // innerHTML is rebuilt after filters, so this persistent handler guarantees
  // Art and other marketplace cards continue opening their dedicated previews.
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const opener = target?.closest('#assetGrid [data-open-asset]');
    if (!opener) return;
    event.preventDefault();
    event.stopPropagation();
    const id = opener.dataset.openAsset;
    const asset = id ? ASSETS.find(item => item && item.id === id) : null;
    if (!asset) {
      showToast('This asset could not be found. Please refresh the page.');
      return;
    }
    try {
      showAsset(id);
    } catch (error) {
      console.error('GeneArt could not open the catalogue preview:', error);
      showToast('This preview could not open. Please refresh the page and try again.');
    }
  }, true);

  const pageRefreshButton = document.getElementById('pageRefreshButton');
  if (pageRefreshButton) {
    pageRefreshButton.addEventListener('click', () => window.location.reload());
  }

  document.addEventListener('click', event => {
    const launchArtora = event.target.closest?.('[data-launch-artora]');
    if (launchArtora) {
      event.preventDefault();
      // Show the full-screen Artora Beta Version opening screen first; it then launches the editor.
      window.location.assign(new URL('/artora/', window.location.origin).href);
      return;
    }
    const launchConvertHub = event.target.closest?.('[data-launch-converthub]');
    if (!launchConvertHub) return;
    event.preventDefault();
    window.location.href = 'converthub/index.html';
  }, true);
  // Always reload the homepage from the shared X button.
  // A full document navigation clears browser scroll locks from every viewer.
  document.addEventListener('click', event => {
    const exitControl = event.target.closest?.('#modalClose, [data-ga-object-close]');
    if (!exitControl) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.location.replace('./index.html?home=1#top');
  }, true);
  document.addEventListener('click', event => {
    const licenseCopyButton = event.target.closest?.('[data-copy-license]');
    if (licenseCopyButton) {
      event.preventDefault();
      handleLicenseCopy(licenseCopyButton);
      return;
    }
    const closeViewerButton = event.target.closest('#modalClose');
    if (closeViewerButton) {
      event.preventDefault();
      event.stopPropagation();
      closeModal();
      return;
    }
    const genericDownload = event.target.closest('a.download-option[download]');
    if (genericDownload) {
      const downloadName = genericDownload.querySelector('strong')?.textContent || 'GeneArt asset';
      const downloadFormat = genericDownload.querySelector('small')?.textContent || 'Download';
      showGeneArtDownloadAnimation(downloadName, downloadFormat);
    }

    const ageOpen = event.target.closest('[data-age-gate-open]');
    if (ageOpen) { event.preventDefault(); showAgeGate(); return; }

    const ageNo = event.target.closest('[data-age-gate-no]');
    if (ageNo) {
      const gate = $('#geneartAgeGate');
      if (gate) gate.remove();
      state.category = 'all';
      state.subcategory = 'all';
      renderAssets();
      window.location.hash = '#top';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const ageYes = event.target.closest('[data-age-gate-yes]');
    if (ageYes) {
      const status = $('[data-age-gate-status]');
      if (status) status.hidden = false;
      ageYes.disabled = true;
      ageYes.textContent = 'SECTION STILL LOCKED';
      return;
    }

    if (event.target.closest('[data-age-gate-close]')) {
      const gate = $('#geneartAgeGate');
      if (gate) gate.remove();
      return;
    }

    const saveButton = event.target.closest('[data-save]');
    if (saveButton) { event.stopPropagation(); toggleSaved(saveButton.dataset.save); return; }

    const audioLoadMoreButton = event.target.closest('[data-audio-load-more]');
    if (audioLoadMoreButton && state.category === 'Audio') {
      state.audioVisibleLimit = (Number(state.audioVisibleLimit) || 30) + 30;
      renderAssets();
      return;
    }

    const assetSubcategoryButton = event.target.closest('[data-asset-subcategory]');
    if (assetSubcategoryButton && (state.category === 'Textures & Materials' || state.category === '3D Models' || state.category === 'Audio' || state.category === 'Art')) {
      state.subcategory = assetSubcategoryButton.dataset.assetSubcategory || 'all';
      state.audioVisibleLimit = 30;
      renderAssets();
      return;
    }

    const categoryButton = event.target.closest('[data-category]');
    if (categoryButton) { chooseCategory(categoryButton.dataset.category); return; }

    const modalSave = event.target.closest('[data-modal-save]');
    if (modalSave) { const id = modalSave.dataset.modalSave; toggleSaved(id); showAsset(id); return; }

    if (event.target.closest('[data-modal-close]')) { closeModal(); return; }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      const assetLightbox = $('[data-ga-asset-lightbox]');
      if (assetLightbox && !assetLightbox.hidden) {
        assetLightbox.hidden = true;
        document.body.classList.remove('ga-preview-open');
        event.preventDefault();
        return;
      }
      const ageGate = $('#geneartAgeGate');
      if (ageGate) ageGate.remove();
      if ($('#aboutOverlay') && !$('#aboutOverlay').hidden) closeAbout();
      else if ($('#modalBackdrop') && !$('#modalBackdrop').hidden) closeModal();
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      const search = $('#assetSearch');
      if (search) { event.preventDefault(); search.focus(); }
    }
  });

  const search = $('#assetSearch');
  if (search) search.addEventListener('input', event => { state.search = event.target.value.trim(); state.audioVisibleLimit = 30; renderAssets(); });
  const type = $('#typeFilter');
  if (type) type.addEventListener('change', event => { state.type = event.target.value; state.audioVisibleLimit = 30; renderAssets(); });
  const sort = $('#sortSelect');
  if (sort) sort.addEventListener('change', event => { state.sort = event.target.value; state.audioVisibleLimit = 30; renderAssets(); });
  const filters = $('#filterRow');
  if (filters) filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    state.quickFilter = button.dataset.filter;
    state.category = 'all';
    state.subcategory = 'all';
    renderAssets();
  });
  ['#clearFilters', '#emptyClear'].forEach(selector => { const button = $(selector); if (button) button.addEventListener('click', clearFilters); });
  const saved = $('#savedOpen');
  if (saved) saved.addEventListener('click', showSaved);
  ['#supportButton', '#footerSupport', '#aboutSupportButton'].forEach(selector => { const button = $(selector); if (button) button.addEventListener('click', showSupport); });
  const featuresButton = $('#featuresButton');
  if (featuresButton) featuresButton.addEventListener('click', showFeatures);
  const mobileFeaturesButton = $('#mobileFeaturesButton');
  if (mobileFeaturesButton) mobileFeaturesButton.addEventListener('click', () => {
    const menuButton = $('#mobileMenuButton');
    const mobileNav = $('#mobileNav');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
    if (mobileNav) mobileNav.hidden = true;
    showFeatures();
  });
  const aboutButton = $('#aboutButton');
  if (aboutButton) aboutButton.addEventListener('click', showAbout);
  const aboutClose = $('#aboutClose');
  if (aboutClose) aboutClose.addEventListener('click', closeAbout);
  const aboutExploreLink = $('#aboutExploreLink');
  if (aboutExploreLink) aboutExploreLink.addEventListener('click', closeAbout);
  const closeButton = $('#modalClose');
  if (closeButton) closeButton.addEventListener('click', closeModal);
  const backdrop = $('#modalBackdrop');
  if (backdrop) backdrop.addEventListener('click', event => { if (event.target === backdrop) closeModal(); });
  const aboutOverlay = $('#aboutOverlay');
  if (aboutOverlay) aboutOverlay.addEventListener('click', event => { if (event.target === aboutOverlay) closeAbout(); });

  const menuButton = $('#mobileMenuButton');
  const mobileNav = $('#mobileNav');
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });
    $$('a', mobileNav).forEach(link => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }));
  }
}


/* Site background themes — changes page backdrops only. */
const SITE_THEME_KEY = 'geneart_site_background_theme_v1';
const SITE_THEMES = ['dark', 'white', 'sky', 'purple', 'poison'];
function applySiteTheme(theme) {
  const next = SITE_THEMES.includes(theme) ? theme : 'dark';
  document.documentElement.dataset.siteTheme = next;
  document.body.dataset.siteTheme = next;
  Array.from(document.querySelectorAll('[data-site-theme-select]')).forEach(select => { select.value = next; });
}
function initSiteTheme() {
  let saved = 'dark';
  try { const stored = window.localStorage.getItem(SITE_THEME_KEY); if (SITE_THEMES.includes(stored)) saved = stored; } catch (_) {}
  applySiteTheme(saved);
  Array.from(document.querySelectorAll('[data-site-theme-select]')).forEach(select => {
    select.addEventListener('change', () => {
      const next = SITE_THEMES.includes(select.value) ? select.value : 'dark';
      applySiteTheme(next);
      try { window.localStorage.setItem(SITE_THEME_KEY, next); } catch (_) {}
      showToast('Background theme: ' + ({dark:'Dark',white:'White',sky:'Sky Blue',purple:'Dark Purple',poison:'Poison Green'}[next]));
    });
  });
}

function resetHomeAfterReturn() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('home') !== '1') return;

  const backdrop = $('#modalBackdrop');
  const panel = $('.modal-panel');
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.setAttribute('aria-hidden', 'true');
  }
  if (panel) panel.classList.remove('features-modal-panel', 'ga-model-modal-panel', 'material-viewer-panel', 'audio-viewer-panel','ga-app-store-modal-panel','ga-app-submit-modal-panel','ga-vfx-modal-panel');
  const contentHost = $('#modalContent');
  if (contentHost) contentHost.replaceChildren();
  const aboutOverlay = $('#aboutOverlay');
  if (aboutOverlay) aboutOverlay.hidden = true;

  document.body.classList.remove('modal-open', 'about-open');
  document.documentElement.classList.remove('modal-open', 'audio-viewer-open');
  document.documentElement.removeAttribute('style');
  document.body.removeAttribute('style');

  // Clean the one-time return flag, leaving a normal homepage URL.
  const cleanUrl = new URL(window.location.href);
  cleanUrl.searchParams.delete('home');
  cleanUrl.hash = 'top';
  window.history.replaceState(null, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
  const goTop = () => {
    if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
  };
  goTop();
  window.requestAnimationFrame(goTop);
}

// Handle browser Back restoring the old page from its back-forward cache.
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  if (!document.querySelector('#modalContent .feature-app-launcher')) return;
  const backdrop = $('#modalBackdrop');
  const panel = $('.modal-panel');
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.setAttribute('aria-hidden', 'true');
  }
  if (panel) panel.classList.remove('features-modal-panel', 'audio-viewer-panel','ga-app-store-modal-panel','ga-app-submit-modal-panel');
  const contentHost = $('#modalContent');
  if (contentHost) contentHost.replaceChildren();
  document.body.classList.remove('modal-open');
  document.body.style.removeProperty('overflow');
  document.documentElement.style.removeProperty('overflow');
  window.history.replaceState(null, '', window.location.pathname + window.location.search + '#top');
  window.requestAnimationFrame(() => window.scrollTo(0, 0));
});


async function loadCommunityVrmListings() {
  try {
    const response = await fetch('/api/vrm-listings', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });
    if (!response.ok) throw new Error('VRM listings endpoint returned HTTP ' + response.status);
    const payload = await response.json();
    const listings = Array.isArray(payload.listings) ? payload.listings : [];
    let changed = false;
    listings.forEach(listing => {
      if (!listing || listing.category !== 'VRoid / VRM' || !listing.id || !listing.name) return;
      const fields = listing.fields && typeof listing.fields === 'object' ? listing.fields : {};
      const images = (Array.isArray(listing.previewImages) ? listing.previewImages : [])
        .filter(url => typeof url === 'string' && /^https:\/\/raw\.githubusercontent\.com\//i.test(url))
        .slice(0, 5);
      const image = images[0] || '';
      if (!image) return;
      const expressions = Array.isArray(fields.expressions) ? fields.expressions.join(', ') : String(fields.expressions || '');
      const downloadLinks = Array.isArray(listing.downloadLinks) ? listing.downloadLinks : [];
      const primaryDownload = String(listing.vrmDownloadUrl || (downloadLinks[0] && downloadLinks[0].downloadUrl) || '').trim();
      const item = {
        id: String(listing.id), name: String(listing.name), category: 'VRoid / VRM',
        type: 'vrm', price: 'Free', image, vrmPreviewImages: images, vrmDownloadUrl: primaryDownload,
        vrmVersion: String(fields.vrmVersion || 'VRM'), assetVersion: String(fields.modelVersion || ''),
        format: 'VRM (.vrm)', modelType: String(fields.avatarType || 'VRM avatar'),
        modelUsage: 'VRoid / VRM avatar', sourceTool: String(fields.sourceTool || ''),
        rigType: String(fields.humanoidRig || ''), expressions, physics: String(fields.springBones || ''),
        fileSize: String(fields.fileSize || ''), compatibility: String(fields.testedApps || ''),
        description: String(listing.description || fields.fullDescription || fields.shortDescription || 'VRoid / VRM character asset.'),
        creatorName: String(listing.creatorName || fields.creatorName || ''),
        creatorUrl: String(listing.creatorUrl || fields.creatorLink || ''),
        license: String(listing.license || fields.license || ''),
        attributionText: String(listing.attributionText || ''),
        tags: Array.isArray(listing.tags) ? listing.tags : String(fields.tags || '').split(',').map(tag => tag.trim()).filter(Boolean),
        conditionsOfUse: {
          commercialUse: String(fields.commercialUse || ''), modification: String(fields.modification || ''),
          redistribution: String(fields.redistribution || ''), eyeTracking: String(fields.eyeTracking || ''),
          lipSync: String(fields.lipSync || ''), springBones: String(fields.springBones || '')
        },
        featured: false, date: String(listing.createdAt || new Date().toISOString()).slice(0, 10), downloads: []
      };
      const existingIndex = ASSETS.findIndex(asset => asset && asset.id === item.id);
      if (existingIndex >= 0) ASSETS[existingIndex] = item;
      else ASSETS.push(item);
      changed = true;
    });
    if (changed) {
      renderAssets();
      const deepAssetHash = window.location.hash.match(/^#asset-(.+)$/);
      if (deepAssetHash) {
        let id = deepAssetHash[1];
        try { id = decodeURIComponent(id); } catch (_) {}
        const item = ASSETS.find(asset => asset && asset.id === id);
        if (item && item.category === 'VRoid / VRM') showAsset(item.id);
      }
    }
  } catch (error) {
    console.warn('GeneArt could not load community VRM listings:', error);
  }
}

function initGeneArt() {
  resetHomeAfterReturn();
  // Release the loader first so a later runtime issue cannot trap the visitor behind it.
  window.setTimeout(hideLoader, 1000);
  window.addEventListener('load', () => window.setTimeout(hideLoader, 200), { once: true });
  window.addEventListener('error', hideLoader);
  initEvents();
  initSound();
  initSiteTheme();
  initHeroShowcase();
  renderCategories();
  renderAssets();
  loadCommunityVrmListings();
  const deepAssetHash = window.location.hash.match(/^#asset-(.+)$/);
  if (deepAssetHash) {
    let deepAssetId = deepAssetHash[1];
    try { deepAssetId = decodeURIComponent(deepAssetId); } catch (_) {}
    window.setTimeout(() => showAsset(deepAssetId), 220);
  }
  const year = $('#currentYear');
  if (year) year.textContent = new Date().getFullYear();
  const aboutYear = $('#aboutCopyrightYear');
  if (aboutYear) aboutYear.textContent = new Date().getFullYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGeneArt, { once: true });
} else {
  initGeneArt();
}

// VFX CC0 source-pack import trigger — 2026-12-14.

// VFX source-pack files committed; redeploy static site with real downloads.

// Re-run CC0 source-pack importer after fixing source paths.

// Trigger sparse-only VFX source import for the Kenney light and splat packs.

// Retry CC0 import after confirming Light Masks PNG count.

// Retry source ZIP build after including uppercase PNG extensions.

// Retry CC0 import with correct Splat Pack source PNG count.

// Deploy uploaded CC0 VFX source packs after successful GitHub upload.
