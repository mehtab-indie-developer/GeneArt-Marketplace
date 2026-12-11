import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.186.0/build/three.module.js';
import {OrbitControls} from 'https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/loaders/GLTFLoader.js';
import {GLTFExporter} from 'https://cdn.jsdelivr.net/npm/three@0.186.0/examples/jsm/exporters/GLTFExporter.js';
const $=s=>document.querySelector(s),canvas=$('#cloneCanvas'),status=$('#cloneStatus');
const scene=new THREE.Scene();scene.background=new THREE.Color('#081321');
const camera=new THREE.PerspectiveCamera(42,1,.01,500);camera.position.set(4,3,6);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
scene.add(new THREE.HemisphereLight(0xbddcff,0x1b2233,2.1));
const key=new THREE.DirectionalLight(0xffffff,3.1);key.position.set(4,7,5);scene.add(key);
const rim=new THREE.DirectionalLight(0x63d9db,1.6);rim.position.set(-5,2,-4);scene.add(rim);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
const grid=new THREE.GridHelper(12,24,0x31516c,0x1c3046);grid.position.y=-1.25;scene.add(grid);
const content=new THREE.Group();scene.add(content);
let source=null,clone=null,objectUrl='';
const say=t=>status.textContent=t;
function disposeGroup(group){if(!group)return;group.traverse(o=>{if(o.isMesh){o.geometry?.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m?.dispose())}});content.remove(group)}
function fitCamera(group){const box=new THREE.Box3().setFromObject(group);if(box.isEmpty())return;const size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3()),max=Math.max(size.x,size.y,size.z)||1;group.position.sub(center);const dist=max*2.8;camera.position.set(dist*.8,dist*.55,dist*1.15);controls.target.set(0,0,0);camera.near=Math.max(.001,dist/1000);camera.far=dist*30;camera.updateProjectionMatrix();controls.update()}
function makeSample(){const root=new THREE.Group(),g=new THREE.IcosahedronGeometry(1.05,2),m=new THREE.MeshStandardMaterial({color:'#58c8d2',metalness:.45,roughness:.27});const mesh=new THREE.Mesh(g,m);mesh.rotation.y=.25;root.add(mesh);const ring=new THREE.Mesh(new THREE.TorusGeometry(1.4,.035,12,90),new THREE.MeshStandardMaterial({color:'#b18cff',metalness:.6,roughness:.28}));ring.rotation.x=1.1;root.add(ring);root.position.y=.2;return root}
function clearScene(){if(source)disposeGroup(source);if(clone)disposeGroup(clone);source=clone=null;$('#cloneDuplicate').disabled=false;$('#cloneScale').value='100';$('#cloneRotation').value='0';$('#cloneScaleValue').textContent='100%';$('#cloneRotationValue').textContent='0°'}
function independentClone(group){const copy=group.clone(true);copy.traverse(o=>{if(o.isMesh){o.geometry=o.geometry.clone();o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone()}});return copy}
function createClone(){if(!source){say('Import a GLB model first.');return}if(clone)disposeGroup(clone);clone=independentClone(source);clone.position.x+=1.7;content.add(clone);$('#cloneScale').value='100';$('#cloneRotation').value='0';applyCloneControls();say('Independent mesh variant created. Edit its size, rotation and material colour.')}
function applyCloneControls(){if(!clone)return;const scale=Number($('#cloneScale').value)/100;clone.scale.setScalar(scale);clone.rotation.y=THREE.MathUtils.degToRad(Number($('#cloneRotation').value));const color=new THREE.Color($('#cloneColor').value);clone.traverse(o=>{if(o.isMesh){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{if(m.color)m.color.copy(color)})}});$('#cloneScaleValue').textContent=$('#cloneScale').value+'%';$('#cloneRotationValue').textContent=$('#cloneRotation').value+'°'}
function loadGLB(file){if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(file);const loader=new GLTFLoader();loader.load(objectUrl,gltf=>{clearScene();source=gltf.scene;content.add(source);fitCamera(source);$('#cloneDuplicate').disabled=false;say('Loaded '+file.name+'. Create a clone to make an independent variant.')},undefined,error=>say('Could not load this GLB: '+(error?.message||'Unknown model error.')))}
function resize(){const rect=canvas.parentElement.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
$('#cloneFile').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)loadGLB(file);e.target.value=''});
$('#cloneDuplicate').addEventListener('click',createClone);
$('#cloneReset').addEventListener('click',()=>{clearScene();source=makeSample();content.add(source);fitCamera(source);say('Sample geometry restored. Create a clone or import your own GLB.')});
$('#cloneScale').addEventListener('input',applyCloneControls);$('#cloneRotation').addEventListener('input',applyCloneControls);$('#cloneColor').addEventListener('input',applyCloneControls);
$('#cloneExport').addEventListener('click',()=>{if(!source){say('Add or restore a model before exporting.');return}const exporter=new GLTFExporter();const exportRoot=new THREE.Group();exportRoot.add(independentClone(source));if(clone)exportRoot.add(independentClone(clone));exporter.parse(exportRoot,result=>{const blob=new Blob([result],{type:'model/gltf-binary'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='GeneArt-3D-Clone-Scene.glb';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);say('GLB scene exported.')},error=>say('Export failed: '+(error?.message||error)),{binary:true,onlyVisible:true})});
new ResizeObserver(resize).observe(canvas.parentElement);resize();source=makeSample();content.add(source);fitCamera(source);
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)}animate();
window.addEventListener('beforeunload',()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);renderer.dispose()});
