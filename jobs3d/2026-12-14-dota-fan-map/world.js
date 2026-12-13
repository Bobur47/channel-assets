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
const skyNight=skyG('#1a1a4a','#3a2a7a',true),skyOff=skyG('#2a2f5a','#4a4a7a'),skyArena=skyG('#0a0a2a','#3a1a6a',true),skyFun=skyG('#3a1a6a','#ff5fa8',true);
// original three-lane map
const dLaneT=tex(512,512,(c,w,h)=>{c.fillStyle='#2f6a3a';c.fillRect(0,0,w,h);c.fillStyle='#24552e';for(let i=0;i<40;i++){c.beginPath();c.arc(rnd(i)*w,rnd(i+5)*h,14+rnd(i+9)*12,0,7);c.fill();}
  c.strokeStyle='#c8a46a';c.lineWidth=30;c.lineCap='round';c.beginPath();c.moveTo(60,450);c.lineTo(60,60);c.lineTo(450,60);c.stroke();c.beginPath();c.moveTo(60,450);c.lineTo(450,450);c.lineTo(450,60);c.stroke();c.beginPath();c.moveTo(70,440);c.lineTo(440,70);c.stroke();
  c.strokeStyle='#4aa0ff';c.lineWidth=18;c.beginPath();c.moveTo(0,200);c.lineTo(310,512);c.moveTo(200,0);c.lineTo(512,310);c.stroke();
  c.fillStyle='#3dff8a';c.beginPath();c.arc(70,440,40,0,7);c.fill();c.fillStyle='#ff4a5a';c.beginPath();c.arc(440,70,40,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.stroke();c.beginPath();c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke();}});
