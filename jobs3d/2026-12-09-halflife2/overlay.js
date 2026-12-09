function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hack'){big(['ВЗЛОМАЛ','VALVE'],390,lt,['#fff',YEL]);if(lt>2.4)pill('2003 · ИГРА ЕЩЁ НЕ ВЫШЛА',580,lt-2.4,NV,'#fff',38)}
  if(o.id==='leak'){big(['КОД УТЁК'],410,lt,['#3dff6a']);if(lt>1.4)pill('ИГРА ЕЩЁ НЕ ГОТОВА',550,lt-1.4,'#ff3d5a','#fff',40)}
  if(o.id==='delay'){big(['+1 ГОД'],410,lt,[YEL]);pill('ПЕРЕНОС РЕЛИЗА',550,lt-.3,NV,'#fff',42)}
  if(o.id==='email'){big(['«ВОЗЬМИТЕ','НА РАБОТУ»'],390,lt,['#fff',YEL]);if(lt>.8)pill('НАПИСАЛ САМ ХАКЕР',580,lt-.8,PINK,'#fff',40)}
  if(o.id==='interview'){big(['СОБЕСЕ-','ДОВАНИЕ'],390,lt,['#fff',YEL])}
  if(o.id==='trap'){big(['ЛОВУШКА'],410,lt,['#ff5a6e']);if(lt>.9)pill('ЗАМАНИТЬ В США',550,lt-.9,NV,'#fff',44);if(lt>1.6)stamp('ФБР',lt-1.6,1180,'#ff2a3a')}
  if(o.id==='arrest'){big(['ЗАДЕРЖАН'],410,lt,['#5fa8ff']);if(lt>2.4)pill('УСЛОВНЫЙ СРОК',550,lt-2.4,'#ff3d5a','#fff',44)}
  if(o.id==='end'){big(['ВЗЯЛ БЫ','НА РАБОТУ?'],400,lt,['#fff',YEL]);if(lt>1.8)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.8,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('ИСТОРИЯ HALF-LIFE 2',W/2,215);X.fillText('ИСТОРИЯ HALF-LIFE 2',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
