from toon import *

TAG = 'GAME & WATCH'
END_HOLD = 1.0
KEY = {'СКУЧАЮЩИХ', 'СОРОКА', 'МИЛЛИОНОВ', 'ПОЕЗДЕ', 'КАЛЬКУЛЯТОРА', 'КАЛЬКУЛЯТОР', 'ИГРУ', 'КАРМАН', 'ВОДИТЕЛЬ',
       'ЗАБОЛЕЛ', 'РУЛЬ', 'ОДОБРИЛИ', 'ГЕЙМ', 'ЭНД', 'ВОТЧ', 'СТО', 'ТЫСЯЧ', 'КРЕСТОВИНУ', 'ПИШИ', 'РИСКНУЛ', 'ЁКОИ'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 1, 'hero_shock', {'shake': 1}),
    (1, 0, 'card', {'nocap': 1}), (1, 3, 'train'),
    (2, 0, 'salary'), (2, 3, 'calc', {'shake': 1}),
    (3, 0, 'hero_idea'), (3, 5, 'sketch'),
    (4, 0, 'sick', {'shake': 1}), (4, 5, 'car'),
    (5, 0, 'boss_car'),
    (6, 0, 'hero_drive'), (6, 4, 'boss_think'),
    (7, 0, 'week'), (7, 4, 'tv_hit', {'shake': 1}),
    (8, 0, 'sold'), (8, 9, 'dpad', {'shake': 1}),
    (9, 0, 'poll', {'nocap': 1}),
]

ORG = (1.0, 0.55, 0.12); TEAL = (0.20, 0.62, 0.66); LCD = (0.72, 0.78, 0.62)
SUIT = dict(jacket=(0.30, 0.32, 0.38), pants=(0.20, 0.20, 0.24), hat='bald', hair=(0.15, 0.12, 0.10), tie=True)

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def stick(c, x, y, s, t):
    """tiny LCD juggler"""
    c.save(); c.translate(x, y); c.scale(s, s); c.set_source_rgb(0.15, 0.17, 0.14); c.set_line_width(7); c.set_line_cap(1)
    c.arc(0, -70, 14, 0, 7); c.fill()
    c.move_to(0, -55); c.line_to(0, -10); c.move_to(0, -10); c.line_to(-14, 20); c.move_to(0, -10); c.line_to(14, 20)
    up = math.sin(t * 6) * 12
    c.move_to(0, -45); c.line_to(-26, -60 - up); c.move_to(0, -45); c.line_to(26, -60 + up); c.stroke()
    for i in range(2):
        a = t * 3 + i * math.pi; c.arc(math.cos(a) * 40, -110 - abs(math.sin(a)) * 40, 9, 0, 7); c.fill()
    c.restore()

def handheld(c, x, y, s, t, rot=0.0):
    """original pocket game toy: orange body, LCD with juggler, two buttons"""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    rr(c, -230, -150, 460, 300, 30); fs(c, ORG, 10)
    rr(c, -140, -110, 280, 190, 14); fs(c, (0.25, 0.22, 0.25), 7)
    rr(c, -120, -92, 240, 154, 6); c.set_source_rgb(*LCD); c.fill()
    stick(c, 0, 40, 0.9, t)
    for sg in (-1, 1):
        c.arc(sg * 190, 40, 26, 0, 7); fs(c, RED, 7)
    text(c, '12:00', 0, 118, 28, OUTL, outline=0)
    c.restore()

def calculator(c, x, y, s, t, press=-1):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -200, -300, 400, 600, 30); fs(c, (0.30, 0.32, 0.38), 10)
    rr(c, -160, -260, 320, 120, 10); fs(c, LCD, 7)
    n = str(int(t * 7) % 9000 + 1000)
    text(c, n, 120, -200, 70, (0.15, 0.17, 0.14), align='r' if False else 'c', outline=0)
    for i in range(12):
        bx = -110 + (i % 3) * 110; by = -60 + (i // 3) * 95
        pr = (i == press)
        rr(c, bx - 42, by - 34 + (8 if pr else 0), 84, 68, 12); fs(c, (0.85, 0.85, 0.88) if not pr else YEL, 6)
    c.restore()

def train_bg(c, t, zoom=1.0):
    c.save(); c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-W / 2, -H / 2)
    grad(c, (0.55, 0.50, 0.46), (0.40, 0.34, 0.32), W, H)
    for wx in (40, 560):
        c.save(); rr(c, wx, 300, 480, 420, 40); c.clip()
        grad(c, (0.55, 0.78, 0.98), (0.85, 0.93, 1.0), W, H)
        off = (t * 900) % 600
        for k in range(-1, 3):
            hx = wx - off + k * 600
            c.move_to(hx, 720); c.curve_to(hx + 150, 520, hx + 350, 520, hx + 600, 720); c.close_path(); c.set_source_rgb(0.45, 0.70, 0.42); c.fill()
        for k in range(8):
            px = wx + ((k * 170 - t * 2600) % 700) - 100
            c.rectangle(px, 300, 16, 420); c.set_source_rgba(0.3, 0.3, 0.3, 0.5); c.fill()
        c.restore()
        rr(c, wx, 300, 480, 420, 40); c.set_source_rgb(*OUTL); c.set_line_width(14); c.stroke()
    c.rectangle(0, 1450, W, 470); c.set_source_rgb(0.30, 0.22, 0.20); c.fill()
    c.restore()

