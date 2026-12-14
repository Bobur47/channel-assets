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
// ---------- Pac-Man pizza (original scene, no game characters) ----------
const skyDiner=skyG('#ff9a5a','#ffe0b0'),skyStreet=skyG('#0a0a2a','#3a1a5a',true);
const chkT=tex(256,256,(c,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#f4efe6':'#d8432a';c.fillRect(i*32,j*32,32,32);}});chkT.wrapS=chkT.wrapT=THREE.RepeatWrapping;chkT.repeat.set(6,4);
const diner=G();const df=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshStandardMaterial({map:chkT,roughness:.7}));df.rotation.x=-Math.PI/2;df.position.y=-1.5;diner.add(df);
const dw=rbox(90,50,1,0xffe8c8,.02);dw.position.set(0,22,-16);diner.add(dw);
const winT=tex(256,160,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5ac8ff');g.addColorStop(1,'#d8f4ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#8ad46a';c.fillRect(0,h*.7,w,h*.3);c.strokeStyle='#ffffff';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();});
for(const x of[-14,14]){const wi=plane(14,9,winT);wi.position.set(x,14,-15.4);diner.add(wi);}
// table
const table=G();const tt=new THREE.Mesh(new THREE.CylinderGeometry(8,8,.7,40),M(0x8a5a32));tt.position.y=3.2;table.add(tt);const tl=new THREE.Mesh(new THREE.CylinderGeometry(.7,.9,4.6,12),M(0x3a2a1a));tl.position.y=.6;table.add(tl);const tb=new THREE.Mesh(new THREE.CylinderGeometry(3,3,.4,24),M(0x3a2a1a));tb.position.y=-1.4;table.add(tb);
// pizza from 8 wedges
function wedge(r,h,a0,a1,col){return new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,10,1,false,a0,a1-a0),M(col));}
function mkPizza(){const g=new THREE.Group();const sl=[];for(let i=0;i<8;i++){const a0=i/8*Math.PI*2+.01,a1=(i+1)/8*Math.PI*2-.01;const s=new THREE.Group();s.add(wedge(4.2,.5,a0,a1,0xd9953f));const ch=wedge(3.75,.22,a0,a1,0xffc93a);ch.position.y=.3;s.add(ch);
  const mid=(a0+a1)/2;for(const [rr,da] of[[2.4,0],[1.2,.12]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.14,14),M(0xc8302a));p.position.set(Math.sin(mid+da)*rr,.46,Math.cos(mid+da)*rr);s.add(p);}
  const b=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),M(0x2f8a3a));b.position.set(Math.sin(mid-.2)*3,.45,Math.cos(mid-.2)*3);s.add(b);g.add(s);sl.push(s);}
  const plate=new THREE.Mesh(new THREE.CylinderGeometry(4.8,4.5,.25,32),M(0xffffff,{roughness:.3}));plate.position.y=-.35;g.add(plate);g.userData.sl=sl;scene.add(g);return g;}
