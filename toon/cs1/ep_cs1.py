from toon import *

TAG = 'ПУТЬ ТИМУРА • КС'
END_HOLD = 0.8
KEY = {'ШКОЛЬНИК', 'КС', 'ЧЕМПИОНОВ', 'ТЕЛЕВИЗОРУ', 'ХУДШИМ', 'НУБ', 'НОУТБУКОМ', 'ЕЛЕ', 'КАЖДЫЙ', 'ДЕНЬ', 'ЧАС',
       'ПРИЦЕЛ', 'ТЫСЯЧА', 'ПОПАДАНИЙ', 'ЕЩЁ', 'КОМАНДУ', 'НОВИЧКОВ', 'ТУРНИР', 'ФИНАЛ', 'ОДИН', 'ПЯТЕРЫХ',
       'СПОКОЙНО', 'ТРЕНИРОВКЕ', 'ПЯТЬ', 'ПОБЕДА', 'КАПИТАН', 'ПРОФЕССИОНАЛЬНОЙ', 'ОТВЕТИЛ', 'ПИШИ', 'ТИМУР'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 4, 'arena_win', {'shake': 1}),
    (1, 0, 'hero_shock', {'shake': 1}), (1, 2, 'hero_tv'),
    (2, 0, 'card', {'nocap': 1}), (2, 2, 'yard'),
    (3, 0, 'bully', {'shake': 1}), (3, 3, 'old_laptop'),
    (4, 0, 'fps'), (4, 4, 'clock_room'), (4, 10, 'aim'),
    (5, 0, 'hero_aim'), (5, 2, 'hero_again', {'shake': 1}),
    (6, 0, 'team'), (6, 10, 'bracket'),
    (7, 0, 'stage_final', {'shake': 1}), (7, 3, 'one_vs_five'),
    (8, 0, 'hero_calm'),
    (9, 0, 'five_hits'), (9, 3, 'victory', {'shake': 1}), (9, 4, 'phone'),
    (10, 0, 'poll', {'nocap': 1}),
]

TIMUR = dict(jacket=(0.22, 0.45, 0.88), pants=(0.18, 0.20, 0.30), hat='beanie', hatc=(0.90, 0.22, 0.22), hair=(0.20, 0.13, 0.08))
BULLY = dict(jacket=(0.35, 0.35, 0.38), pants=(0.15, 0.15, 0.20), hat='cap', hatc=(0.10, 0.10, 0.12), hair=(0.12, 0.10, 0.10))
TEAMS = [TIMUR, DEV2, DEV3, GIRL, DEV]
CYAN = (0.25, 0.85, 0.95); ORNG = (1.0, 0.55, 0.15); DARK = (0.08, 0.08, 0.12)

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def xhair(c, x, y, r, col=(0.3, 1.0, 0.4), lw=8):
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        c.move_to(x + dx * r * 0.35, y + dy * r * 0.35); c.line_to(x + dx * r, y + dy * r)
    c.set_source_rgb(*OUTL); c.set_line_width(lw + 8); c.stroke()
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        c.move_to(x + dx * r * 0.35, y + dy * r * 0.35); c.line_to(x + dx * r, y + dy * r)
    c.set_source_rgb(*col); c.set_line_width(lw); c.stroke()

def target(c, x, y, r, hit=0.0):
    for k, col in enumerate((WHITE, RED, WHITE, RED)):
        c.arc(x, y, r * (1 - k * 0.24), 0, 7); c.set_source_rgb(*col); c.fill()
    c.arc(x, y, r, 0, 7); c.set_source_rgb(*OUTL); c.set_line_width(6); c.stroke()
    if hit > 0:
        for i in range(8):
            a = i * math.pi / 4; q = eo(cl(hit))
            c.move_to(x + math.cos(a) * r * (0.6 + q * 0.4), y + math.sin(a) * r * (0.6 + q * 0.4))
            c.line_to(x + math.cos(a) * r * (0.9 + q * 0.9), y + math.sin(a) * r * (0.9 + q * 0.9))
            c.set_source_rgba(1, 0.85, 0.2, 1 - q); c.set_line_width(10); c.stroke()

