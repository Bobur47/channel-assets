// ---------- world ----------
const skyDay=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2e9bff');g.addColorStop(.6,'#7fd0ff');g.addColorStop(1,'#d6f3ff');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skySun=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff8a5a');g.addColorStop(.6,'#ffc77a');g.addColorStop(1,'#fff0c8');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyGloom=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a1a2e');g.addColorStop(1,'#4a3a5a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyRoom=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3a5a');g.addColorStop(1,'#5a6a8a');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.background=skyDay;
const PAL=[0xff5fa8,0x5ff5ff,0xffd23f,0x8b5bff,0x7dff8a,0xff7a2f,0xff4f4f,0x4f8bff];
const world=G();
function cloud(x,y,z,s=1){const g=new THREE.Group();const m=M(0xffffff,{roughness:.9});[[0,0,4],[4.5,.6,3.4],[-4.3,-.3,3],[1.8,2.6,3.2],[-1.6,2,2.6]].forEach(([a,b,c])=>{const sp=new THREE.Mesh(new THREE.SphereGeometry(c,18,12),m);sp.position.set(a,b,0);sp.scale.z=.6;g.add(sp)});g.position.set(x,y,z);g.scale.setScalar(s);world.add(g);return g;}
const clouds=[cloud(-30,26,-50,1.2),cloud(26,32,-60,1.4),cloud(0,40,-80,1.1),cloud(-50,20,-70,1)];
const ground=new THREE.Mesh(new THREE.BoxGeometry(400,4,120),M(0x7bd65a));ground.position.set(0,-3.5,-20);world.add(ground);
const city=[];for(let i=0;i<20;i++){const h=8+rnd(i)*18;const b=rbox(6,h,6,[0xa8c8e8,0x9ab8d8,0xb8d0f0][i%3],.3);b.position.set(-80+i*9,-1.5+h/2,-55);world.add(b);city.push(b);}
// room (make)
const room=G();const rf=rbox(60,1,44,0x8a6a4a,.05);rf.position.y=-2;room.add(rf);const rw=rbox(60,34,1,0xe8dcc8,.02);rw.position.set(0,15,-14);room.add(rw);
const win=plane(14,9,tex(280,180,(c,w,h)=>{c.fillStyle='#ffcf8a';c.fillRect(0,0,w,h);c.fillStyle='#ff8a3a';c.beginPath();c.arc(w*.7,h*.6,30,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=12;c.strokeRect(0,0,w,h);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();}));win.position.set(-10,15,-13.4);room.add(win);
const dsk=rbox(12,.7,6,0x6a4a2a,.1);dsk.position.set(0,1.5,0);room.add(dsk);for(const x of[-5.5,5.5]){const l=rbox(.5,3.5,.5,0x4a3a2a,.1);l.position.set(x,-.2,0);room.add(l);}
const lapC=document.createElement('canvas');lapC.width=320;lapC.height=200;const lapT=new THREE.CanvasTexture(lapC);lapT.colorSpace=THREE.SRGBColorSpace;
const lap=new THREE.Group();const lb=rbox(6,.3,4,0x9aa0aa,.1);lap.add(lb);const ls=rbox(6,4,.25,0x9aa0aa,.1);ls.position.set(0,2,-2);ls.rotation.x=-.2;lap.add(ls);const lsc=plane(5.4,3.4,lapT);lsc.position.set(0,2,-1.86);lsc.rotation.x=-.2;lap.add(lsc);lap.position.set(0,2.05,0);room.add(lap);
const calC=document.createElement('canvas');calC.width=512;calC.height=560;const calT=new THREE.CanvasTexture(calC);calT.colorSpace=THREE.SRGBColorSpace;const cal=new THREE.Group();const cb=rbox(7,7.6,.5,0xffffff,.3);cal.add(cb);const cp=plane(6.6,7.2,calT);cp.position.z=.27;cal.add(cp);cal.position.set(10,15,-13.3);room.add(cal);
function drawCal(label,big){const g=calC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,560);g.fillStyle='#ff3d5a';g.fillRect(0,0,512,150);ctxText(g,label,256,80,64,'#fff',null,0,900);ctxText(g,big,256,350,240,'#14235c',null);calT.needsUpdate=true;}
// original cube bird
function cubeBird(col=0xff5fa8){const g=new THREE.Group();const b=rbox(2.4,2,2,col,.5);g.add(b);const eM=new THREE.MeshBasicMaterial({color:0xffffff}),pM=new THREE.MeshBasicMaterial({color:0x14235c});for(const z of[-.6,.6]){const e=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),eM);e.position.set(.9,.35,z);g.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),pM);p.position.set(1.18,.38,z);g.add(p);}
  const beak=new THREE.Mesh(new THREE.ConeGeometry(.45,1,4),M(0xff9a2f));beak.rotation.z=-Math.PI/2;beak.position.set(1.6,-.15,0);g.add(beak);
  const wL=rbox(1.4,.25,1,0xffffff,.1);wL.geometry=wL.geometry.clone();wL.geometry.translate(0,0,.5);wL.position.set(-.2,0,1);g.add(wL);const wR=rbox(1.4,.25,1,0xffffff,.1);wR.geometry=wR.geometry.clone();wR.geometry.translate(0,0,-.5);wR.position.set(-.2,0,-1);g.add(wR);
  g.userData={wL,wR};scene.add(g);return g;}
