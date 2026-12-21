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
// ---------- pixel hero: mustache / cap / overalls (own voxel design) ----------
const skPix=skyG('#1a1a4a','#3a5aaf',true),skLab=skyG('#2a1a5a','#6a3aaf');
const VB=new THREE.BoxGeometry(.94,.94,.94);
function vox(cells,col,parent,ox=5.5,oy=5.5,o={}){const g=G(parent);const m=M(col,Object.assign({roughness:.5},o));cells.forEach(([x,y,z=0])=>{const b=new THREE.Mesh(VB,m);b.position.set(x-ox,y-oy,z);b.userData.p=[x-ox,y-oy,z];g.add(b);});g.userData.m=m;return g;}
const R_=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r;};
const skinC=[];R_(2,9).forEach(x=>R_(1,8).forEach(y=>{if(!((x===4||x===7)&&y===6))skinC.push([x,y]);}));[[1,4],[1,5],[10,4],[10,5]].forEach(c=>skinC.push(c));
const eyeC=[[4,6,.1],[7,6,.1]],noseC=[[5,4,1],[6,4,1],[5,5,.6],[6,5,.6]],mouthC=[[4,2,.6],[5,2,.6],[6,2,.6],[7,2,.6]];
const musC=[...R_(3,8).map(x=>[x,3,1]),[2,2,1],[3,2,1],[4,2,1],[7,2,1],[8,2,1],[9,2,1]];
const hairC=[...R_(1,10).map(x=>[x,9]),...R_(2,9).map(x=>[x,10]),[3,11],[6,11],[8,11],[1,6],[1,7],[1,8],[10,6],[10,7],[10,8]];
const capC=[...R_(1,10).map(x=>[x,9]),...R_(1,10).map(x=>[x,10]),...R_(2,9).map(x=>[x,11]),...R_(2,9).map(x=>[x,9,1]),...R_(3,8).map(x=>[x,9,2])];
function mkHead(parent){const g=G(parent);const u=g.userData;
  u.skin=vox(skinC,0xf2c29b,g);u.eye=vox(eyeC,NAVY,g);u.nose=vox(noseC,0xe89a6a,g);u.mouth=vox(mouthC,0xd8432a,g,5.5,5.5,{emissive:0xd8432a,emissiveIntensity:.3});
  u.mus=vox(musC,0x2a1a10,g);u.hair=vox(hairC,0x6a3a1a,g);u.cap=vox(capC,0x2fc6b5,g);return g;}
