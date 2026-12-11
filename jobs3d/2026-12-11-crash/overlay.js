function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['НЕ ВЛЕЗАЛ','В КОНСОЛЬ'],390,lt,['#fff',YEL]);if(lt>2.4)stamp('ОБМАНУЛИ!',lt-2.4,1180,'#ff2a3a')}
  if(o.id==='ram'){big(['2 МБ'],410,lt,[YEL]);if(lt>.6&&lt<2.8)pill('ВСЯ ПАМЯТЬ КОНСОЛИ',550,lt-.6,NV,'#fff',40);if(lt>2.8)pill('УРОВНИ — В ДЕСЯТКИ РАЗ БОЛЬШЕ',550,lt-2.8,PINK,'#fff',34)}
  if(o.id==='dev'){big(['ХИТРОСТЬ'],410,lt,[YEL]);if(lt>.4)pill('ЭНДИ ГЭВИН · NAUGHTY DOG',550,lt-.4,NV,'#fff',38)}
  if(o.id==='stream'){big(['ГРУЗИМ','НА БЕГУ'],390,lt,['#fff',YEL]);if(lt>.8&&lt<3.2)pill('КУСОЧКИ УРОВНЯ С ДИСКА',630,lt-.8,NV,'#fff',38);if(lt>3.2)pill('3 КУСКА В СЕКУНДУ',630,lt-3.2,PINK,'#fff',42)}
  if(o.id==='sony'){big(['ДИСКОВОД','НЕ ВЫДЕРЖИТ?'],390,lt,['#fff','#ff5a3a']);if(lt>1.2)pill('ДИСК ЧИТАЛСЯ БЕЗ ОСТАНОВКИ',1180,lt-1.2,NV,'#fff',36)}
  if(o.id==='bytes'){big(['ЖМЁМ КОД'],410,lt,['#fff']);const L=['−200 БАЙТ','−125 БАЙТ','−50 БАЙТ','−8 БАЙТ'];const ph=Math.min(3,Math.floor(lt/.75));if(lt<2.9)pill(L[ph],550,lt-ph*.75,NV,'#fff',44);
    if(lt>2.9){counter('4 БАЙТА',560,lt-2.9,130,YEL);stamp('СВОБОДНО!',lt-3.2,1180,GRN)}}
  if(o.id==='end'){big(['А ТЫ','ЗНАЛ?'],400,lt,['#fff',YEL]);if(lt>2.6)pill('ПИШИ В КОММЕНТАХ',640,lt-2.6,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('КАК ДЕЛАЛИ CRASH BANDICOOT',W/2,215);X.fillText('КАК ДЕЛАЛИ CRASH BANDICOOT',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
