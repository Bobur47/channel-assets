# 2D "toon" engine for «Как Делали Игры» (style like the «Самый богатый» series):
# flat cartoon, thick dark outlines, blurred backgrounds, hard cuts every 1-2 s,
# TV / phone / paper UI cards, word captions, top-left series tag, poll end card.
# usage: toon.py tim.json epmodule out.mp4 [t1,t2,... stills]
import cairocffi as cairo, math, json, sys, subprocess, importlib

W, H, FPS = 1080, 1920, 30
OUTL = (0.16, 0.10, 0.08); WHITE = (1, 1, 1); YEL = (1.0, 0.80, 0.10); RED = (0.88, 0.16, 0.18)
SKIN = (0.99, 0.80, 0.66); BLUSH = (0.98, 0.55, 0.52); NAVY = (0.10, 0.16, 0.36); GREEN = (0.20, 0.72, 0.38)
FONT = "Fira Sans Black"

def cl(v, a=0.0, b=1.0): return max(a, min(b, v))
def eo(t): t = cl(t); return 1 - (1 - t) ** 3
def ebk(t):
    t = cl(t); k = 1.70158; return 1 + (k + 1) * (t - 1) ** 3 + k * (t - 1) ** 2
def rnd(i): return (math.sin(i * 12.9898 + 7.1) * 43758.5453) % 1
def mix(a, b, k): return tuple(x + (y - x) * k for x, y in zip(a, b))

def rr(c, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    c.new_sub_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); c.close_path()
def fs(c, col, lw=7, oc=OUTL, a=1.0):
    c.set_source_rgba(*col, a); c.fill_preserve(); c.set_source_rgba(*oc, a); c.set_line_width(lw); c.stroke()
def ell(c, x, y, rx, ry):
    c.save(); c.translate(x, y); c.scale(rx, ry); c.new_sub_path(); c.arc(0, 0, 1, 0, 2 * math.pi); c.restore()
def tw(c, s, size):
    c.select_font_face(FONT, 0, 1); c.set_font_size(size); return c.text_extents(s)[4]
def text(c, s, x, y, size, col=WHITE, align='c', outline=12, a=1.0, oc=OUTL, maxw=None):
    if a <= 0 or not s: return
    c.save(); c.select_font_face(FONT, 0, 1)
    if maxw:
        while size > 20 and tw(c, s, size) > maxw: size -= 2
    c.set_font_size(size); e = c.text_extents(s)
    tx = x - e[4] / 2 if align == 'c' else (x if align == 'l' else x - e[4])
    c.move_to(tx, y + size * 0.36); c.text_path(s)
    if outline:
        c.set_source_rgba(*oc, a); c.set_line_width(outline); c.set_line_join(1); c.stroke_preserve()
    c.set_source_rgba(*col, a); c.fill(); c.restore()

# ---------------- characters ----------------
DEV = dict(jacket=(0.20, 0.55, 0.33), pants=(0.20, 0.30, 0.52), hat='beanie', hatc=(0.96, 0.66, 0.12), hair=(0.35, 0.22, 0.14))
BOSS = dict(jacket=(0.55, 0.12, 0.18), pants=(0.16, 0.12, 0.14), hat='bald', hair=(0.45, 0.42, 0.40), glasses=True, tie=True, mustache=True)
GIRL = dict(jacket=(0.30, 0.42, 0.80), pants=(0.20, 0.20, 0.30), hat='bun', hair=(0.30, 0.16, 0.10), lashes=True)
DEV2 = dict(jacket=(0.85, 0.48, 0.15), pants=(0.22, 0.22, 0.30), hat='cap', hatc=(0.15, 0.35, 0.75), hair=(0.12, 0.10, 0.10))
DEV3 = dict(jacket=(0.50, 0.30, 0.70), pants=(0.18, 0.20, 0.30), hat='hair', hair=(0.85, 0.60, 0.25))

def limb(c, x0, y0, x1, y1, col, w):
    c.set_line_cap(1); c.move_to(x0, y0); c.line_to(x1, y1); c.set_source_rgb(*OUTL); c.set_line_width(w + 14); c.stroke()
    c.move_to(x0, y0); c.line_to(x1, y1); c.set_source_rgb(*col); c.set_line_width(w); c.stroke()

