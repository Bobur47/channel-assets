from toon import *

TAG = 'FINAL FANTASY'
END_HOLD = 1.0
KEY = {'ФАЙНАЛ', 'ФЭНТЕЗИ', 'ПОСЛЕДНЕЙ', 'РАЗОРЯЛАСЬ', 'МИФ', 'ПОСЛЕДНЯЯ', 'СКВЭР', 'ФАЙТИНГ', 'БОЕВАЯ', 'НАСТОЛЬНОЙ',
       'МЕНЯТЬ', 'ЭФ', 'ЛЮБОЕ', 'КОРОТКО', 'САКАГУТИ', 'УЙДЁТ', 'УНИВЕРСИТЕТ', 'ХИТ', 'КОНЕЦ', 'ХИТОМ', 'ПЯТНАДЦАТИ',
       'ЧАСТЕЙ', 'ПИШИ', 'ПРОВАЛИТСЯ'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 6, 'sinking'), (0, 10, 'myth', {'shake': 1}),
    (1, 0, 'hero_shock', {'shake': 1}),
    (2, 0, 'card', {'nocap': 1}), (2, 5, 'team'), (2, 9, 'rpg'),
    (3, 0, 'hero_idea'), (3, 4, 'doc_fight'),
    (4, 0, 'boardgame'), (4, 8, 'stamp_taken', {'shake': 1}),
    (5, 0, 'boss_talk'), (5, 5, 'ff_letters', {'shake': 1}),
    (6, 0, 'final_word'), (6, 4, 'hero_worry'), (6, 11, 'university'),
    (7, 0, 'hero_choice', {'shake': 1}),
    (8, 0, 'tv_hit', {'shake': 1}), (8, 3, 'parts'),
    (9, 0, 'poll', {'nocap': 1}),
]

CRYS = (0.45, 0.85, 1.0); SILV = (0.80, 0.84, 0.90)

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def crystal(c, x, y, s, t=0.0, col=CRYS):
    c.save(); c.translate(x, y + math.sin(t * 2.5) * 14); c.scale(s, s)
    for i in range(6):
        a = t * 0.8 + i * math.pi / 3; c.move_to(0, 0); c.line_to(math.cos(a) * 260, math.sin(a) * 260)
        c.set_source_rgba(*col, 0.18); c.set_line_width(40); c.stroke()
    c.move_to(0, -170); c.line_to(80, -40); c.line_to(55, 140); c.line_to(0, 190); c.line_to(-55, 140); c.line_to(-80, -40); c.close_path()
    fs(c, col, 9)
    c.move_to(0, -170); c.line_to(-20, 0); c.line_to(0, 190); c.set_source_rgba(1, 1, 1, 0.55); c.set_line_width(8); c.stroke()
    c.restore()

def sword(c, x, y, s, rot=0.0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.move_to(-26, -60); c.line_to(-26, -420); c.line_to(0, -480); c.line_to(26, -420); c.line_to(26, -60); c.close_path(); fs(c, SILV, 8)
    rr(c, -110, -70, 220, 44, 14); fs(c, YEL, 8)
    rr(c, -20, -30, 40, 140, 10); fs(c, (0.45, 0.25, 0.15), 7)
    c.arc(0, 125, 26, 0, 7); fs(c, YEL, 6)
    c.restore()

def potion(c, x, y, s, col=(0.35, 0.85, 0.45)):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -30, -150, 60, 70, 10); fs(c, (0.85, 0.85, 0.9), 7)
    rr(c, -40, -170, 80, 30, 8); fs(c, (0.55, 0.35, 0.2), 6)
    c.arc(0, 0, 100, 0, 7); fs(c, (0.9, 0.95, 1.0), 8)
    c.arc(0, 15, 82, 0.15, math.pi - 0.15); c.close_path(); c.set_source_rgb(*col); c.fill()
    c.restore()

def bigF(c, x, y, size, q, col=YEL, rot=0.0):
    if q <= 0: return
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(q, q)
    text(c, 'F', 0, 0, size, col, outline=24); c.restore()

def photo_ff(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); crystal(c, -20, -200, 0.75); sword(c, 90, -40, 0.55, 0.35); c.restore()

