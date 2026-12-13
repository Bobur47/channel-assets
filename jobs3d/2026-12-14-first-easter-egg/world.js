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
const skyOff=skyG('#2a2f5a','#4a4a7a'),skyRetro=skyG('#3a1a10','#8a4a2a'),skyPix=skyG('#0a0a1a','#1a1a3a',true),skyFun=skyG('#3a1a6a','#ff5fa8',true),skyHome=skyG('#ff9a5a','#ffe0b0');
const eggT=tex(256,256,(c,w,h)=>{c.fillStyle='#ffe3f0';c.fillRect(0,0,w,h);const cols=['#ff3d7f','#3a7aff','#ffd23f','#3dff8a'];for(let i=0;i<4;i++){c.fillStyle=cols[i];c.fillRect(0,30+i*60,w,18);}c.fillStyle='#8a4aff';for(let i=0;i<14;i++){c.beginPath();c.arc(rnd(i)*w,rnd(i+4)*h,7,0,7);c.fill();}});
function egg(){const e=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),new THREE.MeshStandardMaterial({map:eggT,roughness:.4}));e.scale.set(1,1.3,1);scene.add(e);return e;}
const bigEgg=egg();const eggs=[...Array(14)].map(egg);
const glow=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.25,depthWrite:false}));scene.add(glow);
// pixel maze screen texture
const mazeT=tex(160,120,(c,w,h)=>{c.fillStyle='#1a1a2a';c.fillRect(0,0,w,h);c.fillStyle='#e8c040';[[0,0,160,8],[0,112,160,8],[0,0,8,120],[152,0,8,120],[40,0,8,70],[80,50,8,70],[120,0,8,80]].forEach(r=>c.fillRect(...r));c.fillStyle='#5ff5ff';c.fillRect(20,90,8,8);c.fillStyle='#ff3d5a';c.fillRect(100,20,10,10);});
const tv=G();tv.add(rbox(10,7.5,6,0x6a4a2a,.3));const tvs=plane(8,6,mazeT);tvs.position.z=3.02;tv.add(tvs);const knob=rbox(1,1,.4,0x2a2a2a,.3);knob.position.set(4.2,-2.6,3.1);tv.add(knob);
const stick=G();stick.add(rbox(2.6,.9,2.6,0x14141a,.2));const sk=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,2,8),M(0x14141a));sk.position.y=1.2;stick.add(sk);const sb=rbox(.6,.4,.6,0xff3d5a,.2);sb.position.set(.8,.6,.8);stick.add(sb);
const room=mkRoom(0x5a3a2a,0x4a3a2a);const desk=mkDesk();desk.children.forEach((m,i)=>{if(i>2)m.visible=false});scene.add(desk);
// credits board
const credT=tex(320,220,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);ctxText(c,'АВТОРЫ ИГРЫ:',w/2,50,34,'#fff',null);ctxText(c,'? ? ?',w/2,140,80,'#ff5a6e',null);});
const cred=G();cred.add(rbox(17,12,.6,0x2a2a30,.2));const crp=plane(16,11,credT);crp.position.z=.32;cred.add(crp);
// 3D maze world
const mz=G();const mzB=[];[[0,-14,30,1],[0,14,30,1],[-15,0,1,29],[15,0,1,29],[-5,-6,1,16],[5,6,1,16]].forEach(([x,z,w,d])=>{const b=rbox(w*1,4,d*1,0xe8c040,.05);b.position.set(x,.5,z);mz.add(b);});
const mzF=rbox(32,.4,30,0x1a1a2a,.02);mzF.position.y=-1.6;mz.add(mzF);
const avatar=rbox(1.6,1.6,1.6,0x5ff5ff,.15);scene.add(avatar);
const secret=G();const sw=rbox(12,6,1,0x8a4aff,.1);secret.add(sw);const sT=tex(400,140,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);ctxText(c,'CREATED BY',w/2,40,30,'#ffd23f',null);ctxText(c,'WARREN ROBINETT',w/2,100,31,'#fff',null);});const sP=plane(11,3.9,sT);sP.position.z=.52;secret.add(sP);
const sLight=new THREE.Mesh(new THREE.BoxGeometry(14,8,4),new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.18,depthWrite:false}));secret.add(sLight);
const letter=G();const lT=tex(160,100,(c,w,h)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,w,h);c.strokeStyle='#c8b080';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(w/2,h/2);c.lineTo(w,0);c.stroke();c.fillStyle='#ff3d5a';c.fillRect(w-36,8,26,30);});letter.add(plane(4.8,3,lT,{side:THREE.DoubleSide}));
const boxC=rbox(3.4,2.6,2.6,0xc8a06a,.1);scene.add(boxC);
const qs=qbub();
const B=bot();scene.add(B);const WR=human({shirt:0xe8d8b0,pants:0x6a4a2a,hair:0x6a3a1a});scene.add(WR);const BS=suit();BS.userData.case.visible=false;scene.add(BS);const KD=human({shirt:0xff5a3a,pants:0x3a4a8a,hair:0x2a1a10,s:.8});scene.add(KD);
const SC=[[0,'hook'],[2.96,'atari'],[7.13,'noname'],[12.1,'secret'],[16.17,'boss'],[18.15,'found'],[23.71,'eggs'],[25.66,'end']];
const PROPS=[bigEgg,...eggs,glow,tv,stick,room,desk,cred,mz,avatar,secret,letter,boxC,qs];const CAST=[B,WR,BS,KD];
function maze(lt,ax,az){mz.visible=true;place(mz,0,0,0,0,1);avatar.visible=true;avatar.position.set(ax,.3,az);avatar.rotation.y=lt*2;}
function update(t){const {id,lt}=begin(t);scene.background=skyRetro;
  if(id==='hook'){scene.background=skyFun;place(bigEgg,0,7,-2,t*.8,5);glow.visible=true;glow.position.set(0,7,-2);glow.scale.setScalar(7.5+Math.sin(t*5)*.4);place(BS,-11,0,-4,.4,1);idle(BS,t);BS.userData.aL.rotation.set(0,0,-.6);BS.userData.aR.rotation.set(0,0,.6);place(B,8,0,5,-.4,.48);idle(B,t);cheer(B,t);orbit(0,6,0,24,Math.sin(lt*.5)*.15,1);}
  if(id==='atari'){room.visible=true;place(desk,0,0,0,0,1);place(tv,0,6.4,-.6,0,.75);place(stick,-2.6,2.3,2.6,0,.7);place(WR,0,0,6.5,Math.PI,1);idle(WR,t);typing(WR,t);place(B,10,0,5,-.6,.4);idle(B,t);orbit(2,5,2,20,.55+lt*.04,2.2);}
  if(id==='noname'){scene.background=skyOff;room.visible=true;place(cred,0,6.2,-8,0,.85);place(BS,-7,0,1,.3,1);idle(BS,t);BS.userData.head.rotation.y=Math.sin(t*7)*.4;BS.userData.aR.rotation.set(-1.4,0,Math.sin(t*7)*.3);
    place(WR,7,0,2,-.3,1);idle(WR,t,.3);if(lt>1)sad(WR);orbit(0,6,0,23,0,1.2);}
  if(id==='secret'){scene.background=skyPix;const k=eio(cl(lt/2.4));maze(lt,-10+k*20,-9+k*0);if(lt>2.2){const q=back(cl((lt-2.2)/.4));place(secret,4,3,-12,0,q+.001);}place(B,-10,0,8,.5,.35);idle(B,t);if(lt>2.4)cheer(B,t);orbit(1,1,-5,24,-.1+lt*.03,11);}
  if(id==='boss'){scene.background=skyOff;room.visible=true;place(BS,-3,0,2,.2,1);idle(BS,t);BS.userData.head.rotation.z=Math.sin(t*3)*.12;place(tv,9,3,-5,-.4,.7);place(B,10,0,7,-.6,.42);idle(B,t);B.userData.aR.rotation.set(-2.2,0,0);orbit(0,5,0,22,0,1.2);}
  if(id==='found'){if(lt<2.9){scene.background=skyOff;room.visible=true;place(WR,-4+lt*5,0,2,Math.PI/2,1);walk(WR,t);WR.userData.aL.rotation.set(-1.3,0,0);WR.userData.aR.rotation.set(-1.3,0,0);boxC.visible=true;boxC.position.set(-4+lt*5+1.6,4.2,2);orbit(0,5,0,22,0,1.2);}
    else{scene.background=skyHome;room.visible=true;place(tv,0,4.2,-3,0,1);place(KD,-1,0,7,Math.PI,1);idle(KD,t);place(stick,1,3.3,4.6,0,.7);KD.userData.aR.rotation.set(-1.2,0,0);KD.userData.aL.rotation.set(-1.2,0,0);
      if(lt>3.6){cheer(KD,t);hop(KD,t,3,.6);}if(lt>4.6){const q=eio(cl((lt-4.6)/1.0));place(letter,q*9,8+q*7,5-q*6,0,1.2);letter.rotation.set(Math.sin(t*6)*.3,q*3,0);}
      place(B,9,0,6,-.6,.4);idle(B,t);orbit(0,5,2,22,.35,2);}}
  if(id==='eggs'){scene.background=skyFun;eggs.forEach((e,i)=>{const q=back(cl((lt-i*.08)/.3));e.visible=q>0;const a=i/14*Math.PI*2;const r=8+(i%3)*4;e.position.set(Math.cos(a)*r,3+(i%4)*3+Math.sin(t*2+i)*.6,Math.sin(a)*r*.6-3);e.scale.set(q*1.3+.001,q*1.7+.001,q*1.3+.001);e.rotation.y=t+i;});
    place(B,0,0,4,0,.5);idle(B,t);cheer(B,t);hop(B,t,3,.6);orbit(0,6,0,24,lt*.1,1.5);}
  if(id==='end'){scene.background=skyFun;eggs.forEach((e,i)=>{if(i>6)return;e.visible=true;const a=i/7*Math.PI*2+t*.3;e.position.set(Math.cos(a)*10,3+Math.sin(t*2+i),Math.sin(a)*6-3);e.scale.set(1.2,1.56,1.2);e.rotation.y=t+i;});place(B,0,0,4,0,.55);idle(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
