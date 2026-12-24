from toon import *

TAG = 'OVERWATCH'
END_HOLD = 1.0
KEY = {'МУСОРКУ', 'ТИТАН', 'ВАРКРАФТОМ', 'СТО', 'СОРОК', 'ЗАКРЫЛИ', 'ВОСЕМЬДЕСЯТ', 'ШЕСТЬ', 'НЕДЕЛЬ', 'РАСКИДАЮТ',
       'ТРИ', 'ШУТЕР', 'ОВЕРВОТЧ', 'ГОДА', 'СДАЛСЯ', 'ПИШИ', 'СЕМЬ'}
SHOTS = [
    (0, 0, 'tv_cancel'), (0, 1, 'hero_shock', {'shake': 1}),
    (1, 0, 'card', {'nocap': 1}), (1, 3, 'office'), (1, 9, 'office_pill'),
    (2, 0, 'crowd'),
    (3, 0, 'bugs'), (3, 4, 'stamp', {'shake': 1}),
    (4, 0, 'leave'),
    (5, 0, 'boss'), (5, 4, 'boss6'),
    (6, 0, 'hero_worry'),
    (7, 0, 'boss_close', {'shake': 1}),
    (8, 0, 'board'),
    (9, 0, 'tv_goty'), (9, 7, 'win'),
    (10, 0, 'poll', {'nocap': 1}),
]

def bust(c, st, expr, t, talk, x=W / 2, head_y=820, s=1.75, **k):
    toon(c, x, head_y + 770 * s, s, st, expr, t, talk, **k)

def word_t(ep, line, wi):
    lw = [w for w in ep.words if w[4] == line]
    return lw[min(wi, len(lw) - 1)][0]

def photo_titan(c, pw):  # silhouette of a big unfinished game: grey robot-ish mech outline
    c.save(); c.scale(pw / 400, pw / 400)
    rr(c, -120, -330, 240, 200, 40); fs(c, (0.55, 0.58, 0.65), 8)
    for ex in (-50, 50): c.arc(ex, -240, 24, 0, 7); c.set_source_rgb(1, 0.3, 0.2); c.fill()
    rr(c, -160, -130, 320, 140, 30); fs(c, (0.45, 0.48, 0.55), 8)
    text(c, '?', 0, -60, 110, WHITE, outline=10)
    c.restore()

def photo_trophy(c, pw):
    c.save(); c.scale(pw / 400, pw / 400); trophy(c, 0, -20, 0.75, 0); c.restore()

