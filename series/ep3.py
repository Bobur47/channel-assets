EPNUM = 3
NEXT = 'СЕРИЯ 4'
KEY = ['РУКУ', 'НОЖ', 'ПРОТИВОВЕСА', 'ТОННЫ', 'ДЕСЯТЬ', 'ФОНАРЬ', 'АКТ']
RED = (0.90, 0.16, 0.16); YEL = (1.0, 0.84, 0.15); WHITE = (1, 1, 1)
SCENES = {
 'recap3': dict(kind='cable', mode='saw', recap=True, sfx=[(0.0, 'scrape', .8)]),
 'hatch_rule': dict(kind='hatch', open=1, hand=True, scared=0.5, cycle=['wide', 'med']),
 'urge_edge': dict(kind='hatch', open=1, hand=True, scared=0.6, top=[('ПЕРВЫЙ ПОРЫВ:', WHITE), ('ЗА КРАЙ ЛЮКА', YEL)], stamp=('НЕЛЬЗЯ', 0.72, 1000), sfx=[(0.72, 'hit', 1)]),
 'edge_knife': dict(kind='compare', sfx=[(0.4, 'slice', .9)]),
 'rule4': dict(kind='compare', plaque=('ПРАВИЛО 4', 'ДЕРЖАТЬСЯ ЗА РУКУ')),
 'roof_climb': dict(kind='shaft', people=[('V', 380, 'reach', {'flip': 1}), ('M', 560, 'reach', {'half': True, 'look': -1})], flash=False, figure=None,
                    cycle=['wide', 'med'], focus=(480, 1100)),
 'shaft_wide': dict(kind='shaft', people=[('V', 380, 'stand', {}), ('M', 640, 'stand', {'look': -1, 'scared': 0.6})], cycle=['wide', 'wide', 'med'], focus=(520, 700)),
 'cw_warn': dict(kind='shaft', people=[('V', 380, 'point', {'flip': -1, 'mouth': 1}), ('M', 640, 'stand', {'scared': 0.6})], cw=(200, 200, 0, 0), edge_warn=True,
                 cycle=['med', 'wide'], focus=(380, 1100)),
 'rule5': dict(kind='shaft', people=[('V', 420, 'stand', {}), ('M', 660, 'stand', {'scared': 0.6})], cw=(200, 200, 0, 0), cw_label=True, plaque=('ПРАВИЛО 5', 'НЕ НА ПУТИ ПРОТИВОВЕСА'), cycle=['wide']),
 'cable_last': dict(kind='cable', mode='snap', flash=True, sfx=[(0.45, 'snap', 1.2)], impacts=[(0.45, .6)], cycle=['close', 'wide'], focus=(540, 960)),
 'cw_pass': dict(kind='shaft', people=[('V', 440, 'crouch', {'scared': 0.8}), ('M', 680, 'crouch', {'scared': 1})], cw=(1700, -500, 0.35, 0.6), brakes=True, cables=0,
                 bigtxt=('−1 М', RED, 0.05), big_y=1650, sfx=[(0.05, 'boom', 1.3), (0.05, 'screech', 1.0), (0.35, 'whoosh_big', 1.2)], impacts=[(0.05, 1.0), (0.4, .7)], flash=True, cycle=['wide', 'med']),
 'mark_brakes': dict(kind='shaft', people=[('V', 420, 'stand', {}), ('M', 660, 'stand', {'scared': 1, 'mouth': 1})], brakes=True, cables=0, cycle=['close'], focus=(660, 1000)),
 'ten_min': dict(kind='shaft', people=[('V', 420, 'stand', {'mouth': 1, 'flip': -1}), ('M', 660, 'stand', {'scared': 0.8})], brakes=True, cables=0, timer=600, cycle=['med'], focus=(420, 1000)),
 'paper3': dict(kind='paper', big='1,5 М', bigsize=200, sub='ДО ДВЕРЕЙ 13 ЭТАЖА', sfx=[(0.7, 'boom', .9)], impacts=[(0.7, .5)]),
 'landing_light': dict(kind='shaft', people=[('V', 420, 'stand', {'look': -1}), ('M', 660, 'stand', {'look': -1, 'scared': 0.9})], cables=0, figure='silhouette', flash=True,
                       cycle=['wide', 'med'], focus=(600, 400), sfx=[(0.1, 'click', 1.0)]),
 'reveal': dict(kind='landing', reveal=True, rev_flash=True, smile=0.8, tag=('ДИСПЕТЧЕР', 620, 420, 700, 260),
                sfx=[(0.0, 'sting', 1.2)], impacts=[(0.0, .8)], flash=True, cycle=['wide', 'med']),
 'disp_talk': dict(kind='landing', reveal=True, smile=0.8, mouth=0.9, cycle=['med', 'close'], focus=(540, 480)),
}
