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
const skyForest=skyG('#6ac0ff','#dff4ff'),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyNight=skyG('#05060f','#1a1430',true),skyHit=skyG('#2a1040','#ff5fa8',true);
scene.background=skyForest;
// forest
const forest=G();const fg=new THREE.Mesh(new THREE.CircleGeometry(80,40),M(0x6ab04a,{roughness:1}));fg.rotation.x=-Math.PI/2;fg.position.y=-1.5;forest.add(fg);
for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const r=22+rnd(i)*12;const tr=new THREE.Group();const tk=rbox(1.4,6,1.4,0x7a4a2a,.2);tk.position.y=1.5;tr.add(tk);const cr=new THREE.Mesh(new THREE.ConeGeometry(4,9,8),M(0x2f8a3a,{flatShading:true}));cr.position.y=8;tr.add(cr);tr.position.set(Math.cos(a)*r,0,Math.sin(a)*r-6);forest.add(tr);}
const logs=[0,1,2].map(i=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,6,12),M(0xa0703a));l.rotation.z=Math.PI/2;l.position.set(-6+i*.3,-.7+i*1.5,-2);forest.add(l);return l;});
// beaver (original) — friendly and creepy versions
function beaver(creepy){const g=new THREE.Group();const col=creepy?0x6a5a4a:0xa86a3a;const body=rbox(3.2,4,2.6,col,1);body.position.y=2.4;g.add(body);const head=rbox(3,2.6,2.6,col,1);head.position.y=5.6;g.add(head);
  for(const x of[-.7,.7]){const e=new THREE.Mesh(new THREE.SphereGeometry(creepy?.45:.35,12,10),new THREE.MeshBasicMaterial({color:creepy?0xfff2a0:0xffffff}));e.position.set(x,6,1.3);g.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(creepy?.12:.18,8,6),M(0x14141a));p.position.set(x,6,1.7);g.add(p);}
  const teeth=rbox(.9,.7,.2,0xfff8e0,.05);teeth.position.set(0,4.9,1.32);g.add(teeth);const nose=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),M(0x2a1a14));nose.position.set(0,5.5,1.4);g.add(nose);
  const tail=rbox(2,.4,3.4,0x5a3a2a,.2);tail.position.set(0,.6,-2.4);g.add(tail);for(const x of[-1.1,1.1]){const ea=new THREE.Mesh(new THREE.SphereGeometry(.5,8,6),M(col));ea.position.set(x,6.9,0);g.add(ea);}
  if(creepy){const sh=rbox(3.25,.25,2.65,0x9aa0aa,.05,{metalness:.8});sh.position.y=3.4;g.add(sh);const jaw=rbox(2,.3,.2,0x9aa0aa,.05,{metalness:.8});jaw.position.set(0,4.5,1.32);g.add(jaw);}
  return g;}
