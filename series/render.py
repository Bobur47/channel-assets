import cairocffi as cairo, math, json, sys, subprocess, random

W, H, FPS = 1080, 1920, 30
tim = json.load(open(sys.argv[1]))
SEGS = tim['segs']; TOTAL = tim['total']
END_HOLD = 2.8
DUR_ALL = TOTAL + END_HOLD
OUT = sys.argv[2] if len(sys.argv) > 2 else None
ONLY = [float(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None

# palette
BG = (0.07, 0.08, 0.10); SHAFT = (0.11, 0.12, 0.15); STEEL = (0.42, 0.45, 0.50)
STEEL_D = (0.28, 0.30, 0.34); WALL = (0.55, 0.58, 0.62); OUTL = (0.05, 0.05, 0.06)
SKIN = (0.95, 0.79, 0.63); HAIR = (0.22, 0.14, 0.10); HOOD = (0.96, 0.55, 0.16)
PANTS = (0.17, 0.24, 0.34); RED = (0.90, 0.16, 0.16); YEL = (1.0, 0.84, 0.15)
WHITE = (1, 1, 1); GREEN = (0.3, 0.85, 0.45)
FONT = "Fira Sans Black"

def clamp(v, a=0, b=1): return max(a, min(b, v))
def eo(t): t = clamp(t); return 1 - (1 - t) ** 3
def ebk(t):
    t = clamp(t); c = 1.7; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2
def rnd(i): return (math.sin(i * 12.9898) * 43758.5453) % 1

WORDS = [(w[0], max(w[1], w[0] + 0.18), w[2], w[3]) for w in tim['words']]
KEY = {'НЕ', 'НЕЛЬЗЯ', 'ПРЫГАЙТЕ', 'ОПАСНОЙ', 'ПРАВИЛО', 'ШАХТА', 'ПРОБЛЕМА', 'КРИЧИ', 'ЛИФТЕ', 'МАРК', 'КОЛЕНИ', 'ЛЮКОМ', 'ИДЁТ', 'ГАСНЕТ', 'НИКОМУ', 'ДВЕРИ', 'СПИНУ'}

def scene_at(t):
    if t >= TOTAL: return 16, t - TOTAL, END_HOLD
    cur = SEGS[0]
    for sg in SEGS:
        if t >= sg['start']: cur = sg
    return cur['scene'], t - cur['start'], cur['end'] - cur['start']

# ---------- drawing helpers ----------
def rr(c, x, y, w, h, r):
    c.new_sub_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); c.close_path()

def fill_stroke(c, col, lw=6, oc=OUTL):
    c.set_source_rgb(*col); c.fill_preserve(); c.set_source_rgb(*oc); c.set_line_width(lw); c.stroke()

def text(c, s, x, y, size, col=WHITE, align='c', outline=10, alpha=1.0, font=FONT, ui=False):
    if alpha <= 0: return
    c.save()
    if ui: c.identity_matrix()
    c.select_font_face(font, 0, 1); c.set_font_size(size)
    e = c.text_extents(s); tx = x - e[4] / 2 if align == 'c' else (x if align == 'l' else x - e[4])
    c.move_to(tx, y + size * 0.36); c.text_path(s)
    c.push_group()
    if outline:
        c.set_source_rgb(*OUTL); c.set_line_width(outline); c.set_line_join(1); c.stroke_preserve()
    c.set_source_rgb(*col); c.fill()
    c.pop_group_to_source(); c.paint_with_alpha(alpha); c.restore()
    return e[4]

def plaque(c, title, sub, y, p, col=RED):
    """rule plaque sliding in"""
    if p <= 0: return
    k = ebk(p); c.save(); c.identity_matrix(); c.translate(W / 2 + (1 - k) * -900, y)
    c.select_font_face(FONT, 0, 1); c.set_font_size(54); w1 = c.text_extents(title)[4]
    c.set_font_size(74); w2 = c.text_extents(sub)[4]
    w = max(w1, w2) + 90
    rr(c, -w / 2, -40, w, 80, 14); fill_stroke(c, col, 8)
    text(c, title, 0, 0, 54, WHITE, outline=0)
    rr(c, -w / 2, 52, w, 104, 14); fill_stroke(c, WHITE, 8)
    text(c, sub, 0, 104, 74, OUTL, outline=0)
    c.restore()

def stamp(c, s, x, y, size, p, col=RED, rot=-0.08):
    if p <= 0: return
    k = clamp(p * 1.6); sc = 1 + (1 - eo(k)) * 1.2
    c.save(); c.identity_matrix(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc)
    c.select_font_face(FONT, 0, 1); c.set_font_size(size); w = c.text_extents(s)[4] + 60
    c.set_line_width(12); c.set_source_rgba(*col, eo(k)); rr(c, -w / 2, -size * 0.75, w, size * 1.5, 18); c.stroke()
    text(c, s, 0, 0, size, col, outline=0, alpha=eo(k)); c.restore()

# ---------- character ----------
def guy(c, x, y, s, pose='stand', t=0, look=0, scared=0, mouth=0):
    """x,y = feet center. s = scale. height ~ 520*s"""
    c.save(); c.translate(x, y); c.scale(s, s)
    c.set_line_cap(1); c.set_line_join(1)
    breathe = math.sin(t * 2.2) * 3
    if pose == 'lie':   # top-down lying, arms spread
        c.rotate(-math.pi / 2)
        # legs
        for dx in (-34, 34):
            c.move_to(dx * 0.6, 0); c.line_to(dx, 230); c.set_line_width(44); c.set_source_rgb(*OUTL); c.stroke()
            c.move_to(dx * 0.6, 0); c.line_to(dx, 230); c.set_line_width(32); c.set_source_rgb(*PANTS); c.stroke()
        # arms out
        for sg in (-1, 1):
            c.move_to(sg * 60, -170); c.line_to(sg * 230, -150); c.set_line_width(40); c.set_source_rgb(*OUTL); c.stroke()
            c.move_to(sg * 60, -170); c.line_to(sg * 230, -150); c.set_line_width(28); c.set_source_rgb(*HOOD); c.stroke()
            c.arc(sg * 240, -150, 20, 0, 7); fill_stroke(c, SKIN, 6)
        rr(c, -72, -220, 144, 240, 50); fill_stroke(c, HOOD, 7)
        c.arc(0, -290, 74, 0, 7); fill_stroke(c, SKIN, 7)
        c.arc(0, -305, 70, math.pi, 2 * math.pi); c.set_source_rgb(*HAIR); c.fill()
        for ex in (-26, 26):
            c.arc(ex, -280, 11, 0, 7); c.set_source_rgb(*OUTL); c.fill()
        c.restore(); return
    jump = 0
    if pose == 'jump': jump = -abs(math.sin(t * 5)) * 120
    c.translate(0, jump)
    knee = 30 if pose == 'jump' else 0
    # legs
    for dx in (-30, 30):
        c.move_to(dx, -230); c.line_to(dx + (knee if dx > 0 else -knee), -120); c.line_to(dx, -15)
        c.set_line_width(46); c.set_source_rgb(*OUTL); c.stroke_preserve(); c.set_line_width(32); c.set_source_rgb(*PANTS); c.stroke()
        rr(c, dx - 30, -22, 60, 26, 12); fill_stroke(c, (0.9, 0.9, 0.92), 6)
    # arms
    if pose in ('stand', 'jump', 'scared'):
        ang = [(-1, 0.25), (1, -0.25)]
        if pose == 'jump': ang = [(-1, 1.9), (1, -1.9)]
        if pose == 'scared': ang = [(-1, 2.5), (1, -2.5)]
        for sg, a in ang:
            c.save(); c.translate(sg * 64, -400); c.rotate(a + math.sin(t * 3 + sg) * 0.04)
            c.move_to(0, 0); c.line_to(0, 150); c.set_line_width(40); c.set_source_rgb(*OUTL); c.stroke_preserve()
            c.set_line_width(28); c.set_source_rgb(*HOOD); c.stroke(); c.arc(0, 160, 20, 0, 7); fill_stroke(c, SKIN, 6); c.restore()
    # torso
    rr(c, -78, -440 + breathe, 156, 230 - breathe, 48); fill_stroke(c, HOOD, 7)
    c.move_to(-20, -380); c.line_to(-20, -320); c.move_to(20, -380); c.line_to(20, -320)
    c.set_source_rgb(*OUTL); c.set_line_width(5); c.stroke()
    if pose == 'phone':
        c.move_to(-64, -400); c.line_to(-10, -300); c.line_to(30, -380)
        c.set_line_width(40); c.set_source_rgb(*OUTL); c.stroke_preserve(); c.set_line_width(28); c.set_source_rgb(*HOOD); c.stroke()
        rr(c, 10, -440, 56, 96, 10); fill_stroke(c, (0.15, 0.15, 0.2), 6)
        c.set_source_rgba(0.5, 0.8, 1, 0.9); c.rectangle(18, -430, 40, 74); c.fill()
        c.move_to(64, -400); c.line_to(80, -250); c.set_line_width(40); c.set_source_rgb(*OUTL); c.stroke_preserve()
        c.set_line_width(28); c.set_source_rgb(*HOOD); c.stroke()
    # head
    hy = -530 + breathe
    c.arc(0, hy, 92, 0, 7); fill_stroke(c, SKIN, 7)
    c.save(); c.arc(0, hy, 92, 0, 7); c.clip()
    c.arc(0, hy - 40, 100, math.pi, 2 * math.pi); c.rectangle(-100, hy - 40, 200, 30); c.set_source_rgb(*HAIR); c.fill(); c.restore()
    c.arc(0, hy, 92, math.pi * 1.05, math.pi * 1.95); c.set_source_rgb(*OUTL); c.set_line_width(7); c.stroke()
    # eyes
    ey = hy + 10 - look * 22
    blink = (t % 3.7) < 0.12
    for ex in (-32, 32):
        if blink:
            c.move_to(ex - 12, ey); c.line_to(ex + 12, ey); c.set_line_width(6); c.set_source_rgb(*OUTL); c.stroke()
        else:
            r = 16 + scared * 8
            c.arc(ex, ey, r, 0, 7); fill_stroke(c, WHITE, 5)
            c.arc(ex, ey - look * 6, 7 - scared * 2, 0, 7); c.set_source_rgb(*OUTL); c.fill()
        # brows
        c.move_to(ex - 18, ey - 34 - scared * 10); c.line_to(ex + 18, ey - 34 - scared * 10 + (8 if ex < 0 else -8) * (1 - 2 * scared))
        c.set_line_width(7); c.set_source_rgb(*OUTL); c.stroke()
    # mouth
    my = hy + 55
    if scared > 0.5 or mouth > 0:
        c.save(); c.translate(0, my); c.scale(1, 0.6 + scared * 0.6 + mouth); c.arc(0, 0, 16, 0, 7); c.restore(); fill_stroke(c, (0.35, 0.08, 0.08), 5)
    else:
        c.move_to(-18, my); c.curve_to(-6, my - 6, 6, my - 6, 18, my); c.set_line_width(6); c.set_source_rgb(*OUTL); c.stroke()
    if scared > 0.3:  # sweat
        c.move_to(78, hy - 30); c.curve_to(92, hy - 4, 88, hy + 10, 78, hy + 12); c.curve_to(66, hy + 10, 66, hy - 4, 78, hy - 30)
        fill_stroke(c, (0.55, 0.8, 1), 4)
    c.restore()

def villain(c, x, y, s, t, walk=True):
    """dark silhouette with glowing eyes, feet at x,y"""
    c.save(); c.translate(x, y); c.scale(s, s)
    ph = math.sin(t * 6) if walk else 0
    for dx, sg in ((-28, 1), (28, -1)):
        c.move_to(dx, -220); c.line_to(dx + ph * 30 * sg, 0); c.set_line_width(40); c.set_source_rgb(0.02, 0.02, 0.03); c.stroke()
    rr(c, -80, -460, 160, 260, 50); c.set_source_rgb(0.02, 0.02, 0.03); c.fill()
    c.arc(0, -540, 88, 0, 7); c.fill()
    c.move_to(-110, -560); c.line_to(110, -560); c.line_to(70, -640); c.line_to(-70, -640); c.close_path(); c.fill()  # hat
    for ex in (-28, 28):
        c.arc(ex, -530, 9, 0, 7); c.set_source_rgb(1, 0.25, 0.2); c.fill()
    c.restore()

# ---------- environment ----------
def shaft_bg(c, t, speed=0):
    c.set_source_rgb(*SHAFT); c.paint()
    off = (t * speed) % 240
    # brick-ish concrete panels
    c.set_source_rgb(0.09, 0.10, 0.13)
    for yy in range(-240, H + 240, 240):
        y0 = yy + off
        c.rectangle(0, y0, W, 8); c.fill()
    # rails
    for xx in (170, 910):
        c.rectangle(xx - 14, 0, 28, H); c.set_source_rgb(*STEEL_D); c.fill()
        for yy in range(-120, H + 120, 120):
            c.rectangle(xx - 22, yy + (off % 120), 44, 10); c.set_source_rgb(*STEEL); c.fill()
    # floor numbers on wall
    if speed:
        for k, yy in enumerate(range(-480, H + 480, 480)):
            y0 = yy + (t * speed) % 480
            text(c, str(14 - int((t * speed) // 480) + k), 90, y0, 60, (0.3, 0.32, 0.38), outline=0)

def cabin(c, x, y, w, h, light=1.0, t=0, doors_gap=0, hatch=True):
    """outside view (cross-section) of cabin, interior visible. returns interior rect"""
    # cables
    c.set_source_rgb(*STEEL); c.set_line_width(8)
    for dx in (-30, 0, 30):
        c.move_to(x + w / 2 + dx, y); c.line_to(x + w / 2 + dx, -50); c.stroke()
    rr(c, x - 20, y - 30, w + 40, h + 60, 18); fill_stroke(c, STEEL_D, 8)
    c.rectangle(x, y, w, h)
    g = cairo.LinearGradient(0, y, 0, y + h)
    g.add_color_stop_rgb(0, WALL[0] * (0.25 + 0.75 * light), WALL[1] * (0.25 + 0.75 * light), WALL[2] * (0.25 + 0.75 * light))
    g.add_color_stop_rgb(1, 0.35 * (0.3 + 0.7 * light), 0.37 * (0.3 + 0.7 * light), 0.41 * (0.3 + 0.7 * light))
    c.set_source(g); c.fill()
    # handrail
    c.rectangle(x + 30, y + h * 0.55, w - 60, 12); c.set_source_rgb(0.7 * light + 0.15, 0.72 * light + 0.15, 0.75 * light + 0.15); c.fill()
    # floor
    c.rectangle(x, y + h - 26, w, 26); c.set_source_rgb(0.2, 0.2, 0.22); c.fill()
    # ceiling lamp
    c.rectangle(x + w / 2 - 90, y + 8, 180, 18); c.set_source_rgb(1, 0.96, 0.8) if light > 0.5 else c.set_source_rgb(0.25, 0.25, 0.27); c.fill()
    if hatch:
        c.rectangle(x + w / 2 - 70, y - 30, 140, 30); c.set_source_rgb(0.2, 0.21, 0.24); c.fill()
    # panel
    rr(c, x + w - 70, y + h * 0.35, 40, 110, 8); c.set_source_rgb(0.25, 0.26, 0.3); c.fill()
    for k in range(4):
        c.arc(x + w - 50, y + h * 0.35 + 20 + k * 24, 7, 0, 7); c.set_source_rgb(*(YEL if k == 1 else (0.5, 0.5, 0.55))); c.fill()
    c.set_source_rgb(*OUTL); c.set_line_width(8); c.rectangle(x, y, w, h); c.stroke()
    if light < 1:  # darkness + emergency glow
        c.rectangle(x, y, w, h); c.set_source_rgba(0, 0, 0.02, 0.75 * (1 - light)); c.fill()
    return (x, y, w, h)

def darkness(c, a):
    if a > 0: c.set_source_rgba(0, 0, 0, a); c.paint()

def hud(c, t, i):
    """top HUD: floor indicator + signal/battery"""
    floor = 14
    rr(c, 40, 150, 230, 120, 18); fill_stroke(c, (0.05, 0.05, 0.07), 6, (0.3, 0.3, 0.35))
    text(c, 'ЭТАЖ', 80, 185, 30, (0.6, 0.6, 0.65), 'l', outline=0)
    col = RED if i >= 3 else (0.4, 1, 0.5)
    shown = '14' if i < 3 else ('13½' if (t * 3) % 2 > 0.4 else '')
    text(c, '▼' if i >= 3 else '■', 90, 235, 40, col, 'l', outline=0)
    text(c, shown, 150, 235, 64, col, 'l', outline=0)
    # time
    rr(c, W - 270, 150, 230, 120, 18); fill_stroke(c, (0.05, 0.05, 0.07), 6, (0.3, 0.3, 0.35))
    text(c, 'ВРЕМЯ', W - 230, 185, 30, (0.6, 0.6, 0.65), 'l', outline=0)
    mm = int(t // 20)
    text(c, '00:%02d' % min(59, mm), W - 230, 235, 58, WHITE, 'l', outline=0)

def captions(c, t):
    cur = None
    for a, b, w, role in WORDS:
        if a <= t < b + 0.25: cur = (a, w, role)
    if not cur: return
    a, w, role = cur; up = w.upper().strip('«»')
    p = eo((t - a) / 0.12); sc = 0.85 + 0.15 * p
    col = YEL if up.strip('.,:;!?…—') in KEY else WHITE
    if role == 'W': col = RED
    if role == 'M': col = (1.0, 0.62, 0.2)
    c.save(); c.translate(W / 2, 1450); c.scale(sc, sc)
    size = 118 if len(up) < 9 else (98 if len(up) < 12 else 82)
    text(c, up, 0, 0, size, col, outline=18)
    c.restore()

def vignette(c):
    g = cairo.RadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1250)
    g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(1, 0, 0, 0, 0.7)
    c.set_source(g); c.paint()

def header(c, p):
    rr(c, W / 2 - 290, 40, 580, 84, 16); fill_stroke(c, RED, 7)
    text(c, 'ЛИФТ ПАДАЕТ', W / 2, 82, 58, WHITE, outline=0)

# ---------- scenes ----------
CX, CY, CW, CH = 240, 520, 600, 760   # cabin in shaft view

def sc0(c, lt, d, t):   # hook: cabin falling
    shaft_bg(c, t, speed=1400)
    sh = math.sin(t * 60) * 8
    c.save(); c.translate(sh, 0)
    cabin(c, CX, CY, CW, CH, light=1 if (t * 8) % 2 > 0.3 else 0.5, t=t)
    guy(c, W / 2, CY + CH - 26, 1.05, 'scared', t, scared=1)
    c.restore()
    # speed lines
    c.set_source_rgba(1, 1, 1, 0.25); c.set_line_width(5)
    for k in range(14):
        xx = (rnd(k) * W); yy = ((rnd(k + 9) * H) - t * 2600) % H
        c.move_to(xx, yy); c.line_to(xx, yy + 160); c.stroke()
    stamp(c, 'НЕ ПРЫГАЙТЕ', W / 2, 1720, 96, (lt - d * 0.55) / 0.4)

def sc1(c, lt, d, t):   # standing = dangerous pose
    shaft_bg(c, t, speed=0)
    cabin(c, CX, CY, CW, CH, t=t)
    guy(c, W / 2, CY + CH - 26, 1.05, 'stand', t)
    # danger highlight on legs
    p = eo((lt - 0.6) / 0.4)
    if p > 0:
        c.set_source_rgba(*RED, 0.35 * p + 0.15 * math.sin(t * 8) * p); rr(c, W / 2 - 80, CY + CH - 280, 160, 260, 30); c.fill()
        c.set_source_rgba(*RED, p); c.set_line_width(8); rr(c, W / 2 - 80, CY + CH - 280, 160, 260, 30); c.stroke()
    plaque(c, 'САМАЯ ОПАСНАЯ', 'ПОЗА: СТОЯ', 330, (lt - 0.3) / 0.5)

def sc2(c, lt, d, t):   # Mark intro
    c.set_source_rgb(*BG); c.paint()
    # hallway elevator doors background
    c.rectangle(0, 0, W, H); g = cairo.LinearGradient(0, 0, 0, H); g.add_color_stop_rgb(0, 0.16, 0.17, 0.22); g.add_color_stop_rgb(1, 0.08, 0.08, 0.1); c.set_source(g); c.fill()
    rr(c, 190, 380, 700, 1060, 10); fill_stroke(c, STEEL_D, 10)
    c.rectangle(230, 420, 305, 1020); fill_stroke(c, STEEL, 6); c.rectangle(545, 420, 305, 1020); fill_stroke(c, STEEL, 6)
    rr(c, 440, 300, 200, 64, 10); fill_stroke(c, (0.05, 0.05, 0.07), 5)
    text(c, '14', W / 2, 332, 48, (0.4, 1, 0.5), outline=0)
    c.rectangle(0, 1440, W, 480); c.set_source_rgb(0.12, 0.11, 0.12); c.fill()
    guy(c, W / 2, 1440, 1.25 * (0.97 + 0.03 * eo(lt)), 'stand', t)
    # tag
    p = eo((lt - 0.2) / 0.5)
    if p > 0:
        c.set_source_rgba(1, 1, 1, p); c.set_line_width(5); c.move_to(W / 2 + 120, 760); c.line_to(W / 2 + 260, 620); c.stroke()
        rr(c, W / 2 + 230, 520, 300, 110, 14); c.set_source_rgba(*RED, p); c.fill()
        text(c, 'МАРК, 25', W / 2 + 380, 575, 60, WHITE, outline=0, alpha=p)
    q = eo((lt - d * 0.6) / 0.4)
    text(c, '00:00', W / 2, 220, 90, WHITE, alpha=q)

def sc3(c, lt, d, t):   # cable snap, dark, drop 1m
    drop = 0
    k = lt / d
    if k > 0.55: drop = eo((k - 0.55) / 0.15) * 140
    sh = 0
    if 0.55 < k < 0.85: sh = math.sin(t * 70) * 22 * (1 - (k - 0.55) / 0.3)
    c.save(); c.translate(sh, drop * 0.0)
    shaft_bg(c, t, speed=0)
    light = 1 if k < 0.3 else (0.0 if k > 0.36 else (1 if (t * 20) % 2 > 1 else 0))
    c.translate(0, drop)
    cabin(c, CX, CY, CW, CH, light=light, t=t)
    guy(c, W / 2, CY + CH - 26, 1.05, 'scared' if k > 0.3 else 'stand', t, scared=1 if k > 0.3 else 0)
    c.restore()
    if k < 0.3:   # snapping cable spark
        c.set_source_rgba(1, 0.9, 0.3, 0.9)
        for j in range(10):
            a = rnd(j + int(t * 30)) * 6.28; r = 30 + rnd(j * 3) * 60
            c.move_to(W / 2, 200); c.line_to(W / 2 + math.cos(a) * r, 200 + math.sin(a) * r); c.set_line_width(5); c.stroke()
        text(c, 'ЩЁЛК!', W / 2 + 180, 180, 90, YEL)
    if k > 0.36 and k < 0.55: darkness(c, 0.35)
    if k > 0.6:
        text(c, '−1 М', W - 160, CY + CH / 2 + drop, 110, RED, alpha=eo((k - 0.6) / 0.1))
        c.set_source_rgb(*RED); c.set_line_width(10); c.move_to(W - 160, CY + 140); c.line_to(W - 160, CY + CH / 2 - 60 + drop); c.stroke()

def sc3b(c, lt, d, t):   # Mark shouts for help in the dark
    sh = math.sin(t * 50) * 6
    c.save(); c.translate(sh, 140)
    shaft_bg(c, t)
    cabin(c, CX, CY, CW, CH, light=0.3 + 0.25 * (math.sin(t * 23) > 0.6), t=t)
    guy(c, W / 2, CY + CH - 26, 1.05, 'scared', t, scared=1, mouth=0.8)
    c.restore()
    p = eo(lt / 0.25)
    c.save(); c.translate(W / 2 + 170, 470); c.scale(0.7 + 0.3 * p, 0.7 + 0.3 * p); c.rotate(-0.05)
    rr(c, -250, -80, 500, 160, 36); fill_stroke(c, WHITE, 8)
    c.move_to(-60, 78); c.line_to(-120, 170); c.line_to(10, 78); c.close_path(); c.set_source_rgb(*WHITE); c.fill()
    text(c, 'ПОМОГИТЕ!', 0, 0, 84, RED, outline=0)
    c.restore()
    # sound-wave arcs bouncing off the walls
    for k in range(3):
        r = 60 + ((lt * 300 + k * 90) % 270)
        c.arc(W / 2, CY + 240 + 140, r, -2.4, -0.7); c.set_source_rgba(1, 1, 1, 0.4 * (1 - (r - 60) / 270)); c.set_line_width(6); c.stroke()

def sc4(c, lt, d, t):   # urge to jump -> NO
    shaft_bg(c, t, speed=600 * clamp(1 - lt / d))
    cabin(c, CX, CY, CW, CH, light=0.35, t=t)
    guy(c, W / 2, CY + CH - 26, 1.05, 'jump', t, scared=0.6)
    text(c, 'ПЕРВЫЙ ПОРЫВ:', W / 2, 340, 64, WHITE, alpha=eo(lt / 0.3), ui=True)
    text(c, 'ПРЫГНУТЬ', W / 2, 420, 86, YEL, alpha=eo((lt - 0.3) / 0.3), ui=True)
    p = (lt - d * 0.72) / 0.3
    if p > 0:
        darkness(c, 0.4 * clamp(p))
        stamp(c, 'НЕЛЬЗЯ', W / 2, 900, 170, p)

def sc5(c, lt, d, t):   # knees break
    c.set_source_rgb(*BG); c.paint()
    c.save(); c.translate(W / 2, 2250); c.scale(2.3, 2.3)
    guy(c, 0, 0, 1.0, 'jump', 0.31)
    c.restore()
    p = eo((lt - d * 0.5) / 0.25)
    if p > 0:
        for kx in (W / 2 - 150, W / 2 + 150):
            c.arc(kx, 1690, 120, 0, 7); c.set_source_rgba(*RED, 0.3 * p); c.fill()
            c.set_source_rgba(1, 1, 1, p); c.set_line_width(10)
            pts = [(-60, -40), (-15, -5), (-35, 20), (20, 35), (0, 60), (50, 80)]
            c.move_to(kx + pts[0][0], 1690 + pts[0][1])
            for q in pts[1:]: c.line_to(kx + q[0], 1690 + q[1])
            c.stroke()
    text(c, '? СЕКУНДА ?', W / 2, 360, 110, YEL, alpha=eo(lt / 0.4), ui=True)
    text(c, 'УДАРА НЕ УГАДАТЬ', W / 2, 480, 62, WHITE, alpha=eo((lt - 0.3) / 0.4), ui=True)
    stamp(c, 'ПЕРЕЛОМ', W / 2, 1150, 110, (lt - d * 0.55) / 0.3)

def sc6(c, lt, d, t):   # rule 1 lie down, top-down
    c.set_source_rgb(0.22, 0.22, 0.25); c.paint()
    # floor tiles
    c.set_source_rgb(0.26, 0.26, 0.3)
    for yy in range(0, H, 160):
        for xx in range(0, W, 160):
            if (xx // 160 + yy // 160) % 2: c.rectangle(xx, yy, 160, 160); c.fill()
    c.set_source_rgb(*OUTL); c.set_line_width(30); c.rectangle(60, 380, W - 120, 1280); c.stroke()
    p = eo(lt / 0.6)
    c.save(); c.translate(W / 2, 1030); c.scale(0.4 + 0.75 * p, 0.4 + 0.75 * p)
    guy(c, 0, 0, 1.15, 'lie', t)
    c.restore()
    plaque(c, 'ПРАВИЛО 1', 'ЛЕЧЬ НА СПИНУ', 200, (lt - 0.1) / 0.5)

def sc7(c, lt, d, t):   # impact spread: legs vs body
    c.set_source_rgb(*BG); c.paint()
    # left: standing w/ red legs; right: lying w/ spread heat
    text(c, 'СТОЯ', 280, 340, 70, WHITE)
    text(c, 'ЛЁЖА', 800, 340, 70, WHITE)
    guy(c, 280, 1150, 0.95, 'stand', t)
    p = 0.5 + 0.5 * math.sin(t * 7)
    c.set_source_rgba(*RED, 0.45 + 0.3 * p); rr(c, 200, 920, 160, 230, 30); c.fill()
    text(c, '100%', 280, 1260, 80, RED)
    c.save(); c.translate(800, 760); c.scale(0.62, 0.62); guy(c, 0, 0, 1, 'lie', t); c.restore()
    q = eo((lt - 0.8) / 0.6)
    c.set_source_rgba(1, 0.6, 0.1, 0.22 * q); rr(c, 610, 560, 380, 440, 60); c.fill()
    text(c, '÷ ВСЁ ТЕЛО', 800, 1260, 66, YEL, alpha=q)
    c.set_source_rgba(1, 1, 1, 0.25); c.rectangle(538, 330, 4, 1000); c.fill()

def sc8(c, lt, d, t):   # rule 2 doors -> shaft
    shaft_bg(c, t)
    # floor slabs: cabin stuck between floors
    for fy in (360, 1260):
        c.rectangle(0, fy, W, 90); c.set_source_rgb(0.3, 0.3, 0.33); c.fill()
        c.rectangle(0, fy - 420, 150, 420); c.set_source_rgb(0.2, 0.18, 0.2); c.fill()
    cabin(c, CX, 760, CW, 640, light=0.35, t=t)
    gap = 40 * eo((lt - 0.4) / 0.6)
    # gap glow to void
    c.rectangle(CX + CW - 10, 760 + 640, 30, 330); c.set_source_rgb(0, 0, 0); c.fill()
    text(c, 'ПУСТОТА', CX + CW - 60, 1620, 56, RED, alpha=eo((lt - d * 0.5) / 0.4))
    c.set_source_rgba(*RED, eo((lt - d * 0.5) / 0.4)); c.set_line_width(8); c.move_to(CX + CW + 40, 1560); c.line_to(CX + CW + 10, 1460); c.stroke()
    guy(c, W / 2, 760 + 640 - 26, 0.9, 'stand', t)
    plaque(c, 'ПРАВИЛО 2', 'НЕ ОТКРЫВАТЬ ДВЕРИ', 200, (lt - 0.1) / 0.5)

def phone_ui(c, lt, d, t, calling=False, nobody=False):
    c.set_source_rgb(0.04, 0.04, 0.06); c.paint()
    c.save(); s = 0.9 + 0.1 * eo(lt / 0.4); c.translate(W / 2, 980); c.scale(s, s)
    rr(c, -330, -660, 660, 1320, 70); fill_stroke(c, (0.08, 0.08, 0.1), 14, (0.3, 0.3, 0.35))
    rr(c, -300, -620, 600, 1240, 50); c.set_source_rgb(0.11, 0.13, 0.19); c.fill()
    # status bar
    for k in range(4):
        c.rectangle(-260 + k * 22, -560 - k * 12, 14, 20 + k * 12)
        c.set_source_rgb(*(WHITE if k == 0 else (0.3, 0.3, 0.35))); c.fill()
    text(c, '3%', 230, -560, 40, RED, outline=0)
    text(c, 'ДИСПЕТЧЕР', 0, -330, 74, WHITE, outline=0)
    text(c, 'ЛИФТОВАЯ СЛУЖБА', 0, -250, 36, (0.6, 0.65, 0.75), outline=0)
    c.arc(0, -40, 120, 0, 7); c.set_source_rgb(0.25, 0.3, 0.42); c.fill()
    text(c, 'Д', 0, -40, 120, WHITE, outline=0)
    if calling:
        dots = '.' * (int(t * 2) % 4)
        text(c, ('ГУДКИ' + dots) if not nobody else 'НЕТ ОТВЕТА', 0, 200, 60, RED if nobody else YEL, outline=0)
        for k in range(3):   # ripples
            r = 130 + ((t * 120 + k * 60) % 180)
            c.arc(0, -40, r, 0, 7); c.set_source_rgba(1, 1, 1, 0.3 * (1 - (r - 130) / 180)); c.set_line_width(4); c.stroke()
    c.arc(0, 440, 70, 0, 7); c.set_source_rgb(*(RED if calling else GREEN)); c.fill()
    c.restore()

def sc9(c, lt, d, t):
    phone_ui(c, lt, d, t, calling=lt > d * 0.6)
    plaque(c, 'СЕТЬ', '1 ПОЛОСКА', 200, (lt - 0.2) / 0.5, col=(0.2, 0.4, 0.8))

def sc10(c, lt, d, t):
    phone_ui(c, lt + 1, d, t, calling=True, nobody=lt > d * 0.45)

def sc11(c, lt, d, t):   # on paper 15 min -> 1 problem
    c.set_source_rgb(0.93, 0.9, 0.82); c.paint()
    c.set_source_rgba(0, 0, 0, 0.06)
    for yy in range(300, H, 90): c.rectangle(80, yy, W - 160, 3); c.fill()
    text(c, 'НА БУМАГЕ:', W / 2, 520, 84, OUTL, outline=0, alpha=eo(lt / 0.3))
    text(c, '15 МИН', W / 2, 760, 220, (0.15, 0.55, 0.25), outline=0, alpha=eo((lt - 0.4) / 0.4))
    text(c, 'ДО СПАСЕНИЯ', W / 2, 920, 70, OUTL, outline=0, alpha=eo((lt - 0.6) / 0.4))
    p = (lt - d * 0.58) / 0.3
    if p > 0:
        c.set_source_rgba(*RED, clamp(p)); c.set_line_width(22)
        c.move_to(180, 700); c.line_to(180 + 720 * eo(p), 820); c.stroke()
        stamp(c, '1 ПРОБЛЕМА', W / 2, 1180, 120, (lt - d * 0.7) / 0.3)

def sc12(c, lt, d, t):   # someone walks on roof
    shaft_bg(c, t)
    cabin(c, CX, CY + 160, CW, CH, light=0.25, t=t)
    guy(c, W / 2, CY + 160 + CH - 26, 1.0, 'scared', t, scared=0.7, look=1)
    vx = 260 + eo(lt / d) * 280
    villain(c, vx, CY + 130, 0.72, t, walk=True)
    # footstep marks
    for k in range(int(lt * 2)):
        x = 280 + k * 70
        if x < vx: text(c, '•', x, CY + 110, 40, (0.5, 0.5, 0.55), outline=0)
    text(c, 'ТУК', 220 + (int(t * 2) % 3) * 90, CY + 300, 70, YEL, alpha=0.5 + 0.5 * math.sin(t * 9))
    darkness(c, 0.15)

def sc13(c, lt, d, t):   # under the hatch, looking up
    c.set_source_rgb(0.12, 0.13, 0.16); c.paint()
    # ceiling with hatch from below (perspective)
    c.rectangle(0, 0, W, 760); c.set_source_rgb(0.2, 0.21, 0.25); c.fill()
    rr(c, W / 2 - 240, 220, 480, 360, 10); fill_stroke(c, (0.3, 0.31, 0.35), 10)
    for k in range(5): c.rectangle(W / 2 - 220, 250 + k * 64, 440, 10); c.set_source_rgb(0.18, 0.18, 0.21); c.fill()
    # shadow of feet through gaps
    p = eo(lt / (d * 0.7))
    c.set_source_rgba(0, 0, 0, 0.75 * p)
    for dx in (-80, 60):
        c.rectangle(W / 2 + dx, 240, 70, 320); c.fill()
    # thin light around hatch edge
    c.set_source_rgba(1, 0.9, 0.6, 0.6 * (0.6 + 0.4 * math.sin(t * 3))); c.set_line_width(4); rr(c, W / 2 - 244, 216, 488, 368, 10); c.stroke()
    guy(c, W / 2, 1960, 1.6, 'scared', t, scared=1, look=1)
    text(c, 'НАД ЛЮКОМ', W / 2, 200, 78, RED, alpha=eo((lt - d * 0.5) / 0.3), ui=True)

def sc14(c, lt, d, t):  # whisper
    c.set_source_rgb(0.03, 0.03, 0.04); c.paint()
    c.save(); c.translate(W / 2, 1000); s = 1.0 + 0.08 * lt / d; c.scale(s, s)
    guy(c, 0, 820, 1.7, 'scared', t, scared=1, look=1)
    c.restore()
    darkness(c, 0.45)
    p = eo((lt - d * 0.35) / 0.4)
    if p > 0:
        c.save(); c.translate(W / 2, 330); c.scale(0.8 + 0.2 * p, 0.8 + 0.2 * p)
        rr(c, -380, -110, 760, 220, 40); c.set_source_rgba(0.95, 0.95, 0.95, p); c.fill()
        c.move_to(-40, 100); c.line_to(0, 190); c.line_to(50, 100); c.fill()
        text(c, '«МАРК… НЕ КРИЧИ»', 0, 0, 72, RED, outline=0, alpha=p)
        c.restore()

def sc15(c, lt, d, t):  # final: he told no one -> series 2
    c.set_source_rgb(0.03, 0.03, 0.04); c.paint()
    c.save(); c.translate(W / 2, 1180)
    guy(c, 0, 380, 1.15, 'scared', t, scared=1, look=0.6)
    c.restore()
    p = eo((lt - 0.2) / 0.5)
    text(c, 'ОН НИКОМУ', W / 2, 330, 96, WHITE, alpha=p, ui=True)
    text(c, 'НЕ ГОВОРИЛ', W / 2, 440, 96, YEL, alpha=eo((lt - 0.5) / 0.5), ui=True)

def sc_end(c, lt, d, t):
    c.set_source_rgb(0.03, 0.03, 0.04); c.paint()
    g = cairo.RadialGradient(W / 2, 1100, 50, W / 2, 1100, 700)
    g.add_color_stop_rgba(0, 0.6, 0.05, 0.05, 0.85); g.add_color_stop_rgba(1, 0, 0, 0, 0)
    c.set_source(g); c.paint()
    villain(c, W / 2, 1500, 1.4, t, walk=False)
    stamp(c, 'СЕРИЯ 2', W / 2, 520, 170, lt / 0.4, col=RED, rot=-0.05)
    text(c, 'ПОДПИШИСЬ,', W / 2, 1650, 80, WHITE, alpha=eo((lt - 0.6) / 0.4))
    text(c, 'ЧТОБЫ НЕ ПРОПУСТИТЬ', W / 2, 1750, 64, YEL, alpha=eo((lt - 0.8) / 0.4))

SC = {0: sc0, 1: sc1, 2: sc2, 3: sc3, 4: sc4, 5: sc5, 6: sc6, 7: sc7, 8: sc8, 9: sc9, 10: sc10, 11: sc11, 12: sc12, 13: sc13, 14: sc14, 15: sc15, 16: sc_end, 17: sc3b}
NOHUD = {2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17}


# ================= PRO EDIT: camera, cuts, shake, transitions, grain =================
FY = CY + CH - 26 - 560          # Mark's face y inside cabin shots
FOC = {0: (W/2, FY + 20), 1: (W/2, FY + 260), 3: (W/2, FY + 40), 17: (W/2, FY + 160), 4: (W/2, FY + 40),
       8: (W/2, 1000), 12: (W/2, 620), 13: (W/2, 820), 14: (W/2, 920), 15: (W/2, 950),
       2: (W/2, 800), 9: (W/2, 900), 10: (W/2, 900), 6: (W/2, 1030), 5: (W/2, 1600), 7: (W/2, 900), 11: (W/2, 760)}
ZOOM = {'wide': 1.0, 'med': 1.32, 'close': 1.75, 'xclose': 2.3}
CYCLE = {0: ['wide', 'close', 'med'], 1: ['med', 'wide'], 3: ['wide', 'close', 'wide'], 17: ['med', 'close'],
         4: ['med', 'wide', 'close'], 8: ['wide', 'med'], 12: ['wide', 'med', 'wide'], 13: ['wide', 'med'],
         14: ['med', 'close', 'xclose'], 15: ['wide', 'med', 'close'], 2: ['wide', 'med'], 9: ['wide', 'med'], 10: ['med', 'wide'],
         6: ['wide', 'med'], 5: ['wide'], 7: ['wide'], 11: ['wide']}
# cut list: per segment, cut at word starts after a breath (gap>0.1s) once >=1.6s passed, or hard after 2.8s
CUTS = []
for sg in SEGS:
    ws = [w for w in WORDS if sg['start'] <= w[0] < sg['end']]
    last = sg['start']; k = 0; CUTS.append((sg['start'], sg['scene'], 0))
    for j in range(1, len(ws)):
        gap = ws[j][0] - ws[j - 1][1]
        el = ws[j][0] - last
        if (el >= 1.6 and gap > 0.1) or el >= 2.8:
            k += 1; last = ws[j][0]; CUTS.append((ws[j][0] - 0.03, sg['scene'], k))
def shot_at(t):
    cur = CUTS[0]
    for cu in CUTS:
        if t >= cu[0]: cur = cu
    return cur
# impacts (sync with sound design)
def segof(sc):
    for sg in SEGS:
        if sg['scene'] == sc: return sg['start'], sg['end']
IMP = [(0.0, 1.0)]
a, b = segof(3); IMP += [(a + 0.1, 0.5), (a + (b - a) * 0.58, 1.0)]
a, b = segof(4); IMP += [(a + (b - a) * 0.72, 0.8)]
a, b = segof(5); IMP += [(a + (b - a) * 0.55, 0.7)]
a, b = segof(11); IMP += [(a + (b - a) * 0.7, 0.6)]
a, b = segof(15); IMP += [(a, 0.9)]
a, b = segof(13); IMP += [(a + (b - a) * 0.72, 0.35)]
def shake(t):
    sx = sy = rot = 0
    for t0, g in IMP:
        dt = t - t0
        if 0 <= dt < 0.5:
            e = g * (1 - dt / 0.5) ** 2
            sx += math.sin(dt * 90) * 26 * e; sy += math.cos(dt * 77) * 20 * e; rot += math.sin(dt * 60) * 0.012 * e
    return sx, sy, rot
def word_punch(t):
    for a, b, w, role in WORDS:
        if a <= t < a + 0.3 and (w.upper().strip('.,:;!?…—«»') in KEY or role == 'M'):
            return 0.06 * (1 - (t - a) / 0.3) ** 2
    return 0
_grain = []
_rg = random.Random(5)
for k in range(6):
    g = cairo.ImageSurface(cairo.FORMAT_ARGB32, W // 3, H // 3)
    import array
    buf = g.get_data()
    data = bytearray(len(buf))
    for p in range(0, len(data), 4):
        v = _rg.randint(0, 255); a_ = 18
        data[p] = data[p + 1] = data[p + 2] = v * a_ // 255; data[p + 3] = a_
    buf[:] = bytes(data); g.mark_dirty(); _grain.append(g)
prevsurf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)

surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
def frame(t):
    c = cairo.Context(surf)
    c.set_antialias(cairo.ANTIALIAS_GOOD)
    i, lt, d = scene_at(t)
    c.save()
    if i != 16:
        st, sc_, k = shot_at(t)
        cyc = CYCLE.get(i, ['wide'])
        fr = cyc[k % len(cyc)]
        z = ZOOM[fr]
        fx, fy = FOC.get(i, (W / 2, H / 2)) if fr != 'wide' else (W / 2, H / 2)
        # slow push inside the shot + word punch
        z *= 1 + 0.035 * clamp((t - st) / 3.0) + word_punch(t)
        fx = clamp(fx, W / (2 * z), W - W / (2 * z)); fy = clamp(fy, H / (2 * z), H - H / (2 * z))
        sx, sy, rot = shake(t)
        c.translate(W / 2 + sx, H / 2 + sy); c.rotate(rot); c.scale(z, z); c.translate(-fx, -fy)
    SC[i](c, lt, d, t)
    c.restore()
    if i not in NOHUD: hud(c, t, i)
    if i != 16: header(c, 1)
    vignette(c)
    # grain
    c.save(); c.scale(3, 3); c.set_source_surface(_grain[int(t * 24) % 6], 0, 0); c.paint(); c.restore()
    if i != 16: captions(c, t)
    # transitions on scene change: whip (smear) or flash on impact scenes
    if lt < 0.14 and t > 0.2:
        p = lt / 0.14
        if i in (3, 4, 11, 15, 16, 17):
            c.set_source_rgba(1, 1, 1, (1 - p) * 0.55); c.paint()
        else:
            src = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cc = cairo.Context(src)
            cc.set_source_surface(surf, 0, 0); cc.paint()
            off = (1 - eo(p)) * 260
            c.set_source_rgb(0, 0, 0); c.paint()
            for kk in range(5):
                c.set_source_surface(src, -off + kk * off / 4, 0); c.paint_with_alpha(0.32 if kk == 0 else 0.2)
    return surf

if ONLY:
    for tt in ONLY:
        frame(tt).write_to_png('prev_%05.1f.png' % tt)
    sys.exit()

N = int(DUR_ALL * FPS)
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', '%dx%d' % (W, H), '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for n in range(N):
    frame(n / FPS); surf.flush()
    ff.stdin.write(bytes(surf.get_data()))
ff.stdin.close(); ff.wait()
print('done', N)
