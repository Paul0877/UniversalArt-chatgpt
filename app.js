import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const artworks = [
  {title:'La Gioconda (Mona Lisa)',author:'Leonardo da Vinci · c. 1503–1519',desc:'Uno de los retratos más reconocidos del mundo. Su enigmática sonrisa y la técnica del sfumato la convirtieron en un símbolo del Renacimiento.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg'},
  {title:'La noche estrellada',author:'Vincent van Gogh · 1889',desc:'Pintada desde la memoria y la emoción, esta obra transforma el cielo nocturno en remolinos de luz y color. Es una de las imágenes más emblemáticas del postimpresionismo.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'},
  {title:'La última cena',author:'Leonardo da Vinci · c. 1495–1498',desc:'Este mural representa el momento en que Jesús anuncia que uno de sus discípulos lo traicionará. Su composición y perspectiva marcaron la historia del arte occidental.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg'},
  {title:'La joven de la perla',author:'Johannes Vermeer · c. 1665',desc:'Conocida como la “Mona Lisa del norte”, destaca por la mirada directa de la joven, el fondo oscuro y el brillo de su pendiente de perla.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Meisje_met_de_parel.jpg'},
  {title:'El grito',author:'Edvard Munch · 1893',desc:'Una figura expresa angustia frente a un paisaje ondulante. La obra se convirtió en una poderosa representación visual de la ansiedad humana.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Scream.jpg'},
  {title:'Guernica',author:'Pablo Picasso · 1937',desc:'Pintada como respuesta al bombardeo de Guernica durante la Guerra Civil española, denuncia el sufrimiento de la población civil mediante formas fragmentadas y tonos monocromos.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Guernica.jpg'},
  {title:'El nacimiento de Venus',author:'Sandro Botticelli · c. 1484–1486',desc:'Venus emerge del mar sobre una concha. La obra recupera la mitología clásica y representa la belleza ideal del Renacimiento italiano.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg'},
  {title:'La persistencia de la memoria',author:'Salvador Dalí · 1931',desc:'Los famosos relojes blandos desafían nuestra percepción del tiempo. Es una imagen fundamental del surrealismo y de los mundos oníricos de Dalí.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Persistence_of_Memory.jpg'},
  {title:'La gran ola de Kanagawa',author:'Katsushika Hokusai · c. 1831',desc:'Esta estampa japonesa muestra una enorme ola frente al monte Fuji. Su composición influyó en artistas de todo el mundo y es un icono del ukiyo-e.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Wave_off_Kanagawa.jpg'},
  {title:'American Gothic',author:'Grant Wood · 1930',desc:'El retrato de dos figuras frente a una casa de estilo gótico rural se convirtió en una imagen reconocible del imaginario estadounidense.',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg'}
];

const sceneEl = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x17130e);
scene.fog = new THREE.Fog(0x17130e, 15, 43);
const camera = new THREE.PerspectiveCamera(72, innerWidth/innerHeight, .1, 100);
camera.position.set(0,1.7,12);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
sceneEl.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffe8c4,0x21170e,1.7));
const ambient = new THREE.AmbientLight(0xffffff,.35); scene.add(ambient);
const warm = new THREE.PointLight(0xffd99a,55,35); warm.position.set(0,5,0); scene.add(warm);

const mat=(color,roughness=.8)=>new THREE.MeshStandardMaterial({color,roughness});
const floorMat=mat(0x3a2b1c), wallMat=mat(0x4a3826), ceilingMat=mat(0x211a13), trimMat=mat(0x9a7542,.55);
function box(w,h,d,material,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}