def seat(c, x, y, w):
    rr(c, x - w / 2, y - 420, w, 520, 40); fs(c, (0.20, 0.38, 0.62), 10)

def car_scene(c, t, lt, talkM=False, talkD=False):
    grad(c, (0.55, 0.78, 0.98), (0.80, 0.90, 1.0), W, H)
    off = (t * 1400) % 400
    for k in range(5):
        bx = -off + k * 400; c.rectangle(bx, 700, 260, 500); c.set_source_rgb(0.62, 0.66, 0.78); c.fill()
        for j in range(4):
            c.rectangle(bx + 40, 760 + j * 110, 60, 60); c.rectangle(bx + 150, 760 + j * 110, 60, 60); c.set_source_rgb(0.95, 0.9, 0.6); c.fill()
    c.rectangle(0, 1200, W, 720); c.set_source_rgb(0.30, 0.30, 0.34); c.fill()
    for k in range(6):
        c.rectangle(((k * 300 - t * 2200) % 1500) - 200, 1700, 160, 20); c.set_source_rgb(1, 1, 1); c.fill()
    bob = math.sin(t * 9) * 4
    c.save(); c.translate(0, bob)
    c.move_to(40, 1500); c.line_to(80, 1080); c.curve_to(200, 850, 420, 820, 700, 840); c.curve_to(860, 860, 960, 1000, 1040, 1180); c.line_to(1060, 1500); c.close_path()
    fs(c, (0.12, 0.13, 0.16), 12)
    rr(c, 130, 930, 380, 300, 30); c.set_source_rgb(0.75, 0.86, 1.0); c.fill()
    rr(c, 560, 930, 380, 300, 30); c.set_source_rgb(0.75, 0.86, 1.0); c.fill()
    c.save(); rr(c, 130, 930, 380, 300, 30); c.clip(); toon(c, 330, 1560, 0.62, BOSS, 'norm', t, talkD, flip=1); c.restore()
    c.save(); rr(c, 560, 930, 380, 300, 30); c.clip(); toon(c, 760, 1560, 0.62, DEV, 'happy', t, talkM, flip=-1)
    c.arc(880, 1180, 70, 0, 7); c.set_source_rgb(*OUTL); c.set_line_width(14); c.stroke(); c.restore()
    for wx in (230, 850):
        c.arc(wx, 1500, 95, 0, 7); fs(c, (0.15, 0.15, 0.17), 10); c.arc(wx, 1500, 40, 0, 7); fs(c, (0.7, 0.7, 0.75), 6)
    c.restore()

def wheel(c, x, y, s, t):
    c.save(); c.translate(x, y); c.rotate(math.sin(t * 2) * 0.15); c.scale(s, s)
    c.arc(0, 0, 230, 0, 7); c.set_source_rgb(*OUTL); c.set_line_width(48); c.stroke()
    c.arc(0, 0, 230, 0, 7); c.set_source_rgb(0.25, 0.25, 0.28); c.set_line_width(30); c.stroke()
    for a in (math.pi / 2, math.pi * 1.15, -math.pi * 0.15):
        c.move_to(0, 0); c.line_to(math.cos(a) * 220, math.sin(a) * 220); c.set_source_rgb(0.25, 0.25, 0.28); c.set_line_width(30); c.stroke()
    c.arc(0, 0, 55, 0, 7); fs(c, (0.3, 0.3, 0.33), 8)
    c.restore()

def photo_dev(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); handheld(c, 0, -200, 0.75, 1.3); c.restore()