const HD1=mkHead(scene);
// full figure
const FIG=G();const HD2=mkHead(FIG);HD2.userData.mouth.visible=false;HD2.userData.hair.visible=false;
const torsoC=[];R_(3,8).forEach(x=>R_(-5,0).forEach(y=>torsoC.push([x,y])));const legC=[];[3,4,7,8].forEach(x=>R_(-9,-6).forEach(y=>legC.push([x,y])));
const TOR=vox(torsoC,0xffd23f,FIG),LEG=vox(legC,0xffd23f,FIG);const FEET=vox([[2,-10],[3,-10],[4,-10],[7,-10],[8,-10],[9,-10]],NAVY,FIG);
function arm(px){const p=G(FIG);p.position.set(px-5.5,-.5-5.5,0);const a=vox([[0,0],[1,0],[0,-1],[1,-1],[0,-2],[1,-2],[0,-3],[1,-3]],0xffd23f,p,.5,0);const h=vox([[0,-4],[1,-4]],0xf4f6fa,p,.5,0);return p;}
const ARL=arm(1.5),ARR=arm(9.5);ARR.scale.x=-1;
const btn=vox([[4,-1,.6],[7,-1,.6]],0xffd23f,FIG,5.5,5.5,{emissive:0xffb000,emissiveIntensity:.3});
// bot accessories (hidden unless needed)
const B=bot();
const BMUS=vox(R_(2,9).map(x=>[x,1]).concat([[1,0],[2,0],[3,0],[8,0],[9,0],[10,0]]),0x2a1a10,B.userData.body,5.5,.5);BMUS.position.set(0,-1.1,5.75);BMUS.scale.setScalar(.85);
const BCAP=G(B.userData.body);{const a=rbox(10.8,2.6,10.8,0x2fc6b5,.25);a.position.y=6.1;BCAP.add(a);const br=rbox(8.5,.7,4.5,0x26a596,.3);br.position.set(0,5.1,6.6);BCAP.add(br);}
// arcade + desk
const scrYr=tex(256,200,(c,w,h)=>{c.fillStyle='#0a0a1a';c.fillRect(0,0,w,h);ctxText(c,'1981',w/2,h/2-10,70,'#ffd23f',null);for(let i=0;i<8;i++){c.fillStyle='#ff3d5a';c.fillRect(20+i*28,h-40,20,10);}});
const CAB=cabinet(0x8b5bff,scrYr),CAB2=cabinet(0x2a9a6a,scrYr);const DESK=mkDesk();scene.add(DESK);
const paperC=document.createElement('canvas');paperC.width=paperC.height=256;const paperT=new THREE.CanvasTexture(paperC);paperT.colorSpace=THREE.SRGBColorSpace;
const PAPER=plane(5,5,paperT);PAPER.rotation.x=-Math.PI/2;scene.add(PAPER);
// big 16x16 grid board
const gridC=document.createElement('canvas');gridC.width=gridC.height=512;const gridT=new THREE.CanvasTexture(gridC);gridT.colorSpace=THREE.SRGBColorSpace;
const BOARD=G();BOARD.add(rbox(17,17,.6,0x2a2a35,.05));const bp=plane(16,16,gridT);bp.position.z=.32;BOARD.add(bp);
const faceMap={};skinC.forEach(([x,y])=>faceMap[(x+2)+','+(y+3)]='#f2c29b');eyeC.forEach(([x,y])=>faceMap[(x+2)+','+(y+3)]='#14235c');musC.forEach(([x,y])=>faceMap[(x+2)+','+(y+3)]='#2a1a10');capC.forEach(([x,y])=>faceMap[(x+2)+','+(y+3)]='#2fc6b5');
const ORDER=[...Array(256).keys()].sort((a,b)=>rnd(a+7)-rnd(b+7));
function drawGrid(c,n,full){c.fillStyle='#fffbe8';c.fillRect(0,0,512,512);const s=32;
  ORDER.slice(0,n).forEach(k=>{const x=k%16,y=Math.floor(k/16);const col=faceMap[x+','+(15-y)];if(col||!full){c.fillStyle=col||'#dfe6f5';c.fillRect(x*s,y*s,s,s);}});
  c.strokeStyle='#14235c';c.lineWidth=2;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(i*s,0);c.lineTo(i*s,512);c.stroke();c.beginPath();c.moveTo(0,i*s);c.lineTo(512,i*s);c.stroke();}}