// Ancient-inspired long gallery corridor.
box(9,.35,42,floorMat,0,-.2,-8);
box(9,.25,42,ceilingMat,0,4.5,-8);
box(.35,4.7,42,wallMat,-4.5,2.1,-8);
box(.35,4.7,42,wallMat,4.5,2.1,-8);
box(9,.18,42,trimMat,0,.05,-8);
box(9,.18,42,trimMat,0,4.05,-8);
for(let z=11;z>-30;z-=5){
  // decorative pilasters, cornices and warm ceiling lights
  for(const x of [-4.25,4.25]){
    box(.18,4.1,.28,trimMat,x,2,z);
    box(.48,.18,.42,trimMat,x,3.95,z);
    box(.42,.18,.42,trimMat,x,.18,z);
  }
  const lamp=new THREE.PointLight(0xffc879,28,9);lamp.position.set(0,3.8,z-1);scene.add(lamp);
  const fixture=new THREE.Mesh(new THREE.CylinderGeometry(.16,.25,.12,12),trimMat);fixture.position.set(0,4.25,z-1);scene.add(fixture);
}
// End wall and ornamental doorway.
box(9,4.7,.35,wallMat,0,2.1,-29);
box(2.8,3.5,.25,trimMat,0,1.8,-28.78);
box(2.35,3.15,.18,mat(0x17120d),0,1.65,-28.6);
for(let z=9;z>-27;z-=4){
  // subtle floor inlay lines
  const line=box(8.8,.018,.025,trimMat,0,-.015,z);
  line.castShadow=false;
}

// Canvas-based plaques and frame helpers.
const loader=new THREE.TextureLoader(); loader.crossOrigin='anonymous';
const clickable=[];
function makeTextTexture(lines,width=512,height=170){
  const c=document.createElement('canvas');c.width=width;c.height=height;const ctx=c.getContext('2d');
  ctx.fillStyle='#21180f';ctx.fillRect(0,0,width,height);
  ctx.strokeStyle='#b8945d';ctx.lineWidth=3;ctx.strokeRect(8,8,width-16,height-16);
  ctx.fillStyle='#e8d5b5';ctx.textAlign='center';ctx.font='bold 25px Georgia';ctx.fillText(lines[0],width/2,54);
  ctx.fillStyle='#c7a66b';ctx.font='17px Arial';ctx.fillText(lines[1],width/2,88);
  ctx.fillStyle='#c8bdac';ctx.font='14px Arial';ctx.fillText(lines[2],width/2,122);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
artworks.forEach((art,i)=>{
  const side=i%2===0?-1:1;
  const row=Math.floor(i/2);
  const z=8-row*7.2;
  const x=side*4.27;
  const group=new THREE.Group();group.position.set(x,2.45,z);group.rotation.y=side===-1?Math.PI/2:-Math.PI/2;scene.add(group);
  const frame=new THREE.Mesh(new THREE.BoxGeometry(2.85,2.35,.18),trimMat);frame.castShadow=true;group.add(frame);
  const inner=new THREE.Mesh(new THREE.BoxGeometry(2.62,2.12,.05),mat(0x130e09));inner.position.z=.105;group.add(inner);
  const paintingMat=new THREE.MeshStandardMaterial({color:0x51402c,roughness:.9});
  const painting=new THREE.Mesh(new THREE.PlaneGeometry(2.48,1.98),paintingMat);painting.position.z=.14;group.add(painting);
  loader.load(art.image,(texture)=>{texture.colorSpace=THREE.SRGBColorSpace;painting.material=new THREE.MeshBasicMaterial({map:texture});},undefined,()=>{});
  const plaque=new THREE.Mesh(new THREE.PlaneGeometry(2.7,.78),new THREE.MeshBasicMaterial({map:makeTextTexture([art.title,art.author,`OBRA ${String(i+1).padStart(2,'0')} · UNIVERSALART`])}));
  plaque.position.set(0,-1.63,.16);group.add(plaque);
  // Small golden picture light.
  const spot=new THREE.SpotLight(0xffd18a,38,7,.65,.6,1.4);spot.position.set(x-side*.7,3.8,z);spot.target.position.set(x,2.5,z);scene.add(spot,spot.target);
  painting.userData.artIndex=i;frame.userData.artIndex=i;
  clickable.push(painting,frame);
});

const raycaster=new THREE.Raycaster(), mouse=new THREE.Vector2();
let yaw=0,pitch=0,locked=false,walking=false;
const keys={};let moveForward=0,moveSide=0;
const info=document.querySelector('#paintingInfo');
function showArtwork(i){
  const a=artworks[i];
  document.querySelector('#infoCount').textContent=`OBRA ${String(i+1).padStart(2,'0')} / 10`;
  document.querySelector('#infoTitle').textContent=a.title;
  document.querySelector('#infoAuthor').textContent=a.author;
  document.querySelector('#infoDescription').textContent=a.desc;
  info.classList.add('visible');
  document.querySelector('#progressText').textContent=`OBRA ${String(i+1).padStart(2,'0')} · ${a.title.toUpperCase()}`;
  document.querySelector('#progressBar').style.width=`${(i+1)*10}%`;
}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2800)}
renderer.domElement.addEventListener('click',(e)=>{
  if(!walking){return;}
  mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;
  raycaster.setFromCamera(mouse,camera);
  const hit=raycaster.intersectObjects(clickable,false)[0];
  if(hit){showArtwork(hit.object.userData.artIndex);}
});
document.querySelector('#enterBtn').addEventListener('click',()=>{document.querySelector('#intro').style.display='none';document.querySelector('#instructions').classList.add('visible');walking=true;toast('Bienvenido. ¡Tu recorrido comienza aquí!')});
document.querySelector('#startWalk').addEventListener('click',()=>{document.querySelector('#instructions').classList.remove('visible');renderer.domElement.requestPointerLock?.()});
document.querySelector('#closeInstructions').addEventListener('click',()=>document.querySelector('#instructions').classList.remove('visible'));
document.querySelector('#closeInfo').addEventListener('click',()=>info.classList.remove('visible'));
document.querySelector('#helpBtn').addEventListener('click',()=>document.querySelector('#instructions').classList.toggle('visible'));
document.querySelector('#fullscreenBtn').addEventListener('click',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement});
document.addEventListener('mousemove',(e)=>{if(locked){yaw-=e.movementX*.0022;pitch-=e.movementY*.0018;pitch=Math.max(-1.15,Math.min(1.15,pitch));}});
document.addEventListener('keydown',(e)=>{keys[e.code]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault()});
document.addEventListener('keyup',(e)=>keys[e.code]=false);

