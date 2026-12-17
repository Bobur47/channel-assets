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
// ---------- Angry Birds: 52nd game of a studio on the brink (original scene, no game characters) ----------
const skyStorm=skyG('#2a2a3a','#5a5a6a'),skyPhone=skyG('#1a2a6a','#3a8aff',true);
// hook: studio building + falling chart
const studio=G();{const b=rbox(18,13,12,0xe8e0d0,.3);b.position.y=5;studio.add(b);const rf=rbox(19,1.2,13,0x3a3a4a,.1);rf.position.y=12;studio.add(rf);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){const w=plane(3,2.6,tex(8,8,(c,w,h)=>{c.fillStyle='#9fd4ff';c.fillRect(0,0,w,h)}));w.position.set(-5.5+i*5.5,3.2+j*4.6,6.02);studio.add(w);}
  const sg=plane(9,2.2,tex(400,100,(c,w,h)=>{c.fillStyle='#14235c';c.beginPath();c.roundRect(4,4,w-8,h-8,20);c.fill();ctxText(c,'СТУДИЯ',w/2,h/2+4,52,'#ffd23f',null)}));sg.position.set(0,13.8,6);sg.visible=false;}
const chart=G();const bars=[0,1,2,3,4].map(i=>{const b=rbox(1.6,1,1.6,i<3?0x3dbf4a:0xff3d5a,.1);b.position.set(-4+i*2,0,0);chart.add(b);return b;});
{const bd=rbox(12,9,.4,0xfffaf0,.1);bd.position.set(0,4,-1.2);chart.add(bd);}
const arrowDn=G();{const s=rbox(1,6,1,0xff3d5a,.1);s.position.y=3;arrowDn.add(s);const h=new THREE.Mesh(new THREE.ConeGeometry(1.6,2.4,4),M(0xff3d5a));h.rotation.x=Math.PI;h.position.y=-.6;arrowDn.add(h);}
// fin: 50 workers
const WK=[...Array(50)].map((_,i)=>{const g=G();const b=rbox(1.3,1.8,1,[0x2fc6b5,0x3a6aff,0xff9a3a,0xb04aff,0xffd23f][i%5],.3);b.position.y=.9;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.6,12,10),M(0xf2c29b));h.position.y=2.4;g.add(h);g.userData.keep=[3,8,12,17,21,24,28,31,36,40,44,47].includes(i);return g;});
const office=mkRoom(0x6a7aa0,0x8a7a60);
// fails: 51 game boxes
const boxT=n=>tex(128,160,(c,w,h)=>{c.fillStyle=['#3a6aff','#ff9a3a','#b04aff','#2fc6b5','#ff3d5a'][n%5];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(10,10,w-20,90);ctxText(c,'#'+n,w/2,56,46,'#14235c',null);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(10,112,w-20,10);c.fillRect(10,130,70,10)});
const BOXES=[...Array(51)].map((_,i)=>{const g=G();const b=rbox(2.4,3,.6,0x2a2a35,.08);g.add(b);const f=plane(2.2,2.8,boxT(i+1));f.position.z=.31;g.add(f);
  g.userData.p=[((i%9)-4)*2.7+(rnd(i)-.5)*.6,Math.floor(i/9)*3.2,(rnd(i+5)-.5)*2];return g;});
// sketch: easel + designer + lightbulb
const sketchT=tex(400,300,(c,w,h)=>{c.fillStyle='#fbf8ef';c.fillRect(0,0,w,h);c.strokeStyle='#3a3a4a';c.lineWidth=4;
  [[110,170,62],[250,150,48],[330,200,34]].forEach(([x,y,r],k)=>{for(let j=0;j<2;j++){c.beginPath();c.arc(x+j*3,y+j*2,r-j*2,0,6.2);c.stroke();}c.beginPath();c.moveTo(x-r*.5,y-r*.35);c.lineTo(x-r*.1,y-r*.15);c.moveTo(x+r*.5,y-r*.35);c.lineTo(x+r*.1,y-r*.15);c.stroke();});
  c.strokeStyle='#ff3d5a';c.lineWidth=6;c.beginPath();c.moveTo(30,270);c.quadraticCurveTo(200,200,380,265);c.stroke();ctxText(c,'ИДЕЯ!',w/2,40,40,'#ff3d5a',null)});
