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
// ---------- Tetris: scientist, brackets, 12 years without profit (original scene) ----------
const skyDark=skyG('#101a3a','#2a3a6a',true),skySafe=skyG('#1a1a2a','#3a3a4a');
const SHP={I:[[0,0],[1,0],[2,0],[3,0]],O:[[0,0],[1,0],[0,1],[1,1]],T:[[0,0],[1,0],[2,0],[1,1]],L:[[0,0],[1,0],[2,0],[2,1]],S:[[0,0],[1,0],[1,1],[2,1]],J:[[0,0],[1,0],[2,0],[0,1]]};
const BC=[0x3ac8ff,0xffd23f,0xb04aff,0xff9a3a,0x3dff8a,0x3a6aff,0xff3d5a];
function tet(k,col,s=2){const g=G();const c=SHP[k];const mx=Math.max(...c.map(p=>p[0]))+1;c.forEach(([x,y])=>{const b=rbox(s*.92,s*.92,s*.92,col,.18);b.position.set((x-mx/2+.5)*s,y*s+s/2,0);g.add(b);});return g;}
// hook pile
const PILE=[['I',-6,0],['O',1,0],['L',6,0],['T',-4,4],['S',2.5,4],['J',-6,8],['T',3,8],['O',-1,8],['I',0,12],['L',-5,12]].map(([k,x,y],i)=>{const g=tet(k,BC[i%7]);g.userData.p=[x,y];return g;});
// lab
const lab=mkRoom(0x4a6a6a,0x6a5040);
const table=G();{const tp=rbox(14,.7,7,0x7a5a3a,.1);tp.position.y=2.6;table.add(tp);for(const x of[-6,6])for(const z of[-3,3]){const l=rbox(.5,4,.5,0x4a3a2a,.1);l.position.set(x,.6,z);table.add(l);}}
const scrSmallT=tex(320,240,(c,w,h)=>{c.fillStyle='#061206';c.fillRect(0,0,w,h);c.fillStyle='#3dff6a';c.font='bold 26px monospace';c.textAlign='center';
  ['   [][][]   ','     []     ','','','[]    [][][]','[][][][][][]'].forEach((s,i)=>c.fillText(s,w/2,40+i*34));});
const retro=G();{const b=rbox(7,5.6,6,0xd8cfb4,.25);b.position.y=5.8;retro.add(b);const bz=rbox(6,4.4,.3,0x2a2a2a,.1);bz.position.set(0,6.1,3);retro.add(bz);const s=plane(5.4,3.9,scrSmallT);s.position.set(0,6.1,3.17);retro.add(s);
  const kb=rbox(6.4,.4,2.4,0xc8bfa4,.1);kb.position.set(0,3.2,4.6);retro.add(kb);const fd=rbox(2.4,.25,.3,0x2a2a2a,.02);fd.position.set(-2.2,3.8,3.02);retro.add(fd);}
const yearT=tex(360,200,(c,w,h)=>{c.fillStyle='#fff8e0';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,50);ctxText(c,'1984',w/2,128,96,'#14235c',null)});
const yearP=plane(9,5,yearT);scene.add(yearP);
// big text-mode screen (dynamic)
const cv=document.createElement('canvas');cv.width=360;cv.height=270;const cvx=cv.getContext('2d');const bigT=new THREE.CanvasTexture(cv);bigT.colorSpace=THREE.SRGBColorSpace;
function drawBig(lt){const c=cvx,w=360,h=270;c.fillStyle='#041004';c.fillRect(0,0,w,h);c.font='bold 24px monospace';c.textBaseline='top';c.fillStyle='#3dff6a';
  const cw=26,rh=24,x0=50;for(let r=0;r<10;r++){c.fillText('|',x0-16,8+r*rh);c.fillText('|',x0+10*cw+4,8+r*rh);}c.fillText('=============',x0-16,8+10*rh);
  const floor=[[0,9],[1,9],[2,9],[3,9],[6,9],[7,9],[8,9],[9,9],[0,8],[1,8],[8,8],[9,8],[9,7]];floor.forEach(([x,y])=>c.fillText('[]',x0+x*cw,8+y*rh));
  const row=Math.min(7,Math.floor(lt*2.2));const px=4;[[0,0],[1,0],[2,0],[1,1]].forEach(([x,y])=>c.fillText('[]',x0+(px+x)*cw,8+(row+y)*rh));
  if(Math.floor(lt*3)%2){c.fillText('_',x0+12*cw,8+9*rh)}bigT.needsUpdate=true;}
