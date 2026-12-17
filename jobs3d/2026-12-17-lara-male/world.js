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
const skA=skyG('#2a2f5a','#4a4a7a'),skStudio=skyG('#3a2a4a','#6a4a6a'),skRuin=skyG('#ff9a5a','#ffe0b0'),skFun2=skyG('#3a1a6a','#ff5fa8',true);
function sketch(kind){return tex(300,380,(c,w,h)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,w,h);c.strokeStyle='#3a3a4a';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.arc(150,95,34,0,7);c.stroke();c.beginPath();c.moveTo(150,130);c.lineTo(150,250);c.moveTo(150,160);c.lineTo(95,215);c.moveTo(150,160);c.lineTo(205,215);c.moveTo(150,250);c.lineTo(110,340);c.moveTo(150,250);c.lineTo(190,340);c.stroke();
  if(kind==='m'){c.fillStyle='#6a4a2a';c.fillRect(100,52,100,12);c.fillRect(120,30,60,26);c.strokeStyle='#6a4a2a';c.lineWidth=5;c.beginPath();c.moveTo(205,215);c.bezierCurveTo(260,240,230,300,280,320);c.stroke();}
  if(kind==='f'){c.strokeStyle='#6a3a1a';c.lineWidth=9;c.beginPath();c.moveTo(178,90);c.bezierCurveTo(215,120,200,170,222,190);c.stroke();}
  if(typeof kind==='number'){c.fillStyle='#3a3a4a';ctxText(c,'#'+kind,250,40,34,'#3a3a4a',null);}});}