const easel=G();{for(const x of[-3,3]){const l=rbox(.4,12,.4,0x7a5a3a,.05);l.position.set(x,5,0);l.rotation.z=x>0?-.12:.12;easel.add(l);}const bd=plane(9.6,7.2,sketchT);bd.position.set(0,7.5,.4);easel.add(bd);const fr=rbox(10.2,7.8,.3,0x5a3a22,.05);fr.position.set(0,7.5,.2);easel.add(fr);}
const bulb=new THREE.Mesh(new THREE.SphereGeometry(1.4,20,16),new THREE.MeshBasicMaterial({color:0xfff08a}));scene.add(bulb);
const DS=human({shirt:0xff3d5a,pants:0x2a2a3a,hair:0x6a4a2a});scene.add(DS);
// enemy: slingshot + block tower
const sling=G();{const st=new THREE.Mesh(new THREE.CylinderGeometry(.5,.6,6,10),M(0x7a4a22));st.position.y=3;sling.add(st);for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(.4,.45,4,10),M(0x7a4a22));a.position.set(s*1.2,7.4,0);a.rotation.z=-s*.45;sling.add(a);}}
const ball=new THREE.Mesh(new THREE.SphereGeometry(1.3,20,16),M(0xff3d5a,{roughness:.5}));scene.add(ball);
const TW=[];{const L=[[-3,0,2,6,.8],[3,0,2,6,.8],[0,6.4,8.4,1,.8],[-2,7,2,4.2,.8],[2,7,2,4.2,.8],[0,11.4,6,1,.8]];L.forEach(([x,y,w,h,d])=>{const b=rbox(w,h,d*2.5,0xc89a5a,.1);b.userData.p=[x,y+h/2];TW.push(b);scene.add(b);});
  [[0,1.4],[0,8.6],[0,13.3]].forEach(([x,y],i)=>{const b=rbox(2.6,2.6,2.6,0x5ad84a,.35);b.userData.p=[x,y];b.userData.g=1;TW.push(b);scene.add(b);});}
// phone with rank
const cv=document.createElement('canvas');cv.width=300;cv.height=600;const cvx=cv.getContext('2d');const phT=new THREE.CanvasTexture(cv);phT.colorSpace=THREE.SRGBColorSpace;
function drawPhone(rank){const c=cvx,w=300,h=600;c.fillStyle='#f4f6fa';c.fillRect(0,0,w,h);c.fillStyle='#14235c';c.fillRect(0,0,w,70);ctxText(c,'ТОП ИГР',w/2,38,32,'#fff',null);
  for(let i=0;i<6;i++){const y=90+i*84;const num=rank<=6?i+1:rank-5+i;const me=num===rank;c.fillStyle=me?'#ffd23f':'#ffffff';c.beginPath();c.roundRect(14,y,w-28,72,14);c.fill();
    c.fillStyle=me?'#ff3d5a':'#c8ccd8';c.beginPath();c.roundRect(28,y+10,52,52,12);c.fill();ctxText(c,String(num),165,y+38,me?40:30,'#14235c',null);}phT.needsUpdate=true;}
