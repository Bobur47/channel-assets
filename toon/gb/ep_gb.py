from toon import *

TAG = 'TETRIS'
END_HOLD = 1.0
KEY = {'ХИТ', 'КОРОБКИ', 'МАРИО', 'ГЕЙМ', 'БОЯ', 'БОЙ', 'ТЕТРИС', 'КАРМАННУЮ', 'ГОЛОВОЛОМКУ', 'РОДЖЕРС', 'ХЭНК',
       'МАЛЬЧИШКИ', 'ВСЕ', 'СОГЛАШАЕТСЯ', 'КАЖДОЙ', 'КОРОБКЕ', 'ДЕТИ', 'ВЗРОСЛЫЕ', 'ТРИДЦАТИ', 'ПЯТИ', 'МИЛЛИОНОВ',
       'ПИШИ', 'АРАКАВА', 'СЕРЬЁЗНО'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 4, 'box_out', {'shake': 1}), (0, 9, 'swap'),
    (1, 0, 'hero_shock', {'shake': 1}), (1, 2, 'hero_shock2', {'shake': 1}),
    (2, 0, 'card', {'nocap': 1}), (2, 4, 'device'),
    (3, 0, 'boss_box'), (3, 5, 'hero_blocks'), (3, 9, 'blocks'),
    (4, 0, 'boss_talk', {'shake': 1}),
    (5, 0, 'hero_pitch'), (5, 5, 'kids'), (5, 9, 'hero_pitch2', {'shake': 1}), (5, 13, 'everyone'),
    (6, 0, 'boss_ok'), (6, 5, 'world'),
    (7, 0, 'park'), (7, 9, 'counter', {'shake': 1}),
    (8, 0, 'poll', {'nocap': 1}),
]

TEAL = (0.22, 0.66, 0.70); LCD = (0.62, 0.78, 0.45); LCDD = (0.20, 0.32, 0.18)
PCOL = [(0.95, 0.30, 0.30), (0.25, 0.55, 0.95), (1.0, 0.80, 0.10), (0.30, 0.78, 0.40), (0.70, 0.40, 0.90), (1.0, 0.55, 0.15)]
PIECES = [[(0, 0), (1, 0), (2, 0), (3, 0)], [(0, 0), (1, 0), (0, 1), (1, 1)], [(0, 0), (1, 0), (2, 0), (1, 1)],
          [(0, 0), (0, 1), (0, 2), (1, 2)], [(1, 0), (2, 0), (0, 1), (1, 1)], [(0, 0), (1, 0), (1, 1), (2, 1)]]
SUIT = dict(jacket=(0.28, 0.30, 0.38), pants=(0.20, 0.20, 0.24), hat='bald', hair=(0.15, 0.12, 0.10), tie=True, glasses=True)

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def piece(c, x, y, cell, k, rot=0.0, col=None, a=1.0):
    col = col or PCOL[k % 6]
    c.save(); c.translate(x, y); c.rotate(rot)
    for (i, j) in PIECES[k % 6]:
        rr(c, i * cell - cell, j * cell - cell, cell, cell, cell * 0.12); fs(c, col, max(4, cell * 0.08))
        rr(c, i * cell - cell + cell * 0.18, j * cell - cell + cell * 0.18, cell * 0.3, cell * 0.18, 4); c.set_source_rgba(1, 1, 1, 0.5 * a); c.fill()
    c.restore()

def lcd_blocks(c, w, h, t):
    cell = w / 8
    for i in range(8):
        hgt = int(2 + rnd(i) * 3)
        for j in range(hgt):
            c.rectangle(-w / 2 + i * cell + 2, h / 2 - (j + 1) * cell + 2, cell - 4, cell - 4); c.set_source_rgb(*LCDD); c.fill()
    yy = -h / 2 + ((t * 120) % (h * 0.6))
    for (i, j) in PIECES[2]:
        c.rectangle(-cell + i * cell + 2, yy + j * cell + 2, cell - 4, cell - 4); c.set_source_rgb(*LCDD); c.fill()

