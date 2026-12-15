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
// ---------- Clash of Clans: 5 people, 6 months (original scene, no game characters) ----------
const skyGrass=skyG('#5ac8ff','#d8f8ff'),skyFlop=skyG('#1a1f3a','#3a3a5a');
function house(col,roofCol){const g=new THREE.Group();const b=rbox(3,2.6,3,col,.15);b.position.y=1.3;g.add(b);const r=new THREE.Mesh(new THREE.ConeGeometry(2.6,2.2,4),M(roofCol));r.position.y=3.7;r.rotation.y=Math.PI/4;g.add(r);const d=rbox(.9,1.4,.2,0x5a3a22,.05);d.position.set(0,.7,1.52);g.add(d);return g;}
function tower(col){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.5,5,12),M(col));c.position.y=2.5;g.add(c);for(let i=0;i<6;i++){const m=rbox(.6,.7,.6,col,.05);const a=i/6*Math.PI*2;m.position.set(Math.cos(a)*1.1,5.3,Math.sin(a)*1.1);g.add(m);}
  const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,2.4,6),M(0x3a2a1a));p.position.y=6.6;g.add(p);const f=rbox(1.4,.8,.1,0xff3d5a,.02);f.position.set(.7,7.3,0);g.add(f);return g;}
function tree(){const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,1.4,8),M(0x6a4a2a));tr.position.y=.7;g.add(tr);const l=new THREE.Mesh(new THREE.SphereGeometry(1.1,12,10),M(0x3dbf4a));l.position.y=2;g.add(l);return g;}
function mkVillage(){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(12,12.5,.8,40),M(0x6ad44a));base.position.y=-.4;g.add(base);const it=[];
  const add=(o,x,z,ry=0)=>{o.position.set(x,0,z);o.rotation.y=ry;g.add(o);it.push(o);};
  add(house(0xfff0d0,0xd8432a),-4,-3,.3);add(house(0xffe0a0,0x3a6aff),3.5,-4,-.2);add(house(0xf0e8ff,0x8a4aff),-1,3,.1);add(house(0xffd8c8,0xd8432a),5,2.5,-.5);
  add(tower(0xc8c0b0),-8,-6);add(tower(0xc8c0b0),8,-7);add(tower(0xc8c0b0),-8,6);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const w=rbox(3,1.4,.8,0xa8a090,.1);w.position.set(Math.cos(a)*10.3,.7,Math.sin(a)*10.3);w.rotation.y=-a+Math.PI/2;g.add(w);it.push(w);}
  add(tree(),0,-8);add(tree(),-5,8);add(tree(),7,7);add(tree(),9,-1);
  it.forEach(o=>o.userData.s0=o.scale.x);g.userData.it=it;scene.add(g);return g;}
function grow(v,k){const it=v.userData.it;it.forEach((o,i)=>{const q=back(cl(k*it.length-i));o.scale.setScalar(q*o.userData.s0+.001);});}
const vil=mkVillage();
const office=mkRoom(0x5a7aaa,0x6a5040);const desk=mkDesk();scene.add(desk);
// big monitor with falling chart
const chartT=tex(400,260,(c,w,h)=>{c.fillStyle='#0a1430';c.fillRect(0,0,w,h);c.strokeStyle='#2a3a6a';c.lineWidth=2;for(let y=40;y<h;y+=40){c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke();}
  c.strokeStyle='#ff3d5a';c.lineWidth=10;c.beginPath();const P=[[30,60],[90,50],[150,90],[210,80],[270,150],[330,200],[370,230]];P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.fillStyle='#ff3d5a';c.beginPath();c.moveTo(380,245);c.lineTo(350,205);c.lineTo(390,210);c.fill();});
