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
const skA=skyG('#2a2f5a','#4a4a7a'),skSpace=skyG('#05051a','#1a1040',true),skFun2=skyG('#3a1a6a','#ff5fa8',true),skRetro=skyG('#3a1a10','#7a3a2a');
const shmT=tex(160,120,(c,w,h)=>{c.fillStyle='#05051a';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<30;i++)c.fillRect(rnd(i)*w,rnd(i+9)*h,2,2);c.fillStyle='#5ff5ff';c.beginPath();c.moveTo(30,60);c.lineTo(14,52);c.lineTo(14,68);c.fill();c.fillStyle='#ff5a3a';for(let i=0;i<4;i++){c.beginPath();c.arc(100+i*14,30+i*20,6,0,7);c.fill();}});
const tv=G();tv.add(rbox(10,7.5,6,0x6a6a72,.3));const tvs=plane(8,6,shmT);tvs.position.z=3.02;tv.add(tvs);
const cons=G();cons.add(rbox(6,1.4,4,0xd8d4cc,.2));const cs=rbox(4,.3,1,0x2a2a30,.1);cs.position.set(0,.75,.6);cons.add(cs);
const room=mkRoom(0x5a3a2a,0x4a3a2a);const desk=mkDesk();desk.children.forEach((m,i)=>{if(i>2)m.visible=false});scene.add(desk);
// own ship
function ship(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.ConeGeometry(1,4,12),M(0xe8f0ff,{metalness:.3,roughness:.4}));b.rotation.z=-Math.PI/2;g.add(b);const w=rbox(1.6,.25,4.6,0x3a7aff,.1);w.position.x=-.6;g.add(w);const ck=new THREE.Mesh(new THREE.SphereGeometry(.55,12,8),M(0x5ff5ff,{emissive:0x1a5a6a}));ck.position.set(.4,.45,0);g.add(ck);const fl=new THREE.Mesh(new THREE.ConeGeometry(.5,1.6,10),new THREE.MeshBasicMaterial({color:0xffa03a}));fl.rotation.z=Math.PI/2;fl.position.x=-2.6;g.add(fl);g.userData.fl=fl;g.scale.setScalar(1.7);scene.add(g);return g;}
const SH=ship();
const foes=[...Array(9)].map((_,i)=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,0),M([0xff5a3a,0xff3d7f,0xffa03a][i%3],{flatShading:true}));scene.add(m);return m;});
const rocks=[...Array(10)].map((_,i)=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1+rnd(i)*1.4,0),M(0x6a6a7a,{flatShading:true}));scene.add(m);return m;});
const boom=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.8}));scene.add(boom);
const shield=new THREE.Mesh(new THREE.SphereGeometry(3,20,14),new THREE.MeshBasicMaterial({color:0x5ff5ff,transparent:true,opacity:.25,depthWrite:false}));scene.add(shield);
const lasers=[...Array(6)].map(()=>{const l=new THREE.Mesh(new THREE.BoxGeometry(5,.25,.25),new THREE.MeshBasicMaterial({color:0x3dff8a}));scene.add(l);return l;});
const opts=[...Array(2)].map(()=>{const o=new THREE.Mesh(new THREE.SphereGeometry(.7,12,10),new THREE.MeshBasicMaterial({color:0xff9a3a}));scene.add(o);return o;});
// gamepad
const pad=G();pad.add(rbox(14,6,2,0x3a3a44,.8));const dp1=rbox(3.6,1.1,.8,0x14141a,.1),dp2=rbox(1.1,3.6,.8,0x14141a,.1);dp1.position.set(-3.6,0,1.1);dp2.position.set(-3.6,0,1.1);pad.add(dp1);pad.add(dp2);
const bB=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.6,20),M(0xff3d5a));bB.rotation.x=Math.PI/2;bB.position.set(2.6,-.6,1.2);pad.add(bB);const bA=bB.clone();bA.position.set(4.6,.6,1.2);pad.add(bA);
const lbT=tex(64,64,(c,w,h)=>{ctxText(c,'B',w/2,h/2,40,'#fff',null)});const laT=tex(64,64,(c,w,h)=>{ctxText(c,'A',w/2,h/2,40,'#fff',null)});const lb=plane(1.2,1.2,lbT);lb.position.set(2.6,-.6,1.55);pad.add(lb);const la=plane(1.2,1.2,laT);la.position.set(4.6,.6,1.55);pad.add(la);
const pads=[...Array(6)].map(()=>{const p=pad.clone();scene.add(p);return p;});
const qs=qbub();
const B=bot();scene.add(B);const HS=human({shirt:0x3a5a8a,pants:0x2a2a3a,hair:0x1a1a1a});scene.add(HS);
const CR=[human({shirt:0xff5a3a,pants:0x2a2a4a}),human({shirt:0x2fbf5a,pants:0x3a3a5a,hair:0x8a5a2a}),human({shirt:0xffd23f,pants:0x2a2a4a,hair:0x1a1a1a})];CR.forEach(p=>scene.add(p));
const SC=[[0,'hook'],[4.85,'port'],[10.38,'hard'],[14.45,'combo'],[22.92,'power'],[25.68,'legend'],[29.5,'end']];
const KEYS=[16.67,17.28,17.99,18.66,19.35,20.04,20.76,21.32,21.93,22.34];const KD=['u','u','d','d','l','r','l','r','b','a'];
const PROPS=[tv,cons,room,desk,SH,...foes,...rocks,boom,shield,...lasers,...opts,pad,...pads,qs];const CAST=[B,HS,...CR];
function space(t,lt,dead){scene.background=skSpace;rocks.forEach((r,i)=>{r.visible=true;const x=((20-((t*6+i*7)%44)));r.position.set(x,-4+rnd(i)*14+(i%2)*2,-8-rnd(i+3)*10);r.rotation.set(t+i,t*.7,0);});
  foes.forEach((f,i)=>{if(i>5)return;f.visible=true;const x=14-((t*4+i*5)%30);f.position.set(x,2+Math.sin(t*2+i)*4,0);f.rotation.set(t*2,t,0);});}