def handheld(c, x, y, s, t, rot=0.0, screen=True):
    """original pocket console: teal body, green LCD, cross pad, two buttons (no logos)"""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    rr(c, -200, -330, 400, 660, 46); fs(c, TEAL, 10)
    rr(c, -160, -290, 320, 270, 22); fs(c, (0.25, 0.25, 0.32), 7)
    rr(c, -120, -255, 240, 200, 6); c.set_source_rgb(*LCD); c.fill()
    if screen:
        c.save(); rr(c, -120, -255, 240, 200, 6); c.clip(); c.translate(0, -155); lcd_blocks(c, 240, 200, t); c.restore()
    c.rectangle(-120, 70, 80, 26); fs(c, (0.25, 0.25, 0.32), 5); c.rectangle(-93, 43, 26, 80); fs(c, (0.25, 0.25, 0.32), 5)
    c.arc(70, 100, 32, 0, 7); fs(c, RED, 7); c.arc(140, 60, 32, 0, 7); fs(c, RED, 7)
    for k in range(4):
        c.move_to(40 + k * 28, 270); c.line_to(80 + k * 28, 220); c.set_source_rgba(*OUTL, 0.5); c.set_line_width(8); c.stroke()
    c.restore()

def gbox(c, x, y, s, label, rot=0.0, open_=0.0, t=0.0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.save(); c.translate(0, -275 - open_ * 320); c.rotate(-open_ * 0.35)
    rr(c, -235, -30, 470, 60, 10); fs(c, (0.95, 0.85, 0.55), 8); c.restore()
    rr(c, -220, -260, 440, 520, 14); fs(c, (0.98, 0.90, 0.62), 10)
    handheld(c, -60, 20, 0.45, t, 0.0)
    text(c, label, 110, -170, 54, RED, outline=0, maxw=200)
    c.restore()

def photo_gb(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); handheld(c, 0, -230, 0.55, 0.0); piece(c, 110, -40, 40, 2); c.restore()

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_gb, 'ИГРА В КОРОБКЕ', '35 000 000', 'КОПИЙ', 'СРОЧНО',
           'ГЛАВНЫЙ ХИТ ЧУТЬ НЕ УБРАЛИ', 'ТЕТРИС  •  КАРМАННАЯ ПРИСТАВКА  •  ВСЁ РЕШИЛ ОДИН СПОР  •  ')
    elif name == 'box_out':
        paint_bg(c, 'rays')
        gbox(c, W / 2, 1050, 1.5, '', 0.03, eo(cl(lt * 2)), t)
        for k in range(4):
            q = eo(cl(lt * 1.6 - k * 0.1))
            piece(c, W / 2 - 250 + k * 170, 700 - q * 360 + k * 30, 54, k, q * (k - 1.5) * 0.8)
        pill(c, 'ЧУТЬ НЕ УБРАЛИ', W / 2, 330, 80, lt, RED, WHITE, -0.03)
    elif name == 'swap':
        paint_bg(c, 'boss', 1.05)
        paper(c, W / 2, 850, 660, ['', 'ИГРА В КОМПЛЕКТЕ:', '', 'ТЕТРИС', 'МАРИО !'], -0.02, 'ПЛАН')
        q = cl((lt - 0.15) / 0.3)
        if q > 0:
            c.move_to(W / 2 - 250, 895); c.line_to(W / 2 - 250 + 330 * q, 895); c.set_source_rgb(*RED); c.set_line_width(18); c.stroke()
        mascot(c, 880, 1820, 0.6, t)
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
        text(c, '?!', 860, 420 + math.sin(t * 5) * 10, 200, YEL, outline=18)
    elif name == 'hero_shock2':
        paint_bg(c, 'home', 1.3); bust(c, DEV, 'shock', t, sp('M'), head_y=900, s=2.1, arms=(2.6, -2.6))
        pill(c, 'СЕРЬЁЗНО?!', W / 2, 330, 90, lt, RED, WHITE, 0.04)
    elif name == 'card':
        card_full(c, '1989', 'ГОД', lt, t)
    elif name == 'device':
        paint_bg(c, 'stage')
        handheld(c, W / 2, 1000, 1.25 * ebk(cl(lt * 2.5)) + 0.01, t, math.sin(t * 2) * 0.04)
        pill(c, 'КАРМАННАЯ ПРИСТАВКА', W / 2, 330, 66, lt, YEL, OUTL, 0.02)
        mascot(c, 170, 1830, 0.55, t)
    elif name == 'boss_box':
        paint_bg(c, 'boss', 1.1)
        toon(c, 360, 1880, 0.95, BOSS, 'smug', t, arms=(2.0, -0.4))
        gbox(c, 760, 1120, 0.9, 'МАРИО', 0.06, 0.0, t)
        pill(c, 'ПЛАН: МАРИО', W / 2, 330, 76, lt, WHITE, OUTL, -0.03)
    elif name == 'hero_blocks':
        paint_bg(c, 'office', 1.15); bust(c, DEV, 'happy', t, False, arms=(2.6, -0.2))
        piece(c, 830, 560 + math.sin(t * 3) * 10, 70 * ebk(cl(lt * 2.5)) + 1, 2, 0.15)
        pill(c, 'ПРОДЮСЕР', W / 2, 300, 62, lt, YEL, OUTL, 0.02)
    elif name == 'blocks':
        paint_bg(c, 'rays')
        cell = 90; x0 = W / 2 - cell * 5; yb = 1650
        for i in range(10):
            for j in range(int(2 + rnd(i + 3) * 3)):
                rr(c, x0 + i * cell, yb - (j + 1) * cell, cell, cell, 10); fs(c, PCOL[(i + j) % 6], 7)
        for k in range(3):
            yy = 500 + ((lt * 700 + k * 330) % 1000)
            piece(c, x0 + 200 + k * 290, yy, cell, k + 1)
        pill(c, 'ГОЛОВОЛОМКА', W / 2, 330, 84, lt, YEL, OUTL, 0.03)
        pill(c, 'ИЗ СССР', W / 2, 470, 60, cl(lt - 0.25), WHITE, OUTL, -0.03)
    elif name == 'boss_talk':
        paint_bg(c, 'boss', 1.15); bust(c, BOSS, 'angry', t, sp('D'), arms=(2.3, -0.3))
        pill(c, 'НАЧАЛЬНИК', W / 2, 300, 58, lt, WHITE, OUTL, -0.02)
    elif name in ('hero_pitch', 'hero_pitch2'):
        paint_bg(c, 'boss', 1.2 if name == 'hero_pitch2' else 1.1)
        bust(c, DEV, 'angry' if name == 'hero_pitch2' else 'norm', t, sp('M'), arms=(2.5, -0.3) if name == 'hero_pitch' else (2.5, -2.5))
        if name == 'hero_pitch2':
            piece(c, 820, 520, 60 * ebk(cl(lt * 3)) + 1, 0, -0.2)
    elif name == 'kids':
        paint_bg(c, 'home', 1.05)
        for i in range(3):
            q = ebk(cl((lt - i * 0.1) * 3))
            if q > 0:
                toon(c, 240 + i * 300, 1890, 0.5 * q + 0.01, [DEV, DEV2, DEV3][i], 'happy', t + i)
                handheld(c, 240 + i * 300, 1530, 0.2 * q + 0.01, t)
        pill(c, 'ТОЛЬКО МАЛЬЧИШКИ', W / 2, 330, 70, lt, WHITE, OUTL, -0.02)
    elif name == 'everyone':
        paint_bg(c, 'rays')
        sts = [GIRL, BOSS, DEV, SUIT, DEV2]
        for i in range(5):
            q = ebk(cl((lt - i * 0.08) * 3))
            if q > 0:
                x = 130 + i * 205
                toon(c, x, 1880 - (i % 2) * 40, 0.5 * q + 0.01, sts[i], 'happy', t + i)
                piece(c, x + 30, 1380 - (i % 2) * 40 + math.sin(t * 3 + i) * 12, 26, i)
        pill(c, 'ВСЕ!', W / 2, 360, 120, lt, YEL, OUTL, 0.04)
        mascot(c, W / 2, 1000, 0.6, t)
    elif name == 'boss_ok':
        paint_bg(c, 'boss', 1.1)
        toon(c, 380, 1880, 0.95, BOSS, 'happy', t, arms=(2.5, -0.3))
        toon(c, 770, 1880, 0.9, DEV, 'happy', t, arms=(-0.3, -2.6), flip=-1)
        pill(c, 'ГЛАВНЫЙ БОСС', W / 2, 300, 60, lt, YEL, OUTL, 0.02)
        stampbox(c, 'ДА', W / 2, 620, 140, (lt - 0.3) / 0.5, GREEN, -0.1)
    elif name == 'world':
        paint_bg(c, 'stage')
        for i, lab in enumerate(('АМЕРИКА', 'ЕВРОПА')):
            q = ebk(cl((lt - i * 0.15) * 2.5))
            if q > 0:
                gbox(c, 300 + i * 480, 1000, 0.8 * q + 0.01, 'ТЕТРИС', (i * 2 - 1) * 0.05, 0.0, t)
                pill(c, lab, 300 + i * 480, 1250, 56, q, WHITE, OUTL, 0.0)
        pill(c, 'В КАЖДОЙ КОРОБКЕ', W / 2, 330, 72, lt, YEL, OUTL, -0.02)
        mascot(c, W / 2, 1830, 0.55, t)
    elif name == 'park':
        grad(c, (0.55, 0.78, 0.98), (0.80, 0.92, 0.70), W, H)
        c.rectangle(0, 1500, W, 420); c.set_source_rgb(0.45, 0.72, 0.38); c.fill()
        toon(c, 260, 1880, 0.55, GIRL, 'happy', t, arms=(2.2, -0.3))
        handheld(c, 320, 1500, 0.18, t)
        toon(c, 560, 1890, 0.42, DEV3, 'happy', t + 1)
        handheld(c, 600, 1590, 0.15, t)
        toon(c, 850, 1880, 0.57, SUIT, 'happy', t + 2, arms=(-0.3, -2.2), flip=-1)
        handheld(c, 790, 1500, 0.18, t)
        pill(c, 'ДЕТИ И ВЗРОСЛЫЕ', W / 2, 330, 72, lt, YEL, OUTL, 0.02)
    elif name == 'counter':
        paint_bg(c, 'stage')
        q = eo(cl(lt / max(d * 0.7, 0.3)))
        n = int(35000000 * q)
        s = f'{n:,}'.replace(',', ' ')
        text(c, 'ПРОДАНО', W / 2, 330, 80, WHITE, outline=12)
        text(c, ('35 000 000+' if q >= 1 else s), W / 2, 560, 130, YEL, outline=16, maxw=1000)
        for i in range(int(12 * q)):
            piece(c, 170 + (i % 4) * 240, 860 + (i // 4) * 190, 44, i)
        mascot(c, 270, 1880, 0.6, t); toon(c, 820, 1890, 0.45, DEV, 'happy', t, arms=(2.6, -2.6))
    elif name == 'poll':
        def o1(c):
            gbox(c, 0, 20, 0.6, 'МАРИО', 0.0, 0.0, t)
        def o2(c):
            gbox(c, 0, 20, 0.6, 'ТЕТРИС', 0.0, 0.0, t); piece(c, 120, -150, 30, 2)
        poll(c, 'А ТЫ БЫ ПОЛОЖИЛ', 'В КОРОБКУ?', [('1. МАРИО', o1), ('2. ТЕТРИС', o2)], lt / 1.5, t)
