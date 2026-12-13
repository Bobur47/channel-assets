function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['POKEMON GO','БЫЛ ШУТКОЙ!'],390,lt,['#fff',YEL])}
  if(o.id==='map'){big(['2014 · 1 АПРЕЛЯ'],410,lt,[YEL]);if(lt>2.4)pill('ЛОВИ ПОКЕМОНОВ НА GOOGLE КАРТАХ',550,lt-2.4,NV,'#fff',36)}
  if(o.id==='laugh'){big(['ВСЕ','ПОСМЕЯЛИСЬ'],390,lt,['#fff',YEL])}
  if(o.id==='hanke'){big(['ДЖОН ХАНКЕ'],410,lt,[YEL]);if(lt>1.6)pill('СТУДИЯ NIANTIC ВНУТРИ GOOGLE',550,lt-1.6,NV,'#fff',36);if(lt>3.9)stamp('ВСЕРЬЁЗ',lt-3.9,1130,GRN)}
  if(o.id==='walk'){big(['УЖЕ БЫЛА','ИГРА'],390,lt,['#fff',YEL]);if(lt>1.6)pill('INGRESS: ХОДИ ПО ГОРОДУ',630,lt-1.6,NV,'#fff',38)}
  if(o.id==='release'){big(['2016'],410,lt,[YEL]);if(lt>2.1)pill('ВЕСЬ МИР ВЫШЕЛ НА УЛИЦЫ',550,lt-2.1,NV,'#fff',38)}
  if(o.id==='end'){big(['А ТЫ','ЛОВИЛ?'],400,lt,['#fff',YEL]);if(lt>2.1)pill('ПИШИ В КОММЕНТАХ',1220,lt-2.1,PINK)}
  ovTail(t,lt,'ИСТОРИЯ POKEMON GO')}
