// tl_iron.js — №4 ТЕМІР АДАМ — ШЕКСІЗДІК ТАСТАРЫМЕН ШЕРТУ 541.1 – 705.4. Red-gold + HUD. Signature: hex wipe / repulsor flash.
TL.iron = B => {
  const s = B.s, Au = '#ffd27a';
  B.sec(542.2, 'iron', 'iron');
  B.hi(['тони', 'старк', 'ақыл', 'сауыт', '1963', '2008', '2019', 'титан', 'танос', 'стрэндж', 'тастар', 'нанобөлшектері', 'темір', 'шексіздік', 'алты'],
       ['жарқыншақ', 'жүрегіне', 'жеңілді', 'күлге', 'шертеді', 'шерту', 'тоқтады', 'соңғы', 'құдайлардың']);
  s(w('Төртінші', 542.5) - .2, 'cover', { num: '№4', title: 'ТЕМІР АДАМ', k: 'i_06', year: 1963, col: '#7a1010', inside: 'i_tos39' }, { tr: 'flash', trd: .25 });
  B.nocap(542.1, w('Тони', 547.0));
  s(w('Тони', 547.0), 'hud', { k: 'i_14', z0: 1, z1: 1.05 }, { tr: 'hex', trd: .4 });
  [['ақыл', 549.6, 'АҚЫЛ'], ['сауыт', 550.9, 'САУЫТ'], ['мінез', 552.9, 'МІНЕЗ']].forEach(([wd, h, txt], i) => B.f(w(wd, h), 'label', { txt: '✓ ' + txt, d: 1.0, size: 90, y: H * (.3 + i * .18), x: W * .25, col: Au }));
  B.f(w('тек', 549.4), 'label', { txt: 'СУПЕРКҮШ: 0', d: 1.2, size: 80, y: H * .82, x: W * .72, col: '#ff3a3a' });
  s(w('сауыт', 550.9) - .1, 'pup', { k: 'i_06', set: 'lab', act: 'push', h: .84, rim: Au, x: .62 }, { tr: 'repulsor', trd: .2 });
  // 1963: the cave
  s(w('1963', 553.1) - .1, 'kwbg', { k: 'i_06', col: '#ff3a2a', set: 'cave' }, { tr: 'glitch', trd: .2 });
  B.kw(w('1963', 553.1) + .1, '1963', .9, { col: Au, size: 260 });
  B.hud(w('Миллиардер', 555.5), 705.2, { name: 'ТЕМІР АДАМ · ТОНИ СТАРК', year: 1963, src: 'TALES OF SUSPENSE #39', col: '#ff4a3a', power: .9 });
  s(w('Миллиардер', 555.5), 'img', { k: 'i_01', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('тұтқынға', 557.7) - .1, 'cave', {}, { tr: 'dip', trd: .25 });
  s(w('Кеудесінде', 559.1), 'chest', { z0: 1, z1: 1.3 }, { tr: 'zoom', trd: .25 });
  s(w('жүрегіне', 563.6) - .2, 'chest', { z0: 1.3, z1: 1.7, warn: 1, speed: 1.2, v: 2 }, { tr: 'cut' });
  s(w('Уақыт', 565.8), 'ecg', {}, { tr: 'cut' });
  s(w('Тұтқынға', 566.8), 'img', { k: 'i_05', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Тони', 569.5), 'cave', { v: 2 }, { tr: 'cut' });
  s(w('қалдық-құтыдан', 571.5) - .2, 'blueprint', { k: 'i_06' }, { tr: 'hex', trd: .3 });
  s(w('сауыт', 574.0) - .3, 'img', { k: 'i_08', z0: 1, z1: 1.05 }, { tr: 'cut' });
  // ДҮҢК ×3 (narrator's own beats; real anvil hits laid on top in the mix)
  [575.1, 576.3, 577.3].forEach((h, i) => { const t = w('Дүңк', h); s(t - .04, 'cave', { weld: 1, v: 10 + i }, { tr: 'cut' }); B.sfx(t + .02, 'ДҮҢК!', { col: Au, x: W * (.35 + i * .15), y: H * (.4 + (i % 2) * .15), shake: 26 }); B.flash(t, { d: .1, col: '#ffe8c0', a: .6 }); });
  s(w('Темір', 578.1) - .05, 'cave', { k: 'i_06', burst: .1, h: .86 }, { tr: 'flash', trd: .12 });
  B.sfx(w('бұзып', 579.7), 'ГҮРС!', { col: '#ff4a2a', shake: 36, size: 260 });
  s(w('шығады', 580.0) + .4, 'idcard', { k: 'i_06', name: 'ТЕМІР АДАМ', year: '1963', src: 'ТЕХНОЛОГИЯ', stamp: 'ЕҢ МЫҚТЫ' }, { tr: 'hex', trd: .3 });
  B.nocap(w('шығады', 580.0) + .35, w('2008', 582.0));
  // 2008: the film
  s(w('2008', 582.0) - .05, 'split', { L: 'i_06', R: 'i_tony_mcu', ll: '1963 · КОМИКС', rl: '2008 · КИНО', crackT: 2.0 }, { tr: 'glitch', trd: .2 });
  B.kw(w('2008', 582.0), '2008', .8, { col: Au, size: 200, y: H * .3 });
  s(w('Бүгінгі', 584.6), 'img', { k: 'i_23', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('сол', 587.1), 'img', { k: 'i_22', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Фильмнің', 589.1), 'press', { k: 'i_14' }, { tr: 'repulsor', trd: .2 });
  s(w('Тони', 591.2), 'press', { k: 'i_14', v: 2 }, { tr: 'cut' });
  B.kw(w('Мен', 593.1), 'МЕН — ТЕМІР АДАММЫН', 1.6, { col: Au, size: 120 });
  s(w('Осы', 595.3), 'img', { k: 'i_tos39', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Бірақ', 598.7), 'pup', { k: 'i_tony_mcu', set: 'space', act: 'push', h: .9, rim: Au, aura: '#b04aff' }, { tr: 'hex', trd: .3 });
  s(w('бүкіл', 600.9) - .1, 'img', { k: 'i_17', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('ең', 602.0) - .05, 'pup', { k: 'i_tony_mcu', set: 'space', act: 'push', h: .9, rim: Au, aura: '#ffd27a', x: .4, v: 2 }, { tr: 'repulsor', trd: .2 });
  B.kw(w('күшті', 602.3), 'ЕҢ КҮШТІ', 1.0, { col: Au, size: 170, y: H * .75 });
  // 2019: Endgame
  s(w('2019', 604.5) - .1, 'kwbg', { k: 'i_thanos', col: '#b04aff', set: 'battle' }, { tr: 'glitch', trd: .2 });
  B.kw(w('2019', 604.5) + .1, '2019', .9, { col: Au, size: 260 });
  s(w('Финал', 606.8) - .3, 'img', { k: 'i_15', z0: 1, z1: 1.04 }, { tr: 'cut' });
  s(w('Соңғы', 608.2), 'dust', { army: 1, set: 'battle' }, { tr: 'cut' });
  s(w('Бес', 609.3), 'titan', {}, { tr: 'flash', trd: .2 });
  s(w('Тони', 611.6), 'titan', { k: 'i_thanos', h: .78, x: .4, v: 2 }, { tr: 'cut' });
  s(w('Жеңілді', 613.8) - .1, 'img', { k: 'i_14', z0: 1.03, z1: 1.08, v: 3 }, { tr: 'redflash', trd: .15 });
  B.sfx(w('жаралап', 615.0), 'ТАРС!', { col: '#ff3a3a', shake: 30 });
  s(w('Сол', 617.1), 'dust', { set: 'night' }, { tr: 'dip', trd: .3 });
  s(w('Тони', 620.3), 'hud', { k: 'i_14', z0: 1.04, z1: 1.1, v: 2 }, { tr: 'cut', look: { vig: .7 } });
  s(w('Танос', 624.6), 'gauntlet', { light: .2 }, { tr: 'hex', trd: .3 });
  s(w('Батырлардың', 628.1), 'img', { k: 'i_16', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Аспаннан', 630.1), 'ship', { mode: 'attack' }, { tr: 'cut' });
  s(w('Жерде', 632.1), 'dust', { army: 1, set: 'battle', v: 2 }, { tr: 'cut' });
  // Doctor Strange: one future
  s(w('Доктор', 634.4), 'pup', { k: 'i_strange', set: 'space', act: 'push', h: .86, rim: '#3aff6a', aura: '#3aff6a' }, { tr: 'mandala', trd: .35 });
  s(w('миллионнан', 636.6) - .2, 'futures', { win: 2.0 }, { tr: 'cut' });
  s(w('Ол', 641.3), 'finger', {}, { tr: 'dip', trd: .2 });
  s(w('Тони', 643.9), 'img', { k: 'i_14', z0: 1.05, z1: 1.12, v: 4 }, { tr: 'cut' });
  s(w('Таносқа', 645.6), 'pup', { k: 'i_tony_mcu', set: 'battle', act: 'push', h: .9, rim: Au, v: 2 }, { tr: 'whip', trd: .2 });
  s(w('Соққы', 646.8) - .05, 'pup', { k: 'i_thanos', set: 'battle', act: 'slam', h: .78, rim: '#b04aff' }, { tr: 'flash', trd: .1 });
  B.sfx(w('Соққы', 646.8), 'ТАРС!', { col: '#ffd23a', shake: 34 }); B.sfx(w('лақтырады', 648.9) - .2, 'ГҮРС!', { col: '#ff3a3a', x: W * .3, shake: 30 });
  s(w('Бірақ', 649.3), 'gauntlet', { nano: 1 }, { tr: 'cut' });
  s(w('тастарды', 651.8) - .2, 'gauntlet', { nano: 1, out: 1, v: 2 }, { tr: 'cut' });
  s(w('Танос', 654.7), 'img', { k: 'i_11', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Шертеді', 656.8) - .1, 'img', { k: 'i_09', z0: 1, z1: 1.04 }, { tr: 'cut' });
  B.sfx(w('Шертеді', 656.8) + .3, 'ШАРТ!', { col: '#ffd23a', shake: 20 });
  s(w('Ештеңе', 658.0), 'pup', { k: 'i_thanos', set: 'battle', act: 'push', h: .78, rim: '#b04aff', v: 2 }, { tr: 'cut', look: { vig: .7 } });
  s(w('Бұрылады', 659.1) - .1, 'gauntlet', { light: 0, v: 3 }, { tr: 'flash', trd: .15 });
  s(w('Тонидің', 661.2) - .3, 'pup', { k: 'i_tony_mcu', set: 'battle', act: 'push', h: .9, aura: '#ffb0ff', rim: Au, v: 3 }, { tr: 'cut' });
  s(w('Алты', 663.4), 'hud', { k: 'i_14', alert: 1, z0: 1.05, z1: 1.12, v: 5 }, { tr: 'glitch', trd: .2 });
  B.glitch(w('жағып', 665.4), .4, .6);
  s(w('Қарапайым', 666.1), 'chest', { reactor: 1, z0: 1.2, z1: 1.4, v: 3 }, { tr: 'cut' });
  s(w('Тони', 668.7), 'img', { k: 'i_14', z0: 1.08, z1: 1.14, v: 6 }, { tr: 'cut' });
  s(w('Ол', 669.9), 'img', { k: 'i_thanos', z0: 1, z1: 1.06 }, { tr: 'cut', look: { vig: .75 } });
  // A6 silence -> «Мен — Темір адаммын»
  s(w('айтады', 672.5) + .35, 'img', { k: 'i_14', z0: 1.1, z1: 1.18, v: 7 }, { tr: 'dip', trd: .4, look: { vig: .8 } });
  B.kw(w('Мен', 672.9) - .05, 'МЕН — ТЕМІР АДАММЫН', 2.4, { col: Au, size: 120, per: .35 });
  s(w('Он', 675.0), 'press', { k: 'i_14', v: 3 }, { tr: 'flash', trd: .2 });
  s(w('Енді', 678.2), 'gauntlet', { light: 0, v: 4 }, { tr: 'cut' });
  const snap = w('Шерту', 680.8);
  s(snap, 'white', {}, { tr: 'flash', trd: .08 });
  B.sfx(snap + .15, 'ШАРТ!', { col: '#ffd23a', size: 280, shake: 40 });
  B.f(snap + .9, 'flash', { d: 1.0, col: '#ffffff', hold: .3 });
  // the army turns to dust
  s(w('Таностың', 682.2) - .3, 'dust', { army: 1, set: 'battle', v: 3 }, { tr: 'fade', trd: .6 });
  s(w('Соңынан', 686.6), 'dust', { k: 'i_thanos', set: 'battle' }, { tr: 'cut' });
  s(w('Соғыс', 688.3), 'reactor', { off: 1.2 }, { tr: 'dip', trd: .3 });
  s(w('Бұл', 692.0), 'img', { k: 'i_14', z0: 1.02, z1: 1.06, v: 8 }, { tr: 'dip', trd: .4, look: { vig: .75 } });
  s(w('Және', 694.5), 'pup', { k: 'i_tony_mcu', set: 'battle', act: 'push', h: .9, tint: '#304050', tintA: .4, v: 4 }, { tr: 'fade', trd: .5 });
  s(w('Тони', 696.9) - .1, 'meter', { lvl: 3, k: 'i_tony_mcu', fillT: 1.1 }, { tr: 'hex', trd: .3 });
  B.nocap(w('Тони', 696.9) - .15, w('Бірақ', 699.3));
  s(w('Бірақ', 699.3), 'gauntlet', { light: 0, v: 5 }, { tr: 'cut' });
  s(w('құдайлардың', 701.1) - .1, 'pup', { k: 'i_tony_mcu', set: 'space', act: 'push', h: .9, aura: '#ffb0ff', rim: Au, v: 5 }, { tr: 'flash', trd: .15 });
  s(w('Ал', 703.5), 'portal', { c1: '#ff4a3a', c2: '#6ab0ff', k: 'i_tony_mcu' }, { tr: 'zoom', trd: .3 });
};
