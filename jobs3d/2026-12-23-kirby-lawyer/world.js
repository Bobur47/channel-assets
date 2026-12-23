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
const skyDay=skyG('#5ac8ff','#e8f8ff'),skyOff=skyG('#2a2f5a','#4a4a7a'),skyNightS=skyG('#0a0a2a','#2a2a5a',true),skyFun=skyG('#3a1a6a','#ff5fa8',true),skyGold=skyG('#ff9a3a','#ffe8a0');
// ---------- lawyer who saved the game company (own designs, no game characters) ----------
const skCourt=skyG('#3a2a1a','#7a5a3a'),skSea=skyG('#ff9a5a','#ffe6b0'),skLab3=skyG('#1a1a4a','#5a3a9a',true);
// courtroom
const COURT=mkRoom(0x6a3f2a,0x8a5f3f);
const BENCH=G();{const b=rbox(16,6,4,0x4a2a18,.2);b.position.y=1;BENCH.add(b);const top=rbox(16.6,.6,4.6,0x2a180c,.1);top.position.y=4.2;BENCH.add(top);
  const pl=plane(7,1.6,tex(420,96,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(4,4,w-8,h-8,18);c.fill();ctxText(c,'СУД',w/2,h/2+3,52,'#14235c',null)}));pl.position.set(0,2,2.05);BENCH.add(pl);}
const GAVEL=G();{const h=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,3.4,8),M(0x6a3a1a));h.rotation.z=Math.PI/2;h.position.x=1.7;GAVEL.add(h);
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,1.8,14),M(0x3a1a0a));hd.position.x=3.4;GAVEL.add(hd);}
const PAD=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.4,16),M(0x2a180c));
function tableT(lbl,col){const g=G();const t=rbox(9,.5,4,0x5a3a22,.1);t.position.y=2;g.add(t);for(const x of[-4,4]){const l=rbox(.4,3.5,.4,0x3a2a1a,.1);l.position.set(x,.3,0);g.add(l);}
  const p=plane(6,1.4,tex(420,98,(c,w,h)=>{c.fillStyle=col;c.beginPath();c.roundRect(4,4,w-8,h-8,18);c.fill();ctxText(c,lbl,w/2,h/2+3,38,'#fff',null)}));p.position.set(0,1.1,2.05);g.add(p);return g;}
const TB1=tableT('КИНОСТУДИЯ','#ff3d5a'),TB2=tableT('ИГРЫ','#2a9a6a');
// studio + arcade
const STUDIO=G();{const b=rbox(14,10,8,0xe8e2d0,.2);b.position.y=4;STUDIO.add(b);
  const s=plane(12,2.6,tex(420,92,(c,w,h)=>{c.fillStyle='#ff3d5a';c.beginPath();c.roundRect(4,4,w-8,h-8,20);c.fill();ctxText(c,'КИНОСТУДИЯ',w/2,h/2+3,40,'#fff',null)}));s.position.set(0,10.6,4.05);STUDIO.add(s);
  for(const x of[-4,0,4]){const w=plane(2.4,3,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));w.position.set(x,4.5,4.02);STUDIO.add(w);}}
const REEL=G();{for(const z of[-.3,.3]){const d=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.25,24),M(0x2a2a35,{metalness:.6,roughness:.3}));d.rotation.x=Math.PI/2;d.position.z=z;REEL.add(d);}
  for(let i=0;i<5;i++){const h=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.9,10),M(0xcccccc));h.rotation.x=Math.PI/2;const a=i/5*Math.PI*2;h.position.set(Math.cos(a)*1.4,Math.sin(a)*1.4,0);REEL.add(h);}}