def toon(c, x, y, s, st, expr='norm', t=0.0, talk=False, arms=(0.15, -0.15), walk=0.0, flip=1, look=(0, 0), hold=None):
    """feet at (x,y); total height ~ 900*s. expr: norm, shock, worry, happy, angry, smug, sad"""
    c.save(); c.translate(x, y); c.scale(s * flip, s); c.set_line_join(1)
    br = math.sin(t * 2.4) * 4
    ph = math.sin(t * 11) * walk
    # legs
    for k, dx in enumerate((-42, 42)):
        sw = ph * 40 * (1 if k else -1)
        limb(c, dx, -300, dx + sw, -40, st['pants'], 50)
        rr(c, dx + sw - 44, -58, 88, 46, 22); fs(c, (0.30, 0.20, 0.16), 7)
    # arms (behind torso edge)
    for sg, a in ((-1, arms[0]), (1, arms[1])):
        c.save(); c.translate(sg * 102, -560 + br); c.rotate(a + math.sin(t * 2 + sg) * 0.03)
        limb(c, 0, 0, 0, 230, st['jacket'], 52)
        c.arc(0, 250, 30, 0, 7); fs(c, SKIN, 7)
        if hold and sg == 1: hold(c)
        c.restore()
    # torso / jacket
    rr(c, -122, -620 + br, 244, 340 - br, 70); fs(c, st['jacket'], 9)
    c.move_to(0, -600 + br); c.line_to(0, -300); c.set_source_rgb(*mix(st['jacket'], OUTL, 0.5)); c.set_line_width(6); c.stroke()
    if st.get('tie'):
        c.move_to(-16, -600 + br); c.line_to(16, -600 + br); c.line_to(22, -420); c.line_to(0, -390); c.line_to(-22, -420); c.close_path(); fs(c, YEL, 6)
    # collar
    c.move_to(-90, -610 + br); c.curve_to(-60, -560, 60, -560, 90, -610 + br); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    # head
    hy = -770 + br
    if st.get('hat') == 'bun':
        c.arc(0, hy - 175, 52, 0, 7); fs(c, st['hair'], 8)
    for sg in (-1, 1):
        ell(c, sg * 148, hy + 10, 30, 40); fs(c, SKIN, 8)
    ell(c, 0, hy, 150, 168); fs(c, SKIN, 9)
    hat = st.get('hat')
    if hat in ('hair', 'bun', 'cap', 'bald'):
        c.save(); ell(c, 0, hy, 150, 168); c.clip()
        if hat == 'bald':
            for sg in (-1, 1): ell(c, sg * 150, hy - 30, 40, 70); c.set_source_rgb(*st['hair']); c.fill()
        else:
            c.move_to(-170, hy - 20); c.curve_to(-140, hy - 220, 140, hy - 220, 170, hy - 20); c.curve_to(80, hy - 110, -40, hy - 70, -170, hy - 20)
            c.set_source_rgb(*st['hair']); c.fill()
        c.restore(); ell(c, 0, hy, 150, 168); c.set_source_rgb(*OUTL); c.set_line_width(9); c.stroke()
    if hat == 'beanie':
        c.move_to(-160, hy - 40); c.curve_to(-160, hy - 250, 160, hy - 250, 160, hy - 40); c.close_path(); fs(c, st['hatc'], 9)
        rr(c, -168, hy - 80, 336, 70, 30); fs(c, mix(st['hatc'], OUTL, 0.15), 9)
        for i in range(-5, 6): c.move_to(i * 28, hy - 74); c.line_to(i * 28, hy - 18)
        c.set_source_rgba(*OUTL, 0.35); c.set_line_width(4); c.stroke()
        for i in range(10):
            a = i / 10 * 2 * math.pi; c.move_to(0, hy - 245); c.line_to(math.cos(a) * 40, hy - 245 + math.sin(a) * 40)
        c.set_source_rgb(*OUTL); c.set_line_width(14); c.stroke()
        for i in range(10):
            a = i / 10 * 2 * math.pi; c.move_to(0, hy - 245); c.line_to(math.cos(a) * 36, hy - 245 + math.sin(a) * 36)
        c.set_source_rgb(1, 0.95, 0.85); c.set_line_width(8); c.stroke()
    if hat == 'cap':
        c.move_to(-155, hy - 60); c.curve_to(-150, hy - 230, 150, hy - 230, 155, hy - 60); c.close_path(); fs(c, st['hatc'], 9)
        c.move_to(40, hy - 70); c.curve_to(150, hy - 90, 230, hy - 60, 240, hy - 40); c.line_to(60, hy - 48); c.close_path(); fs(c, mix(st['hatc'], OUTL, 0.25), 8)
    # face
    lx, ly = look
    ey = hy + 5
    big = {'shock': 1.25, 'worry': 1.05}.get(expr, 1.0)
    blink = (t % 3.3) < 0.1 and expr not in ('shock',)
    for ex in (-58, 58):
        if blink:
            c.move_to(ex - 30, ey); c.line_to(ex + 30, ey); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke(); continue
        ell(c, ex, ey, 44 * big, 54 * big); fs(c, WHITE, 8)
        pr = 15 if expr == 'shock' else 20
        c.arc(ex + lx * 12, ey + 6 + ly * 12, pr, 0, 7); c.set_source_rgb(*OUTL); c.fill()
        c.arc(ex + lx * 12 - 6, ey - 2 + ly * 12, 6, 0, 7); c.set_source_rgb(1, 1, 1); c.fill()
        if st.get('glasses'):
            ell(c, ex, ey, 56, 58); c.set_source_rgb(*OUTL); c.set_line_width(9); c.stroke()
        if st.get('lashes'):
            for k in (-1, 0, 1):
                c.move_to(ex + k * 18 + (6 if ex > 0 else -6), ey - 50 * big); c.line_to(ex + k * 26 + (16 if ex > 0 else -16), ey - 70 * big)
            c.set_source_rgb(*OUTL); c.set_line_width(6); c.stroke()
        # brows
        tilt = {'angry': 0.35, 'worry': -0.35, 'shock': -0.15, 'sad': -0.3, 'smug': 0.15}.get(expr, 0.0)
        sgn = 1 if ex > 0 else -1
        by = ey - 74 * big - (18 if expr == 'shock' else 0)
        c.move_to(ex - 36, by + tilt * 36 * sgn * -1 * -1 if False else by - tilt * 30 * sgn); c.line_to(ex + 36, by + tilt * 30 * sgn)
        c.set_source_rgb(*mix(st['hair'], OUTL, 0.5)); c.set_line_width(13); c.set_line_cap(1); c.stroke()
    if st.get('glasses'):
        c.move_to(-4, ey); c.line_to(4, ey); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    # nose + blush
    c.move_to(-6, hy + 50); c.curve_to(14, hy + 60, 14, hy + 78, -6, hy + 84); c.set_source_rgb(*OUTL); c.set_line_width(7); c.stroke()
    for sg in (-1, 1):
        ell(c, sg * 95, hy + 78, 26, 14); c.set_source_rgba(*BLUSH, 0.55); c.fill()
    if st.get('mustache'):
        c.move_to(-70, hy + 112); c.curve_to(-40, hy + 80, 40, hy + 80, 70, hy + 112); c.curve_to(30, hy + 104, -30, hy + 104, -70, hy + 112)
        fs(c, st['hair'], 6)
    # mouth
    my = hy + 118; op = 0.0
    if talk: op = 0.25 + 0.75 * abs(math.sin(t * 17))
    if expr == 'shock':
        ell(c, 0, my + 8, 34, 30 + 10 * op); fs(c, (0.45, 0.10, 0.12), 7)
    elif expr in ('happy', 'smug') and not talk:
        c.move_to(-48, my - 6); c.curve_to(-20, my + 30, 20, my + 30, 48, my - 6); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    elif talk:
        c.move_to(-36, my - 4); c.curve_to(-20, my + 10 + 36 * op, 20, my + 10 + 36 * op, 36, my - 4); c.close_path(); fs(c, (0.45, 0.10, 0.12), 7)
    elif expr in ('worry', 'sad', 'angry'):
        c.move_to(-34, my + 10); c.curve_to(-14, my - 10, 14, my - 10, 34, my + 10); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    else:
        c.move_to(-30, my); c.curve_to(-10, my + 10, 10, my + 10, 30, my); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    if expr in ('shock', 'worry'):  # sweat drop
        c.move_to(150, hy - 70); c.curve_to(170, hy - 30, 168, hy - 8, 150, hy - 6); c.curve_to(132, hy - 8, 130, hy - 30, 150, hy - 70); fs(c, (0.6, 0.85, 1), 5)
    c.restore()