const bigScr=G();{const f=rbox(19,14.5,1.2,0xd8cfb4,.3);f.position.y=9;bigScr.add(f);const s=plane(17,12.75,bigT);s.position.set(0,9,.65);bigScr.add(s);const st=rbox(4,3,3,0xc8bfa4,.2);st.position.y=.3;bigScr.add(st);}
// name: 4 cubes -> tetra, tennis
const four=[...Array(4)].map((_,i)=>{const b=rbox(2.8,2.8,2.8,BC[i],.2);scene.add(b);return b;});
const ballT=new THREE.Mesh(new THREE.SphereGeometry(1.3,20,16),M(0xd8f43a,{roughness:.8}));scene.add(ballT);
const racket=G();{const r=new THREE.Mesh(new THREE.TorusGeometry(2.2,.25,8,28),M(0xff3d5a));r.scale.set(1,1.3,1);r.position.y=5;racket.add(r);const n=plane(4,5.4,tex(64,64,(c,w,h)=>{c.strokeStyle='#ffffff';c.lineWidth=2;for(let i=4;i<64;i+=8){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke();}}),{side:THREE.DoubleSide});n.position.y=5;racket.add(n);
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,3.4,10),M(0x2a2a3a));hd.position.y=1;racket.add(hd);}
// floppies + globe
const globe=G();{const s=new THREE.Mesh(new THREE.SphereGeometry(6,36,24),M(0x3a8aff));globe.add(s);for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(1.6+rnd(i)*1.2,14,10),M(0x3dbf4a));const a=rnd(i+3)*6.28,b=(rnd(i+7)-.5)*2.2;l.position.set(Math.cos(a)*Math.cos(b)*5.4,Math.sin(b)*5.4,Math.sin(a)*Math.cos(b)*5.4);l.scale.set(1,1,.5);l.lookAt(0,0,0);globe.add(l);}}
const labT=tex(64,48,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,8);c.fillStyle='#14235c';for(let i=0;i<3;i++)c.fillRect(8,16+i*10,40,3);});
const flops=[...Array(14)].map((_,i)=>{const g=G();const b=rbox(3,3,.3,[0x1a1a2a,0x3a6aff,0xff3d5a,0x2a2a2a][i%4],.05);g.add(b);const sh=rbox(1.4,.9,.34,0xb8c0c8,.02);sh.position.y=1;g.add(sh);const l=plane(2.2,1.5,labT);l.position.set(0,-.5,.17);g.add(l);return g;});
// safe
const safe=G();{const b=rbox(14,15,10,0x5a6270,.4);b.position.y=6;safe.add(b);const hole=rbox(10,11,.3,0x14141a,.05);hole.position.set(0,6,5.05);safe.add(hole);}
const door=G();{const d=rbox(10.6,11.6,1,0x7a8494,.2);d.position.x=5.3;door.add(d);const dial=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,.6,24),M(0xd8d8e0,{metalness:.6}));dial.rotation.x=Math.PI/2;dial.position.set(5.3,0,.7);door.add(dial);
  for(let i=0;i<4;i++){const h=rbox(.3,2.4,.3,0xd8d8e0,.05);h.position.set(5.3,0,1.1);h.rotation.z=i*Math.PI/4;door.add(h);}}