const pz=mkPizza();
// office 1980
const office=mkRoom(0x5a6a8a,0x4a3a3a);const desk=G();const dtop=rbox(14,.7,7,0x5a3a22,.1);dtop.position.y=2.6;desk.add(dtop);for(const x of[-6.4,6.4]){const l=rbox(.6,4.6,.6,0x3a2a1a,.1);l.position.set(x,.2,0);desk.add(l);}
const padT=tex(200,150,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.strokeStyle='#9ab';c.lineWidth=2;for(let y=20;y<h;y+=18){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}c.strokeStyle='#14235c';c.lineWidth=4;c.beginPath();c.arc(70,75,34,0,Math.PI*2);c.stroke();c.beginPath();c.arc(150,70,16,0,Math.PI*2);c.stroke();ctxText(c,'?',150,72,28,'#ff3d5a',null);});
const pad=plane(6,4.5,padT);pad.rotation.x=-Math.PI/2;pad.position.set(-1,3.0,.6);desk.add(pad);const pen=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.4,8),M(0xff3d5a));pen.rotation.z=1.2;pen.position.set(2.6,3.2,1);desk.add(pen);
const calT=tex(220,260,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,70);ctxText(c,'1980',w/2,36,48,'#fff',null);c.fillStyle='#14235c';for(let i=0;i<5;i++)for(let j=0;j<6;j++)c.fillRect(18+j*32,90+i*32,22,20);});
const cal=plane(7,8.3,calT);cal.position.set(12,16,-15.3);office.add(cal);
// arcade cabinets
function cab2(col,scrT){const g=new THREE.Group();const b=rbox(6.4,13,5,col,.3);b.position.y=4.6;g.add(b);const bz=rbox(5.6,4.6,.4,0x14141a,.2);bz.position.set(0,8,2.4);g.add(bz);const s=plane(5,4,scrT);s.position.set(0,8,2.62);g.add(s);
  const cp=rbox(6.6,.8,3,0x2a2a35,.2);cp.position.set(0,4.4,3.2);g.add(cp);const st=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,1.2,8),M(0x2a2a30));st.position.set(-1.6,5.2,3.4);g.add(st);const ball=new THREE.Mesh(new THREE.SphereGeometry(.45,12,10),M(0xff3d5a));ball.position.set(-1.6,5.8,3.4);g.add(ball);
  for(let i=0;i<3;i++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.3,12),M([0xffd23f,0x3dff8a,0x5ff5ff][i]));bt.position.set(.3+i*1,4.95,3.4);g.add(bt);}const mq=rbox(6.4,1.8,1.2,0xffd23f,.2);mq.position.set(0,12,1.6);g.add(mq);g.userData.mq=mq;scene.add(g);return g;}
