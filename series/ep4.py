EPNUM = 4
NEXT = None
KEY = ['ИНСПЕКТОР', 'ГНИЛЫМИ', 'СВИДЕТЕЛИ', 'РОЛИК', 'ВНИЗ', 'ТУПИК', 'ЗАПИСАЛА', 'НАРУЧНИКАХ', 'ЛИФТЫ', 'ПИСЬМО']
RED = (0.90, 0.16, 0.16); YEL = (1.0, 0.84, 0.15); WHITE = (1, 1, 1); GREEN = (0.3, 0.85, 0.45)
SCENES = {
 'recap4': dict(kind='shaft', people=[('V', 420, 'stand', {'look': -1}), ('M', 660, 'stand', {'look': -1, 'scared': 0.9})], cables=0, brakes=True, figure='disp', recap=True,
                flash=True, cycle=['wide', 'med'], focus=(600, 400)),
 'act': dict(kind='doc', sfx=[(0.5, 'hit', 1)]),
 'act_burn': dict(kind='doc', fade=True, sfx=[(0.4, 'boom', .8)]),
 'disp_offer': dict(kind='landing', reveal=True, smile=0.9, mouth=0.9, arms=(0.25, -1.3), cycle=['med', 'close'], focus=(540, 520)),
 'urge_trust': dict(kind='shaft', people=[('V', 420, 'stand', {'look': -1}), ('M', 660, 'reach', {'look': -1})], cables=0, brakes=True, figure='disp', fig_pose='point',
                    top=[('ПЕРВЫЙ ПОРЫВ:', WHITE), ('ПОВЕРИТЬ', YEL)], stamp=('НЕЛЬЗЯ', 0.72, 1000), sfx=[(0.72, 'hit', 1)]),
 'disp_smile': dict(kind='landing', reveal=True, smile=1.0, cycle=['close', 'xclose'], focus=(540, 470), sfx=[(0.0, 'sting', .7)]),
 'rule6': dict(kind='doors', diagram=True, open_at=9, plaque=('ПРАВИЛО 6', 'НАЖАТЬ НА РОЛИК ЗАМКА'), cycle=['wide', 'med'], focus=(700, 600)),
 'vera_lock': dict(kind='doors', vera=True, open_at=9, cycle=['med', 'close'], focus=(720, 600)),
 'doors_open': dict(kind='doors', vera=True, open_at=0.15, sfx=[(0.12, 'click', 1.2), (0.2, 'slide', 1)], impacts=[(0.12, .4)], flash=True),
 'disp_run': dict(kind='landing', reveal=True, pose='run', smile=0, sfx=[(0.1, 'steps_run', 1)], cycle=['med', 'wide']),
 'rule7': dict(kind='stairs', floors=[12, 12], plaque=('ПРАВИЛО 7', 'БЕГИ ВНИЗ, НЕ НАВЕРХ'), sfx=[(0.0, 'steps_run', 1)]),
 'stairs': dict(kind='stairs', floors=[9, 5, 1], chaser=True, sfx=[(0.0, 'steps_run', 1)]),
 'police': dict(kind='lobby', heroes=True, sfx=[(0.0, 'siren', 1)]),
 'recording': dict(kind='phone', mode='record'),
 'arrest': dict(kind='arrest', doc=True, sfx=[(0.1, 'cuffs', 1)]),
 'paper4': dict(kind='paper', big='КОНЕЦ', bigsize=200, sub='ИСТОРИИ', sfx=[(0.7, 'boom', .9)], impacts=[(0.7, .5)]),
 'letter': dict(kind='letter', sfx=[(0.3, 'paper', .8), (0.5, 'keys', .8)]),
 'note': dict(kind='note', flash=True, sfx=[(0.0, 'sting', 1.3)], impacts=[(0.0, .7)]),
}
