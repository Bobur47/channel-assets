# SFX pack (от Бобура, 29.11.2026)
Загрузите сюда .wav файлы из sfx_pack.zip (tr_whoosh.wav, tr_swoosh.wav, ... и catalog.json).
kit/mk_audio.py сам их использует: склейки — tr_whoosh/tr_swoosh/tr_fast_whoosh по кругу; слэм — fx_whoosh_hit + tr_riser; штамп/большая цифра — dr_punch; фото — ui_camera_shutter; документ — ui_keyboard; счётчик — game_coin + ui_ding; раскрытие — tr_glass_shine. В job: p.sfx = имя звука (например meme_bruh), p.sfx_off, p.sfx_gain.
НЕ использовать: dr_mario_death (Nintendo), game_mission_passed (Rockstar) — Content ID.
