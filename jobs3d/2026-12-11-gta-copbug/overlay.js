function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['GTA СПАС','БАГ!'],390,lt,['#fff',YEL])}
  if(o.id==='studio'){big(['RACE’N’CHASE'],410,lt,[YEL]);if(lt>.8)pill('DMA DESIGN · СЕРЕДИНА 90-х',550,lt-.8,NV,'#fff',38);if(lt>3.6)pill('КОПЫ ПРОТИВ ГОНЩИКОВ',640,lt-3.6,PINK,'#fff',40)}
  if(o.id==='boring'){big(['СКУЧНО'],410,lt,['#fff']);if(lt>1.4)stamp('ЗАКРЫТЬ?',lt-1.4,1180,'#ff2a3a')}
  if(o.id==='bug'){big(['КОПЫ СОШЛИ','С УМА'],390,lt,['#fff','#ff5a6e']);if(lt>.6)pill('ОШИБКА В КОДЕ',630,lt-.6,NV,'#fff',42);if(lt>3.0)pill('ТАРАНЯТ БЕЗ ОСТАНОВКИ',720,lt-3.0,'#ff3d5a','#fff',38)}
  if(o.id==='keep'){big(['БАГ','ОСТАВИЛИ'],390,lt,['#fff','#3dff8a']);if(lt>1.2)pill('СЛИШКОМ ВЕСЕЛО',630,lt-1.2,NV,'#fff',42)}
  if(o.id==='gta'){big(['ТАК РОДИЛАСЬ','GTA'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['УБЕГАЛ','ОТ ПОЛИЦИИ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ GTA')}