// pedestal, stars, question
const PED=G();{const c=new THREE.Mesh(new THREE.CylinderGeometry(6,6.6,3,32),M(0x2fc6b5));c.position.y=1.5;PED.add(c);const t=new THREE.Mesh(new THREE.CylinderGeometry(6.7,6.7,.5,32),M(0xffd23f,{metalness:.4,roughness:.3}));t.position.y=3.2;PED.add(t);}
const stars=[...Array(14)].map(()=>{const s=new THREE.Mesh(new THREE.OctahedronGeometry(.7,0),new THREE.MeshBasicMaterial({color:0xffd23f}));scene.add(s);return s;});
const bits=[...Array(18)].map((_,i)=>{const b=new THREE.Mesh(VB,M([0xff3d5a,0x2fc6b5,0xffd23f,0x8b5bff][i%4]));scene.add(b);return b;});
const qs=qbub();
const lab=mkRoom(0x3a2a6a,0x2a2a4a),office=mkRoom(0xe8e2d0,0x7a6a5a);
const ART=human({shirt:0x2a6aff,pants:0x2a2a3a,hair:0x1a1a1a});
const A1=human({shirt:0xd8432a,pants:0x2a2a3a,hair:0x6a3a1a}),A2=human({shirt:0x2a9a6a,pants:0x3a3a4a,hair:0x2a1a10});
[B,ART,A1,A2].forEach(o=>scene.add(o));
const SC=[[0,'hook'],[4.62,'year'],[9.75,'grid'],[13.15,'mouth'],[17.22,'cap'],[20.3,'over'],[24.82,'icon'],[28.85,'end']];
const PROPS=[HD1,FIG,CAB,CAB2,DESK,PAPER,BOARD,PED,...stars,...bits,qs,lab,office];const CAST=[B,ART,A1,A2];
const pp=(lt,d)=>back(cl((lt-d)/.35))+.001;
function headParts(h,o){const u=h.userData;for(const k of['skin','eye','nose','mouth','mus','hair','cap']){u[k].visible=o[k]!==false;u[k].position.set(0,0,0);u[k].scale.setScalar(1);u[k].children.forEach(b=>{b.rotation.set(0,0,0);const q=b.userData.p;if(q)b.position.set(q[0],q[1],q[2]);});}}
function update(t){const {id,lt}=begin(t);scene.background=skPix;BMUS.visible=false;BCAP.visible=false;
  if(id==='hook'){lab.visible=true;headParts(HD1,{mouth:false,hair:false});place(HD1,-1.5,10+Math.sin(t*2)*.4,0,Math.sin(t*.9)*.45,pp(lt,0)*1.05);
    const m=HD1.userData.mus;m.scale.setScalar(1+.25*Math.max(0,Math.sin(lt*6))*cl(2-lt));
    bits.forEach((b,i)=>{b.visible=true;const a=i/18*Math.PI*2+t*.8;b.position.set(-1.5+Math.cos(a)*11,10+Math.sin(a*2)*5,Math.sin(a)*6-2);b.rotation.set(t*2+i,t*1.5,0);b.scale.setScalar(.8);});
    place(B,7.5,0,7,-.5,.42);idle(B,t);if(lt>1.2)wave(B,t);orbit(1,11.5,0,22,Math.sin(lt*.35)*.15,.5);}
  if(id==='year'){scene.background=skyOff;office.visible=true;place(CAB,-9,-1.5,-6,.35,1);place(CAB2,-17,-1.5,-9,.5,1);
    place(DESK,5,-1.5,1,0,1);place(ART,5,0,-3.6,0,1);idle(ART,t);typing(ART,t);
    const n=Math.floor(cl((lt-.8)/3.5)*256);drawGrid(paperC.getContext('2d'),n,true);paperT.needsUpdate=true;place(PAPER,2.5,.55,2.2,0,1);PAPER.rotation.set(-Math.PI/2,0,-.15);
    place(B,-1,0,8,.4,.4);idle(B,t);orbit(0,5,0,24,Math.sin(lt*.25)*.15+.25,1.1);}
  if(id==='grid'){lab.visible=true;scene.background=skLab;const n=Math.floor(cl(lt/1.6)*256);drawGrid(gridC.getContext('2d'),n,lt>2.1);gridT.needsUpdate=true;
    place(BOARD,0,9.5,-2,Math.sin(lt*.6)*.12,pp(lt,0));place(B,9,0,6,-.5,.38);idle(B,t);if(lt>1.8)B.userData.body.rotation.z=Math.sin(t*3)*.08;
    orbit(0,11.2,0,18,Math.sin(lt*.3)*.1,.25);}
  if(id==='mouth'){lab.visible=true;scene.background=skLab;const mOn=lt>2.6;headParts(HD1,{hair:false,cap:false,mus:mOn});place(HD1,0,9.5,0,Math.sin(t*.8)*.3,1.05);
    const u=HD1.userData;u.mouth.visible=!mOn&&Math.floor(t*7)%2===0;u.mouth.children.forEach((b,i)=>b.position.y=2-5.5+Math.sin(t*20+i)*.3);
    if(mOn){const k=eo(cl((lt-2.6)/.4));u.mus.position.y=(1-k)*6;u.mus.scale.setScalar(.6+.4*back(cl((lt-2.6)/.45)));}
    place(B,7.5,0,7,-.5,.38);idle(B,t);if(mOn)cheer(B,t);else sad(B);orbit(1,11.2,0,19.5,Math.sin(lt*.3)*.15,.25);}
  if(id==='cap'){lab.visible=true;scene.background=skLab;const cOn=lt>2.15;headParts(HD1,{mouth:false,hair:!cOn,cap:cOn});place(HD1,0,9.5,0,Math.sin(t*.8)*.3,1.05);
    const u=HD1.userData;u.hair.children.forEach((b,i)=>{const q=b.userData.p;b.position.set(q[0]+Math.sin(t*13+i*1.7)*.35,q[1]+Math.cos(t*11+i*2.3)*.35,q[2]);b.rotation.set(t*4+i,t*3,0);});
    if(cOn){const k=eo(cl((lt-2.15)/.35));u.cap.position.y=(1-k)*7;}
    place(B,7.5,0,7,-.5,.38);idle(B,t);if(cOn)cheer(B,t);orbit(1,11.6,0,19.5,Math.sin(lt*.3)*.15,.25);}
  if(id==='over'){lab.visible=true;scene.background=skLab;const sw=lt>1.1;FIG.visible=true;place(FIG,0,12+Math.abs(Math.sin(t*3))*.4,0,Math.sin(t*.7)*.35,.74);
    headParts(HD2,{mouth:false,hair:false});TOR.userData.m.color.setHex(sw?0x8b5bff:0xffd23f);LEG.userData.m.color.setHex(sw?0x8b5bff:0xffd23f);btn.visible=sw;
    const w=Math.sin(t*7);ARL.rotation.z=-(.2+(w*.5+.5)*1.9);ARR.rotation.z=-(.2+(-w*.5+.5)*1.9);
    if(sw){const k=back(cl((lt-1.1)/.35));TOR.scale.set(1,1,.8+.2*k);}
    place(B,7.5,0,7,-.5,.36);idle(B,t);if(lt>2)wave(B,t);orbit(1,10.8,0,19,Math.sin(lt*.3)*.15,.3);}
  if(id==='icon'){scene.background=skyGold;lab.visible=true;place(PED,0,-1.5,0,0,1);NOG.add(B);place(B,0,1.95+6.4*.62,0,Math.sin(t*.8)*.25,.62);idle(B,t);if(lt>.8)cheer(B,t);BMUS.visible=true;BCAP.visible=true;
    stars.forEach((s,i)=>{s.visible=lt>.3;const a=i/14*Math.PI*2+t*1.2;s.position.set(Math.cos(a)*10,8+Math.sin(a*3)*2.5,Math.sin(a)*6);s.rotation.y=t*3;});
    place(A1,-8.5,0,7,.6,.85);place(A2,8.5,0,7,-.6,.85);[A1,A2].forEach((a,i)=>{idle(a,t+i);if(lt>1.2)cheer(a,t+i);});orbit(0,5.5,0,24,Math.sin(lt*.3)*.12,.6);}
  if(id==='end'){lab.visible=true;scene.background=skPix;place(B,0,0,3,0,.6);idle(B,t);wave(B,t);BMUS.visible=true;BCAP.visible=true;
    bits.forEach((b,i)=>{b.visible=true;const a=i/18*Math.PI*2+t*.6;b.position.set(Math.cos(a)*12,7+Math.sin(a*2)*4,Math.sin(a)*5-3);b.rotation.set(t*2+i,t,0);b.scale.setScalar(.7);});
    orbit(0,4.5,0,22,Math.sin(lt*.6)*.12,1.1);qs.visible=true;qs.position.set(5.5,8.6,6);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
