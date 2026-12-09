// ---------- world ----------
const skyRoom=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2346');g.addColorStop(1,'#3a4a7a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyRed=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a0408');g.addColorStop(1,'#4a0a14');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyHot=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a1a0a');g.addColorStop(1,'#ff8a3a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyWare=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3a5a');g.addColorStop(1,'#8aa0c0');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.background=skyRoom;
// living room
const room=G();const rf=rbox(60,1,44,0x6a4a3a,.05);rf.position.y=-2;room.add(rf);const rw=rbox(60,34,1,0x34406a,.02);rw.position.set(0,15,-14);room.add(rw);
const rug=new THREE.Mesh(new THREE.CylinderGeometry(10,10,.1,40),M(0xb84a5a));rug.position.set(0,-1.45,2);room.add(rug);
const tv=rbox(16,9,.8,0x111111,.3);tv.position.set(0,11,-12.8);room.add(tv);const tvs=new THREE.Mesh(new THREE.PlaneGeometry(15,8),new THREE.MeshBasicMaterial({color:0x2a3a8a}));tvs.position.set(0,11,-12.35);room.add(tvs);
const stand=rbox(14,3,5,0x3a2a22,.2);stand.position.set(0,0,-6);room.add(stand);
// generic white console (original design) with 4-quadrant ring
function consoleM(){const g=new THREE.Group();const b=rbox(7,2.2,6,0xf2f2f2,.5);g.add(b);const fp=rbox(7.05,2.0,.2,0xdcdcdc,.3);fp.position.z=3.02;g.add(fp);
  const segs=[];for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.RingGeometry(.42,.62,16,1,i*Math.PI/2+.08,Math.PI/2-.16),new THREE.MeshBasicMaterial({color:0x3dff6a,side:THREE.DoubleSide}));s.position.set(2.2,0,3.14);g.add(s);segs.push(s);}
  const btn=new THREE.Mesh(new THREE.CircleGeometry(.34,20),new THREE.MeshBasicMaterial({color:0xcfcfcf}));btn.position.set(2.2,0,3.13);g.add(btn);
  const slot=rbox(3,.12,.1,0x9a9a9a,.02);slot.position.set(-1.2,.3,3.13);g.add(slot);g.userData.segs=segs;scene.add(g);return g;}