const arcT=tex(256,200,(c,w,h)=>{c.fillStyle='#1a2a4a';c.fillRect(0,0,w,h);ctxText(c,'ИГРА',w/2,60,46,'#ffd23f',null);ctxText(c,'1981',w/2,140,60,'#3dff8a',null)});
const ARC=cabinet(0x2a6aff,arcT);scene.add(ARC);
const paperT=tex(200,260,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#9aa4b4';for(let i=0;i<8;i++)c.fillRect(24,40+i*24,w-48-(i%3)*20,8);ctxText(c,'ИСК',w/2,232,40,'#ff2a3a',null)});
const papers=[...Array(8)].map(()=>{const p=plane(1.6,2.1,paperT,{side:THREE.DoubleSide});scene.add(p);return p;});
// money
const coins=[...Array(18)].map(()=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.25,18),M(0xffd23f,{metalness:.5,roughness:.3}));scene.add(c);return c;});
const CHEST=G();{CHEST.add(rbox(7,4,5,0x8a5a2a,.3));const lid=rbox(7.2,1,5.2,0x6a3a1a,.3);lid.position.y=2.4;CHEST.add(lid);const lk=rbox(1,1.2,.4,0xffd23f,.1);lk.position.set(0,1.2,2.6);CHEST.add(lk);}
const E1=suit(),E2=suit();[E1,E2].forEach(o=>{o.userData.case.visible=false;scene.add(o);});
// archive
const ARCH=G();for(let i=0;i<7;i++){const h=3+Math.floor(rnd(i+2)*5);for(let k=0;k<h;k++){const p=rbox(3,.55,2.2,k%2?0xf4f0e6:0xe6dcc8,.05);p.position.set(-9+i*3,-1.2+k*.6,-2-rnd(i)*2);p.rotation.y=(rnd(i*7+k)-.5)*.3;ARCH.add(p);}}
const flyP=[...Array(7)].map(()=>{const p=plane(1.5,2,paperT,{side:THREE.DoubleSide});scene.add(p);return p;});
const DOC=plane(7.5,9.6,tex(400,512,(c,w,h)=>{c.fillStyle='#fff8e6';c.fillRect(0,0,w,h);c.strokeStyle='#d8c8a0';c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);
  ctxText(c,'СТАРОЕ ДЕЛО',w/2,62,40,'#14235c',null);c.fillStyle='#b8b0a0';for(let i=0;i<5;i++)c.fillRect(40,110+i*30,w-80-(i%2)*60,10);
  ctxText(c,'«СЮЖЕТ',w/2,330,58,'#14235c',null);ctxText(c,'НИЧЕЙ»',w/2,400,58,'#14235c',null);
  c.save();c.translate(w/2,465);c.rotate(-.08);c.strokeStyle='#ff2a3a';c.lineWidth=6;c.strokeRect(-130,-28,260,56);ctxText(c,'КИНОСТУДИЯ',0,2,30,'#ff2a3a',null);c.restore()}),{side:THREE.DoubleSide});scene.add(DOC);
const glow=new THREE.Mesh(new THREE.CircleGeometry(7,32),new THREE.MeshBasicMaterial({color:0xffe68a,transparent:true,opacity:.45}));scene.add(glow);
// yacht
const SEA=new THREE.Mesh(new THREE.PlaneGeometry(400,400,40,40),M(0x2a8ad8,{roughness:.25,metalness:.1}));SEA.rotation.x=-Math.PI/2;scene.add(SEA);
const YACHT=G();{const hull=rbox(16,2.6,5.4,0xffffff,.9);hull.position.y=0;YACHT.add(hull);const st=rbox(16.2,.5,5.6,0x2a6aff,.2);st.position.y=-.6;YACHT.add(st);
  const deck=rbox(14,.3,4.8,0xc8905a,.1);deck.position.y=1.35;YACHT.add(deck);
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,18,8),M(0xdddddd));mast.position.set(1,10,0);YACHT.add(mast);
  const sail=plane(8.6,15,tex(256,448,(c,w,h)=>{c.fillStyle='#fffdf4';c.beginPath();c.moveTo(6,4);c.lineTo(6,h-6);c.lineTo(w-6,h-6);c.closePath();c.fill();
    ctxText(c,'ДОНКИ',96,h-150,40,'#ff3d5a',null);ctxText(c,'КОНГ',96,h-96,40,'#ff3d5a',null)}),{side:THREE.DoubleSide,transparent:true});sail.position.set(5.4,10,.3);YACHT.add(sail);}
// rename board
const nmC=document.createElement('canvas');nmC.width=512;nmC.height=256;const nmT=new THREE.CanvasTexture(nmC);nmT.colorSpace=THREE.SRGBColorSpace;
const TAG=G();TAG.add(rbox(12.6,6.6,.5,0x14235c,.4));{const p=plane(12,6,nmT);p.position.z=.27;TAG.add(p);}
function drawTag(name,strike,col){const c=nmC.getContext('2d');c.fillStyle='#fff8e6';c.beginPath();c.roundRect(0,0,512,256,30);c.fill();ctxText(c,'ИМЯ ГЕРОЯ:',256,52,34,'#8a8aa0',null);ctxText(c,name,256,150,78,col,null);
  if(strike>0){c.strokeStyle='#ff2a3a';c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(60,150);c.lineTo(60+392*strike,150);c.stroke();}nmT.needsUpdate=true;}
