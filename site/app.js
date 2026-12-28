import {buildDistrict} from './buildings.js';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const $=id=>document.getElementById(id),scene=new T.Scene();scene.background=new T.Color('#edac75');scene.fog=new T.Fog('#edac75',100,230);
const renderer=new T.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;$('world').append(renderer.domElement);
const camera=new T.PerspectiveCamera(43,innerWidth/innerHeight,.1,400);camera.position.set(30,31,39);const orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;orbit.maxPolarAngle=Math.PI*.47;orbit.minDistance=15;orbit.maxDistance=100;orbit.target.set(0,0,0);orbit.enablePan=false;
scene.add(new T.HemisphereLight(0xffecd4,0x88554b,2));const sun=new T.DirectionalLight(0xffecd2,2.2);sun.position.set(-35,65,25);sun.castShadow=true;sun.shadow.normalBias=.035;sun.shadow.bias=-.0001;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-90,right:90,top:90,bottom:-90});scene.add(sun);
function box(w,h,d,color,x,y,z,parent=scene){const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color,roughness:.8}));o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
box(180,.6,180,0xdf9a62,0,-.4,0);box(12,.08,150,0xeac299,0,0,0);box(150,.08,12,0xeac299,0,0,0);
for(let i=-70;i<75;i+=9){box(.15,.1,3,0xfff0d8,0,.1,i);box(3,.1,.15,0xfff0d8,i,.1,0)}
function label(text,w=15,h=3){const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#282a28';ctx.fillRect(0,0,1024,256);ctx.strokeStyle='#f4c58d';ctx.lineWidth=9;ctx.strokeRect(12,12,1000,232);ctx.fillStyle='#fff3df';ctx.font='bold 65px system-ui';ctx.textAlign='center';ctx.fillText(text,512,145);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))}
const car=new T.Group();scene.add(car);box(1.8,.6,3.3,0xb54631,0,.9,0,car);box(1.55,.9,1.6,0xf2b56b,0,1.5,-.25,car);box(1.3,.55,.04,0x344446,0,1.6,.58,car);box(1.4,.2,.6,0xdab083,0,.8,1.65,car);const wheels=[];for(const x of [-1,1])for(const z of [-1,1]){const wh=new T.Mesh(new T.CylinderGeometry(.45,.45,.32,12),new T.MeshStandardMaterial({color:0x262726}));wh.rotation.z=Math.PI/2;wh.position.set(x,.5,z);car.add(wh);wheels.push(wh)}for(const x of [-.6,.6])box(.35,.2,.06,0xffedb6,x,1.02,1.68,car);
const projects=await fetch('projects.json').then(r=>r.json()),places=[],clickables=[];
const district=buildDistrict({scene,box,label,projects,clickables});places.push(...district.places);
for(let i=0;i<45;i++){const a=i*2.4,r=50+(i%5)*7,x=Math.sin(a)*r,z=Math.cos(a)*r;box(.45,3,.45,0x805e42,x,1.5,z);const tree=new T.Mesh(new T.ConeGeometry(2,5,5),new T.MeshStandardMaterial({color:i%2?0x8b9d68:0x536952}));tree.position.set(x,5,z);tree.castShadow=true;scene.add(tree)}
let near=-1;const keys=new Set();function open(i){const p=projects[i];$('category').textContent=p.category;$('title').textContent=p.name;$('description').textContent=p.description;$('meta').textContent=p.updated?'Latest repository update '+new Date(p.updated).toLocaleDateString():'Explore the project and its source';$('links').replaceChildren();for(const [text,url] of [['Visit project',p.url],['Source','https://github.com/ITanmayMalik/'+p.repo]]){const link=document.createElement('a');link.textContent=text;link.href=url;link.target='_blank';link.rel='noopener';$('links').append(link)}$('detail').showModal();keys.clear()}
$('close').onclick=()=>$('detail').close();$('map').onclick=()=>$('list').hidden=!$('list').hidden;for(let i=0;i<projects.length;i++){const b=document.createElement('button');b.textContent=String(i+1).padStart(2,'0')+' / '+projects[i].name;b.onclick=()=>{open(i);$('list').hidden=true};$('list').append(b)}
addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys.add(e.key.toLowerCase());if(e.key==='Enter'&&near>=0&&!$('detail').open)open(near)});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key.toLowerCase())};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.key.toLowerCase())});$('hint').onclick=()=>{if(near>=0)open(near)};$('hint').style.cursor='pointer';$('reset').onclick=()=>{car.position.set(0,0,0);car.rotation.y=0;speed=0};
const ray=new T.Raycaster(),mouse=new T.Vector2();let down;renderer.domElement.onpointerdown=e=>down=[e.clientX,e.clientY];renderer.domElement.onpointerup=e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;mouse.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(clickables)[0];if(hit)open(hit.object.userData.index)};
let last=performance.now(),speed=0,steering=0;
const cameraTarget=new T.Vector3(),follow=new T.Vector3(),movement=new T.Vector3();
renderer.setAnimationLoop(t=>{
 const dt=Math.min((t-last)/1000,.04);last=t;
 if(!$('detail').open){
 const throttle=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'));
 const steer=Number(keys.has('a')||keys.has('arrowleft'))-Number(keys.has('d')||keys.has('arrowright'));
 steering=T.MathUtils.damp(steering,steer,7,dt);
 const desired=throttle>0?19:throttle<0?-9:0;
 speed=T.MathUtils.damp(speed,desired,throttle?(speed*throttle<0?5:1.6):1.8,dt);
 if(keys.has(' '))speed=T.MathUtils.damp(speed,0,9,dt);
 const yaw=speed/2.7*Math.tan(steering*.43)/(1+Math.abs(speed)*.065);
 car.rotation.y+=yaw*dt;
 const old=car.position.clone();
 const x=old.x+Math.sin(car.rotation.y)*speed*dt,z=old.z+Math.cos(car.rotation.y)*speed*dt;
 const blocked=district.walls.some(w=>Math.abs(x-w.x)<w.hw+1&&Math.abs(z-w.z)<w.hd+1.5);
 if(blocked){speed=-speed*.12}else{car.position.x=T.MathUtils.clamp(x,-76,76);car.position.z=T.MathUtils.clamp(z,-76,76)}
 wheels.forEach(w=>w.rotation.x+=speed*dt/.45);
 car.rotation.z=T.MathUtils.damp(car.rotation.z,-steering*Math.abs(speed)*.002,8,dt);
 movement.copy(car.position).sub(old);
 camera.position.add(movement.clone().multiplyScalar(.1));
 cameraTarget.copy(car.position);follow.copy(camera.position).sub(orbit.target);
 orbit.target.lerp(cameraTarget,1-Math.exp(-5*dt));
 camera.position.lerp(follow.add(orbit.target),1-Math.exp(-5*dt));
 near=-1;let best=13;places.forEach((p,i)=>{const d=Math.hypot(p.x-car.position.x,p.z-car.position.z);if(d<best){best=d;near=i}});
 $('hint').textContent=near<0?'Explore the district · '+Math.round(Math.abs(speed)*3)+' km/h':'Enter / Tap → '+projects[near].name;
 }
 orbit.update();renderer.render(scene,camera)
});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
