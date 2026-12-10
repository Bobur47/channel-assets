// ---------- world ----------
const skyLab=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a1040');g.addColorStop(1,'#5a2a6a');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyHell=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a0408');g.addColorStop(1,'#8a1a10');c.fillStyle=g;c.fillRect(0,0,w,h)});
const skyRoom=tex(16,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a2f5a');g.addColorStop(1,'#4a5a8a');c.fillStyle=g;c.fillRect(0,0,w,h)});
scene.background=skyLab;
// tiny pixel game (original): corridor + blob monster + fireball, 128x32
const gC=document.createElement('canvas');gC.width=128;gC.height=32;const gT=new THREE.CanvasTexture(gC);gT.magFilter=THREE.NearestFilter;gT.minFilter=THREE.NearestFilter;gT.colorSpace=THREE.SRGBColorSpace;
function drawGame(t,mono){const g=gC.getContext('2d');const fg=mono?'#e8f4ff':'#ffb060';g.fillStyle='#000';g.fillRect(0,0,128,32);g.strokeStyle=fg;g.lineWidth=1;
  const o=(t*14)%16;for(let i=0;i<4;i++){const k=((i*16+o)%64)/64;const x=64-64*k*1.6,y=16-16*k*1.2;g.strokeRect(Math.round(64-(64-x)),Math.round(16-(16-y)),Math.round((64-x)*2),Math.round((16-y)*2));}
  g.beginPath();g.moveTo(0,0);g.lineTo(52,12);g.moveTo(128,0);g.lineTo(76,12);g.moveTo(0,32);g.lineTo(52,20);g.moveTo(128,32);g.lineTo(76,20);g.stroke();
  const mx=64+Math.sin(t*1.7)*10;g.fillStyle=mono?'#fff':'#ff3d3d';g.beginPath();g.arc(mx,16,5+Math.sin(t*3),0,7);g.fill();g.fillStyle='#000';g.fillRect(mx-3,14,2,2);g.fillRect(mx+1,14,2,2);
  const f=(t*1.3)%1;if(f<.6){g.fillStyle=mono?'#fff':'#ffd23f';g.fillRect(Math.round(64+(mx-64)*f*.2)-1,Math.round(30-f*14),3,3);}
  g.fillStyle=fg;g.fillRect(58,26,12,6);if(((t*3)|0)%2)g.fillRect(62,22,4,4);gT.needsUpdate=true;}
// pregnancy test (generic white stick)
function ptest(){const g=new THREE.Group();const body=rbox(16,3.4,2.4,0xf4f6fa,.9,{roughness:.35});g.add(body);const cap=rbox(4.2,3.1,2.2,0x8a4aff,.9,{roughness:.35});cap.position.x=-9.6;g.add(cap);
  const win=rbox(6.4,2.1,.3,0x1a1f2a,.15);win.position.set(2.2,0,1.15);g.add(win);const scr=plane(6,1.5,gT);scr.position.set(2.2,0,1.32);g.add(scr);g.userData.scr=scr;
  const tip=rbox(2.8,1.8,1.6,0xffffff,.6);tip.position.x=-12.4;g.add(tip);return g;}
const PT=ptest();scene.add(PT);
// opened halves for teardown
const topHalf=rbox(16,1.6,2.4,0xf4f6fa,.6,{roughness:.35});scene.add(topHalf);const botHalf=rbox(16,1.6,2.4,0xf4f6fa,.6,{roughness:.35});scene.add(botHalf);
const pcb=rbox(9,.25,1.8,0x2a9a4a,.05);scene.add(pcb);const chipOld=rbox(1.2,.4,1.2,0x1a1a1a,.05);scene.add(chipOld);const lcdOld=plane(4,1,tex(160,40,(c,w,h)=>{c.fillStyle='#b8c4a8';c.fillRect(0,0,w,h);c.fillStyle='#2a3a2a';c.fillRect(20,10,30,20);c.fillRect(70,10,30,20);c.fillRect(120,14,20,12);}),{side:THREE.DoubleSide});scene.add(lcdOld);
const oled=new THREE.Group();const ob=rbox(5,1.4,.3,0x0a0a10,.1);oled.add(ob);const os=plane(4.6,1.15,gT);os.position.z=.16;oled.add(os);scene.add(oled);
const chipNew=new THREE.Group();const cn=rbox(2.4,.5,2.4,0x14141a,.1);chipNew.add(cn);for(let i=0;i<6;i++)for(const s of[-1,1]){const p=rbox(.15,.12,.5,0xd8d8e0,.02,{metalness:.8});p.position.set(-1+i*.4,-.1,s*1.35);chipNew.add(p);}scene.add(chipNew);
// devices
function dev(w,h,dd,col,sw,sh,sy){const g=new THREE.Group();const b=rbox(w,h,dd,col,.3);g.add(b);const s=plane(sw,sh,gT);s.position.set(0,sy,dd/2+.02);g.add(s);return g;}
const calc=dev(5,8,1,0x2a2f3a,4,1,2.6);for(let r=0;r<4;r++)for(let c=0;c<3;c++){const k=rbox(1,.8,.3,c==2?0xff7a2f:0x5a6070,.1);k.position.set(-1.3+c*1.3,1-r*1.1,.55);calc.add(k);}scene.add(calc);
const atm=dev(6,12,4,0x3a7aff,4.4,1.1,3.5);const slot=rbox(3,.3,.3,0x1a1a20,.05);slot.position.set(0,0,2.1);atm.add(slot);scene.add(atm);
const fridge=dev(6,14,5,0xf2f4f8,3.6,.9,3.5);const fh=rbox(.4,4,.5,0xb0b8c4,.1);fh.position.set(2.3,0,2.6);fridge.add(fh);scene.add(fridge);
// grid screen (pixels)
const bigS=new THREE.Group();const bf=rbox(26,8,1,0x14141a,.3);bigS.add(bf);const bs=plane(24.6,6.15,gT);bs.position.z=.52;bigS.add(bs);scene.add(bigS);
const gridT=tex(512,128,(c,w,h)=>{c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1;for(let x=0;x<=128;x++){c.beginPath();c.moveTo(x*4,0);c.lineTo(x*4,h);c.stroke();}for(let y=0;y<=32;y++){c.beginPath();c.moveTo(0,y*4);c.lineTo(w,y*4);c.stroke();}});
const grid=plane(24.6,6.15,gridT,{transparent:true,depthWrite:false});grid.position.z=.55;bigS.add(grid);
// room
const room=G();const rf=rbox(60,1,44,0x3a2f4a,.05);rf.position.y=-2;room.add(rf);const rw=rbox(60,34,1,0x2a2f5a,.02);rw.position.set(0,15,-14);room.add(rw);
const dsk=rbox(16,.7,7,0x5a3a22,.1);dsk.position.set(0,1.6,0);room.add(dsk);for(const x of[-7,7]){const l=rbox(.5,3.6,.5,0x3a2a1a,.1);l.position.set(x,-.2,0);room.add(l);}
const lamp=new THREE.Group();const la=rbox(.4,6,.4,0x2a2a30,.1);la.position.y=3;lamp.add(la);const lh=new THREE.Mesh(new THREE.ConeGeometry(1.4,1.8,16,1,true),M(0xff7a2f,{side:THREE.DoubleSide}));lh.position.set(0,6,0);lh.rotation.z=.6;lamp.add(lh);room.add(lamp);lamp.position.set(-6,2,-1.5);
const kb=new THREE.Group();const kbb=rbox(5,.5,1.8,0x2a2a30,.1);kb.add(kbb);for(let i=0;i<10;i++)for(let r=0;r<3;r++){const k=rbox(.38,.2,.38,0x8a90a0,.05);k.position.set(-2.1+i*.47,.32,-.55+r*.5);kb.add(k);}scene.add(kb);
const tools=new THREE.Group();const scrw=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,4,8),M(0xc0c8d0,{metalness:.8}));scrw.rotation.z=Math.PI/2;tools.add(scrw);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,1.6,12),M(0xff3d5a));sh.rotation.z=Math.PI/2;sh.position.x=-2.6;tools.add(sh);scene.add(tools);
const qT=tex(512,420,(c,w,h)=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(10,10,w-20,h-90,90);c.fill();c.beginPath();c.moveTo(140,h-85);c.lineTo(90,h-10);c.lineTo(230,h-85);c.fill();ctxText(c,'?',w/2,(h-80)/2+10,230,'#14235c',null)});const qb=plane(5,4.1,qT);scene.add(qb);
const lab=G();const lf=new THREE.Mesh(new THREE.CircleGeometry(60,40),M(0x2a1f4a,{roughness:.9}));lf.rotation.x=-Math.PI/2;lf.position.y=-1.5;lab.add(lf);
const ped=new THREE.Mesh(new THREE.CylinderGeometry(6,7,2,32),M(0x3a2f6a));ped.position.y=-.5;lab.add(ped);
// cast
const B=bot();scene.add(B);const C=coder();scene.add(C);
// ---------- timeline ----------
const SC=[[0,'hook'],[2.55,'joke'],[9.25,'teardown'],[14.52,'swap'],[21.22,'pixels'],[25.45,'end']];
function sceneAt(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;return{i,id:SC[i][1],lt:t-SC[i][0],d:(SC[i+1]?SC[i+1][0]:END)-SC[i][0]};}
const PROPS=[PT,topHalf,botHalf,pcb,chipOld,lcdOld,oled,chipNew,calc,atm,fridge,bigS,room,kb,tools,qb,lab];const CAST=[B,C];
function place(o,x,y,z,ry=0,s){o.position.set(x,y,z);o.rotation.set(0,ry,0);if(s)o.scale.setScalar(s);o.visible=true;}
function orbit(tx,ty,tz,r,ang,h){r*=1.8;h*=1.5;cam.position.set(tx+Math.sin(ang)*r,ty+h,tz+Math.cos(ang)*r);cam.lookAt(tx,ty,tz);}
function typing(p,t){p.userData.aL.rotation.set(-1.2+Math.sin(t*18)*.12,0,0);p.userData.aR.rotation.set(-1.2-Math.sin(t*18+1)*.12,0,0);}
let OV=null;let GY=-1.5,NOG=new Set();
function update(t){const {id,lt,d}=sceneAt(t);OV={id,lt,d};GY=-1.5;NOG=new Set();
  PROPS.forEach(o=>o.visible=false);CAST.forEach(o=>{o.visible=false;o.userData.body.scale.set(1,1,1);o.userData.body.rotation.set(0,0,0)});
  scene.background=skyLab;hemi.intensity=1.4;sun.intensity=2.2;warm.intensity=0;warm.color.setHex(0xffd9a0);drawGame(t,true);
  if(id==='hook'){scene.background=skyHell;lab.visible=true;place(PT,0,6+Math.sin(t*2)*.3,0,0,1);PT.rotation.set(.1,-.25+lt*.05,0);warm.intensity=60;warm.color.setHex(0xff4a2a);warm.position.set(0,6,8);
    place(B,9,0,6,-.6,.4);idle(B,t);B.userData.body.rotation.x=-.1;orbit(1,6,0,13-lt*1.2,.25,1);}
  if(id==='joke'){lab.visible=true;const items=[[calc,-9,3.0,3.28],[atm,0,5.5,4.30],[fridge,9,6.5,5.49]];
    items.forEach(([o,x,y,at])=>{if(lt>at-.2){o.visible=true;o.position.set(x,y-1.5+(1-back(cl((lt-at+.2)/.4)))*-12,0);o.rotation.set(0,-x*.03,0);}});
    if(lt<3.1){place(PT,0,5,0,0,.8);PT.rotation.set(0,Math.sin(t)*.3,Math.sin(t*1.3)*.1);}
    place(B,7,0,9,-.4,.32);idle(B,t);if(lt>1)cheer(B,t);orbit(0,6,0,25,Math.sin(lt*.4)*.15,3);}
  if(id==='teardown'){scene.background=skyRoom;room.visible=true;hemi.intensity=1.1;warm.intensity=40;warm.position.set(-5,9,4);place(C,0,0,-3.6,0,1);idle(C,t,.3);typing(C,t);
    const q=eio(cl((lt-1.6)/1.0));if(lt<1.6){place(PT,0,2.9,1,0,.6);PT.rotation.x=-Math.PI/2*.0;PT.rotation.set(0,0,0);}
    else{topHalf.visible=true;botHalf.visible=true;topHalf.scale.setScalar(.6);botHalf.scale.setScalar(.6);botHalf.position.set(0,2.5,1);topHalf.position.set(0,3.1+q*1.6,1+q*2.2);topHalf.rotation.set(q*.9,0,0);
      pcb.visible=true;pcb.position.set(0,3.0+q*1.6,1);pcb.rotation.set(0,t*.4,0);chipOld.visible=true;chipOld.position.set(1,3.3+q*1.6,1);chipOld.rotation.y=t*.4;
      lcdOld.visible=true;lcdOld.position.set(-1.5,3.6+q*2.2,1.2);lcdOld.rotation.set(-.5,t*.4,0);}
    tools.visible=true;tools.position.set(4.5,2.2,2.5);tools.rotation.set(0,.4,0);place(B,9,0,6,-.6,.4);idle(B,t);orbit(0,4,1,14,.3-lt*.05,3);}
  if(id==='swap'){scene.background=skyLab;lab.visible=true;botHalf.visible=true;botHalf.scale.setScalar(1);botHalf.position.set(0,3,0);botHalf.rotation.set(0,0,0);
    const out=eio(cl(lt/1.0));lcdOld.visible=out<1;lcdOld.position.set(2+out*10,4+out*6,0);lcdOld.rotation.set(0,out*3,out*2);lcdOld.scale.setScalar(1.6);
    chipOld.visible=out<1;chipOld.position.set(-2-out*10,4+out*5,0);chipOld.rotation.set(out*3,0,out*2);chipOld.scale.setScalar(1.6);
    const in1=back(cl((lt-1.4)/.6));oled.visible=lt>1.2;oled.position.set(2.2,4+(1-in1)*10,1);oled.scale.setScalar(1.2);oled.rotation.set(0,0,0);
    const in2=back(cl((lt-2.7)/.6));chipNew.visible=lt>2.5;chipNew.position.set(-4,4.1+(1-in2)*10,0);chipNew.scale.setScalar(1);chipNew.rotation.set(0,t*.5,0);
    if(lt>4.2){topHalf.visible=true;topHalf.scale.setScalar(1);const c=eo(cl((lt-4.2)/.8));topHalf.position.set(0,4.6+(1-c)*6,0);topHalf.rotation.set(0,0,0);oled.position.z=1.3;}
    place(B,10,0,7,-.6,.4);idle(B,t);if(lt>3)cheer(B,t);orbit(0,6,0,20,.12+lt*.03,5);}
  if(id==='pixels'){scene.background=skyHell;lab.visible=true;drawGame(t,true);place(bigS,0,7,0,0,1);grid.material.opacity=.4+.6*cl(lt/1.2);warm.intensity=60;warm.color.setHex(0xff4a2a);warm.position.set(0,6,10);
    place(B,10,0,6,-.5,.35);idle(B,t);hop(B,t,3,.6);orbit(0,7,0,17-lt*.8,Math.sin(lt*.5)*.1,.5);}
  if(id==='end'){scene.background=skyLab;lab.visible=true;place(PT,-3,7,0,.2,.8);PT.rotation.z=Math.sin(t*1.5)*.08;place(B,4,0,4,-.3,.5);idle(B,t);cheer(B,t);hop(B,t,4,1);
    qb.visible=true;qb.position.set(7,12,2);qb.scale.setScalar(back(cl((lt-.3)/.4))+.001);qb.lookAt(cam.position);orbit(0,6,0,21,Math.sin(lt*.6)*.12,3);}
  CAST.forEach(o=>{if(o.visible&&!NOG.has(o))o.position.y=GY+o.userData.foot*o.scale.x;});
  sun.position.set(cam.position.x-30,50,cam.position.z+30);
}
