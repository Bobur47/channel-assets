function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<2.7)big(['УСЫ МАРИО —','НЕ РАДИ СТИЛЯ?!'],390,lt,['#fff',YEL]);else big(['ИЗ-ЗА','ПИКСЕЛЕЙ!'],390,lt-2.7,['#fff','#5ff5ff'])}
  if(o.id==='year'){big(['1981'],420,lt,[YEL]);if(lt>2)pill('ИГРА «ДОНКИ КОНГ»',550,lt-2,NV,'#fff',44)}
  if(o.id==='grid'){counter('16 × 16',420,lt,170,YEL);if(lt>1.1)pill('ВСЕГО 256 ТОЧЕК',560,lt-1.1,PINK,'#fff',44)}
  if(o.id==='mouth'){if(lt<2.6)big(['РОТ','НЕ ВЛЕЗАЕТ'],390,lt,['#fff','#ff3d5a']);else big(['ДАЛ','ГУСТЫЕ УСЫ!'],390,lt-2.6,['#fff',YEL])}
  if(o.id==='cap'){if(lt<2.15)big(['ПРИЧЁСКУ','НЕ ОЖИВИТЬ'],390,lt,['#fff','#ff3d5a']);else big(['НАДЕЛ','КЕПКУ!'],390,lt-2.15,['#fff','#5ff5ff'])}
  if(o.id==='over'){big(['КОМБИНЕЗОН'],420,lt,['#c8a8ff']);if(lt>1.6)pill('ЧТОБЫ ВИДЕТЬ РУКИ',550,lt-1.6,NV,'#fff',44)}
  if(o.id==='icon'){big(['ОГРАНИЧЕНИЯ','СОЗДАЛИ ГЕРОЯ'],390,lt,['#fff',YEL]);if(lt>2.2)stamp('ЛЕГЕНДА',lt-2.2,1590)}
  if(o.id==='end'){big(['А ТЫ','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>1.3)pill('ПИШИ В КОММЕНТАХ',1560,lt-1.3,PINK)}
  ovTail(t,lt,'ПОЧЕМУ У МАРИО УСЫ')}
