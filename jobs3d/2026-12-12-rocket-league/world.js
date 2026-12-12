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
const skyArena=skyG('#1a2a6a','#ff8a5a',true),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyEmpty=skyG('#14182a','#2a2f45');
scene.background=skyArena;
// arena
const arena=G();const fld=rbox(44,.4,64,0x3aa05a,.05);fld.position.y=-1.6;arena.add(fld);
for(let i=0;i<6;i++){const s=rbox(44,.05,64/12,i%2?0x48b068:0x3aa05a,.01);s.position.set(0,-1.38,-32+64/12*(i*2+.5));arena.add(s);}
const mid=new THREE.Mesh(new THREE.RingGeometry(6,6.5,40),new THREE.MeshBasicMaterial({color:0xffffff}));mid.rotation.x=-Math.PI/2;mid.position.y=-1.35;arena.add(mid);
for(const z of[-31,31]){const gl=new THREE.Group();const gp=rbox(14,8,.6,z<0?0xff7a2f:0x3a7aff,.2);gp.material.transparent=true;gp.material.opacity=.45;gl.add(gp);gl.position.set(0,2.5,z);arena.add(gl);}
const stands=[];for(const x of[-26,26])for(let r=0;r<3;r++){const st=rbox(4,2,64,0x5a5a6a,.1);st.position.set(x+(x<0?-r*4:r*4),r*2,0);arena.add(st);}
const fans=[];for(let i=0;i<40;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.9,8,6),M([0xff5fa8,0x5ff5ff,0xffd23f,0x3dff8a,0xff7a2f][i%5]));const side=i%2?1:-1;f.position.set(side*(26+(i%3)*4),1.6+(i%3)*2,-28+Math.floor(i/2)*2.9);arena.add(f);fans.push(f);}
const ball=new THREE.Mesh(new THREE.SphereGeometry(2.6,24,18),M(0xf4f6fa,{roughness:.3}));scene.add(ball);
function rcar(col){const c=car(col,false);const fl=new THREE.Mesh(new THREE.ConeGeometry(.9,3,12),new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.9}));fl.rotation.x=-Math.PI/2;fl.position.set(0,1.4,-5.6);c.add(fl);c.userData.fl=fl;scene.add(c);return c;}
const cars=[rcar(0x3a7aff),rcar(0xff7a2f),rcar(0x3a7aff),rcar(0xff7a2f)];
// office
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);const desk2=mkDesk();scene.add(desk2);
const calC=document.createElement('canvas');calC.width=400;calC.height=420;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;const cal=plane(6,6.3,calT);scene.add(cal);
function drawCal(y){const g=calC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,400,420);g.fillStyle='#ff3d5a';g.fillRect(0,0,400,110);ctxText(g,'ГОД',200,58,50,'#fff',null);ctxText(g,String(y),200,270,130,'#14235c',null);calT.needsUpdate=true;}
// gift
const gift=new THREE.Group();const gb=rbox(8,6,8,0x3a7aff,.2);gb.position.y=3;gift.add(gb);const lid=new THREE.Group();const lb=rbox(8.6,1.4,8.6,0x2a5adf,.2);lid.add(lb);const rib=rbox(1.2,1.5,8.7,0xffd23f,.05);lid.add(rib);const rib2=rbox(8.7,1.5,1.2,0xffd23f,.05);lid.add(rib2);lid.position.y=6.7;gift.add(lid);
const rb1=rbox(1.2,6.1,8.1,0xffd23f,.05);rb1.position.y=3;gift.add(rb1);scene.add(gift);
const conf=[...Array(14)].map((_,i)=>{const p=rbox(.4,.4,.1,[0xffd23f,0xff5fa8,0x5ff5ff,0x3dff8a][i%4],.02);scene.add(p);return p;});
const qs=qbub();
const B=bot();scene.add(B);const C=coder();scene.add(C);const D=human({shirt:0xff7a2f,pants:0x2a2a4a,hair:0x3a2416});scene.add(D);
const SC=[[0,'hook'],[3.34,'studio'],[8.16,'name'],[12.89,'nobody'],[15.02,'persist'],[18.11,'launch'],[23.51,'millions'],[26.84,'end']];
const PROPS=[arena,ball,...cars,room,desk,desk2,cal,gift,...conf,qs];const CAST=[B,C,D];
function play(t,n,sp){const bx=Math.sin(t*sp*.7)*10,bz=Math.sin(t*sp*.45)*18,by=1.1+Math.abs(Math.sin(t*sp*1.3))*5;ball.visible=true;ball.position.set(bx,by,bz);ball.rotation.set(t*2,t*1.3,0);
  cars.forEach((c,i)=>{if(i>=n){c.visible=false;return;}c.visible=true;const ph=t*sp*.6+i*1.7;const x=bx+Math.sin(ph)*(5+i),z=bz+Math.cos(ph)*(7+i);const jump=Math.max(0,Math.sin(t*sp*1.1+i*2))*3*(i%2);
    c.position.set(x,-1.5+jump,z);c.rotation.set(-jump*.08,Math.atan2(bx-x,bz-z),0);c.userData.fl.scale.set(1,.7+Math.abs(Math.sin(t*20+i))*.6,1);});}
