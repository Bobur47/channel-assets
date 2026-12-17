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
const skA=skyG('#2a2f5a','#4a4a7a'),skFire=skyG('#2a0a05','#c8501a'),skDay2=skyG('#5ac8ff','#e8f8ff'),skFun2=skyG('#3a1a6a','#ff5fa8',true),skGold2=skyG('#ff9a3a','#ffe8a0');
function house(col,s){const g=new THREE.Group();const b=rbox(6,5,6,col,.1);b.position.y=1;g.add(b);const r=new THREE.Mesh(new THREE.ConeGeometry(5,3,4),M(0x6a3a2a));r.position.y=5;r.rotation.y=Math.PI/4;g.add(r);const d=rbox(1.6,2.6,.3,0x3a2a1a,.1);d.position.set(0,-.2,3.05);g.add(d);g.scale.setScalar(s||1);scene.add(g);return g;}
const homes=[...Array(9)].map((_,i)=>house([0xffe0b0,0xcfd8ff,0xe8c8a8][i%3],.8));const H0=house(0xffe0b0,1.6);
const flames=[...Array(14)].map((_,i)=>{const f=new THREE.Mesh(new THREE.ConeGeometry(1,3,8),new THREE.MeshBasicMaterial({color:i%2?0xff6a1a:0xffc23a,transparent:true,opacity:.9}));scene.add(f);return f;});
const smoke=[...Array(8)].map(()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(2,12,8),new THREE.MeshBasicMaterial({color:0x3a3a3a,transparent:true,opacity:.45,depthWrite:false}));scene.add(s);return s;});
const hill=rbox(90,1,60,0x4a6a3a,.02);hill.position.y=-2;scene.add(hill);
const room=mkRoom(0xe8d8c0,0x8a6a4a);
// furniture
const sofa=G();const sb=rbox(8,2,3.4,0x3a7aff,.4);sofa.add(sb);const sk=rbox(8,3,1,0x3a7aff,.4);sk.position.set(0,1.4,-1.3);sofa.add(sk);
const tbl=G();tbl.add(rbox(5,.5,3,0xc8a06a,.1));for(const x of[-2,2])for(const z of[-1.1,1.1]){const l=rbox(.4,2.4,.4,0x8a6a3a,.1);l.position.set(x,-1.3,z);tbl.add(l);}
const lamp=G();const lp=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,6,8),M(0x2a2a30));lp.position.y=3;lamp.add(lp);const lsh=new THREE.Mesh(new THREE.ConeGeometry(1.6,1.8,16,1,true),M(0xffe066,{emissive:0x6a5a10,side:THREE.DoubleSide}));lsh.position.y=6.2;lamp.add(lsh);
const fridge=rbox(3.4,8,3,0xf0f0f4,.4);scene.add(fridge);const tvb=G();tvb.add(rbox(6,3.6,.6,0x14141a,.2));
const furn=[sofa,tbl,lamp,fridge,tvb];
// dollhouse cutaway
const dh=G();const dF=rbox(20,.6,12,0xc8a06a,.05);dh.add(dF);const dF2=rbox(20,.6,12,0xc8a06a,.05);dF2.position.y=8;dh.add(dF2);const dB=rbox(20,16,.6,0xffe0b0,.05);dB.position.set(0,8,-6);dh.add(dB);const dW=rbox(.6,16,12,0xffd0a0,.05);dW.position.set(0,8,0);dh.add(dW);const dR=new THREE.Mesh(new THREE.ConeGeometry(15,6,4,1),M(0xd8432a));dR.position.y=19;dR.rotation.y=Math.PI/4;dR.scale.z=.6;dh.add(dR);
const minis=[...Array(4)].map((_,i)=>{const p=human({shirt:[0xff5a3a,0x2fbf5a,0x3a7aff,0xffd23f][i],pants:0x2a2a4a,hair:[0x1a1a1a,0x8a5a2a,0xd8a050,0x1a1a1a][i]});p.scale.setScalar(.38);dh.add(p);return p;});
const bulb=new THREE.Mesh(new THREE.SphereGeometry(1.1,16,12),new THREE.MeshBasicMaterial({color:0xffe066}));scene.add(bulb);
const xs=[...Array(3)].map(()=>{const g=G();const a=rbox(5,1,1,0xff2a3a,.3);a.rotation.z=.785;g.add(a);const b2=rbox(5,1,1,0xff2a3a,.3);b2.rotation.z=-.785;g.add(b2);return g;});
const bars=[...Array(5)].map((_,i)=>{const b=rbox(3,1,3,[0x3dff8a,0x5ff5ff,0xffd23f,0xff5fa8,0x8a4aff][i],.2);scene.add(b);return b;});
const qs=qbub();
const B=bot();scene.add(B);const WR=human({shirt:0x5a7a9a,pants:0x2a2a3a,hair:0x6a4a2a});scene.add(WR);const S1=suit();S1.userData.case.visible=false;scene.add(S1);const S2=suit();S2.userData.case.visible=false;scene.add(S2);
const SC=[[0,'hook'],[3.53,'fire'],[10.14,'rebuild'],[14.32,'idea'],[18.5,'maxis'],[22.5,'hit'],[28.03,'end']];
const PROPS=[...homes,H0,...flames,...smoke,hill,room,...furn,dh,bulb,...xs,...bars,qs];const CAST=[B,WR,S1,S2];
function burn(t,pts,sc){flames.forEach((f,i)=>{if(i>=pts.length*2)return;const p=pts[i%pts.length];f.visible=true;f.position.set(p[0]+(i>=pts.length?1.6:-1.2),p[1]+Math.abs(Math.sin(t*9+i))*.8,p[2]);f.scale.set(sc,sc*(1+Math.sin(t*12+i)*.25),sc);});
  smoke.forEach((s,i)=>{const p=pts[i%pts.length];const u=(t*.35+i/8)%1;s.visible=true;s.position.set(p[0]+u*3,p[1]+3+u*12,p[2]);s.scale.setScalar(.6+u*1.6);s.material.opacity=.45*(1-u);});}