const board=G();const bp=plane(36,36,dLaneT);bp.rotation.x=-Math.PI/2;board.add(bp);const bedge=rbox(37,1,37,0x3a2a1a,.1);bedge.position.y=-.55;board.add(bedge);
const twPos=[[-15.5,-6],[-15.5,6],[-6,15.5],[6,15.5],[-5,5],[15.5,6],[15.5,-6],[6,-15.5],[-6,-15.5],[5,-5]];
const towers=twPos.map((p,i)=>{const g=new THREE.Group();const c=i<5?0x3dff8a:0xff4a5a;const b=new THREE.Mesh(new THREE.CylinderGeometry(.7,1,3.2,10),M(0xd8d0c0));b.position.y=1.6;g.add(b);const tp=new THREE.Mesh(new THREE.ConeGeometry(1.1,1.4,10),M(c));tp.position.y=3.9;g.add(tp);board.add(g);g.userData.p=p;return g;});
const minis=[...Array(12)].map((_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),M(i%2?0x3dff8a:0xff4a5a));board.add(m);return m;});
function lanePos(k,f){const L=[[[-15.5,15.5],[-15.5,-15.5],[15.5,-15.5]],[[-15.5,15.5],[15.5,15.5],[15.5,-15.5]],[[-15.5,15.5],[15.5,-15.5]]][k];const segs=L.length-1;const x=f*segs,s=Math.min(segs-1,Math.floor(x)),u=x-s;return[L[s][0]+(L[s+1][0]-L[s][0])*u,L[s][1]+(L[s+1][1]-L[s][1])*u];}
function runMinis(t){minis.forEach((m,i)=>{const k=i%3,dir=i%2;let f=((t*.07+i*.13)%1);if(dir)f=1-f;const [x,z]=lanePos(k,f*.5+(dir?.5:0));m.position.set(x,.6,z);m.visible=true;});}
// monitors
function mon(){const g=G();g.add(rbox(10,6.4,.6,0x14141a,.3));const s=plane(9.2,5.6,dLaneT);s.position.z=.32;g.add(s);const st=rbox(.8,3,.6,0x2a2a30,.1);st.position.set(0,-4.4,0);g.add(st);return g;}
const mons=[...Array(6)].map(mon);const bigMon=mon();
const room=mkRoom(0x2a2f5a,0x3a3a5a);const desk=mkDesk();scene.add(desk);
// arena
const stage=rbox(44,2,14,0x2a2a4a,.2);scene.add(stage);const screen=G();screen.add(rbox(30,17,1,0x14141a,.3));const ssp=plane(28.6,15.8,dLaneT);ssp.position.z=.52;screen.add(ssp);
const beams=[...Array(4)].map((_,i)=>{const b=new THREE.Mesh(new THREE.ConeGeometry(4,30,16,1,true),new THREE.MeshBasicMaterial({color:[0x5ff5ff,0xff5fa8,0xffd23f,0x8a4aff][i],transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));scene.add(b);return b;});
const trophy=G();const tc=new THREE.Mesh(new THREE.CylinderGeometry(2,1,3,20),M(0xffd23f,{metalness:.6,roughness:.3}));tc.position.y=3.5;trophy.add(tc);const tst=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,2,10),M(0xffd23f,{metalness:.6,roughness:.3}));tst.position.y=1.2;trophy.add(tst);trophy.add(rbox(3,.8,3,0x3a2a1a,.1));
const crowd=[...Array(10)].map((_,i)=>{const h=helper([0x5ff5ff,0xff5fa8,0xffd23f,0x3dff8a,0x8a4aff][i%5]);scene.add(h);return h;});
const badge=G();const bt=tex(256,160,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,44);ctxText(c,'НАНЯТ!',w/2,100,52,'#14235c',null);});badge.add(rbox(6,3.8,.3,0xffffff,.2));const bpl=plane(5.6,3.5,bt);bpl.position.z=.17;badge.add(bpl);
const qs=qbub();const q2=qbub();
const B=bot();scene.add(B);const EU=coder();scene.add(EU);const VS=suit();VS.userData.case.visible=false;scene.add(VS);
const IF=human({shirt:0x1a1a2a,pants:0x1a1a2a,hair:0x1a1a1a});const hood=new THREE.Mesh(new THREE.SphereGeometry(2.15,20,14,0,Math.PI*2,0,Math.PI*.62),M(0x22223a));hood.position.set(0,5.7,-.35);hood.rotation.x=-.35;IF.userData.body.add(hood);scene.add(IF);
const FN=[human({shirt:0xff5a3a,pants:0x2a2a4a}),human({shirt:0x3a7aff,pants:0x2a2a3a,hair:0x1a1a1a}),human({shirt:0x2fbf5a,pants:0x3a3a5a,hair:0x8a5a2a}),human({shirt:0xffd23f,pants:0x2a2a4a,hair:0x1a1a1a})];FN.forEach(p=>scene.add(p));
const SC=[[0,'hook'],[2.56,'editor'],[8.10,'fans'],[13.06,'popular'],[15.97,'valve'],[20.14,'dota2'],[25.02,'end']];
const PROPS=[board,...mons,bigMon,room,desk,stage,screen,...beams,trophy,...crowd,badge,qs,q2];const CAST=[B,EU,VS,IF,...FN];
function update(t){const {id,lt}=begin(t);scene.background=skyNight;
  if(id==='hook'){room.visible=true;scene.background=skyOff;place(bigMon,0,9,-6,0,1.3);place(EU,-9,0,0,.5,1);idle(EU,t);typing(EU,t);place(B,7,0,4,-.4,.5);idle(B,t);cheer(B,t);orbit(0,6,0,22,Math.sin(lt*.5)*.15,1.5);}
  if(id==='editor'){board.visible=true;place(board,0,-1.5,0,0,1);towers.forEach((tw,i)=>{const at=.4+i*.42;const q=back(cl((lt-at)/.3));tw.visible=q>0;tw.position.set(tw.userData.p[0],0,tw.userData.p[1]);tw.scale.setScalar(q+.001);});
    place(desk,-27,0,10,.9,1);place(EU,-31,0,13,.9,1);idle(EU,t);typing(EU,t);orbit(-4,0,2,26,-.35+lt*.05,14);}
  if(id==='fans'){board.visible=true;place(board,0,-1.5,0,0,1);towers.forEach(tw=>{tw.visible=true;tw.scale.setScalar(1);tw.position.set(tw.userData.p[0],0,tw.userData.p[1]);});runMinis(t);
    FN.forEach((P,i)=>{const a=[[-22,8],[22,10],[-20,-14],[24,-12]][i];place(P,a[0],0,a[1],Math.atan2(-a[0],-a[1]),1);idle(P,t);if(lt<2.1)cheer(P,t+i);});
    if(lt>1.9){const q=back(cl((lt-1.9)/.35));place(IF,0,0,22,0,q*1.15+.001);idle(IF,t,.3);q2.visible=true;q2.position.set(5,12,24);q2.scale.setScalar(q+.001);q2.lookAt(cam.position);}
    orbit(0,2,6,30,Math.sin(lt*.3)*.2,9);}
  if(id==='popular'){scene.background=skyFun;mons.forEach((mm,i)=>{const q=back(cl((lt-i*.25)/.3));mm.visible=q>0;mm.position.set(-11+(i%3)*11,4+Math.floor(i/3)*8.5,-4);mm.scale.setScalar(q+.001);mm.rotation.y=Math.sin(t+i)*.1;});
    place(B,0,0,8,0,.5);idle(B,t);cheer(B,t);hop(B,t,3,.6);orbit(0,7,0,24,Math.sin(lt*.4)*.1,1);}
  if(id==='valve'){scene.background=skyOff;room.visible=true;const k=eio(cl(lt/1.5));place(VS,-12+k*5,0,0,Math.PI/2,1);if(lt<1.5)walk(VS,t);else idle(VS,t);place(IF,8,0,0,-Math.PI/2,1);idle(IF,t);
    if(lt>1.6){VS.userData.aR.rotation.set(-1.4,0,0);IF.userData.aR.rotation.set(-1.4,0,0);VS.userData.aR.rotation.x=-1.4+Math.sin(t*10)*.15;}
    if(lt>2.3){const q=back(cl((lt-2.3)/.35));place(badge,-1.5,8.6,3,0,q*.9+.001);badge.rotation.y=Math.sin(t*2)*.3;}
    place(B,14,0,8,-.7,.4);idle(B,t);if(lt>2.3)cheer(B,t);orbit(0,5,0,22,0,1);}
  if(id==='dota2'){scene.background=skyArena;hemi.intensity=1.0;place(stage,0,-1,-6,0,1);place(screen,0,15,-12,0,1);beams.forEach((b,i)=>{b.visible=true;b.position.set(-15+i*10,16,-4);b.rotation.z=Math.sin(t*1.5+i)*.5;});
    place(trophy,0,0,-4,t*.6,1.4);crowd.forEach((c,i)=>{c.visible=true;c.position.set(-18+(i%5)*9,-.25+Math.abs(Math.sin(t*5+i))*1.2,10+Math.floor(i/5)*5);c.rotation.y=Math.PI;});
    place(B,9,0,-3,-.3,.45);idle(B,t);cheer(B,t);orbit(0,7,0,27,Math.sin(lt*.3)*.15,1.5);}
  if(id==='end'){scene.background=skyFun;board.visible=true;place(board,0,-1.5,-8,0,.6);towers.forEach(tw=>{tw.visible=true;tw.scale.setScalar(1);tw.position.set(tw.userData.p[0],0,tw.userData.p[1]);});runMinis(t);place(B,0,0,4,0,.55);idle(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
