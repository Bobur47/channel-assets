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
const skA=skyG('#2a2f5a','#4a4a7a'),skArc=skyG('#0a0a2a','#3a1a5a',true),skFun2=skyG('#3a1a6a','#ff5fa8',true),skRed=skyG('#2a0a10','#6a1a2a');
const scrT=tex(160,128,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.fillRect(10,10,60,8);c.fillStyle='#ff5a3a';c.fillRect(90,10,60,8);c.fillStyle='#5ff5ff';c.fillRect(30,60,14,40);c.fillStyle='#ff5fa8';c.fillRect(110,60,14,40);});
const cabs=[0,1,2].map(i=>{const c=cabinet([0x2a2a6a,0x6a2a2a,0x2a5a3a][i],scrT);scene.add(c);return c;});
// marquee letters
const LET='VAN DAMME'.split('');const letters=LET.map((ch,i)=>{const tt=tex(96,128,(c,w,h)=>{ctxText(c,ch,w/2,h/2+4,104,'#ffd23f',null)});const p=plane(2.2,2.9,tt,{transparent:true});scene.add(p);return p;});
const board=rbox(24,5,1,0x14141a,.3);scene.add(board);
const bulbs=[...Array(16)].map(()=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.35,8,6),new THREE.MeshBasicMaterial({color:0xfff4c0}));scene.add(b);return b;});
const room=mkRoom(0x2a2a4a,0x3a3a4a);const desk=mkDesk();scene.add(desk);
const green=rbox(26,22,.6,0x2fbf5a,.02);scene.add(green);
const camR=G();const cbody=rbox(3,2.4,4,0x2a2a30,.3);cbody.position.y=6;camR.add(cbody);const lens=new THREE.Mesh(new THREE.CylinderGeometry(.8,.9,1.6,16),M(0x14141a));lens.rotation.x=Math.PI/2;lens.position.set(0,6,2.6);camR.add(lens);const tri=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,5,6),M(0x2a2a30));tri.position.y=2.6;camR.add(tri);const rec=new THREE.Mesh(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:0xff2a3a}));rec.position.set(1.2,7.4,1.6);camR.add(rec);
const yrs=new THREE.Group();scene.add(yrs);
const qs=qbub();
const B=bot();scene.add(B);const EB=coder();scene.add(EB);const JT=human({shirt:0x3a3a3a,pants:0x2a2a3a,hair:0x6a4a2a});scene.add(JT);
const AC=human({shirt:0xffffff,pants:0x14141a,hair:0x1a1a1a});scene.add(AC);
const F1=human({shirt:0xd8432a,pants:0x2a2a2a,hair:0x1a1a1a}),F2=human({shirt:0x2a5aff,pants:0x2a2a2a,hair:0x3a2010});[F1,F2].forEach(f=>{const hb=new THREE.Mesh(new THREE.TorusGeometry(1.75,.18,6,20),M(f===F1?0xffd23f:0xffffff));hb.position.y=5.9;hb.rotation.x=Math.PI/2;f.userData.body.add(hb);scene.add(f);});
const SC=[[0,'hook'],[3.97,'team'],[9.78,'star'],[17.19,'fail'],[19.0,'own'],[23.77,'later'],[27.96,'end']];
const PROPS=[...cabs,...letters,board,...bulbs,room,desk,green,camR,qs];const CAST=[B,EB,JT,AC,F1,F2];
function marquee(t,lt,on,fall){board.visible=true;board.position.set(0,12.2,-6.5);letters.forEach((p,i)=>{p.visible=on>i;let y=12.2,rz=0;if(fall>0){const d=Math.max(0,fall-i*.06);y=12.2-d*d*30;rz=d*(i%2?3:-3);}p.position.set(-9.6+i*2.4,y,-5.9);p.rotation.set(0,0,rz);});
  bulbs.forEach((b,i)=>{b.visible=true;b.position.set(-11.5+i*(23/15),i%2?14.9:9.5,-5.9);b.material.color.setHex(Math.sin(t*10+i)>0?0xfff4c0:0x6a5a3a);});}
function update(t){const {id,lt}=begin(t);scene.background=skA;
  if(id==='hook'){scene.background=skArc;cabs.forEach((c,i)=>{c.visible=true;c.position.set(-9+i*9,-1.5,-6);});marquee(t,lt,9,0);place(B,0,0,5,0,.48);idle(B,t);if(lt>2)cheer(B,t);orbit(0,7,0,26,Math.sin(lt*.5)*.12,1);}
  if(id==='team'){room.visible=true;green.visible=true;green.position.set(-6,9,-12);place(AC,-6,0,-6,0,1);idle(AC,t);punch(AC,t,4,true);place(camR,6,-1.5,2,-.6,1);rec.visible=Math.sin(t*6)>0;
    place(desk,10,0,8,-.9,.9);place(EB,13,0,9,-1.2,1);idle(EB,t);typing(EB,t);place(JT,3,0,8,-.4,1);idle(JT,t);orbit(2,6,0,26,.15+lt*.03,1.5);}
  if(id==='star'){scene.background=skArc;cabs.forEach((c,i)=>{c.visible=true;c.position.set(-9+i*9,-1.5,-6);});const n=lt<3.2?0:Math.floor((lt-3.2)*3)+1;marquee(t,lt,n,0);OV.n=n;
    place(EB,-12,0,6,.6,1);idle(EB,t);place(JT,12,0,6,-.6,1);idle(JT,t);if(n>3){cheer(EB,t);cheer(JT,t+1);}orbit(0,7,0,27,0,1);}
  if(id==='fail'){scene.background=skRed;cabs.forEach((c,i)=>{c.visible=true;c.position.set(-9+i*9,-1.5,-6);});marquee(t,lt,9,lt);place(EB,-12,0,6,.6,1);idle(EB,t);sad(EB);place(JT,12,0,6,-.6,1);idle(JT,t);sad(JT);orbit(0,7,0,27,0,1);}
  if(id==='own'){scene.background=skArc;place(F1,-4.5,0,0,Math.PI/2,1);place(F2,4.5,0,0,-Math.PI/2,1);idle(F1,t);idle(F2,t);punch(F1,t,5,true);punch(F2,t+.6,5,false);hop(F1,t,4,.4);hop(F2,t+.3,4,.4);orbit(0,5,0,22,Math.sin(lt*.4)*.3,1.2);}
  if(id==='later'){scene.background=skFun2;cabs.forEach((c,i)=>{c.visible=true;c.position.set(-9+i*9,-1.5,-6);});const yr=Math.min(2023,1992+Math.floor(eio(cl(lt/2.6))*31));OV.yr=yr;marquee(t,lt,lt>2.7?9:0,0);place(B,0,0,6,0,.48);idle(B,t);if(lt>2.7){cheer(B,t);hop(B,t,3,.6);}orbit(0,7,0,27,0,1);}
  if(id==='end'){scene.background=skFun2;place(F1,-5,0,-4,Math.PI/2,.8);place(F2,5,0,-4,-Math.PI/2,.8);idle(F1,t);idle(F2,t);place(B,0,0,6,0,.55);idle(B,t);orbit(0,6,2,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,7);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