// Mobile look and virtual joystick.
let touchLook=null;
renderer.domElement.addEventListener('touchstart',e=>{if(e.touches.length===1)touchLook={x:e.touches[0].clientX,y:e.touches[0].clientY};},{passive:true});
renderer.domElement.addEventListener('touchmove',e=>{if(touchLook&&e.touches.length===1){const t=e.touches[0];yaw-=(t.clientX-touchLook.x)*.006;pitch-=(t.clientY-touchLook.y)*.005;pitch=Math.max(-1.1,Math.min(1.1,pitch));touchLook={x:t.clientX,y:t.clientY};}},{passive:true});
renderer.domElement.addEventListener('touchend',()=>touchLook=null);
const joystick=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joy={x:0,y:0};
joystick.addEventListener('pointerdown',e=>{joystick.setPointerCapture(e.pointerId);updateJoy(e)});
joystick.addEventListener('pointermove',e=>{if(e.buttons)updateJoy(e)});
joystick.addEventListener('pointerup',()=>{joy={x:0,y:0};stick.style.transform='translate(0,0)'});
function updateJoy(e){const r=joystick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),scale=Math.min(1,30/(len||1));joy={x:dx/30*scale,y:dy/30*scale};stick.style.transform=`translate(${joy.x*30}px,${joy.y*30}px)`;}

const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
  camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
  if(walking){
    let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y;
    let s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;
    const dir=new THREE.Vector3(s,0,-f);if(dir.length()>1)dir.normalize();
    dir.applyAxisAngle(new THREE.Vector3(0,1,0),yaw);
    camera.position.addScaledVector(dir,dt*3.1);
    camera.position.x=THREE.MathUtils.clamp(camera.position.x,-3.2,3.2);
    camera.position.z=THREE.MathUtils.clamp(camera.position.z,-27.5,11.5);
    camera.position.y=1.7;
    const row=Math.max(0,Math.min(4,Math.floor((10-camera.position.z)/7.2)));
    document.querySelector('#progressBar').style.width=`${Math.min(100,Math.max(0,(row/5)*100))}%`;
    if(!info.classList.contains('visible'))document.querySelector('#progressText').textContent='RECORRIDO EN CURSO';
  }
  renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
