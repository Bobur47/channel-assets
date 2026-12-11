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
const skySpace=skyG('#05061a','#1a1a4a',true),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyKeep=skyG('#1a1040','#5a2a7a',true);
scene.background=skySpace;
// aliens (original design)
const AC=[0x3dff8a,0xff5fa8,0x5ff5ff,0xffd23f,0xff7a2f];
function alien(i){const g=new THREE.Group();const col=AC[Math.floor(i/8)%5];const b=new THREE.Mesh(new THREE.SphereGeometry(1.1,16,12),M(col,{roughness:.4}));b.scale.set(1.3,.8,1);g.add(b);
  const d=new THREE.Mesh(new THREE.SphereGeometry(.6,12,10),M(0xdff8ff,{roughness:.1,metalness:.2}));d.position.y=.6;g.add(d);
  for(const x of[-.45,.45]){const e=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),M(0x14235c));e.position.set(x,.15,.85);g.add(e);}
  for(let k=0;k<4;k++){const l=new THREE.Mesh(new THREE.ConeGeometry(.2,.8,6),M(col));l.position.set(-.9+k*.6,-.8,0);l.rotation.x=Math.PI;g.add(l);}return g;}
const AL=[];for(let i=0;i<40;i++){const a=alien(i);scene.add(a);AL.push(a);}
const kill=[...Array(40).keys()].sort((a,b)=>rnd(a*7+1)-rnd(b*7+1));
const cannon=new THREE.Group();const cb=rbox(4,1.4,3,0x3dff8a,.3);cannon.add(cb);const cbar=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,1.8,10),M(0x3dff8a));cbar.position.y=1.4;cannon.add(cbar);scene.add(cannon);
const shots=[0,1,2].map(()=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.3,1.6,.3),new THREE.MeshBasicMaterial({color:0xfff27a}));scene.add(s);return s;});
const boom=[0,1,2].map(()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(1,12,10),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true}));scene.add(s);return s;});
let ALIVE=40;
function swarm(t,alive,cx,cy,sc,rate){ALIVE=alive;const k=Math.floor(t*rate);const ph=k%16;const dx=(ph<8?ph:16-ph)-4;const dy=-Math.floor(k/16)*.6%3;
  AL.forEach((a,i)=>{const r=Math.floor(i/8),c=i%8;const dead=kill.indexOf(i)<40-alive;a.visible=!dead;a.position.set(cx+(-10.5+c*3+dx*.9)*sc,cy+(12-r*2.6+dy)*sc,0);a.scale.setScalar(sc);a.rotation.set(0,Math.sin(t*3+i)*.3,(k%2)*.15-.075);});}
