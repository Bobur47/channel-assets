from toon import *

TAG = 'UNDERTALE'
END_HOLD = 0.6
KEY = {'ПЯТЬ', 'ТЫСЯЧ', 'ДОЛЛАРОВ', 'ДЕСЯТЬ', 'РАЗ', 'БОЛЬШЕ', 'ПЯТЬДЕСЯТ', 'ОДНА', 'ТЫСЯЧА', 'ОДИНОЧКУ', 'КОД', 'СЮЖЕТ',
       'МУЗЫКУ', 'ТЕММИ', 'ЧАНГ', 'УБИВАТЬ', 'ПОЩАДИТЬ', 'НИКОГО', 'УБИВ', 'ГОД', 'УСПЕЛ', 'ТРИ', 'АНДЕРТЕЙЛ',
       'МИЛЛИОНОВ', 'ОДИН', 'ЧЕЛОВЕК', 'ПОЩАДИЛ', 'ПИШИ', 'ТОБИ', 'ФОКС', 'СМЕШИ'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 5, 'goal'), (0, 10, 'money', {'shake': 1}),
    (1, 0, 'hero_shock', {'shake': 1}), (1, 1, 'hero_shock2', {'shake': 1}),
    (2, 0, 'card', {'nocap': 1}), (2, 4, 'alone'), (2, 11, 'skills'), (2, 19, 'artist'),
    (3, 0, 'boss_talk', {'shake': 1}), (3, 10, 'boss_laugh'),
    (4, 0, 'monster'), (4, 8, 'friends'),
    (5, 0, 'hero_promise'), (5, 6, 'hero_sad', {'shake': 1}),
    (6, 0, 'calendar'), (6, 5, 'release'),
    (7, 0, 'counter', {'shake': 1}), (7, 7, 'one_man'),
    (8, 0, 'poll', {'nocap': 1}),
]

PURP = (0.55, 0.40, 0.85); MINT = (0.45, 0.85, 0.75); PINKM = (0.98, 0.62, 0.72)
SKEP = dict(jacket=(0.35, 0.38, 0.45), pants=(0.18, 0.18, 0.22), hat='bald', hair=(0.30, 0.25, 0.20), glasses=True, mustache=True)

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def heart(c, x, y, s, col=RED, a=1.0):
    c.save(); c.translate(x, y); c.scale(s, s)
    c.move_to(0, 30); c.curve_to(-70, -20, -40, -75, 0, -40); c.curve_to(40, -75, 70, -20, 0, 30); c.close_path()
    c.set_source_rgba(*col, a); c.fill_preserve(); c.set_source_rgba(*OUTL, a); c.set_line_width(7); c.stroke()
    c.restore()

def monster(c, x, y, s, t, col=PURP, expr='happy', k=0):
    """original round blob-monster with two little horns (no game characters)"""
    c.save(); c.translate(x, y + math.sin(t * 3 + k) * 8); c.scale(s, s)
    for sg in (-1, 1):
        c.move_to(sg * 60, -150); c.line_to(sg * 95, -235); c.line_to(sg * 115, -140); c.close_path(); fs(c, (0.98, 0.92, 0.75), 7)
    c.move_to(-150, 120); c.curve_to(-170, -200, 170, -200, 150, 120)
    for i in range(4):
        c.curve_to(150 - i * 75 - 20, 160, 150 - i * 75 - 55, 160, 150 - (i + 1) * 75, 120)
    c.close_path(); fs(c, col, 9)
    for sg in (-1, 1):
        ell(c, sg * 50, -40, 30, 38); fs(c, WHITE, 6)
        ell(c, sg * 50 + 6, -34, 14, 18); c.set_source_rgb(*OUTL); c.fill()
    ell(c, -90, 15, 22, 12); c.set_source_rgba(*BLUSH, 0.8); c.fill(); ell(c, 90, 15, 22, 12); c.set_source_rgba(*BLUSH, 0.8); c.fill()
    if expr == 'happy':
        c.arc(0, 25, 38, 0.2, math.pi - 0.2); c.set_source_rgb(*OUTL); c.set_line_width(9); c.stroke()
    else:
        c.arc(0, 60, 30, math.pi + 0.3, -0.3); c.set_source_rgb(*OUTL); c.set_line_width(9); c.stroke()
    c.restore()

