from toon import *

TAG = 'ИСТОРИЯ ДАНИ • РОБЛОКС'
END_HOLD = 0.8
KEY = {'РОБЛОКСЕ', 'МИЛЛИОН', 'ИГРОКОВ', 'МОЯ', 'СМЕЯЛСЯ', 'ПУСТАЯ', 'КОРОБКА', 'НИКТО', 'ДВОЕ', 'ДАНЯ', 'ДАНЕЙ',
       'КАЖДЫЙ', 'ВЕЧЕР', 'ЛИФТ', 'ЛАВУ', 'ТАЙНУЮ', 'ДВЕРЬ', 'ЕЩЁ', 'ЛУЧШЕ', 'СТО', 'ДНЕЙ', 'БЛОГЕР',
       'СЕРВЕР', 'ТЫСЯЧИ', 'СПОКОЙНО', 'ВТОРОЙ', 'ПИСЬМО', 'КУПИТЬ', 'ПИШИ'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 7, 'online_boom', {'shake': 1}),
    (1, 0, 'hero_shock', {'shake': 1}), (1, 3, 'hero_pc'),
    (2, 0, 'card', {'nocap': 1}), (2, 2, 'class_laugh'),
    (3, 0, 'bully', {'shake': 1}), (3, 2, 'empty_world'), (3, 6, 'bully', {'shake': 1}),
    (4, 0, 'online_two'), (4, 7, 'alone_world'),
    (5, 0, 'night_build'), (5, 7, 'lift'), (5, 8, 'lava'), (5, 9, 'door'),
    (6, 0, 'hero_again', {'shake': 1}), (6, 2, 'night_build'),
    (7, 0, 'calendar'), (7, 3, 'blogger'),
    (8, 0, 'server_fire', {'shake': 1}), (8, 3, 'queue'),
    (9, 0, 'hero_calm'),
    (10, 0, 'million', {'shake': 1}), (10, 4, 'phone'),
    (11, 0, 'poll', {'nocap': 1}),
]

DANYA = dict(jacket=(0.52, 0.32, 0.85), pants=(0.18, 0.20, 0.30), hat='cap', hatc=(0.15, 0.70, 0.65), hair=(0.40, 0.24, 0.12))
BULLY = dict(jacket=(0.35, 0.35, 0.38), pants=(0.15, 0.15, 0.20), hat='cap', hatc=(0.10, 0.10, 0.12), hair=(0.12, 0.10, 0.10))
BLOGGER = dict(jacket=(0.90, 0.30, 0.25), pants=(0.15, 0.15, 0.20), hat='beanie', hatc=(0.15, 0.15, 0.18), hair=(0.20, 0.12, 0.08))
CYAN = (0.25, 0.85, 0.95); ORNG = (1.0, 0.55, 0.15); DARK = (0.08, 0.08, 0.12); PURP = (0.52, 0.32, 0.85)
BCOLS = [(0.95, 0.35, 0.30), (0.30, 0.60, 0.95), (1.0, 0.80, 0.20), (0.35, 0.80, 0.40), (0.85, 0.50, 0.95)]

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def fmt(n):
    s = str(int(n)); out = ''
    while len(s) > 3: out = ' ' + s[-3:] + out; s = s[:-3]
    return s + out

def cube(c, x, y, s, col):
    """simple 3/4 cube, bottom-front centre at x,y, edge s"""
    d = s * 0.35
    top = mix(col, (1, 1, 1), 0.3); side = mix(col, (0, 0, 0), 0.25)
    c.move_to(x - s / 2, y - s); c.line_to(x - s / 2 + d, y - s - d); c.line_to(x + s / 2 + d, y - s - d); c.line_to(x + s / 2, y - s); c.close_path(); fs(c, top, 5)
    c.move_to(x + s / 2, y); c.line_to(x + s / 2 + d, y - d); c.line_to(x + s / 2 + d, y - s - d); c.line_to(x + s / 2, y - s); c.close_path(); fs(c, side, 5)
    c.rectangle(x - s / 2, y - s, s, s); fs(c, col, 5)

def sky(c, night=False):
    if night: grad(c, (0.10, 0.10, 0.28), (0.25, 0.18, 0.40), W, H)
    else: grad(c, (0.45, 0.75, 1.0), (0.80, 0.92, 1.0), W, H)
    for i in range(4):
        x = (rnd(i) * 1400 - 150); y = 250 + rnd(i + 5) * 400
        for k in range(3):
            c.rectangle(x + k * 60, y - (k % 2) * 40, 90, 60); c.set_source_rgba(1, 1, 1, 0.25 if night else 0.8); c.fill()

