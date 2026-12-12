function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['NINTENDO НАЧИНАЛА','С КАРТ!'],390,lt,['#fff',YEL])}
  if(o.id==='shop'){big(['1889 · КИОТО'],410,lt,[YEL]);if(lt>2.4)pill('КАРТЫ ХАНАФУДА ВРУЧНУЮ',550,lt-2.4,NV,'#fff',40)}
  if(o.id==='biggest'){big(['№1 ПО КАРТАМ','В ЯПОНИИ'],390,lt,['#fff',YEL])}
  if(o.id==='tries'){big(['ПРОБОВАЛИ','ВСЁ ПОДРЯД'],390,lt,['#fff',YEL]);const L=[['ТАКСИ',2.45],['РИС БЫСТРОГО ПРИГОТОВЛЕНИЯ',3.06],['ПЫЛЕСОСЫ',4.46]];let n=0;L.forEach(([s,a])=>{if(lt>a)n++});if(n)pill(L[n-1][0],630,lt-L[n-1][1],NV,'#fff',36)}
  if(o.id==='fail'){big(['ПРОВАЛ'],410,lt,['#ff5a6e'])}
  if(o.id==='toy'){big(['СПАСЛА','ИГРУШКА'],390,lt,['#fff','#3dff8a']);if(lt>1.0)pill('РУКА-ХВАТАЛКА · ГУМПЭЙ ЁКОИ',630,lt-1.0,NV,'#fff',34)}
  if(o.id==='games'){big(['ПОТОМ —','ВИДЕОИГРЫ'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['А ТЫ','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ NINTENDO')}