def game_view(c, x, y, w, h, t, n_targets=3, hits=(), fps=None, glitch=False):
    """original stylised shooter-training view: corridor + round targets (no real game assets)"""
    c.save(); c.translate(x - w / 2, y - h / 2)
    rr(c, 0, 0, w, h, 14); c.clip()
    grad(c, (0.55, 0.70, 0.90), (0.85, 0.80, 0.65), w, h)
    c.move_to(0, h); c.line_to(w * 0.38, h * 0.45); c.line_to(w * 0.62, h * 0.45); c.line_to(w, h); c.close_path(); c.set_source_rgb(0.75, 0.62, 0.42); c.fill()
    c.move_to(0, 0); c.line_to(w * 0.38, h * 0.45); c.line_to(0, h); c.close_path(); c.set_source_rgb(0.88, 0.72, 0.48); c.fill()
    c.move_to(w, 0); c.line_to(w * 0.62, h * 0.45); c.line_to(w, h); c.close_path(); c.set_source_rgb(0.80, 0.64, 0.42); c.fill()
    c.rectangle(w * 0.38, h * 0.2, w * 0.24, h * 0.25); c.set_source_rgb(0.95, 0.90, 0.75); c.fill()
    for i in range(n_targets):
        tx = w * (0.25 + 0.25 * i) + math.sin(t * 1.5 + i) * w * 0.04; ty = h * (0.45 + 0.08 * math.sin(t + i * 2))
        target(c, tx, ty, w * 0.055, hits[i] if i < len(hits) else 0.0)
    if glitch:
        for i in range(5):
            c.rectangle(0, (rnd(i + int(t * 6)) * h), w, 12); c.set_source_rgba(1, 1, 1, 0.35); c.fill()
    xhair(c, w / 2, h * 0.5, w * 0.06)
    if fps is not None:
        rr(c, 18, 18, 230, 70, 10); c.set_source_rgba(0, 0, 0, 0.6); c.fill()
        text(c, f'{fps} FPS', 133, 53, 42, RED if fps < 30 else (0.4, 1, 0.4), outline=0)
    c.restore()
    rr(c, x - w / 2, y - h / 2, w, h, 14); c.set_source_rgb(*OUTL); c.set_line_width(12); c.stroke()

def laptop(c, x, y, s, t, old=True, smoke=False):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -300, -380, 600, 380, 20); fs(c, (0.45, 0.42, 0.40) if old else (0.20, 0.22, 0.28), 10)
    c.restore()
    game_view(c, x, y - 190 * s, 520 * s, 310 * s, t, 2, fps=20 if old else None, glitch=old)
    c.save(); c.translate(x, y); c.scale(s, s)
    c.move_to(-360, 0); c.line_to(360, 0); c.line_to(330, 46); c.line_to(-330, 46); c.close_path(); fs(c, (0.60, 0.58, 0.55) if old else (0.4, 0.42, 0.48), 9)
    if old:
        c.move_to(180, -380); c.line_to(250, -330); c.line_to(210, -300); c.set_source_rgb(*OUTL); c.set_line_width(5); c.stroke()  # crack
    if smoke:
        for i in range(4):
            q = (t * 0.7 + i * 0.25) % 1
            c.arc(250 + math.sin(q * 6 + i) * 30, -400 - q * 300, 40 + q * 50, 0, 7); c.set_source_rgba(0.6, 0.6, 0.6, 0.5 * (1 - q)); c.fill()
    c.restore()

def headset(c, x, y, s):
    c.save(); c.translate(x, y); c.scale(s, s)
    c.arc(0, 0, 150, math.pi * 1.05, math.pi * 1.95); c.set_source_rgb(*OUTL); c.set_line_width(34); c.stroke()
    c.arc(0, 0, 150, math.pi * 1.05, math.pi * 1.95); c.set_source_rgb(*DARK); c.set_line_width(20); c.stroke()
    for sg in (-1, 1):
        rr(c, sg * 150 - 40, -30, 80, 110, 30); fs(c, RED, 8)
    c.restore()