const BOX=G();BOX.add(rbox(6,8,1.6,0xff8ac8,.2));{const p=plane(5.2,7.2,tex(256,360,(c,w,h)=>{c.fillStyle='#14235c';c.fillRect(0,0,w,h);ctxText(c,'НОВАЯ',w/2,70,40,'#ffd23f',null);ctxText(c,'ИГРА',w/2,120,40,'#ffd23f',null);ctxText(c,'?',w/2,220,140,'#fff',null);ctxText(c,'1992',w/2,320,48,'#3dff8a',null)}));p.position.z=.82;BOX.add(p);}
// bot lawyer: tie + briefcase
const B=bot();scene.add(B);
const TIE=new THREE.Mesh(new THREE.ConeGeometry(.9,3.2,4),M(0xff2a3a));TIE.rotation.z=Math.PI;TIE.scale.z=.3;B.userData.body.add(TIE);
const CASE=G(B.userData.aR);{const c=rbox(3.8,2.8,1.1,0x6a3a1a,.25);c.position.y=-6.2;CASE.add(c);const hd=new THREE.Mesh(new THREE.TorusGeometry(.6,.14,6,12,Math.PI),M(0x2a180c));hd.position.y=-4.7;CASE.add(hd);}
const qs=qbub();
const SC=[[0,'hook'],[3.3,'sue'],[8.5,'threat'],[11.0,'lawyer'],[13.25,'proof'],[17.3,'win'],[21.5,'yacht'],[24.85,'rename'],[29.15,'end']];
const PROPS=[COURT,BENCH,GAVEL,PAD,TB1,TB2,STUDIO,REEL,ARC,...papers,...coins,CHEST,ARCH,...flyP,DOC,glow,SEA,YACHT,TAG,BOX,qs];const CAST=[B,E1,E2];
const pp=(lt,d)=>back(cl((lt-d)/.35))+.001;
let tiePos=false;
function update(t){const {id,lt}=begin(t);scene.background=skCourt;CASE.visible=true;
  if(!tiePos){TIE.position.set(0,0,0);tiePos=true;}
  const bodyTie=()=>{const bb=new THREE.Box3().setFromObject(B.userData.body);};
  TIE.position.set(0,B.userData.tieY||2.2,B.userData.tieZ||1.3);
  if(id==='hook'||id==='win'||id==='end'){COURT.visible=true;place(BENCH,0,-1.5,-8,0,1);place(TB1,-8,-1.5,2,.25,1);place(TB2,8,-1.5,2,-.25,1);
    place(GAVEL,-4,3.6,-7.4,0,1);place(PAD,-.6,2.9,-7.4,0,1);const hit=id==='win'?Math.max(0,Math.sin(lt*5)):Math.max(0,Math.sin(lt*3.2));GAVEL.rotation.z=hit*.9;}
  if(id==='hook'){place(B,0,0,5,0,.32);idle(B,t);hop(B,t,3,.5);if(lt>1.4)cheer(B,t);orbit(0,6.2,0,19,Math.sin(lt*.4)*.25,.35);}
  if(id==='sue'){scene.background=skyDay;place(STUDIO,-8,-1.5,-6,.35,.85);place(ARC,7.5,-1.5,-2,-.4,.9);place(REEL,-11,15,-2,0,1);REEL.rotation.z=-t*1.5;
    papers.forEach((p,i)=>{const k=((lt*.55+i/8)%1);p.visible=lt>.6;const x=-8+18*k,y=8+Math.sin(k*Math.PI)*7+i%3,z=-3+(i%4)*1.2;p.position.set(x,y,z);p.rotation.set(t*2+i,t*3+i,0);});
    place(B,2,0,7,-.3,.3);idle(B,t);if(lt>2.4)sad(B);orbit(0,6.5,0,27,Math.sin(lt*.25)*.15,.45);}
  if(id==='threat'){scene.background=skyOff;COURT.visible=true;place(CHEST,0,0,-2,0,1);
    coins.forEach((cn,i)=>{const k=((lt*.8+i/18)%1);cn.visible=true;const a=i*2.4;cn.position.set(Math.cos(a)*k*14,2+k*10-k*k*6,-2+Math.sin(a)*k*6);cn.rotation.set(t*3+i,0,t*2);cn.scale.setScalar(Math.max(.01,1-k*.8));});
    place(E1,-6.5,0,0,.5,.85);place(E2,6.5,0,0,-.5,.85);sad(E1);sad(E2);idle(E1,t,.3);idle(E2,t+1,.3);E1.userData.body.rotation.z=Math.sin(t*3)*.05;
    place(B,0,0,6,0,.3);sad(B);orbit(0,4,0,21,Math.sin(lt*.3)*.15,.45);}
  if(id==='lawyer'){scene.background=skLab3;COURT.visible=true;ARCH.visible=true;
    flyP.forEach((p,i)=>{const k=((lt*.9+i/7)%1);p.visible=true;p.position.set(-1+Math.sin(i*2)*3*k,1+k*9,1+Math.cos(i*3)*2*k);p.rotation.set(t*2+i,t*1.5+i,0);});
    place(B,0,0,3,0,.34);idle(B,t);B.userData.aL.rotation.set(-1.6+Math.sin(t*12)*.4,0,0);orbit(0,6.5,0,17,Math.sin(lt*.4)*.2+.1,.4);}
  if(id==='proof'){scene.background=skLab3;COURT.visible=true;ARCH.visible=true;const s=pp(lt,.2);
    place(DOC,0,6.6,0,0,.85);DOC.scale.setScalar(s);DOC.rotation.set(0,Math.sin(t*1.5)*.12,Math.sin(t*2)*.03);
    place(glow,0,6.6,-.4,0,1);glow.scale.setScalar(s*(1+Math.sin(t*6)*.06));
    place(B,-4.5,0,5,.4,.28);idle(B,t);if(lt>2.2)cheer(B,t);orbit(0,5.5,0,17,Math.sin(lt*.2)*.1,.25);glow.lookAt(cam.position);}
  if(id==='win'){coins.forEach((cn,i)=>{const k=((lt*.7+i/18)%1);cn.visible=lt>.8;cn.position.set(4+Math.sin(i*1.7)*3.5,13-k*13,4+Math.cos(i*2.1)*1.5);cn.rotation.set(t*3+i,0,t*2);});
    place(B,3.5,0,6,-.3,.3);idle(B,t);cheer(B,t);hop(B,t,4,.7);orbit(2,6.2,0,20,Math.sin(lt*.3)*.15,.4);}
  if(id==='yacht'){scene.background=skSea;SEA.visible=true;SEA.position.y=-1.5;const bob=Math.sin(t*1.6)*.35;
    place(YACHT,0,bob,0,-.35,1);YACHT.rotation.z=Math.sin(t*1.3)*.04;YACHT.position.x=-2+lt*.6;
    NOG.add(B);place(B,YACHT.position.x-3.5,bob+1.5+B.userData.foot*.32,1,-.35,.32);wave(B,t);orbit(YACHT.position.x+1,6,0,20,Math.sin(lt*.25)*.15+.25,.3);}
  if(id==='rename'||id==='end'){scene.background=skyFun;}
  if(id==='rename'){COURT.visible=false;const flip=cl((lt-2.6)/.5);const st=cl((lt-1.2)/.8);
    if(flip<.5)drawTag('ПОПОПО',st,'#14235c');else drawTag('КИРБИ',0,'#ff3d7f');
    place(TAG,0,10,-1,0,1);TAG.rotation.y=Math.sin(flip*Math.PI)*1.5;TAG.scale.setScalar(pp(lt,.1));
    place(BOX,4.6,1.2,3,-.4,1);BOX.rotation.y=-.4+Math.sin(t*1.5)*.15;BOX.scale.setScalar(pp(lt,.5)*.6);
    place(B,-4,0,5,.4,.28);idle(B,t);if(flip>.6)cheer(B,t);orbit(0,8,0,17,Math.sin(lt*.2)*.12,.25);}
  if(id==='end'){COURT.visible=true;place(B,0,0,3,0,.38);idle(B,t);hop(B,t,3,.4);
    qs.visible=true;qs.position.set(-5,12,4);qs.scale.setScalar(pp(lt,.3));orbit(0,6.5,0,19,Math.sin(lt*.5)*.12,.5);qs.lookAt(cam.position);}
  finish();}