def btn(c, s, x, y, w, col, p, sel=False):
    if p <= 0: return
    k = ebk(cl(p * 2)); c.save(); c.translate(x, y); c.scale(k, k)
    rr(c, -w / 2, -60, w, 120, 26); fs(c, col, 10 if not sel else 16)
    text(c, s, 0, 0, 62, WHITE, outline=10, maxw=w - 40); c.restore()

def laptop(c, x, y, s, t, glow=True):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -260, -330, 520, 330, 18); fs(c, (0.25, 0.27, 0.33), 9)
    rr(c, -225, -300, 450, 270, 8); c.set_source_rgb(0.10, 0.12, 0.20); c.fill()
    for i in range(6):
        c.rectangle(-195, -270 + i * 38, 80 + rnd(i + int(t * 3)) * 260, 16); c.set_source_rgb(*(MINT if i % 2 else YEL)); c.fill()
    c.move_to(-320, 0); c.line_to(320, 0); c.line_to(290, 40); c.line_to(-290, 40); c.close_path(); fs(c, (0.55, 0.57, 0.63), 8)
    c.restore()

def photo_ut(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); monster(c, 0, -170, 0.7, 0.0); heart(c, 120, -40, 0.8); c.restore()

def night(c, zoom=1.0):
    paint_bg(c, 'office', zoom)

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_ut, 'ИГРА ОДНОГО ПАРНЯ', '×10', 'ДЕНЕГ', 'СРОЧНО',
           'ПРОСИЛ 5 000 — ПОЛУЧИЛ 51 124', 'ИНДИ-ИГРА  •  СБОР В ИНТЕРНЕТЕ  •  ОДИН ПАРЕНЬ  •  ')
    elif name == 'goal':
        paint_bg(c, 'stage')
        rr(c, W / 2 - 380, 520, 760, 520, 30); fs(c, WHITE, 12)
        text(c, 'ЦЕЛЬ СБОРА', W / 2, 620, 70, OUTL, outline=0)
        text(c, '$5 000', W / 2, 800, 170, GREEN, outline=12)
        rr(c, W / 2 - 300, 930, 600, 50, 25); fs(c, (0.9, 0.9, 0.92), 6)
        q = cl(lt / max(d, 0.4)); rr(c, W / 2 - 300, 930, 600 * q, 50, 25); c.set_source_rgb(*GREEN); c.fill()
        toon(c, 300, 1890, 0.55, DEV, 'worry', t, arms=(0.3, -0.3))
        mascot(c, 850, 1830, 0.55, t)
    elif name == 'money':
        paint_bg(c, 'rays')
        q = eo(cl(lt / max(d * 0.8, 0.3)))
        for i in range(18):
            x = 80 + rnd(i) * 920; y = -150 + ((lt * 900 * (0.7 + rnd(i + 5) * 0.6) + rnd(i + 9) * 1500) % 1900)
            c.save(); c.translate(x, y); c.rotate(rnd(i + 2) * 2 + lt)
            rr(c, -70, -38, 140, 76, 8); fs(c, (0.55, 0.82, 0.45), 6); text(c, '$', 0, 0, 50, (0.2, 0.45, 0.2), outline=0); c.restore()
        n = int(5000 + 46124 * q)
        text(c, f'${n:,}'.replace(',', ' '), W / 2, 700, 160, YEL, outline=18)
        pill(c, 'В 10 РАЗ БОЛЬШЕ', W / 2, 400, 80, lt, RED, WHITE, -0.03)
    elif name == 'hero_shock':
        paint_bg(c, 'office', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
        text(c, '?!', 860, 420 + math.sin(t * 5) * 10, 200, YEL, outline=18)
    elif name == 'hero_shock2':
        paint_bg(c, 'office', 1.3); bust(c, DEV, 'shock', t, sp('M'), head_y=900, s=2.1, arms=(2.6, -2.6))
        pill(c, '$51 124 ?!', W / 2, 330, 90, lt, YEL, OUTL, 0.04)
    elif name == 'card':
        card_full(c, '2013', 'ГОД', lt, t)
    elif name == 'alone':
        night(c, 1.05)
        laptop(c, W / 2 + 120, 1250, 1.0, t)
        toon(c, 250, 1890, 0.6, DEV, 'norm', t, arms=(2.0, -0.3))
        pill(c, 'ПОЧТИ В ОДИНОЧКУ', W / 2, 330, 72, lt, YEL, OUTL, 0.02)
    elif name == 'skills':
        paint_bg(c, 'rays')
        labs = [('КОД', MINT, '</>'), ('СЮЖЕТ', PINKM, 'Аа'), ('МУЗЫКА', YEL, 'NOTE')]
        for i, (lab, col, ic) in enumerate(labs):
            q = ebk(cl((lt - i * 0.12) * 3))
            if q <= 0: continue
            x = 200 + i * 340
            c.save(); c.translate(x, 800); c.scale(q, q)
            rr(c, -140, -140, 280, 280, 40); fs(c, col, 10)
            if ic == 'NOTE':
                for dx in (-45, 45):
                    ell(c, dx - 18, 55, 34, 26); c.set_source_rgb(*OUTL); c.fill()
                c.rectangle(-50, -70, 14, 125); c.rectangle(40, -90, 14, 145); c.fill()
                c.move_to(-50, -70); c.line_to(54, -90); c.line_to(54, -55); c.line_to(-50, -35); c.close_path(); c.fill()
            else: text(c, ic, 0, 0, 110, OUTL, outline=0)
            c.restore(); pill(c, lab, x, 1010, 52, q, WHITE, OUTL, 0.0)
        pill(c, 'ВСЁ САМ', W / 2, 360, 100, lt, RED, WHITE, -0.03)
        toon(c, W / 2, 1890, 0.5, DEV, 'happy', t, arms=(2.6, -2.6))
    elif name == 'artist':
        paint_bg(c, 'home', 1.05)
        toon(c, 300, 1890, 0.6, GIRL, 'happy', t, arms=(2.2, -0.3))
        rr(c, 560, 700, 420, 520, 16); fs(c, WHITE, 10)
        q = cl(lt / max(d * 0.7, 0.3))
        c.save(); rr(c, 560, 700, 420 * 1.0, 520 * q, 16); c.clip(); monster(c, 770, 1000, 0.8, 0.0, MINT); c.restore()
        pill(c, 'ХУДОЖНИЦА', W / 2, 330, 72, lt, YEL, OUTL, 0.02)
        mascot(c, 880, 1840, 0.45, t)
    elif name == 'boss_talk':
        paint_bg(c, 'boss', 1.15); bust(c, SKEP, 'smug', t, sp('D'), arms=(2.3, -0.3))
        pill(c, 'СКЕПТИК', W / 2, 300, 62, lt, WHITE, OUTL, -0.02)
    elif name == 'boss_laugh':
        paint_bg(c, 'boss', 1.3); bust(c, SKEP, 'happy', t, sp('D'), head_y=900, s=2.0, arms=(2.6, -2.6))
        text(c, 'ХА-ХА', 820, 430 + math.sin(t * 9) * 12, 110, YEL, outline=14)
    elif name == 'monster':
        grad(c, (0.08, 0.06, 0.12), (0.16, 0.10, 0.24), W, H)
        monster(c, W / 2, 800, 1.6, t, PURP, 'sad' if lt < d * 0.5 else 'happy')
        btn(c, 'БИТЬ', 290, 1180, 380, RED, lt * 1.5)
        sel = lt > d * 0.45
        btn(c, 'ПОЩАДИТЬ', 790, 1180, 440, GREEN, lt * 1.5 - 0.15, sel)
        if sel:
            for i in range(5):
                heart(c, 790 + (i - 2) * 90, 1060 - ((lt - d * 0.45) * 400 + i * 60) % 400, 0.5, PINKM, 0.9)
    elif name == 'friends':
        paint_bg(c, 'stage')
        cols = [PURP, MINT, PINKM]
        for i in range(3):
            q = ebk(cl((lt - i * 0.1) * 3))
            if q > 0: monster(c, 200 + i * 340 if i != 1 else 540, 1250 - (i == 1) * 60, 0.75 * q + 0.01, t, cols[i], 'happy', i)
        toon(c, 540, 1890, 0.5, DEV, 'happy', t, arms=(2.6, -2.6))
        heart(c, 540, 650 + math.sin(t * 4) * 15, 1.6)
        pill(c, 'НИКОГО НЕ УБИВ', W / 2, 330, 80, lt, YEL, OUTL, 0.03)
    elif name == 'hero_promise':
        paint_bg(c, 'office', 1.1)
        toon(c, 280, 1890, 0.62, DEV, 'happy', t, sp('M'), arms=(2.4, -0.3))
        paper(c, 760, 900, 420, ['', 'ВЫХОД:', '', 'ЧЕРЕЗ ГОД'], 0.05, 'ПЛАН')
    elif name == 'hero_sad':
        paint_bg(c, 'office', 1.3); bust(c, DEV, 'worry', t, sp('M'), head_y=900, s=2.0, arms=(0.4, -0.4))
        stampbox(c, 'НЕ УСПЕЛ', W / 2, 380, 110, lt / 0.6, RED, -0.1)
    elif name == 'calendar':
        paint_bg(c, 'boss')
        yr = min(3, 1 + int(lt * 3 / max(d * 0.7, 0.3)))
        rr(c, W / 2 - 300, 340, 600, 640, 30); fs(c, WHITE, 12)
        c.rectangle(W / 2 - 300, 340, 600, 150); c.set_source_rgb(*RED); c.fill()
        text(c, 'ГОД', W / 2, 415, 70, WHITE, outline=0)
        text(c, str(yr), W / 2, 720, 300, OUTL, outline=0)
        toon(c, W / 2, 1890, 0.6, DEV, 'worry' if yr < 3 else 'shock', t, arms=(0.4, -2.4))
    elif name == 'release':
        paint_bg(c, 'rays')
        laptop(c, W / 2, 1050, 1.3, t)
        heart(c, W / 2, 800, 1.4 * ebk(cl(lt * 2.5)) + 0.01)
        pill(c, 'ВЫШЛА!', W / 2, 330, 110, lt, YEL, OUTL, -0.03)
        pill(c, '2015', W / 2, 500, 70, cl(lt - 0.2), WHITE, OUTL, 0.03)
        mascot(c, 200, 1830, 0.55, t)
    elif name == 'counter':
        paint_bg(c, 'stage')
        q = eo(cl(lt / max(d * 0.7, 0.3)))
        n = int(5000000 * q)
        text(c, 'ПРОДАНО', W / 2, 330, 80, WHITE, outline=12)
        text(c, ('5 000 000+' if q >= 1 else f'{n:,}'.replace(',', ' ')), W / 2, 560, 140, YEL, outline=16, maxw=1000)
        for i in range(int(12 * q)):
            heart(c, 190 + (i % 4) * 235, 860 + (i // 4) * 190, 0.9, [RED, PINKM, YEL][i % 3])
        toon(c, 820, 1890, 0.45, DEV, 'happy', t, arms=(2.6, -2.6)); mascot(c, 270, 1880, 0.6, t)
    elif name == 'one_man':
        paint_bg(c, 'stage')
        trophy(c, W / 2, 1000, 1.1, t)
        toon(c, W / 2, 1890, 0.7, DEV, 'happy', t, arms=(2.6, -2.6))
        pill(c, 'ОДИН ЧЕЛОВЕК', W / 2, 330, 90, lt, RED, WHITE, 0.03)
    elif name == 'poll':
        def o1(c):
            monster(c, 0, -10, 0.55, t, PURP); heart(c, 110, -130, 0.6, PINKM)
        def o2(c):
            monster(c, 0, -10, 0.55, t, RED, 'sad'); text(c, '!', 110, -130, 90, RED, outline=10)
        poll(c, 'А ТЫ БЫ', 'ПОЩАДИЛ?', [('1. ПОЩАДИТЬ', o1), ('2. СРАЖАТЬСЯ', o2)], lt / 1.5, t)
