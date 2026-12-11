// ---------- world ----------
function skyG(a,b,stars){return tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h);if(stars){c.fillStyle='#fff';for(let i=0;i<80;i++)c.fillRect(rnd(i)*w,rnd(i+9)*h*.85,1.5,1.5)}})}
function mkRoom(wall,floor){const r=G();const f=rbox(80,1,56,floor,.05);f.position.y=-2;r.add(f);const w=rbox(80,44,1,wall,.02);w.position.set(0,19,-16);r.add(w);return r;}
function mkDesk(){const g=new THREE.Group();const d=rbox(13,.7,6,0x5a3a22,.1);d.position.set(0,1.6,0);g.add(d);for(const x of[-6,6]){const l=rbox(.5,3.6,.5,0x3a2a1a,.1);l.position.set(x,-.2,0);g.add(l);}
  const lid=rbox(5.4,3.6,.3,0x9aa4b4,.2);lid.position.set(0,3.9,-1.2);lid.rotation.x=.18;g.add(lid);const lg=plane(1.2,1.2,tex(64,64,(c,w,h)=>{c.fillStyle='#ffffff';c.beginPath();c.arc(32,32,26,0,7);c.fill();}));lg.position.set(0,3.95,-1.02);lg.rotation.x=.18;g.add(lg);const kb=rbox(5.4,.25,3,0x7a8494,.1);kb.position.set(0,2.05,-2.6);g.add(kb);return g;}
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});
function qbub(){const q=plane(4,3.3,qT);scene.add(q);return q;}
function cabinet(col,scrT){const g=new THREE.Group();const b=rbox(6.4,13,5,col,.3);b.position.y=4.6;g.add(b);const bz=rbox(5.6,4.6,.4,0x14141a,.2);bz.position.set(0,8,2.4);g.add(bz);const s=plane(5,4,scrT);s.position.set(0,8,2.62);g.add(s);
  const cp=rbox(6.6,.8,3,0x2a2a35,.2);cp.position.set(0,4.4,3.2);g.add(cp);const st=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1.2,8),M(0x2a2a30));st.position.set(-1.6,5.2,3.4);g.add(st);const ball=new THREE.Mesh(new THREE.SphereGeometry(.45,12,10),M(0xff3d5a));ball.position.set(-1.6,5.8,3.4);g.add(ball);
  for(let i=0;i<3;i++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.3,12),M([0xffd23f,0x3dff8a,0x5ff5ff][i]));bt.position.set(.3+i*1,4.95,3.4);g.add(bt);}const mq=rbox(6.4,1.8,1.2,0xffd23f,.2);mq.position.set(0,12,1.6);g.add(mq);return g;}
function car(col,police){const g=new THREE.Group();const b=rbox(4.4,1.5,8.4,col,.5);b.position.y=1.3;g.add(b);const top=rbox(3.8,1.4,4.2,police?0xf4f6fa:col,.5);top.position.set(0,2.7,-.4);g.add(top);
  const gl=plane(3.4,1.1,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));gl.position.set(0,2.75,1.72);g.add(gl);
  for(const [x,z] of[[-2.2,2.6],[2.2,2.6],[-2.2,-2.6],[2.2,-2.6]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.7,14),M(0x1a1a1a));w.rotation.z=Math.PI/2;w.position.set(x,.7,z);g.add(w);}
  if(police){const r=new THREE.Mesh(new THREE.BoxGeometry(1.4,.5,.8),new THREE.MeshBasicMaterial({color:0xff2a3a}));r.position.set(-.8,3.65,-.4);g.add(r);const bl=new THREE.Mesh(new THREE.BoxGeometry(1.4,.5,.8),new THREE.MeshBasicMaterial({color:0x2a6aff}));bl.position.set(.8,3.65,-.4);g.add(bl);g.userData.L=[r,bl];const st=rbox(4.5,.5,8.5,0x14235c,.1);st.position.y=1.3;st.scale.set(1.01,1,1.01);g.add(st);}
  return g;}
function flash(c,t){if(c.userData.L){const on=Math.floor(t*8)%2;c.userData.L[0].material.color.setHex(on?0xff2a3a:0x4a0a10);c.userData.L[1].material.color.setHex(on?0x10184a:0x2a6aff);}}
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function typing(p,t){p.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);p.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);}
function punch(p,t,f,right){const u=p.userData;const k=Math.max(0,Math.sin(t*f));(right?u.aR:u.aL).rotation.set(-1.55*k,0,0);}
function sad(p){p.userData.body.rotation.x=.25;p.userData.aL.rotation.set(0,0,-.1);p.userData.aR.rotation.set(0,0,.1);}
let OV=null;let GY=-1.5,NOG=new Set();
function begin(t){const s=sceneAt(t);OV=s;GY=-1.5;NOG=new Set();PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0);o.userData.body.position.y=0;});
  hemi.intensity=1.5;sun.intensity=2.3;warm.intensity=0;warm.color.setHex(0xffd9a0);scene.fog=null;return s;}
