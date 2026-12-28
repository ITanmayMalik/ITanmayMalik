import * as T from 'three';
export function buildDistrict({scene,box,label,projects,clickables}){
 const places=[],walls=[],cream=0xf4d7ad,dark=0x293437;
 function roof(g,x,y,z,w,d){const mesh=new T.Mesh(new T.ConeGeometry(1,1,4),new T.MeshStandardMaterial({color:0x496253}));mesh.scale.set(w*.72,3,d*.72);mesh.rotation.y=Math.PI/4;mesh.position.set(x,y,z);mesh.castShadow=true;g.add(mesh)}
 function window(g,x,y,z,w=2,h=2){box(w+.3,h+.3,.18,cream,x,y,z,g);box(w,h,.22,0x49696b,x,y,z+.13,g);box(.08,h,.25,cream,x,y,z+.27,g)}
 function door(g,x,z){box(2.3,3.9,.25,dark,x,2.4,z,g);box(.15,.15,.2,0xe6b663,x+.7,2.4,z+.2,g)}
 function sign(g,text,x,y,z,w){const s=label(text,w,1.6);s.position.set(x,y,z);g.add(s);return s}
 const coords=[[-27,-25],[0,-31],[28,-23],[29,24],[0,32],[-28,24]];
 projects.forEach((p,i)=>{
 const [x,z]=coords[i],g=new T.Group();g.position.set(x,0,z);if(z<0)g.rotation.y=0;else g.rotation.y=Math.PI;scene.add(g);
 box(23,.45,21,0xe7bd8d,0,.1,0,g);box(21,.16,19,0xf8d9b1,0,.42,0,g);
 if(i===0){
 box(12,10,8,0xd38a53,-2,5.5,-2,g);box(5,15,6,0xebbb80,5,8,-3,g);box(13,.6,9,cream,-2,10.8,-2,g);box(6,.7,7,cream,5,15.5,-3,g);
 for(let y of [3,6.5,9])for(let u of [-6,-2,2])window(g,u,y,2.15,1.7,2);
 for(let y of [4,8,12])window(g,5,y,.15,2.7,2.3);
 door(g,-2,2.4);sign(g,'THE NOX PROJECTS',-1,12,2.6,14);
 for(let j=0;j<3;j++)box(4-j*.5,.2,2,cream,-2,.6+j*.2,4+j*.6,g)
 }else if(i===1){
 box(17,6,9,cream,0,3.5,-2,g);box(18,.45,10,0xc6724a,0,6.8,-2,g);box(6,4,7,0xda9463,4,8.8,-2,g);
 for(let j=0;j<4;j++)window(g,-6+j*4,3,2.7,3,3.5);
 sign(g,'NOX STUDIO',0,8.1,3.1,12);for(let j=0;j<3;j++){const art=box(2.3,2.5,.15,[0xd06a4d,0x4d7778,0xd2ad58][j],-5+j*5,2.4,4,g);art.rotation.z=(j-1)*.12}
 }else if(i===2){
 box(16,7,9,0x587461,0,4,-2,g);box(18,.5,11,cream,0,7.8,-2,g);
 for(let j of [-6,-2,2,6]){box(.7,6,1,cream,j,3.8,3,g);window(g,j,4,2.65,2,3)}
 door(g,0,3);sign(g,'NOX ARCHIVE',0,9,3.4,13);
 for(let j=0;j<4;j++)box(10-j*.8,.18,1.4,cream,0,.5+j*.18,5-j*.5,g)
 for(let j=0;j<3;j++){box(1.1,2.5,1.5,[0xc78851,0xdec57c,0x9a604b][j],-6+j*1.2,1.8,5,g)}
 }else if(i===3){
 box(16,7,9,0x34343a,0,4,-2,g);box(17,.5,10,0xaa5949,0,7.8,-2,g);
 window(g,-4,3,2.7,5.5,4);window(g,4,3,2.7,5.5,4);door(g,0,2.9);
 for(let j=0;j<9;j++)box(1.9,.22,3.5,j%2?cream:0xba6046,-8+j*2,5.9,4,g);
 sign(g,'NOX. AFTERHOURS',0,8.6,3.2,15);
 for(let j of [-4,4]){box(1,1.7,.3,0xe8bd83,j,2.8,3.2,g);box(1.9,.55,.3,0xe8bd83,j,3.35,3.2,g)}
 }else if(i===4){
 box(12,6,9,0xe7dab9,0,3.5,-2,g);roof(g,0,8,-2,13,10);window(g,-3.5,3,2.7,2.3,2.5);window(g,3.5,3,2.7,2.3,2.5);door(g,0,2.7);
 sign(g,'OLIVE BRANCH',0,7,4.2,12);
 for(let j of [-7.6,7.6]){box(.4,3,.4,0x79634c,j,2,4,g);for(let k=0;k<5;k++){const leaf=new T.Mesh(new T.IcosahedronGeometry(1.2,1),new T.MeshStandardMaterial({color:0x78955c}));leaf.position.set(j+Math.sin(k)*.8,3+k*.4,4+Math.cos(k)*.6);g.add(leaf)}}
 box(4,.4,1,0x9d754f,-5,1,6,g);box(4,1,.3,0x9d754f,-5,1.7,6.4,g);
 }else{
 box(17,6,10,0xc47d5d,0,3.5,-2,g);const r=box(19,.5,11,cream,0,7,-2,g);r.rotation.z=.08;
 for(let j of [-6,-2,2,6])window(g,j,3.3,3.1,3,3.5);
 sign(g,'TAN’S FITNESS',0,8.1,3.6,14);
 box(7,.25,.3,0x596168,-4,2,5,g);for(let j of [-7,-1])box(.65,1.7,1.3,0x353a39,j,2,5,g);
 box(4,.1,2,0x617c75,5,.6,5,g);
 }
 const front=new T.Vector3(0,0,11).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y).add(g.position);
 const plaque=sign(g,'ENTER  /  '+p.name,0,1.1,9,12);plaque.userData.index=i;clickables.push(plaque);
 g.traverse(o=>{if(o.isMesh){o.userData.index=i;if(!clickables.includes(o))clickables.push(o)}});
 const approach=new T.Vector3(0,0,13).applyAxisAngle(new T.Vector3(0,1,0),g.rotation.y).add(g.position);
 const ground=label(p.name.toUpperCase(),17,2.3);ground.rotation.x=-Math.PI/2;ground.position.set(0,.55,7.3);g.add(ground);
 for(const side of [-1,1]){box(3.4,.06,5.5,0xe8c798,side*8,.57,6.8,g);for(const k of [-1,1])box(.07,.06,5,cream,side*8+k*1.6,.61,6.8,g)}
 places.push({x:approach.x,z:approach.z,p});walls.push({x:x,z:z+(z>0?2:-2),hw:8.7,hd:5.7});
 });return {places,walls};
}
