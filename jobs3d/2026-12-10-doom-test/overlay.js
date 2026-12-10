function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['DOOM НА ТЕСТЕ','НА БЕРЕМЕННОСТЬ'],390,lt,['#fff',YEL]);if(lt>1.2)stamp('ПРАВДА',lt-1.2,1180,'#ff2a3a')}
  if(o.id==='joke'){big(['DOOM','ВЕЗДЕ'],390,lt,['#fff','#ff5a3a']);const L=[['КАЛЬКУЛЯТОР',3.28],['БАНКОМАТ',4.30],['ХОЛОДИЛЬНИК',5.49]];let n=0;L.forEach(([s,a])=>{if(lt>a)n++});if(n)pill(L[n-1][0],630,lt-L[n-1][1],NV,'#fff',44)}
  if(o.id==='teardown'){big(['РАЗОБРАЛ','ТЕСТ'],390,lt,['#fff',YEL]);if(lt>.6)pill('2020 · ЭНТУЗИАСТ FOONE',630,lt-.6,PINK,'#fff',38)}
  if(o.id==='swap'){big(['ВСЁ','ЗАМЕНИЛ'],390,lt,['#fff',YEL]);if(lt>1.2&&lt<4.2)pill('НОВЫЙ ЭКРАН + ЧИП',630,lt-1.2,NV,'#fff',42);if(lt>4.4)pill('ОТ ТЕСТА — ТОЛЬКО КОРПУС',630,lt-4.4,'#ff3d5a','#fff',38)}
  if(o.id==='pixels'){big(['128 × 32'],410,lt,[YEL]);if(lt>1.0)pill('ВСЕГО 4096 ПИКСЕЛЕЙ',550,lt-1.0,NV,'#fff',42)}
  if(o.id==='end'){big(['А ТЫ НА ЧЁМ','ЗАПУСТИШЬ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText('ИСТОРИЯ DOOM',W/2,215);X.fillText('ИСТОРИЯ DOOM',W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