function finish(){CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});sun.position.set(cam.position.x-30,50,cam.position.z+30);}
const skyArena=skyG('#ff7a2f','#ffd9a0'),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyHall=skyG('#1a1040','#4a2a6a',true);
scene.background=skyArena;
// arena
const arena=G();const af=new THREE.Mesh(new THREE.CircleGeometry(70,40),M(0xc8885a,{roughness:.95}));af.rotation.x=-Math.PI/2;af.position.y=-1.5;arena.add(af);
for(let i=0;i<8;i++){const b=rbox(8+rnd(i)*6,14+rnd(i+2)*14,6,[0x8a4a7a,0xa05a6a,0x6a4a8a][i%3],.2);b.position.set(-42+i*12,6,-34);arena.add(b);}
const mat=rbox(30,.3,14,0xb03a3a,.05);mat.position.y=-1.4;arena.add(mat);
// generic sedan for bonus stage
const carB=car(0x3a7aff,false);scene.add(carB);
const dents=[0,1,2,3].map(()=>{const p=new THREE.Mesh(new THREE.SphereGeometry(.6,8,6),new THREE.MeshBasicMaterial({color:0xfff27a,transparent:true}));scene.add(p);return p;});
// hit sparks
const sparks=[0,1,2,3,4].map(()=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.8),new THREE.MeshBasicMaterial({color:0xfff27a,transparent:true}));scene.add(s);return s;});
// office
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);
const cabs=[0,1,2].map(i=>{const c=cabinet([0xff3d5a,0x3a7aff,0xffd23f][i],tex(200,160,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff9a3a');g.addColorStop(1,'#ffd9a0');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#3a2a6a';c.fillRect(40,70,26,60);c.fillStyle='#b03a3a';c.fillRect(130,70,26,60);c.fillStyle='#ffd23f';c.fillRect(10,10,80,10);c.fillRect(110,10,80,10);}));scene.add(c);return c;});
const table=rbox(16,.8,8,0xe8e0d0,.2);scene.add(table);
const qs=qbub();
// cast: two original fighters
const F1=human({shirt:0xf4f6fa,pants:0xf4f6fa,hair:0x1a1a1a});const bandA=rbox(4,.5,4,0xff2a3a,.2);bandA.position.y=6.4;F1.userData.body.add(bandA);scene.add(F1);
const F2=human({shirt:0x2a6aff,pants:0x14235c,hair:0xe8c060});scene.add(F2);
const P=coder();scene.add(P);const D1=human({shirt:0xff7a2f,pants:0x2a2a4a,hair:0x3a2416});scene.add(D1);const D2=human({shirt:0x3dff8a,pants:0x2a2a4a,hair:0x1a1a1a});scene.add(D2);
const crowd=[0,1,2,3].map(i=>{const h=human({shirt:[0xff5fa8,0x5ff5ff,0xffd23f,0xff7a2f][i],pants:0x2a2f4a,hair:[0x3a2416,0x1a1a1a,0x8a4a2a,0xe8c060][i]});scene.add(h);return h;});
const B=bot();scene.add(B);
const SC=[[0,'hook'],[2.62,'year'],[6.40,'test'],[11.36,'cancel'],[18.18,'decide'],[22.22,'keep'],[23.52,'found'],[27.85,'end']];
const PROPS=[arena,carB,...dents,...sparks,room,desk,...cabs,table,qs];const CAST=[F1,F2,P,D1,D2,...crowd,B];
let HITS=0;
function combo(t,lt,x1,x2,rate){place(F1,x1,0,0,Math.PI/2,1);place(F2,x2,0,0,-Math.PI/2,1);idle(F1,t,.5);idle(F2,t,.5);punch(F1,t,rate,true);punch(F1,t+Math.PI/rate,rate,false);
  const k=Math.max(0,Math.sin(t*rate));F2.userData.body.rotation.z=-k*.25;F2.position.x=x2+k*.6;F2.userData.aL.rotation.set(-.4,0,-.6);F2.userData.aR.rotation.set(-.4,0,.6);
  F1.userData.lL.rotation.x=.3;F1.userData.lR.rotation.x=-.3;HITS=Math.floor(lt*rate/Math.PI)+1;
  sparks.forEach((s,i)=>{const ph=((t*rate/Math.PI)+i/5)%1;s.visible=ph<.4;s.position.set(x2-1.5+Math.sin(i*3)*.8,4+Math.cos(i*2)*1.2,.5);s.scale.setScalar(.5+ph*2);s.material.opacity=1-ph*2.2;s.rotation.set(t*3,t*2,i);});}
function update(t){const {id,lt}=begin(t);scene.background=skyArena;HITS=0;
  if(id==='hook'){arena.visible=true;combo(t,lt,-3,3,14);place(B,10,0,6,-.6,.4);idle(B,t);cheer(B,t);orbit(0,4,0,20,.15+lt*.05,1.5);}
  if(id==='year'){scene.background=skyHall;room.visible=true;hemi.intensity=1.2;cabs.forEach((c,i)=>place(c,-9+i*9,-1.5,-4,0,1));warm.intensity=40;warm.color.setHex(0xff5fa8);warm.position.set(0,10,6);
    place(B,0,0,6,0,.45);idle(B,t);hop(B,t,3,.6);orbit(0,7,0,24,Math.sin(lt*.5)*.12,1.5);}
  if(id==='test'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.2;place(desk,-12,0,-2,.3,1);place(P,-12.5,0,-6.3,.3,1);idle(P,t,.3);typing(P,t);
    place(carB,7,-1.5,0,Math.PI/2,1);carB.rotation.z=Math.sin(t*30)*.01*(lt>2?1:0);place(F1,1,0,0,Math.PI/2,1);idle(F1,t,.5);punch(F1,t,9,true);
    dents.forEach((d,i)=>{const ph=((t*9/Math.PI)+i/4)%1;d.visible=lt>.8&&ph<.5;d.position.set(4.5,3+i*.6,-1.5+i);d.scale.setScalar(.4+ph*1.5);d.material.opacity=1-ph*2;});
    place(B,12,0,7,-.6,.4);idle(B,t);orbit(-1,4,0,23,.35-lt*.03,2);}
  if(id==='cancel'){arena.visible=true;combo(t,lt,-2.5,2.5,10+lt*2);orbit(0,4.5,0,17,.3-lt*.04,1);}
  if(id==='decide'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.2;place(table,0,1.6,0,0,1);table.position.y=1.6;
    [[P,-5,-5,.5],[D1,0,-6,0],[D2,5,-5,-.5]].forEach(([p,x,z,r])=>{place(p,x,0,z,r,1);idle(p,t+x,.4);p.userData.aL.rotation.set(0,0,-1.2+Math.sin(t*2+x)*.1);p.userData.aR.rotation.set(0,0,1.2-Math.sin(t*2+x)*.1);p.userData.body.rotation.z=Math.sin(t*1.5+x)*.06;});
    place(B,9,0,5,-.6,.4);idle(B,t);orbit(0,5,0,22,Math.sin(lt*.5)*.12,2);}
  if(id==='keep'){scene.background=skyRoom;room.visible=true;place(table,0,1.6,0,0,1);[[P,-5,-5],[D1,0,-6],[D2,5,-5]].forEach(([p,x,z])=>{place(p,x,0,z,0,1);idle(p,t+x);p.userData.aR.rotation.set(-1.4,0,0);});
    place(B,0,0,5,0,.45);idle(B,t);orbit(0,5,0,22,0,2);}
  if(id==='found'){scene.background=skyHall;room.visible=true;hemi.intensity=1.2;warm.intensity=50;warm.color.setHex(0xff5fa8);warm.position.set(0,10,6);cabs.forEach((c,i)=>place(c,-10+i*10,-1.5,-6,0,1));
    crowd.forEach((h,i)=>{place(h,-12+i*7.5,0,3+(i%2)*2,Math.PI*0+(i-1.5)*.15,1);idle(h,t+i);cheer(h,t+i*.3);hop(h,t+i*.2,3,.5);});
    place(B,0,0,9,0,.4);idle(B,t);cheer(B,t);HITS=Math.floor(lt*6)+3;orbit(0,6,0,25,Math.sin(lt*.4)*.1,1.5);}
  if(id==='end'){arena.visible=true;combo(t,lt,-7,-2,8);place(B,6,0,6,-.4,.55);idle(B,t);qs.visible=true;qs.position.set(9,11,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);orbit(0,5,0,22,Math.sin(lt*.6)*.12,2);}
  finish();}