def mascot(c, x, y, s, t, happy=True):
    """our orange cube bot (channel mascot), feet at x,y, ~300*s tall"""
    c.save(); c.translate(x, y - abs(math.sin(t * 4)) * 14 * s); c.scale(s, s)
    c.move_to(0, -300); c.line_to(0, -350); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    c.arc(0, -360, 16, 0, 7); fs(c, YEL, 6)
    rr(c, -130, -300, 260, 230, 50); fs(c, (1.0, 0.55, 0.12), 9)
    rr(c, -95, -265, 190, 140, 32); fs(c, (0.12, 0.14, 0.30), 7)
    for ex in (-40, 40):
        if happy: c.arc(ex, -195, 22, math.pi, 2 * math.pi); c.set_source_rgb(0.4, 0.95, 1); c.set_line_width(9); c.stroke()
        else: c.arc(ex, -200, 14, 0, 7); c.set_source_rgb(0.4, 0.95, 1); c.fill()
    c.arc(0, -165, 24, 0.15 * math.pi, 0.85 * math.pi); c.set_source_rgb(0.4, 0.95, 1); c.set_line_width(8); c.stroke()
    for sg in (-1, 1): rr(c, sg * 60 - 22, -80, 44, 70, 16); fs(c, (0.85, 0.42, 0.08), 7)
    c.restore()