def gamer(c, x, y, s, st, expr, t, talk=False, flip=1):
    """character seated at desk with monitor, seen from behind-side"""
    toon(c, x, y, s, st, expr, t, talk, arms=(1.3, -1.3), flip=flip)

def photo_kid(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); toon(c, 0, 0, 0.42, TIMUR, 'happy', 0.0, arms=(2.6, -2.6)); c.restore()

def yard_bg(c, zoom=1.0):
    grad(c, (0.55, 0.75, 0.98), (0.92, 0.88, 0.75), W, H)
    for i in range(4):
        x = -60 + i * 300; h = 700 + rnd(i) * 300
        c.rectangle(x, 1350 - h, 260, h); fs(c, [(0.85, 0.62, 0.50), (0.78, 0.70, 0.60), (0.70, 0.58, 0.55), (0.88, 0.75, 0.55)][i], 8)
        for r in range(6):
            for k in range(3):
                c.rectangle(x + 30 + k * 75, 1350 - h + 60 + r * 110, 50, 60); c.set_source_rgb(0.55, 0.78, 0.95); c.fill()
    c.rectangle(0, 1350, W, H - 1350); c.set_source_rgb(0.55, 0.55, 0.58); c.fill()
    c.rectangle(0, 1350, W, 30); c.set_source_rgb(0.40, 0.66, 0.35); c.fill()

def room_night(c):
    grad(c, (0.10, 0.10, 0.25), (0.20, 0.16, 0.30), W, H)
    rr(c, 640, 260, 340, 420, 10); fs(c, (0.05, 0.08, 0.20), 12)
    c.arc(820, 380, 50, 0, 7); c.set_source_rgb(0.98, 0.95, 0.75); c.fill()
    for i in range(14):
        c.arc(660 + rnd(i) * 300, 300 + rnd(i + 3) * 360, 4, 0, 7); c.set_source_rgb(1, 1, 0.9); c.fill()
    c.rectangle(0, 1500, W, 420); c.set_source_rgb(0.30, 0.20, 0.18); c.fill()

def arena_bg(c, t, zoom=1.0):
    grad(c, (0.05, 0.04, 0.12), (0.18, 0.08, 0.30), W, H)
    for i in range(6):
        a = -0.6 + i * 0.24 + math.sin(t * 0.8 + i) * 0.05
        c.move_to(W / 2 + (i - 2.5) * 160, -50); c.line_to(W / 2 + math.sin(a) * 1600, 1900); c.line_to(W / 2 + math.sin(a + 0.08) * 1600, 1900); c.close_path()
        c.set_source_rgba(*(CYAN if i % 2 else (0.9, 0.3, 0.9)), 0.12); c.fill()
    for i in range(40):
        x = rnd(i) * W; y = 1500 + rnd(i + 7) * 400
        c.arc(x, y + math.sin(t * 5 + i) * 6, 34, 0, 7); c.set_source_rgb(0.12, 0.10, 0.20); c.fill()
        if i % 5 == 0:
            c.rectangle(x - 6, y - 90 + math.sin(t * 6 + i) * 10, 12, 60); c.set_source_rgba(1, 1, 0.7, 0.7); c.fill()