const shootT=tex(200,160,(c,w,h)=>{c.fillStyle='#05051a';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<30;i++)c.fillRect(rnd(i)*w,rnd(i+5)*h,2,2);c.fillStyle='#3dff8a';c.beginPath();c.moveTo(100,118);c.lineTo(84,146);c.lineTo(116,146);c.fill();c.fillStyle='#ff3d5a';for(let k=0;k<4;k++)c.fillRect(30+k*40,30,22,14);c.fillStyle='#ffd23f';c.fillRect(98,70,4,30);});
const fruitT=tex(200,160,(c,w,h)=>{c.fillStyle='#14235c';c.fillRect(0,0,w,h);const f=[['#ff3d5a',50,60],['#3dff8a',100,100],['#ff9a3a',150,60],['#ff5fa8',75,125],['#ffd23f',140,125]];f.forEach(([cc,x,y])=>{c.fillStyle=cc;c.beginPath();c.arc(x,y,14,0,7);c.fill();c.strokeStyle='#2f8a3a';c.lineWidth=3;c.beginPath();c.moveTo(x,y-12);c.lineTo(x+5,y-22);c.stroke();});});
const blankT=tex(200,160,(c,w,h)=>{c.fillStyle='#1a2a6a';c.fillRect(0,0,w,h);c.fillStyle='#5ff5ff';for(let i=0;i<6;i++)for(let j=0;j<5;j++)c.fillRect(20+i*32,18+j*30,6,6);});
const cabS=cab2(0x3a4a9a,shootT),cabF=cab2(0xff5fa8,fruitT),cabU=cab2(0xffd23f,blankT),cabU2=cab2(0x3ac8ff,blankT);
const xs=G();{const a=rbox(8,1.1,1,0xff2a3a,.3);a.rotation.z=.785;xs.add(a);const b2=rbox(8,1.1,1,0xff2a3a,.3);b2.rotation.z=-.785;xs.add(b2);}
// fruits
function fruit(col){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M(col,{roughness:.35}));g.add(s);const st=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.9,6),M(0x2f8a3a));st.position.set(.15,1.1,0);st.rotation.z=-.3;g.add(st);const lf=new THREE.Mesh(new THREE.SphereGeometry(.35,8,6),M(0x3dbf4a));lf.scale.set(1.4,.4,.8);lf.position.set(.55,1.3,0);g.add(lf);scene.add(g);return g;}
const fruits=[0xff3d5a,0xff9a3a,0x3dff8a,0xff5fa8,0xffd23f,0xc83a3a].map(fruit);
// street
const street=G();const sg=rbox(90,1,60,0x2a2a3a,.05);sg.position.y=-2;street.add(sg);const bw=rbox(90,40,1,0x4a3a5a,.02);bw.position.set(0,18,-14);street.add(bw);
const spray=new THREE.Group();{const c=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,1.8,12),M(0x3dff8a,{metalness:.5,roughness:.3}));spray.add(c);const n=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.4,8),M(0x222222));n.position.y=1.1;spray.add(n);}scene.add(spray);
const puffs=[...Array(10)].map(()=>{const p=new THREE.Mesh(new THREE.SphereGeometry(.5,8,6),M(0x3dff8a,{transparent:true,opacity:.6}));scene.add(p);return p;});
const lamp=G();{const p=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,18,8),M(0x2a2a30));p.position.y=7.5;lamp.add(p);const h=new THREE.Mesh(new THREE.SphereGeometry(1.2,12,8),new THREE.MeshBasicMaterial({color:0xfff0a0}));h.position.y=17;lamp.add(h);}
// chew marks (paku-paku)
const pakuT=tex(300,120,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.roundRect(6,6,w-12,h-12,50);c.fill();ctxText(c,'ЧАВК!',w/2,h/2+4,56,'#ff3d5a',null);});
const paku=plane(5.5,2.2,pakuT,{side:THREE.DoubleSide});scene.add(paku);
const qs=qbub();
const B=bot();scene.add(B);const TI=human({shirt:0xffffff,pants:0x2a2a3a,hair:0x1a1a1a});scene.add(TI);
const G1=human({shirt:0xff5fa8,pants:0x3a4a8a,hair:0x6a3a1a});scene.add(G1);const G2=human({shirt:0x8a4aff,pants:0x2a2a3a,hair:0x1a1a1a});scene.add(G2);
const HO=human({shirt:0x2a2a30,pants:0x1a1a2a,hair:0x2a1a10});scene.add(HO);
const SC=[[0,'hook'],[4.0,'year'],[6.85,'slice'],[11.6,'food'],[15.9,'name'],[19.8,'usa'],[24.95,'end']];
const PROPS=[diner,table,pz,office,desk,cabS,cabF,cabU,cabU2,xs,...fruits,street,spray,...puffs,lamp,paku,qs];const CAST=[B,TI,G1,G2,HO];
function slices(n){pz.userData.sl.forEach((s,i)=>{s.position.set(0,0,0);s.rotation.set(0,0,0);s.visible=i>=n;});}
function update(t){const {id,lt}=begin(t);scene.background=skyDiner;
  if(id==='hook'){diner.visible=true;place(table,0,0,0,0,1);place(pz,0,4.05,0,lt*.25,1);slices(0);place(B,6.5,0,6,-.5,.45);idle(B,t);if(lt>2.6)cheer(B,t);warm.intensity=2;warm.position.set(0,12,6);orbit(0,4,0,15,-.3+lt*.08,4.2-lt*.3);}
  if(id==='year'){scene.background=skyOff;office.visible=true;place(desk,0,0,0,0,1);place(TI,0,0,-4.4,0,1);idle(TI,t);TI.userData.aR.rotation.set(-1.1+Math.sin(t*9)*.15,0,-.2);TI.userData.aL.rotation.set(-.9,0,.2);TI.userData.head.rotation.x=.3;
    place(B,-10,0,4,.5,.4);idle(B,t);orbit(2,7,-2,18,.25+lt*.05,2.2);}
  if(id==='slice'){diner.visible=true;place(table,0,0,0,0,1);place(pz,0,4.05,0,0,1);slices(0);const s=pz.userData.sl[0];const k=eio(cl((lt-.2)/1.2));s.position.set(k*9,k*3,k*6);s.rotation.set(0,0,-k*.5);
    place(TI,9.5,0,5,-1.0,1);TI.visible=lt<2.6;idle(TI,t);TI.userData.aL.rotation.set(-1.4*k,0,0);if(lt>2.6){const sp=eo(cl((lt-2.6)/1.4));pz.rotation.set(sp*1.3,sp*1.178,0);pz.position.y=4.05+sp*4.5;}orbit(0,4.5,0,16,.15+lt*.05,3.6-cl((lt-2.6)/1.4)*3);}
  if(id==='food'){scene.background=skyFun;place(cabS,-8,0,-3,.25,1);place(cabF,8,0,-3,-.25,1);const xq=back(cl((lt-.3)/.3));if(xq>0){place(xs,-7.3,8,1,.25,xq+.001);}
    fruits.forEach((f,i)=>{const q=back(cl((lt-1+i*-.0-i*.18)/.3));if(q<=0)return;const a=i/6*Math.PI*2+lt*.8;place(f,8+Math.cos(a)*5,13+Math.sin(a)*2,1+Math.sin(a)*2,t+i,q*.9+.001);});
    if(lt>2.0){place(G1,4,0,8,-.3,1);place(G2,11,0,8,-.6,1);walk(G1,t,1,.6);walk(G2,t+.5,1,.6);const w2=eo(cl((lt-2)/1.4));G1.position.z=14-w2*6;G2.position.z=14-w2*6;if(lt>3.4){idle(G1,t);idle(G2,t);cheer(G1,t);}}
    orbit(0,7,0,20,Math.sin(lt*.4)*.12,1.5);}
  if(id==='name'){diner.visible=true;place(table,0,0,0,0,1);place(B,0,0,6,0,.5);idle(B,t);const ch=Math.abs(Math.sin(t*9));B.userData.body.scale.set(1,1-ch*.08,1);
    fruits.forEach((f,i)=>{const gone=.6+i*.5;if(lt>gone)return;place(f,-4+i*1.6,4.6,1.5,t,.8);});
    const pk=Math.floor(lt*2.2)%2;place(paku,pk?-3.5:3.5,11+pk,6,0,back(cl(((lt*2.2)%1)/.3))+.001);paku.lookAt(cam.position);orbit(0,5,3,16,Math.sin(lt*.5)*.15,2);paku.lookAt(cam.position);}
  if(id==='usa'){scene.background=skyStreet;street.visible=true;hemi.intensity=.9;place(lamp,-14,0,-4,0,1);warm.intensity=3;warm.position.set(-14,16,0);
    place(cabU,-5,0,-3,.15,1);place(cabU2,5,0,-3,-.15,1);place(HO,7,0,6,-1.2,1);const wk=lt<1.5;if(wk){walk(HO,t,1.2,.7);HO.position.x=14-lt*4.7;}else{idle(HO,t);HO.position.x=7;HO.userData.aR.rotation.set(-1.6,0,.4);}
    HO.userData.hair.material.color.setHex(0x2a1a10);
    const ar=HO.userData.aR;ar.updateMatrixWorld(true);const hp=new THREE.Vector3(0,-3.4,0);ar.localToWorld(hp);spray.visible=true;spray.position.copy(hp);spray.rotation.set(0,0,lt>1.5?1.3:0);
    if(lt>2.0){puffs.forEach((p,i)=>{const u=((lt-2)*1.6+i/10)%1;p.visible=true;p.position.set(hp.x-1-u*4,hp.y+.5+Math.sin(i)*u,hp.z+Math.cos(i*2)*u);p.scale.setScalar(.4+u*1.2);});}
    if(lt>3.3){place(B,-9,0,7,.5,.42);idle(B,t);hop(B,t,4,.8);}
    orbit(1,7,0,21,-.15+lt*.05,1.6);}
  if(id==='end'){scene.background=skyFun;diner.visible=true;place(table,0,0,0,0,1);place(pz,0,4.05,0,lt*.3,1);slices(1);place(B,6,0,6,-.5,.45);idle(B,t);wave(B,t);orbit(2,6,2,17,Math.sin(lt*.6)*.15+.2,2.6);qs.visible=true;qs.position.set(5,13.5,7);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