const mon=G();{const fr=rbox(16,10.5,.8,0x22262e,.2);fr.position.y=9;mon.add(fr);const s=plane(15,9.5,chartT);s.position.set(0,9,.45);mon.add(s);const st=rbox(1,5,1,0x22262e,.1);st.position.y=2;mon.add(st);const ft=rbox(5,.5,3,0x22262e,.1);ft.position.y=-1.2;mon.add(ft);}
// tiny crowd (players)
const crowd=[...Array(36)].map((_,i)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.45,.55,1.4,10),M([0xff5fa8,0x3ac8ff,0xffd23f,0x3dff8a,0x8a4aff][i%5]));b.position.y=.7;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8),M(0xf2c29b));h.position.y=1.8;g.add(h);scene.add(g);return g;});
// rival giant (generic purple block)
const giant=G();{const b=rbox(14,20,10,0x6a3aaa,.4);b.position.y=10;giant.add(b);const eM=new THREE.MeshBasicMaterial({color:0xff2a3a});for(const x of[-3,3]){const e=rbox(2.6,1.2,.4,0xff2a3a,.1);e.material=eM;e.position.set(x,15,5.1);e.rotation.z=x>0?.3:-.3;giant.add(e);}const m=rbox(7,1,.4,0x1a1a2a,.1);m.position.set(0,10,5.1);giant.add(m);}
const grass=G();{const f=rbox(120,1,90,0x6ad44a,.05);f.position.y=-2;grass.add(f);}
// tablet
const scrT=tex(300,400,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ad8ff');g.addColorStop(1,'#c8f0ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#6ad44a';c.beginPath();c.ellipse(w/2,h*.68,w*.45,h*.22,0,0,7);c.fill();
  const hs=[[90,250,'#d8432a'],[170,230,'#3a6aff'],[210,300,'#8a4aff'],[120,320,'#d8432a']];hs.forEach(([x,y,r])=>{c.fillStyle='#fff0d0';c.fillRect(x-18,y-14,36,28);c.fillStyle=r;c.beginPath();c.moveTo(x-24,y-14);c.lineTo(x,y-38);c.lineTo(x+24,y-14);c.fill();});});