function update(t){const {id,lt}=begin(t);scene.background=skA;
  if(id==='hook'){scene.background=skFire;hill.visible=true;place(H0,0,0,-2,0,1.6);burn(t,[[0,6,1],[-3,4,2],[3,4,2]],1.8+lt*.3);place(B,9,0,6,-.5,.45);idle(B,t);sad(B);orbit(0,6,0,22,Math.sin(lt*.5)*.15,1);}
  if(id==='fire'){scene.background=skFire;hill.visible=true;const pts=[];homes.forEach((h,i)=>{h.visible=true;const x=-24+(i%3)*24+(Math.floor(i/3)%2)*8,z=-18+Math.floor(i/3)*12;h.position.set(x,-.5,z);if(i<7)pts.push([x,3,z+1]);});burn(t,pts,1.4);
    place(WR,9,0,10,Math.PI*1.2,1);idle(WR,t);if(lt>3.4)sad(WR);orbit(0,5,0,30,.25+lt*.03,5);}
  if(id==='rebuild'){scene.background=skDay2;room.visible=true;const at=[.3,1.0,1.8,2.6,3.3];const pos=[[-9,-1,-4],[6,0,2],[12,-2,-6],[-14,2,-8],[4,6,-12]];furn.forEach((f,i)=>{const q=back(cl((lt-at[i])/.35));if(q<=0)return;f.visible=true;f.position.set(pos[i][0],pos[i][1]+(1-q)*6,pos[i][2]);f.scale.setScalar(q+.001);});
    const k=eio(cl(lt/3));place(WR,-4+k*6,0,0,Math.PI*.15,1);if(lt<3)walk(WR,t);else{idle(WR,t);WR.userData.aR.rotation.set(-1.3,0,0);}orbit(0,5,-2,28,.2,2.5);}
  if(id==='idea'){scene.background=skDay2;place(dh,0,-1.5,-4,0,1);minis.forEach((p,i)=>{p.position.set([-6,5,-5,6][i],(i<2?1.8:9.8)-.0,-1+(i%2)*2);p.rotation.y=Math.sin(t+i)*.8;idle(p,t+i);});
    place(WR,10,0,6,-.5,1);idle(WR,t);if(lt>.8){const q=back(cl((lt-.8)/.35));bulb.visible=true;bulb.position.set(10,11.3,6);bulb.scale.setScalar(q+.001);}orbit(2,6,0,26,.15+Math.sin(lt*.3)*.08,2);}
  if(id==='maxis'){scene.background=skA;room.visible=true;place(dh,0,0,-6,0,.55);place(S1,-10,0,3,.4,1);idle(S1,t);S1.userData.head.rotation.y=Math.sin(t*7)*.4;place(S2,10,0,3,-.4,1);idle(S2,t);S2.userData.head.rotation.y=Math.sin(t*7+1)*.4;
    xs.forEach((x,i)=>{const q=back(cl((lt-1.5-i*.25)/.25));if(q<=0)return;place(x,-8+i*8,12+(i%2)*1.5,-4,0,q*.8+.001);});place(WR,0,0,5,0,1);idle(WR,t);if(lt>1.6)sad(WR);orbit(0,6,0,23,0,1.2);}
  if(id==='hit'){scene.background=skGold2;bars.forEach((b,i)=>{const h=1+eo(cl((lt-1.4-i*.2)/1.2))*(4+i*3.2);b.visible=true;b.scale.y=h;b.position.set(-10+i*5,-2+h/2,-6);});
    place(WR,-3,0,6,.2,1);idle(WR,t);cheer(WR,t);if(lt>2)hop(WR,t,3,.5);place(B,5,0,7,-.3,.45);idle(B,t);cheer(B,t);hop(B,t,3,.6);orbit(0,6,0,25,Math.sin(lt*.4)*.15,1.5);}
  if(id==='end'){scene.background=skFun2;place(dh,0,-1.5,-8,0,.6);minis.forEach((p,i)=>{p.position.set([-6,5,-5,6][i],(i<2?1.8:9.8),-1+(i%2)*2);idle(p,t+i);});place(B,0,0,6,0,.55);idle(B,t);orbit(0,6,2,22,Math.sin(lt*.6)*.12,2);qs.visible=true;qs.position.set(6,12,7);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
