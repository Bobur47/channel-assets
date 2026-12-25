from toon import *

TAG = 'DEVIL MAY CRY'
END_HOLD = 1.0
KEY = {'ПРОВАЛЕННОГО', 'НОВАЯ', 'СЕРИЯ', 'ЧЕТЫРЕ', 'ХОРРОРА', 'ЭКШЕН', 'БАГ', 'ОНИМУША', 'ВОЗДУХЕ', 'КРУТО',
       'МУСОРКУ', 'НОВУЮ', 'ИГРУ', 'ДЕВИЛ', 'МЭЙ', 'КРАЙ', 'ФИШКОЙ', 'ПИШИ', 'ДЕРЗКИЙ', 'ЗАВИСАЛИ'}
SHOTS = [
    (0, 0, 'tv_news'), (0, 1, 'hero_shock', {'shake': 1}),
    (1, 0, 'card', {'nocap': 1}), (1, 3, 'boss_task'), (1, 7, 'hero_desk'),
    (2, 0, 'slow'), (2, 6, 'fast', {'shake': 1}),
    (3, 0, 'bug', {'shake': 1}), (3, 6, 'float'),
    (4, 0, 'hero_idea'),
    (5, 0, 'show'),
    (6, 0, 'boss'), (6, 5, 'boss_close', {'shake': 1}),
    (7, 0, 'hero_worry'),
    (8, 0, 'boss_smile'), (8, 1, 'stamp', {'shake': 1}),
    (9, 0, 'tv_hit'), (9, 8, 'win'),
    (10, 0, 'poll', {'nocap': 1}),
]

PURP = (0.55, 0.25, 0.70)

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def word_t(ep, line, wi):
    lw = [w for w in ep.words if w[4] == line]
    return lw[min(wi, len(lw) - 1)][0]

def imp(c, x, y, s, t, col=PURP, spin=0.0):
    """original little horned blob monster"""
    c.save(); c.translate(x, y); c.rotate(spin); c.scale(s, s)
    for sg in (-1, 1):
        c.move_to(sg * 40, -70); c.line_to(sg * 70, -130); c.line_to(sg * 15, -85); c.close_path(); fs(c, (0.95, 0.92, 0.85), 6)
    ell(c, 0, 0, 90, 80); fs(c, col, 8)
    for sg in (-1, 1):
        c.arc(sg * 30, -15, 16, 0, 7); c.set_source_rgb(1, 0.95, 0.3); c.fill()
        c.arc(sg * 30, -15, 6, 0, 7); c.set_source_rgb(*OUTL); c.fill()
    c.move_to(-30, 30); c.line_to(-15, 45); c.line_to(0, 30); c.line_to(15, 45); c.line_to(30, 30)
    c.set_source_rgb(*OUTL); c.set_line_width(7); c.stroke()
    c.restore()

def swordguy(c, x, y, s, t, swing=0.0):
    """generic silhouette hero with a sword (on a game screen)"""
    c.save(); c.translate(x, y); c.scale(s, s)
    c.set_line_cap(1)
    for (a, b, cc, d) in [((0, -60), (-30, 40), 0, 0), ((0, -60), (30, 40), 0, 0), ((0, -60), (0, -170), 0, 0)]:
        c.move_to(*a); c.line_to(*b); c.set_source_rgb(0.95, 0.95, 1); c.set_line_width(26); c.stroke()
    c.arc(0, -205, 34, 0, 7); c.set_source_rgb(0.95, 0.95, 1); c.fill()
    c.move_to(-10, -150); c.line_to(-60, -230); c.set_source_rgb(0.85, 0.15, 0.2); c.set_line_width(30); c.stroke()  # coat tail
    c.save(); c.translate(10, -140); c.rotate(-0.8 + swing)
    c.move_to(0, 0); c.line_to(60, 0); c.set_source_rgb(0.95, 0.95, 1); c.set_line_width(20); c.stroke()
    c.move_to(60, 0); c.line_to(230, 0); c.set_source_rgb(0.75, 0.85, 1.0); c.set_line_width(16); c.stroke()
    c.restore()
    c.restore()

def monitor(c, x, y, w, h, col):
    c.save(); c.translate(x, y)
    rr(c, -w / 2 - 30, -h / 2 - 30, w + 60, h + 60, 24); fs(c, (0.10, 0.10, 0.14), 12)
    rr(c, -w / 2, -h / 2, w, h, 14); c.set_source_rgb(*col); c.fill()
    rr(c, -40, h / 2 + 30, 80, 70, 6); fs(c, (0.25, 0.25, 0.30), 8)
    c.restore()

def photo_proto(c, pw):
    c.save(); c.scale(pw / 400, pw / 400)
    rr(c, -150, -360, 300, 330, 16); fs(c, (0.20, 0.18, 0.25), 8)
    text(c, 'ПРОТОТИП', 0, -300, 40, WHITE, outline=0)
    imp(c, -50, -150, 0.6, 0, spin=0.4); swordguy(c, 60, -60, 0.6, 0)
    c.restore()