const BV=beaver(false);scene.add(BV);const BR=beaver(true);scene.add(BR);
// review cards
function card(txt,col){return plane(8,2.4,tex(400,120,(c,w,h)=>{c.fillStyle='#ffffff';c.beginPath();c.roundRect(4,4,w-8,h-8,24);c.fill();c.fillStyle=col;c.fillRect(20,30,60,60);ctxText(c,txt,238,62,22,'#14235c',null);}));}
const revs=[card('«ЖУТКИЙ РОБОТ»','#ff3d5a'),card('«ОЧЕНЬ СТРАШНО»','#ff7a2f'),card('«КАК АНИМАТРОНИК»','#8a7aff'),card('«ПУГАЕТ ДЕТЕЙ»','#ff3d5a')];revs.forEach(r=>scene.add(r));
// room + idea bulb
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);
const bulb=new THREE.Group();const bg=new THREE.Mesh(new THREE.SphereGeometry(1.4,16,12),new THREE.MeshBasicMaterial({color:0xfff27a}));bulb.add(bg);const bb=rbox(1,1,1,0x9aa0aa,.1);bb.position.y=-1.5;bulb.add(bb);scene.add(bulb);
const rays=[0,1,2,3,4,5].map(i=>{const r=rbox(.25,1.2,.25,0xfff27a,.05);scene.add(r);return r;});
// night office
const office=mkRoom(0x1a1a2a,0x14141e);const chair=rbox(3,3,3,0x2a2a35,.3);office.add(chair);chair.position.set(0,0,0);
const mons=[0,1,2].map(i=>{const m=new THREE.Group();const mb=rbox(4,3,2,0x2a2a30,.2);m.add(mb);const ms=plane(3.4,2.4,tex(160,110,(c,w,h)=>{c.fillStyle='#0a1a14';c.fillRect(0,0,w,h);c.strokeStyle='#3dff8a';c.lineWidth=2;c.strokeRect(20,20,120,70);ctxText(c,'CAM '+(i+1),80,55,24,'#3dff8a',null);}));ms.position.z=1.02;m.add(ms);m.position.set(-5+i*5,5,-3);office.add(m);return m;});
const door=rbox(7,12,.6,0x0a0a12,.05);door.position.set(8,4.5,-11);office.add(door);
const glowE=[0,1].map(i=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.4,10,8),new THREE.MeshBasicMaterial({color:0xfff2a0}));scene.add(e);return e;});
const stars=[0,1,2,3,4].map(()=>{const s=plane(2.4,2.4,tex(96,96,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?18:44;c.lineTo(48+Math.cos(a)*r,48+Math.sin(a)*r);}c.fill();}),{transparent:true});scene.add(s);return s;});
const qs=qbub();
const B=bot();scene.add(B);const C=coder();scene.add(C);const G1=human({shirt:0x3a5aff,pants:0x1a1a2a,hair:0x1a1a1a});const cap=rbox(2.6,.6,2.8,0x14235c,.2);cap.position.y=7.1;G1.userData.body.add(cap);scene.add(G1);
const crowd=[0,1,2,3].map(i=>{const h=human({shirt:[0xff5fa8,0x5ff5ff,0xffd23f,0x3dff8a][i],pants:0x2a2f4a,hair:[0x3a2416,0x1a1a1a,0x8a4a2a,0xe8c060][i]});scene.add(h);return h;});
const SC=[[0,'hook'],[3.59,'game'],[8.35,'reviews'],[13.19,'sad'],[16.16,'idea'],[20.42,'made'],[24.58,'hit'],[27.70,'end']];
const PROPS=[forest,BV,BR,...revs,room,desk,bulb,...rays,office,...glowE,...stars,qs];const CAST=[B,C,G1,...crowd];
function update(t){const {id,lt}=begin(t);scene.background=skyForest;
  if(id==='hook'){scene.background=skyNight;hemi.intensity=.7;place(BR,0,-1.5,0,0,1.2);BR.rotation.y=Math.sin(t*.7)*.15;warm.intensity=50;warm.color.setHex(0xff5a3a);warm.position.set(0,4,8);place(B,6,0,5,-.5,.4);idle(B,t);sad(B);orbit(0,5,0,14-lt,.1,.5);}
  if(id==='game'){forest.visible=true;place(BV,0,-1.5,0,.3,1);BV.position.y=-1.5+Math.abs(Math.sin(t*4))*.4;logs.forEach((l,i)=>{l.rotation.y=Math.sin(t+i)*.05;});place(B,7,0,5,-.6,.4);idle(B,t);cheer(B,t);orbit(0,5,0,20,.2+lt*.04,2);}
  if(id==='reviews'){scene.background=skyRoom;hemi.intensity=1.1;orbit(0,8,0,17,0,.5);place(BR,0,-1.5,-2,0,1.3);revs.forEach((r,i)=>{r.visible=lt>.3+i*.9;r.position.set((i%2?2:-2),14-i*2.4,3+i*.2);r.scale.setScalar(.72*back(cl((lt-.3-i*.9)/.35))+.001);r.lookAt(cam.position);});place(B,6,0,4,-.6,.4);idle(B,t);sad(B);orbit(0,8,0,17,0,.5);}
  if(id==='sad'){scene.background=skyRoom;room.visible=true;hemi.intensity=.9;place(desk,0,0,0,0,1);place(C,0,0,-4.5,0,1);idle(C,t,.2);sad(C);C.userData.body.rotation.x=.4;place(B,8,0,4,-.6,.4);idle(B,t);sad(B);orbit(0,5,0,20,.15,2);}
  if(id==='idea'){scene.background=skyRoom;room.visible=true;place(desk,0,0,0,0,1);place(C,0,0,-4.5,0,1);idle(C,t);if(lt>.6){cheer(C,t);}bulb.visible=lt>.4;bulb.position.set(0,13,-4.5);bulb.scale.setScalar(back(cl((lt-.4)/.4))+.001);
    rays.forEach((r,i)=>{r.visible=lt>.6;const a=i/6*Math.PI*2+t;r.position.set(Math.cos(a)*2.6,13+Math.sin(a)*2.6,-4.5);r.rotation.z=a-Math.PI/2;});place(B,8,0,4,-.6,.4);idle(B,t);hop(B,t,3,.5);orbit(0,7,0,20,.15,2);}
  if(id==='made'){scene.background=skyNight;office.visible=true;hemi.intensity=.6;sun.intensity=.5;warm.intensity=40;warm.color.setHex(0x3dff8a);warm.position.set(0,6,2);idle(G1,t,.4);G1.userData.body.rotation.y=Math.sin(t*1.2)*.4;
    const bz=-10+cl((lt-1)/3)*3;place(BR,8,-1.5,bz,-.5,1);glowE.forEach((e,i)=>{e.visible=true;e.position.set(8+(i?.6:-.6),4.6,bz+1.5);});place(G1,-3,0,2,Math.PI-.3,1);orbit(2,5,-3,17,-.35,1.5);}
  if(id==='hit'){scene.background=skyHit;room.visible=true;hemi.intensity=1.3;crowd.forEach((h,i)=>{place(h,-9+i*6,0,0,0,1);idle(h,t+i);cheer(h,t+i*.3);hop(h,t+i*.2,3,.5);});
    stars.forEach((s,i)=>{s.visible=true;const ph=(t*.6+i/5)%1;s.position.set(-10+i*5,6+ph*12,2);s.lookAt(cam.position);s.rotation.z=t*2+i;});place(B,0,0,6,0,.42);idle(B,t);cheer(B,t);orbit(0,6,0,22,Math.sin(lt*.5)*.1,1.5);}
  if(id==='end'){scene.background=skyNight;hemi.intensity=.9;place(BR,-5,-1.5,-3,.4,1);place(B,3,0,4,-.3,.55);idle(B,t);qs.visible=true;qs.position.set(7,11,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);}
  finish();}
