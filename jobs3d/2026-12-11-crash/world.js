// ---------- world: how a jungle runner was squeezed into a 2 MB console (all original art) ----------
const skyDay=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3aa0ff');g.addColorStop(1,'#bfe8ff');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyNight=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#160c3a');g.addColorStop(1,'#4a2a7a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyRed=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0610');g.addColorStop(1,'#9a2a1a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyRoom=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a2f5a');g.addColorStop(1,'#4a5a8a');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.background=skyDay;
// generic grey 90s console (no logos)
function consoleBox(){const g=new THREE.Group();const b=rbox(16,3.6,11,0xb9bcc4,.15,{roughness:.5});g.add(b);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(3.8,3.8,.5,40),M(0xa6a9b2,{roughness:.45}));lid.position.set(-2.2,1.95,-.6);g.add(lid);g.userData.lid=lid;
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.3,.12,48),M(0xe8ecf4,{metalness:.9,roughness:.15}));disc.position.set(-2.2,2.3,-.6);disc.visible=false;g.add(disc);g.userData.disc=disc;
  for(const [x,c] of [[4.2,0x5a5f6a],[6.2,0x5a5f6a]]){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.5,20),M(c));bt.position.set(x,1.9,1.5);g.add(bt);}
  const led=new THREE.Mesh(new THREE.SphereGeometry(.35,12,8),M(0x2fdf5a,{emissive:0x2fdf5a,emissiveIntensity:1.2}));led.position.set(5.2,.4,5.55);g.add(led);g.userData.led=led;
  for(const x of[-5,-1]){const p=rbox(2.6,.9,.3,0x4a4f5a,.2);p.position.set(x,-.6,5.5);g.add(p);}
  return g;}
const CON=consoleBox();scene.add(CON);
// wooden crate (plain)
const crateT=tex(128,128,(c,w,h)=>{c.fillStyle='#c98a3a';c.fillRect(0,0,w,h);c.strokeStyle='#7a4a1a';c.lineWidth=12;c.strokeRect(6,6,w-12,h-12);c.lineWidth=8;c.beginPath();c.moveTo(10,10);c.lineTo(w-10,h-10);c.stroke();for(let i=0;i<5;i++){c.fillStyle='rgba(90,50,10,.25)';c.fillRect(0,20+i*22,w,3)}});
function crate(s=2){return new THREE.Mesh(new THREE.BoxGeometry(s,s,s),new THREE.MeshStandardMaterial({map:crateT,roughness:.8}));}
function palm(h=7){const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,h,8),M(0x8a5a2a));tr.position.y=h/2;g.add(tr);
  for(let i=0;i<6;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.9,4.5,4),M(0x2fbf5a));lf.position.set(Math.sin(i)*1.6,h,Math.cos(i)*1.6);lf.rotation.set(Math.cos(i)*1.2,0,-Math.sin(i)*1.2);g.add(lf);}return g;}
// big "level" chunk
function levelChunk(){const g=new THREE.Group();const base=rbox(40,4,26,0x3fae4a,.08);g.add(base);const dirt=rbox(40,6,26,0x8a5a2a,.05);dirt.position.y=-5;g.add(dirt);
  for(let i=0;i<9;i++){const p=palm(6+rnd(i)*5);p.position.set(-17+rnd(i+3)*34,2,-11+rnd(i+7)*22);g.add(p);}
  for(let i=0;i<8;i++){const c=crate(2.6);c.position.set(-15+i*4.2,3.3+(i%3==0?2.6:0),6-rnd(i)*8);g.add(c);}
  const river=rbox(8,.3,26,0x3aa0ff,.05,{roughness:.2});river.position.set(6,2.1,0);g.add(river);
  for(let i=0;i<5;i++){const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(1.2+rnd(i)),M(0x8a8f9a));rk.position.set(-14+i*7,2.6,-8);g.add(rk);}
  return g;}
