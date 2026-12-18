function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<2.3)big(['ЕЁ НИКТО','НЕ ЗАМЕТИЛ'],390,lt,['#fff','#ff5a6a']);else big(['А ПОТОМ —','ВЗРЫВ!'],390,lt-2.3,['#fff',YEL])}
  if(o.id==='studio'){big(['2018'],420,lt,[YEL]);if(lt>2.8)pill('СТУДИЯ ИЗ 3 ЧЕЛОВЕК',560,lt-2.8,NV,'#fff',42)}
  if(o.id==='empty'){big(['ИГРАЛИ','ЕДИНИЦЫ'],390,lt,['#fff','#ff5a6a']);if(lt>1.4)pill('НО ИГРУ ОБНОВЛЯЛИ',640,lt-1.4,NV,'#fff',40)}
  if(o.id==='stream'){big(['ЛЕТО 2020'],420,lt,['#fff']);if(lt>2)pill('СТРИМЕРЫ НА TWITCH',560,lt-2,'#7a3aff','#fff',42)}
  if(o.id==='boom'){const n=Math.floor(41900000*eo(cl((lt-.3)/2.2)));counter(n.toLocaleString('ru-RU'),420,lt,120,YEL);pill('СКАЧИВАНИЙ ЗА СЕНТЯБРЬ',560,lt-.4,PINK,'#fff',40)}
  if(o.id==='cancel'){big(['ЧАСТЬ 2?'],420,lt,['#fff']);if(lt>2.3)stamp('ОТМЕНЕНА',lt-2.3,1130)}
  if(o.id==='merge'){big(['ВСЁ НОВОЕ —','В ПЕРВУЮ'],390,lt,['#fff',YEL])}
  if(o.id==='end'){big(['А ТЫ','ИГРАЛ?'],400,lt,['#fff',YEL]);if(lt>1.9)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.9,PINK)}
  ovTail(t,lt,'КАК ВЗЛЕТЕЛА AMONG US')}
