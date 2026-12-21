import sys, math
sys.argv = ['x', 'tim_ep2.json', 'ep2', 'x.mp4']
src = open('engine.py').read()
src = src[:src.index('# ---------------- HUD, captions')]
exec(src)
# ---------- AVATAR 800x800 ----------
A = 800
s = cairo.ImageSurface(cairo.FORMAT_RGB24, A, A); c = cairo.Context(s)
g = cairo.RadialGradient(A/2, A/2, 50, A/2, A/2, 520); g.add_color_stop_rgb(0, 0.75, 0.1, 0.1); g.add_color_stop_rgb(1, 0.18, 0.02, 0.03)
c.set_source(g); c.paint()
# rays
c.save(); c.translate(A/2, A/2)
for k in range(16):
    c.rotate(math.pi/8); c.move_to(0,0); c.line_to(600, -60); c.line_to(600, 60); c.close_path(); c.set_source_rgba(1,1,1,0.05); c.fill()
c.restore()
# Mark scared face big
person(c, A/2, 1290, 1.7, MARK, 'bust', 0.5, scared=1, look=0.2)
c.new_path()
# "!" badge
c.arc(610, 205, 85, 0, 7); fill_stroke(c, YEL, 10)
text(c, '!', 610, 203, 135, OUTL, outline=0)
s.write_to_png('out/avatar.png')
# ---------- BANNER 2560x1440 (safe area 1546x423 center) ----------
BW, BH = 2560, 1440
s = cairo.ImageSurface(cairo.FORMAT_RGB24, BW, BH); c = cairo.Context(s)
c.set_source_rgb(0.07, 0.08, 0.1); c.paint()
# shaft texture
for xx in range(0, BW, 320):
    c.rectangle(xx+150, 0, 22, BH); c.set_source_rgb(0.2, 0.21, 0.24); c.fill()
for yy in range(0, BH, 160):
    c.rectangle(0, yy, BW, 6); c.set_source_rgb(0.1, 0.11, 0.14); c.fill()
g = cairo.RadialGradient(BW/2, BH/2, 100, BW/2, BH/2, 1100); g.add_color_stop_rgba(0, 0.7, 0.08, 0.08, 0.55); g.add_color_stop_rgba(1, 0, 0, 0, 0)
c.set_source(g); c.paint()
# characters at sides of safe area
person(c, 640, 1060, 0.62, VERA, 'stand', 0.3, look=0, flip=1)
person(c, 1920, 1060, 0.62, MARK, 'scared', 0.3, scared=1)
silhouette(c, 2250, 1060, 0.55, 0)
# cables
c.set_source_rgb(*STEEL); c.set_line_width(8)
for dx in (-40, 0, 40):
    c.move_to(BW/2+dx, 0); c.line_to(BW/2+dx, 470); c.stroke()
text(c, 'НЕЛЬЗЯ', BW/2, 650, 230, WHITE, outline=26)
rr(c, BW/2-470, 790, 940, 100, 18); fill_stroke(c, RED, 8)
text(c, 'ПРАВИЛА ВЫЖИВАНИЯ В МУЛЬТИКАХ', BW/2, 840, 52, WHITE, outline=0)
text(c, 'НОВАЯ СЕРИЯ КАЖДЫЙ ДЕНЬ', BW/2, 960, 46, YEL, outline=10)
c.rectangle(0,0,BW,BH); g=cairo.LinearGradient(0,0,0,BH); g.add_color_stop_rgba(0,0,0,0,0.3); g.add_color_stop_rgba(0.5,0,0,0,0); g.add_color_stop_rgba(1,0,0,0,0.5); c.set_source(g); c.fill()
s.write_to_png('out/banner.png')