def draw(c, name, a, lt, d, t, ep):
    sp = lambda role: ep.speaking(t, role)
    if name == 'tv_cancel':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_titan, 'ПРОЕКТ TITAN', '7 ЛЕТ', 'РАБОТЫ', 'СРОЧНО', 'BLIZZARD ЗАКРЫВАЕТ TITAN',
           'ИГРА МЕЧТЫ ОТМЕНЕНА  •  140 ЧЕЛОВЕК БЕЗ ПРОЕКТА  •  ')
    elif name == 'hero_shock':
        paint_bg(c, 'home', 1.1); bust(c, DEV, 'shock', t, sp('M'), arms=(0.5, -2.6))
    elif name == 'card':
        card_full(c, 'СЕМЬ ЛЕТ', 'НАЗАД', lt, t)
    elif name in ('office', 'office_pill'):
        paint_bg(c, 'office')
        c.save(); c.translate(W / 2, 560)
        rr(c, -380, -230, 760, 430, 24); fs(c, (0.10, 0.10, 0.14), 12)
        rr(c, -350, -200, 700, 370, 14); c.set_source_rgb(0.12, 0.30, 0.55); c.fill()
        text(c, 'TITAN', 0, -80, 150, YEL, outline=14)
        rr(c, -280, 40, 560, 50, 25); fs(c, (0.2, 0.2, 0.3), 6)
        pr = 0.25 + 0.6 * cl((t - word_t(ep, 1, 3)) / 3.0)
        rr(c, -276, 44, 552 * pr, 42, 21); c.set_source_rgb(*GREEN); c.fill()
        text(c, f'{int(pr * 100)}%', 0, 130, 54, WHITE, outline=8)
        c.restore()
        toon(c, 300, 1700, 0.95, DEV, 'happy', t, sp('M'), arms=(0.9, -0.9))
        toon(c, 780, 1720, 0.9, GIRL, 'happy', t + 1, arms=(0.9, -0.9), flip=-1)
        mascot(c, 540, 1760, 0.8, t)
        if name == 'office_pill': pill(c, 'НОВЫЙ WARCRAFT', W / 2, 980, 64, lt, YEL, OUTL, -0.04)
    elif name == 'crowd':
        paint_bg(c, 'office')
        sts = [DEV, GIRL, DEV2, DEV3, BOSS]
        n = 0
        for row in range(4):
            for col in range(6):
                k = row * 6 + col; at = 0.04 * k
                q = ebk(cl((lt - at) / 0.25))
                if q <= 0: continue
                sc = 0.30 + row * 0.07
                x = 110 + col * 172 + (row % 2) * 60; y = 1000 + row * 190
                c.save(); c.translate(x, y); c.scale(q, q); toon(c, 0, 0, sc, sts[(k * 3) % 5], 'happy', t + k); c.restore()
        num = min(140, int(cl(lt / 1.2) * 140))
        pill(c, f'{num} ЧЕЛОВЕК', W / 2, 560, 96, 1.0, YEL, OUTL)
    elif name == 'bugs':
        paint_bg(c, 'office', 1.15)
        c.save(); c.translate(W / 2, 470)
        rr(c, -330, -200, 660, 380, 24); fs(c, (0.10, 0.10, 0.14), 12)
        rr(c, -300, -170, 600, 320, 14); c.set_source_rgb(0.55, 0.08, 0.10); c.fill()
        for i in range(5):
            q = cl((lt - i * 0.15) / 0.2)
            if q > 0: text(c, 'ОШИБКА', (-110 if i % 2 else 110), -120 + i * 58, 48, WHITE, outline=0, a=q)
        c.restore()
        bust(c, DEV, 'worry', t, False, head_y=1050, s=1.45)
    elif name == 'stamp':
        paint_bg(c, 'boss')
        paper(c, W / 2, 900, 640, ['', 'ВЕРСИЯ: 7 ЛЕТ', '', 'КОМАНДА: 140', ''], -0.03, 'ПРОЕКТ TITAN')
        stampbox(c, 'ЗАКРЫТ', W / 2, 980, 140, lt / 0.5, RED, -0.18)
    elif name == 'leave':
        paint_bg(c, 'office')
        for i in range(5):
            x = -150 + ((lt * 260 + i * 260) % 1500); st = [DEV2, GIRL, DEV3, DEV, GIRL][i]
            toon(c, x, 1620 + (i % 2) * 60, 0.55, st, 'sad', t + i, walk=1.0, arms=(-1.2, 1.2), flip=1,
                 hold=None)
            box(c, x + 0, 1620 + (i % 2) * 60 - 240, 0.65, 'ВЕЩИ')
        pill(c, '−80 ЧЕЛОВЕК', W / 2, 560, 96, lt, RED, WHITE)
        text(c, 'В ДРУГИЕ КОМАНДЫ', W / 2, 700, 60, WHITE, outline=12, a=cl((lt - 0.5) * 3))
    elif name in ('boss', 'boss6'):
        paint_bg(c, 'boss', 1.08); bust(c, BOSS, 'smug', t, sp('D'))
        pill(c, 'ОСТАЛИСЬ 40', W / 2, 330, 70, lt if name == 'boss' else 1, WHITE, OUTL, 0.03)
        if name == 'boss6':
            c.save(); c.translate(W / 2, 1150); k = ebk(cl(lt * 2.5)) * 0.85; c.scale(k, k)
            rr(c, -330, -110, 660, 220, 26); fs(c, YEL, 10)
            text(c, '6 НЕДЕЛЬ', 0, 0, 130, OUTL, outline=0); c.restore()
    elif name == 'hero_worry':
        paint_bg(c, 'boss', 1.2); bust(c, DEV, 'worry', t, sp('M'), arms=(0.3, -0.3), look=(-0.6, 0))
    elif name == 'boss_close':
        paint_bg(c, 'boss', 1.3); bust(c, BOSS, 'angry', t, sp('D'), head_y=900, s=2.2)
    elif name == 'board':
        paint_bg(c, 'office', 1.05)
        p = [cl((t - word_t(ep, 8, 5)) / 0.3), cl((t - word_t(ep, 8, 5) - 0.25) / 0.3), cl((t - word_t(ep, 8, 6)) / 0.3)]
        p = [max(x, 0.001 if lt > 0 else 0) for x in p]
        board(c, W / 2, 760, 940, ['ИДЕЯ 1\nMMO', 'ИДЕЯ 2\nMMO', 'ИДЕЯ 3\nШУТЕР\nС ГЕРОЯМИ'], p, 2, cl((t - word_t(ep, 8, 8)) / 0.6))
        pill(c, '6 НЕДЕЛЬ → 3 ИДЕИ'.replace('→', '='), W / 2, 330, 60, lt, YEL, OUTL)
        toon(c, 250, 1760, 0.78, DEV, 'happy' if t > word_t(ep, 8, 8) else 'worry', t, arms=(0.4, -2.4))
        toon(c, 820, 1780, 0.74, GIRL, 'happy', t + 2, flip=-1)
    elif name == 'tv_goty':
        paint_bg(c, 'home')
        tv(c, W / 2, 900, 880, t, photo_trophy, 'OVERWATCH', 'ИГРА', 'ГОДА 2016', 'НОВОСТИ', 'ИЗ ОБЛОМКОВ TITAN — ХИТ', 'ВЫШЕЛ OVERWATCH  •  ИГРА ГОДА  •  ', red_lower=False)
    elif name == 'win':
        paint_bg(c, 'stage')
        trophy(c, W / 2, 1240, 1.2, t)
        for i, (x, st) in enumerate([(200, DEV), (420, GIRL), (680, DEV2), (890, DEV3)]):
            toon(c, x, 1800 + (i % 2) * 30, 0.62, st, 'happy', t + i, arms=(2.6, -2.6))
        mascot(c, 540, 1880, 0.7, t)
        pill(c, 'ИГРА ГОДА', W / 2, 360, 100, lt, YEL, OUTL, -0.03)
    elif name == 'poll':
        def o1(c):
            toon(c, 0, 330, 0.5, DEV, 'sad', t)
        def o2(c):
            toon(c, 0, 330, 0.5, DEV, 'happy', t, arms=(2.6, -2.6))
        poll(c, 'А ТЫ БЫ', 'СДАЛСЯ?', [('1. СДАЛСЯ', o1), ('2. ДЕЛАЛ БЫ ДАЛЬШЕ', o2)], lt / 1.5, t)