const skM=sketch('m'),skF=sketch('f');
const easel=G();const leg1=rbox(.5,14,.5,0x8a5a32,.1);leg1.position.set(-3,5,0);leg1.rotation.z=.12;easel.add(leg1);const leg2=leg1.clone();leg2.position.x=3;leg2.rotation.z=-.12;easel.add(leg2);
const cnv=G();cnv.add(rbox(8,10,.3,0xe8e0d0,.05));const cp=plane(7.4,9.4,skM);cp.position.z=.17;cnv.add(cp);cnv.position.set(0,8,.5);easel.add(cnv);
const pages=[1,2,3,4].map(n=>{const g=G();g.add(plane(5,6.3,sketch(n)));const x1=rbox(6,.5,.3,0xff2a3a,.1);x1.rotation.z=.9;x1.position.z=.1;g.add(x1);const x2=x1.clone();x2.rotation.z=-.9;g.add(x2);g.userData.x=[x1,x2];return g;});
const pageF=G();pageF.add(plane(5,6.3,skF));const glowF=new THREE.Mesh(new THREE.PlaneGeometry(6,7.3),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.5}));glowF.position.z=-.05;pageF.add(glowF);
const room=mkRoom(0x4a3a5a,0x5a4a3a);
function tag(txt,col){const g=G();const tt=tex(420,120,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);ctxText(c,txt,w/2,h/2+4,40,'#fff',null);});g.add(rbox(14.6,4.2,.4,0xffffff,.3));const p=plane(14,4,tt);p.position.z=.22;g.add(p);return g;}
const tag1=tag('ЛАУРА КРУЗ','#5a6a8a'),tag2=tag('ЛАРА КРОФТ','#d8432a');const strike=rbox(15,.6,.4,0xff2a3a,.1);scene.add(strike);
// ruins
const ruins=G();for(let i=0;i<7;i++){const h=4+rnd(i)*8;const c=rbox(2.6,h,2.6,0xc8b48a,.1);c.position.set(-18+i*6,h/2-2,-10-(i%2)*4);ruins.add(c);}const step=rbox(14,2,8,0xb8a47a,.05);step.position.set(0,-1,0);ruins.add(step);
const stars=[...Array(10)].map((_,i)=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshBasicMaterial({color:0xffd23f}));scene.add(s);return s;});
const qs=qbub();
const B=bot();scene.add(B);const TG=human({shirt:0x2a6a5a,pants:0x2a2a3a,hair:0x1a1a1a});scene.add(TG);const BS=suit();BS.userData.case.visible=false;scene.add(BS);
const EX=human({shirt:0xd8742a,pants:0x6a5a3a,hair:0x3a2010});const pony=new THREE.Mesh(new THREE.CapsuleGeometry(.35,2.2,4,8),M(0x3a2010));pony.position.set(0,5.4,-1.7);pony.rotation.x=.35;EX.userData.body.add(pony);scene.add(EX);
const SC=[[0,'hook'],[2.6,'draw'],[7.42,'male'],[10.34,'boss'],[15.55,'tries'],[19.35,'name'],[23.6,'icon'],[26.88,'end']];
const PROPS=[easel,...pages,pageF,room,tag1,tag2,strike,ruins,...stars,qs];const CAST=[B,TG,BS,EX];
[...pages,pageF,tag1,tag2].forEach(o=>scene.add(o));
function update(t){const {id,lt}=begin(t);scene.background=skStudio;
  if(id==='hook'){room.visible=true;place(easel,0,0,-2,0,1);cp.material.map=skM;place(B,8,0,5,-.5,.45);idle(B,t);orbit(0,7,0,22,Math.sin(lt*.5)*.12,1);qs.visible=true;qs.position.set(4.5,15,0);qs.scale.setScalar(back(cl((lt-.6)/.4))+.001);qs.lookAt(cam.position);}
  if(id==='draw'){room.visible=true;place(easel,0,0,-2,0,1);cp.material.map=skM;place(TG,-7,0,2,.7,1);idle(TG,t);TG.userData.aR.rotation.set(-1.6+Math.sin(t*8)*.2,0,-.3);orbit(-2,6,0,22,.35+lt*.03,1.5);}
  if(id==='male'){room.visible=true;place(easel,0,0,-2,0,1.2);cp.material.map=skM;place(TG,-9,0,3,.6,1);idle(TG,t);orbit(0,8,0,19,0,.5);}
  if(id==='boss'){room.visible=true;place(easel,0,0,-2,0,1);cp.material.map=skM;place(BS,8,0,3,-.5,1);idle(BS,t);BS.userData.head.rotation.y=Math.sin(t*6)*.35;if(lt>1){BS.userData.aR.rotation.set(-1.5,0,-.5);}place(TG,-8,0,3,.5,1);idle(TG,t);if(lt>2.5)sad(TG);orbit(0,7,0,23,0,1.3);}
  if(id==='tries'){scene.background=skA;pages.forEach((p,i)=>{const at=i*.6;const q=back(cl((lt-at)/.3));p.visible=q>0;p.position.set(-11+i*5.3,9,0);p.scale.setScalar(q+.001);p.userData.x.forEach(x=>x.visible=lt>at+.45);});
    if(lt>2.6){const q=back(cl((lt-2.6)/.4));pageF.visible=true;pageF.position.set(10.5,9,0.5);pageF.scale.setScalar(q*1.15+.001);}place(TG,0,0,7,0,.9);idle(TG,t);if(lt>2.8)cheer(TG,t);orbit(0,7,0,28,0,1);}
  if(id==='name'){scene.background=skA;place(tag1,0,12,0,0,1);if(lt>1.4){strike.visible=true;strike.position.set(0,12,.5);strike.scale.x=cl((lt-1.4)/.3)+.001;}if(lt>2.2){const q=back(cl((lt-2.2)/.4));place(tag2,0,5,1,0,q+.001);}
    place(B,9,0,6,-.5,.42);idle(B,t);if(lt>2.4)cheer(B,t);orbit(0,7,0,22,0,1);}
  if(id==='icon'){scene.background=skRuin;place(ruins,0,0,0,0,1);place(EX,0,0,0,0,1.1);idle(EX,t);EX.userData.aR.rotation.set(-2.6,0,0);stars.forEach((s,i)=>{s.visible=true;const a=i/10*Math.PI*2+t;s.position.set(Math.cos(a)*7,9+Math.sin(a*2)*2,Math.sin(a)*4);s.rotation.y=t*3;});orbit(0,6,0,22,Math.sin(lt*.4)*.25,1.2);}
  if(id==='end'){scene.background=skFun2;place(ruins,0,0,-6,0,.8);place(B,0,0,6,0,.55);idle(B,t);orbit(0,6,2,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,7);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
