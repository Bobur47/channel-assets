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
const skyRoom=skyG('#2a2f5a','#4a4a7a'),skyNight=skyG('#0c1030','#3a2050',true),skyHit=skyG('#1a2a6a','#ff8a5a',true),skyLab=skyG('#1d2a4a','#3a5a8a');
scene.background=skyRoom;
// phone screens (original generic art)
function drawArena(c,w,h,land){c.fillStyle='#2a9a5a';c.fillRect(0,0,w,h);c.fillStyle='#3ab06a';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)c.fillRect(i*w/8,j*h/8,w/8,h/8);
  c.fillStyle='#7a5a3a';for(const [x,y] of[[.25,.3],[.7,.55],[.4,.75],[.8,.2]])c.fillRect(x*w-18,y*h-18,36,36);
  const dots=[[.3,.5,'#ff7a2f'],[.6,.35,'#5ff5ff'],[.55,.7,'#ff5fa8'],[.2,.2,'#ffd23f']];dots.forEach(([x,y,col])=>{c.fillStyle=col;c.beginPath();c.arc(x*w,y*h,16,0,7);c.fill();c.strokeStyle='#14235c';c.lineWidth=4;c.stroke();});
  c.fillStyle='rgba(255,255,255,.35)';c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;
  if(land){c.beginPath();c.arc(w*.13,h*.75,h*.13,0,7);c.fill();c.stroke();c.fillStyle='#ff3d5a';c.beginPath();c.arc(w*.88,h*.72,h*.11,0,7);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(w*.76,h*.85,h*.07,0,7);c.fill();}
  else{c.beginPath();c.arc(w*.5,h*.85,w*.12,0,7);c.fill();c.stroke();}}
const scrP=tex(300,600,(c,w,h)=>drawArena(c,w,h,false)),scrL=tex(600,300,(c,w,h)=>drawArena(c,w,h,true));
function mkPhone(s){const g=new THREE.Group();const b=rbox(8.4,16.4,.9,0x14235c,.5,{roughness:.3});g.add(b);const sc=plane(7.4,15,scrP);sc.position.z=.47;g.add(sc);g.userData.sc=sc;g.scale.setScalar(s||1);return g;}
const ph=mkPhone(1);scene.add(ph);
// cancel button
const btn=new THREE.Group();const bb=rbox(6,2.4,6,0x2a2f45,.2);bb.position.y=1.2;btn.add(bb);const cap=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,1.2,24),M(0xff2a3a,{emissive:0x600010,emissiveIntensity:.6}));cap.position.y=3;btn.add(cap);btn.userData.cap=cap;
const lblT=tex(400,120,(c,w,h)=>{c.fillStyle='#ff2a3a';c.beginPath();c.roundRect(0,0,w,h,30);c.fill();ctxText(c,'ОТМЕНА',w/2,h/2+4,70,'#fff',null)});const lbl=plane(6,1.8,lblT);lbl.position.set(0,1.2,3.05);btn.add(lbl);scene.add(btn);
// office
const room=mkRoom(0x3a2f5a,0x3a2f4a);const desk=mkDesk();scene.add(desk);const desk2=mkDesk();scene.add(desk2);
const calC=document.createElement('canvas');calC.width=400;calC.height=420;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;const cal=plane(6,6.3,calT);scene.add(cal);let calY=0;
function drawCal(y,top){if(calY===y)return;calY=y;const g=calC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,400,420);g.fillStyle='#ff3d5a';g.fillRect(0,0,400,110);ctxText(g,top,200,58,44,'#fff',null);ctxText(g,String(y),200,270,130,'#14235c',null);calT.needsUpdate=true;}
const flagT=tex(256,160,(c,w,h)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,w,h);ctxText(c,'ТЕСТ',w/2,h/2+4,70,'#14235c',null)});const flag=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,7,8),M(0xdddddd));pole.position.y=3.5;flag.add(pole);const fl=plane(4,2.5,flagT,{side:THREE.DoubleSide});fl.position.set(2,5.6,0);flag.add(fl);scene.add(flag);
// bars
const bars=G();const barM=[],barL=[];[[-9,9,0x5a7ab0,'ХИТ'],[-3,10.5,0x5a7ab0,'ХИТ'],[3,2.5,0xff7a2f,'МЫ']].forEach(([x,h,col,l],i)=>{const b=rbox(4.6,1,4.6,col,.2);b.position.set(x,0,0);bars.add(b);barM.push([b,h]);
  const lt=plane(4.4,1.6,tex(256,96,(c,w,hh)=>{ctxText(c,l,w/2,hh/2+4,64,'#fff','#14235c',.18)}));lt.position.set(x,0,2.4);barL.push(lt);bars.add(lt);});