const lockT=tex(400,110,(c,w,h)=>{c.fillStyle='#ff3d5a';c.beginPath();c.roundRect(4,4,w-8,h-8,20);c.fill();ctxText(c,'ГОСУДАРСТВО',w/2,h/2+4,44,'#fff',null)});
const lockP=plane(10,2.75,lockT);scene.add(lockP);
const inSafe=['T','L','I'].map((k,i)=>tet(k,BC[i+2],1.6));
// deal
const stage=G();{const p=new THREE.Mesh(new THREE.CylinderGeometry(11,11.5,1.4,40),M(0xffd23f));p.position.y=-1.4;stage.add(p);}
const y96T=tex(400,200,(c,w,h)=>{c.fillStyle='#14235c';c.beginPath();c.roundRect(4,4,w-8,h-8,30);c.fill();ctxText(c,'1996',w/2,h/2+6,120,'#ffd23f',null)});
const y96=plane(12,6,y96T);scene.add(y96);
const coins=[...Array(30)].map((_,i)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.25,18),M(0xffc83a,{metalness:.5,roughness:.3}));scene.add(c);return c;});
const qs=qbub();
const B=bot();scene.add(B);
const SCI=human({shirt:0xf4f4f0,pants:0x3a3a4a,hair:0x3a2416});scene.add(SCI);
{const glM=M(0x14235c);for(const x of[-.7,.7]){const r=new THREE.Mesh(new THREE.TorusGeometry(.42,.09,6,16),glM);r.position.set(x,5.65,1.85);SCI.userData.body.add(r);}}
const FR=human({shirt:0x2a6a8a,pants:0x2a2a3a,hair:0x1a1a1a});scene.add(FR);
const SC=[[0,'hook'],[4.6,'lab'],[10.2,'brk'],[15.85,'name'],[20.5,'flop'],[23.45,'safe'],[25.4,'deal'],[30.4,'end']];
const PROPS=[...PILE,lab,table,retro,yearP,bigScr,...four,ballT,racket,globe,...flops,safe,door,lockP,...inSafe,stage,y96,...coins,qs];const CAST=[B,SCI,FR];
function pile(lt,dly,ox,oz){PILE.forEach((g,i)=>{const [x,y]=g.userData.p;const k=eo(cl((lt-dly-i*.32)/.4));if(k<=0)return;place(g,ox+x,-1.5+y+(1-k)*30,oz,0,1);});}
function update(t){const {id,lt}=begin(t);scene.background=skyDark;
  if(id==='hook'){pile(lt,0,0,-4);place(SCI,0,0,7,0,1);idle(SCI,t);if(lt>2.6){sad(SCI);SCI.userData.head.rotation.x=.3;}else{SCI.userData.head.rotation.x=-.25;}
    place(B,8,0,8,-.4,.42);idle(B,t);if(lt>2.6)sad(B);orbit(0,7,0,25,Math.sin(lt*.3)*.25,1.2-lt*.15);}
  if(id==='lab'){lab.visible=true;hemi.intensity=1.2;warm.intensity=1.2;place(table,-2,-1.5,0,.6,1);place(retro,-2,-1.5,0,.6,1);
    place(SCI,4.5,0,4.5,-2.1,1);idle(SCI,t);typing(SCI,t);place(yearP,-15,6,-15.3,0,1);
    place(B,-12,0,6,.5,.4);idle(B,t);if(lt>4.2)wave(B,t);orbit(0,6,0,20,.25+lt*.04,2.4);}
  if(id==='brk'){lab.visible=true;hemi.intensity=1.1;place(bigScr,0,-1.5,-6,0,1);drawBig(lt);
    place(B,13,0,2,-.6,.45);idle(B,t);if(lt>3.6)hop(B,t,3,1);orbit(0,8,-6,15,-.12+lt*.03,.3);}
  if(id==='name'){scene.background=skyFun;const T4=[[-2.9,9],[0,9],[2.9,9],[0,6.1]];const S0=[[-16,20],[16,20],[-16,-2],[16,-2]];
    four.forEach((b,i)=>{const k=eio(cl((lt-i*.25)/.7));place(b,S0[i][0]+(T4[i][0]-S0[i][0])*k,S0[i][1]+(T4[i][1]-S0[i][1])*k,0,lt*(1-k)*3,1);b.rotation.x=(1-k)*4;});
    if(lt>2.5){const u=lt-2.5;racket.visible=true;place(racket,6,-1.5,3,-.5,1);racket.rotation.z=-.4+Math.sin(u*5)*.3;ballT.visible=true;ballT.position.set(5-((u*1.2)%1)*14,1+Math.abs(Math.sin(u*Math.PI*1.2))*9,3);}
    place(B,-10,0,6,.5,.45);idle(B,t);if(lt>3)hop(B,t,3,1);orbit(0,6,0,22,Math.sin(lt*.4)*.2,1.6);}
  if(id==='flop'){scene.background=skyNightS;place(globe,0,6,0,lt*.6,1);flops.forEach((f,i)=>{const q=back(cl((lt-i*.12)/.35));if(q<=0)return;const a=i/14*6.28+lt*1.1,r=8.5+(i%3)*1.8,yy=6+Math.sin(i*1.7+lt)*4.5;place(f,Math.sin(a)*r,yy,Math.cos(a)*r,a,q*1.1+.001);f.rotation.x=Math.sin(t*2+i)*.4;});
    place(B,9,0,10,-.5,.4);idle(B,t);cheer(B,t);orbit(0,6,0,20,lt*.08,1.2);}
  if(id==='safe'){scene.background=skySafe;hemi.intensity=1.0;place(safe,-3,-1.5,-2,0,1);
    inSafe.forEach((g,i)=>{const k=eio(cl((lt-i*.12)/.6));place(g,-3+(-3+i*3)+(1-k)*16,3+i*1.6,-2+(1-k)*8,0,1);});
    const dk=eio(cl((lt-.75)/.5));place(door,-8.3,4.5,3.4,-(1-dk)*1.9,1);
    place(SCI,8,0,5,-.6,1);idle(SCI,t);sad(SCI);SCI.userData.head.rotation.x=.35;orbit(0,6,0,23,.2,2.0);}
  if(id==='deal'){scene.background=skyGold;place(stage,0,0,0,0,1);
    const k=eio(cl(lt/1.0));place(SCI,-6+k*3.1,0,2,Math.PI/2,1);place(FR,6-k*3.1,0,2,-Math.PI/2,1);idle(SCI,t);idle(FR,t+1);
    if(lt>1&&lt<3.2){const s=Math.sin(t*12)*.12;SCI.userData.aR.rotation.set(-1.25+s,0,0);FR.userData.aR.rotation.set(-1.25+s,0,0);}
    if(lt>3.2){cheer(SCI,t);cheer(FR,t+.5);}
    coins.forEach((c,i)=>{if(lt<1.6)return;const u=((lt-1.6)*.6+i/30)%1;place(c,Math.sin(i*2.3)*11,22-u*24,-2+Math.cos(i*1.7)*6,0,1);c.rotation.set(t*3+i,0,t*2+i);});
    place(B,10,0,7,-.6,.42);idle(B,t);if(lt>3.2)hop(B,t,4,1);orbit(0,6,0,22,Math.sin(lt*.4)*.18,1.6);}
  if(id==='end'){scene.background=skyFun;pile(9,0,0,-6);place(B,0,0,10,0,.5);idle(B,t);wave(B,t);
    orbit(0,5,4,19,Math.sin(lt*.5)*.2,2.2);qs.visible=true;qs.position.set(5,11,10);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