function update(t){const {id,lt}=begin(t);scene.background=skyArena;
  if(id==='hook'){arena.visible=true;play(t,4,1.4);fans.forEach((f,i)=>f.position.y=1.6+(i%3)*2+Math.abs(Math.sin(t*6+i))*.6);orbit(ball.position.x,2,ball.position.z,20,.6+lt*.1,5);}
  if(id==='studio'){scene.background=skyRoom;room.visible=true;place(desk,0,0,0,0,1);place(C,0,0,-4.5,0,1);idle(C,t,.3);typing(C,t);cal.visible=true;cal.position.set(-10,6.5,-14.4);drawCal(2008);place(B,8,0,5,-.6,.42);idle(B,t);orbit(0,5,0,20,.15+lt*.03,2);}
  if(id==='name'){arena.visible=true;play(t,2,1);orbit(0,4,0,24,lt*.15,6);}
  if(id==='nobody'){scene.background=skyEmpty;arena.visible=true;fans.forEach(f=>f.visible=false);hemi.intensity=.9;ball.visible=true;ball.position.set(0,1.1,0);cars.forEach(c=>c.visible=false);cars[0].visible=true;cars[0].position.set(-6,-1.5,4);cars[0].rotation.set(0,.8,0);cars[0].userData.fl.scale.set(1,.01,1);
    place(B,4,0,6,-.3,.5);idle(B,t);sad(B);orbit(0,4,0,22,.3,5);}
  else fans.forEach(f=>f.visible=true);
  if(id==='persist'){scene.background=skyRoom;room.visible=true;place(desk,-6,0,0,.15,1);place(desk2,6,0,0,-.15,1);place(C,-6.6,0,-4.4,.15,1);place(D,6.6,0,-4.4,-.15,1);[C,D].forEach((p,i)=>{idle(p,t+i,.3);typing(p,t+i);});cal.visible=true;cal.position.set(0,8,-14.4);drawCal(Math.min(2015,2008+Math.floor(lt*2.6)));place(B,0,0,6,0,.42);idle(B,t);orbit(0,5,0,22,0,2);}
  if(id==='launch'){scene.background=skyArena;place(gift,0,-1.5,0,.3,1);const op=eio(cl((lt-1.2)/.6));lid.position.y=6.7+op*6;lid.rotation.z=op*.8;
    const cj=cl((lt-1.5)/.8);cars[0].visible=lt>1.5;cars[0].position.set(cj*6,-1.5+Math.sin(cj*Math.PI)*9+3*(1-cj),cj*4);cars[0].rotation.set(-.4*(1-cj),.6,0);
    conf.forEach((p,i)=>{p.visible=lt>1.3;const ph=cl((lt-1.3)/2);p.position.set(Math.sin(i*1.7)*ph*9,6+ph*8-ph*ph*10,Math.cos(i*1.3)*ph*5);p.rotation.set(t*4+i,t*3,i);});place(B,-8,0,5,.4,.42);idle(B,t);cheer(B,t);orbit(0,5,0,22,.15,2);}
  if(id==='millions'){arena.visible=true;play(t,4,1.8);fans.forEach((f,i)=>f.position.y=1.6+(i%3)*2+Math.abs(Math.sin(t*8+i))*.9);orbit(0,3,0,26,lt*.2-.3,12);}
  if(id==='end'){arena.visible=true;play(t,2,.9);place(B,0,0,8,0,.55);idle(B,t);orbit(0,5,8,20,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,11,12);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