def ship(c, x, y, s, tilt, t):
    c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s)
    c.move_to(-320, -40); c.line_to(320, -40); c.line_to(230, 110); c.line_to(-230, 110); c.close_path(); fs(c, (0.62, 0.38, 0.22), 10)
    rr(c, -200, -200, 300, 160, 14); fs(c, (0.95, 0.92, 0.85), 9)
    text(c, 'СТУДИЯ', -50, -120, 54, OUTL, outline=0)
    c.restore()

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_ff, 'ПОЧЕМУ «ПОСЛЕДНЯЯ»?', '1987', 'ГОД', 'СРОЧНО',
           'ТАЙНА НАЗВАНИЯ РАСКРЫТА', 'ФАЙНАЛ ФЭНТЕЗИ  •  «ПОСЛЕДНЯЯ ФАНТАЗИЯ»  •  СОЗДАТЕЛЬ ВСЁ ОБЪЯСНИЛ  •  ')
    elif name == 'sinking':
        grad(c, (0.35, 0.55, 0.80), (0.70, 0.82, 0.95), W, H)
        sink = eo(cl(lt / max(d, 0.6)))
        ship(c, W / 2, 1050 + sink * 160, 1.3, 0.05 + sink * 0.2, t)
        for k in range(4):
            c.rectangle(0, 1200 + k * 40 + math.sin(t * 3 + k) * 14, W, 800); c.set_source_rgba(0.15, 0.40, 0.70, 0.35); c.fill()
        text(c, '$', 300 + math.sin(t * 5) * 20, 700 - (lt * 300 % 300), 120, GREEN, outline=12)
        text(c, '$', 800, 650 - ((lt * 300 + 150) % 300), 100, GREEN, outline=12)
        pill(c, 'СТУДИЯ ТОНЕТ?', W / 2, 330, 80, lt, WHITE, OUTL, -0.03)
    elif name == 'myth':
        paint_bg(c, 'rays')
        text(c, 'ЭТО', W / 2, 640, 120, WHITE, outline=16)
        stampbox(c, 'МИФ', W / 2, 900, 260, lt / 0.4, RED, -0.12)
        mascot(c, 820, 1800, 0.7, t)
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
        text(c, '?', 850, 420 + math.sin(t * 5) * 10, 220, YEL, outline=18)
    elif name == 'card':
        card_full(c, 'ЯПОНИЯ', '1987', lt, t)
    elif name == 'team':
        paint_bg(c, 'office')
        sts = [DEV, GIRL, DEV2, DEV3]
        for i in range(4):
            q = ebk(cl((lt - i * 0.1) * 3))
            if q > 0: toon(c, 170 + i * 250, 1880, 0.62 * q + 0.01, sts[i], 'happy', t + i)
        pill(c, 'МАЛЕНЬКАЯ КОМАНДА', W / 2, 330, 70, lt, YEL, OUTL, 0.02)
        pill(c, 'СКВЭР', W / 2, 470, 60, cl(lt - 0.2), WHITE, OUTL, -0.03)
    elif name == 'rpg':
        paint_bg(c, 'rays')
        sword(c, 330, 1200, 1.3 * ebk(cl(lt * 2.5)) + 0.01, -0.3)
        crystal(c, 730, 820, 1.1 * ebk(cl((lt - 0.15) * 2.5)) + 0.01, t)
        potion(c, 780, 1350, 0.9 * ebk(cl((lt - 0.3) * 2.5)) + 0.01)
        pill(c, 'РОЛЕВАЯ ИГРА', W / 2, 330, 84, lt, YEL, OUTL, 0.03)
    elif name == 'hero_idea':
        paint_bg(c, 'office', 1.15); bust(c, DEV, 'happy', t, sp('M'), arms=(2.5, -0.2))
        sword(c, 840, 640, 0.9 * ebk(cl(lt * 2.5)) + 0.01, 0.35)
    elif name == 'doc_fight':
        paint_bg(c, 'office', 1.05)
        paper(c, W / 2, 780, 640, ['', 'ФАЙТИНГ', 'ФЭНТЕЗИ', '«БОЕВАЯ', 'ФАНТАЗИЯ»'], -0.03, 'НАЗВАНИЕ')
        stampbox(c, 'ИДЕЯ №1', W / 2, 1060, 90, (lt - 0.2) / 0.5, GREEN, -0.08)
    elif name == 'boardgame':
        paint_bg(c, 'home', 1.1)
        c.save(); c.translate(W / 2, 900); c.rotate(-0.05)
        rr(c, -380, -300, 760, 600, 24); fs(c, (0.25, 0.45, 0.30), 12)
        for i in range(5):
            for j in range(4):
                rr(c, -330 + i * 135, -250 + j * 130, 120, 115, 10); c.set_source_rgb(*((0.95, 0.9, 0.75) if (i + j) % 2 else (0.80, 0.70, 0.50))); c.fill()
        for k, cc in enumerate((RED, (0.3, 0.5, 0.95), YEL)):
            c.arc(-250 + k * 200, -170 + k * 130, 38, 0, 7); fs(c, cc, 7)
        c.restore()
        c.save(); c.translate(820, 1300); c.rotate(t * 2)
        rr(c, -70, -70, 140, 140, 22); fs(c, WHITE, 9)
        for (dx, dy) in ((-35, -35), (35, 35), (0, 0)):
            c.arc(dx, dy, 13, 0, 7); c.set_source_rgb(*OUTL); c.fill()
        c.restore()
        pill(c, 'НАСТОЛЬНАЯ ИГРА', W / 2, 330, 76, lt, YEL, OUTL, -0.02)
        pill(c, 'ТАКОЕ ИМЯ УЖЕ ЕСТЬ', W / 2, 1560, 64, cl(lt - 0.3), WHITE, OUTL, 0.03)
    elif name == 'stamp_taken':
        paint_bg(c, 'office', 1.2)
        paper(c, W / 2, 780, 640, ['', 'ФАЙТИНГ', 'ФЭНТЕЗИ', '', ''], 0.03, 'НАЗВАНИЕ')
        stampbox(c, 'ЗАНЯТО', W / 2, 820, 150, lt / 0.4, RED, -0.15)
    elif name == 'boss_talk':
        paint_bg(c, 'boss', 1.1); bust(c, BOSS, 'smug', t, sp('D'), arms=(2.3, -0.3))
        bigF(c, 860, 430, 260, ebk(cl(lt * 2.5)), YEL, 0.12)
        pill(c, 'НАЧАЛЬНИК', W / 2, 300, 58, lt, WHITE, OUTL, -0.02)
    elif name == 'ff_letters':
        paint_bg(c, 'rays')
        bigF(c, W / 2 - 210, 820, 560, ebk(cl(lt * 3)), YEL, -0.06)
        bigF(c, W / 2 + 210, 820, 560, ebk(cl((lt - 0.2) * 3)), YEL, 0.06)
        pill(c, '«ЭФУ-ЭФУ»', W / 2, 1180, 80, cl(lt - 0.35), WHITE, OUTL, -0.03)
        mascot(c, 860, 1800, 0.6, t)
    elif name == 'final_word':
        paint_bg(c, 'boss', 1.05)
        paper(c, W / 2, 780, 640, ['', 'ФАЙНАЛ', 'ФЭНТЕЗИ', '', '= ФФ'], -0.02, 'НАЗВАНИЕ')
        stampbox(c, 'ПОДХОДИТ', W / 2, 1060, 100, (lt - 0.2) / 0.5, GREEN, -0.08)
        mascot(c, 900, 1820, 0.55, t)
    elif name == 'hero_worry':
        paint_bg(c, 'office', 1.15); bust(c, DEV, 'worry', t, False, look=(0.4, -0.3))
        pill(c, 'ЕСЛИ ПРОВАЛ...', W / 2, 330, 76, lt, RED, WHITE, -0.03)
        for i in range(3):
            c.arc(860 + i * 30, 470 - i * 60, 14 + i * 8, 0, 7); c.set_source_rgba(0.6, 0.85, 1.0, 0.9); c.fill()
    elif name == 'university':
        grad(c, (0.70, 0.85, 0.98), (0.95, 0.95, 0.88), W, H)
        c.move_to(170, 700); c.line_to(W / 2, 470); c.line_to(W - 170, 700); c.close_path(); fs(c, (0.85, 0.80, 0.72), 10)
        c.rectangle(200, 700, W - 400, 620); fs(c, (0.93, 0.90, 0.82), 10)
        for i in range(5):
            c.rectangle(250 + i * 130, 760, 60, 500); fs(c, WHITE, 7)
        text(c, 'УНИВЕРСИТЕТ', W / 2, 640, 58, OUTL, outline=0)
        toon(c, W / 2 + 180 - lt * 120, 1880, 0.7, DEV, 'sad', t, walk=t * 6, flip=-1)
        box(c, W / 2 - 60 - lt * 120, 1500, 0.7, 'ВЕЩИ')
        pill(c, 'ПЛАН Б', W / 2, 330, 80, lt, YEL, OUTL, 0.03)
    elif name == 'hero_choice':
        paint_bg(c, 'office', 1.2); bust(c, DEV, 'angry', t, sp('M'), arms=(2.5, -2.5))
        pill(c, 'ХИТ', 270, 430, 90, lt, GREEN, WHITE, -0.08)
        pill(c, 'КОНЕЦ', 810, 430, 90, cl(lt - 0.25), RED, WHITE, 0.08)
    elif name == 'tv_hit':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_ff, 'ФАЙНАЛ ФЭНТЕЗИ', 'ХИТ', '', 'НОВИНКА', 'ИГРА ПРОДАЁТСЯ НА УРА',
           'ПОСЛЕДНЯЯ ФАНТАЗИЯ НЕ СТАЛА ПОСЛЕДНЕЙ  •  КОМАНДА ПРОДОЛЖАЕТ  •  ', red_lower=False)
    elif name == 'parts':
        paint_bg(c, 'stage')
        q = eo(cl(lt / max(d * 0.7, 0.3)))
        n = int(1 + 14 * q)
        text(c, 'ЧАСТЕЙ', W / 2, 330, 80, WHITE, outline=12)
        text(c, ('15+' if n >= 15 else str(n)), W / 2, 560, 240, YEL, outline=18)
        m = min(15, n)
        for i in range(m):
            x = 150 + (i % 5) * 195; y = 840 + (i // 5) * 165
            box(c, x, y, 0.75, str(i + 1))
        mascot(c, 270, 1880, 0.6, t); toon(c, 820, 1890, 0.45, DEV, 'happy', t, arms=(2.6, -2.6))
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 330, 0.5, DEV, 'happy', t, arms=(2.6, -2.6)); bigF(c, 120, -130, 120, 1.0)
        def o2(c):
            toon(c, -40, 330, 0.5, DEV, 'worry', t); crystal(c, 120, -120, 0.35, t)
        poll(c, 'А ТЫ БЫ НАЗВАЛ', 'ПОСЛЕДНЕЙ?', [('1. ДА, РИСКНУ', o1), ('2. НИ ЗА ЧТО', o2)], lt / 1.5, t)
