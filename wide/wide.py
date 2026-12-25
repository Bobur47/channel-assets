# Landscape 1920x1080 2D cartoon engine for long «Что, если…» videos (Как Делали Игры)
# usage: wide.py tim.json out.mp4 [t1,t2 stills]
import cairocffi as cairo, math, json, sys, subprocess
import toon as T
from toon import (cl, eo, ebk, rnd, mix, rr, fs, ell, tw, text, toon, mascot, OUTL, WHITE, YEL, RED, SKIN, NAVY, GREEN,
                  DEV, BOSS, GIRL, DEV2, DEV3, stampbox, pill)
from script import S

W, H, FPS = 1920, 1080, 30
GY = 960  # ground line for standing characters
KID = dict(jacket=(0.95, 0.40, 0.25), pants=(0.25, 0.25, 0.35), hat='cap', hatc=(0.2, 0.7, 0.4), hair=(0.25, 0.15, 0.1))
BLOG = dict(jacket=(0.15, 0.15, 0.20), pants=(0.2, 0.2, 0.3), hat='hair', hair=(0.10, 0.55, 0.60))
CH = dict(you=DEV, vika=GIRL, timur=DEV2, boss=BOSS, kid=KID, blogger=BLOG)
NAMES = dict(you='ТЫ', vika='ВИКА', timur='ТИМУР', boss='АРКАДИЙ ПЕТРОВИЧ', kid='БРАТ ВИКИ', blogger='БЛОГЕР')
def ex(e): return {'tired': 'sad'}.get(e, e or 'norm')

# ---------------- backgrounds ----------------
def grad(c, top, bot, w, h):
    g = cairo.LinearGradient(0, 0, 0, h); g.add_color_stop_rgb(0, *top); g.add_color_stop_rgb(1, *bot); c.set_source(g); c.paint()

def win_city(c, x, y, w, h, night=True):
    rr(c, x, y, w, h, 14); fs(c, (0.07, 0.09, 0.24) if night else (0.62, 0.82, 1.0), 12)
    c.save(); rr(c, x, y, w, h, 14); c.clip()
    if night:
        c.arc(x + w * 0.78, y + h * 0.22, 34, 0, 7); c.set_source_rgb(1, 0.95, 0.75); c.fill()
    else:
        c.arc(x + w * 0.2, y + h * 0.25, 46, 0, 7); c.set_source_rgb(1, 0.92, 0.5); c.fill()
    for j in range(12):
        bx = x + rnd(j * 3.1) * w; bh = h * (0.25 + rnd(j + 4) * 0.45)
        c.rectangle(bx, y + h - bh, 46, bh); c.set_source_rgb(*((0.12, 0.15, 0.33) if night else (0.45, 0.58, 0.78))); c.fill()
        for k in range(5):
            if rnd(j * 9 + k) > 0.45:
                c.rectangle(bx + 10, y + h - bh + 14 + k * 30, 10, 12); c.set_source_rgb(*((1, 0.85, 0.4) if night else (0.8, 0.9, 1))); c.fill()
    c.restore()
    c.move_to(x + w / 2, y); c.line_to(x + w / 2, y + h); c.move_to(x, y + h / 2); c.line_to(x + w, y + h / 2)
    c.set_source_rgb(*OUTL); c.set_line_width(9); c.stroke()

def bg_room(c, w, h, night=True):
    grad(c, (0.16, 0.20, 0.42) if night else (0.98, 0.88, 0.70), (0.24, 0.28, 0.52) if night else (0.95, 0.78, 0.58), w, h)
    for i in range(0, w, 110):
        c.rectangle(i, 0, 46, h); c.set_source_rgba(1, 1, 1, 0.05); c.fill()
    win_city(c, 120, 140, 520, 420, night)
    # poster
    rr(c, 760, 170, 200, 270, 8); fs(c, (0.95, 0.45, 0.25), 8)
    c.move_to(860, 220); c.line_to(820, 400); c.line_to(900, 400); c.close_path(); fs(c, (1, 0.95, 0.8), 6)
    # shelf
    rr(c, 1500, 260, 340, 26, 6); fs(c, (0.55, 0.35, 0.22), 7)
    for i in range(6):
        rr(c, 1520 + i * 52, 150, 40, 110, 6); fs(c, [(0.8, 0.25, 0.25), (0.25, 0.45, 0.8), (0.95, 0.75, 0.25)][i % 3], 6)
    c.rectangle(0, 900, w, h - 900); c.set_source_rgb(*((0.30, 0.22, 0.28) if night else (0.62, 0.42, 0.30))); c.fill()
    # bed on left
    rr(c, -60, 700, 620, 240, 40); fs(c, (0.35, 0.45, 0.75), 10)
    rr(c, 20, 650, 200, 110, 40); fs(c, (0.95, 0.95, 0.98), 9)

def bg_call(c, w, h):
    grad(c, (0.70, 0.78, 0.86), (0.82, 0.86, 0.90), w, h)
    for i in range(4):
        win_city(c, 80 + i * 470, 110, 360, 300, False)
    c.rectangle(0, 880, w, h - 880); c.set_source_rgb(0.45, 0.47, 0.55); c.fill()
    for i in range(5):  # cubicle walls
        x = -80 + i * 440
        rr(c, x, 560, 380, 330, 10); fs(c, (0.55, 0.62, 0.72), 9)
        rr(c, x + 110, 640, 160, 110, 8); fs(c, (0.12, 0.12, 0.16), 7)
        rr(c, x + 122, 652, 136, 86, 4); c.set_source_rgb(0.35, 0.70, 0.95); c.fill()

def bg_kitchen(c, w, h, dark=False):
    grad(c, (0.99, 0.86, 0.60), (0.96, 0.72, 0.46), w, h)
    for i in range(0, w, 70):
        for j in range(380, 640, 70):
            c.rectangle(i + 3, j + 3, 64, 64); c.set_source_rgba(1, 1, 1, 0.25); c.fill()
    win_city(c, 1250, 110, 460, 360, dark)
    rr(c, 60, 140, 300, 760, 24); fs(c, (0.92, 0.94, 0.97), 10)  # fridge
    c.move_to(60, 420); c.line_to(360, 420); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    rr(c, 320, 220, 18, 120, 8); fs(c, (0.7, 0.7, 0.75), 5); rr(c, 320, 480, 18, 140, 8); fs(c, (0.7, 0.7, 0.75), 5)
    c.rectangle(0, 900, w, h - 900); c.set_source_rgb(0.62, 0.36, 0.22); c.fill()
    rr(c, 560, 760, 900, 46, 12); fs(c, (0.75, 0.48, 0.28), 9)  # table
    for x in (620, 1380): rr(c, x, 800, 34, 180, 8); fs(c, (0.62, 0.38, 0.22), 7)
    rr(c, 900, 500, 120, 70, 30); c.set_source_rgba(1, 0.95, 0.7, 0.0); c.fill()
    c.move_to(960, 0); c.line_to(960, 200); c.set_source_rgb(*OUTL); c.set_line_width(6); c.stroke()  # lamp
    c.move_to(890, 260); c.curve_to(890, 190, 1030, 190, 1030, 260); c.close_path(); fs(c, (0.95, 0.55, 0.2), 8)

def bg_boss(c, w, h):
    grad(c, (0.42, 0.20, 0.15), (0.60, 0.30, 0.18), w, h)
    for i in range(0, w, 130):
        c.move_to(i, 0); c.line_to(i, h); c.set_source_rgba(0, 0, 0, 0.12); c.set_line_width(6); c.stroke()
    for i, col in enumerate([(0.25, 0.55, 0.85), (0.85, 0.35, 0.30), (0.40, 0.75, 0.45)]):  # framed posters of own games
        x = 300 + i * 480; rr(c, x, 140, 300, 220, 8); fs(c, (0.85, 0.65, 0.25), 12)
        rr(c, x + 22, 162, 256, 176, 4); c.set_source_rgb(*col); c.fill()
        c.arc(x + 150, 250, 50, 0, 7); c.set_source_rgba(1, 1, 1, 0.6); c.fill()
    c.rectangle(0, 900, w, h - 900); c.set_source_rgb(0.25, 0.12, 0.10); c.fill()
    for x in (90, 1760):  # plants
        rr(c, x, 760, 110, 150, 14); fs(c, (0.75, 0.45, 0.25), 8)
        for k in range(5):
            ell(c, x + 55 + (k - 2) * 32, 700 - abs(k - 2) * -20, 30, 90); fs(c, (0.25, 0.65, 0.35), 6)

def bg_stream(c, w, h):
    grad(c, (0.18, 0.08, 0.32), (0.35, 0.12, 0.45), w, h)
    for i in range(7):
        c.rectangle(0, 120 + i * 18, w, 6); c.set_source_rgba(0.9, 0.3, 1.0, 0.25); c.fill()
    for i in range(12):
        x = 100 + i * 150; rr(c, x, 520, 110, 110, 10); c.set_source_rgba(0.1, 0.05, 0.2, 0.6); c.fill()
    c.rectangle(0, 900, w, h - 900); c.set_source_rgb(0.12, 0.06, 0.22); c.fill()