function mkTablet(){const g=new THREE.Group();const b=rbox(7,9.6,.5,0x1a1a20,.4);g.add(b);const s=plane(6.2,8.6,scrT);s.position.z=.27;g.add(s);scene.add(g);return g;}
const tab=mkTablet(),tabBig=mkTablet();
const minis=[...Array(8)].map(()=>{const t=mkTablet();t.scale.setScalar(.32);return t;});
const calT=tex(300,200,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#ff3d5a';c.fillRect(0,0,w,60);ctxText(c,'ВЫХОДНЫЕ',w/2,32,34,'#fff',null);ctxText(c,'СБ',w*.3,130,64,'#14235c',null);ctxText(c,'ВС',w*.7,130,64,'#14235c',null);});
const cal=plane(9,6,calT);scene.add(cal);
const conf=[...Array(40)].map((_,i)=>{const p=rbox(.5,.5,.1,[0xffd23f,0xff3d5a,0x3dff8a,0x3ac8ff,0xff5fa8][i%5],.02);scene.add(p);return p;});
const ped=G();{const p=new THREE.Mesh(new THREE.CylinderGeometry(4,4.5,3,24),M(0xffd23f));p.position.y=0;ped.add(p);}
const qs=qbub();
const B=bot();scene.add(B);
const TM=[0xff5fa8,0x3ac8ff,0xffd23f,0x3dff8a,0x8a4aff,0xff9a3a,0xffffff,0x2a6a8a].map((s,i)=>{const h=human({shirt:s,pants:[0x2a2a3a,0x3a4a8a][i%2],hair:[0x1a1a1a,0x6a3a1a,0xc8a040,0x3a2416][i%4]});scene.add(h);return h;});
const SC=[[0,'hook'],[3.5,'flop'],[8.1,'half'],[10.6,'giant'],[15.1,'demo'],[18.8,'weekend'],[22.55,'launch'],[27.45,'end']];
const PROPS=[cal,vil,office,desk,mon,...crowd,giant,grass,tab,tabBig,...minis,...conf,ped,qs];const CAST=[B,...TM];
function ring(n,r,cx,cz,t){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.4;const h=TM[i];place(h,cx+Math.sin(a)*r,0,cz+Math.cos(a)*r,a+Math.PI,1);idle(h,t+i);}}
function update(t){const {id,lt}=begin(t);[3,4,5].forEach(k=>desk.children[k].visible=id!=='demo');scene.background=skyGrass;
  if(id==='hook'){place(vil,0,-1.5,0,lt*.12,1);grow(vil,cl(lt/2.4));ring(5,14,0,0,t);TM.slice(0,5).forEach((h,i)=>{if(lt>2.4)cheer(h,t+i);else h.userData.aR.rotation.set(-1.3+Math.sin(t*10+i)*.3,0,0);});
    place(B,0,0,15,0,.45);idle(B,t);if(lt>2.4)hop(B,t,3,1);orbit(0,3,0,27,lt*.1,8-lt*.6);}
  if(id==='flop'){scene.background=skyFlop;office.visible=true;hemi.intensity=1.0;place(mon,0,0,-8,0,1);place(desk,0,0,2,0,1);
    for(let i=0;i<3;i++){place(TM[i],-5+i*5,0,7,Math.PI,1);idle(TM[i],t+i);sad(TM[i]);TM[i].userData.head.rotation.x=.35;}
    place(B,10,0,6,-.6,.4);idle(B,t);sad(B);orbit(0,7,0,20,.15+lt*.04,2.6);}
  if(id==='half'){scene.background=skyFlop;hemi.intensity=1.1;grass.visible=true;crowd.forEach((c,i)=>{const q=back(cl((lt-i*.035)/.25));if(q<=0)return;place(c,-10+(i%9)*2.5,-1.5,-6+Math.floor(i/9)*2.8,0,q*1.5+.001);c.position.y=-1.5+Math.abs(Math.sin(t*6+i))*.3;});
    place(B,8,0,8,-.5,.28);idle(B,t);orbit(0,1,0,17,Math.sin(lt*.5)*.2,3.2);}
  if(id==='giant'){grass.visible=true;const k=eo(cl(lt/1));place(giant,-10,-1.5,-8,.35,k+.001);
    place(B,4,0,4,-.3,.45);idle(B,t);if(lt<3.4){sad(B);B.position.x=4+Math.sin(t*20)*.15;}
    place(tabBig,9,-1.1,2,0,1.5);tabBig.rotation.set(-Math.PI/2,0,0);
    if(lt>3.4){const j=eio(cl((lt-3.4)/.8));B.position.set(4+j*5,0,4-j*2);NOG.add(B);B.position.y=-1.5+B.userData.foot*.45+.4+Math.sin(j*Math.PI)*6;if(lt>4.2)cheer(B,t);}
    orbit(0,6,0,26,-.2+lt*.05,2.6);}
  if(id==='demo'){office.visible=true;place(desk,0,0,0,0,1);place(tab,-4,4.9,-.6,0,.42);tab.rotation.x=-.25;
    place(vil,2.5,2.0,.8,lt*.3,.2);grow(vil,cl(lt/2.6));
    for(let i=0;i<5;i++){const x=-8+i*4;place(TM[i],x,0,-6,0,1);idle(TM[i],t+i);if(lt>2.8)cheer(TM[i],t+i);}
    orbit(0,4,0,17,Math.sin(lt*.4)*.2,3.4);}
  if(id==='weekend'){office.visible=true;place(cal,-17,8,-15.3,0,1);for(let i=0;i<8;i++){const h=TM[i];const x=-12+(i%4)*8,z=(i<4)?-2:6;place(h,x,0,z,(i%2?.3:-.3),1);idle(h,t+i);
      h.userData.aL.rotation.set(-1.2,0,.3);h.userData.aR.rotation.set(-1.2,0,-.3);const m=minis[i];h.updateMatrixWorld(true);place(m,x,0,z,0,.32);m.position.set(x+Math.sin(h.rotation.y)*1.8,3.2,z+Math.cos(h.rotation.y)*1.8);m.rotation.set(-.6,h.rotation.y,0);
      if(lt>2.9){cheer(h,t+i);m.visible=false;}}
    place(B,14,0,10,-.8,.4);idle(B,t);if(lt>2.9)hop(B,t,4,1);orbit(0,4,2,22,.1+lt*.06,2.6);}
  if(id==='launch'){scene.background=skyFun;grass.visible=true;place(ped,0,0,-2,0,1);place(tabBig,0,15,-4,Math.sin(lt*.8)*.3,1.3);tabBig.rotation.x=0;
    conf.forEach((p,i)=>{const u=((lt*.5+i/40)%1);p.visible=true;p.position.set(Math.sin(i*2.3)*14,24-u*26,-4+Math.cos(i*1.7)*8);p.rotation.set(t*3+i,t*2,i);});
    const n=lt>2.7?8:5;for(let i=0;i<8;i++){const h=TM[i];const x=-14+i*4;place(h,x,0,8,0,i<5?1:back(cl((lt-2.7-(i-5)*.25)/.3))+.001);if(i>=n&&h.scale.x<.01)h.visible=false;idle(h,t+i);if(lt>1)cheer(h,t+i);}
    orbit(0,8,2,26,Math.sin(lt*.4)*.15,1.6);}
  if(id==='end'){scene.background=skyFun;place(vil,0,-1.5,0,lt*.15,1);grow(vil,1);place(B,0,0,13,0,.5);idle(B,t);wave(B,t);
    orbit(0,5,6,18,Math.sin(lt*.5)*.2,2.4);qs.visible=true;qs.position.set(6,10.5,13);qs.scale.setScalar(back(cl((lt-.3)/.4))+.001);qs.lookAt(cam.position);}
  finish();}