# ---------------- backgrounds (drawn small → upscaled = soft blur) ----------------
def grad(c, top, bot, w, h):
    g = cairo.LinearGradient(0, 0, 0, h); g.add_color_stop_rgb(0, *top); g.add_color_stop_rgb(1, *bot); c.set_source(g); c.paint()

def bg_office(c, w, h, night=True):
    grad(c, (0.20, 0.27, 0.45), (0.34, 0.42, 0.60), w, h)
    for i in range(3):  # windows
        x = 40 + i * 340
        rr(c, x, 180, 280, 420, 16); fs(c, (0.08, 0.10, 0.25) if night else (0.6, 0.8, 1.0), 10)
        for j in range(14):
            bx = x + 20 + rnd(i * 20 + j) * 230; bh = 80 + rnd(j + i) * 200
            c.rectangle(bx, 600 - bh, 30, bh); c.set_source_rgb(0.13, 0.16, 0.34); c.fill()
            for k in range(4):
                if rnd(i * 50 + j * 7 + k) > 0.5:
                    c.rectangle(bx + 6, 600 - bh + 14 + k * 30, 8, 10); c.set_source_rgb(1, 0.85, 0.4); c.fill()
        c.move_to(x + 140, 180); c.line_to(x + 140, 600); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    c.rectangle(0, 1180, w, h - 1180); c.set_source_rgb(0.42, 0.33, 0.30); c.fill()
    for i in range(4):  # desks + monitors
        x = 60 + i * 260
        rr(c, x, 1000, 200, 130, 14); fs(c, (0.10, 0.10, 0.14), 8)
        rr(c, x + 14, 1014, 172, 100, 8); c.set_source_rgb(0.30, 0.65, 0.95); c.fill()
        rr(c, x - 20, 1150, 260, 40, 10); fs(c, (0.62, 0.42, 0.28), 8)

def bg_home(c, w, h):
    grad(c, (0.98, 0.86, 0.62), (0.96, 0.74, 0.48), w, h)
    for i in range(0, w, 90):
        c.rectangle(i, 0, 40, h); c.set_source_rgba(1, 1, 1, 0.12); c.fill()
    rr(c, 640, 220, 360, 480, 16); fs(c, (0.10, 0.14, 0.35), 10)
    for j in range(30):
        c.arc(660 + rnd(j) * 320, 240 + rnd(j + 9) * 440, 4, 0, 7); c.set_source_rgb(1, 1, 1); c.fill()
    c.rectangle(0, 1250, w, h - 1250); c.set_source_rgb(0.55, 0.30, 0.18); c.fill()
    rr(c, -40, 1060, 560, 240, 50); fs(c, (0.75, 0.20, 0.22), 10)

def bg_boss(c, w, h):
    grad(c, (0.45, 0.20, 0.14), (0.62, 0.30, 0.18), w, h)
    for i in range(0, w, 120):
        c.move_to(i, 0); c.line_to(i, h); c.set_source_rgba(0, 0, 0, 0.12); c.set_line_width(6); c.stroke()
    rr(c, 360, 200, 360, 300, 10); fs(c, (0.85, 0.62, 0.20), 12)
    rr(c, 390, 230, 300, 240, 6); c.set_source_rgb(0.25, 0.45, 0.30); c.fill()
    c.rectangle(0, 1250, w, h - 1250); c.set_source_rgb(0.25, 0.12, 0.10); c.fill()
    for i in range(6):
        rr(c, 40 + i * 50, 700, 40, 200 + (i % 3) * 30, 6); fs(c, [(0.8, 0.2, 0.2), (0.2, 0.4, 0.8), (0.9, 0.7, 0.2)][i % 3], 6)