const flr=rbox(30,.6,14,0x2a2f45,.1);flr.position.y=-2.3;bars.add(flr);
// cliff
const cliff=G();const rock=rbox(22,14,22,0x6a5a6a,.6);rock.position.set(-6,-8.6,0);cliff.add(rock);const grass=rbox(22.4,.8,22.4,0x3a8a5a,.3);grass.position.set(-6,-1.4,0);cliff.add(grass);
// globe
const globe=G();const gsph=new THREE.Mesh(new THREE.SphereGeometry(7,40,28),M(0x2a6adf,{roughness:.5}));globe.add(gsph);
for(let i=0;i<14;i++){const p=rbox(2.6+rnd(i)*2,.6,2+rnd(i+3)*2,0x3dbf6a,.3);const a=rnd(i+5)*6.28,b=(rnd(i+7)-.5)*2.4;const v=new THREE.Vector3(Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a));p.position.copy(v.multiplyScalar(6.9));p.lookAt(0,0,0);gsph.add(p);}
const minis=[...Array(8)].map((_,i)=>{const m=mkPhone(.32);m.userData.sc.material.map=scrL;scene.add(m);return m;});
const conf=[...Array(16)].map((_,i)=>{const p=rbox(.5,.5,.1,[0xffd23f,0xff5fa8,0x5ff5ff,0x3dff8a][i%4],.02);scene.add(p);return p;});
const qs=qbub();
const B=bot();scene.add(B);const C=coder();scene.add(C);const D=human({shirt:0xff7a2f,pants:0x2a2a4a,hair:0x3a2416});scene.add(D);
const SC=[[0,'hook'],[2.87,'test'],[7.23,'stats'],[12.42,'edge'],[15.12,'rework'],[16.55,'rotate'],[20.61,'launch'],[25.95,'end']];
const PROPS=[ph,btn,room,desk,desk2,cal,flag,bars,cliff,globe,...minis,...conf,qs];const CAST=[B,C,D];
function setPh(x,y,z,rz,s){ph.visible=true;ph.position.set(x,y,z);ph.rotation.set(0,0,rz);ph.scale.setScalar(s);const land=Math.abs(rz)>Math.PI/4;ph.userData.sc.material.map=land?scrL:scrP;ph.userData.sc.rotation.z=land?Math.PI/2*Math.sign(rz):0;ph.userData.sc.scale.set(land?2:1,land?.5:1,1);}
function update(t){const {id,lt}=begin(t);scene.background=skyRoom;
  if(id==='hook'){scene.background=skyNight;room.visible=true;setPh(-4,8,-2,0,.9);ph.rotation.y=.25;place(btn,3,-2,5,-.3,1.3);const pr=Math.max(0,Math.sin(lt*5));btn.userData.cap.position.y=3-pr*.6;place(B,8,0,6,-.5,.45);idle(B,t);B.userData.aL.rotation.set(-1.4,0,0);orbit(2,8,2,25,.1+lt*.05,1.5);}
  if(id==='test'){room.visible=true;place(desk,0,0,0,0,1);place(C,0,0,-4.5,0,1);idle(C,t,.3);typing(C,t);cal.visible=true;cal.position.set(-10,7.5,-14.4);drawCal(2017,'ЛЕТО');place(flag,5,-1.5,-6,-.3,1.1);fl.rotation.y=Math.sin(t*4)*.2;place(B,-8,0,5,.5,.42);idle(B,t);orbit(0,5,0,21,.12+lt*.03,2);}
  if(id==='stats'){scene.background=skyLab;bars.visible=true;place(bars,0,0,0,0,1);barM.forEach(([b,h],i)=>{const q=eo(cl((lt-.2-i*.3)/.8));const hh=.2+h*q;b.scale.y=hh;b.position.y=-2+hh/2;barL[i].position.y=-2+hh+1.1;});place(B,9.5,0,4,-.5,.4);idle(B,t);if(lt>3.8)sad(B);orbit(0,5,0,24,-.1+lt*.03,1.5);}
  if(id==='edge'){scene.background=skyNight;cliff.visible=true;const wob=Math.sin(lt*3)*.18;setPh(4.6,-1,0,0,.6);ph.rotation.set(-.3,0,-.5+wob);ph.position.set(4.4,2.6,0);place(B,-7,0,4,.6,.45);idle(B,t);sad(B);orbit(0,3,0,22,.35,1);}
  if(id==='rework'){room.visible=true;place(desk,-6,0,0,.15,1);place(desk2,6,0,0,-.15,1);place(C,-6.6,0,-4.4,.15,1);place(D,6.6,0,-4.4,-.15,1);[C,D].forEach((p,i)=>{idle(p,t+i,.3);typing(p,t+i);});cal.visible=true;cal.position.set(0,8,-14.4);drawCal(2018,'ГОД');place(B,0,0,6,0,.42);idle(B,t);hop(B,t,4,.8);orbit(0,5,0,22,0,2);}
  if(id==='rotate'){scene.background=skyLab;const q=eio(cl((lt-.4)/1.2));setPh(0,7,0,-q*Math.PI/2,1);place(B,0,0,8,0,.45);idle(B,t);if(lt>.4&&lt<1.8)cheer(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.15,1);}
  if(id==='launch'){scene.background=skyHit;globe.visible=true;place(globe,0,7,-2,0,1);globe.children[0].rotation.y=t*.4;const k=back(cl(lt/.6));globe.scale.setScalar(.01+k);
    minis.forEach((m,i)=>{const a=t*.7+i*.785;m.visible=lt>.5;m.position.set(Math.cos(a)*11,7+Math.sin(a*2)*2,-2+Math.sin(a)*11);m.rotation.set(0,-a,Math.PI/2);});
    conf.forEach((p,i)=>{p.visible=lt>3.9;const pq=cl((lt-3.9)/1.8);p.position.set(Math.sin(i*1.7)*pq*12,10+pq*8-pq*pq*14,Math.cos(i*1.3)*pq*6+4);p.rotation.set(t*4+i,t*3,i);});
    place(B,-6,0,9,.4,.45);idle(B,t);if(lt>3.9)cheer(B,t);orbit(0,6,0,27,lt*.06,2);}
  if(id==='end'){scene.background=skyRoom;room.visible=true;setPh(-6,6,-2,-Math.PI/2,.8);ph.rotation.y=.3;place(B,3,0,4,-.2,.55);idle(B,t);orbit(0,5,2,21,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
