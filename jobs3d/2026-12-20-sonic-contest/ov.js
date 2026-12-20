function overlay(t){regroup();const o=OV,lt=o.lt;
  if(o.id==='hook'){if(lt<2.4)big(['ЕЖА ПРИДУМАЛИ','НА КОНКУРСЕ?!'],390,lt,['#fff',YEL]);else big(['ЧТОБЫ ПОБЕДИТЬ','МАРИО!'],390,lt-2.4,['#fff','#5ab0ff'])}
  if(o.id==='rival'){big(['У СЕГИ','НЕТ ГЕРОЯ'],390,lt,['#fff',YEL]);if(lt>1.9)pill('А У НИНТЕНДО — ЕСТЬ',630,lt-1.9,'#d8432a','#fff',42)}
  if(o.id==='contest'){big(['КОНКУРС','ПЕРСОНАЖЕЙ'],390,lt,['#fff',YEL]);if(lt>1.2)pill('РИСУЮТ ВСЕ ХУДОЖНИКИ',630,lt-1.2,NV,'#fff',40)}
  if(o.id==='cands'){const L=[[1.1,'КРОЛИК'],[2.1,'ХВАТАЕТ УШАМИ!'],[3.3,'БРОНЕНОСЕЦ'],[4.1,'СОБАКА'],[5.25,'УСАТЫЙ ТОЛСТЯК']];let cur=null;L.forEach(x=>{if(lt>=x[0])cur=x});
    big(['КАНДИДАТЫ'],420,lt,[YEL]);if(cur)pill(cur[1],560,lt-cur[0],cur[1]==='ХВАТАЕТ УШАМИ!'?PINK:NV,'#fff',44)}
  if(o.id==='winner'){big(['ПОБЕДИЛ ЁЖ'],420,lt,['#fff']);if(lt>1.3)pill('СВОРАЧИВАЕТСЯ В ШАР',550,lt-1.3,'#ff8a1a','#fff',42)}
  if(o.id==='color'){big(['СИНИЙ'],420,lt,['#5ab0ff']);if(lt>1.5)pill('КАК ЛОГОТИП СЕГИ',550,lt-1.5,'#2a6aff','#fff',42)}
  if(o.id==='villain'){big(['А ТОЛСТЯК','СТАЛ ЗЛОДЕЕМ'],390,lt,['#fff','#ff3d5a']);if(lt>2)stamp('ГЛАВНЫЙ ВРАГ',lt-2,1120)}
  if(o.id==='release'){big(['1991'],420,lt,[YEL]);if(lt>.7)pill('ИГРА СТАЛА ХИТОМ',550,lt-.7,GRN,'#fff',42)}
  if(o.id==='end'){big(['А КОГО','ВЫБРАЛ БЫ ТЫ?'],400,lt,['#fff',YEL]);if(lt>1.6)pill('ПИШИ В КОММЕНТАХ',1220,lt-1.6,PINK)}
  ovTail(t,lt,'КАК ПРИДУМАЛИ СОНИКА')}