const phone=G();{const b=rbox(9,17,1,0x1a1a22,.6);b.position.y=8.5;phone.add(b);const s=plane(8,15.4,phT);s.position.set(0,8.5,.52);phone.add(s);}
const trophy=G();{const cup=new THREE.Mesh(new THREE.CylinderGeometry(2,1.1,3,20),M(0xffc83a,{metalness:.6,roughness:.3}));cup.position.y=4.5;trophy.add(cup);const st=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,1.6,10),M(0xffc83a,{metalness:.6}));st.position.y=2.4;trophy.add(st);const bs=rbox(3,1,3,0x5a3a22,.1);bs.position.y=1.2;trophy.add(bs);}
// world: globe + phones
const globe=G();{const s=new THREE.Mesh(new THREE.SphereGeometry(6,36,24),M(0x3a8aff));globe.add(s);for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(1.6+rnd(i)*1.2,14,10),M(0x3dbf4a));const a=rnd(i+3)*6.28,b=(rnd(i+7)-.5)*2.2;l.position.set(Math.cos(a)*Math.cos(b)*5.4,Math.sin(b)*5.4,Math.sin(a)*Math.cos(b)*5.4);l.scale.set(1,1,.5);l.lookAt(0,0,0);globe.add(l);}}
const miniScr=tex(32,64,(c,w,h)=>{c.fillStyle='#5ac8ff';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.fillRect(4,40,24,6);c.fillStyle='#3dbf4a';c.fillRect(0,50,w,14)});
const PH=[...Array(16)].map((_,i)=>{const g=G();const b=rbox(1.4,2.6,.25,0x1a1a22,.2);g.add(b);const s=plane(1.2,2.3,miniScr);s.position.z=.14;g.add(s);return g;});
const qs=qbub();
const B=bot();scene.add(B);
const SC=[[0,'hook'],[4.1,'fin'],[9.7,'fails'],[13.75,'sketch'],[17.35,'enemy'],[20.0,'phone'],[23.5,'world'],[25.95,'end']];
const PROPS=[studio,chart,arrowDn,...WK,office,...BOXES,easel,bulb,sling,ball,...TW,phone,trophy,globe,...PH,qs];const CAST=[B,DS];
function boxes(lt,dly,ox,oz,s=1){BOXES.forEach((g,i)=>{const [x,y,z]=g.userData.p;const k=eo(cl((lt-dly-i*.05)/.35));if(k<=0)return;place(g,ox+x*s,-1.5+(y+1.5)*s+(1-k)*30,oz+z,(rnd(i+2)-.5)*.4,s);});}
function update(t){const {id,lt}=begin(t);scene.background=skyDay;
  if(id==='hook'){scene.background=lt>1.5?skyStorm:skyDay;place(studio,-6,-1.5,-6,.25,1);place(chart,9,-1.5,-2,-.35,1);
    bars.forEach((b,i)=>{const hgt=i<3?2+i*1.6:Math.max(.4,(5.2-(i-3)*2.6)*(1-cl((lt-1)/1.2)))+.4;b.scale.y=hgt;b.position.y=hgt/2;});
    const ak=eo(cl((lt-1.8)/.5));place(arrowDn,13,6+(1-ak)*10,1,0,1);arrowDn.rotation.z=.5;
    place(B,2,0,8,-.2,.45);idle(B,t);if(lt>2)sad(B);orbit(2,7,-1,27,Math.sin(lt*.3)*.2,.9-lt*.08);}
  if(id==='fin'){office.visible=true;hemi.intensity=1.3;const gone=Math.min(38,Math.floor(cl((lt-1.4)/3)*38));let n=0;
    WK.forEach((g,i)=>{const col=i%10,row=Math.floor(i/10);let s=1;if(!g.userData.keep){n++;if(n<=gone)return;}place(g,-13.5+col*3,-1.5,-8+row*3.4,0,s);g.position.y=-1.5+Math.abs(Math.sin(t*4+i))*.25;});
    OV.left=50-gone;place(B,4,0,1,-.4,.38);idle(B,t);if(lt>2.5)sad(B);orbit(0,6,-3,17,-.1+lt*.03,1.6);}
  if(id==='fails'){scene.background=skyStorm;boxes(lt,0,0,-4,1);place(B,0,0,8,0,.45);idle(B,t);if(lt>2.4)sad(B);
    orbit(0,8,-2,30,Math.sin(lt*.25)*.2,.6);}
  if(id==='sketch'){office.visible=true;hemi.intensity=1.2;warm.intensity=1.2;place(easel,-1,-1.5,-2,.25,1);place(DS,6,0,2,-1.3,1);idle(DS,t);
    if(lt<2.2){DS.userData.aR.rotation.set(-1.3+Math.sin(t*10)*.2,0,.2);}else cheer(DS,t);
    const bk=back(cl((lt-2.2)/.4));bulb.visible=bk>0;bulb.position.set(6,12.5,2);bulb.scale.setScalar(bk+.001);
    place(B,-10,0,7,.6,.42);idle(B,t);if(lt>2.4)hop(B,t,3,1);orbit(1,7,0,23,.35+lt*.03,.5);}
  if(id==='enemy'){scene.background=skyDay;place(sling,-14,-1.5,0,0,1);const fly=cl((lt-.9)/.9);const hit=fly>=1;
    ball.visible=true;if(fly<=0)ball.position.set(-14,7.4,0);else{ball.position.set(-14+fly*15,7.4+Math.sin(fly*Math.PI)*7-fly*1,0);}
    TW.forEach((b,i)=>{const [x,y]=b.userData.p;b.visible=true;b.rotation.set(0,0,0);let px=6+x,py=-1.5+y;if(hit){const u=lt-1.8;const dir=(i%3)-1;px+=u*(3+i%4)*(dir||1);py+=u*(5+i%3)-u*u*6;if(py<-1.5+.8)py=-1.5+.8;b.rotation.set(u*(1+i%3),0,u*2*(dir||1));}b.position.set(px,py,0);});
    if(hit)ball.visible=false;
    place(B,-8,0,8,.3,.42);idle(B,t);if(hit)cheer(B,t);orbit(-4,6,0,27,Math.sin(lt*.3)*.15,.6);}
  if(id==='phone'){scene.background=skyPhone;const rank=Math.max(1,Math.round(500*Math.pow(1-cl((lt-.3)/2.2),3)));drawPhone(rank);OV.rank=rank;
    place(phone,0,-1.5,0,Math.sin(lt*.8)*.15,1);if(rank===1){trophy.visible=true;place(trophy,6.5,-1.5,3,0,back(cl((lt-2.6)/.4))+.001);}
    place(B,-6.5,0,6,.5,.45);idle(B,t);if(rank===1)hop(B,t,4,1.2);orbit(0,8,0,20,Math.sin(lt*.4)*.15,.6);}
  if(id==='world'){scene.background=skyNightS;place(globe,0,6,0,lt*.6,1);PH.forEach((f,i)=>{const q=back(cl((lt-i*.08)/.3));if(q<=0)return;const a=i/16*6.28+lt*1.2,r=8.5+(i%3)*1.6,yy=6+Math.sin(i*1.7+lt*2)*4.5;place(f,Math.sin(a)*r,yy,Math.cos(a)*r,a,q*1.3+.001);});
    place(B,9,0,10,-.5,.4);idle(B,t);cheer(B,t);orbit(0,6,0,20,lt*.08,1.2);}
  if(id==='end'){scene.background=skyFun;boxes(9,0,0,-8,.8);place(B,0,0,8,0,.5);idle(B,t);wave(B,t);
    orbit(0,5,2,19,Math.sin(lt*.5)*.2,2.2);qs.visible=true;qs.position.set(5,11,8);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