def photo_new(c, pw):
    c.save(); c.scale(pw / 400, pw / 400)
    imp(c, -90, -260, 0.55, 0, spin=-0.5); imp(c, 90, -300, 0.5, 0, (0.2, 0.55, 0.75), 0.6)
    swordguy(c, 0, -40, 0.8, 0, 0.6)
    c.restore()

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_news':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_proto, 'РЕЗИДЕНТ ИВИЛ 4', 'ПРОВАЛ', 'ПРОТОТИПА', 'СРОЧНО',
           'ПРОТОТИП ХОРРОРА ЗАБРАКОВАН', 'ПРОТОТИП НЕ ПОХОЖ НА ХОРРОР  •  ВМЕСТО НЕГО — НОВАЯ ИГРА  •  ')
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
    elif name == 'card':
        card_full(c, '1999', 'ГОД', lt, t)
    elif name == 'boss_task':
        paint_bg(c, 'boss', 1.05)
        toon(c, 330, 1760, 1.0, BOSS, 'smug', t)
        toon(c, 780, 1780, 0.95, DEV, 'happy', t + 1, flip=-1)
        paper(c, W / 2, 500, 400, ['СДЕЛАТЬ:', 'ХОРРОР 4'], 0.04, 'ЗАДАНИЕ')
        pill(c, 'СИКВЕЛ ХОРРОРА', W / 2, 840, 64, lt, YEL, OUTL, -0.03)
    elif name == 'hero_desk':
        paint_bg(c, 'office')
        monitor(c, W / 2, 600, 700, 400, (0.08, 0.10, 0.12))
        text(c, 'ХОРРОР 4', W / 2, 600, 110, (0.7, 0.75, 0.7), outline=10)
        toon(c, W / 2, 1760, 1.0, DEV, 'happy', t, arms=(0.9, -0.9))
        mascot(c, 880, 1760, 0.7, t)
        pill(c, 'РЕЖИССЁР ХИДЭКИ КАМИЯ', W / 2, 300, 56, lt, WHITE, OUTL, 0.02)
    elif name == 'slow':
        paint_bg(c, 'office', 1.1)
        monitor(c, W / 2, 620, 820, 520, (0.05, 0.06, 0.07))
        c.save(); c.translate(W / 2, 620)
        for i in range(5):  # dark corridor
            k = 1 - i * 0.18; rr(c, -380 * k, -240 * k, 760 * k, 480 * k, 6)
            c.set_source_rgba(0.4, 0.45, 0.4, 0.25); c.set_line_width(6); c.stroke()
        swordguy(c, 0, 160, 0.55, t)
        text(c, 'МЕДЛЕННО…', 0, -190, 60, (0.7, 0.8, 0.7), outline=8)
        c.restore()
        bust(c, DEV, 'worry', t, False, head_y=1250, s=1.0)
    elif name == 'fast':
        paint_bg(c, 'office', 1.15)
        monitor(c, W / 2, 620, 820, 520, (0.70, 0.12, 0.15))
        c.save(); c.translate(W / 2, 620); rr(c, -410, -260, 820, 520, 14); c.clip()
        for i in range(14):
            yy = -240 + i * 36; xx = ((t * 1800 + i * 137) % 1200) - 600
            c.move_to(xx, yy); c.line_to(xx + 260, yy); c.set_source_rgba(1, 1, 1, 0.35); c.set_line_width(6); c.stroke()
        swordguy(c, -80, 170, 0.7, t, swing=math.sin(t * 12) * 0.9)
        imp(c, 200, -40, 0.6, t, spin=t * 3)
        c.restore()
        pill(c, 'ЭКШЕН', W / 2, 1000, 110, lt, YEL, OUTL, -0.05)
        bust(c, DEV, 'happy', t, False, head_y=1400, s=0.95)
    elif name == 'bug':
        paint_bg(c, 'office', 1.15)
        monitor(c, W / 2, 560, 760, 440, (0.55, 0.08, 0.10))
        c.save(); c.translate(W / 2, 560)
        for i in range(5):
            q = cl((lt - i * 0.12) / 0.2)
            if q > 0: text(c, 'БАГ', (-285 if i % 2 else 285), -160 + i * 80, 56, WHITE, outline=0, a=q)
        text(c, 'ОНИМУША', 0, 0, 80, YEL, outline=12)
        c.restore()
        bust(c, DEV, 'shock', t, False, head_y=1150, s=1.3)
    elif name == 'float':
        paint_bg(c, 'office', 1.05)
        monitor(c, W / 2, 680, 860, 640, (0.15, 0.30, 0.55))
        c.save(); c.translate(W / 2, 680); rr(c, -430, -320, 860, 640, 14); c.clip()
        c.rectangle(-430, 220, 860, 100); c.set_source_rgb(0.25, 0.45, 0.30); c.fill()
        swordguy(c, -250, 230, 0.75, t, swing=-0.4 + 1.6 * abs(math.sin(lt * 3)))
        for i in range(3):
            up = eo(cl((lt - i * 0.25) / 0.6)) * 330
            imp(c, -40 + i * 150, 170 - up + math.sin(t * 5 + i) * 12, 0.55, t, spin=lt * 2 + i)
        c.restore()
        pill(c, 'ВРАГИ ЗАВИСАЮТ!', W / 2, 1200, 74, lt, YEL, OUTL, 0.03)
        mascot(c, 880, 1760, 0.75, t)
    elif name == 'hero_idea':
        paint_bg(c, 'office', 1.2); bust(c, DEV, 'happy', t, sp('M'), arms=(2.4, -0.3))
        c.save(); c.translate(820, 420); k = ebk(cl(lt * 2.5)); c.scale(k, k)
        c.arc(0, 0, 90, 0, 7); fs(c, YEL, 9)
        rr(c, -35, 80, 70, 50, 8); fs(c, (0.7, 0.7, 0.75), 7)
        c.restore()
        pill(c, 'КОМБО В ВОЗДУХЕ', W / 2, 1120, 66, cl((lt - 0.6) * 2), YEL, OUTL, -0.03)
    elif name == 'show':
        paint_bg(c, 'boss')
        monitor(c, W / 2, 600, 640, 400, (0.70, 0.12, 0.15))
        c.save(); c.translate(W / 2, 600); rr(c, -320, -200, 640, 400, 14); c.clip()
        swordguy(c, -80, 150, 0.55, t, swing=math.sin(t * 10) * 0.9)
        imp(c, 130, -40 - abs(math.sin(t * 3)) * 60, 0.45, t, spin=t * 3)
        c.restore()
        toon(c, 260, 1780, 0.95, DEV, 'happy', t, sp('M'), arms=(2.2, -0.4))
        toon(c, 800, 1760, 1.0, BOSS, 'norm', t + 1, flip=-1, look=(-0.6, -0.4))
        pill(c, 'ПРОТОТИП', W / 2, 300, 64, lt, WHITE, OUTL, 0.03)
    elif name == 'boss':
        paint_bg(c, 'boss', 1.08); bust(c, BOSS, 'norm', t, sp('D'))
        pill(c, 'ПРОДЮСЕР', W / 2, 330, 70, lt, WHITE, OUTL, 0.03)
    elif name == 'boss_close':
        paint_bg(c, 'boss', 1.3); bust(c, BOSS, 'angry', t, sp('D'), head_y=900, s=2.2)
        stampbox(c, 'НЕ ХОРРОР', W / 2, 400, 110, lt / 0.4, RED, -0.12)
    elif name == 'hero_worry':
        paint_bg(c, 'boss', 1.2); bust(c, DEV, 'sad', t, sp('M'), arms=(0.3, -0.3), look=(-0.6, 0))
        box(c, 830, 1700, 1.2, 'МУСОР')
    elif name == 'boss_smile':
        paint_bg(c, 'boss', 1.15); bust(c, BOSS, 'smug', t, sp('D'))
    elif name == 'stamp':
        paint_bg(c, 'boss')
        paper(c, W / 2, 860, 640, ['', 'ХОРРОР 4: НЕТ', '', 'НОВАЯ ИГРА: ДА', ''], -0.03, 'ПРОТОТИП')
        stampbox(c, 'НОВАЯ ИГРА', W / 2, 1150, 120, lt / 0.5, GREEN, -0.15)
    elif name == 'tv_hit':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_new, 'НОВАЯ СЕРИЯ', '2001', 'ГОД', 'ХИТ', 'ДЕВИЛ МЭЙ КРАЙ ВЫШЕЛ',
           'ИЗ ОТМЕНЁННОГО СИКВЕЛА — НОВАЯ СЕРИЯ  •  БАГ СТАЛ ФИШКОЙ  •  ', red_lower=False)
    elif name == 'win':
        paint_bg(c, 'stage')
        trophy(c, W / 2, 1240, 1.1, t)
        for i in range(4):
            imp(c, 180 + i * 240, 560 + math.sin(t * 4 + i) * 40, 0.55, t, spin=t * 2 + i,
                col=[PURP, (0.2, 0.55, 0.75), (0.85, 0.4, 0.2), PURP][i])
        for i, (x, st) in enumerate([(220, DEV), (440, GIRL), (660, DEV2), (870, DEV3)]):
            toon(c, x, 1890 + (i % 2) * 20, 0.48, st, 'happy', t + i, arms=(2.6, -2.6))
        mascot(c, 540, 1900, 0.5, t)
        pill(c, 'БАГ = ФИШКА', W / 2, 330, 96, lt, YEL, OUTL, -0.03)
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 330, 0.5, DEV, 'sad', t); box(c, 120, 330, 0.6, 'БАГ')
        def o2(c):
            toon(c, -40, 330, 0.5, DEV, 'happy', t, arms=(2.6, -2.6)); imp(c, 110, -120, 0.4, t, spin=t * 2)
        poll(c, 'А ТЫ БЫ', 'ОСТАВИЛ БАГ?', [('1. ВЫКИНУЛ', o1), ('2. ОСТАВИЛ', o2)], lt / 1.5, t)