const LVL=levelChunk();scene.add(LVL);
// memory module
const ramT=tex(512,160,(c,w,h)=>{c.fillStyle='#1f7a3a';c.fillRect(0,0,w,h);for(let i=0;i<4;i++){c.fillStyle='#14141a';c.fillRect(30+i*120,30,90,80);}for(let i=0;i<40;i++){c.fillStyle='#ffd23f';c.fillRect(8+i*12.4,h-22,7,22);}ctxText(c,'2 МБ',w/2,70,56,'#fff','#14141a',.2)});
const RAM=new THREE.Group();const rp=rbox(14,4.4,.5,0x1f7a3a,.05);RAM.add(rp);const rf=plane(13.6,4.25,ramT);rf.position.z=.27;RAM.add(rf);scene.add(RAM);
// tower of crates (level data)
const TOWER=new THREE.Group();for(let i=0;i<40;i++){const c=crate(2.4);c.position.set(((i%4)-1.5)*2.5,1.2+Math.floor(i/4)*2.5,((i>>1)%2)*2.5-1.25);TOWER.add(c);}scene.add(TOWER);
// room + desk + monitor
const room=G();const rfl=rbox(60,1,44,0x3a2f4a,.05);rfl.position.y=-2;room.add(rfl);const rw=rbox(60,34,1,0x2a2f5a,.02);rw.position.set(0,15,-14);room.add(rw);
const dsk=rbox(16,.7,7,0x5a3a22,.1);dsk.position.set(0,1.6,0);room.add(dsk);for(const x of[-7,7]){const l=rbox(.5,3.6,.5,0x3a2a1a,.1);l.position.set(x,-.2,0);room.add(l);}
const monC=document.createElement('canvas');monC.width=256;monC.height=192;const monT=new THREE.CanvasTexture(monC);monT.colorSpace=THREE.SRGBColorSpace;
function drawMon(t){const g=monC.getContext('2d');g.fillStyle='#0a1430';g.fillRect(0,0,256,192);for(let r=0;r<8;r++){const x=8+((r*37)%5)*10;g.fillStyle=['#5ff5ff','#ffd23f','#ff7a2f','#9aff7a'][r%4];g.fillRect(x,12+r*21,40+((r*53+Math.floor(t*4))%7)*22,9);}
  for(let i=0;i<6;i++){g.strokeStyle='#ff7a2f';g.strokeRect(150+(i%3)*30,120+Math.floor(i/3)*30,24,24);}monT.needsUpdate=true;}