def bg_rays(c, w, h, c1=(0.22, 0.12, 0.45), c2=(0.30, 0.18, 0.58)):
    c.set_source_rgb(*c1); c.paint()
    cx, cy = w / 2, h * 0.45
    for i in range(24):
        a0 = i / 24 * 2 * math.pi; a1 = a0 + math.pi / 24
        c.move_to(cx, cy); c.line_to(cx + math.cos(a0) * 3000, cy + math.sin(a0) * 3000); c.line_to(cx + math.cos(a1) * 3000, cy + math.sin(a1) * 3000); c.close_path()
        c.set_source_rgb(*c2); c.fill()

def bg_stage(c, w, h):
    grad(c, (0.08, 0.06, 0.20), (0.30, 0.10, 0.40), w, h)
    for i in range(5):
        x = 100 + i * 220
        c.move_to(x - 30, 0); c.line_to(x + 30, 0); c.line_to(x + 180, h); c.line_to(x - 180, h); c.close_path()
        c.set_source_rgba(1, 0.9, 0.5, 0.10); c.fill()
    c.rectangle(0, 1300, w, h - 1300); c.set_source_rgb(0.16, 0.08, 0.26); c.fill()

BGS = dict(office=bg_office, home=bg_home, boss=bg_boss, rays=bg_rays, stage=bg_stage)
_bgcache = {}
def paint_bg(c, name, zoom=1.0):
    if name not in _bgcache:
        s = cairo.ImageSurface(cairo.FORMAT_RGB24, W // 4, H // 4); k = cairo.Context(s); k.scale(0.25, 0.25)
        BGS[name](k, W, H); _bgcache[name] = s
    c.save(); c.translate(W / 2, H / 2); c.scale(4 * zoom, 4 * zoom); c.translate(-W / 8, -H / 8)
    p = cairo.SurfacePattern(_bgcache[name]); p.set_filter(cairo.FILTER_BILINEAR); c.set_source(p); c.paint(); c.restore()

# ---------------- props / UI cards ----------------
def tv(c, x, y, w, t, photo=None, name='', big='', unit='', lower='СРОЧНО', head='', ticker='', red_lower=True):
    h = w * 0.78; c.save(); c.translate(x, y)
    for sg in (-1, 1):
        c.move_to(0, -h / 2 - 10); c.line_to(sg * w * 0.28, -h / 2 - w * 0.30); c.set_source_rgb(*OUTL); c.set_line_width(12); c.stroke()
    rr(c, -w / 2 - 30, -h / 2 - 30, w + 60, h + 60, 40); fs(c, (0.45, 0.25, 0.15), 12)
    rr(c, -w / 2, -h / 2, w, h, 20); fs(c, (0.12, 0.25, 0.55), 10)
    c.save(); rr(c, -w / 2, -h / 2, w, h, 20); c.clip()
    g = cairo.LinearGradient(0, -h / 2, 0, h / 2); g.add_color_stop_rgb(0, 0.16, 0.34, 0.68); g.add_color_stop_rgb(1, 0.08, 0.18, 0.42); c.set_source(g); c.paint()
    px, py, pw = -w / 2 + 40, -h / 2 + 40, w * 0.42
    rr(c, px, py, pw, pw * 1.05, 10); fs(c, (1.0, 0.78, 0.22), 8)
    if photo: c.save(); c.translate(px + pw / 2, py + pw * 1.05); photo(c, pw); c.restore()
    tx = px + pw + (w / 2 - (px + pw)) / 2
    text(c, name, tx, py + 40, w * 0.055, WHITE, outline=0, maxw=w * 0.5)
    text(c, big, tx, py + 170, w * 0.11, YEL, outline=10, maxw=w * 0.5)
    text(c, unit, tx, py + 260, w * 0.075, YEL, outline=8, maxw=w * 0.5)
    ly = h / 2 - 150
    c.rectangle(-w / 2, ly, w, 90); c.set_source_rgb(1, 1, 1); c.fill()
    lw_ = tw(c, lower, 46) + 50
    c.rectangle(-w / 2, ly, lw_, 90); c.set_source_rgb(*(RED if red_lower else NAVY)); c.fill()
    text(c, lower, -w / 2 + lw_ / 2, ly + 45, 46, WHITE, outline=0)
    text(c, head, -w / 2 + lw_ + 20, ly + 45, 44, OUTL, align='l', outline=0, maxw=w - lw_ - 40)
    c.rectangle(-w / 2, ly + 90, w, 60); c.set_source_rgb(1, 0.8, 0.1); c.fill()
    c.select_font_face(FONT, 0, 1); c.set_font_size(34)
    off = (t * 160) % (tw(c, ticker, 34) + 200)
    for k in range(3):
        c.move_to(w / 2 - off + k * (tw(c, ticker, 34) + 200), ly + 132); c.set_source_rgb(*OUTL); c.show_text(ticker)
    c.restore()
    for sg in (-1, 1):
        c.arc(-w / 2 + 40 + (sg + 1) * 30, h / 2 + 2, 10, 0, 7); c.set_source_rgb(1, 0.8, 0.2); c.fill()
    c.restore()

def paper(c, x, y, w, lines, rot=0.0, title=''):
    h = w * 1.3; c.save(); c.translate(x, y); c.rotate(rot)
    rr(c, -w / 2, -h / 2, w, h, 14); fs(c, (1, 0.98, 0.92), 10)
    text(c, title, 0, -h / 2 + 80, w * 0.09, OUTL, outline=0, maxw=w - 60)
    for i, ln in enumerate(lines):
        yy = -h / 2 + 190 + i * 90
        if ln: text(c, ln, -w / 2 + 50, yy, w * 0.07, (0.25, 0.20, 0.18), align='l', outline=0, maxw=w - 100)
        else:
            c.move_to(-w / 2 + 50, yy); c.line_to(w / 2 - 50, yy); c.set_source_rgba(*OUTL, 0.2); c.set_line_width(10); c.stroke()
    c.restore()

def stampbox(c, s, x, y, size, p, col=RED, rot=-0.12):
    if p <= 0: return
    k = cl(p * 2); sc = 1 + (1 - eo(k)) * 1.4; a = eo(k)
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc)
    w = tw(c, s, size) + 70; rr(c, -w / 2, -size * 0.8, w, size * 1.6, 20)
    c.set_source_rgba(*col, a); c.set_line_width(14); c.stroke()
    text(c, s, 0, 0, size, col, outline=0, a=a); c.restore()