function update(t){const {id,lt}=begin(t);scene.background=skA;
  if(id==='hook'){space(t,lt);SH.visible=true;SH.position.set(-6,2+Math.sin(t*3)*1.5,0);SH.userData.fl.scale.setScalar(1+Math.sin(t*30)*.3);if(lt>2.6){const q=cl((lt-2.6)/.4);boom.visible=true;boom.position.copy(SH.position);boom.scale.setScalar(q*5);boom.material.opacity=.9*(1-q);if(lt>2.8)SH.visible=false;}
    place(B,6,-4,4,-.4,.4);B.visible=false;orbit(-1,3,0,20,0,.3);}
  if(id==='port'){scene.background=skRetro;room.visible=true;place(desk,0,0,0,0,1);place(tv,0,6.4,-1,0,.75);place(cons,-3.5,2.4,2,0,.6);place(HS,0,0,6.5,Math.PI,1);idle(HS,t);typing(HS,t);place(B,10,0,5,-.6,.4);idle(B,t);orbit(2,5,2,20,.55+lt*.04,2.2);}
  if(id==='hard'){space(t,lt);SH.visible=true;const cyc=lt%1.35;SH.position.set(-6+cyc*4,1,0);if(cyc>1){SH.visible=false;boom.visible=true;boom.position.set(-6+4,1,0);const q=(cyc-1)/.35;boom.scale.setScalar(q*5);boom.material.opacity=.9*(1-q);}OV.lives=Math.max(0,3-Math.floor(lt/1.35));orbit(-1,2,0,20,0,.3);}
  if(id==='combo'){scene.background=skA;room.visible=true;place(pad,0,3.5,0,0,1.05);pad.rotation.x=-.25+Math.sin(t)*.04;const tt=t;let cur=-1;KEYS.forEach((k,i)=>{if(tt>=k)cur=i});dp1.position.z=1.1;dp2.position.z=1.1;bB.position.z=1.2;bA.position.z=1.2;dp1.rotation.set(0,0,0);dp2.rotation.set(0,0,0);
    if(cur>=0&&tt-KEYS[cur]<.3){const d=KD[cur];if(d==='u')dp2.rotation.x=-.35;if(d==='d')dp2.rotation.x=.35;if(d==='l')dp1.rotation.y=-.35;if(d==='r')dp1.rotation.y=.35;if(d==='b')bB.position.z=.8;if(d==='a')bA.position.z=.8;}
    OV.keys=cur+1;place(HS,-10,0,4,.5,.9);idle(HS,t);typing(HS,t);place(B,10,0,4,-.5,.4);idle(B,t);orbit(0,7,0,18,0,1.2);}
  if(id==='power'){space(t,lt);SH.visible=true;SH.position.set(-4,1,0);shield.visible=true;shield.position.copy(SH.position);shield.scale.setScalar(1.6+Math.sin(t*8)*.05);opts.forEach((o,i)=>{o.visible=true;o.position.set(-6.5,1+(i?2.6:-2.6),0);});
    lasers.forEach((l,i)=>{l.visible=true;const k=((t*3+i/6)%1);l.position.set(-3+k*24,1+[0,2.6,-2.6,0,2.6,-2.6][i],0);});foes.forEach((f,i)=>{if(i>5)return;if(Math.sin(t*5+i)>.6){f.scale.setScalar(.3);}else f.scale.setScalar(1);});orbit(-1,2,0,20,0,.3);}
  if(id==='legend'){scene.background=skFun2;pads.forEach((p,i)=>{const q=back(cl((lt-i*.15)/.35));p.visible=q>0;const a=i/6*Math.PI*2+lt*.4;p.position.set(Math.cos(a)*13,9+Math.sin(a)*3,Math.sin(a)*4-4);p.scale.setScalar(q*.45+.001);p.rotation.set(-.2,Math.sin(t+i)*.4,0);});
    CR.forEach((P,i)=>{place(P,-7+i*7,0,0,0,.9);idle(P,t);cheer(P,t+i);hop(P,t+i*.3,4,.6);});place(B,0,0,7,0,.45);idle(B,t);cheer(B,t);orbit(0,6,0,24,Math.sin(lt*.4)*.15,1.2);}
  if(id==='end'){scene.background=skFun2;place(pad,0,4,-6,0,.6);pad.rotation.y=Math.sin(t)*.3;place(B,0,0,4,0,.55);idle(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
