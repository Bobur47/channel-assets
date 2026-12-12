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
const skyKyoto=skyG('#ffb070','#ffe8c0'),skyRoom=skyG('#2a2f5a','#4a4a7a'),skyGrey=skyG('#4a4a58','#8a8a98'),skyFun=skyG('#3a1a6a','#ff5fa8',true);
scene.background=skyKyoto;
// hanafuda-like cards (original flower designs)
const CF=[['#ff3d5a','#ffd23f'],['#3a7aff','#ff7a2f'],['#2f8a3a','#ff5fa8'],['#8a4aff','#ffffff']];
const cardT=CF.map(([a,b])=>tex(100,160,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#fff4e0';c.fillRect(6,6,w-12,h-12);c.fillStyle=a;c.beginPath();c.arc(50,62,30,0,7);c.fill();c.fillStyle=b;for(let i=0;i<5;i++){const an=i/5*Math.PI*2;c.beginPath();c.arc(50+Math.cos(an)*14,62+Math.sin(an)*14,9,0,7);c.fill();}c.fillStyle='#2f6a3a';c.fillRect(20,110,60,10);c.fillRect(46,92,8,30);}));
const cards=[...Array(16)].map((_,i)=>{const p=plane(2.5,4,cardT[i%4],{side:THREE.DoubleSide});scene.add(p);return p;});
// old shop
const shop=G();const sfl=rbox(60,1,44,0x8a6a4a,.05);sfl.position.y=-2;shop.add(sfl);const sw=rbox(60,34,1,0xd8c4a0,.02);sw.position.set(0,15,-14);shop.add(sw);
for(let i=0;i<7;i++){const b=rbox(1,34,1.4,0x5a3a22,.05);b.position.set(-27+i*9,15,-13.2);shop.add(b);}
const lowT=rbox(10,1.2,6,0x7a4a2a,.1);lowT.position.set(0,0,0);shop.add(lowT);
const brush=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.6,8),M(0x3a2a1a));scene.add(brush);
const lant=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,3,16),new THREE.MeshBasicMaterial({color:0xff5a3a}));scene.add(lant);
// boxes tower
const boxes=[...Array(12)].map((_,i)=>{const b=rbox(5,2.2,3.4,[0xff3d5a,0x3a7aff,0xffd23f][i%3],.2);scene.add(b);return b;});
// ventures
const taxi=car(0xffd23f,false);const sign=rbox(1.8,.8,.9,0x14141a,.1);sign.position.set(0,3.8,-.4);taxi.add(sign);scene.add(taxi);
const rice=new THREE.Group();const bowl=new THREE.Mesh(new THREE.SphereGeometry(2.4,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),M(0xff3d5a,{side:THREE.DoubleSide}));rice.add(bowl);const rc=new THREE.Mesh(new THREE.SphereGeometry(2.2,20,10,0,Math.PI*2,0,Math.PI/2),M(0xffffff));rc.scale.y=.6;rc.position.y=-.2;rice.add(rc);scene.add(rice);
const vac=new THREE.Group();const vb=rbox(3,2.6,4,0x5ff5ff,.6);vb.position.y=1.3;vac.add(vb);const hose=new THREE.Mesh(new THREE.TorusGeometry(2,.25,8,20,Math.PI),M(0x2a2a30));hose.position.set(0,3.4,-1);hose.rotation.y=Math.PI/2;vac.add(hose);scene.add(vac);
// ultra-hand like extending arm (lazy tongs, generic)
const arm=new THREE.Group();const segs=[];for(let i=0;i<8;i++){const a=rbox(3,.35,.3,0xffd23f,.05);const b=rbox(3,.35,.3,0xffd23f,.05);arm.add(a);arm.add(b);segs.push([a,b]);}
const grip=rbox(1.2,1.6,.6,0xff3d5a,.2);arm.add(grip);const handle=rbox(.8,2.6,.6,0xff3d5a,.2);arm.add(handle);scene.add(arm);
const tball=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M(0x3dff8a));scene.add(tball);
function tongs(ext){const L=3,ang=Math.acos(Math.min(.99,Math.max(.15,ext)));const step=L*Math.cos(ang);segs.forEach(([a,b],i)=>{a.position.set(step*(i+.5),0,0);b.position.set(step*(i+.5),0,0);a.rotation.z=ang;b.rotation.z=-ang;});handle.position.set(-1,-1,0);grip.position.set(step*8+.4,0,0);return step*8+.4;}
// controller + tv (generic)
const pad=new THREE.Group();const pb=rbox(9,3.6,1.6,0xe8e8f0,.9);pad.add(pb);const dp1=rbox(2,.6,.3,0x2a2a30,.05);dp1.position.set(-2.6,0,.85);pad.add(dp1);const dp2=rbox(.6,2,.3,0x2a2a30,.05);dp2.position.set(-2.6,0,.85);pad.add(dp2);
for(const [x,y,c] of[[2.2,.6,0xff3d5a],[3.2,-.3,0x3a7aff]]){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.3,14),M(c));bt.rotation.x=Math.PI/2;bt.position.set(x,y,.85);pad.add(bt);}scene.add(pad);
const tv=new THREE.Group();const tb=rbox(16,10,1,0x14141a,.3);tv.add(tb);const ts=plane(15,9,tex(240,150,(c,w,h)=>{c.fillStyle='#5ac8ff';c.fillRect(0,0,w,h);c.fillStyle='#3aa05a';c.fillRect(0,110,w,40);c.fillStyle='#ff7a2f';c.fillRect(60,80,20,30);c.fillStyle='#ffd23f';c.beginPath();c.arc(150,60,10,0,7);c.fill();c.fillStyle='#b05a2a';c.fillRect(110,95,40,15);}));ts.position.z=.52;tv.add(ts);scene.add(tv);
const room=mkRoom(0x3a2f5a,0x3a2f4a);const qs=qbub();
const B=bot();scene.add(B);const F=human({shirt:0x2a3a5a,pants:0x2a2a3a,hair:0x1a1a1a});scene.add(F);const Y=human({shirt:0xf4f6fa,pants:0x2a2a4a,hair:0x1a1a1a});scene.add(Y);
const SC=[[0,'hook'],[2.63,'shop'],[9.03,'biggest'],[12.33,'tries'],[17.89,'fail'],[19.77,'toy'],[25.92,'games'],[29.76,'end']];
const PROPS=[...cards,shop,brush,lant,...boxes,taxi,rice,vac,arm,tball,pad,tv,room,qs];const CAST=[B,F,Y];
function swirl(t,n,cy,r){cards.forEach((p,i)=>{if(i>=n)return;p.visible=true;const a=t*.8+i/n*Math.PI*2;p.position.set(Math.cos(a)*r,cy+Math.sin(t*1.3+i)*2,Math.sin(a)*r*.5);p.rotation.set(Math.sin(t+i)*.4,t*1.5+i,Math.sin(t*1.2+i)*.3);});}
function update(t){const {id,lt}=begin(t);scene.background=skyKyoto;
  if(id==='hook'){swirl(t,16,7,9);place(B,0,0,4,0,.5);idle(B,t);cheer(B,t);orbit(0,6,0,22,Math.sin(lt*.5)*.15,1);}
  if(id==='shop'){shop.visible=true;hemi.intensity=1.3;place(F,0,0,-4.5,0,1);idle(F,t,.3);F.userData.aR.rotation.set(-1.2+Math.sin(t*5)*.15,0,0);F.userData.aL.rotation.set(-1,0,0);
    brush.visible=true;brush.position.set(1.2,2.2+Math.sin(t*5)*.2,-1.2);brush.rotation.set(.6,0,.4);cards.forEach((p,i)=>{if(i>5)return;p.visible=true;p.position.set(-3.5+i*1.4,.65,1);p.rotation.set(-Math.PI/2,0,0);});lant.visible=true;lant.position.set(-12,14,-10);
    place(B,8,0,5,-.6,.42);idle(B,t);orbit(0,4,0,19,.15+lt*.03,3);}
  if(id==='biggest'){scene.background=skyKyoto;shop.visible=true;boxes.forEach((b,i)=>{const at=i*.22;b.visible=lt>at;const q=back(cl((lt-at)/.3));b.position.set((i%2)*.4-.2,-.4+i*2.25+(1-q)*6,0);b.rotation.y=(i%3-1)*.15;b.scale.setScalar(q+.001);});place(B,8,0,5,-.6,.42);idle(B,t);cheer(B,t);orbit(0,11,0,26,.15,1);}
  if(id==='tries'){scene.background=skyRoom;room.visible=true;const it=[[taxi,-8,2.45,0],[rice,0,3.06,1.5],[vac,8,4.46,0]];
    it.forEach(([o,x,at,y])=>{if(lt>at-.15){o.visible=true;const q=back(cl((lt-at+.15)/.4));o.position.set(x,-1.5+y,0);o.scale.setScalar(q*(o===taxi?1:1.3)+.001);o.rotation.set(0,Math.sin(t+x)*.3+(o===taxi?.8:0),0);}});
    place(Y,-3,0,-10,.2,1);idle(Y,t);Y.userData.aR.rotation.set(-1.4,0,-.4);place(B,9,0,7,-.6,.4);idle(B,t);orbit(0,5,0,23,0,2);}
  if(id==='fail'){scene.background=skyGrey;room.visible=true;hemi.intensity=.9;const f=eio(cl(lt/.8));[[taxi,-8,0],[rice,0,1.5],[vac,8,0]].forEach(([o,x,y],i)=>{o.visible=true;o.scale.setScalar(o===taxi?1:1.3);o.position.set(x,-1.5+y*(1-f),0);o.rotation.set(0,(o===taxi?.8:0),f*(i%2?1.2:-1.2));});
    place(Y,-3,0,-10,.2,1);idle(Y,t,.2);sad(Y);place(B,9,0,7,-.6,.4);idle(B,t);sad(B);orbit(0,5,0,23,0,2);}
  if(id==='toy'){scene.background=skyRoom;room.visible=true;place(Y,-7,0,0,Math.PI/2,1);idle(Y,t);const ext=.2+.75*(.5+.5*Math.sin(lt*1.6-1.5));arm.visible=true;arm.position.set(-4.6,4.5,0);const reach=tongs(1-ext);
    tball.visible=true;const gx=-4.6+reach;tball.position.set(Math.min(gx+.8,9),lt>2.2?4.5:1,0);if(lt>2.2){tball.position.x=gx+.8;}if(lt>2.2)cheer(Y,t);place(B,9,0,5,-.6,.42);idle(B,t);if(lt>2.4)hop(B,t,3,.6);orbit(0,5,0,21,.1,2);}
  if(id==='games'){scene.background=skyFun;place(tv,0,10,-6,0,1);place(pad,0,3.5,3,0,1);pad.rotation.set(-.6+Math.sin(t*2)*.05,Math.sin(t*1.3)*.2,0);place(B,8,0,6,-.5,.42);idle(B,t);cheer(B,t);hop(B,t,3,.6);orbit(0,7,0,23,Math.sin(lt*.4)*.1,1);}
  if(id==='end'){scene.background=skyFun;swirl(t,8,8,10);place(B,0,0,4,0,.55);idle(B,t);orbit(0,6,0,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,5);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
