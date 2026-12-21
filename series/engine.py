# Data-driven 2D animation engine for the "Лифт падает" series (episodes 2+).
# usage: engine.py tim.json epN out.mp4 [t1,t2,...preview]
import cairocffi as cairo, math, json, sys, subprocess, random, importlib

W, H, FPS = 1080, 1920, 30
tim = json.load(open(sys.argv[1]))
EPM = importlib.import_module(sys.argv[2])            # episode module: SCENES, EPNUM, NEXT
SCN = EPM.SCENES
SEGS = tim['segs']; TOTAL = tim['total']; END_HOLD = 2.8; DUR_ALL = TOTAL + END_HOLD
OUT = sys.argv[3]
ONLY = [float(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else None

BG = (0.07, 0.08, 0.10); SHAFT = (0.11, 0.12, 0.15); STEEL = (0.42, 0.45, 0.50)
STEEL_D = (0.28, 0.30, 0.34); WALL = (0.55, 0.58, 0.62); OUTL = (0.05, 0.05, 0.06)
SKIN = (0.95, 0.79, 0.63); RED = (0.90, 0.16, 0.16); YEL = (1.0, 0.84, 0.15)
WHITE = (1, 1, 1); GREEN = (0.3, 0.85, 0.45); BLUE = (0.25, 0.5, 1.0)
FONT = "Fira Sans Black"
MARK = dict(hood=(0.96, 0.55, 0.16), hair=(0.22, 0.14, 0.10), pants=(0.17, 0.24, 0.34), skin=SKIN)
VERA = dict(hood=(0.13, 0.58, 0.58), hair=(0.50, 0.22, 0.10), pants=(0.22, 0.23, 0.28), skin=(0.93, 0.76, 0.62), ponytail=True, hardhat=YEL, lashes=True)
DISP = dict(hood=(0.16, 0.22, 0.38), hair=(0.12, 0.12, 0.13), pants=(0.10, 0.11, 0.14), skin=(0.88, 0.72, 0.58), cap=True, badge=True, mustache=True)
COP = dict(hood=(0.10, 0.14, 0.30), hair=(0.1, 0.1, 0.1), pants=(0.08, 0.09, 0.14), skin=(0.85, 0.68, 0.55), cap=True, badge=True)

def clamp(v, a=0, b=1): return max(a, min(b, v))
def eo(t): t = clamp(t); return 1 - (1 - t) ** 3
def ebk(t):
    t = clamp(t); c = 1.7; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2
def rnd(i): return (math.sin(i * 12.9898) * 43758.5453) % 1
def lerp(a, b, k): return a + (b - a) * k

WORDS = [(w[0], max(w[1], w[0] + 0.18), w[2], w[3]) for w in tim['words']]
KEY = set(getattr(EPM, 'KEY', [])) | {'НЕЛЬЗЯ', 'ПРАВИЛО', 'ПРОБЛЕМА', 'МАРК', 'ВЕРА', 'ДИСПЕТЧЕР', 'ТРОС', 'ПРОТИВОВЕС'}

def scene_at(t):
    if t >= TOTAL: return 'end', t - TOTAL, END_HOLD
    cur = SEGS[0]
    for sg in SEGS:
        if t >= sg['start']: cur = sg
    return cur['scene'], t - cur['start'], cur['end'] - cur['start']

# ---------------- helpers ----------------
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
    c.pop_group_to_source(); c.paint_with_alpha(clamp(alpha)); c.restore()
def plaque(c, title, sub, y, p, col=RED):
    if p <= 0: return
    k = ebk(p); c.save(); c.identity_matrix(); c.translate(W / 2 + (1 - k) * -900, y)
    c.select_font_face(FONT, 0, 1); c.set_font_size(54); w1 = c.text_extents(title)[4]
    c.set_font_size(70); w2 = c.text_extents(sub)[4]
    w = max(w1, w2) + 90
    rr(c, -w / 2, -40, w, 80, 14); fill_stroke(c, col, 8)
    text(c, title, 0, 0, 54, WHITE, outline=0)
    rr(c, -w / 2, 52, w, 104, 14); fill_stroke(c, WHITE, 8)
    text(c, sub, 0, 104, 70, OUTL, outline=0)
    c.restore()
def stamp(c, s, x, y, size, p, col=RED, rot=-0.08):
    if p <= 0: return
    k = clamp(p * 1.6); sc = 1 + (1 - eo(k)) * 1.2
    c.save(); c.identity_matrix(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc)
    c.select_font_face(FONT, 0, 1); c.set_font_size(size); w = c.text_extents(s)[4] + 60
    c.set_line_width(12); c.set_source_rgba(*col, eo(k)); rr(c, -w / 2, -size * 0.75, w, size * 1.5, 18); c.stroke()
    text(c, s, 0, 0, size, col, outline=0, alpha=eo(k)); c.restore()
def tag(c, label, x, y, tx, ty, p, col=RED):
    if p <= 0: return
    c.save(); c.set_source_rgba(1, 1, 1, p); c.set_line_width(5); c.move_to(x, y); c.line_to(tx, ty); c.stroke()
    c.select_font_face(FONT, 0, 1); c.set_font_size(50); w = c.text_extents(label)[4] + 50
    rr(c, tx - w / 2, ty - 50, w, 100, 14); c.set_source_rgba(*col, p); c.fill()
    text(c, label, tx, ty, 50, WHITE, outline=0, alpha=p); c.restore()
def bubble(c, s, x, y, p, size=64, col=OUTL, tail=(-40, 1)):
    if p <= 0: return
    c.save(); c.translate(x, y); k = 0.7 + 0.3 * eo(p); c.scale(k, k)
    c.select_font_face(FONT, 0, 1); c.set_font_size(size); w = c.text_extents(s)[4] + 70; h = size * 1.9
    rr(c, -w / 2, -h / 2, w, h, 36); c.set_source_rgba(1, 1, 1, eo(p)); c.fill_preserve(); c.set_source_rgba(*OUTL, eo(p)); c.set_line_width(7); c.stroke()
    tx, d = tail
    c.move_to(tx - 25, d * h / 2 - d * 4); c.line_to(tx - 50, d * (h / 2 + 70)); c.line_to(tx + 25, d * h / 2 - d * 4); c.close_path()
    c.set_source_rgba(1, 1, 1, eo(p)); c.fill()
    text(c, s, 0, 0, size, col, outline=0, alpha=eo(p)); c.restore()
def darkness(c, a):
    if a > 0: c.set_source_rgba(0, 0, 0, a); c.paint()

# ---------------- characters ----------------
def limb(c, x0, y0, x1, y1, col, w=28):
    c.move_to(x0, y0); c.line_to(x1, y1); c.set_line_width(w + 12); c.set_source_rgb(*OUTL); c.stroke()
    c.move_to(x0, y0); c.line_to(x1, y1); c.set_line_width(w); c.set_source_rgb(*col); c.stroke()
def person(c, x, y, s, st=MARK, pose='stand', t=0, look=0, scared=0, mouth=0, flip=1, arms=None, legs=None, face=True, smile=0, glow=None):
    """feet at x,y; ~620*s tall. arms: (left_angle, right_angle) radians, 0 = hanging down."""
    c.save(); c.translate(x, y); c.scale(s * flip, s)
    c.set_line_cap(1); c.set_line_join(1)
    breathe = math.sin(t * 2.2) * 3
    hood, pants, sk = st['hood'], st['pants'], st['skin']
    ph = 0
    if pose == 'run': ph = math.sin(t * 12)
    if pose == 'jump': c.translate(0, -abs(math.sin(t * 5)) * 120)
    # legs
    if pose == 'crouch':
        for dx in (-30, 30):
            c.move_to(dx, -130); c.line_to(dx + 40, -70); c.line_to(dx, -15)
            c.set_line_width(46); c.set_source_rgb(*OUTL); c.stroke_preserve(); c.set_line_width(32); c.set_source_rgb(*pants); c.stroke()
        c.translate(0, 100)
    elif pose != 'bust':
        for k_, dx in enumerate((-30, 30)):
            sw = ph * 45 * (1 if k_ else -1)
            kn = 30 if pose == 'jump' else 0
            c.move_to(dx, -230); c.line_to(dx + sw * 0.5 + (kn if dx > 0 else -kn), -120); c.line_to(dx + sw, -15)
            c.set_line_width(46); c.set_source_rgb(*OUTL); c.stroke_preserve(); c.set_line_width(32); c.set_source_rgb(*pants); c.stroke()
            rr(c, dx + sw - 30, -22, 60, 26, 12); fill_stroke(c, (0.9, 0.9, 0.92), 6)
    # arms
    A = {'stand': (0.25, -0.25), 'scared': (2.5, -2.5), 'jump': (1.9, -1.9), 'run': (0.9 * ph, -0.9 * ph), 'reach': (0.3, -2.9),
         'point': (0.25, -1.55), 'crouch': (0.6, -0.6), 'bust': (0.2, -0.2), 'cuffed': (-0.35, 0.35), 'hug': (0.5, -0.5)}.get(pose, (0.25, -0.25))
    if arms: A = arms
    for sg, a in ((-1, A[0]), (1, A[1])):
        c.save(); c.translate(sg * 64, -400); c.rotate(a + math.sin(t * 3 + sg) * 0.03)
        c.move_to(0, 0); c.line_to(0, 150); c.set_line_width(40); c.set_source_rgb(*OUTL); c.stroke_preserve()
        c.set_line_width(28); c.set_source_rgb(*hood); c.stroke(); c.arc(0, 160, 20, 0, 7); fill_stroke(c, sk, 6)
        if glow and sg == 1:
            rr(c, -24, 150, 48, 80, 8); fill_stroke(c, (0.15, 0.15, 0.2), 5)
            c.set_source_rgba(*glow, 0.9); c.rectangle(-17, 158, 34, 62); c.fill()
        c.restore()
    if pose == 'cuffed':
        c.arc(0, -255, 22, 0, 7); c.set_source_rgb(0.75, 0.78, 0.82); c.set_line_width(8); c.stroke()
    # torso
    rr(c, -78, -440 + breathe, 156, 230 - breathe, 48); fill_stroke(c, hood, 7)
    if st.get('badge'):
        rr(c, 22, -400, 40, 30, 6); fill_stroke(c, YEL, 4)
        c.move_to(-60, -420); c.line_to(-30, -300); c.set_source_rgb(*OUTL); c.set_line_width(4); c.stroke()
    else:
        c.move_to(-20, -380); c.line_to(-20, -320); c.move_to(20, -380); c.line_to(20, -320)
        c.set_source_rgb(*OUTL); c.set_line_width(5); c.stroke()
    # head
    hy = -530 + breathe
    if st.get('ponytail'):
        c.move_to(-70, hy - 40); c.curve_to(-150, hy - 10, -150, hy + 90, -110, hy + 130); c.curve_to(-120, hy + 60, -100, hy, -60, hy - 20)
        fill_stroke(c, st['hair'], 6)
    c.arc(0, hy, 92, 0, 7); fill_stroke(c, sk, 7)
    c.save(); c.arc(0, hy, 92, 0, 7); c.clip()
    c.arc(0, hy - 40, 100, math.pi, 2 * math.pi); c.rectangle(-100, hy - 40, 200, 30); c.set_source_rgb(*st['hair']); c.fill(); c.restore()
    c.arc(0, hy, 92, math.pi * 1.05, math.pi * 1.95); c.set_source_rgb(*OUTL); c.set_line_width(7); c.stroke()
    if st.get('hardhat'):
        c.arc(0, hy - 30, 100, math.pi, 2 * math.pi); c.close_path(); fill_stroke(c, st['hardhat'], 7)
        rr(c, -120, hy - 40, 240, 22, 10); fill_stroke(c, st['hardhat'], 6)
    if st.get('cap'):
        c.arc(0, hy - 34, 96, math.pi, 2 * math.pi); c.close_path(); fill_stroke(c, st['hood'], 7)
        rr(c, -10, hy - 46, 140, 22, 10); fill_stroke(c, (0.08, 0.1, 0.18), 6)
        c.arc(0, hy - 90, 16, 0, 7); fill_stroke(c, YEL, 4)
    if face:
        ey = hy + 10 - look * 22
        blink = (t % 3.7) < 0.12
        for ex in (-32, 32):
            if blink:
                c.move_to(ex - 12, ey); c.line_to(ex + 12, ey); c.set_line_width(6); c.set_source_rgb(*OUTL); c.stroke()
            else:
                r = 16 + scared * 8
                c.arc(ex, ey, r, 0, 7); fill_stroke(c, WHITE, 5)
                c.arc(ex, ey - look * 6, 7 - scared * 2, 0, 7); c.set_source_rgb(*OUTL); c.fill()
                if st.get('lashes'):
                    c.move_to(ex + 10, ey - r); c.line_to(ex + 20, ey - r - 10); c.set_line_width(4); c.stroke()
            ang = 1 - 2 * scared
            if smile > 0.5: ang = -1.4
            c.move_to(ex - 18, ey - 34 - scared * 10); c.line_to(ex + 18, ey - 34 - scared * 10 + (8 if ex < 0 else -8) * ang)
            c.set_line_width(7); c.set_source_rgb(*OUTL); c.stroke()
        my = hy + 55
        if st.get('mustache'):
            c.move_to(-36, my - 14); c.curve_to(-20, my - 28, 20, my - 28, 36, my - 14); c.curve_to(14, my - 8, -14, my - 8, -36, my - 14)
            c.set_source_rgb(*st['hair']); c.fill()
        if smile > 0:
            c.move_to(-30, my - 4); c.curve_to(-12, my + 18 * smile, 12, my + 18 * smile, 30, my - 4); c.set_line_width(6); c.set_source_rgb(*OUTL); c.stroke()
        elif scared > 0.5 or mouth > 0:
            c.save(); c.translate(0, my); c.scale(1, max(0.25, 0.6 + scared * 0.6 + mouth)); c.arc(0, 0, 16, 0, 7); c.restore(); fill_stroke(c, (0.35, 0.08, 0.08), 5)
        else:
            c.move_to(-18, my); c.curve_to(-6, my - 6, 6, my - 6, 18, my); c.set_line_width(6); c.set_source_rgb(*OUTL); c.stroke()
        if scared > 0.3:
            c.move_to(78, hy - 30); c.curve_to(92, hy - 4, 88, hy + 10, 78, hy + 12); c.curve_to(66, hy + 10, 66, hy - 4, 78, hy - 30)
            fill_stroke(c, (0.55, 0.8, 1), 4)
    c.restore()

def silhouette(c, x, y, s, t, walk=False, eyes=True, cap=True):
    c.save(); c.translate(x, y); c.scale(s, s)
    ph = math.sin(t * 6) if walk else 0
    col = (0.02, 0.02, 0.03)
    for dx, sg in ((-28, 1), (28, -1)):
        c.move_to(dx, -220); c.line_to(dx + ph * 30 * sg, 0); c.set_line_width(40); c.set_source_rgb(*col); c.stroke()
    rr(c, -80, -460, 160, 260, 50); c.set_source_rgb(*col); c.fill()
    c.arc(0, -540, 88, 0, 7); c.fill()
    if cap:
        c.arc(0, -570, 92, math.pi, 2 * math.pi); c.close_path(); c.fill(); rr(c, -10, -585, 140, 22, 10); c.fill()
    if eyes:
        for ex in (-28, 28):
            c.arc(ex, -530, 9, 0, 7); c.set_source_rgb(1, 0.25, 0.2); c.fill()
    c.restore()

# ---------------- environments ----------------
CX, CY, CW, CH = 240, 520, 600, 760
def shaft_bg(c, t, speed=0, lamp=False):
    c.set_source_rgb(*SHAFT); c.paint()
    off = (t * speed) % 240
    c.set_source_rgb(0.09, 0.10, 0.13)
    for yy in range(-240, H + 240, 240):
        c.rectangle(0, yy + off, W, 8); c.fill()
    for xx in (170, 910):
        c.rectangle(xx - 14, 0, 28, H); c.set_source_rgb(*STEEL_D); c.fill()
        for yy in range(-120, H + 120, 120):
            c.rectangle(xx - 22, yy + (off % 120), 44, 10); c.set_source_rgb(*STEEL); c.fill()
    if lamp:
        g = cairo.RadialGradient(W / 2, 60, 10, W / 2, 60, 600); g.add_color_stop_rgba(0, 1, 0.9, 0.6, 0.35); g.add_color_stop_rgba(1, 1, 0.9, 0.6, 0)
        c.set_source(g); c.paint()
def cabin(c, x, y, w, h, light=1.0, hatch_open=0):
    c.set_source_rgb(*STEEL); c.set_line_width(8)
    for dx in (-30, 0, 30):
        c.move_to(x + w / 2 + dx, y); c.line_to(x + w / 2 + dx, -50); c.stroke()
    rr(c, x - 20, y - 30, w + 40, h + 60, 18); fill_stroke(c, STEEL_D, 8)
    L = 0.25 + 0.75 * light
    c.rectangle(x, y, w, h); g = cairo.LinearGradient(0, y, 0, y + h)
    g.add_color_stop_rgb(0, WALL[0] * L, WALL[1] * L, WALL[2] * L); g.add_color_stop_rgb(1, 0.35 * L, 0.37 * L, 0.41 * L)
    c.set_source(g); c.fill()
    c.rectangle(x + 30, y + h * 0.55, w - 60, 12); c.set_source_rgb(0.7 * L, 0.72 * L, 0.75 * L); c.fill()
    c.rectangle(x, y + h - 26, w, 26); c.set_source_rgb(0.2, 0.2, 0.22); c.fill()
    c.rectangle(x + w / 2 - 90, y + 8, 180, 18); c.set_source_rgb(*((1, 0.96, 0.8) if light > 0.5 else (0.25, 0.25, 0.27))); c.fill()
    # hatch
    if hatch_open > 0:
        c.rectangle(x + w / 2 - 70, y - 30, 140, 30); c.set_source_rgb(0.02, 0.02, 0.03); c.fill()
        c.save(); c.translate(x + w / 2 + 70, y - 30); c.rotate(-1.2 * hatch_open); rr(c, -140, -10, 140, 20, 4); fill_stroke(c, STEEL, 5); c.restore()
    else:
        c.rectangle(x + w / 2 - 70, y - 30, 140, 30); c.set_source_rgb(0.2, 0.21, 0.24); c.fill()
    rr(c, x + w - 70, y + h * 0.35, 40, 110, 8); c.set_source_rgb(0.25, 0.26, 0.3); c.fill()
    c.set_source_rgb(*OUTL); c.set_line_width(8); c.rectangle(x, y, w, h); c.stroke()
    if light < 1:
        c.rectangle(x, y, w, h); c.set_source_rgba(0, 0, 0.02, 0.75 * (1 - light)); c.fill()
def beam(c, x0, y0, x1, y1, w1, a=0.35):
    c.save(); c.move_to(x0 - 10, y0); c.line_to(x0 + 10, y0); c.line_to(x1 + w1, y1); c.line_to(x1 - w1, y1); c.close_path()
    g = cairo.LinearGradient(x0, y0, x1, y1); g.add_color_stop_rgba(0, 1, 0.95, 0.7, a); g.add_color_stop_rgba(1, 1, 0.95, 0.7, 0)
    c.set_source(g); c.fill(); c.restore()
def paper_bg(c):
    c.set_source_rgb(0.93, 0.9, 0.82); c.paint(); c.set_source_rgba(0, 0, 0, 0.06)
    for yy in range(300, H, 90): c.rectangle(80, yy, W - 160, 3); c.fill()
def cable_closeup(c, t, mode, p):
    c.set_source_rgb(0.08, 0.09, 0.11); c.paint()
    # twisted steel cable, vertical, wide
    for k in range(-1, 2):
        x = W / 2 + k * 70
        c.rectangle(x - 34, 0, 68, H); c.set_source_rgb(0.55, 0.58, 0.62); c.fill()
        for yy in range(-80, H + 80, 60):
            c.move_to(x - 34, yy + k * 20); c.line_to(x + 34, yy + 40 + k * 20); c.set_source_rgb(0.35, 0.37, 0.4); c.set_line_width(10); c.stroke()
    c.set_source_rgb(*OUTL); c.set_line_width(6)
    for k in (-1, 0, 1): c.rectangle(W / 2 + k * 70 - 34, 0, 68, H); c.stroke()
    if mode in ('cut', 'saw', 'snap'):
        # notch
        depth = {'cut': 0.6, 'saw': 0.4 + 0.4 * p, 'snap': 1.0}[mode]
        c.move_to(W / 2 - 110, 900); c.line_to(W / 2 - 110 + 220 * depth, 960); c.line_to(W / 2 - 110, 1020); c.close_path(); c.set_source_rgb(0.08, 0.09, 0.11); c.fill()
        for k in range(6):
            c.move_to(W / 2 - 110 + 220 * depth * k / 6, 905 + k * 9); c.line_to(W / 2 - 110 + 220 * depth * k / 6 + 20, 930 + k * 9)
            c.set_source_rgb(0.75, 0.75, 0.78); c.set_line_width(3); c.stroke()
    if mode == 'saw':
        sx = W / 2 - 110 + 220 * (0.4 + 0.4 * p) + math.sin(t * 25) * 30
        rr(c, sx - 40, 930, 300, 60, 10); fill_stroke(c, (0.7, 0.72, 0.75), 6)
        for k in range(14):
            a = rnd(k + int(t * 30)) * 2 - 1
            c.move_to(sx, 960); c.line_to(sx - 60 - rnd(k * 7 + int(t * 20)) * 160, 960 + a * 120)
            c.set_source_rgba(1, 0.8, 0.2, 0.9); c.set_line_width(4); c.stroke()
    if mode == 'snap' and p > 0.4:
        q = eo((p - 0.4) / 0.3)
        c.set_source_rgb(0.08, 0.09, 0.11); c.rectangle(W / 2 - 150, 900, 300, 120 + q * 500); c.fill()

# ---------------- generic scene kinds ----------------
def k_cabin(c, o, lt, d, t):
    shaft_bg(c, t, speed=o.get('speed', 0))
    drop = 0
    if 'drop' in o:
        a, amt = o['drop']; drop = eo((lt / d - a) / 0.12) * amt
    c.save(); c.translate(0, drop + o.get('dy', 0))
    light = o.get('light', 0.35)
    if o.get('flicker'): light = light if (t * 9) % 2 > 0.4 else 0.1
    cabin(c, CX, CY, CW, CH, light=light, hatch_open=o.get('hatch', 0))
    if o.get('beam'):
        beam(c, W / 2, CY - 20, W / 2 + 40, CY + CH, 150, a=0.4)
    pose = o.get('pose', 'stand')
    person(c, W / 2 + o.get('mx', 0), CY + CH - 26, 1.05, MARK, pose, t, look=o.get('look', 0), scared=o.get('scared', 0.4),
           mouth=o.get('mouth', 0), glow=o.get('glow'))
    if o.get('hand'):
        k = eo(lt / 0.6)
        limb(c, W / 2 - 20, CY - 60, W / 2 - 40, CY + 120 * k, VERA['hood'], 30)
        c.arc(W / 2 - 40, CY + 130 * k + 10, 26, 0, 7); fill_stroke(c, VERA['skin'], 6)
    if o.get('vera_top'):
        c.save(); c.rectangle(0, 0, W, CY - 30); c.clip(); person(c, W / 2 + 40, CY + 140, 0.9, VERA, 'stand', t, look=-1, flip=-1); c.restore()
    if o.get('roof'):
        silhouette(c, o.get('roof_x', W / 2 - 160), CY - 30, 0.72, t, walk=o.get('roof_walk', False))
    c.restore()
def k_hatch(c, o, lt, d, t):
    c.set_source_rgb(0.12, 0.13, 0.16); c.paint()
    c.rectangle(0, 0, W, 760); c.set_source_rgb(0.2, 0.21, 0.25); c.fill()
    op = o.get('open', 0) * eo(lt / 0.8)
    c.rectangle(W / 2 - 240, 220, 480, 360); c.set_source_rgb(0.01, 0.01, 0.02); c.fill()
    if o.get('face'):
        c.save(); c.rectangle(W / 2 - 240, 220, 480, 360); c.clip()
        person(c, W / 2, 1110, 1.25, VERA, 'bust', t, look=1, mouth=o.get('mouth', 0) * (0.5 + 0.5 * math.sin(t * 14)), flip=-1)
        c.restore()
    if o.get('hand'):
        k = eo(lt / 0.5)
        limb(c, W / 2 + 60, 300, W / 2 + 20, 300 + 520 * k, VERA['hood'], 46)
        c.arc(W / 2 + 20, 320 + 520 * k, 42, 0, 7); fill_stroke(c, VERA['skin'], 7)
    # lid sliding
    c.save(); c.translate(-op * 420, 0); rr(c, W / 2 - 240, 220, 480, 360, 10); fill_stroke(c, (0.3, 0.31, 0.35), 10)
    for k in range(5): c.rectangle(W / 2 - 220, 250 + k * 64, 440, 10); c.set_source_rgb(0.18, 0.18, 0.21); c.fill()
    c.restore()
    if o.get('beam'):
        beam(c, W / 2 - 100, 400, W / 2 - 30, 1900, 260, a=0.5)
    if o.get('mark', True):
        person(c, W / 2, 1960, 1.6, MARK, 'stand', t, scared=o.get('scared', 0.7), look=1)
    if o.get('red'):
        c.set_source_rgba(0.6, 0, 0, 0.25); c.paint()
def k_shaft(c, o, lt, d, t):
    """side view inside shaft: cabin roof platform, people on it, counterweight, landing above"""
    shaft_bg(c, t, lamp=o.get('lamp', True))
    ROOF = o.get('roof', 1360)
    # landing (13th floor) at top
    if o.get('landing', True):
        c.rectangle(0, 330, W, 70); c.set_source_rgb(0.3, 0.3, 0.33); c.fill()
        c.rectangle(420, 40, 380, 290); c.set_source_rgb(0.18, 0.18, 0.2); c.fill()
        dop = o.get('doors', 0)
        c.rectangle(420, 40, 190 - dop * 170, 290); fill_stroke(c, STEEL, 5); c.rectangle(610 + dop * 170, 40, 190 - dop * 170, 290); fill_stroke(c, STEEL, 5)
        text(c, str(o.get('floor', 13)), 360, 190, 64, (0.5, 0.5, 0.55), outline=0)
        fig = o.get('figure')
        if fig:
            if fig == 'silhouette': silhouette(c, 610, 330, 0.5, t)
            else: person(c, 610, 330, 0.5, DISP, o.get('fig_pose', 'stand'), t, smile=o.get('fig_smile', 0.6), look=-1, mouth=o.get('fig_mouth', 0) * abs(math.sin(t * 12)))
        if o.get('flash'):
            beam(c, 640, 150, 560, ROOF, 260, a=0.45 * eo(lt / 0.4))
    # counterweight lane at left
    if 'cw' in o:
        y0, y1, a, b = o['cw']; k = eo(clamp((lt / d - a) / max(0.01, b - a)))
        cy = lerp(y0, y1, k)
        c.rectangle(30, 0, 8, H); c.rectangle(122, 0, 8, H); c.set_source_rgb(*STEEL_D); c.fill()
        rr(c, 26, cy, 110, 360, 8); fill_stroke(c, (0.35, 0.36, 0.38), 7)
        for k2 in range(6): c.rectangle(34, cy + 20 + k2 * 56, 94, 12); c.set_source_rgb(0.25, 0.26, 0.28); c.fill()
        if o.get('cw_label'):
            text(c, '1200 КГ', 200, cy + 180, 56, YEL, 'l', alpha=eo(lt / 0.5))
        if b > a and a < lt / d < b + 0.05:
            c.set_source_rgba(1, 1, 1, 0.3)
            for k2 in range(5): c.rectangle(40 + k2 * 18, cy + 360, 6, 260); c.fill()
    # cables + roof
    c.set_source_rgb(*STEEL); c.set_line_width(9)
    for dx in (-30, 0, 30):
        if o.get('cables', 3) > 0 or dx == 0:
            c.move_to(W / 2 + 60 + dx, ROOF - 40); c.line_to(W / 2 + 60 + dx, 400); c.stroke()
    people = o.get('people', [])
    for pp in people:
        who, x, pose = pp[0], pp[1], pp[2]
        st = {'M': MARK, 'V': VERA}[who]
        extra = pp[3] if len(pp) > 3 else {}
        yy = ROOF - 10 + extra.get('dy', 0)
        if extra.get('half'):
            c.save(); c.rectangle(0, 0, W, ROOF - 10); c.clip()
            person(c, x, yy + 450 * (1 - eo(lt / (d * 0.8))), 0.85, st, pose, t, look=extra.get('look', -0.5), scared=extra.get('scared', 0.4), flip=extra.get('flip', 1))
            c.restore()
        else:
            person(c, x, yy, 0.85, st, pose, t, look=extra.get('look', -0.5), scared=extra.get('scared', 0.4), flip=extra.get('flip', 1), mouth=extra.get('mouth', 0))
    rr(c, 180, ROOF - 10, 720, 40, 8); fill_stroke(c, STEEL_D, 7)
    c.rectangle(200, ROOF + 30, 680, H); c.set_source_rgb(0.16, 0.17, 0.2); c.fill()
    c.rectangle(W / 2 - 70, ROOF - 14, 140, 10); c.set_source_rgb(0.02, 0.02, 0.03); c.fill()
    if o.get('brakes'):
        for bx in (170, 910):
            c.rectangle(bx - 40, ROOF + 60, 80, 50); fill_stroke(c, RED, 5)
            for k2 in range(5):
                a = rnd(k2 + int(t * 30)) * 6.28
                c.move_to(bx, ROOF + 85); c.line_to(bx + math.cos(a) * 60, ROOF + 85 + math.sin(a) * 60); c.set_source_rgba(1, 0.8, 0.2, 0.9 * (1 - clamp(lt / 1.5))); c.set_line_width(4); c.stroke()
    if o.get('sparks_below'):
        for k2 in range(10):
            a = rnd(k2 + int(t * 30)) * 3.14
            c.move_to(W / 2 + 60, H - 120); c.line_to(W / 2 + 60 + math.cos(a) * 140, H - 120 - math.sin(a) * 140)
            c.set_source_rgba(1, 0.8, 0.2, 0.8); c.set_line_width(4); c.stroke()
    if o.get('edge_warn'):
        c.set_source_rgba(*RED, 0.5 + 0.3 * math.sin(t * 8)); c.set_line_width(10); c.move_to(170, ROOF - 30); c.line_to(170, ROOF - 400); c.stroke()
def k_landing(c, o, lt, d, t):
    """looking up at the dispatcher on the landing edge"""
    c.set_source_rgb(0.06, 0.06, 0.08); c.paint()
    c.rectangle(0, 1120, W, 120); c.set_source_rgb(0.32, 0.32, 0.35); c.fill()
    c.rectangle(0, 1120, W, 10); c.set_source_rgb(*YEL); c.fill()
    g = cairo.LinearGradient(0, 0, 0, 1120); g.add_color_stop_rgba(0, 1, 0.95, 0.75, 0.05); g.add_color_stop_rgba(1, 1, 0.95, 0.75, 0.25)
    c.rectangle(140, 0, 800, 1120); c.set_source(g); c.fill()
    rev = o.get('reveal', True)
    if rev:
        person(c, W / 2, 1125, 1.25, DISP, o.get('pose', 'stand'), t, smile=o.get('smile', 0.6), look=1,
               mouth=o.get('mouth', 0) * abs(math.sin(t * 11)), arms=o.get('arms'))
    else:
        silhouette(c, W / 2, 1125, 1.25, t)
    if o.get('flash'):
        beam(c, W / 2 + 150, 750, W / 2 + 60, H, 380, a=0.55)
    if o.get('rev_flash'):
        k = clamp(lt / 0.5); c.set_source_rgba(1, 1, 1, (1 - k) * 0.8); c.paint()
    c.rectangle(0, 1240, W, H); c.set_source_rgb(0.04, 0.04, 0.05); c.fill()
def k_paper(c, o, lt, d, t):
    paper_bg(c)
    text(c, 'НА БУМАГЕ:', W / 2, 520, 84, OUTL, outline=0, alpha=eo(lt / 0.3))
    text(c, o['big'], W / 2, 760, o.get('bigsize', 170), (0.15, 0.55, 0.25), outline=0, alpha=eo((lt - 0.4) / 0.4))
    text(c, o.get('sub', ''), W / 2, 920, 64, OUTL, outline=0, alpha=eo((lt - 0.6) / 0.4))
    p = (lt - d * 0.58) / 0.3
    if p > 0:
        c.set_source_rgba(*RED, clamp(p)); c.set_line_width(22); c.move_to(160, 700); c.line_to(160 + 760 * eo(p), 820); c.stroke()
        stamp(c, '1 ПРОБЛЕМА', W / 2, 1180, 120, (lt - d * 0.7) / 0.3)
def k_radio(c, o, lt, d, t):
    c.set_source_rgb(0.05, 0.06, 0.08); c.paint()
    c.save(); c.translate(W / 2, 1180); c.rotate(-0.08)
    rr(c, -140, -300, 280, 560, 40); fill_stroke(c, (0.15, 0.16, 0.18), 10)
    c.rectangle(60, -480, 36, 200); fill_stroke(c, (0.12, 0.12, 0.14), 8)
    rr(c, -100, -250, 200, 120, 14); c.set_source_rgb(0.3, 0.55, 0.3); c.fill()
    text(c, 'КАНАЛ 2', 0, -190, 40, OUTL, outline=0)
    for k in range(6): c.rectangle(-90, -80 + k * 36, 180, 14); c.set_source_rgb(0.08, 0.08, 0.1); c.fill()
    c.arc(130, -360, 14, 0, 7); c.set_source_rgb(*(RED if int(t * 3) % 2 else (0.3, 0, 0))); c.fill()
    c.restore()
    for k in range(3):
        r = 180 + ((t * 160 + k * 80) % 240)
        c.arc(W / 2 - 60, 900, r, -2.6, -0.6); c.set_source_rgba(1, 1, 1, 0.3 * (1 - (r - 180) / 240)); c.set_line_width(5); c.stroke()
    lines = o.get('quote', [])
    for i, l in enumerate(lines):
        bubble(c, l, W / 2, 340 + i * 170, (lt - 0.3 - i * d * 0.25) / 0.3, size=54, col=RED if i == len(lines) - 1 else OUTL, tail=(0, 1) if i == len(lines) - 1 else (0, 0))
def k_phone(c, o, lt, d, t):
    c.set_source_rgb(0.04, 0.04, 0.06); c.paint()
    c.save(); s = 0.9 + 0.1 * eo(lt / 0.4); c.translate(W / 2, 980); c.scale(s, s)
    rr(c, -330, -660, 660, 1320, 70); fill_stroke(c, (0.08, 0.08, 0.1), 14, (0.3, 0.3, 0.35))
    rr(c, -300, -620, 600, 1240, 50); c.set_source_rgb(0.11, 0.13, 0.19); c.fill()
    if o.get('mode') == 'record':
        text(c, '● ЗАПИСЬ', 0, -420, 64, RED, outline=0, alpha=0.6 + 0.4 * math.sin(t * 6))
        sec = int(252 + lt)
        text(c, '%02d:%02d' % (sec // 60, sec % 60), 0, -300, 110, WHITE, outline=0)
        for k in range(28):
            hgt = 30 + 220 * abs(math.sin(k * 1.7 + t * 7)) * rnd(k + int(t * 8))
            c.rectangle(-270 + k * 20, 80 - hgt / 2, 12, hgt); c.set_source_rgb(*RED); c.fill()
        text(c, 'ШАХТА_ЛИФТ_2.m4a', 0, 330, 40, (0.6, 0.65, 0.75), outline=0)
    c.restore()
def k_dark(c, o, lt, d, t):
    c.set_source_rgb(0.01, 0.01, 0.015); c.paint()
    for ex in (-34, 34):
        c.arc(W / 2 + ex, 860, 15, 0, 7); c.set_source_rgba(0.9, 0.9, 0.9, 0.7); c.fill()
        c.arc(W / 2 + ex, 860, 6, 0, 7); c.set_source_rgb(0, 0, 0); c.fill()
    if o.get('scrape'):
        for k in range(3):
            r = 60 + ((t * 200 + k * 100) % 300)
            c.arc(W / 2, 1700, r, -2.8, -0.35); c.set_source_rgba(1, 0.6, 0.2, 0.35 * (1 - (r - 60) / 300)); c.set_line_width(6); c.stroke()
        text(c, 'СКР-Р-Р...', W / 2, 1180 + math.sin(t * 20) * 6, 80, (1, 0.6, 0.2), alpha=0.5 + 0.5 * abs(math.sin(t * 2.5)))
    if o.get('phone_glow'):
        g = cairo.RadialGradient(W / 2 + 40, 1150, 10, W / 2 + 40, 1150, 500); g.add_color_stop_rgba(0, 0.5, 0.8, 1, 0.35 * (1 - eo(lt / 1.2))); g.add_color_stop_rgba(1, 0, 0, 0, 0)
        c.set_source(g); c.paint()
def k_doc(c, o, lt, d, t):
    c.set_source_rgb(0.1, 0.1, 0.12); c.paint()
    c.save(); c.translate(W / 2, 960); c.rotate(-0.04); c.scale(0.92 + 0.08 * eo(lt / 0.5), 0.92 + 0.08 * eo(lt / 0.5))
    rr(c, -380, -560, 760, 1120, 10); fill_stroke(c, (0.97, 0.96, 0.92), 8)
    text(c, 'АКТ ПРОВЕРКИ', 0, -460, 62, OUTL, outline=0)
    text(c, 'ЛИФТ №2 · ДОМ 47', 0, -380, 40, (0.35, 0.35, 0.4), outline=0)
    rows = ['ТРОСЫ', 'ТОРМОЗА', 'ДВЕРИ', 'ПРОТИВОВЕС']
    for i, r in enumerate(rows):
        text(c, r, -300, -240 + i * 110, 46, OUTL, 'l', outline=0)
        bad = i == 0
        text(c, 'ГНИЛЫЕ' if bad else 'НОРМА', 300, -240 + i * 110, 46, RED if bad else (0.2, 0.55, 0.3), 'r', outline=0, alpha=eo((lt - 0.3 - i * 0.15) / 0.3))
    text(c, 'ИНСПЕКТОР: МАРК', -300, 300, 40, OUTL, 'l', outline=0)
    c.restore()
    stamp(c, 'НЕ ГОДЕН', W / 2, 1320, 140, (lt - d * 0.5) / 0.3)
    if o.get('fade'):
        k = eo((lt - d * 0.4) / 0.5); c.set_source_rgba(0.02, 0.02, 0.03, 0.85 * k); c.paint()
        text(c, 'ИСЧЕЗНЕТ', W / 2, 960, 120, RED, alpha=k, ui=True)
def k_doors(c, o, lt, d, t):
    """landing doors seen from inside the shaft, Vera pressing the lock roller"""
    shaft_bg(c, t, lamp=False)
    c.rectangle(0, 1300, W, 80); c.set_source_rgb(0.3, 0.3, 0.33); c.fill()
    op = eo((lt / d - o.get('open_at', 2)) / 0.25)
    c.rectangle(240, 640, 600, 660); c.set_source_rgb(1, 0.95, 0.8); c.fill()
    g = cairo.RadialGradient(W / 2, 970, 20, W / 2, 970, 700); g.add_color_stop_rgba(0, 1, 0.95, 0.8, 0.5 * op); g.add_color_stop_rgba(1, 1, 0.95, 0.8, 0)
    c.set_source(g); c.paint()
    c.rectangle(240, 640, 300 - op * 280, 660); fill_stroke(c, STEEL, 6); c.rectangle(540 + op * 280, 640, 300 - op * 280, 660); fill_stroke(c, STEEL, 6)
    text(c, '12', 170, 700, 70, (0.55, 0.55, 0.6), outline=0)
    # lock with roller
    rr(c, 600, 560, 140, 70, 10); fill_stroke(c, (0.25, 0.26, 0.3), 6)
    c.arc(700, 595, 22, 0, 7); fill_stroke(c, YEL, 5)
    if o.get('diagram'):
        q = eo((lt - 0.4) / 0.4)
        c.set_source_rgba(*RED, q); c.set_line_width(10); c.move_to(860, 420); c.line_to(730, 570); c.stroke()
        c.move_to(730, 570); c.line_to(760, 520); c.move_to(730, 570); c.line_to(785, 555); c.stroke()
        text(c, 'РОЛИК ЗАМКА', 860, 380, 54, YEL, alpha=q)
    if o.get('vera'):
        k = eo(lt / 0.8)
        limb(c, 980, 300, lerp(980, 715, k), lerp(300, 590, k), VERA['hood'], 40)
        c.arc(lerp(980, 715, k), lerp(300, 590, k), 30, 0, 7); fill_stroke(c, VERA['skin'], 6)
def k_stairs(c, o, lt, d, t):
    c.set_source_rgb(0.16, 0.15, 0.17); c.paint()
    # zigzag stairs
    for k in range(-1, 5):
        y = 300 + k * 420 + (t * 260) % 420
        c.move_to(120, y); c.line_to(960, y + 300); c.set_line_width(36); c.set_source_rgb(0.35, 0.34, 0.37); c.stroke()
        for s in range(10):
            xx = 120 + s * 84; yy = y + s * 30
            c.rectangle(xx, yy, 84, 30); c.set_source_rgb(0.42, 0.41, 0.44); c.fill()
        c.move_to(120, y - 120); c.line_to(960, y + 180); c.set_line_width(8); c.set_source_rgb(*YEL); c.stroke()
    floors = o.get('floors', [9, 5, 1])
    idx = min(len(floors) - 1, int(lt / d * len(floors)))
    rr(c, W - 300, 160, 240, 170, 20); fill_stroke(c, (0.05, 0.05, 0.07), 6)
    text(c, 'ЭТАЖ', W - 180, 200, 34, (0.6, 0.6, 0.65), outline=0)
    text(c, str(floors[idx]), W - 180, 270, 90, GREEN if floors[idx] == 1 else WHITE, outline=0)
    person(c, 560, 1250, 0.75, VERA, 'run', t, scared=0.4)
    person(c, 400, 1200, 0.75, MARK, 'run', t + 0.3, scared=0.5)
    if o.get('chaser'):
        silhouette(c, 150, 700, 0.6, t, walk=True)
def k_lobby(c, o, lt, d, t):
    c.set_source_rgb(0.08, 0.09, 0.12); c.paint()
    c.rectangle(140, 380, 800, 1000); c.set_source_rgb(0.03, 0.04, 0.07); c.fill()
    on = int(t * 4) % 2
    col = (0.2, 0.4, 1) if on else (1, 0.15, 0.15)
    g = cairo.RadialGradient(W / 2, 900, 30, W / 2, 900, 900); g.add_color_stop_rgba(0, *col, 0.55); g.add_color_stop_rgba(1, *col, 0)
    c.set_source(g); c.paint()
    c.set_source_rgb(*OUTL); c.set_line_width(14); c.rectangle(140, 380, 800, 1000); c.stroke(); c.move_to(540, 380); c.line_to(540, 1380); c.stroke()
    text(c, 'ВЫХОД', W / 2, 300, 70, GREEN)
    for k, x in enumerate((340, 740)):
        silhouette(c, x, 1380, 0.75, t, eyes=False)
    c.rectangle(0, 1380, W, H); c.set_source_rgb(0.2, 0.2, 0.22); c.fill()
    if o.get('heroes'):
        person(c, 330, 1800, 0.62, MARK, 'stand', t, scared=0.2)
        person(c, 750, 1800, 0.62, VERA, 'stand', t, flip=-1)
def k_arrest(c, o, lt, d, t):
    c.set_source_rgb(0.07, 0.08, 0.11); c.paint()
    on = int(t * 4) % 2; col = (0.2, 0.4, 1) if on else (1, 0.15, 0.15)
    g = cairo.RadialGradient(W / 2, 600, 30, W / 2, 600, 1000); g.add_color_stop_rgba(0, *col, 0.35); g.add_color_stop_rgba(1, *col, 0)
    c.set_source(g); c.paint()
    c.rectangle(0, 1500, W, H); c.set_source_rgb(0.18, 0.18, 0.2); c.fill()
    person(c, 260, 1500, 0.85, COP, 'stand', t, face=True)
    person(c, 820, 1500, 0.85, COP, 'stand', t, flip=-1)
    person(c, W / 2, 1520, 0.95, DISP, 'cuffed', t, scared=0.6, look=0.2)
    if o.get('doc'):
        k = eo((lt - d * 0.5) / 0.4)
        c.save(); c.translate(W / 2 + 80, 520 - (1 - k) * 300); c.rotate(-0.1); rr(c, -170, -220, 340, 440, 8); fill_stroke(c, (0.97, 0.96, 0.92), 6)
        text(c, 'АКТ', 0, -150, 52, OUTL, outline=0); text(c, 'НЕ ГОДЕН', 0, 0, 44, RED, outline=0); text(c, '→ ПРОКУРОРУ', 0, 120, 34, OUTL, outline=0); c.restore()
def k_letter(c, o, lt, d, t):
    c.set_source_rgb(0.12, 0.1, 0.09); c.paint()
    c.rectangle(0, 0, W, H); g = cairo.RadialGradient(W / 2, 900, 50, W / 2, 900, 900); g.add_color_stop_rgba(0, 1, 0.9, 0.7, 0.18); g.add_color_stop_rgba(1, 0, 0, 0, 0); c.set_source(g); c.fill()
    k = eo(lt / 0.6)
    c.save(); c.translate(W / 2, 1000); c.rotate(0.05)
    rr(c, -360, -230, 720, 460, 10); fill_stroke(c, (0.88, 0.8, 0.62), 8)
    c.move_to(-360, -230); c.line_to(0, 40 - 260 * clamp((lt - 0.8) / 0.5)); c.line_to(360, -230); c.set_source_rgb(*OUTL); c.set_line_width(6); c.stroke()
    text(c, 'МАРКУ', 0, 140, 60, OUTL, outline=0)
    c.restore()
    q = eo((lt - d * 0.45) / 0.4)
    if q > 0:
        c.save(); c.translate(W / 2 - 200, 560 + (1 - q) * 200); c.rotate(-0.5)
        c.arc(0, 0, 50, 0, 7); fill_stroke(c, (0.85, 0.7, 0.25), 7); c.arc(0, 0, 18, 0, 7); c.set_source_rgb(0.12, 0.1, 0.09); c.fill()
        rr(c, 40, -14, 220, 28, 6); fill_stroke(c, (0.85, 0.7, 0.25), 6)
        for kk in range(3): c.rectangle(200 - kk * 40, 14, 20, 30); c.set_source_rgb(0.85, 0.7, 0.25); c.fill()
        c.restore()
        text(c, 'МАШИННОЕ ОТДЕЛЕНИЕ', W / 2 + 100, 470, 40, YEL, alpha=q)
def k_note(c, o, lt, d, t):
    c.set_source_rgb(0.03, 0.03, 0.04); c.paint()
    c.save(); c.translate(W / 2, 900); c.rotate(-0.06); k = eo(lt / 0.5); c.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k)
    rr(c, -400, -280, 800, 560, 6); fill_stroke(c, (0.95, 0.93, 0.86), 6)
    text(c, 'Ты проверил', 0, -80, 96, OUTL, outline=0, font='Comic Relief', alpha=eo((lt - 0.3) / 0.4))
    text(c, 'не все лифты.', 0, 60, 96, RED, outline=0, font='Comic Relief', alpha=eo((lt - 0.8) / 0.4))
    c.restore()
def k_compare(c, o, lt, d, t):   # hatch edge vs hand
    c.set_source_rgb(*BG); c.paint()
    text(c, 'КРАЙ ЛЮКА', 280, 520, 60, WHITE); text(c, 'РУКА', 800, 520, 60, WHITE)
    c.set_source_rgba(1, 1, 1, 0.25); c.rectangle(538, 300, 4, 1100); c.fill()
    # edge
    rr(c, 80, 700, 400, 60, 6); fill_stroke(c, STEEL, 7)
    limb(c, 280, 1200, 280, 760, MARK['hood'], 40); c.arc(280, 740, 32, 0, 7); fill_stroke(c, SKIN, 6)
    p = (lt - d * 0.4) / 0.3
    if p > 0:
        c.set_source_rgba(*RED, clamp(p)); c.set_line_width(14); c.move_to(110, 640); c.line_to(450, 820); c.move_to(450, 640); c.line_to(110, 820); c.stroke()
    limb(c, 800, 400, 800, 720, VERA['hood'], 40); c.arc(800, 740, 32, 0, 7); fill_stroke(c, VERA['skin'], 6)
    limb(c, 800, 1200, 800, 780, MARK['hood'], 40); c.arc(800, 770, 32, 0, 7); fill_stroke(c, SKIN, 6)
    text(c, '✓', 800, 1100, 120, GREEN, alpha=eo((lt - d * 0.5) / 0.3))
def k_timer(c, o, lt, d, t):  # big countdown over a base scene
    pass

def k_below(c, o, lt, d, t):
    """looking down the shaft under the cabin: figure sawing the cable"""
    shaft_bg(c, t)
    c.rectangle(180, 0, 720, 260); c.set_source_rgb(0.16, 0.17, 0.2); c.fill()
    c.set_source_rgb(*OUTL); c.set_line_width(8); c.rectangle(180, 0, 720, 260); c.stroke()
    text(c, 'КАБИНА', W / 2, 130, 50, (0.4, 0.4, 0.45), outline=0)
    c.set_source_rgb(*STEEL); c.set_line_width(10)
    for dx in (-30, 30):
        c.move_to(W / 2 + dx, 260); c.line_to(W / 2 + dx, 1500); c.stroke()
    c.rectangle(0, 1500, W, 60); c.set_source_rgb(0.28, 0.28, 0.3); c.fill()
    g = cairo.RadialGradient(W / 2 + 60, 1150, 10, W / 2 + 60, 1150, 420); g.add_color_stop_rgba(0, 1, 0.7, 0.2, 0.35); g.add_color_stop_rgba(1, 1, 0.7, 0.2, 0)
    c.set_source(g); c.paint()
    silhouette(c, W / 2 + 200, 1500, 0.75, t, eyes=True)
    sx = W / 2 + 30 + math.sin(t * 25) * 20
    limb(c, W / 2 + 140, 1210, sx + 40, 1160, (0.02, 0.02, 0.03), 30)
    rr(c, sx - 20, 1140, 120, 36, 8); fill_stroke(c, (0.6, 0.62, 0.65), 5)
    for k in range(14):
        a = rnd(k + int(t * 30)) * 2 - 1
        c.move_to(W / 2 + 30, 1160); c.line_to(W / 2 + 30 - 40 - rnd(k * 7 + int(t * 20)) * 200, 1160 + a * 160)
        c.set_source_rgba(1, 0.8, 0.2, 0.9); c.set_line_width(4); c.stroke()

KINDS = dict(below=k_below, cabin=k_cabin, hatch=k_hatch, shaft=k_shaft, landing=k_landing, paper=k_paper, radio=k_radio, phone=k_phone,
             dark=k_dark, doc=k_doc, doors=k_doors, stairs=k_stairs, lobby=k_lobby, arrest=k_arrest, letter=k_letter, note=k_note,
             cable=lambda c, o, lt, d, t: cable_closeup(c, t, o.get('mode', 'cut'), clamp(lt / d)), compare=k_compare)

def overlays(c, o, lt, d, t):
    if 'plaque' in o:
        a, b = o['plaque']; plaque(c, a, b, o.get('plaque_y', 230), (lt - 0.1) / 0.5)
    if 'stamp' in o:
        s, f = o['stamp'][:2]; y = o['stamp'][2] if len(o['stamp']) > 2 else 1000
        stamp(c, s, W / 2, y, 140 if len(s) < 8 else 110, (lt - d * f) / 0.3)
    if 'top' in o:
        for i, (s, col) in enumerate(o['top']):
            text(c, s, W / 2, 330 + i * 100, 84 if i else 66, col, alpha=eo((lt - 0.15 - i * 0.3) / 0.3), ui=True)
    if 'tag' in o:
        lab, x, y, tx, ty = o['tag']; tag(c, lab, x, y, tx, ty, eo((lt - 0.2) / 0.5))
    if 'bubble' in o:
        s, x, y, f = o['bubble']; bubble(c, s, x, y, (lt - d * f) / 0.25, size=60, col=RED)
    if 'timer' in o:
        start = o['timer']; rem = max(0, start - lt)
        c.save(); c.identity_matrix(); rr(c, W / 2 - 190, 300, 380, 150, 24); c.set_source_rgba(0, 0, 0, 0.7); c.fill()
        text(c, '%02d:%02d' % (int(rem) // 60, int(rem) % 60), W / 2, 375, 110, RED if (t * 2) % 2 > 1 else WHITE, outline=0); c.restore()
    if o.get('recap'):
        c.save(); c.identity_matrix(); c.set_source_rgba(0.25, 0.18, 0.08, 0.35); c.paint()
        for k in range(0, H, 6): c.rectangle(0, k, W, 2); c.set_source_rgba(0, 0, 0, 0.18); c.fill()
        rr(c, 60, 250, 260, 90, 12); c.set_source_rgb(*RED); c.fill(); text(c, 'РАНЕЕ', 190, 295, 56, WHITE, outline=0)
        c.restore()
    if 'bigtxt' in o:
        s, col, f = o['bigtxt']; text(c, s, W / 2, o.get('big_y', 1000), 120, col, alpha=eo((lt - d * f) / 0.25), ui=True)

def end_card(c, lt, d, t):
    c.set_source_rgb(0.03, 0.03, 0.04); c.paint()
    g = cairo.RadialGradient(W / 2, 1100, 50, W / 2, 1100, 700); g.add_color_stop_rgba(0, 0.6, 0.05, 0.05, 0.85); g.add_color_stop_rgba(1, 0, 0, 0, 0)
    c.set_source(g); c.paint()
    if EPM.NEXT:
        silhouette(c, W / 2, 1500, 1.4, t)
        stamp(c, EPM.NEXT, W / 2, 520, 150, lt / 0.4, col=RED, rot=-0.05)
    else:
        stamp(c, 'КОНЕЦ?', W / 2, 520, 170, lt / 0.4, col=RED, rot=-0.05)
        person(c, W / 2, 1500, 1.0, MARK, 'stand', t, scared=0.8, look=0.3)
    text(c, 'ПОДПИШИСЬ,', W / 2, 1650, 80, WHITE, alpha=eo((lt - 0.6) / 0.4))
    text(c, 'ЧТОБЫ НЕ ПРОПУСТИТЬ', W / 2, 1750, 64, YEL, alpha=eo((lt - 0.8) / 0.4))

# ---------------- HUD, captions ----------------
def header(c):
    rr(c, W / 2 - 290, 40, 580, 84, 16); fill_stroke(c, RED, 7)
    text(c, 'ЛИФТ ПАДАЕТ · СЕРИЯ %d' % EPM.EPNUM, W / 2, 82, 46, WHITE, outline=0)
ROLECOL = {'M': (1.0, 0.62, 0.2), 'W': (0.35, 0.95, 0.9), 'D': (1, 0.35, 0.35)}
def captions(c, t):
    cur = None
    for a, b, w, role in WORDS:
        if a <= t < b + 0.25: cur = (a, w, role)
    if not cur: return
    a, w, role = cur; up = w.upper().strip('«»')
    p = eo((t - a) / 0.12); sc = 0.85 + 0.15 * p
    col = YEL if up.strip('.,:;!?…—') in KEY else WHITE
    if role in ROLECOL: col = ROLECOL[role]
    c.save(); c.translate(W / 2, 1450); c.scale(sc, sc)
    size = 118 if len(up) < 9 else (98 if len(up) < 12 else 82)
    text(c, up, 0, 0, size, col, outline=18)
    c.restore()
def vignette(c):
    g = cairo.RadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1250)
    g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(1, 0, 0, 0, 0.7)
    c.set_source(g); c.paint()

# ---------------- PRO EDIT ----------------
ZOOM = {'wide': 1.0, 'med': 1.32, 'close': 1.75, 'xclose': 2.2}
DEFCYC = {'cabin': ['wide', 'med', 'close'], 'hatch': ['wide', 'med'], 'shaft': ['wide', 'med', 'wide'], 'landing': ['med', 'wide', 'close'],
          'stairs': ['wide', 'med'], 'lobby': ['wide', 'med'], 'arrest': ['wide', 'med'], 'dark': ['wide', 'med']}
DEFFOC = {'cabin': (W / 2, 720), 'hatch': (W / 2, 520), 'shaft': (W / 2, 1100), 'landing': (W / 2, 520), 'stairs': (480, 1000),
          'lobby': (W / 2, 1100), 'arrest': (W / 2, 900), 'dark': (W / 2, 900), 'doors': (W / 2, 800), 'cable': (W / 2, 960), 'radio': (W / 2, 1000)}
CUTS = []
for sg in SEGS:
    ws = [w for w in WORDS if sg['start'] <= w[0] < sg['end']]
    last = sg['start']; k = 0; CUTS.append((sg['start'], sg['scene'], 0))
    for j in range(1, len(ws)):
        gap = ws[j][0] - ws[j - 1][1]; el = ws[j][0] - last
        if (el >= 1.6 and gap > 0.1) or el >= 2.8:
            k += 1; last = ws[j][0]; CUTS.append((ws[j][0] - 0.03, sg['scene'], k))
def shot_at(t):
    cur = CUTS[0]
    for cu in CUTS:
        if t >= cu[0]: cur = cu
    return cur
def segof(sc):
    for sg in SEGS:
        if sg['scene'] == sc: return sg['start'], sg['end']
IMP = []
for sc, o in SCN.items():
    if segof(sc) is None: continue
    a, b = segof(sc)
    for f, g in o.get('impacts', []): IMP.append((a + (b - a) * f, g))
    if 'stamp' in o: IMP.append((a + (b - a) * o['stamp'][1], 0.6))
IMP.append((TOTAL, 0.8))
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
        if a <= t < a + 0.3 and w.upper().strip('.,:;!?…—«»') in KEY:
            return 0.06 * (1 - (t - a) / 0.3) ** 2
    return 0
_grain = []; _rg = random.Random(5)
for k in range(6):
    g = cairo.ImageSurface(cairo.FORMAT_ARGB32, W // 3, H // 3); buf = g.get_data(); data = bytearray(len(buf))
    for p in range(0, len(data), 4):
        v = _rg.randint(0, 255); data[p] = data[p + 1] = data[p + 2] = v * 18 // 255; data[p + 3] = 18
    buf[:] = bytes(data); g.mark_dirty(); _grain.append(g)

surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
def frame(t):
    c = cairo.Context(surf); c.set_antialias(cairo.ANTIALIAS_GOOD)
    key, lt, d = scene_at(t)
    c.save()
    if key != 'end':
        o = SCN[key]; kind = o['kind']
        st, _, k = shot_at(t)
        cyc = o.get('cycle', DEFCYC.get(kind, ['wide']))
        fr = cyc[k % len(cyc)]; z = ZOOM[fr]
        fx, fy = o.get('focus', DEFFOC.get(kind, (W / 2, H / 2))) if fr != 'wide' else (W / 2, H / 2)
        z *= 1 + 0.035 * clamp((t - st) / 3.0) + word_punch(t)
        fx = clamp(fx, W / (2 * z), W - W / (2 * z)); fy = clamp(fy, H / (2 * z), H - H / (2 * z))
        sx, sy, rot = shake(t)
        c.translate(W / 2 + sx, H / 2 + sy); c.rotate(rot); c.scale(z, z); c.translate(-fx, -fy)
        KINDS[kind](c, o, lt, d, t)
        overlays(c, o, lt, d, t)
    else:
        sx, sy, rot = shake(t); c.translate(sx, sy); end_card(c, lt, d, t)
    c.restore()
    if key != 'end': header(c)
    vignette(c)
    c.save(); c.scale(3, 3); c.set_source_surface(_grain[int(t * 24) % 6], 0, 0); c.paint(); c.restore()
    if key != 'end': captions(c, t)
    if lt < 0.14 and t > 0.2:
        p = lt / 0.14
        if key == 'end' or SCN.get(key, {}).get('flash'):
            c.set_source_rgba(1, 1, 1, (1 - p) * 0.55); c.paint()
        else:
            src = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cc = cairo.Context(src); cc.set_source_surface(surf, 0, 0); cc.paint()
            off = (1 - eo(p)) * 260; c.set_source_rgb(0, 0, 0); c.paint()
            for kk in range(5):
                c.set_source_surface(src, -off + kk * off / 4, 0); c.paint_with_alpha(0.32 if kk == 0 else 0.2)
    return surf

if ONLY:
    for tt in ONLY: frame(tt).write_to_png('prev_%05.1f.png' % tt)
    sys.exit()
N = int(DUR_ALL * FPS)
ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', '%dx%d' % (W, H), '-r', str(FPS), '-i', '-',
                       '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for n in range(N):
    frame(n / FPS); surf.flush(); ff.stdin.write(bytes(surf.get_data()))
ff.stdin.close(); ff.wait(); print('done', N)