function shoot(t,cx,cy,sc,alive){const killed=kill[Math.max(0,39-alive)];shots.forEach((s,j)=>{const ph=(t*2.2+j/3)%1;s.visible=true;s.position.set(cx+Math.sin(j*2+Math.floor(t*2.2))*6*sc,cy+ph*14*sc,0);s.scale.setScalar(sc);});}
function booms(t,cx,cy,sc){boom.forEach((b,j)=>{const ph=(t*2.5+j/3)%1;b.visible=true;const i=kill[(Math.floor(t*2.5+j/3))%40];const r=Math.floor(i/8),c=i%8;b.position.set(cx+(-10.5+c*3)*sc,cy+(12-r*2.6)*sc,0);b.scale.setScalar((.3+ph*1.4)*sc);b.material.opacity=1-ph;});}
// workshop
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);
const board=new THREE.Group();const pb=rbox(6,.3,4,0x2a9a4a,.05);board.add(pb);for(let i=0;i<10;i++){const ch=rbox(.8+rnd(i)*.8,.4,.6+rnd(i+3)*.6,0x14141a,.05);ch.position.set(-2.4+rnd(i+5)*4.8,.3,-1.4+rnd(i+8)*2.8);board.add(ch);}scene.add(board);
const iron=new THREE.Group();const ih=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,2.4,10),M(0xff3d5a));ih.rotation.z=Math.PI/2;iron.add(ih);const it=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,1.6,8),M(0xc0c8d0,{metalness:.8}));it.rotation.z=Math.PI/2;it.position.x=1.9;iron.add(it);scene.add(iron);
const spark=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:0xfff27a}));scene.add(spark);
const cabF=cabinet(0xff7a2f,tex(200,160,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#3dff8a';for(let r=0;r<4;r++)for(let i=0;i<7;i++){c.beginPath();c.arc(22+i*26,25+r*22,7,0,7);c.fill();}c.fillRect(90,140,20,10);}));scene.add(cabF);
// chip
const chip=new THREE.Group();const cbd=rbox(12,1.6,7,0x1a1a22,.15);chip.add(cbd);const cl8=plane(8,2.4,tex(320,96,(c,w,h)=>{ctxText(c,'8080',w/2,h/2+4,80,'#c8d0dc',null)}));cl8.rotation.x=-Math.PI/2;cl8.position.y=.82;chip.add(cl8);
for(let i=0;i<10;i++)for(const s of[-1,1]){const p=rbox(.5,.3,1.4,0xd8d8e0,.02,{metalness:.8});p.position.set(-5.4+i*1.2,-.3,s*4.1);chip.add(p);}scene.add(chip);
const heat=[0,1,2,3,4].map(i=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),M(0x5ff5ff,{roughness:.1}));d.scale.set(1,1.4,1);scene.add(d);return d;});
// speaker + notes
const spk=new THREE.Group();const sb=rbox(7,9,4,0x2a2a35,.3);spk.add(sb);for(const [y,r] of[[2,2.2],[-2.2,1.4]]){const cn=new THREE.Mesh(new THREE.CylinderGeometry(r,r*.6,.6,24),M(0x5a5a68));cn.rotation.x=Math.PI/2;cn.position.set(0,y,2.2);spk.add(cn);}scene.add(spk);
const noteT=tex(128,160,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.ellipse(44,124,28,20,-.4,0,7);c.fill();c.fillRect(64,20,12,104);c.fillRect(64,20,50,14);});
const notes=[0,1,2,3,4,5].map(()=>{const n=plane(2,2.5,noteT,{transparent:true});scene.add(n);return n;});
const qs=qbub();
// cast
const B=bot();scene.add(B);const N=human({shirt:0x3a7aff,pants:0x2a2a4a,hair:0x1a1a1a});scene.add(N);
const SC=[[0,'hook'],[3.50,'year'],[9.10,'cpu'],[12.65,'fewer'],[18.20,'bug'],[19.60,'keep'],[23.58,'music'],[26.13,'end']];
const PROPS=[...AL,cannon,...shots,...boom,room,desk,board,iron,spark,cabF,chip,...heat,spk,...notes,qs];const CAST=[B,N];
function update(t){const {id,lt}=begin(t);scene.background=skySpace;ALIVE=40;
  if(id==='hook'){const alive=Math.max(6,40-Math.floor(lt*10));swarm(t,alive,0,1,.75,3+(40-alive)*.45);shoot(t,0,-1,.75,alive);booms(t,0,1,.75);place(cannon,Math.sin(t*2)*6,-1.5,0,0,.75);orbit(0,7,0,26,0,.6);}
  if(id==='year'){scene.background=skyRoom;room.visible=true;place(desk,0,0,0,0,1);desk.position.y=0;place(N,0,0,-4.5,0,1);idle(N,t,.3);N.userData.aR.rotation.set(-1.1+Math.sin(t*6)*.1,0,0);N.userData.aL.rotation.set(-1,0,0);
    place(board,-1,2.25,-1.5,0,.8);place(iron,1.6,2.9,-1.2,-.3,1);spark.visible=Math.sin(t*20)>0;spark.position.set(3.3,2.6,-1.1);place(cabF,-12,0,-6,.35,1);
    place(B,9,0,4,-.6,.4);idle(B,t);orbit(0,4,0,21,.2+lt*.03,3);}
  if(id==='cpu'){swarm(t,40,0,6,.7,1.5);warm.intensity=40+Math.sin(t*10)*25;warm.color.setHex(0xff3a2a);warm.position.set(0,6,6);place(chip,0,2,4,0,1);chip.rotation.set(.5,Math.sin(t*1.3)*.15,Math.sin(t*25)*.015);
    heat.forEach((d,i)=>{d.visible=true;const ph=(t*.8+i/5)%1;d.position.set(-5+i*2.5,3.5+ph*-3,6+ph*2);});place(B,9,0,8,-.6,.4);idle(B,t);orbit(0,7,2,22,Math.sin(lt*.5)*.1,1.5);}
  if(id==='fewer'){const alive=Math.max(5,40-Math.floor(lt*7));swarm(t,alive,0,1,.75,3+(40-alive)*.5);shoot(t,0,-1,.75,alive);booms(t,0,1,.75);place(cannon,Math.sin(t*2.5)*6,-1.5,0,0,.75);orbit(0,7,0,26,Math.sin(lt*.3)*.1,.6);}
  if(id==='bug'){swarm(t,5,0,8,1,22);place(B,0,0,8,0,.5);idle(B,t);B.userData.body.rotation.z=Math.sin(t*8)*.1;orbit(0,8,0,22,0,1);}
  if(id==='keep'){scene.background=skyKeep;swarm(t,5,0,9,1,22);place(N,-3,0,6,.2,1);idle(N,t);cheer(N,t);hop(N,t,3,.8);place(B,5,0,7,-.4,.45);idle(B,t);cheer(B,t);orbit(0,7,2,22,.1,1);}
  if(id==='music'){scene.background=skyKeep;place(spk,0,5,0,0,1);spk.scale.setScalar(1+Math.max(0,Math.sin(t*(6+lt*4)))*.05);
    notes.forEach((n,i)=>{n.visible=true;const sp=.5+lt*.35;const ph=(t*sp+i/6)%1;n.position.set(Math.sin(i*2.1)*(3+ph*9),6+ph*9,2+ph*3);n.lookAt(cam.position);n.material.opacity=1-ph;});
    swarm(t,5,0,14,.6,22);place(B,8,0,7,-.5,.42);idle(B,t);hop(B,t,4,.6);orbit(0,8,0,22,Math.sin(lt*.4)*.1,1);}
  if(id==='end'){scene.background=skyKeep;swarm(t,3,0,12,.7,20);place(B,0,0,5,0,.55);idle(B,t);qs.visible=true;qs.position.set(6,10,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);}
  finish();}
