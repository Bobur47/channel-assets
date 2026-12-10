function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='intro'){big(['ЗАКОПАЛИ','ИГРУ'],390,lt,['#fff',YEL]);if(lt>2.6)pill('~700 000 КАРТРИДЖЕЙ',630,lt-2.6,NV,'#fff',40)}
  if(o.id==='film'){big(['ИГРА','ПО ФИЛЬМУ'],390,lt,['#fff',YEL]);if(lt>1.2)pill('«ИНОПЛАНЕТЯНИН» · 1982',630,lt-1.2,PINK,'#fff',38)}
  if(o.id==='rush'){big(['5 НЕДЕЛЬ'],410,lt,[YEL]);if(lt>2.1)pill('ОБЫЧНО — ОКОЛО ГОДА',550,lt-2.1,NV,'#fff',40)}
  if(o.id==='flop'){big(['ПРОВАЛ'],410,lt,['#ff5a6e']);if(lt>1.0)pill('ПОЧТИ НИКТО НЕ КУПИЛ',550,lt-1.0,NV,'#fff',40)}
  if(o.id==='dump'){big(['НА СВАЛКУ'],410,lt,['#fff']);if(lt>1.0)pill('НЬЮ-МЕКСИКО · 1983',550,lt-1.0,'#ff7a2f','#fff',42)}
  if(o.id==='legend'){big(['30 ЛЕТ'],410,lt,[YEL]);if(lt>.8)pill('СЧИТАЛИ ЛЕГЕНДОЙ',550,lt-.8,NV,'#fff',42)}
  if(o.id==='dig'){big(['РАСКОПАЛИ'],410,lt,['#3dff8a']);if(lt>1.0)pill('2014 · ЭТО ПРАВДА',550,lt-1.0,NV,'#fff',42);if(lt>2.3)stamp('НАШЛИ!',lt-2.3,1180,'#ff2a3a')}
  if(o.id==='end'){big(['КУПИЛ БЫ','ТАКУЮ?'],400,lt,['#fff',YEL]);if(lt>1.8)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.8,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('ИСТОРИЯ ATARI',W/2,215);X.fillText('ИСТОРИЯ ATARI',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
