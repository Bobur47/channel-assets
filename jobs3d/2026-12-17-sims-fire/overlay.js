function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['THE SIMS — ИЗ-ЗА','СГОРЕВШЕГО ДОМА?!'],390,lt,['#fff','#ff8a3a'])}
  if(o.id==='fire'){big(['1991 · ОКЛЕНД'],410,lt,['#ff8a3a']);if(lt>1.8)pill('ТЫСЯЧИ ДОМОВ СГОРЕЛИ',550,lt-1.8,NV,'#fff',40);if(lt>4.3)pill('СРЕДИ НИХ — ДОМ УИЛЛА РАЙТА',640,lt-4.3,'#ffffff',NV,34)}
  if(o.id==='rebuild'){big(['ВСЁ','ЗАНОВО'],390,lt,['#fff',YEL]);if(lt>2)pill('ОБСТАВИТЬ ДОМ, КУПИТЬ ВЕЩИ',630,lt-2,NV,'#fff',36)}
  if(o.id==='idea'){big(['ИГРА ПРО','ОБЫЧНУЮ ЖИЗНЬ'],390,lt,['#fff',YEL])}
  if(o.id==='maxis'){big(['В MAXIS','НЕ ВЕРИЛИ'],390,lt,['#fff','#ff5a6a']);if(lt>1.6)pill('ПРОТОТИП НЕ ПОНРАВИЛСЯ',630,lt-1.6,NV,'#fff',38)}
  if(o.id==='hit'){big(['2000'],410,lt,[YEL]);if(lt>1.5)pill('ВЫШЛА THE SIMS',550,lt-1.5,NV,'#fff',42);if(lt>3.6)stamp('ХИТ ПРОДАЖ',lt-3.6,1130,GRN)}
  if(o.id==='end'){big(['А ТЫ ИГРАЛ','В СИМС?'],400,lt,['#fff',YEL]);if(lt>1.9)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.9,PINK)}
  ovTail(t,lt,'ИСТОРИЯ THE SIMS')}
