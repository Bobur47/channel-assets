EPNUM = 2
NEXT = 'СЕРИЯ 3'
KEY = ['МОЛЧИТЕ', 'ПОДПИЛИЛИ', 'МИШЕНЬ', 'ТЕМНО', 'ВТОРОЙ', 'МИНУТА', 'ЛЕЗЬ']
RED = (0.90, 0.16, 0.16); YEL = (1.0, 0.84, 0.15); WHITE = (1, 1, 1)
SCENES = {
 'recap2': dict(kind='cabin', light=0.2, roof=True, scared=0.9, pose='scared', recap=True, sfx=[(0.02, 'boom', .8)], impacts=[(0.02, .7)]),
 'silent': dict(kind='cabin', light=0.25, pose='stand', scared=0.6, look=1, stamp=('МОЛЧИ', 0.55, 1650), cycle=['med', 'close']),
 'urge_shout': dict(kind='cabin', light=0.25, pose='scared', scared=1, mouth=0.9, top=[('ПЕРВЫЙ ПОРЫВ:', WHITE), ('ЗАКРИЧАТЬ', YEL)], stamp=('НЕЛЬЗЯ', 0.7, 1000), sfx=[(0.7, 'hit', 1)]),
 'enemy_roof': dict(kind='cabin', light=0.2, roof=True, roof_x=420, pose='stand', scared=0.7, look=1, bubble=('ЖИВ?', 300, 300, 0.4), focus=(540, 500), cycle=['wide', 'med']),
 'hatch_beam': dict(kind='hatch', open=0.35, beam=True, scared=0.8, sfx=[(0.05, 'creak', .9)]),
 'vera_hatch': dict(kind='hatch', open=0.9, face=True, mouth=1, scared=0.4, tag=('ВЕРА, 31 · МЕХАНИК', 640, 480, 640, 760), cycle=['med', 'close'], focus=(540, 420)),
 'radio': dict(kind='radio', quote=['«Марк во втором лифте.', 'Пусть будет похоже', 'на аварию»'], sfx=[(0.05, 'static', .7)]),
 'cable_cut': dict(kind='cable', mode='cut', stamp=('ПОДПИЛЕН', 0.5, 1300), flash=True, cycle=['wide', 'close'], focus=(540, 960)),
 'mark_ask': dict(kind='cabin', light=0.3, hatch=0.9, pose='stand', glow=(0.5, 0.8, 1), scared=0.6, look=1, cycle=['close', 'med']),
 'shaft_figure': dict(kind='below', tag=('ДИСПЕТЧЕР', 760, 920, 800, 700), sfx=[(0.1, 'scrape', .7)], cycle=['wide', 'med'], focus=(640, 1200)),
 'hide_light': dict(kind='dark', phone_glow=True, plaque=('ПРАВИЛО 3', 'СПРЯТАТЬ СВЕТ')),
 'pitch_dark': dict(kind='dark'),
 'scrape': dict(kind='dark', scrape=True, sfx=[(0.0, 'scrape', 1.0)]),
 'paper2': dict(kind='paper', big='ТРОС №2', sub='ДЕРЖИТ НАДЁЖНО', sfx=[(0.7, 'boom', .9)], impacts=[(0.7, .5)]),
 'vera_warn': dict(kind='hatch', open=0.9, face=True, mouth=1, red=True, cycle=['close', 'xclose'], focus=(540, 400), sfx=[(0.0, 'sting', .8)]),
 'drop10': dict(kind='cabin', light=0.2, hatch=0.9, pose='scared', scared=1, drop=(0.15, 60), bigtxt=('−10 СМ', RED, 0.3), big_y=1700,
                sfx=[(0.15, 'boom', 1.2), (0.15, 'screech', .7)], impacts=[(0.15, 1.0)], flash=True),
 'hand_hatch': dict(kind='hatch', open=1, hand=True, beam=True, scared=0.6, timer=60, cycle=['wide', 'med']),
}
