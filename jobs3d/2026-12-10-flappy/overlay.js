function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='make'){big(['1 ПАРЕНЬ'],410,lt,[YEL]);if(lt>1.2)pill('НЕСКОЛЬКО ДНЕЙ РАБОТЫ',550,lt-1.2,NV,'#fff',40)}
  if(o.id==='hope'){big(['МЕЧТА:'],410,lt,['#fff']);if(lt>1.0)counter('$200 / МЕС',540,lt-1.0,110,YEL)}
  if(o.id==='boom'){if(lt<3.6){counter(o.dl.toLocaleString('ru-RU'),410,lt,120,YEL);pill('СКАЧИВАНИЙ',540,lt-.3,PINK,'#fff',42)}else{counter('$50 000',410,lt-3.6,140,'#3dff8a');pill('КАЖДЫЙ ДЕНЬ',550,lt-3.8,NV,'#fff',44)}}
  if(o.id==='ruin'){big(['«ИГРА РАЗРУШИЛА','МОЮ ЖИЗНЬ»'],400,lt,['#fff','#ff5a6e'])}
  if(o.id==='delete'){big(['ФЕВРАЛЬ 2014'],410,lt,['#fff']);if(lt>2.4)stamp('УДАЛИЛ САМ',lt-2.4,1180,'#ff2a3a');if(lt>3.6)pill('НА ПИКЕ СЛАВЫ',560,lt-3.6,PINK,'#fff',44)}
  if(o.id==='end'){big(['КАКОЙ У ТЕБЯ','РЕКОРД?'],400,lt,['#fff',YEL]);if(lt>2.0)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.0,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('КАК ДЕЛАЛИ FLAPPY BIRD',W/2,215);X.fillText('КАК ДЕЛАЛИ FLAPPY BIRD',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