def bg_cinema(c, w, h):
    c.set_source_rgb(0.08, 0.05, 0.10); c.paint()
    g = cairo.RadialGradient(w / 2, 220, 50, w / 2, 220, 900); g.add_color_stop_rgba(0, 0.9, 0.9, 1, 0.55); g.add_color_stop_rgba(1, 0.9, 0.9, 1, 0)
    rr(c, 360, 60, 1200, 420, 10); c.set_source_rgb(0.85, 0.88, 0.98); c.fill()
    c.set_source(g); c.paint()
    for row in range(3):
        for i in range(12):
            x = 40 + i * 165 + (row % 2) * 60; y = 700 + row * 140
            rr(c, x, y, 130, 150, 30); c.set_source_rgb(0.55 - row * 0.1, 0.12, 0.16); c.fill()

def bg_rays(c, w, h, c1=(0.22, 0.12, 0.45), c2=(0.30, 0.18, 0.58)):
    c.set_source_rgb(*c1); c.paint(); cx, cy = w / 2, h * 0.5
    for i in range(28):
        a0 = i / 28 * 2 * math.pi; a1 = a0 + math.pi / 28
        c.move_to(cx, cy); c.line_to(cx + math.cos(a0) * 3000, cy + math.sin(a0) * 3000); c.line_to(cx + math.cos(a1) * 3000, cy + math.sin(a1) * 3000); c.close_path()
        c.set_source_rgb(*c2); c.fill()

BGS = dict(room_night=lambda c, w, h: bg_room(c, w, h, True), room_day=lambda c, w, h: bg_room(c, w, h, False), callcenter=bg_call,
           kitchen=bg_kitchen, kitchen_dark=lambda c, w, h: bg_kitchen(c, w, h, True), boss=bg_boss, stream=bg_stream, cinema=bg_cinema,
           rays=bg_rays, rays_red=lambda c, w, h: bg_rays(c, w, h, (0.45, 0.08, 0.10), (0.58, 0.14, 0.14)),
           rays_blue=lambda c, w, h: bg_rays(c, w, h, (0.08, 0.20, 0.45), (0.12, 0.28, 0.58)),
           rays_green=lambda c, w, h: bg_rays(c, w, h, (0.06, 0.32, 0.20), (0.10, 0.42, 0.26)))
