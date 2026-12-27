from toon import *

TAG = 'ASSASSIN\'S CREED'
END_HOLD = 1.0
KEY = {'АССАСИН', 'КРИД', 'ПРИНЦА', 'ПЕРСИИ', 'СЕМЬ', 'ТАЙНЫМ', 'ОРДЕНОМ', 'АССАСИНОВ', 'СКУЧНО', 'ТЕЛОХРАНИТЕЛЕМ',
       'ПРИНЦ', 'НЕ', 'ПОЙДЁТ', 'НОВУЮ', 'СЕРИЮ', 'СЕДЬМОМ', 'СТА', 'ДЕВЯНОСТА', 'МИЛЛИОНАМИ', 'ПИШИ', 'ИДЕИ', 'ЮБИСОФТ'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 1, 'hero_shock', {'shake': 1}),
    (1, 0, 'card', {'nocap': 1}), (1, 5, 'studio'), (1, 9, 'consoles'),
    (2, 0, 'seven'), (2, 3, 'books'),
    (3, 0, 'hero_crown'), (3, 4, 'bored', {'shake': 1}), (3, 5, 'bodyguard'),
    (4, 0, 'doc'), (4, 5, 'notprince'),
    (5, 0, 'boss_angry', {'shake': 1}), (5, 7, 'stamp_no', {'shake': 1}),
    (6, 0, 'hero_worry'), (6, 5, 'new_series'),
    (7, 0, 'tv_hit', {'shake': 1}), (7, 7, 'team'), (7, 13, 'sold', {'shake': 1}),
    (8, 0, 'poll', {'nocap': 1}),
]