def pill(c, s, x, y, size, p, bg=YEL, fg=OUTL, rot=0.0):
    if p <= 0: return
    k = ebk(cl(p * 1.8)); c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k)
    w = tw(c, s, size) + 70; h = size * 1.55
    rr(c, -w / 2, -h / 2, w, h, 18); fs(c, bg, 9)
    text(c, s, 0, 0, size, fg, outline=0); c.restore()

def board(c, x, y, w, notes, p_list, circle=-1, cp=0.0):
    h = w * 0.72; c.save(); c.translate(x, y)
    rr(c, -w / 2, -h / 2, w, h, 16); fs(c, (0.97, 0.97, 0.99), 12)
    cols = [(1, 0.92, 0.45), (0.65, 0.88, 1.0), (1.0, 0.70, 0.75)]
    n = len(notes); nw = (w - 80) / n - 24
    for i, (s, p) in enumerate(zip(notes, p_list)):
        if p <= 0: continue
        k = ebk(cl(p * 1.6)); nx = -w / 2 + 52 + i * (nw + 24) + nw / 2
        c.save(); c.translate(nx, 0); c.rotate((i - 1) * 0.05); c.scale(k, k)
        rr(c, -nw / 2, -nw * 0.6, nw, nw * 1.2, 8); fs(c, cols[i % 3], 7)
        for j, ln in enumerate(s.split('\n')):
            text(c, ln, 0, -nw * 0.25 + j * nw * 0.22, nw * 0.16, OUTL, outline=0, maxw=nw - 20)
        c.restore()
        if i == circle and cp > 0:
            c.save(); c.translate(nx, 0); c.new_sub_path()
            c.save(); c.scale(nw * 0.75, nw * 0.85); c.arc(0, 0, 1, -math.pi / 2, -math.pi / 2 + 2 * math.pi * eo(cp)); c.restore()
            c.set_source_rgb(*RED); c.set_line_width(12); c.stroke(); c.restore()
    c.restore()

def trophy(c, x, y, s, t):
    c.save(); c.translate(x, y); c.scale(s, s)
    for i in range(8):
        a = t * 0.6 + i * math.pi / 4; c.move_to(0, -260); c.line_to(math.cos(a) * 420, -260 + math.sin(a) * 420)
        c.set_source_rgba(1, 0.9, 0.4, 0.18); c.set_line_width(60); c.stroke()
    rr(c, -110, -60, 220, 60, 12); fs(c, (0.35, 0.22, 0.12), 8)
    rr(c, -30, -150, 60, 100, 10); fs(c, YEL, 8)
    c.move_to(-130, -420); c.line_to(130, -420); c.curve_to(130, -230, -130, -230, -130, -420); c.close_path(); fs(c, YEL, 9)
    for sg in (-1, 1):
        c.arc(sg * 140, -350, 48, 0, 7); c.set_source_rgb(*OUTL); c.set_line_width(22); c.stroke()
        c.arc(sg * 140, -350, 48, 0, 7); c.set_source_rgb(*YEL); c.set_line_width(10); c.stroke()
    c.restore()