def plate(c, y=1250, col=(0.35, 0.75, 0.35)):
    c.move_to(-50, y); c.line_to(W + 50, y); c.line_to(W + 50, H); c.line_to(-50, H); c.close_path(); c.set_source_rgb(*col); c.fill()
    for i in range(14):
        c.move_to(i * 90 - 40, y); c.line_to(i * 150 - 500, H); c.set_source_rgba(0, 0, 0, 0.08); c.set_line_width(4); c.stroke()
    for j in range(5):
        yy = y + (j + 1) ** 1.6 * 40
        c.move_to(0, yy); c.line_to(W, yy); c.set_source_rgba(0, 0, 0, 0.08); c.set_line_width(4); c.stroke()

def world(c, t, blocks=True, night=False):
    sky(c, night); plate(c)
    if blocks:
        for i, (x, s) in enumerate(((140, 140), (300, 100), (860, 160), (980, 90))):
            cube(c, x, 1250 + (i % 2) * 20, s, BCOLS[i])
        cube(c, 860, 1250 - 160, 110, BCOLS[4])

def screen(c, x, y, w, h, t, inner):
    rr(c, x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 24); fs(c, DARK, 10)
    c.save(); rr(c, x - w / 2, y - h / 2, w, h, 12); c.clip(); c.translate(x - w / 2, y - h / 2); c.scale(w / W, h / H)
    inner(c); c.restore()

def counter_card(c, x, y, n, lt, label='ОНЛАЙН', col=GREEN, size=150):
    w = 880; rr(c, x - w / 2, y - 170, w, 340, 30); fs(c, DARK, 12)
    c.arc(x - 300, y - 90, 22, 0, 7); c.set_source_rgb(*col); c.fill()
    text(c, label, x - 260, y - 90, 56, WHITE, align='l', outline=0)
    text(c, fmt(n), x, y + 50, size, col, outline=0, maxw=w - 60)

def photo_kid(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); toon(c, 0, 0, 0.42, DANYA, 'happy', 0.0, arms=(2.6, -2.6)); c.restore()

def room_night(c):
    grad(c, (0.10, 0.10, 0.25), (0.20, 0.16, 0.30), W, H)
    rr(c, 640, 260, 340, 420, 10); fs(c, (0.05, 0.08, 0.20), 12)
    c.arc(820, 380, 50, 0, 7); c.set_source_rgb(0.98, 0.95, 0.75); c.fill()
    for i in range(14):
        c.arc(660 + rnd(i) * 300, 300 + rnd(i + 3) * 360, 4, 0, 7); c.set_source_rgb(1, 1, 0.9); c.fill()
    c.rectangle(0, 1500, W, 420); c.set_source_rgb(0.30, 0.20, 0.18); c.fill()

def classroom(c):
    grad(c, (0.95, 0.90, 0.78), (0.88, 0.80, 0.66), W, H)
    rr(c, 90, 250, 900, 520, 16); fs(c, (0.18, 0.38, 0.30), 14)
    for i in range(3):
        c.move_to(160 + i * 260, 420 + i * 40); c.line_to(330 + i * 260, 400 + i * 40); c.set_source_rgba(1, 1, 1, 0.6); c.set_line_width(8); c.stroke()
    c.rectangle(0, 1500, W, 420); c.set_source_rgb(0.62, 0.45, 0.30); c.fill()