GOLD = (1.0, 0.78, 0.15); SAND = (0.93, 0.78, 0.55); CLOAK = (0.30, 0.30, 0.36)
PRINCE = dict(jacket=(0.55, 0.20, 0.60), pants=(0.85, 0.80, 0.70), hat='bald', hair=(0.20, 0.12, 0.08))
GUARD = dict(jacket=CLOAK, pants=(0.20, 0.20, 0.24), hat='beanie', hatc=(0.25, 0.25, 0.30), hair=(0.20, 0.12, 0.08))

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def crown(c, x, y, s, rot=0.0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.move_to(-120, 60); c.line_to(-140, -70); c.line_to(-60, 0); c.line_to(0, -100); c.line_to(60, 0); c.line_to(140, -70); c.line_to(120, 60); c.close_path()
    fs(c, GOLD, 9)
    for xx, cc in ((-60, RED), (0, (0.2, 0.5, 0.9)), (60, RED)):
        c.arc(xx, 30, 14, 0, 7); fs(c, cc, 5)
    c.restore()

def shield(c, x, y, s, rot=0.0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.move_to(0, -140); c.curve_to(70, -110, 110, -110, 120, -110); c.curve_to(120, 20, 80, 100, 0, 150)
    c.curve_to(-80, 100, -120, 20, -120, -110); c.curve_to(-110, -110, -70, -110, 0, -140); c.close_path()
    fs(c, (0.25, 0.55, 0.85), 10)
    c.move_to(0, -90); c.line_to(0, 100); c.move_to(-70, -20); c.line_to(70, -20); c.set_source_rgb(*WHITE); c.set_line_width(18); c.stroke()
    c.restore()

def gamepad(c, x, y, s, rot=0.0, col=(0.20, 0.20, 0.24)):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.move_to(-200, -60); c.curve_to(-120, -110, 120, -110, 200, -60); c.curve_to(260, 40, 250, 140, 190, 140)
    c.curve_to(140, 140, 120, 60, 60, 60); c.line_to(-60, 60); c.curve_to(-120, 60, -140, 140, -190, 140)
    c.curve_to(-250, 140, -260, 40, -200, -60); c.close_path(); fs(c, col, 10)
    c.rectangle(-150, -20, 70, 22); c.rectangle(-126, -44, 22, 70); c.set_source_rgb(0.6, 0.6, 0.65); c.fill()
    for (bx, by, bc) in ((120, -30, GREEN), (160, 0, RED), (80, 0, YEL), (120, 30, (0.3, 0.5, 0.95))):
        c.arc(bx, by, 16, 0, 7); fs(c, bc, 5)
    c.restore()

def book(c, x, y, s, rot=0.0, title=''):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    rr(c, -230, -160, 460, 320, 16); fs(c, (0.55, 0.20, 0.16), 10)
    rr(c, -215, -145, 215, 290, 8); fs(c, (1, 0.97, 0.88), 6)
    rr(c, 0, -145, 215, 290, 8); fs(c, (1, 0.97, 0.88), 6)
    for i in range(5):
        for sg in (-1, 1):
            c.move_to(sg * 30 if sg > 0 else -190, -100 + i * 50); c.line_to(190 if sg > 0 else -30, -100 + i * 50)
            c.set_source_rgba(*OUTL, 0.25); c.set_line_width(9); c.stroke()
    if title: text(c, title, 0, -210, 54, WHITE, outline=10)
    c.restore()

def roofs(c, t):
    grad(c, (0.98, 0.70, 0.42), (0.99, 0.88, 0.62), W, H)
    c.arc(780, 520, 150, 0, 7); c.set_source_rgba(1, 1, 0.85, 0.8); c.fill()
    for k in range(7):
        bx = -60 + k * 180; bh = 500 + (k * 137) % 300
        c.rectangle(bx, 1500 - bh, 170, bh + 500); c.set_source_rgb(*mix(SAND, (0.75, 0.55, 0.38), (k % 3) / 3)); c.fill()
        if k % 3 == 1:
            c.arc(bx + 85, 1500 - bh, 85, math.pi, 0); c.set_source_rgb(0.30, 0.60, 0.65); c.fill()
        for j in range(3):
            rr(c, bx + 55, 1560 - bh + j * 140, 60, 80, 30); c.set_source_rgb(0.35, 0.25, 0.20); c.fill()

def photo_ac(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); crown(c, -40, -210, 0.8, -0.2); shield(c, 70, -150, 0.6, 0.15); c.restore()

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_ac, 'ПРИНЦ ИЛИ АССАСИН?', '2007', 'ГОД', 'СРОЧНО',
           'ХИТ НАЧИНАЛСЯ КАК ДРУГАЯ ИГРА', 'СНАЧАЛА — «ПРИНЦ ПЕРСИИ: АССАСИН»  •  ИГРАЛИ ЗА ТЕЛОХРАНИТЕЛЯ  •  ')
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
    elif name == 'card':
        card_full(c, 'ПОСЛЕ ХИТА', '2004', lt, t)
    elif name == 'studio':
        paint_bg(c, 'office')
        toon(c, 270, 1880, 0.95, BOSS, 'smug', t, arms=(1.4, -0.2))
        toon(c, 810, 1880, 0.95, DEV, 'happy', t, look=(-0.6, 0))
        paper(c, 540, 620, 420, ['НОВАЯ ЧАСТЬ', '«ПРИНЦА', 'ПЕРСИИ»'], 0.04 * math.sin(t), 'ЗАДАНИЕ')
        pill(c, 'ЮБИСОФТ • МОНРЕАЛЬ', W / 2, 260, 58, lt, WHITE, OUTL, -0.02)
    elif name == 'consoles':
        paint_bg(c, 'rays')
        for i, sg in enumerate((-1, 1)):
            q = ebk(cl((lt - i * 0.15) * 2.5))
            if q > 0:
                c.save(); c.translate(W / 2 + sg * 240, 820); c.scale(q, q)
                rr(c, -200, -260, 400, 360, 30); fs(c, (0.16, 0.16, 0.20) if i == 0 else (0.92, 0.92, 0.95), 10)
                c.arc(0, -80, 70, 0, 7); fs(c, GREEN if i else (0.3, 0.5, 0.95), 7)
                c.restore()
        gamepad(c, W / 2, 1180, 1.0 * ebk(cl((lt - 0.3) * 2)) + 0.01, math.sin(t * 3) * 0.08)
        pill(c, 'НОВЫЕ ПРИСТАВКИ', W / 2, 330, 80, lt, YEL, OUTL, 0.03)
    elif name == 'seven':
        paint_bg(c, 'office', 1.05)
        n = min(7, 1 + int(lt * 14))
        sts = [DEV, GIRL, DEV2, DEV3, DEV, GIRL, DEV2]
        for i in range(n):
            x = 150 + (i % 4) * 260; y = 1080 + (i // 4) * 770
            toon(c, x + (130 if i >= 4 else 0), y, 0.55, sts[i], 'happy', t + i)
        text(c, str(n), W / 2, 300, 220, YEL, outline=18)
        text(c, 'ЧЕЛОВЕК', W / 2, 470, 80, WHITE, outline=14)
    elif name == 'books':
        paint_bg(c, 'home', 1.15)
        bust(c, DEV, 'norm', t, False, head_y=700, look=(0, 0.6))
        book(c, W / 2, 1620, 1.15, 0.03 * math.sin(t * 2))
        pill(c, 'ТАЙНЫЙ ОРДЕН', W / 2, 300, 80, lt, YEL, OUTL, -0.03)
        mascot(c, 900, 1880, 0.55, t)
    elif name == 'hero_crown':
        paint_bg(c, 'office', 1.15); bust(c, DEV, 'smug', t, sp('M'), arms=(2.4, -0.3))
        crown(c, 820, 420, 0.9 * ebk(cl(lt * 2.5)) + 0.01, 0.15)
        for i in range(3):
            text(c, 'Z', 960 + i * 40, 330 - i * 70 - (t * 40 % 40), 60 + i * 15, WHITE, outline=10)
    elif name == 'bored':
        paint_bg(c, 'office', 1.25); bust(c, DEV, 'sad', t, sp('M'), arms=(0.6, -0.6))
        stampbox(c, 'СКУЧНО', W / 2, 520, 130, lt / 0.4, RED, -0.12)
    elif name == 'bodyguard':
        paint_bg(c, 'office', 1.1); bust(c, DEV, 'happy', t, sp('M'), arms=(2.5, -0.2))
        shield(c, 830, 440, 1.0 * ebk(cl(lt * 2.5)) + 0.01, 0.12)
        pill(c, 'ТЕЛОХРАНИТЕЛЬ', W / 2, 1120, 80, cl((lt - 0.3) * 2), YEL, OUTL, -0.03)
    elif name == 'doc':
        paint_bg(c, 'boss')
        paper(c, W / 2, 760, 640, ['', 'ПРИНЦ ПЕРСИИ:', 'АССАСИН', '', ''], -0.03, 'ПРОЕКТ')
        stampbox(c, 'РАБОЧЕЕ НАЗВАНИЕ', W / 2, 1150, 70, (lt - 0.3) / 0.5, RED, -0.08)
    elif name == 'notprince':
        roofs(c, t)
        toon(c, 330, 1800, 0.9, PRINCE, 'smug', t)
        crown(c, 330, 1000 + math.sin(t * 3) * 6, 0.55)
        toon(c, 760, 1800, 0.9, GUARD, 'norm', t, look=(-0.5, 0), arms=(1.0, -0.3))
        shield(c, 900, 1450, 0.6, 0.1)
        pill(c, 'НЕ ТЫ', 330, 760, 60, lt, WHITE, OUTL, -0.05)
        pill(c, 'ТЫ', 760, 760, 80, cl(lt - 0.25), YEL, OUTL, 0.05)
        mascot(c, 560, 1880, 0.45, t)
    elif name == 'boss_angry':
        paint_bg(c, 'boss', 1.1); bust(c, BOSS, 'angry', t, sp('D'), arms=(2.3, -2.3))
        pill(c, 'НАЧАЛЬСТВО', W / 2, 300, 58, lt, WHITE, OUTL, -0.02)
    elif name == 'stamp_no':
        paint_bg(c, 'boss', 1.2)
        paper(c, W / 2, 760, 640, ['', 'ПРИНЦ ПЕРСИИ:', 'АССАСИН', '', ''], 0.03, 'ПРОЕКТ')
        stampbox(c, 'НЕ ПОЙДЁТ', W / 2, 820, 130, lt / 0.4, RED, -0.15)
    elif name == 'hero_worry':
        paint_bg(c, 'office', 1.15); bust(c, DEV, 'worry', t, False, look=(0.4, -0.3))
        c.save(); c.translate(820, 420); k = ebk(cl(lt * 2.5)); c.scale(k, k)
        c.arc(0, 0, 90, 0, 7); fs(c, YEL, 9); rr(c, -35, 80, 70, 50, 8); fs(c, (0.7, 0.7, 0.75), 7)
        c.restore()
    elif name == 'new_series':
        paint_bg(c, 'office', 1.05)
        board(c, W / 2, 760, 920, ['ТЕЛО-\nХРАНИТЕЛЬ', 'СТЕЛС', 'ГОРОДА\nИ КРЫШИ'],
              [lt * 2, lt * 2 - 0.3, lt * 2 - 0.6], circle=0, cp=cl((lt - 0.6) * 2))
        stampbox(c, 'НОВАЯ СЕРИЯ', W / 2, 1220, 100, (lt - 0.3) / 0.5, GREEN, -0.1)
        mascot(c, 880, 1820, 0.6, t)
    elif name == 'tv_hit':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_ac, 'АССАСИН КРИД', '2007', 'ГОД', 'НОВИНКА', 'НОВАЯ СЕРИЯ ВЫШЛА',
           'ГОРОДА, КРЫШИ И ТАЙНЫЙ ОРДЕН  •  ГЕРОЙ — НЕ ПРИНЦ  •  ', red_lower=False)
    elif name == 'team':
        paint_bg(c, 'stage')
        q = eo(cl(lt / max(d * 0.7, 0.3)))
        n = int(7 + 183 * q)
        text(c, 'КОМАНДА', W / 2, 330, 80, WHITE, outline=12)
        text(c, str(n), W / 2, 540, 220, YEL, outline=18)
        sts = [DEV, GIRL, DEV2, DEV3]
        m = min(10, 3 + int(q * 7))
        for i in range(m):
            x = 110 + (i % 5) * 215; y = 1060 + (i // 5) * 760
            toon(c, x, y, 0.38, sts[i % 4], 'happy', t + i)
    elif name == 'sold':
        paint_bg(c, 'rays')
        text(c, 'МИЛЛИОНЫ', W / 2, 380, 140, YEL, outline=18)
        text(c, 'КОПИЙ', W / 2, 540, 100, WHITE, outline=14)
        for i in range(6):
            q = ebk(cl((lt - i * 0.08) * 3))
            if q > 0: box(c, 170 + i * 150, 1150 + math.sin(t * 4 + i) * 20, 0.8 * q, 'ИГРА')
        mascot(c, 280, 1880, 0.6, t); toon(c, 800, 1890, 0.5, DEV, 'happy', t, arms=(2.6, -2.6))
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 330, 0.5, DEV, 'sad', t); crown(c, 110, -130, 0.35)
        def o2(c):
            toon(c, -40, 330, 0.5, DEV, 'angry', t, arms=(2.6, -2.6)); shield(c, 120, -110, 0.35)
        poll(c, 'А ТЫ БЫ', 'СПОРИЛ?', [('1. СОГЛАСИЛСЯ', o1), ('2. СПОРИЛ', o2)], lt / 1.5, t)