def box(c, x, y, s, label=''):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -110, -170, 220, 170, 10); fs(c, (0.80, 0.60, 0.36), 8)
    c.move_to(-110, -120); c.line_to(110, -120); c.set_source_rgb(*OUTL); c.set_line_width(6); c.stroke()
    text(c, label, 0, -60, 40, OUTL, outline=0, maxw=190); c.restore()

def card_full(c, l1, l2, p, t):
    c.set_source_rgb(0.06, 0.05, 0.07); c.paint()
    cx, cy = W / 2, H / 2
    for i in range(16):
        a0 = i / 16 * 2 * math.pi + t * 0.2; a1 = a0 + math.pi / 16
        c.move_to(cx, cy); c.line_to(cx + math.cos(a0) * 2400, cy + math.sin(a0) * 2400); c.line_to(cx + math.cos(a1) * 2400, cy + math.sin(a1) * 2400)
        c.close_path(); c.set_source_rgba(1, 1, 1, 0.04); c.fill()
    k = ebk(cl(p * 2.5))
    c.save(); c.translate(cx, cy); c.scale(k, k)
    text(c, l1, 0, -70, 120, WHITE, outline=0)
    w = tw(c, l2, 130) + 80; rr(c, -w / 2, 30, w, 170, 14); c.set_source_rgb(*YEL); c.fill()
    text(c, l2, 0, 115, 130, OUTL, outline=0); c.restore()

def poll(c, title1, title2, opts, p, t, sub=''):
    paint_bg(c, 'rays')
    k = ebk(cl(p * 2))
    c.save(); c.translate(W / 2, 430); c.scale(k, k)
    text(c, title1, 0, -70, 104, WHITE, outline=16, maxw=980)
    text(c, title2, 0, 60, 124, YEL, outline=16, maxw=980)
    c.restore()
    for i, (lab, draw) in enumerate(opts):
        q = ebk(cl((p - 0.15 - i * 0.12) * 2.2))
        if q <= 0: continue
        x = W / 2 + (i * 2 - 1) * 245; y = 980
        c.save(); c.translate(x, y); c.rotate((i * 2 - 1) * 0.04); c.scale(q, q)
        rr(c, -210, -260, 420, 520, 26); fs(c, (1, 0.97, 0.92), 10)
        c.save(); rr(c, -190, -240, 380, 380, 18); c.clip(); c.set_source_rgb(0.75, 0.86, 1.0); c.paint(); draw(c); c.restore()
        rr(c, -190, 160, 380, 80, 14); fs(c, YEL, 7)
        text(c, lab, 0, 200, 46, OUTL, outline=0, maxw=350)
        c.restore()
    q = ebk(cl((p - 0.5) * 2.5))
    if q > 0:
        c.save(); c.translate(W / 2, 1420); c.scale(q, q)
        w = 760; rr(c, -w / 2, -70, w, 140, 18); fs(c, YEL, 10)
        text(c, 'ПИШИ В КОММЕНТАХ', 0, -8, 70, OUTL, outline=0)
        if sub: text(c, sub, 0, 46, 32, OUTL, outline=0)
        c.restore()

# ---------------- timeline ----------------
class Ep:
    def __init__(self, tim, mod):
        self.tim = tim; self.m = mod; self.words = tim['words']; self.starts = tim['starts']; self.total = tim['total']
        self.end = self.total + getattr(mod, 'END_HOLD', 1.2)
        # resolve shots: (line, word_index) -> time
        self.shots = []
        for sh in mod.SHOTS:
            ln, wi, name = sh[0], sh[1], sh[2]; arg = sh[3] if len(sh) > 3 else {}
            lw = [w for w in self.words if w[4] == ln]
            t0 = self.starts[ln] if wi == 0 or not lw else lw[min(wi, len(lw) - 1)][0] - 0.05
            if ln == 0 and wi == 0: t0 = 0.0
            self.shots.append([t0, name, arg])
        self.shots.sort(key=lambda s: s[0])
    def shot_at(self, t):
        cur = self.shots[0]; nxt = self.end
        for i, s in enumerate(self.shots):
            if t >= s[0]: cur = s; nxt = self.shots[i + 1][0] if i + 1 < len(self.shots) else self.end
        return cur, t - cur[0], nxt - cur[0]
    def speaking(self, t, role):
        for w in self.words:
            if w[0] - 0.05 <= t <= w[1] + 0.05 and w[3] == role: return True
        return False