function flap(b,t,sp=14){const a=Math.sin(t*sp)*.8;b.userData.wL.rotation.x=a;b.userData.wR.rotation.x=-a;}
const bird=cubeBird();const birds=[];for(let i=0;i<5;i++)birds.push(cubeBird(PAL[(i+1)%8]));
// pillars (original purple stone columns)
const pillars=[];for(let i=0;i<8;i++){const g=new THREE.Group();const gapY=5+((i*37)%9);const lo=rbox(3.6,gapY+2,3.6,0x8b5bff,.3);lo.position.y=(gapY+2)/2-1.5;g.add(lo);const cap1=rbox(4.4,1,4.4,0xb88bff,.2);cap1.position.y=gapY+.5;g.add(cap1);
  const top=rbox(3.6,30,3.6,0x8b5bff,.3);top.position.y=gapY+7+15;g.add(top);const cap2=rbox(4.4,1,4.4,0xb88bff,.2);cap2.position.y=gapY+6.5;g.add(cap2);g.userData.gap=gapY+3.5;scene.add(g);pillars.push(g);}
// coins & bills
const coins=[];for(let i=0;i<30;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.25,20),M(0xffc21a,{metalness:.6,roughness:.3}));scene.add(c);coins.push(c);}
const bills=[];for(let i=0;i<40;i++){const b=rbox(2.2,.08,1.1,0x3dbf5a,.02);scene.add(b);bills.push(b);}
const thought=plane(9,6,tex(450,300,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.roundRect(10,10,w-20,h-80,70);c.fill();c.beginPath();c.arc(70,h-45,22,0,7);c.fill();c.beginPath();c.arc(40,h-14,12,0,7);c.fill();ctxText(c,'$200 / мес?',w/2,(h-70)/2+8,62,'#14235c',null)}));scene.add(thought);
// phones with notifications
function phone(){const g=new THREE.Group();const b=rbox(3,6,.4,0x14235c,.4);g.add(b);const s=plane(2.6,5.2,tex(130,260,(c,w,h)=>{c.fillStyle='#6ac8ff';c.fillRect(0,0,w,h);c.fillStyle='#ff5fa8';c.fillRect(40,110,50,40);}));s.position.z=.21;g.add(s);const badge=new THREE.Mesh(new THREE.SphereGeometry(.55,12,8),M(0xff2a3a));badge.position.set(1.4,3,.3);g.add(badge);scene.add(g);return g;}
const phones=[];for(let i=0;i<10;i++)phones.push(phone());
// big phone + app icon + trash
const bigPhone=new THREE.Group();const bpb=rbox(9,17,.8,0x14235c,.9);bigPhone.add(bpb);const bps=plane(8,15.4,tex(256,480,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a7aff');g.addColorStop(1,'#8b5bff');c.fillStyle=g;c.fillRect(0,0,w,h);for(let r=0;r<5;r++)for(let k=0;k<4;k++){if(r===1&&k===1)continue;c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.roundRect(18+k*58,40+r*80,44,44,12);c.fill();}}));bps.position.z=.41;bigPhone.add(bps);scene.add(bigPhone);
const icon=new THREE.Group();const ib=rbox(2.6,2.6,.5,0x7fd0ff,.6);icon.add(ib);const ibird=rbox(1.3,1.1,.3,0xff5fa8,.3);ibird.position.z=.35;icon.add(ibird);const ieye=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));ieye.position.set(.3,.15,.52);icon.add(ieye);scene.add(icon);
const trash=new THREE.Group();const tb2=new THREE.Mesh(new THREE.CylinderGeometry(2.4,1.9,5,24,1,true),M(0x9aa0aa,{side:THREE.DoubleSide,metalness:.4,roughness:.4}));tb2.position.y=2.5;trash.add(tb2);const tlid=new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.7,.4,24),M(0x7a808a,{metalness:.4}));tlid.position.y=5.2;trash.add(tlid);trash.userData.lid=tlid;scene.add(trash);
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});const qb=plane(5,4.1,qT);scene.add(qb);
// cast
const D=human({shirt:0x3a7aff,pants:0x2a2f3a,hair:0x1a1a1a});scene.add(D);const B=bot();scene.add(B);const C=coder();scene.add(C);
// ---------- timeline ----------
const SC=[[0,'make'],[3.74,'hope'],[7.08,'boom'],[13.37,'ruin'],[16.86,'delete'],[21.88,'end']];
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
const PROPS=[room,bird,...birds,...pillars,...coins,...bills,thought,...phones,bigPhone,icon,trash,qb];const CAST=[D,B,C];
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function drawLap(t){const g=lapC.getContext('2d');g.fillStyle='#7fd0ff';g.fillRect(0,0,320,200);g.fillStyle='#8b5bff';const off=(t*60)%110;for(let k=0;k<4;k++){const x=k*110-off;const gy=60+((k*37)%50);g.fillRect(x,0,30,gy);g.fillRect(x,gy+70,30,200);}g.fillStyle='#ff5fa8';g.fillRect(90,90+Math.sin(t*6)*20,28,22);lapT.needsUpdate=true;}
let OV=null;let GY=-1.5,NOG=new Set();
function update(t){const {id,lt,d}=sceneAt(t);OV={id,lt,d};GY=-1.5;NOG=new Set();
  PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0)});
  world.visible=true;scene.background=skyDay;hemi.intensity=1.6;sun.intensity=2.3;warm.intensity=0;
  clouds.forEach((c,i)=>c.position.x=((-60+i*30+t*1.2*(1+i*.2))%140+140)%140-70);
  if(id==='make'||id==='hope'){world.visible=false;scene.background=skyRoom;room.visible=true;hemi.intensity=1.3;warm.intensity=30;warm.position.set(0,12,8);drawLap(t);
    const day=Math.min(3,1+Math.floor(lt/1.1));drawCal('ДЕНЬ',String(id==='make'?day:3));
    place(D,0,0,4.2,Math.PI,1);idle(D,t,.3);if(id==='make'){D.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);D.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);orbit(0,4,0,20,.5-lt*.06,4);}
    else{D.rotation.y=Math.PI*.15;thought.visible=false;thought.position.set(5,14,2);thought.scale.setScalar(back(cl(lt/.5)));thought.lookAt(cam.position);
      coins.slice(0,3).forEach((c,i)=>{c.visible=true;c.position.set(-3+i*.2,2.3+i*.27,1.5);c.rotation.set(0,0,0);});orbit(0,6,0,22,.15+lt*.04,4);}}
  if(id==='boom'){scene.background=lt<3.5?skyDay:skySun;bird.visible=true;const bx=lt*7;bird.position.set(bx,8+Math.sin(lt*3)*2.5,0);bird.rotation.set(0,0,Math.cos(lt*3)*.35);flap(bird,t);
    pillars.forEach((p,i)=>{p.visible=true;p.position.set(-6+i*12,0,0);});
    birds.forEach((b,i)=>{b.visible=lt>1.5;b.position.set(bx-5-i*3.5,8+Math.sin(lt*3+i)*3+(i%2?3:-3),-4-i*2);b.rotation.z=Math.cos(lt*3+i)*.3;flap(b,t+i);b.scale.setScalar(.8);});
    const rain=lt>3.6;bills.forEach((b,i)=>{b.visible=rain;const q=((lt-3.6)*.9+rnd(i))%1;b.position.set(bx+(rnd(i+2)-.5)*26,24-q*28,(rnd(i+5)-.5)*14);b.rotation.set(t*2+i,t+i,t*1.5);});
    cam.position.set(bx+1.5,9,21);cam.lookAt(bx+1.5,7.5,0);OV.dl=Math.round(5e7*eo(cl((lt-1.4)/1.8)));}
  if(id==='ruin'){scene.background=skyGloom;hemi.intensity=.9;sun.intensity=1.1;place(D,0,0,2,0,1);idle(D,t,.2);D.userData.body.rotation.x=.18;D.userData.aL.rotation.set(-2.6,0,.3);D.userData.aR.rotation.set(-2.6,0,-.3);
    phones.forEach((p,i)=>{p.visible=lt>i*.12;const a=i/10*Math.PI*2+t*.7,r=8+Math.sin(t*2+i)*.8;p.position.set(Math.cos(a)*r,7+Math.sin(a*2+t)*2.5,Math.sin(a)*r);p.lookAt(cam.position);p.scale.setScalar(back(cl((lt-i*.12)/.3)));p.children[2].scale.setScalar(1+Math.abs(Math.sin(t*8+i))*.4);});
    orbit(0,5,0,22,lt*.1,3);}
  if(id==='delete'){scene.background=skyGloom;hemi.intensity=1.1;bigPhone.visible=true;bigPhone.position.set(-4,7,-2);bigPhone.rotation.set(0,.2,0);
    const q=eio(cl((lt-1.0)/1.4));icon.visible=lt<2.5;const sx=-4-2.0*.98+ -0.0,sy=7+4.3;icon.position.set(sx+(6-sx)*q,sy+(6.2-sy)*q+Math.sin(q*Math.PI)*5,-1.4+(2-(-1.4))*q);icon.rotation.set(0,.2,q*4);icon.scale.setScalar(1-q*.4);
    trash.visible=true;trash.position.set(6,-1.5,2);trash.userData.lid.position.y=5.2+(lt>.8&&lt<2.7?1.8:0);trash.userData.lid.rotation.z=(lt>.8&&lt<2.7?.5:0);
    place(D,-11,0,5,.5,1);idle(D,t,.3);orbit(0,6,0,24,-.1+lt*.04,3);}
  if(id==='end'){bird.visible=true;bird.position.set(0,9+Math.sin(t*3)*1.2,-2);bird.rotation.set(0,-.4,Math.sin(t*3)*.2);bird.scale.setScalar(1.3);flap(bird,t);
    pillars.slice(0,2).forEach((p,i)=>{p.visible=true;p.position.set(-9+i*18,-.5,-6);});
    place(B,-4,0,7,.3,.5);idle(B,t);cheer(B,t);hop(B,t,5,1.2);place(C,5,0,6,-.3,1);idle(C,t);wave(C,t);qb.visible=true;qb.position.set(6,13,0);qb.scale.setScalar(back(cl((lt-.3)/.4)));qb.lookAt(cam.position);
    orbit(0,6,0,26,Math.sin(lt*.5)*.12,3);}
  CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});
  sun.position.set(cam.position.x-30,50,cam.position.z+30);
}
