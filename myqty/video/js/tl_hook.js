// tl_hook.js — ХУК 0 – 87.1 (shot_list §4). Kazakh horror-cartoon look: red/black, indigo night.
TL.hook = B => {
  B.sec(0, 'hook', 'hook', { vig: .62 });
  B.hi(['тонау', 'мылтық', 'брюс', 'бэннер', 'морг', 'он', 'екі', 'тық', 'халк', 'саусақ', 'жасылданып', 'патша', 'әйел', 'өрмекші', 'шертумен'],
       ['жүрегі', 'тоқтайды', 'жарылады', 'өлтіру', 'мүмкін', 'емес', 'қауіпті', 'шексіз', 'үш-ақ', 'әлемді']);
  const s = B.s;
  // night store
  s(0, 'store', { view: 'out' });
  s(w('дүкен', 1.4) - .5, 'store', { view: 'in' }, { tr: 'whip', trd: .25 });
  s(w('Тонау', 2.0), 'robber', {}, { tr: 'zoom', trd: .3 });
  s(3.0, 'robber', { close: 1 }, { tr: 'cut' });
  const shot1 = w('атылады', 5.0);
  s(w('Мылтық', 4.1), 'robber', { close: 1, flash: shot1 - w('Мылтық', 4.1) }, { tr: 'whip', trd: .2 });
  B.flash(shot1, { d: .12 }); B.sfx(shot1, 'ТАРС!', { col: '#ffd23a' }); B.f(shot1, 'chroma', { amt: 16, d: .3 });
  s(w('Бір', 5.7), 'shell', {}, { tr: 'cut' });
  const shot2 = w('оқ', 7.4);
  s(w('Екінші', 6.7), 'robber', { flash: shot2 - w('Екінші', 6.7) }, { tr: 'flash', trd: .12 });
  B.flash(shot2, { d: .12 }); B.sfx(shot2, 'ТАРС!', { x: W * .62, col: '#ff3a2a' });
  s(w('Қарапайым', 8.2), 'fall', {}, { tr: 'whip', trd: .25 });
  s(w('адам', 9.6), 'fall', { v: 2 }, { tr: 'cut' });
  s(w('Жүрегі', 11.6), 'ecg', { flatAt: we('тоқтайды', 12.1) - w('Жүрегі', 11.6) }, { tr: 'cut' });
  // dossier: Bruce Banner (real comic image)
  s(w('Оның', 13.5) - .15, 'dossier', { k: 'h_08', name: 'БРЮС БЭННЕР', lines: ['ҒАЛЫМ · ФИЗИК', 'ГАММА-СӘУЛЕ', '1962'], stamp: 'МАРҚҰМ', st: 1.4 }, { tr: 'page', trd: .45 });
  B.hud(w('Брюс', 15.0), w('Денесін', 16.6), { name: 'БРЮС БЭННЕР', year: 1962, src: 'THE INCREDIBLE HULK #1', col: '#7dff3a', power: .1 });
  // morgue
  s(w('Денесін', 16.6), 'morgue', {}, { tr: 'whip', trd: .3 });
  s(w('Үстіне', 18.5), 'sheet', {}, { tr: 'cut' });
  s(w('Жарық', 21.0), 'morgue', { off: w('сөнеді', 21.5) - w('Жарық', 21.0) + .2, v: 3 }, { tr: 'cut' });
  B.f(w('сөнеді', 21.5) + .45, 'black', { d: .5, fade: .2 });
  // midnight
  s(w('Түнгі', 23.0) - .1, 'clock', { m0: 58, adv: 2 }, { tr: 'dip', trd: .3 });
  B.kw(w('он', 25.0), '00:00', 1.0, { col: '#ff2a2a', size: 220 });
  const ticks = [w('Тық', 26.4), w('Тық', 27.1), w('Тық', 27.8)];
  s(ticks[0], 'clock', { tick: 1, z0: 1.3, z1: 1.36 }, { tr: 'cut' });
  s(ticks[1], 'sheet', { v: 5 }, { tr: 'cut' });
  s(ticks[2], 'clock', { tick: 1, z0: 1.6, z1: 1.7, v: 7 }, { tr: 'cut' });
  ticks.forEach(t => B.f(t, 'shake', { amp: 6, sd: .15, punch: .02 }));
  s(w('Ақ', 28.5), 'sheet', { move: 1 }, { tr: 'cut' });
  s(w('Саусақ', 31.5) - .1, 'sheet', { move: 1, v: 11 }, { tr: 'zoom', trd: .25 });
  s(w('қол', 33.2) - .1, 'img', { k: 'h_06', z0: 1, z1: 1.07 }, { tr: 'cut' });
  s(w('Тері', 34.1), 'veins', {}, { tr: 'zoom', trd: .3 });
  s(w('сүйектер', 35.7), 'img', { k: 'h_14', z0: 1, z1: 1.06 }, { tr: 'glitch', trd: .2 });
  B.sfx(w('сықырлап', 36.3) + .1, 'ШАРТ!', { col: '#9dff5a', x: W * .72, y: H * .4, size: 150 });
  s(w('дене', 36.9), 'grow', { s0: .5, s1: .8 }, { tr: 'cut' });
  s(w('екі', 37.9), 'img', { k: 'h_09', z0: 1, z1: 1.08 }, { tr: 'zoom', trd: .2 });
  s(w('үш', 39.3), 'grow', { s0: 1.1, s1: 1.4, v: 3 }, { tr: 'zoom', trd: .2 });
  B.shake(w('екі', 37.9), 14); B.shake(w('үш', 39.3), 20);
  const boom = w('жарылады', 42.5);
  s(w('Морг', 41.2), 'wall', { boom: boom - w('Морг', 41.2) }, { tr: 'cut' });
  B.flash(boom, { d: .2, col: '#e8ffd0' }); B.sfx(boom, 'ГҮРС!', { col: '#9dff5a', size: 260 }); B.shake(boom, 34, .7);
  // the Hulk walks out of the smoke (verified whole-figure cutout)
  s(w('Халк', 43.7) - .1, 'pup', { k: 'h_12', set: 'gamma', act: 'rise', h: .86, rim: '#9dff5a', aura: '#7dff3a', dust: 1 }, { tr: 'cut' });
  // shoot / cut / burn
  s(w('атуға', 46.0) - .15, 'verbs', { kind: 'shot', k: 'h_12' }, { tr: 'whip', trd: .2 });
  B.sfx(w('атуға', 46.0) + .2, 'ТАРС!', { x: W * .3, size: 170 });
  s(w('Кесуге', 47.3) - .1, 'verbs', { kind: 'blade', k: 'h_12' }, { tr: 'whip', trd: .2, tro: { dir: -1 } });
  s(w('Күл', 48.8) - .1, 'verbs', { kind: 'fire', k: 'h_12' }, { tr: 'whip', trd: .2 });
  // midnight again -> eye opens (real Immortal Hulk panel)
  s(w('Бірақ', 50.7), 'clock', { m0: 59.5, adv: .5, z0: 1.1, z1: 1.25, v: 4 }, { tr: 'cut' });
  s(w('ол', 52.8) - .2, 'img', { k: 'h_07', z0: 1, z1: 1.06 }, { tr: 'iris', trd: .35 });
  // keyword slam
  s(w('Өйткені', 55.8) - .1, 'kwbg', { k: 'h_12', col: '#3aff4a', set: 'gamma' }, { tr: 'glitch', trd: .25 });
  B.kw(w('өлтіру', 57.3) - .05, 'ӨЛТІРУ МҮМКІН ЕМЕС', 1.6, { col: '#ff2a2a', size: 150 }); B.glitch(w('өлтіру', 57.3), .35);
  s(w('Ал', 59.0), 'pages', { ks: ['h_00', 'h_06', 'h_03', 'h_12'] }, { tr: 'page', trd: .4 });
  // teasers 1–2 s each
  s(w('Ғарыштың', 62.4) - .1, 'energy', { k: 's_capuniv', col: '#e6f2ff', set: 'space', h: .8 }, { tr: 'flash', trd: .15 });
  s(w('Жұлдыздан', 64.9) - .1, 'energy', { k: 'b_carol', col: '#ffb03a', set: 'space', h: .82 }, { tr: 'flash', trd: .15 });
  s(w('Бір', 67.0) - .1, 'energy', { k: 'i_gauntlet', col: '#ff3a8a', set: 'space', h: .62, fy: .86, r0: 60, r1: 200 }, { tr: 'flash', trd: .15 });
  B.sfx(w('шертумен', 67.5) + .2, 'ШАРТ!', { col: '#ffd23a', x: W * .7 });
  s(w('Өлген', 69.5) - .1, 'planet', { dead: 1, fx: 'life', r: 380 }, { tr: 'flash', trd: .15 });
  s(w('патша', 71.4) - .2, 'pup', { k: 't_king', set: 'deadearth', act: 'push', h: .86, rim: '#9fd0ff', aura: '#6ab0ff' }, { tr: 'cut' });
  B.flash(w('патша', 71.4), { d: .2, col: '#cfe6ff' });
  // "the strongest, the most dangerous, the most limitless"
  s(w('Бүгін', 71.9) + .3, 'montage', { ks: ['h_06', 's_01', 'b_06', 'i_09', 't_00', 'w_07'] }, { tr: 'glitch', trd: .2 });
  s(w('ең', 74.5), 'kwbg', { k: 'h_12', col: '#ff3a2a', set: 'red' }, { tr: 'cut' });
  B.kw(w('күшті', 74.8) - .2, 'ЕҢ КҮШТІ', .85, { col: '#ffd23a' });
  s(w('ең', 75.5), 'kwbg', { k: 'i_thanos', col: '#ff2a2a', set: 'red', v: 2 }, { tr: 'glitch', trd: .15 });
  B.kw(w('қауіпті', 75.8) - .2, 'ЕҢ ҚАУІПТІ', .9, { col: '#ff2a2a' });
  s(w('ең', 77.0), 'kwbg', { k: 't_galactus', col: '#b04aff', set: 'space', v: 3 }, { tr: 'glitch', trd: .15 });
  B.kw(w('шексіз', 77.3) - .2, 'ЕҢ ШЕКСІЗ', 1.1, { col: '#c070ff' });
  // the last one: only a red silhouette
  s(w('соңғысы', 79.6) - .2, 'silhouetteRed', { k: 'w_17', z0: 1, z1: 1.1 }, { tr: 'dip', trd: .35, look: { vig: .75 } });
  s(w('Соңына', 83.5) - .1, 'silhouetteRed', { k: 'w_17', z0: 1.15, z1: 1.3, eyes: .5, v: 2 }, { tr: 'zoom', trd: .2, look: { vig: .8 } });
  // БАСТАДЫҚ -> riser + hit -> main title (A2 adds 1.0 s)
  s(w('Бастадық', 85.3) + .55, 'title', {}, { tr: 'shatter', trd: .35 });
  B.shake(w('Бастадық', 85.3) + .55, 30, .6); B.flash(w('Бастадық', 85.3) + .55, { d: .2, col: '#ff2a2a' });
  B.nocap(w('Бастадық', 85.3) + .5, 87.6);
};