def scoreboard(c, x, y, a, b, w=600):
    rr(c, x - w / 2, y - 70, w, 140, 20); fs(c, DARK, 10)
    text(c, str(a), x - w / 4, y, 100, CYAN, outline=0); text(c, ':', x, y - 8, 90, WHITE, outline=0); text(c, str(b), x + w / 4, y, 100, ORNG, outline=0)

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_kid, 'ШКОЛЬНИК 14 ЛЕТ', 'ПОБЕДИЛ', 'ЧЕМПИОНОВ', 'СРОЧНО',
           'ФИНАЛ ТУРНИРА ПО КС', 'ПОСЛЕДНИЙ РАУНД  •  ОДИН ПРОТИВ ПЯТЕРЫХ  •  ЗАЛ В ШОКЕ  •  ')
    elif name == 'arena_win':
        arena_bg(c, t)
        scoreboard(c, W / 2, 420, 16, 14)
        trophy(c, W / 2, 1150, 1.0, t)
        toon(c, W / 2, 1880, 0.62, TIMUR, 'happy', t, arms=(2.6, -2.6))
        pill(c, 'ЧЕМПИОН?!', W / 2, 620, 80, lt, YEL, OUTL, -0.03)
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, TIMUR, 'shock', t, sp('M'), arms=(0.5, -2.6))
        text(c, '?!', 860, 420 + math.sin(t * 5) * 10, 200, YEL, outline=18)
    elif name == 'hero_tv':
        paint_bg(c, 'home', 1.05)
        tv(c, W / 2, 640, 640, t, photo_kid, 'ТИМУР', 'ЛУЧШИЙ', 'ИГРОК', 'ЭФИР', 'ШКОЛЬНИК-ЧЕМПИОН', 'ТИМУР  •  14 ЛЕТ  •  ')
        toon(c, 300, 1890, 0.62, TIMUR, 'shock', t, sp('M'), arms=(0.4, -2.5))
        mascot(c, 830, 1840, 0.55, t)
    elif name == 'card':
        card_full(c, 'ГОД', 'НАЗАД', lt, t)
    elif name == 'yard':
        yard_bg(c)
        toon(c, 260, 1880, 0.6, TIMUR, 'sad', t, arms=(0.2, -0.2))
        for i, st in enumerate((BULLY, DEV2, DEV3)):
            toon(c, 560 + i * 190, 1880, 0.58, st, 'happy', t + i, arms=(2.3, -0.3) if i == 0 else (0.3, -0.3), flip=-1)
        text(c, 'ХА-ХА', 760, 820 + math.sin(t * 9) * 10, 90, YEL, outline=12)
        pill(c, 'ХУДШИЙ ИГРОК', W / 2, 330, 76, lt, RED, WHITE, -0.03)
    elif name == 'bully':
        yard_bg(c); bust(c, BULLY, 'smug', t, sp('D'), arms=(2.4, -0.3))
        pill(c, 'ЗАДИРА ИЗ ДВОРА', W / 2, 300, 60, lt, WHITE, OUTL, -0.02)
    elif name == 'old_laptop':
        paint_bg(c, 'home', 1.1)
        laptop(c, W / 2, 1150, 1.25, t, True, True)
        pill(c, 'СТАРЫЙ НОУТБУК', W / 2, 330, 72, lt, YEL, OUTL, 0.02)
    elif name == 'fps':
        grad(c, (0.1, 0.1, 0.16), (0.2, 0.18, 0.26), W, H)
        game_view(c, W / 2, 740, 960, 600, t if int(t * 4) % 2 else t - 0.2, 3, fps=20, glitch=True)
        text(c, 'ЛАГАЕТ…', W / 2, 1160, 100, RED, outline=14)
        mascot(c, 180, 1840, 0.55, t)
    elif name == 'clock_room':
        room_night(c)
        rr(c, 120, 300, 380, 200, 24); fs(c, DARK, 10)
        hh = 15 + int(cl(lt / max(d, 0.3)) * 6)
        text(c, f'{hh}:00', 310, 400, 110, (0.4, 1, 0.5), outline=0)
        laptop(c, 640, 1460, 0.75, t, True)
        toon(c, 330, 1890, 0.62, TIMUR, 'angry', t, arms=(1.4, -1.4))
        pill(c, 'КАЖДЫЙ ДЕНЬ', W / 2, 760, 80, lt, YEL, OUTL, -0.02)
    elif name == 'aim':
        grad(c, (0.1, 0.1, 0.16), (0.2, 0.18, 0.26), W, H)
        hits = [cl((lt - 0.2 - i * 0.25) * 3) for i in range(3)]
        game_view(c, W / 2, 680, 960, 600, t, 3, hits)
        n = int(1000 * eo(cl(lt / max(d * 0.9, 0.3))))
        text(c, 'ПОПАДАНИЙ', W / 2, 1060, 64, WHITE, outline=10)
        text(c, str(n), W / 2, 1190, 120, YEL, outline=14)
        mascot(c, 880, 1840, 0.55, t)
    elif name == 'hero_aim':
        room_night(c); bust(c, TIMUR, 'angry', t, sp('M'), arms=(1.4, -1.4))
        headset(c, W / 2, 470, 1.75)
        pill(c, '1000 / 1000', W / 2, 300, 70, lt, GREEN, WHITE, 0.03)
    elif name == 'hero_again':
        room_night(c); bust(c, TIMUR, 'angry', t, sp('M'), head_y=900, s=2.1, arms=(2.5, -2.5))
        headset(c, W / 2, 560, 2.1)
        pill(c, 'ЕЩЁ РАЗ!', W / 2, 330, 100, lt, RED, WHITE, -0.04)
    elif name == 'team':
        yard_bg(c)
        for i, st in enumerate(TEAMS):
            q = ebk(cl((lt - i * 0.1) * 3))
            if q > 0:
                x = 140 + i * 200
                toon(c, x, 1880 - (i % 2) * 30, 0.5 * q + 0.01, st, 'happy', t + i, arms=(2.4, -0.3) if i == 0 else (0.3, -0.3))
        pill(c, 'КОМАНДА НОВИЧКОВ', W / 2, 330, 72, lt, YEL, OUTL, 0.02)
    elif name == 'bracket':
        paint_bg(c, 'stage')
        rr(c, 90, 420, 900, 760, 24); fs(c, (0.97, 0.97, 0.99), 12)
        text(c, 'ТУРНИР', W / 2, 500, 70, OUTL, outline=0)
        names = ['МЫ', '???', '???', '???', '???', '???', '???', 'ЧЕМПИОНЫ']
        for i, nm in enumerate(names):
            y = 600 + i * 70
            rr(c, 140, y - 28, 300, 56, 10); fs(c, CYAN if nm == 'МЫ' else ((1, 0.8, 0.4) if nm == 'ЧЕМПИОНЫ' else (0.9, 0.9, 0.92)), 5)
            text(c, nm, 290, y, 34, OUTL, outline=0)
        for k in range(4):
            y = 635 + k * 140
            c.move_to(440, y - 35); c.line_to(520, y - 35); c.line_to(520, y + 35); c.line_to(440, y + 35); c.set_source_rgb(*OUTL); c.set_line_width(5); c.stroke()
        for k in range(2):
            y = 705 + k * 280
            c.move_to(520, y - 70); c.line_to(620, y - 70); c.line_to(620, y + 70); c.line_to(520, y + 70); c.stroke()
        c.move_to(620, 775); c.line_to(720, 775); c.line_to(720, 915); c.line_to(620, 915); c.stroke()
        rr(c, 720, 810, 230, 70, 12); fs(c, YEL, 6); text(c, 'ФИНАЛ', 835, 845, 40, OUTL, outline=0)
        stampbox(c, 'ЗАЯВКА', W / 2, 1000, 100, (lt - 0.2) / 0.5, GREEN, -0.1)
    elif name == 'stage_final':
        arena_bg(c, t)
        scoreboard(c, W / 2, 420, 15, 15)
        pill(c, 'ПОСЛЕДНИЙ РАУНД', W / 2, 600, 70, lt, RED, WHITE, 0.03)
        for i in range(2):
            rr(c, 120 + i * 480, 1050, 360, 230, 14); fs(c, DARK, 9)
            game_view(c, 300 + i * 480, 1165, 320, 190, t + i, 1)
        toon(c, 300, 1890, 0.5, TIMUR, 'worry', t, arms=(1.3, -1.3))
        toon(c, 780, 1890, 0.5, BOSS, 'smug', t, arms=(1.3, -1.3), flip=-1)
    elif name == 'one_vs_five':
        arena_bg(c, t)
        text(c, '1', 250, 800, 300, CYAN, outline=18)
        text(c, 'VS', W / 2, 800, 120, WHITE, outline=14)
        text(c, '5', 830, 800, 300, ORNG, outline=18)
        toon(c, 250, 1700, 0.45, TIMUR, 'worry', t)
        for i in range(5):
            toon(c, 620 + (i % 3) * 140, 1600 + (i // 3) * 200, 0.3, BOSS if i == 0 else BULLY, 'smug', t + i, flip=-1)
    elif name == 'hero_calm':
        arena_bg(c, t, 1.2); bust(c, TIMUR, 'norm', t, sp('M'), arms=(1.4, -1.4))
        headset(c, W / 2, 470, 1.75)
        text(c, 'ВДОХ…', 840, 400, 80, CYAN, outline=12)
    elif name == 'five_hits':
        grad(c, (0.1, 0.1, 0.16), (0.2, 0.18, 0.26), W, H)
        hits = [cl((lt - i * d * 0.17) * 4) for i in range(5)]
        game_view(c, W / 2, 700, 960, 600, t, 3, hits[:3])
        for i in range(5):
            q = ebk(cl((lt - i * d * 0.17) * 4))
            if q > 0:
                c.save(); c.translate(160 + i * 190, 1130); c.scale(q, q)
                c.arc(0, 0, 70, 0, 7); fs(c, GREEN, 8); text(c, str(i + 1), 0, 0, 70, WHITE, outline=0); c.restore()
    elif name == 'victory':
        arena_bg(c, t)
        scoreboard(c, W / 2, 380, 16, 15)
        text(c, 'ПОБЕДА!', W / 2, 640, 170, YEL, outline=20)
        for i, st in enumerate(TEAMS):
            toon(c, 140 + i * 200, 1880 - (i % 2) * 30, 0.5, st, 'happy', t + i, arms=(2.6, -2.6))
        for i in range(30):
            y = (lt * 600 + rnd(i) * 1900) % 1900; x = rnd(i + 4) * W
            c.rectangle(x, y, 20, 34); c.set_source_rgb(*[YEL, RED, CYAN, GREEN][i % 4]); c.fill()
    elif name == 'phone':
        room_night(c)
        c.save(); c.translate(W / 2, 950); c.rotate(-0.04)
        rr(c, -300, -560, 600, 1120, 60); fs(c, DARK, 12)
        rr(c, -260, -500, 520, 1000, 30); c.set_source_rgb(0.95, 0.96, 0.99); c.fill()
        c.rectangle(-260, -500, 520, 150); c.set_source_rgb(0.25, 0.45, 0.88); c.fill()
        text(c, 'КАПИТАН ПРО-КОМАНДЫ', 0, -425, 34, WHITE, outline=0, maxw=480)
        q1 = ebk(cl((lt - 0.2) * 3)); q2 = ebk(cl((lt - 0.8) * 3))
        if q1 > 0:
            c.save(); c.translate(-30, -230); c.scale(q1, q1); rr(c, -200, -60, 400, 120, 30); fs(c, (0.88, 0.90, 0.95), 5)
            text(c, 'Видел твой финал.', 0, 0, 34, OUTL, outline=0); c.restore()
        if q2 > 0:
            c.save(); c.translate(-30, -70); c.scale(q2, q2); rr(c, -200, -60, 400, 120, 30); fs(c, (0.88, 0.90, 0.95), 5)
            text(c, 'Хочешь к нам?', 0, 0, 40, OUTL, outline=0); c.restore()
        dots = int(t * 3) % 4
        rr(c, 40, 120, 180, 80, 30); fs(c, (0.25, 0.45, 0.88), 5); text(c, '•' * max(1, dots), 130, 160, 40, WHITE, outline=0)
        c.restore()
        text(c, '!', 900, 400 + math.sin(t * 8) * 10, 200, YEL, outline=18)
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 120, 0.3, TIMUR, 'happy', t, arms=(2.6, -2.6)); text(c, 'ДА', 0, -170, 60, GREEN, outline=10)
        def o2(c):
            toon(c, 0, 120, 0.3, TIMUR, 'smug', t, arms=(0.3, -0.3)); text(c, 'НЕТ', 0, -170, 60, RED, outline=10)
        poll(c, 'А ТЫ БЫ', 'СОГЛАСИЛСЯ?', [('1. ДА, В ПРО!', o1), ('2. СВОЯ КОМАНДА', o2)], lt / 1.5, t)