const mon=new THREE.Group();const mb=rbox(9,7,4,0xd8d2c0,.15);mon.add(mb);const ms=plane(7.6,5.6,monT);ms.position.z=2.05;mon.add(ms);room.add(mon);mon.position.set(0,6,-1.2);
const lab=G();const lf=new THREE.Mesh(new THREE.CircleGeometry(70,40),M(0x2a1f4a,{roughness:.9}));lf.rotation.x=-Math.PI/2;lf.position.y=-1.5;lab.add(lf);
const ped=new THREE.Mesh(new THREE.CylinderGeometry(9,10,2,32),M(0x3a2f6a));ped.position.y=-.5;lab.add(ped);
// streaming path tiles
const TILES=[];for(let i=0;i<14;i++){const g=new THREE.Group();const top=rbox(5.6,1.2,7,0x3fae4a,.1);g.add(top);const dr=rbox(5.6,2.4,7,0x8a5a2a,.08);dr.position.y=-1.8;g.add(dr);if(i%3==1){const c=crate(1.8);c.position.set(0,1.5,-2.2);g.add(c);}if(i%4==2){const p=palm(5);p.position.set(0,.6,-3.2);p.scale.setScalar(.7);g.add(p);}scene.add(g);TILES.push(g);}
const DISC=new THREE.Mesh(new THREE.CylinderGeometry(4,4,.16,48),M(0xe8ecf4,{metalness:.95,roughness:.12}));scene.add(DISC);
const CHUNKS=[];for(let i=0;i<6;i++){const c=rbox(1.4,1.4,1.4,0x5ff5ff,.2,{emissive:0x2fb0ff,emissiveIntensity:.6});scene.add(c);CHUNKS.push(c);}
// sparks / warning
const warnT=tex(256,256,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w/2,14);c.lineTo(w-14,h-24);c.lineTo(14,h-24);c.closePath();c.fill();c.lineWidth=14;c.strokeStyle='#14235c';c.stroke();ctxText(c,'!',w/2,h*.6,140,'#14235c',null)});
const WARN=plane(5,5,warnT);scene.add(WARN);
const SPK=[];for(let i=0;i<14;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.22,6,4),new THREE.MeshBasicMaterial({color:0xffd23f}));scene.add(s);SPK.push(s);}
// press + code block
const codeT=tex(256,256,(c,w,h)=>{c.fillStyle='#2a4aff';c.fillRect(0,0,w,h);for(let r=0;r<9;r++){c.fillStyle=['#5ff5ff','#ffd23f','#ffffff'][r%3];c.fillRect(20+(r%3)*16,18+r*26,90+((r*71)%5)*24,10);}});
const CODE=new THREE.Mesh(new THREE.BoxGeometry(8,8,8),new THREE.MeshStandardMaterial({map:codeT,roughness:.4}));scene.add(CODE);
const PRESS=new THREE.Group();const pp=rbox(12,1.6,12,0x5a5f6a,.1,{metalness:.6,roughness:.35});PRESS.add(pp);const pr=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,20,16),M(0xc0c8d0,{metalness:.8,roughness:.2}));pr.position.y=10.8;PRESS.add(pr);scene.add(PRESS);
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});const qb=plane(5,4.1,qT);scene.add(qb);
// cast
const B=bot();scene.add(B);const C=coder();scene.add(C);const S=suit();scene.add(S);
// ---------- timeline ----------
const SC=[[0,'hook'],[4.45,'ram'],[9.89,'dev'],[12.81,'stream'],[17.25,'sony'],[20.54,'bytes'],[24.73,'end']];
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
const PROPS=[CON,LVL,RAM,TOWER,room,lab,DISC,WARN,CODE,PRESS,qb,...TILES,...CHUNKS,...SPK];const CAST=[B,C,S];
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function typing(p,t){p.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);p.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);}
let OV=null;let GY=-1.5,NOG=new Set();
function update(t){const {id,lt,d}=sceneAt(t);OV={id,lt,d};GY=-1.5;NOG=new Set();
  PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0);o.userData.body.position.set(0,0,0)});
  CON.userData.disc.visible=false;CON.userData.lid.visible=true;CON.userData.led.material.color.setHex(0x2fdf5a);CON.userData.led.material.emissive.setHex(0x2fdf5a);
  scene.background=skyDay;hemi.intensity=1.6;sun.intensity=2.3;warm.intensity=0;warm.color.setHex(0xffd9a0);
  if(id==='hook'){scene.background=skyNight;lab.visible=true;place(CON,0,.5,2,-.15,1);
    // level chunk tries to cram into the console, bounces off
    const k=lt%1.5,push=k<.9?eio(k/.9):1-eo((k-.9)/.6);place(LVL,0,13-push*5,-6,.3,.42);LVL.rotation.z=Math.sin(t*9)*.03*push;
    CON.scale.set(1+push*.06,1-push*.08,1+push*.06);
    place(B,8,0,9,-.6,.4);idle(B,t);if(lt>2.3)cheer(B,t);orbit(0,6,0,25-lt*.8,.32,2.6);}
  if(id==='ram'){scene.background=skyNight;lab.visible=true;const q=back(cl(lt/.5));place(RAM,-4,8,3,.25,q*.7+.001);RAM.rotation.y=.25+Math.sin(t)*.08;
    const g=cl((lt-2.6)/2.2);TOWER.visible=lt>2.6;TOWER.position.set(8,-1.5,-2);TOWER.rotation.set(0,-.3,0);TOWER.children.forEach((c,i)=>{c.visible=i<Math.floor(g*40)+1;});
    place(B,0,0,8,0,.38);idle(B,t);if(lt>3)B.userData.body.rotation.z=Math.sin(t*6)*.08;orbit(0,9,0,22+lt*.6,Math.sin(lt*.3)*.15,2);}
  if(id==='dev'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.1;warm.intensity=45;warm.position.set(-5,9,4);drawMon(t);place(C,0,0,4.2,Math.PI,1);idle(C,t,.3);typing(C,t);
    if(lt>1.6){C.userData.aR.rotation.set(0,0,2.6+Math.sin(t*9)*.3);}
    place(CON,-5.5,2.9,1.2,.4,.3);place(B,-6,0,10,1.2,.34);idle(B,t);orbit(0,5,1,16,1.05+lt*.05,2.4);}
  if(id==='stream'){scene.background=skyDay;const bx=lt*6.2;place(B,bx,1.6,0,Math.PI/2,.34);NOG.add(B);walk(B,t,1.3,1);
    TILES.forEach((g,i)=>{const x=i*6-6;const ahead=x-bx;let s=0;if(ahead<20&&ahead>-12){s=ahead>14?back(cl((20-ahead)/3)):ahead<-6?1-eio(cl((-6-ahead)/6)):1;}
      g.visible=s>.01;g.position.set(x,-1.2-(1-s)*6,0);g.scale.setScalar(Math.max(.01,s));g.rotation.set(0,0,0);});
    place(DISC,bx+10,16,-6,0,1);DISC.rotation.set(1.2,0,t*12);
    CHUNKS.forEach((c,i)=>{const p=((lt*3+i/2)%1);c.visible=true;const tx=bx+16;c.position.set(bx+10+(tx-bx-10)*p,16-14*p+Math.sin(p*Math.PI)*3,-6+6*p);c.rotation.set(t*3+i,t*2,0);c.scale.setScalar(1-p*.4);});
    hemi.intensity=1.7;orbit(bx+5,4,0,16,.55,1.8);}
  if(id==='sony'){scene.background=skyRed;lab.visible=true;place(CON,0,.5,0,.1,1);CON.userData.lid.visible=false;const dc=CON.userData.disc;dc.visible=true;dc.rotation.set(0,t*40,0);dc.position.y=2.3+Math.sin(t*40)*.08;
    const blink=Math.floor(t*6)%2;CON.userData.led.material.color.setHex(blink?0xff2a2a:0x400000);CON.userData.led.material.emissive.setHex(blink?0xff2a2a:0x000000);
    CON.position.x=Math.sin(t*50)*.12*cl(lt/1.5);warm.intensity=50;warm.color.setHex(0xff4a2a);warm.position.set(0,8,8);
    SPK.forEach((s,i)=>{const p=((lt*1.6+rnd(i))%1);s.visible=lt>.8;s.position.set(-2.2+Math.sin(i*2.3)*p*6,2.6+p*5-p*p*6,-.6+Math.cos(i*2.3)*p*6);});
    if(lt>.6){WARN.visible=true;WARN.position.set(0,9.5+Math.sin(t*4)*.3,0);WARN.scale.setScalar(back(cl((lt-.6)/.4))+.001);WARN.lookAt(cam.position);}
    place(S,-7,0,7,.5,.95);idle(S,t);S.userData.aL.rotation.set(0,0,-2.6);S.userData.aR.rotation.set(0,0,2.6);S.userData.body.rotation.z=Math.sin(t*10)*.04;
    place(B,8,0,7,-.5,.36);idle(B,t);hop(B,t,4,.8);orbit(0,4,2,24-lt*.7,Math.sin(lt*.5)*.12,2.2);}
  if(id==='bytes'){scene.background=skyNight;lab.visible=true;const steps=[0,.25,.5,.75,1];const phase=Math.min(4,Math.floor(lt/.75));const sq=1-[0,.18,.32,.4,.44][phase]-(phase<4?.0:0);
    const pl=(lt%.75)/.75;const hit=phase<4?eo(cl(pl/.35)):1;
    place(CODE,0,4*sq-1.5+.0,0,.3,1);CODE.scale.set(1+(1-sq)*.35,sq,1+(1-sq)*.35);CODE.position.y=-1.5+4*sq;
    place(PRESS,0,-1.5+8*sq+.8+(1-hit)*2.5,0,.3,1);
    place(B,6,0,6,-.6,.34);idle(B,t);if(lt>2.9){cheer(B,t);hop(B,t,4,1.2);}
    if(lt>2.9){SPK.forEach((s,i)=>{const p=((lt*1.2+rnd(i+5))%1);s.visible=true;s.position.set(Math.sin(i)*p*12,6+p*8-p*p*9,Math.cos(i)*p*8);});}
    orbit(0,6,1,23,-.3+lt*.06,2.2);}
  if(id==='end'){scene.background=skyNight;lab.visible=true;place(CON,-7,.5,-3,.35,.7);place(B,2,0,5,-.2,.45);idle(B,t);cheer(B,t);hop(B,t,4,1);
    qb.visible=true;qb.position.set(8.5,9.5,3);qb.scale.setScalar(back(cl((lt-.3)/.4))+.001);qb.lookAt(cam.position);orbit(1,7,0,27,Math.sin(lt*.6)*.12,2.6);}
  CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});
  sun.position.set(cam.position.x-30,50,cam.position.z+30);
}
