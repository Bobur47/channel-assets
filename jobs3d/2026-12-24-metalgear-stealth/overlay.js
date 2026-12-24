function ovTail(t,lt,head){X.fillStyle='rgba(20,35,92,.5)';X.beginPath();X.roundRect(140,150,800,10,5);X.fill();X.fillStyle=YEL;X.beginPath();X.roundRect(140,150,800*cl(t/END),10,5);X.fill();
  X.font='700 34px U';X.fillStyle='#fff';X.textAlign='center';X.textBaseline='middle';X.lineWidth=7;X.strokeStyle=NV;X.strokeText(head,W/2,215);X.fillText(head,W/2,215);
  captions(t);if(lt<.07){X.fillStyle=`rgba(255,255,255,${.55*(1-lt/.07)})`;X.fillRect(0,0,W,H)}}
function regroup(){if(window._rg||!GROUPS.length)return;window._rg=1;const all=GROUPS.flat();const out=[];let g=[];all.forEach((w,i)=>{const p=all[i-1];const gap=p?w.s-(p.s+p.d):0;const len=g.reduce((a,x)=>a+x.w.length+1,0)+w.w.length;if(g.length&&(g.length>=3||gap>.22||len>19)){out.push(g);g=[]}g.push(w)});if(g.length)out.push(g);GROUPS=out;}
function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<1.7)big(['СТЕЛС','ПРИДУМАЛИ…'],390,lt,['#fff',YEL]);else big(['ИЗ-ЗА СЛАБОГО','КОМПЬЮТЕРА?!'],390,lt-1.7,['#fff',PINK])}
  if(o.id==='year'){counter('1987',420,lt,170,YEL);pill('КОНАМИ, ЯПОНИЯ',600,lt-.5,NV,'#fff',44)}
  if(o.id==='task'){big(['ХИДЭО КОДЗИМА','ПОЛУЧИЛ ЗАДАНИЕ'],390,lt,['#fff',YEL]);if(lt>1.8)pill('СДЕЛАТЬ ВОЕННУЮ ИГРУ',630,lt-1.8,PINK,'#fff',42)}
  if(o.id==='lag'){if(lt<2.2)big(['МНОГО ВРАГОВ','И ПУЛЬ…'],390,lt,['#fff','#ff9a5a']);else big(['ВСЁ МИГАЕТ','И ТОРМОЗИТ'],390,lt-2.2,['#fff','#ff3d5a'])}
  if(o.id==='idea'){big(['ФИЛЬМ','«БОЛЬШОЙ ПОБЕГ»'],390,lt,['#fff',YEL])}
  if(o.id==='hide'){big(['НЕ ВОЮЙ —','ПРЯЧЬСЯ!'],390,lt,['#fff','#3dff8a'])}
  if(o.id==='genre'){big(['МЕТАЛ ГИР','1987'],390,lt,['#fff',YEL]);if(lt>1.4)pill('РОДИЛСЯ ЖАНР СТЕЛС',630,lt-1.4,PINK,'#fff',44)}
  if(o.id==='end'){big(['ПРЯТАТЬСЯ ИЛИ','НАПРОЛОМ?'],400,lt,['#fff',YEL]);if(lt>1.2)pill('ПИШИ В КОММЕНТАХ',1560,lt-1.2,PINK)}
  ovTail(t,lt,'КАК ПОЯВИЛСЯ СТЕЛС')}
