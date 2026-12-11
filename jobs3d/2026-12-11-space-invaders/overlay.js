function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['УСКОРЕНИЕ —','ЭТО ОШИБКА'],390,lt,['#fff',YEL]);if(lt>1.4)stamp('БАГ!',lt-1.4,1180,'#ff2a3a')}
  if(o.id==='year'){big(['ГОД РАБОТЫ'],410,lt,[YEL]);if(lt>.8)pill('1978 · ТОМОХИРО НИСИКАДО',550,lt-.8,NV,'#fff',38);if(lt>3.2)pill('САМ СОБРАЛ ЖЕЛЕЗО',640,lt-3.2,PINK,'#fff',40)}
  if(o.id==='cpu'){big(['СЛАБЫЙ','ПРОЦЕССОР'],390,lt,['#fff','#ff5a6e']);if(lt>1.2)pill('40 ВРАГОВ — ЕЛЕ ДВИГАЛ',630,lt-1.2,NV,'#fff',40)}
  if(o.id==='fewer'){big(['МЕНЬШЕ ВРАГОВ'],410,lt,['#fff']);if(lt>.6)pill('ОСТАЛОСЬ: '+ALIVE,550,lt-.6,'#3dff8a',NV,46);if(lt>2.6)pill('= БЫСТРЕЕ!',640,lt-2.6,'#ff3d5a','#fff',46)}
  if(o.id==='bug'){big(['ЭТО БЫЛ БАГ'],410,lt,['#ff5a6e'])}
  if(o.id==='keep'){big(['ОСТАВИЛ!'],410,lt,['#3dff8a']);if(lt>.8)pill('ТАК ИГРАТЬ СТРАШНЕЕ',550,lt-.8,NV,'#fff',42)}
  if(o.id==='music'){big(['МУЗЫКА','ТОЖЕ БЫСТРЕЕ'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['ТЫ ЗНАЛ,','ЧТО ЭТО БАГ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ SPACE INVADERS')}