def pc(c, x, y, s, t, inner):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -40, -60, 80, 80, 8); fs(c, (0.3, 0.3, 0.35), 8)
    c.restore()
    screen(c, x, y - 330 * s, 620 * s, 380 * s, t, inner)

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_kid, 'ШКОЛЬНИК 13 ЛЕТ', '1 000 000', 'ИГРОКОВ', 'СРОЧНО',
           'ИГРА ИЗ РОБЛОКСА', 'ЗА ОДИН ДЕНЬ  •  СЕРВЕРЫ ПАДАЮТ  •  ВСЕ ХОТЯТ ЗАЙТИ  •  ')
    elif name == 'online_boom':
        world(c, t)
        for i in range(9):
            q = cl((lt - i * 0.08) * 2)
            if q > 0: toon(c, 80 + i * 115, 1330 + (i % 3) * 60, 0.22, [DANYA, DEV, GIRL, DEV2, DEV3, BOSS, BULLY, GIRL, DEV][i], 'happy', t + i, arms=(2.6, -2.6))
        n = 1000000 * eo(cl(lt / max(d * 0.9, 0.3)))
        counter_card(c, W / 2, 600, n, lt)
    elif name == 'hero_shock':
        room_night(c); bust(c, DANYA, 'shock', t, sp('M'), arms=(0.5, -2.6))
        text(c, '?!', 860, 420 + math.sin(t * 5) * 10, 200, YEL, outline=18)
    elif name == 'hero_pc':
        room_night(c)
        pc(c, W / 2, 1150, 1.2, t, lambda k: (world(k, t), counter_card(k, W / 2, 600, 1000000, 1)))
        toon(c, 300, 1890, 0.62, DANYA, 'shock', t, sp('M'), arms=(0.4, -2.5))
        mascot(c, 830, 1840, 0.55, t)
    elif name == 'card':
        card_full(c, 'ГОД', 'НАЗАД', lt, t)
    elif name == 'class_laugh':
        classroom(c)
        toon(c, 250, 1880, 0.6, DANYA, 'sad', t, arms=(0.2, -0.2))
        for i, st in enumerate((BULLY, DEV2, GIRL)):
            toon(c, 560 + i * 190, 1880, 0.58, st, 'happy', t + i, arms=(2.3, -0.3) if i == 0 else (0.3, -0.3), flip=-1)
        text(c, 'ХА-ХА', 760, 900 + math.sin(t * 9) * 10, 90, YEL, outline=12)
        pill(c, 'СКУЧНАЯ ИГРА', W / 2, 340, 76, lt, RED, WHITE, -0.03)
    elif name == 'bully':
        classroom(c); bust(c, BULLY, 'smug', t, sp('D'), arms=(2.4, -0.3))
        pill(c, 'ОДНОКЛАССНИК', W / 2, 300, 60, lt, WHITE, OUTL, -0.02)
    elif name == 'empty_world':
        sky(c); plate(c)
        cube(c, W / 2, 1150, 260, (0.72, 0.72, 0.75))
        text(c, '?', W / 2, 860, 160, WHITE, outline=14)
        stampbox(c, 'ПУСТО', W / 2, 560, 110, (lt - 0.3) / 0.5, RED, -0.1)
    elif name == 'online_two':
        sky(c); plate(c)
        counter_card(c, W / 2, 600, 2, lt, size=220, col=RED)
        toon(c, 380, 1450, 0.4, DANYA, 'worry', t)
        toon(c, 700, 1450, 0.4, DEV2, 'norm', t + 1, flip=-1)
    elif name == 'alone_world':
        sky(c); plate(c)
        toon(c, W / 2, 1450, 0.42, DANYA, 'sad', t)
        pill(c, 'ИГРОК №2 = ДАНЯ', W / 2, 560, 64, lt, YEL, OUTL, 0.03)
        mascot(c, 850, 1830, 0.5, t, happy=False)
    elif name == 'night_build':
        room_night(c)
        rr(c, 120, 300, 380, 200, 24); fs(c, DARK, 10)
        hh = 20 + int(cl(lt / max(d, 0.3)) * 3)
        text(c, f'{hh}:00', 310, 400, 110, (0.4, 1, 0.5), outline=0)
        def inner(k):
            sky(k); plate(k)
            n = 1 + int(cl(lt / max(d, 0.3)) * 6)
            for i in range(n): cube(k, 200 + (i % 4) * 220, 1250 - (i // 4) * 200, 200, BCOLS[i % 5])
        pc(c, 640, 1500, 0.75, t, inner)
        toon(c, 300, 1890, 0.62, DANYA, 'angry', t, arms=(1.4, -1.4))
        pill(c, 'КАЖДЫЙ ВЕЧЕР', W / 2, 760, 80, lt, YEL, OUTL, -0.02)
    elif name == 'lift':
        world(c, t, False)
        c.rectangle(W / 2 - 160, 300, 20, 950); c.set_source_rgb(0.4, 0.4, 0.45); c.fill()
        c.rectangle(W / 2 + 140, 300, 20, 950); c.fill()
        y = 1250 - 700 * eo(cl(lt / max(d, 0.3)))
        rr(c, W / 2 - 170, y - 30, 340, 40, 8); fs(c, YEL, 6)
        toon(c, W / 2, y - 30, 0.36, DANYA, 'happy', t, arms=(2.6, -2.6))
        pill(c, '+ ЛИФТ', W / 2, 300, 90, lt, GREEN, WHITE, 0.03)
    elif name == 'lava':
        sky(c); plate(c)
        c.save(); c.translate(0, 0)
        ell(c, W / 2, 1500, 460, 150); fs(c, (1.0, 0.40, 0.10), 10)
        for i in range(6):
            q = (t * 0.8 + i * 0.17) % 1
            c.arc(W / 2 - 350 + i * 140, 1500 - q * 60, 20 + 20 * q, 0, 7); c.set_source_rgba(1, 0.85, 0.2, 1 - q); c.fill()
        c.restore()
        cube(c, 200, 1420, 120, BCOLS[1]); cube(c, 880, 1420, 120, BCOLS[1])
        jx = 200 + 680 * cl(lt / max(d, 0.3)); jy = 1300 - math.sin(cl(lt / max(d, 0.3)) * math.pi) * 350
        toon(c, jx, jy, 0.32, DANYA, 'shock', t, arms=(2.6, -2.6))
        pill(c, '+ ЛАВА', W / 2, 300, 90, lt, RED, WHITE, -0.03)
    elif name == 'door':
        sky(c); plate(c)
        for r in range(4):
            for k in range(5): cube(c, 180 + k * 180, 1250 - r * 180, 180, (0.60, 0.55, 0.50) if (r + k) % 2 else (0.68, 0.62, 0.56))
        o = eo(cl((lt - 0.1) / 0.5))
        c.rectangle(W / 2 - 90, 1250 - 360, 180, 360); c.set_source_rgb(0.06, 0.05, 0.08); c.fill()
        c.rectangle(W / 2 - 90 + 180 * o * 0.9, 1250 - 360, 180 * (1 - o * 0.9), 360); fs(c, (0.60, 0.55, 0.50), 5)
        if o > 0.5: text(c, '★', W / 2 - 20, 1250 - 180, 90, YEL, outline=8)
        pill(c, '+ ТАЙНАЯ ДВЕРЬ', W / 2, 300, 80, lt, PURP, WHITE, 0.02)
    elif name == 'hero_again':
        room_night(c); bust(c, DANYA, 'angry', t, sp('M'), head_y=900, s=2.1, arms=(2.5, -2.5))
        pill(c, 'ЕЩЁ ОДНА!', W / 2, 330, 100, lt, RED, WHITE, -0.04)
    elif name == 'calendar':
        room_night(c)
        n = 1 + int(99 * eo(cl(lt / max(d * 0.9, 0.3))))
        c.save(); c.translate(W / 2, 850); c.rotate(-0.03)
        rr(c, -330, -380, 660, 760, 30); fs(c, WHITE, 12)
        c.rectangle(-330, -380, 660, 170); c.set_source_rgb(*RED); c.fill()
        text(c, 'ДЕНЬ', 0, -295, 90, WHITE, outline=0)
        text(c, str(n), 0, 80, 300, OUTL, outline=0)
        c.restore()
        mascot(c, 880, 1840, 0.55, t)
    elif name == 'blogger':
        paint_bg(c, 'home', 1.05)
        rr(c, 130, 380, 820, 520, 20); fs(c, DARK, 10)
        c.save(); rr(c, 150, 400, 780, 480, 10); c.clip(); c.translate(150, 400); c.scale(780 / W, 480 / H); world(c, t); c.restore()
        rr(c, 170, 420, 160, 56, 10); c.set_source_rgb(*RED); c.fill(); text(c, 'ЭФИР', 250, 448, 36, WHITE, outline=0)
        toon(c, W / 2, 1890, 0.62, BLOGGER, 'shock', t, sp('N'), arms=(0.4, -2.5))
        pill(c, 'БЛОГЕР НАШЁЛ ИГРУ', W / 2, 300, 66, lt, YEL, OUTL, -0.02)
    elif name == 'server_fire':
        grad(c, (0.08, 0.08, 0.12), (0.20, 0.10, 0.10), W, H)
        rr(c, 290, 380, 500, 900, 20); fs(c, (0.30, 0.32, 0.38), 12)
        for i in range(7):
            rr(c, 330, 420 + i * 120, 420, 90, 8); fs(c, (0.18, 0.18, 0.22), 6)
            c.arc(700, 465 + i * 120, 14, 0, 7); c.set_source_rgb(*(RED if int(t * 8 + i) % 2 else ORNG)); c.fill()
        for i in range(6):
            q = (t * 0.7 + i * 0.17) % 1
            c.arc(540 + math.sin(q * 6 + i) * 80, 360 - q * 300, 60 + q * 70, 0, 7); c.set_source_rgba(0.5, 0.5, 0.5, 0.6 * (1 - q)); c.fill()
        stampbox(c, 'ПЕРЕГРУЗ', W / 2, 1000, 110, (lt - 0.15) / 0.5, RED, -0.1)
    elif name == 'queue':
        sky(c); plate(c)
        for i in range(22):
            x = W - 80 - (i % 11) * 95 + (i // 11) * 40; y = 1380 + (i // 11) * 160
            toon(c, x, y, 0.2, [DEV, GIRL, DEV2, DEV3, BULLY][i % 5], 'worry' if i % 3 else 'norm', t + i, walk=0.3)
        n = 3000 + int(9000 * eo(cl(lt / max(d * 0.9, 0.3))))
        counter_card(c, W / 2, 600, n, lt, 'В ОЧЕРЕДИ', ORNG)
    elif name == 'hero_calm':
        room_night(c); bust(c, DANYA, 'norm', t, sp('M'), arms=(1.4, -1.4))
        pill(c, 'СЕРВЕР №2', W / 2, 300, 80, lt, GREEN, WHITE, 0.03)
        text(c, 'ВДОХ', 860, 460, 70, CYAN, outline=12)
    elif name == 'million':
        world(c, t)
        counter_card(c, W / 2, 560, 1000000, 1, size=170)
        for i in range(5):
            toon(c, 140 + i * 200, 1700 - (i % 2) * 30, 0.42, [DANYA, DEV, GIRL, DEV2, DEV3][i], 'happy', t + i, arms=(2.6, -2.6))
        for i in range(30):
            y = (lt * 600 + rnd(i) * 1900) % 1900; x = rnd(i + 4) * W
            c.rectangle(x, y, 20, 34); c.set_source_rgb(*[YEL, RED, CYAN, GREEN][i % 4]); c.fill()
    elif name == 'phone':
        room_night(c)
        c.save(); c.translate(W / 2, 900); c.rotate(-0.04)
        rr(c, -300, -560, 600, 1120, 60); fs(c, DARK, 12)
        rr(c, -260, -500, 520, 1000, 30); c.set_source_rgb(0.95, 0.96, 0.99); c.fill()
        c.rectangle(-260, -500, 520, 150); c.set_source_rgb(0.25, 0.45, 0.88); c.fill()
        text(c, 'НОВОЕ ПИСЬМО', 0, -425, 44, WHITE, outline=0, maxw=480)
        q1 = ebk(cl((lt - 0.2) * 3)); q2 = ebk(cl((lt - 1.0) * 3))
        if q1 > 0:
            c.save(); c.translate(-10, -230); c.scale(q1, q1); rr(c, -220, -60, 440, 120, 30); fs(c, (0.88, 0.90, 0.95), 5)
            text(c, 'Мы хотим купить', 0, 0, 38, OUTL, outline=0); c.restore()
        if q2 > 0:
            c.save(); c.translate(-10, -70); c.scale(q2, q2); rr(c, -220, -60, 440, 120, 30); fs(c, (0.88, 0.90, 0.95), 5)
            text(c, 'твою игру.', 0, 0, 44, OUTL, outline=0); c.restore()
        dots = int(t * 3) % 4
        rr(c, 40, 120, 180, 80, 30); fs(c, (0.25, 0.45, 0.88), 5); text(c, '•' * max(1, dots), 130, 160, 40, WHITE, outline=0)
        c.restore()
        text(c, '!', 900, 400 + math.sin(t * 8) * 10, 200, YEL, outline=18)
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 120, 0.3, DANYA, 'happy', t, arms=(2.6, -2.6)); text(c, '$$$', 0, -170, 60, GREEN, outline=10)
        def o2(c):
            toon(c, 0, 120, 0.3, DANYA, 'smug', t, arms=(0.3, -0.3)); text(c, 'НЕТ', 0, -170, 60, RED, outline=10)
        poll(c, 'А ТЫ БЫ', 'ПРОДАЛ ИГРУ?', [('1. ДА, ПРОДАМ', o1), ('2. НЕТ, МОЯ!', o2)], lt / 1.5, t)