_bgc = {}
def paint_bg(c, name, zoom=1.0, dark=0.0):
    if name not in _bgc:
        s = cairo.ImageSurface(cairo.FORMAT_RGB24, W // 4, H // 4); k = cairo.Context(s); k.scale(0.25, 0.25)
        BGS[name](k, W, H); _bgc[name] = s
    c.save(); c.translate(W / 2, H / 2); c.scale(4 * zoom, 4 * zoom); c.translate(-W / 8, -H / 8)
    p = cairo.SurfacePattern(_bgc[name]); p.set_filter(cairo.FILTER_BILINEAR); c.set_source(p); c.paint(); c.restore()
    if dark: c.set_source_rgba(0.02, 0.02, 0.10, dark); c.paint()

# ---------------- the game "МАЯК" (pixel art on a screen) ----------------
def px(c, x, y, s, col):
    c.rectangle(x, y, s + 0.6, s + 0.6); c.set_source_rgb(*col); c.fill()

def game_screen(c, x, y, w, h, v, t, a=None):
    a = a or {}
    c.save(); rr(c, x, y, w, h, 10); c.clip()
    if v == 'off':
        c.set_source_rgb(0.02, 0.02, 0.03); c.paint(); c.restore(); return
    if v in ('empty', 'code'):
        c.set_source_rgb(0.12, 0.13, 0.18); c.paint()
        c.rectangle(x, y, w, 26); c.set_source_rgb(0.22, 0.24, 0.32); c.fill()
        if v == 'empty':
            for i in range(0, int(w), 40): c.move_to(x + i, y + 26); c.line_to(x + i, y + h)
            for j in range(26, int(h), 40): c.move_to(x, y + j); c.line_to(x + w, y + j)
            c.set_source_rgba(1, 1, 1, 0.06); c.set_line_width(2); c.stroke()
            if (t * 2) % 2 < 1: c.rectangle(x + 30, y + 50, 12, 26); c.set_source_rgb(1, 1, 1); c.fill()
        else:
            n = int(t * 6) % 14 + 4
            for j in range(n):
                ind = (rnd(j) * 4) // 1 * 26
                ln = 60 + rnd(j + 3) * (w * 0.55)
                c.rectangle(x + 24 + ind, y + 44 + j * (h - 60) / 18, ln, 9)
                c.set_source_rgb(*[(0.55, 0.8, 1), (1, 0.75, 0.4), (0.7, 1, 0.6), (0.9, 0.6, 1)][j % 4]); c.fill()
        c.restore(); return
    if v == 'store':
        store_page(c, x, y, w, h, a.get('n', 0), t, mini=True); c.restore(); return
    # pixel world
    n = 48; s = w / n; rows = int(h / s) + 1
    night = (0.08, 0.10, 0.28); sea = (0.10, 0.25, 0.55)
    nice = v in ('lh2', 'lh3')
    for j in range(rows):
        k = j / rows
        col = mix(night, (0.22, 0.20, 0.45), k) if nice else ((0.35, 0.55, 0.85) if j < rows * 0.6 else (0.2, 0.5, 0.3))
        c.rectangle(x, y + j * s, w, s + 0.6); c.set_source_rgb(*col); c.fill()
    if nice:
        for i in range(30):
            if (t * 2 + i) % 5 > 0.6: px(c, x + int(rnd(i) * n) * s, y + int(rnd(i + 5) * rows * 0.5) * s, s * 0.6, (1, 1, 0.85))
        for j in range(int(rows * 0.62), rows):
            for i in range(n):
                wv = math.sin(i * 0.7 + t * 3 + j) > 0.75
                px(c, x + i * s, y + j * s, s, (0.25, 0.45, 0.8) if wv else sea)
        # island
        for i in range(10, 30):
            hh = int(3 + 2 * math.sin((i - 10) / 20 * math.pi) * 2)
            for j in range(hh): px(c, x + i * s, y + (int(rows * 0.62) - j) * s, s, (0.35, 0.55, 0.25) if j == hh - 1 else (0.55, 0.42, 0.3))
        lx = 16
        for j in range(14):  # tower stripes
            for i in range(3):
                px(c, x + (lx + i) * s, y + (int(rows * 0.62) - 6 - j) * s, s, (0.95, 0.95, 0.95) if (j // 3) % 2 == 0 else (0.85, 0.2, 0.2))
        top = int(rows * 0.62) - 21
        for i in range(-1, 4): px(c, x + (lx + i) * s, y + (top + 1) * s, s, (0.2, 0.2, 0.25))
        lit = a.get('lit', True)
        for i in range(3): px(c, x + (lx + i) * s, y + top * s, s, (1, 0.9, 0.3) if lit else (0.3, 0.3, 0.35))
        if lit:
            ang = math.sin(t * 1.2) * 0.5
            c.move_to(x + (lx + 1.5) * s, y + (top + 0.5) * s)
            c.line_to(x + (lx + 1.5) * s + math.cos(ang) * w, y + (top + 0.5) * s + math.sin(ang) * w - s * 4)
            c.line_to(x + (lx + 1.5) * s + math.cos(ang) * w, y + (top + 0.5) * s + math.sin(ang) * w + s * 4)
            c.close_path(); c.set_source_rgba(1, 0.95, 0.5, 0.28); c.fill()
        if v == 'lh3':
            for hx in (24, 27):  # houses
                for j in range(3):
                    for i in range(3): px(c, x + (hx + i) * s, y + (int(rows * 0.62) - 4 - j) * s, s, (0.8, 0.6, 0.35))
                px(c, x + (hx + 1) * s, y + (int(rows * 0.62) - 5) * s, s, (1, 0.85, 0.3))
            bx = 34 + int((t * 2) % 10)
            for i in range(4): px(c, x + (bx + i) * s, y + (int(rows * 0.62) + 1) * s, s, (0.55, 0.32, 0.2))
            px(c, x + (bx + 1) * s, y + (int(rows * 0.62)) * s, s, (0.95, 0.95, 0.9))
            # keeper
            kx = 21; ky = int(rows * 0.62) - 3
            px(c, x + kx * s, y + ky * s, s, (1, 0.8, 0.6)); px(c, x + kx * s, y + (ky + 1) * s, s, (0.2, 0.4, 0.8)); px(c, x + kx * s, y + (ky + 2) * s, s, (0.2, 0.2, 0.3))
            if a.get('note'):
                c.save(); c.translate(x + w * 0.62, y + h * 0.3)
                rr(c, -w * 0.2, -h * 0.14, w * 0.4, h * 0.28, 4); c.set_source_rgb(1, 0.97, 0.85); c.fill()
                for li in range(3): c.rectangle(-w * 0.16, -h * 0.08 + li * h * 0.06, w * 0.32 * (1 - li * 0.25), 5); c.set_source_rgb(0.3, 0.25, 0.2); c.fill()
                c.restore()
    else:
        # potato era / lh1
        gy0 = int(rows * 0.6)
        for i in range(n):
            px(c, x + i * s, y + gy0 * s, s, (0.15, 0.4, 0.2))
        tx = 30
        hgt = 10 if v == 'potato' else 14
        for j in range(hgt):
            for i in range(3 if v == 'potato' else 3):
                px(c, x + (tx + i + (j % 3 == 1 and v == 'potato')) * s, y + (gy0 - 1 - j) * s, s, (0.6, 0.6, 0.6) if v == 'potato' else ((0.95, 0.95, 0.95) if (j // 3) % 2 else (0.85, 0.25, 0.25)))
        if a.get('fire') or v == 'lh1':
            fl = 0.6 + 0.4 * math.sin(t * 15)
            for i in range(3): px(c, x + (tx + i) * s, y + (gy0 - 1 - hgt) * s, s, (1, 0.6 * fl + 0.3, 0.1))
            c.arc(x + (tx + 1.5) * s, y + (gy0 - 0.5 - hgt) * s, s * 4, 0, 7); c.set_source_rgba(1, 0.8, 0.3, 0.25); c.fill()
        # potato hero
        py = gy0 - 3 - (int(t * 3) % 30 if a.get('fly') else 0)
        pxx = 12 + int(t * 3) % 12 if not a.get('fire') else tx + 1
        if a.get('fire'): py = gy0 - hgt - 3
        for (i, j) in ((0, 0), (1, 0), (0, 1), (1, 1), (-1, 1), (0, 2), (1, 2)):
            px(c, x + (pxx + i) * s, y + (py + j) * s, s, (0.75, 0.55, 0.3))
        px(c, x + pxx * s, y + (py + 3) * s, s, (0.3, 0.2, 0.1)); px(c, x + (pxx + 1) * s, y + (py + 3) * s, s, (0.3, 0.2, 0.1))
        px(c, x + pxx * s, y + py * s, s * 0.5, OUTL)
    c.restore()

def monitor(c, x, y, w, v, t, a=None, stand=True):
    h = w * 0.6
    rr(c, x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 22); fs(c, (0.14, 0.14, 0.18), 10)
    game_screen(c, x - w / 2, y - h / 2, w, h, v, t, a)
    if stand:
        rr(c, x - 30, y + h / 2 + 22, 60, 70, 6); fs(c, (0.2, 0.2, 0.25), 7)
        rr(c, x - 120, y + h / 2 + 86, 240, 26, 10); fs(c, (0.2, 0.2, 0.25), 7)

def desk(c, x, y, w):
    rr(c, x - w / 2, y, w, 40, 10); fs(c, (0.62, 0.40, 0.25), 9)
    for dx in (-w / 2 + 30, w / 2 - 60): rr(c, x + dx, y + 36, 30, 1080 - y, 6); fs(c, (0.5, 0.32, 0.2), 7)

def store_page(c, x, y, w, h, n, t, mini=False, win=False):
    c.save(); c.translate(x, y)
    rr(c, 0, 0, w, h, 16 if not mini else 0); c.set_source_rgb(0.10, 0.14, 0.22); c.fill()
    c.rectangle(0, 0, w, h * 0.11); c.set_source_rgb(0.06, 0.09, 0.15); c.fill()
    text(c, 'МАГАЗИН ИГР', w * 0.03, h * 0.055, h * 0.05, (0.7, 0.8, 0.95), align='l', outline=0)
    game_screen(c, w * 0.04, h * 0.16, w * 0.55, h * 0.55, 'lh3', t)
    text(c, 'МАЯК', w * 0.80, h * 0.22, h * 0.09, WHITE, outline=0)
    rr(c, w * 0.66, h * 0.33, w * 0.28, h * 0.1, 8); c.set_source_rgb(0.35, 0.70, 0.25); c.fill()
    text(c, 'КУПИТЬ', w * 0.80, h * 0.38, h * 0.05, WHITE, outline=0)
    text(c, 'ПРОДАЖИ:', w * 0.80, h * 0.53, h * 0.05, (0.7, 0.8, 0.95), outline=0)
    text(c, f'{n:,}'.replace(',', ' '), w * 0.80, h * 0.65, h * 0.12, YEL if not win else (0.4, 1, 0.5), outline=0)
    c.restore()

# ---------------- generic UI ----------------
def headline(c, s, y=120, size=84, col=WHITE, p=1.0):
    k = ebk(cl(p * 2)); c.save(); c.translate(W / 2, y); c.scale(k, k); text(c, s, 0, 0, size, col, outline=14, maxw=1700); c.restore()

def namecard(c, s, x, y, p):
    if p <= 0 or not s: return
    k = ebk(cl(p * 2)); c.save(); c.translate(x, y); c.scale(k, k)
    w = tw(c, s, 46) + 50; rr(c, -w / 2, -36, w, 72, 12); fs(c, YEL, 8); text(c, s, 0, 0, 46, OUTL, outline=0); c.restore()

def bubble(c, s, x, y, p, size=54):
    if p <= 0: return
    k = ebk(cl(p * 2)); c.save(); c.translate(x, y); c.scale(k, k)
    w = tw(c, s, size) + 80; h = size * 1.9
    rr(c, -w / 2, -h / 2, w, h, 40); fs(c, WHITE, 8)
    for i, (dx, dy, r) in enumerate(((-w * 0.25, h * 0.7, 18), (-w * 0.32, h * 1.0, 11))):
        c.arc(dx, dy, r, 0, 7); fs(c, WHITE, 6)
    text(c, s, 0, 0, size, OUTL, outline=0); c.restore()

def tears(c, x, y, s, t):
    for sg in (-1, 1):
        for k in range(3):
            yy = y + ((t * 300 + k * 90) % 260) * s
            ell(c, x + sg * 58 * s, yy, 10 * s, 16 * s); c.set_source_rgba(0.5, 0.8, 1, 0.9); c.fill()

def headset(c, x, y, s):
    c.save(); c.translate(x, y); c.scale(s, s)
    c.arc(0, -770, 170, math.pi * 1.05, math.pi * 1.95); c.set_source_rgb(*OUTL); c.set_line_width(20); c.stroke()
    rr(c, -190, -800, 50, 90, 16); fs(c, (0.2, 0.2, 0.25), 6); rr(c, 140, -800, 50, 90, 16); fs(c, (0.2, 0.2, 0.25), 6)
    c.move_to(-160, -720); c.curve_to(-150, -640, -90, -620, -40, -640); c.set_source_rgb(*OUTL); c.set_line_width(8); c.stroke()
    c.restore()

def phone_ui(c, x, y, h, msgs, p, t, empty=False, buzz=False, dm=False, mine=False):
    w = h * 0.5
    if buzz: x += math.sin(t * 80) * 6
    c.save(); c.translate(x, y)
    rr(c, -w / 2 - 16, -h / 2 - 16, w + 32, h + 32, 46); fs(c, (0.12, 0.12, 0.15), 10)
    rr(c, -w / 2, -h / 2, w, h, 32); c.set_source_rgb(0.93, 0.95, 0.98); c.fill()
    c.rectangle(-w / 2, -h / 2, w, 90); c.set_source_rgb(0.25, 0.45, 0.85); c.fill()
    text(c, 'ЛИЧНЫЕ' if dm else ('ПРОДАЖИ' if buzz else 'ЧАТ: ДРУЗЬЯ'), 0, -h / 2 + 48, 34, WHITE, outline=0)
    if empty:
        text(c, 'нет новых', 0, 0, 40, (0.55, 0.6, 0.7), outline=0)
        text(c, 'сообщений', 0, 50, 40, (0.55, 0.6, 0.7), outline=0)
    for i, m in enumerate(msgs):
        q = cl((p - 0.1 - i * 0.16) * 4)
        if q <= 0: continue
        yy = -h / 2 + 150 + i * 105
        bw = min(w - 40, tw(c, m, 30) + 50)
        mx = (w / 2 - 20 - bw) if mine else (-w / 2 + 20)
        rr(c, mx, yy - 38, bw, 76, 24); c.set_source_rgba(*((0.35, 0.75, 0.4) if (mine or buzz) else (1, 1, 1)), q); c.fill_preserve()
        c.set_source_rgba(0.6, 0.65, 0.75, q); c.set_line_width(3); c.stroke()
        text(c, m, mx + bw / 2, yy, 30, WHITE if (mine or buzz) else OUTL, outline=0, a=q, maxw=bw - 30)
    c.restore()

def paper_note(c, x, y, w, rot, lines, p, hand=True):
    h = w * 0.8; k = ebk(cl(p * 2))
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k)
    rr(c, -w / 2, -h / 2, w, h, 6); fs(c, (1, 0.96, 0.72), 9)
    for i in range(6):
        c.move_to(-w / 2 + 30, -h / 2 + 90 + i * 70); c.line_to(w / 2 - 30, -h / 2 + 90 + i * 70); c.set_source_rgba(0.3, 0.5, 0.9, 0.25); c.set_line_width(3); c.stroke()
    for i, ln in enumerate(lines):
        text(c, ln, 0, -h / 2 + 120 + i * 100, w * 0.075, (0.15, 0.15, 0.45), outline=0, maxw=w - 70)
    c.restore()

def bigcard(c, l1, l2, p, t, bg='rays'):
    paint_bg(c, bg, 1.0 + 0.03 * t)
    k = ebk(cl(p * 2.2))
    c.save(); c.translate(W / 2, H / 2 - 20); c.scale(k, k)
    text(c, l1, 0, -90, 190, WHITE, outline=20, maxw=1700)
    w = tw(c, l2, 110) + 90; rr(c, -w / 2, 30, w, 160, 18); fs(c, YEL, 10)
    text(c, l2, 0, 110, 110, OUTL, outline=0, maxw=1700); c.restore()

def poll_card(c, t1, t2, opts, p, t, foot='ПИШИ В КОММЕНТАХ'):
    paint_bg(c, 'rays')
    k = ebk(cl(p * 2)); c.save(); c.translate(W / 2, 150); c.scale(k, k)
    text(c, t1 + ' ' + t2, 0, 0, 110, YEL, outline=18, maxw=1750); c.restore()
    n = len(opts)
    for i, (lab, draw) in enumerate(opts):
        q = ebk(cl((p - 0.12 - i * 0.1) * 2.4))
        if q <= 0: continue
        x = W / 2 + (i - (n - 1) / 2) * (1500 / n); y = 560
        c.save(); c.translate(x, y); c.rotate((i - (n - 1) / 2) * 0.04); c.scale(q, q)
        cw = min(560, 1400 / n)
        rr(c, -cw / 2, -270, cw, 520, 26); fs(c, (1, 0.97, 0.92), 10)
        c.save(); rr(c, -cw / 2 + 20, -250, cw - 40, 380, 18); c.clip(); c.set_source_rgb(0.75, 0.86, 1.0); c.paint(); draw(c, cw); c.restore()
        rr(c, -cw / 2 + 20, 150, cw - 40, 80, 14); fs(c, YEL, 7)
        text(c, lab, 0, 190, 46, OUTL, outline=0, maxw=cw - 60); c.restore()
    q = ebk(cl((p - 0.45) * 2.5))
    if q > 0:
        c.save(); c.translate(W / 2, 935); c.scale(q, q)
        w = tw(c, foot, 66) + 90; rr(c, -w / 2, -60, w, 120, 18); fs(c, YEL, 10); text(c, foot, 0, 0, 66, OUTL, outline=0); c.restore()

def mini(c, st, e, cw, extra=None, s=0.42):
    toon(c, 0, 360, s, st, e, 0.0)
    if extra: extra(c)

def counter_val(v0, v1, p): return int(v0 + (v1 - v0) * eo(cl(p)))

# ---------------- shots ----------------
def char(c, who, x, y, s, e, t, talk=False, flip=1, look=(0, 0), arms=(0.15, -0.15)):
    toon(c, x, y, s, CH[who], ex(e), t, talk=talk, flip=flip, look=look, arms=arms)

def draw(c, name, a, lt, d, t, ep):
    p = cl(lt / max(d, 0.5)); q = lambda k: cl(lt / k)
    sp = ep.speaking(t)
    if name == 'room':
        night = a.get('t') == 'night'; paint_bg(c, 'room_night' if night else 'room_day')
        desk(c, 1340, 780, 900)
        monitor(c, 1340, 560, 520, a.get('mon', 'empty'), t, a)
        if a.get('vika_sleep'):
            toon_sleep(c, 260, 720, t)
        char(c, 'you', 800, GY + 40, 0.82, a.get('you', 'norm'), t, look=(1, 0), arms=(0.9, -0.5))
        if a.get('smoke'):
            for k in range(4):
                yy = 300 - ((t * 60 + k * 40) % 160)
                c.arc(1340 + math.sin(t * 2 + k) * 30, yy, 30 + k * 6, 0, 7); c.set_source_rgba(0.6, 0.6, 0.65, 0.4); c.fill()
        if a.get('cam'):
            c.save(); c.translate(1000, 300); rr(c, -50, -30, 100, 60, 10); fs(c, (0.2, 0.2, 0.25), 6); c.arc(0, 0, 18, 0, 7); fs(c, (0.4, 0.7, 1), 5)
            if (t * 2) % 2 < 1: c.arc(38, -18, 8, 0, 7); c.set_source_rgb(1, 0.2, 0.2); c.fill()
            c.restore()
    elif name == 'close':
        who = a['who']; bgn = a.get('bg', 'room_night')
        paint_bg(c, bgn, 1.25, dark=0.15)
        if a.get('glow'):
            g = cairo.RadialGradient(W / 2, 450, 50, W / 2, 450, 700); g.add_color_stop_rgba(0, 0.6, 0.9, 1, 0.45); g.add_color_stop_rgba(1, 0.6, 0.9, 1, 0)
            c.set_source(g); c.paint()
        talk = bool(a.get('talk')) and sp
        s = 1.55
        char(c, who, W / 2, 1080 + 560, s, a.get('e', 'norm'), t, talk=talk)
        if a.get('headset'): headset(c, W / 2, 1080 + 560, s)
        if a.get('tears'): tears(c, W / 2, 1080 + 560 - 770 * s + 10 * s, s, t)
        if a.get('name'): namecard(c, a['name'], W / 2, 880, q(0.5))
        if a.get('think'): bubble(c, a['think'], W / 2 + 520, 230, q(0.6))
    elif name == 'bigtext':
        bigcard(c, a['l1'], a['l2'], q(0.6), t)
    elif name == 'year':
        c.set_source_rgb(0.05, 0.05, 0.08); c.paint()
        k = ebk(q(0.5)); c.save(); c.translate(W / 2, H / 2); c.scale(k, k)
        text(c, 'ГОД', 0, -110, 120, WHITE, outline=0)
        text(c, str(a['n']), 0, 80, 300, YEL, outline=0); c.restore()
        for i in range(5):
            c.arc(W / 2 - 200 + i * 100, 900, 22, 0, 7)
            c.set_source_rgb(*(YEL if i < a['n'] else (0.25, 0.25, 0.3))); c.fill()
    elif name == 'calendar':
        paint_bg(c, 'rays_blue')
        for i in range(5):
            qq = ebk(cl((lt - i * 0.25) / 0.4))
            if qq <= 0: continue
            x = 260 + i * 350; c.save(); c.translate(x, 540); c.scale(qq, qq); c.rotate((i - 2) * 0.03)
            rr(c, -150, -190, 300, 380, 18); fs(c, WHITE, 9); c.rectangle(-150, -190, 300, 90); c.set_source_rgb(*RED); c.fill()
            text(c, 'ГОД', 0, -145, 50, WHITE, outline=0); text(c, str(i + 1), 0, 40, 170, OUTL, outline=0)
            c.restore()
    elif name == 'friend':
        paint_bg(c, 'callcenter')
        char(c, 'timur', 1150, GY + 40, 0.85, a.get('e', 'smug'), t, talk=sp, flip=-1)
        char(c, 'you', 650, GY + 40, 0.85, 'worry', t)
        bubble(c, 'ДА БРОСЬ ТЫ!', 1300, 200, q(0.4))
    elif name == 'contract':
        paint_bg(c, 'boss', 1.1, dark=0.2)
        c.save(); c.translate(W / 2, 560); c.rotate(-0.03)
        rr(c, -380, -460, 760, 920, 12); fs(c, (1, 0.99, 0.95), 10)
        text(c, 'ДОГОВОР', 0, -380, 70, OUTL, outline=0)
        rows = [('ЗАРПЛАТА: 1 ГОД', a.get('salary') or a.get('p70')), ('ИЗДАТЕЛЮ: 70%', a.get('p70')), ('ПРАВА: НАВСЕГДА', a.get('rights'))]
        for i, (s, on) in enumerate(rows):
            yy = -230 + i * 120
            if on: text(c, s, -320, yy, 50, (0.2, 0.2, 0.3), align='l', outline=0)
            else:
                c.move_to(-320, yy); c.line_to(320, yy); c.set_source_rgba(*OUTL, 0.15); c.set_line_width(14); c.stroke()
        for i in range(3):
            c.move_to(-320, 160 + i * 70); c.line_to(320 - i * 80, 160 + i * 70); c.set_source_rgba(*OUTL, 0.12); c.set_line_width(10); c.stroke()
        c.move_to(80, 380); c.line_to(320, 380); c.set_source_rgb(*OUTL); c.set_line_width(4); c.stroke()
        text(c, 'ПОДПИСЬ', 200, 410, 26, (0.4, 0.4, 0.4), outline=0)
        c.restore()
        if a.get('p70'): stampbox(c, '70%', 1450, 420, 150, q(0.6) if not a.get('rights') else 1.0)
        if a.get('rights'): stampbox(c, 'НАВСЕГДА', 520, 760, 90, q(0.6), rot=0.1)
    elif name == 'delete':
        paint_bg(c, 'room_night', 1.2, dark=0.4)
        c.save(); c.translate(W / 2, H / 2)
        rr(c, -520, -230, 1040, 460, 20); fs(c, (0.93, 0.94, 0.97), 10)
        c.rectangle(-520, -230, 1040, 80); c.set_source_rgb(*RED); c.fill()
        text(c, 'УДАЛИТЬ ВСЁ?', 0, -190, 50, WHITE, outline=0)
        text(c, 'МАЯК / версия 3 года', 0, -70, 46, OUTL, outline=0)
        bw = 900 * eo(cl((lt - 0.5) / max(d - 0.8, 0.5)))
        rr(c, -450, 20, 900, 50, 25); c.set_source_rgb(0.8, 0.82, 0.88); c.fill()
        rr(c, -450, 20, max(bw, 50), 50, 25); c.set_source_rgb(*RED); c.fill()
        text(c, f'{int(100 * bw / 900)}%', 0, 140, 54, OUTL, outline=0)
        c.restore()
        # cursor
        cx = W / 2 + 300 - 200 * eo(q(0.5)); cy = H / 2 + 250 - 120 * eo(q(0.5))
        c.move_to(cx, cy); c.line_to(cx, cy + 60); c.line_to(cx + 16, cy + 46); c.line_to(cx + 34, cy + 76); c.line_to(cx + 44, cy + 70); c.line_to(cx + 28, cy + 42); c.line_to(cx + 48, cy + 40); c.close_path(); fs(c, WHITE, 5)
    elif name == 'title':
        paint_bg(c, 'rays_red', 1 + 0.03 * t)
        k = ebk(q(0.6)); c.save(); c.translate(W / 2, 330); c.scale(k, k)
        text(c, 'ЧТО, ЕСЛИ БЫ ТЫ', 0, 0, 120, WHITE, outline=18); c.restore()
        k = ebk(cl((lt - 0.25) / 0.6)); c.save(); c.translate(W / 2, 520); c.scale(k, k)
        w = tw(c, '5 ЛЕТ ДЕЛАЛ ИГРУ', 120) + 100; rr(c, -w / 2, -90, w, 180, 20); fs(c, YEL, 10)
        text(c, '5 ЛЕТ ДЕЛАЛ ИГРУ', 0, 0, 120, OUTL, outline=0); c.restore()
        k = ebk(cl((lt - 0.5) / 0.6)); c.save(); c.translate(W / 2, 720); c.scale(k, k)
        text(c, 'В ОДИНОЧКУ?', 0, 0, 130, WHITE, outline=18); c.restore()
        mascot(c, 260, 1000, 0.9, t); monitor(c, 1660, 830, 300, 'lh2', t, stand=False)
    elif name == 'callcenter':
        paint_bg(c, 'callcenter')
        if not a.get('only_timur'):
            char(c, 'you', 760, GY + 40, 0.82, a.get('e', 'norm'), t, talk=(a.get('talk') == 'you' and sp))
            headset(c, 760, GY + 40, 0.82)
        if a.get('timur') or a.get('only_timur'):
            char(c, 'timur', 1250 if not a.get('only_timur') else W / 2, GY + 40, 0.82, 'happy' if a.get('only_timur') else 'smug', t, flip=-1)
            headset(c, 1250 if not a.get('only_timur') else W / 2, GY + 40, 0.82)
        if a.get('only_timur'): bubble(c, 'ВАШ ЗВОНОК ВАЖЕН...', W / 2 + 430, 200, q(0.5), 44)
    elif name == 'pillscreen':
        paint_bg(c, a.get('bg', 'callcenter'), 1.2, dark=0.35)
        for i in range(3):
            pill(c, a['s'], W / 2 + (i - 1) * 60, 300 + i * 220, 70 - i * 8, cl((lt - i * 0.5) / 0.4), rot=(i - 1) * 0.05,
                 bg=[YEL, WHITE, (1, 0.7, 0.7)][i])
    elif name == 'monitor':
        paint_bg(c, 'room_night', 1.3, dark=0.5)
        monitor(c, W / 2, 500, 1240, a.get('v', 'empty'), t, a, stand=False)
    elif name == 'dream':
        # fullscreen pixel game world
        game_screen(c, 0, 0, W, H, 'lh3', t, a)
        if a.get('ships'):
            for i, (sx, col) in enumerate(((0.75, (0.55, 0.3, 0.2)), (0.9, (0.3, 0.3, 0.35)))):
                x = W * sx - (t * 20 % 200); y = H * 0.66
                rr(c, x - 90, y, 180, 40, 10); fs(c, col, 6); c.move_to(x, y); c.line_to(x, y - 120); c.line_to(x + 70, y - 20); c.close_path(); fs(c, WHITE, 5)
        if not a.get('end'): headline(c, 'ЛИЧНЫЙ ОСТРОВ. ОДИН МАЯК.' if not a.get('ships') else 'ОГОНЬ ДЛЯ КОРАБЛЕЙ', 130, 64, WHITE, q(0.5))
    elif name == 'logo':
        paint_bg(c, 'rays_blue', 1 + 0.03 * t)
        game_screen(c, W / 2 - 520, 150, 1040, 560, 'lh2', t)
        rr(c, W / 2 - 520, 150, 1040, 560, 10); c.set_source_rgb(*OUTL); c.set_line_width(12); c.stroke()
        k = ebk(q(0.5)); c.save(); c.translate(W / 2, 840); c.scale(k, k)
        text(c, '«МАЯК»', 0, 0, 170, YEL, outline=20); c.restore()
    elif name == 'skills':
        paint_bg(c, 'rays_blue')
        items = [('РИСОВАТЬ', '✎'), ('КОД', '{}'), ('МУЗЫКА', '♪'), ('ТЕКСТЫ', 'Аа')]
        n = a.get('n', 3)
        for i, (lab, ic) in enumerate(items[:max(n, 3) if not a.get('all') else 4]):
            qq = ebk(cl((lt - i * 0.3) / 0.4)) if i < n else 0
            if qq <= 0: continue
            x = W / 2 + (i - (min(len(items), max(n, 3)) - 1) / 2) * 420
            c.save(); c.translate(x, 520); c.scale(qq, qq)
            rr(c, -170, -200, 340, 400, 30); fs(c, WHITE, 10)
            icon(c, ic); text(c, lab, 0, 130, 50, OUTL, outline=0)
            if a.get('keep'): stampbox(c, 'ОСТАЁТСЯ', 0, 0, 44, 1.0, col=GREEN, rot=-0.15)
            elif a.get('cross'): stampbox(c, 'НЕ ГЛАВНОЕ', 0, 0, 28, cl((lt - 1.2 - i * 0.3) / 0.3), rot=-0.15)
            elif not a.get('all'):
                c.move_to(-120, -150); c.line_to(120, 150); c.move_to(120, -150); c.line_to(-120, 150); c.set_source_rgba(*RED, 0.9); c.set_line_width(22); c.stroke()
            else: stampbox(c, 'САМ', 0, 0, 60, 1.0, col=GREEN, rot=-0.15)
            c.restore()
    elif name == 'stop':
        paint_bg(c, 'rays_red', 1 + 0.04 * lt)
        k = ebk(q(0.35)); c.save(); c.translate(W / 2, 470); c.scale(k, k)
        c.new_sub_path()
        for i in range(8):
            ang = math.pi / 8 + i * math.pi / 4; c.line_to(math.cos(ang) * 300, math.sin(ang) * 300)
        c.close_path(); fs(c, RED, 18); text(c, 'СТОП', 0, 0, 150, WHITE, outline=0); c.restore()
        if a.get('q'): headline(c, 'ВОПРОС ТЕБЕ', 900, 90, YEL, cl((lt - 0.3) / 0.5))
        else: headline(c, 'ЭТО ПРАВДА', 900, 90, YEL, cl((lt - 0.3) / 0.5))
    elif name == 'fact':
        paint_bg(c, 'rays_green', 1 + 0.02 * t)
        k = ebk(q(0.5)); c.save(); c.translate(W / 2, 540); c.scale(k, k)
        rr(c, -720, -380, 1440, 760, 26); fs(c, (1, 0.98, 0.93), 12)
        c.rectangle(-720, -380, 1440, 110); c.set_source_rgb(0.15, 0.55, 0.32); c.fill()
        text(c, a['head'], 0, -325, 56, WHITE, outline=0)
        text(c, a['name'], 0, -170, 110, OUTL, outline=0, maxw=1300)
        for i, ln in enumerate(a.get('lines', [])):
            qq = cl((lt - 0.4 - i * 0.6) / 0.3)
            if qq <= 0: continue
            yy = -20 + i * 120
            c.arc(-560, yy, 24, 0, 7); c.set_source_rgba(*YEL, qq); c.fill()
            text(c, ln, -500, yy, 64, (0.2, 0.2, 0.3), align='l', outline=0, a=qq, maxw=1150)
        c.restore()
        text(c, 'ИСТОЧНИКИ В ОПИСАНИИ', W - 220, 40, 28, WHITE, outline=6)
    elif name == 'clock':
        paint_bg(c, 'room_night', 1.2, dark=0.55)
        c.save(); c.translate(W / 2, H / 2)
        rr(c, -440, -190, 880, 380, 40); fs(c, (0.08, 0.08, 0.10), 12)
        text(c, a['s'], 0, 0, 230 if len(a['s']) <= 5 else 150, (1, 0.3, 0.25), outline=0); c.restore()
    elif name == 'kitchen':
        dark = a.get('dark'); paint_bg(c, 'kitchen_dark' if dark else 'kitchen', 1.15 if a.get('close') else 1.0, dark=0.5 if dark else 0)
        s = 1.0 if a.get('close') else 0.8; gy = GY + (300 if a.get('close') else 40)
        xs = (760, 1180) if a.get('close') else (720, 1200)
        char(c, 'you', xs[0], gy, s, a.get('you', 'norm'), t, talk=(a.get('talk') == 'you' and sp))
        if a.get('vika'): char(c, 'vika', xs[1], gy, s, a['vika'], t, flip=-1)
        if a.get('pasta'):
            c.save(); c.translate(1150, 760); ell(c, 0, 0, 130, 34); fs(c, WHITE, 7)
            for i in range(9): c.move_to(-90 + i * 22, -6); c.curve_to(-80 + i * 22, -30, -60 + i * 22, -10, -50 + i * 22, -26)
            c.set_source_rgb(1, 0.85, 0.4); c.set_line_width(6); c.stroke(); c.restore()
            pill(c, 'МАКАРОНЫ x30 ДНЕЙ', 1350, 260, 54, q(0.5))
    elif name == 'steam':
        paint_bg(c, 'rays_blue')
        c.save(); c.translate(W / 2, 520)
        rr(c, -760, -380, 1520, 760, 26); fs(c, (0.10, 0.14, 0.22), 12)
        text(c, 'НОВЫХ ИГР В СТИМЕ ЗА 2025 ГОД', 0, -300, 54, (0.7, 0.8, 0.95), outline=0)
        v = counter_val(0, 19000, q(1.6)) if a.get('stage') == 0 else 19000
        text(c, f'{v:,}+'.replace(',', ' '), 0, -140, 190, WHITE, outline=0)
        if a.get('stage') == 1:
            qq = eo(q(1.2))
            rr(c, -640, 40, 1280, 90, 20); c.set_source_rgb(0.25, 0.30, 0.42); c.fill()
            rr(c, -640, 40, 1280 * 0.49 * qq, 90, 20); c.set_source_rgb(*RED); c.fill()
            text(c, 'ПОЧТИ ПОЛОВИНА: МЕНЬШЕ 10 ОТЗЫВОВ', 0, 220, 54, YEL, outline=0, a=qq)
            text(c, 'данные SteamDB', 0, 320, 34, (0.6, 0.65, 0.75), outline=0)
        c.restore()
    elif name == 'graves':
        c.set_source_rgb(0.10, 0.10, 0.20); c.paint()
        for row in range(4):
            for i in range(14):
                x = 80 + i * 135 + (row % 2) * 60; y = 380 + row * 170; s = 0.6 + row * 0.15
                qq = ebk(cl((lt - (i + row * 3) * 0.04) / 0.3))
                if qq <= 0: continue
                c.save(); c.translate(x, y); c.scale(s * qq, s * qq)
                rr(c, -60, -90, 120, 150, 20); fs(c, (0.25, 0.28, 0.40), 6)
                rr(c, -40, -60, 80, 50, 6); c.set_source_rgb(0.35, 0.50, 0.75); c.fill()
                text(c, '0', 0, 30, 34, (0.6, 0.65, 0.8), outline=0)
                c.restore()
        headline(c, '9 000 ИГР, КОТОРЫЕ НИКТО НЕ УВИДЕЛ', 150, 72, YEL, q(0.5))
    elif name == 'jar':
        paint_bg(c, 'kitchen', 1.1, dark=0.25)
        c.save(); c.translate(W / 2, 560)
        rr(c, -230, -300, 460, 560, 80); fs(c, (0.8, 0.92, 1.0), 10)
        rr(c, -170, -360, 340, 80, 20); fs(c, (0.75, 0.45, 0.25), 9)
        m = a.get('m', 8); lvl = m / 8.0 if m else 0.05 * (1 - q(1.0))
        if lvl > 0:
            c.save(); rr(c, -222, -292, 444, 544, 74); c.clip()
            c.rectangle(-230, 260 - 540 * lvl, 460, 540 * lvl); c.set_source_rgb(0.45, 0.80, 0.40); c.fill(); c.restore()
        c.restore()
        text(c, f'≈ {m} МЕСЯЦЕВ ЖИЗНИ' if m else 'СБЕРЕЖЕНИЯ: 0', W / 2, 150, 80, YEL if m else RED, outline=14)
    elif name == 'poll':
        if a.get('sign'):
            o1 = lambda c, cw: toon(c, 0, 330, 0.5, BOSS, 'happy', t)
            o2 = lambda c, cw: toon(c, 0, 330, 0.5, DEV, 'smug', t)
        else:
            o1 = lambda c, cw: toon(c, 0, 330, 0.5, DEV, 'happy', t)
            o2 = lambda c, cw: toon(c, 0, 330, 0.5, DEV, 'worry', t)
        poll_card(c, a['t1'], a['t2'], [(a['o1'], o1), (a['o2'], o2)], q(1.4), t, foot='ПОДПИШИСЬ И ПИШИ В КОММЕНТАХ' if a.get('end') else 'ПИШИ В КОММЕНТАХ')
    elif name == 'poll3':
        o = [('1. СНИЖУ ЦЕНУ', lambda c, cw: text(c, '−50%', 0, -60, 150, RED, outline=12)),
             ('2. БРОШУ ВСЁ', lambda c, cw: toon(c, 0, 330, 0.5, DEV, 'sad', t)),
             ('3. ПРОДОЛЖУ', lambda c, cw: toon(c, 0, 330, 0.5, DEV, 'angry', t))]
        poll_card(c, '41 ПРОДАЖА.', 'ЧТО ДЕЛАЕШЬ?', o, q(1.4), t)
    elif name == 'split':
        paint_bg(c, 'rays_blue')
        for i, (lab, col, k0, k1) in enumerate(((a['a'], (0.35, 0.75, 0.40), 1.0, 0.5), (a['b'], (0.30, 0.55, 0.95), 0.5, 1.0))):
            x = W / 2 + (i * 2 - 1) * 380; hh = 520 * (k0 + (k1 - k0) * eo(cl((lt - 0.6) / 1.0)))
            rr(c, x - 150, 860 - hh, 300, hh, 20); fs(c, col, 10)
            text(c, lab, x, 930, 70, WHITE, outline=12)
            text(c, '×½' if k1 < k0 else '×2', x, 830 - hh, 90, YEL, outline=14, a=cl((lt - 1.4) / 0.3))
    elif name == 'pixels':
        paint_bg(c, 'room_day', 1.2, dark=0.3)
        n = a.get('n', 0)
        for i in range(12 if n == 0 else 1):
            if n == 0:
                x = 260 + (i % 6) * 280; y = 300 + (i // 6) * 380; s = 220
                qq = ebk(cl((lt - i * 0.12) / 0.3))
                if qq <= 0: continue
                c.save(); c.translate(x, y); c.scale(qq, qq); c.rotate((rnd(i) - 0.5) * 0.2)
                rr(c, -s / 2, -s * 0.7, s, s * 1.4, 8); fs(c, WHITE, 6)
                for j in range(8):
                    for k in range(3):
                        if rnd(i * 31 + j * 3 + k) > 0.35:
                            c.rectangle(-30 + k * 20 + (rnd(i + j) - 0.5) * 30, -100 + j * 24, 20, 22); c.set_source_rgb(*[(0.6, 0.6, 0.6), (0.9, 0.3, 0.3), (0.95, 0.95, 0.95)][(i + j) % 3]); c.fill()
                c.move_to(-60, -80); c.line_to(60, 80); c.move_to(60, -80); c.line_to(-60, 80); c.set_source_rgba(*RED, 0.9); c.set_line_width(16); c.stroke()
                c.restore()
            else:
                game_screen(c, W / 2 - 420, 120, 840, 760, 'lh2', t); rr(c, W / 2 - 420, 120, 840, 760, 10); c.set_source_rgb(*OUTL); c.set_line_width(12); c.stroke()
        headline(c, 'ПОПЫТКА №' + (str(min(40, int(lt * 14) + 1)) if n == 0 else '41'), 900, 72, YEL, 1)
    elif name == 'music':
        paint_bg(c, 'room_night', 1.2, dark=0.3)
        c.save(); c.translate(W / 2, 470)
        rr(c, -760, -260, 1520, 520, 24); fs(c, (0.10, 0.10, 0.14), 10)
        for i in range(48):
            hgt = (rnd(i * 7 + int(t * 8)) * 200 + 20) if a.get('bad') else (abs(math.sin(i * 0.35 + t * 3)) * 180 + 20)
            col = (0.9, 0.3, 0.3) if a.get('bad') else (0.4, 0.9, 0.6)
            rr(c, -720 + i * 30, -hgt / 2, 20, hgt, 8); c.set_source_rgb(*col); c.fill()
        c.restore()
        text(c, 'МЕЛОДИЯ №1' if a.get('bad') else 'МЕЛОДИЯ №20', W / 2, 860, 90, WHITE, outline=14)
        if a.get('bad'): stampbox(c, 'УЖАС', 1500, 300, 90, q(0.6))
        else: stampbox(c, 'НИЧЕГО', 1500, 300, 80, q(0.6), col=GREEN)
    elif name == 'phone':
        paint_bg(c, 'room_night' if not a.get('buzz') else 'room_day', 1.2, dark=0.35)
        phone_ui(c, W / 2, 540, 900, a.get('msgs', []), q(max(d, 1.0)), t, empty=a.get('empty'), buzz=a.get('buzz'), dm=a.get('dm'), mine=a.get('mine'))
    elif name == 'note':
        paint_bg(c, 'kitchen', 1.2, dark=0.3)
        paper_note(c, W / 2, 520, 900, -0.04, ['Ужин в холодильнике.', 'Маяк подождёт,', 'а я нет.', '— В.'], q(0.5))
    elif name == 'cinema':
        paint_bg(c, 'cinema', 1.15 if a.get('close') else 1.0)
        s = 1.0 if a.get('close') else 0.75; y = 1080 + (420 if a.get('close') else 220)
        char(c, 'you', W / 2 - 230 * s, y, s, 'happy', t, look=(0, -1))
        char(c, 'vika', W / 2 + 230 * s, y, s, 'happy', t, look=(0, -1), flip=-1)
        c.rectangle(0, 900, W, 180); c.set_source_rgba(0.3, 0.05, 0.08, 0.85); c.fill()
    elif name == 'video':
        paint_bg(c, 'rays_blue')
        c.save(); c.translate(W / 2, 470)
        rr(c, -640, -330, 1280, 720, 20); fs(c, (0.10, 0.10, 0.14), 10)
        game_screen(c, -600, -300, 1200, 560, 'lh3', t)
        c.rectangle(-600, 290, 1200, 10); c.set_source_rgb(0.4, 0.4, 0.45); c.fill(); c.rectangle(-600, 290, 1200 * (t * 0.1 % 1), 10); c.set_source_rgb(*RED); c.fill()
        c.restore()
        v = counter_val(0, a['views'], q(1.5))
        s = f'{v:,}'.replace(',', ' ') + ' ПРОСМОТРОВ'
        text(c, s, W / 2, 890, 76, YEL, outline=14)
    elif name == 'office':
        paint_bg(c, 'boss')
        rr(c, 420, 760, 1080, 56, 12); fs(c, (0.45, 0.25, 0.15), 9)
        char(c, 'boss', 1180 if a.get('you') else W / 2, GY + 40, 0.85, a.get('e', 'smug'), t, talk=sp and a.get('e') == 'happy', flip=-1)
        if a.get('you'): char(c, 'you', 720, GY + 40, 0.82, 'worry' if a.get('e') == 'norm' else 'happy', t)
        # tea cups
        for x in (840, 1060):
            rr(c, x - 30, 700, 60, 60, 10); fs(c, WHITE, 6)
        if a.get('name'): namecard(c, a['name'], W / 2, 120, q(0.5))
    elif name == 'scales':
        paint_bg(c, 'rays')
        tilt = (-0.18 if a.get('side') == 0 else 0.18) * eo(q(0.8))
        c.save(); c.translate(W / 2, 330)
        rr(c, -20, 0, 40, 600, 10); fs(c, (0.85, 0.65, 0.25), 8)
        c.rotate(tilt); rr(c, -620, -20, 1240, 40, 12); fs(c, (0.85, 0.65, 0.25), 8)
        for sg, lab, col in ((-1, 'ЗАРПЛАТА', (0.35, 0.75, 0.4)), (1, 'МОЙ МАЯК', YEL)):
            c.save(); c.translate(sg * 580, 0); c.rotate(-tilt)
            c.move_to(0, 0); c.line_to(-120, 220); c.move_to(0, 0); c.line_to(120, 220); c.set_source_rgb(*OUTL); c.set_line_width(5); c.stroke()
            ell(c, 0, 230, 180, 40); fs(c, (0.85, 0.65, 0.25), 8)
            rr(c, -150, 110, 300, 100, 18); fs(c, col, 8); text(c, lab, 0, 160, 48, OUTL, outline=0)
            c.restore()
        c.restore()
    elif name == 'playtest':
        ph = a.get('phase', 0)
        paint_bg(c, 'room_day')
        desk(c, 1300, 780, 900); monitor(c, 1300, 560, 480, 'lh3', t)
        char(c, 'kid', 1150, GY + 40, 0.62, ['happy', 'norm', 'sad', 'happy'][ph], t, look=(1, -0.3) if ph != 2 else (0, 1))
        char(c, 'you', 600, GY + 40, 0.82, ['happy', 'worry', 'shock', 'happy'][ph], t, look=(1, 0))
        if ph == 2:
            c.save(); c.translate(1235, 640); rr(c, -26, -46, 52, 92, 10); fs(c, (0.15, 0.15, 0.2), 6); c.restore()
            pill(c, '10 МИНУТ', 1300, 160, 60, q(0.4))
        if ph == 1: pill(c, '5 МИНУТ', 1300, 160, 60, q(0.4))
        if ph == 3: pill(c, '2 ЧАСА', 1300, 160, 60, q(0.4), bg=(0.5, 0.9, 0.5))
    elif name == 'board':
        paint_bg(c, 'room_night', 1.2, dark=0.3)
        T.board(c, W / 2, 470, 1400, ['ОСТРОВ', 'ЖИТЕЛИ', 'СЮЖЕТ'], [q(0.4), cl((lt - 0.3) / 0.4), cl((lt - 0.6) / 0.4)])
        c.save(); c.translate(W / 2, 880)
        rr(c, -420, -60, 840, 120, 18); fs(c, RED, 10); text(c, 'МЕХАНИКА: НЕ РАБОТАЕТ', 0, 0, 56, WHITE, outline=0); c.restore()
    elif name == 'folder':
        paint_bg(c, 'room_night', 1.2, dark=0.4)
        k = ebk(q(0.5)); c.save(); c.translate(W / 2, 480); c.scale(k, k)
        c.move_to(-320, -200); c.line_to(-100, -200); c.line_to(-60, -150); c.line_to(320, -150); c.line_to(320, 220); c.line_to(-320, 220); c.close_path(); fs(c, YEL, 12)
        c.restore(); text(c, 'Маяк_v2 (пусто)', W / 2, 880, 80, WHITE, outline=14)
    elif name == 'choice':
        game_screen(c, 0, 0, W, H, 'lh3', t)
        c.set_source_rgba(0, 0, 0.1, 0.35); c.paint()
        for i, (lab, col) in enumerate((('РЫБАКИ ТОНУТ', (0.3, 0.6, 1)), ('КОРАБЛЬ С ЕДОЙ', (1, 0.7, 0.3)))):
            x = W / 2 + (i * 2 - 1) * 420; sel = a.get('sel') and i == int(lt * 1.5) % 2
            k = ebk(cl((lt - i * 0.3) / 0.4)) * (1.08 if sel else 1)
            c.save(); c.translate(x, 540); c.scale(k, k)
            rr(c, -340, -140, 680, 280, 30); fs(c, col if not sel else YEL, 12)
            text(c, lab, 0, 0, 64, OUTL, outline=0); c.restore()
        headline(c, 'КОМУ СВЕТИТЬ?', 180, 100, YEL, q(0.5))
        headline(c, 'НА ВСЕХ ОГНЯ НЕ ХВАТАЕТ', 860, 64, WHITE, cl((lt - 0.8) / 0.5))
    elif name == 'stream':
        paint_bg(c, 'stream')
        rr(c, 980, 170, 820, 520, 16); fs(c, (0.1, 0.1, 0.14), 10); game_screen(c, 1000, 190, 780, 480, 'lh3', t)
        char(c, 'blogger', 560, GY + 40, 0.82, 'happy' if not a.get('live') else 'sad', t, talk=bool(a.get('talk')) and sp, look=(1, -0.3))
        headset(c, 560, GY + 40, 0.82)
        rr(c, 1000, 200, 140, 52, 10); c.set_source_rgb(*RED); c.fill(); text(c, 'ЭФИР', 1070, 226, 34, WHITE, outline=0)
        text(c, a.get('subs', '') + ' ПОДПИСЧИКОВ', 1390, 760, 46, WHITE, outline=10)
        if a.get('live'): pill(c, 'В ЭФИРЕ: ' + a['live'], 1390, 860, 54, q(0.4))
        # chat
        for i in range(5):
            yy = 950 - ((lt * 60 + i * 50) % 250)
            rr(c, 1520, yy, 260, 36, 10); c.set_source_rgba(1, 1, 1, 0.15); c.fill()
    elif name == 'fund':
        paint_bg(c, 'rays_green')
        c.save(); c.translate(W / 2, 520)
        rr(c, -760, -380, 1520, 760, 26); fs(c, WHITE, 12)
        text(c, 'СБОР НА ИГРУ: ' + a['who'], 0, -300, 54, OUTL, outline=0, maxw=1400)
        got = counter_val(0, a['got'], q(1.6)); goal = a['goal']
        text(c, '$' + f'{got:,}'.replace(',', ' '), 0, -140, 170, (0.15, 0.55, 0.3), outline=0)
        text(c, 'цель: $' + f'{goal:,}'.replace(',', ' '), 0, 0, 54, (0.4, 0.4, 0.45), outline=0)
        fr = min(got / goal, 1.0)
        rr(c, -640, 70, 1280, 70, 35); c.set_source_rgb(0.88, 0.9, 0.92); c.fill()
        rr(c, -640, 70, max(70, 1280 * fr), 70, 35); c.set_source_rgb(0.25, 0.70, 0.35); c.fill()
        text(c, f'{int(100 * got / goal)}%', 0, 106, 46, WHITE if fr > 0.5 else OUTL, outline=0)
        b = counter_val(0, a['backers'], q(1.6))
        text(c, f'{b:,}'.replace(',', ' ') + ' человек поддержали', 0, 240, 60, OUTL, outline=0)
        c.restore()
    elif name == 'crowd':
        paint_bg(c, 'rays')
        for i in range(120):
            row = i // 20; x = 60 + (i % 20) * 95 + (row % 2) * 45; y = 420 + row * 110
            qq = ebk(cl((lt - i * 0.008) / 0.3))
            if qq <= 0: continue
            st = [DEV, GIRL, DEV2, DEV3, KID, BLOG][int(rnd(i) * 6)]
            toon(c, x, y + 100, (0.2 + 0.025 * row) * qq, st, 'happy', t + i)
        headline(c, '400 ЧЕЛОВЕК ЖДУТ «МАЯК»', 150, 90, YEL, q(0.5))
    elif name == 'bugs':
        paint_bg(c, 'room_night', 1.2, dark=0.4)
        for i in range(40):
            x = 100 + rnd(i) * 1700; y = 150 + rnd(i + 40) * 700
            fixed = rnd(i + 80) < 0.85 and lt > 0.5 + rnd(i) * 2
            c.save(); c.translate(x + math.sin(t * 5 + i) * 8, y)
            ell(c, 0, 0, 26, 20); fs(c, (0.3, 0.8, 0.3) if fixed else (0.9, 0.3, 0.3), 5)
            c.restore()
        text(c, 'ИСПРАВЛЕНО: ' + str(counter_val(0, a['fixed'], q(1.8))), W / 2, 420, 100, (0.5, 1, 0.5), outline=16)
        text(c, 'НОВЫХ: ' + str(counter_val(0, a['new'], cl((lt - 1) / 1.5))), W / 2, 620, 100, (1, 0.4, 0.4), outline=16)
    elif name == 'button':
        paint_bg(c, 'room_day', 1.3, dark=0.3)
        k = 1 - 0.1 * (1 if 0.8 < lt < 1.1 else 0)
        c.save(); c.translate(W / 2, 520); c.scale(k, k)
        rr(c, -520, -140, 1040, 280, 60); fs(c, (0.35, 0.75, 0.30), 14); text(c, 'ОПУБЛИКОВАТЬ', 0, 0, 110, WHITE, outline=0); c.restore()
        cx = W / 2 + 300 - 220 * eo(q(0.8)); cy = 800 - 220 * eo(q(0.8))
        c.move_to(cx, cy); c.line_to(cx, cy + 70); c.line_to(cx + 18, cy + 54); c.line_to(cx + 38, cy + 88); c.line_to(cx + 50, cy + 82); c.line_to(cx + 32, cy + 50); c.line_to(cx + 56, cy + 48); c.close_path(); fs(c, WHITE, 5)
    elif name == 'store':
        paint_bg(c, 'room_day', 1.2, dark=0.4)
        n0 = {3: 0, 17: 3, 41: 17, 8000: 41, 50000: 8000}.get(a['n'], 0)
        store_page(c, 160, 90, 1600, 900, counter_val(n0, a['n'], q(1.2)), t, win=a.get('win'))
        if a.get('win'): stampbox(c, 'ХИТ!', 1560, 860, 110, cl((lt - 1.2) / 0.4), col=GREEN)

def icon(c, ic):
    if ic == '✎':
        c.save(); c.translate(0, -40); c.rotate(0.7)
        rr(c, -22, -90, 44, 150, 6); fs(c, YEL, 7)
        c.move_to(-22, 60); c.line_to(22, 60); c.line_to(0, 100); c.close_path(); fs(c, SKIN, 6); c.restore()
    elif ic == '♪':
        ell(c, -20, 10, 34, 26); fs(c, NAVY, 6); c.rectangle(10, -110, 12, 120); c.set_source_rgb(*NAVY); c.fill()
        c.move_to(22, -110); c.curve_to(70, -90, 70, -50, 50, -30); c.set_source_rgb(*NAVY); c.set_line_width(12); c.stroke()
    else:
        text(c, ic, 0, -40, 120, NAVY, outline=0)

def toon_sleep(c, x, y, t):
    c.save(); c.translate(x, y)
    ell(c, 0, -30, 70, 80); fs(c, SKIN, 8)
    c.move_to(-30, -30); c.line_to(-8, -30); c.move_to(8, -30); c.line_to(30, -30); c.set_source_rgb(*OUTL); c.set_line_width(7); c.stroke()
    c.move_to(-60, -80); c.curve_to(-40, -140, 60, -140, 70, -60); c.set_source_rgb(*GIRL['hair']); c.set_line_width(30); c.stroke()
    rr(c, -40, 20, 420, 140, 40); fs(c, (0.75, 0.80, 0.95), 8)
    for k in range(3):
        text(c, 'z', 110 + k * 40, -100 - k * 50 - (t * 20 % 30), 40 + k * 10, WHITE, outline=6)
    c.restore()

# ---------------- timeline / captions ----------------
class Ep:
    def __init__(self, tim):
        self.words = tim['words']; self.starts = tim['starts']; self.ends = tim['ends']; self.total = tim['total']; self.end = self.total + 2.0
        self.shots = []
        for i, (txt, shots) in enumerate(S):
            t0 = 0.0 if i == 0 else self.starts[i] - 0.12
            t1 = self.starts[i + 1] - 0.12 if i + 1 < len(S) else self.end
            n = len(shots)
            for k, (nm, a) in enumerate(shots):
                self.shots.append([t0 + (t1 - t0) * k / n, nm, a])
        self.shots.sort(key=lambda s: s[0])
    def shot_at(self, t):
        lo, hi = 0, len(self.shots) - 1
        while lo < hi:
            m = (lo + hi + 1) // 2
            if self.shots[m][0] <= t: lo = m
            else: hi = m - 1
        cur = self.shots[lo]; nxt = self.shots[lo + 1][0] if lo + 1 < len(self.shots) else self.end
        return cur, t - cur[0], nxt - cur[0]
    def speaking(self, t):
        for w in self.words:
            if w[0] - 0.05 <= t <= w[1] + 0.05: return True
        return False

def build_groups(ws):
    groups = []; g = []
    for i, w in enumerate(ws):
        if g and (len(g) >= 6 or sum(len(ws[j][2]) + 1 for j in g) + len(w[2]) > 34 or ws[g[-1]][3] != w[3] or w[0] - ws[g[-1]][1] > 0.4
                  or ws[g[-1]][2][-1:] in '.!?'):
            groups.append(g); g = []
        g.append(i)
    if g: groups.append(g)
    return groups

def captions(c, ep, t):
    ws = ep.words
    if not hasattr(ep, 'groups'): ep.groups = build_groups(ws)
    gi = None
    for gg in ep.groups:
        if ws[gg[0]][0] - 0.05 <= t <= ws[gg[-1]][1] + 0.25: gi = gg; break
    if gi is None: return
    s = ' '.join(ws[j][2] for j in gi)
    c.save(); c.select_font_face(T.FONT, 0, 1); c.set_font_size(52); e = c.text_extents(s); c.restore()
    w = e[4] + 60
    rr(c, W / 2 - w / 2, 1000 - 38, w, 76, 16); c.set_source_rgba(0, 0, 0, 0.55); c.fill()
    # karaoke: spoken words white, upcoming grey
    x = W / 2 - e[4] / 2
    for j in gi:
        wd = tw(c, ws[j][2] + ' ', 52)
        col = WHITE if ws[j][0] <= t + 0.02 else (0.7, 0.7, 0.75)
        text(c, ws[j][2], x, 1000, 52, col, align='l', outline=0)
        x += wd

def header(c):
    c.save(); c.translate(30, 26)
    l1 = 'КАК ДЕЛАЛИ ИГРЫ'; l2 = 'ЧТО, ЕСЛИ…'
    w1 = tw(c, l1, 26) + 24; rr(c, 0, 0, w1, 40, 6); c.set_source_rgba(*RED, 0.92); c.fill()
    text(c, l1, w1 / 2, 20, 26, WHITE, outline=0)
    w2 = tw(c, l2, 24) + 22; rr(c, w1 + 8, 2, w2, 36, 6); c.set_source_rgba(*YEL, 0.92); c.fill()
    text(c, l2, w1 + 8 + w2 / 2, 20, 24, OUTL, outline=0)
    c.restore()

NOCAP = {'year', 'title', 'logo', 'poll', 'poll3'}
def frame(ep, t, surf):
    c = cairo.Context(surf); c.set_source_rgb(0, 0, 0); c.paint()
    (t0, name, a), lt, d = ep.shot_at(t)
    z = 1.0 + 0.04 * cl(lt / max(d, 0.5))
    c.save(); c.translate(W / 2, H / 2)
    if a.get('shake') and lt < 0.35:
        c.translate(math.sin(lt * 90) * 14 * (1 - lt / 0.35), math.cos(lt * 70) * 10 * (1 - lt / 0.35))
    c.scale(z, z); c.translate(-W / 2, -H / 2)
    draw(c, name, a, lt, d, t, ep)
    c.restore()
    if name not in NOCAP: captions(c, ep, t)
    if name not in ('year', 'title'): header(c)
    if lt < 0.05 and t > 0.1:
        c.set_source_rgba(1, 1, 1, 0.25 * (1 - lt / 0.05)); c.paint()
    if t > ep.end - 1.0:
        c.set_source_rgba(0, 0, 0, cl((t - (ep.end - 1.0)) / 1.0)); c.paint()

def main():
    tim = json.load(open(sys.argv[1])); out = sys.argv[2]; ep = Ep(tim)
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    if len(sys.argv) > 3 and sys.argv[3] != '-':
        for ts in sys.argv[3].split(','):
            frame(ep, float(ts), surf); surf.write_to_png(f'st/{ts}.png')
        return
    n = int(ep.end * FPS)
    i0 = int(round(float(sys.argv[4]) * FPS)) if len(sys.argv) > 5 else 0
    i1 = int(round(float(sys.argv[5]) * FPS)) if len(sys.argv) > 5 else n
    p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for i in range(i0, min(i1, n)):
        frame(ep, i / FPS, surf); surf.flush(); p.stdin.write(bytes(surf.get_data()))
        if i % 600 == 0: print('frame', i, n, flush=True)
    p.stdin.close(); p.wait(); print('done', out, round(ep.end, 2))

if __name__ == '__main__':
    main()