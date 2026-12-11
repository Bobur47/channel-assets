function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function overlay(t){const o=OV,lt=o.lt;
  if(o.id==='hook'){big(['КОМБО —','ЭТО БАГ'],390,lt,['#fff',YEL]);if(HITS>1)pill(Math.min(HITS,8)+' УДАРОВ!',630,lt,'#ff3d5a','#fff',46)}
  if(o.id==='year'){big(['STREET','FIGHTER II'],390,lt,['#fff',YEL]);if(lt>.8)pill('1991 · CAPCOM',630,lt-.8,NV,'#fff',42)}
  if(o.id==='test'){big(['ТЕСТ БОНУС-','УРОВНЯ'],390,lt,['#fff',YEL]);if(lt>.6)pill('ПРОДЮСЕР НОРИТАКА ФУНАМИЗУ',630,lt-.6,NV,'#fff',34);if(lt>3.3)pill('РАЗБЕЙ МАШИНУ',720,lt-3.3,PINK,'#fff',40)}
  if(o.id==='cancel'){big(['УДАР ОТМЕНЯЕТ','УДАР'],390,lt,['#fff',YEL]);if(lt>.8)pill('УДАР ЗА УДАРОМ',630,lt-.8,'#ff3d5a','#fff',44);if(lt>4.4)pill('ЗАЩИТИТЬСЯ НЕЛЬЗЯ',720,lt-4.4,NV,'#fff',40)}
  if(o.id==='decide'){big(['СЛИШКОМ','СЛОЖНО'],390,lt,['#fff','#ff5a6e']);if(lt>2.5)pill('«ИГРОКИ НЕ НАЙДУТ»',630,lt-2.5,NV,'#fff',42)}
  if(o.id==='keep'){big(['ОСТАВИЛИ'],410,lt,['#3dff8a']);stamp('ОК',lt,1180,'#3dff8a')}
  if(o.id==='found'){big(['НАШЛИ','СРАЗУ!'],390,lt,['#fff',YEL]);if(lt>1.6)pill('ГЛАВНАЯ ФИШКА ФАЙТИНГОВ',630,lt-1.6,'#ff3d5a','#fff',38)}
  if(o.id==='end'){big(['ТВОЁ ЛЮБИМОЕ','КОМБО?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'ИСТОРИЯ STREET FIGHTER II')}