def dpad(c, x, y, s, rot=0.0):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.move_to(-60, -180); c.line_to(60, -180); c.line_to(60, -60); c.line_to(180, -60); c.line_to(180, 60); c.line_to(60, 60)
    c.line_to(60, 180); c.line_to(-60, 180); c.line_to(-60, 60); c.line_to(-180, 60); c.line_to(-180, -60); c.line_to(-60, -60); c.close_path()
    fs(c, (0.18, 0.18, 0.22), 12)
    for a in range(4):
        c.save(); c.rotate(a * math.pi / 2); c.move_to(0, -150); c.line_to(-28, -105); c.line_to(28, -105); c.close_path(); c.set_source_rgb(0.45, 0.45, 0.5); c.fill(); c.restore()
    c.restore()

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_dev, 'ИГРА ИЗ КАРМАНА', '43 000 000', 'ПРОДАНО', 'СРОЧНО',
           'ИГРУШКА ДЛЯ СКУЧАЮЩИХ — ХИТ', 'ИДЕЮ ПОДСМОТРЕЛИ В ПОЕЗДЕ  •  ВСЁ НАЧАЛОСЬ С КАЛЬКУЛЯТОРА  •  ')
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
    elif name == 'card':
        card_full(c, '1979', 'ГОД', lt, t)
    elif name == 'train':
        train_bg(c, t)
        seat(c, 300, 1650, 420)
        toon(c, 300, 1780, 0.95, DEV, 'norm', t, look=(0.6, 0))
        mascot(c, 860, 1760, 0.6, t)
        pill(c, 'ИНЖЕНЕР ГУНПЭЙ ЁКОИ', W / 2, 220, 56, lt, WHITE, OUTL, 0.02)
        pill(c, 'ПОЕЗД', W / 2, 1000, 70, cl(lt - 0.3), YEL, OUTL, -0.03)
    elif name == 'salary':
        train_bg(c, t, 1.08)
        seat(c, 760, 1650, 420)
        toon(c, 760, 1780, 0.95, SUIT, 'sad', t, arms=(0.9, -0.9), flip=-1)
        calculator(c, 690, 1300, 0.28, t, press=int(t * 4) % 12)
        pill(c, 'СКУКА', 300, 600, 80, lt, WHITE, OUTL, -0.05)
    elif name == 'calc':
        train_bg(c, t, 1.25)
        calculator(c, W / 2, 900, 1.2, t, press=int(t * 5) % 12)
        c.save(); c.translate(W / 2 + 120, 1150 + abs(math.sin(t * 10)) * 40)
        rr(c, -45, 0, 90, 300, 40); fs(c, SKIN, 8); c.restore()
        pill(c, 'ТЫК-ТЫК-ТЫК', W / 2, 1600, 64, lt, YEL, OUTL, 0.03)
    elif name == 'hero_idea':
        train_bg(c, t, 1.2); bust(c, DEV, 'happy', t, sp('M'), arms=(2.4, -0.3))
        c.save(); c.translate(820, 420); k = ebk(cl(lt * 2.5)); c.scale(k, k)
        c.arc(0, 0, 90, 0, 7); fs(c, YEL, 9); rr(c, -35, 80, 70, 50, 8); fs(c, (0.7, 0.7, 0.75), 7)
        c.restore()
        pill(c, 'КАЛЬКУЛЯТОР + ИГРА', W / 2, 1120, 64, cl((lt - 0.5) * 2), YEL, OUTL, -0.03)
    elif name == 'sketch':
        paint_bg(c, 'office', 1.05)
        paper(c, W / 2, 820, 760, ['', '', '', '', '', ''], 0.03, 'ЧЕРТЁЖ')
        handheld(c, W / 2, 860, 1.25 * eo(cl(lt * 2)) + 0.01, t, 0.03)
        pill(c, 'В КАРМАН', W / 2, 1520, 80, cl(lt - 0.3), YEL, OUTL, -0.04)
        mascot(c, 880, 1780, 0.6, t)
    elif name == 'sick':
        paint_bg(c, 'boss')
        paper(c, W / 2, 640, 560, ['ВОДИТЕЛЬ', 'ПРЕЗИДЕНТА:', '', 'ЗАБОЛЕЛ', ''], -0.03, 'ЗАПИСКА')
        stampbox(c, 'КТО ПОВЕЗЁТ?', W / 2, 1130, 90, lt / 0.5, RED, -0.1)
    elif name == 'car':
        car_scene(c, t, lt)
        pill(c, 'ЁКОИ ЗА РУЛЁМ', W / 2, 330, 70, lt, YEL, OUTL, 0.03)
    elif name == 'boss_car':
        car_scene(c, t, lt, False, False)
        c.set_source_rgba(0, 0, 0, 0.35); c.paint()
        bust(c, BOSS, 'smug', t, sp('D'), head_y=760, s=1.7)
        pill(c, 'ПРЕЗИДЕНТ НИНТЕНДО', W / 2, 300, 58, lt, WHITE, OUTL, -0.02)
    elif name == 'hero_drive':
        car_scene(c, t, lt); c.set_source_rgba(0, 0, 0, 0.35); c.paint()
        bust(c, DEV, 'happy', t, sp('M'), head_y=760, s=1.7, arms=(1.2, -1.2))
        wheel(c, W / 2, 1650, 1.2, t)
    elif name == 'boss_think':
        car_scene(c, t, lt); c.set_source_rgba(0, 0, 0, 0.35); c.paint()
        bust(c, BOSS, 'norm', t, False, head_y=760, s=1.7, look=(0.5, -0.4))
        handheld(c, 820, 420, 0.55, t, 0.1)
        text(c, 'ХМ…', 250, 420, 120, WHITE, outline=14)
    elif name == 'week':
        paint_bg(c, 'boss')
        day = min(7, 1 + int(lt * 7 / max(d * 0.6, 0.3)))
        rr(c, W / 2 - 300, 340, 600, 640, 30); fs(c, WHITE, 12)
        c.rectangle(W / 2 - 300, 340, 600, 150); c.set_source_rgb(*RED); c.fill()
        text(c, 'ДЕНЬ', W / 2, 415, 70, WHITE, outline=0)
        text(c, str(day), W / 2, 720, 300, OUTL, outline=0)
        if day >= 7: stampbox(c, 'ОДОБРЕНО', W / 2, 1150, 120, (lt - d * 0.6) / 0.4, GREEN, -0.12)
    elif name == 'tv_hit':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_dev, 'ГЕЙМ ЭНД ВОТЧ', '1980', 'ГОД', 'НОВИНКА', 'ИГРА + ЧАСЫ В КАРМАНЕ',
           'ПЕРВАЯ ИГРА — «МЯЧ»  •  ПОМЕЩАЕТСЯ В КАРМАН  •  ', red_lower=False)
    elif name == 'sold':
        paint_bg(c, 'stage')
        q = eo(cl(lt / max(d * 0.8, 0.3)))
        text(c, 'ЖДАЛИ', W / 2, 330, 70, WHITE, outline=12)
        text(c, '100 000', W / 2, 450, 120, WHITE, outline=14)
        if lt > 0.4:
            c.move_to(W / 2 - 280, 470); c.line_to(W / 2 + 280, 420); c.set_source_rgb(*RED); c.set_line_width(22); c.stroke()
        text(c, 'ПРОДАЛИ', W / 2, 660, 70, YEL, outline=12)
        text(c, f'{int(43400000 * q):,}'.replace(',', ' '), W / 2, 800, 130, YEL, outline=16)
        for i in range(5):
            handheld(c, 160 + i * 190, 1150 + math.sin(t * 4 + i) * 30, 0.32, t + i, (i - 2) * 0.15)
        for i, (x, st) in enumerate([(240, DEV), (540, GIRL), (840, DEV2)]):
            toon(c, x, 1900, 0.5, st, 'happy', t + i, arms=(2.6, -2.6))
    elif name == 'dpad':
        paint_bg(c, 'rays')
        dpad(c, W / 2, 750, 1.6 * ebk(cl(lt * 2)) + 0.01, math.sin(t * 2) * 0.08)
        pill(c, 'КРЕСТОВИНА', W / 2, 1150, 100, cl(lt - 0.2), YEL, OUTL, -0.03)
        mascot(c, 280, 1880, 0.6, t); toon(c, 800, 1890, 0.5, DEV, 'happy', t, arms=(2.6, -2.6))
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 330, 0.5, DEV, 'sad', t); text(c, '…', 120, -120, 90, OUTL, outline=0)
        def o2(c):
            toon(c, -40, 330, 0.5, DEV, 'happy', t, arms=(2.6, -2.6)); handheld(c, 110, -110, 0.25, t)
        poll(c, 'А ТЫ БЫ', 'РИСКНУЛ?', [('1. ПРОМОЛЧАЛ', o1), ('2. РИСКНУЛ', o2)], lt / 1.5, t)