function setRing(c,mode,t){c.userData.segs.forEach((s,i)=>{let col=0x222222;if(mode==='green')col=i===0?0x3dff6a:0x1a3a22;if(mode==='red')col=(i<3&&((t*2.2|0)%3!==2))?0xff2a2a:0x3a0a0a;if(mode==='redon')col=i<3?0xff2a2a:0x3a0a0a;s.material.color.setHex(col);});}
const hero=consoleM();
// towel: draped soft box over console
const towel=new THREE.Group();const tw=rbox(8,3.4,7,0x5ac8ff,.9);towel.add(tw);for(let i=0;i<5;i++){const st=rbox(8.05,.25,.1,0xffffff,.02);st.position.set(0,-1.2+i*.6,3.52);towel.add(st);}const fold=rbox(8.2,.6,7.2,0x4ab0e8,.3);fold.position.y=1.75;towel.add(fold);scene.add(towel);
const steam=[];for(let i=0;i<10;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.7,10,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}));s.scale.y=.6;scene.add(s);steam.push(s);}
// row of consoles (stats)
const row=[];for(let i=0;i<10;i++){const c=consoleM();c.scale.setScalar(.7);row.push(c);}
// thermometer
const therm=new THREE.Group();const tg=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,9,16),M(0xffffff,{transparent:true,opacity:.5}));tg.position.y=4.5;therm.add(tg);const bulb=new THREE.Mesh(new THREE.SphereGeometry(1.1,16,12),M(0xff2a2a,{emissive:0x661010}));therm.add(bulb);
const merc=rbox(.6,1,.6,0xff2a2a,.1);merc.geometry=merc.geometry.clone();merc.geometry.translate(0,.5,0);merc.position.y=.6;therm.add(merc);scene.add(therm);
// warehouse: box stacks + money
const ware=G();const wf=rbox(80,1,60,0x8a8a92,.05);wf.position.y=-2;ware.add(wf);const boxes=[];for(let x=0;x<6;x++)for(let z=0;z<3;z++)for(let y=0;y<3;y++){const b=rbox(4,3,4,0xc9874a,.1);b.position.set(-16+x*6.4,0+y*3.05,-6-z*6);ware.add(b);boxes.push(b);}
const lbl=new THREE.Mesh(new THREE.PlaneGeometry(3,1.2),new THREE.MeshBasicMaterial({map:tex(150,60,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);ctxText(c,'РЕМОНТ',w/2,h/2+2,30,'#ff2a2a',null)})}));
boxes.filter((b,i)=>b.position.z===-6).forEach(b=>{const l=lbl.clone();l.position.set(b.position.x,b.position.y,b.position.z+2.03);ware.add(l);});
const bills=[];for(let i=0;i<40;i++){const b=rbox(2.2,.08,1.1,0x3dbf5a,.02);scene.add(b);bills.push(b);}
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});const qb=plane(5,4.1,qT);scene.add(qb);
// cast
const P=human({shirt:0x3dbf5a,pants:0x2a2f3a,hair:0x3a2a1a});scene.add(P);const B=bot();scene.add(B);const C=coder();scene.add(C);const S=suit();scene.add(S);
// ---------- timeline ----------
const SC=[[0,'towel'],[4.68,'ring'],[10.56,'stats'],[15.66,'heat'],[20.8,'billion'],[26.03,'end']];
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
const PROPS=[room,hero,towel,...steam,...row,therm,ware,...bills,qb];const CAST=[P,B,C,S];
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function puff(cx,cy,cz,t,amt=1){steam.forEach((s,i)=>{s.visible=true;const q=((t*.5+i/10)%1);s.position.set(cx+Math.sin(i*2.1)*2.2,cy+q*6,cz+Math.cos(i*1.7)*1.5);s.material.opacity=.4*(1-q)*amt;s.scale.setScalar(.6+q*1.4);s.scale.y*=.6;});}
let OV=null;let GY=-1.5,NOG=new Set();
function update(t){const {id,lt,d}=sceneAt(t);OV={id,lt,d};GY=-1.5;NOG=new Set();
  PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0)});
  scene.background=skyRoom;hemi.intensity=1.3;sun.intensity=1.8;warm.intensity=25;warm.position.set(0,12,8);
  if(id==='towel'){room.visible=true;hero.visible=false;towel.visible=true;towel.position.set(0,3.2,-6);towel.rotation.set(0,0,Math.sin(t*1.5)*.02);puff(0,5,-6,t,.8);
    place(P,-6,0,0,.5,1);idle(P,t);P.userData.aL.rotation.set(-1.6,0,.3);P.userData.aR.rotation.set(-1.6,0,-.3);place(B,6,0,1,-.5,.45);idle(B,t);B.userData.body.rotation.z=Math.sin(t*2)*.15;
    orbit(0,4,-3,20,.25+lt*.04,4);}
  if(id==='ring'){scene.background=skyRed;hemi.intensity=.7;sun.intensity=.8;warm.intensity=10;hero.visible=true;hero.position.set(0,4,0);hero.rotation.set(0,-.25,0);hero.scale.setScalar(1);
    setRing(hero,lt<1.2?'green':'red',t);const k=eio(cl(lt/2.4));cam.position.set(1+(1-k)*6,5.5+(1-k)*4,17-k*5);cam.lookAt(1.2*k,4,1.5*k);}
  if(id==='stats'){scene.background=skyRoom;hemi.intensity=1.4;row.forEach((c,i)=>{c.visible=true;c.scale.setScalar(.95);c.position.set(-12+(i%5)*6,i<5?6.2:1.2,i<5?-3:1);c.rotation.set(0,0,0);const bad=[0,2,3,5,6,8].includes(i);const on=lt>.6+i*.12;setRing(c,!on?'off':bad?'redon':'green',t);if(bad&&on){c.position.y+=Math.sin(t*20+i)*.04;}});
    orbit(-1,4,0,17,Math.sin(lt*.4)*.1,2);OV.pct=Math.round(54*eo(cl((lt-1.4)/1.6)));}
  if(id==='heat'){const hot=lt<3.7;scene.background=hot?skyHot:skyRed;hemi.intensity=1.1;towel.visible=lt<2.6;towel.position.set(-2,3.2,0);hero.visible=lt>=2.6;hero.position.set(-2,2,0);hero.rotation.set(0,0,0);
    setRing(hero,lt<3.7?'green':'red',t);puff(-2,5,0,t,towel.visible?1:.3);therm.visible=true;therm.position.set(7,0,0);const lvl=lt<3.7?1+cl(lt/2.4)*7:8-cl((lt-3.7)/1)*7;merc.scale.y=lvl;
    place(P,-7.5,0,3,.5,1);idle(P,t);if(lt>2.7&&lt<3.7){cheer(P,t);}if(lt>=3.7){P.userData.aL.rotation.set(-2.6,0,.3);P.userData.aR.rotation.set(-2.6,0,-.3);}
    orbit(0,4,0,23,.15+lt*.03,3);}
  if(id==='billion'){scene.background=skyWare;ware.visible=true;hemi.intensity=1.6;place(S,-3,0,6,.2,1);idle(S,t);S.userData.aR.rotation.set(-1.4,0,0);place(C,4,0,6,-.2,1);idle(C,t);if(lt>3)cheer(C,t);
    bills.forEach((b,i)=>{b.visible=lt>.6;const q=((lt-.6)*.8+rnd(i))%1;b.position.set((rnd(i+2)-.5)*28,22-q*24,(rnd(i+5)-.5)*14);b.rotation.set(t*2+i,t+i,t*1.5);});
    const k=cl(lt/5);orbit(0,5,-3,28+k*6,-.2+lt*.05,6+k*3);OV.cash=Math.round(1.15e9*eo(cl((lt-.9)/2.2)));}
  if(id==='end'){room.visible=true;hero.visible=true;hero.position.set(0,2.3,-6);hero.rotation.set(0,0,0);hero.scale.setScalar(1);setRing(hero,'red',t);place(B,-4,0,1,.3,.5);idle(B,t);wave(B,t);place(P,4,0,0,-.3,1);idle(P,t);P.userData.aL.rotation.set(-2.6,0,.3);P.userData.aR.rotation.set(-2.6,0,-.3);
    qb.visible=true;qb.position.set(6,10,-2);qb.scale.setScalar(back(cl((lt-.3)/.4)));qb.lookAt(cam.position);orbit(0,4,-2,24,Math.sin(lt*.6)*.12,4);}
  CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});
  sun.position.set(cam.position.x-30,50,cam.position.z+30);
}