def captions(c, ep, t, y=1330):
    ws = ep.words; idx = -1
    for i, w in enumerate(ws):
        if w[0] <= t + 0.02: idx = i
    if idx < 0 or t > ws[idx][1] + 0.6: return
    # group words: up to 3 words / 18 chars, never across lines
    groups = []; g = []
    for i, w in enumerate(ws):
        if g and (len(g) >= 3 or sum(len(ws[j][2]) for j in g) + len(w[2]) > 18 or ws[g[-1]][4] != w[4] or w[0] - ws[g[-1]][1] > 0.45):
            groups.append(g); g = []
        g.append(i)
    if g: groups.append(g)
    grp = next(gg for gg in groups if idx in gg)
    keys = set(getattr(ep.m, 'KEY', []))
    size = 82; parts = [(ws[j][2].upper().strip('«»,.!?…—'), j) for j in grp]
    full = [ws[j][2].upper() for j in grp]
    widths = [tw(c, s, size) for s in full]; sp = size * 0.32
    total = sum(widths) + sp * (len(full) - 1)
    while total > 980 and size > 50:
        size -= 4; widths = [tw(c, s, size) for s in full]; sp = size * 0.32; total = sum(widths) + sp * (len(full) - 1)
    x = W / 2 - total / 2
    for (bare, j), s, wd in zip(parts, full, widths):
        if ws[j][0] > t + 0.02: x += wd + sp; continue
        pop = cl((t - ws[j][0]) / 0.12); sc = 0.7 + 0.3 * ebk(pop)
        col = YEL if (bare in keys or j == idx and ws[j][3] != 'N' and False) else WHITE
        if bare in keys: col = YEL
        c.save(); c.translate(x + wd / 2, y); c.scale(sc, sc)
        text(c, s, 0, 0, size, col, outline=16); c.restore()
        x += wd + sp

def header(c, ep):
    c.save(); c.translate(36, 70)
    l1 = 'КАК ДЕЛАЛИ ИГРЫ'; l2 = getattr(ep.m, 'TAG', '')
    w1 = tw(c, l1, 30) + 26; rr(c, 0, 0, w1, 44, 6); c.set_source_rgb(*RED); c.fill()
    text(c, l1, w1 / 2, 22, 30, WHITE, outline=0)
    if l2:
        w2 = tw(c, l2, 26) + 22; rr(c, 0, 50, w2, 38, 6); c.set_source_rgb(*YEL); c.fill()
        text(c, l2, w2 / 2, 69, 26, OUTL, outline=0)
    c.restore()

def frame(ep, t, surf):
    c = cairo.Context(surf); c.set_source_rgb(0, 0, 0); c.paint()
    (t0, name, arg), lt, d = ep.shot_at(t)
    z = 1.0 + 0.05 * cl(lt / max(d, 0.5))  # slow push-in per shot
    c.save(); c.translate(W / 2, H / 2)
    if arg.get('shake') and lt < 0.35:
        c.translate(math.sin(lt * 90) * 14 * (1 - lt / 0.35), math.cos(lt * 70) * 10 * (1 - lt / 0.35))
    c.scale(z, z); c.translate(-W / 2, -H / 2)
    ep.m.draw(c, name, arg, lt, d, t, ep)
    c.restore()
    if name != 'card' and not arg.get('nocap'): captions(c, ep, t)
    if name not in ('card',): header(c, ep)
    if lt < 0.06 and t > 0.1:  # cut flash
        c.set_source_rgba(1, 1, 1, 0.35 * (1 - lt / 0.06)); c.paint()

def main():
    tim = json.load(open(sys.argv[1])); mod = importlib.import_module(sys.argv[2]); out = sys.argv[3]
    ep = Ep(tim, mod)
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    if len(sys.argv) > 4:
        for ts in sys.argv[4].split(','):
            frame(ep, float(ts), surf); surf.write_to_png(f'st_{ts}.png')
        return
    n = int(ep.end * FPS)
    p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for i in range(n):
        frame(ep, i / FPS, surf); surf.flush(); p.stdin.write(bytes(surf.get_data()))
        if i % 150 == 0: print('frame', i, n, flush=True)
    p.stdin.close(); p.wait(); print('done', out, round(ep.end, 2))

if __name__ == '__main__':
    main()
