// tl_spider.js — №2 ҒАРЫШТЫҚ ӨРМЕКШІ АДАМ 237.4 – 394.5. White-cosmic + deep blue NYC night. Signature: web-pull / white flash.
Object.assign(SAFE2, { // 1989 covers: cut the publisher corner box (top-left) and the barcode block
  s_07: [.16, .17, 1, .9], s_08: [.16, .17, 1, .9], s_09: [.16, .16, 1, .9], s_10: [.16, .1, 1, .86], s_asm327: [.16, .17, 1, .9], s_asm329: [.16, .17, 1, .9],
  s_spec158: [.16, .17, 1, .9], s_spec160: [.16, .17, 1, .9], s_web59: [.16, .17, 1, .9] });
TL.spider = B => {
  const s = B.s, Wc = '#e6f2ff';
  B.sec(238.4, 'spider', 'spider');
  B.hi(['питер', 'паркер', 'өрмекші', 'бен', '1989', 'әлемдік', 'күш', 'ақ-қара', 'магнето', 'титания', 'халктың', 'үш-сентинель', 'локи', 'соққы', 'ғарыштық'],
       ['шағады', 'өлтіреді', 'жауапкершілік', 'жарқыл', 'жою', 'күл-талқан', 'уақытша']);
  s(w('Екінші', 238.6) - .15, 'cover', { num: '№2', title: 'ҒАРЫШТЫҚ ӨРМЕКШІ АДАМ', k: 's_capuniv', year: 1989, col: '#1a2a6a', inside: 's_spec158' }, { tr: 'flash', trd: .25 });
  B.nocap(238.3, w('Питер', 241.0));
  s(w('Питер', 241.0), 'dossier', { k: 's_peter', name: 'ПИТЕР ПАРКЕР', lines: ['СТУДЕНТ · ФОТОГРАФ', 'НЬЮ-ЙОРК, КУИНС', '1962'], set: 'night' }, { tr: 'page', trd: .4 });
  s(w('Ол', 242.5), 'img', { k: 's_00', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('ақшасы', 243.8), 'img', { k: 's_02', z0: 1, z1: 1.05 }, { tr: 'panel', trd: .25 });
  s(w('бәріне', 245.2), 'img', { k: 's_05', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Оның', 246.6), 'pup', { k: 's_peter', set: 'night', act: 'push', h: .8, rim: '#cfe6ff' }, { tr: 'whip', trd: .25 });
  s(w('көлікті', 248.0) - .1, 'img', { k: 's_03', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('ғимаратқа', 249.2) - .1, 'img', { k: 's_14', z0: 1, z1: 1.05 }, { tr: 'whip', trd: .2 });
  // origin (freeze -> exhibition -> bite -> powers -> card)
  s(w('тарихын', 251.3) - .2, 'freeze', { k: 's_af15' }, { tr: 'flash', trd: .15 });
  s(w('Ғылыми', 254.1) - .1, 'expo', {}, { tr: 'page', trd: .3 });
  s(w('Радиация', 255.5), 'expo', { spider: 1 }, { tr: 'cut' });
  s(w('Питердің', 258.3), 'img', { k: 's_01', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('шағады', 259.3) - .05, 'bite', {}, { tr: 'zoom', trd: .12 });
  B.sfx(w('шағады', 259.3) + .1, 'ШАРТ!', { col: '#ff3a3a', size: 160, x: W * .62, y: H * .45 });
  s(w('Келесі', 260.2), 'montage', { ks: ['s_14', 's_03', 's_04', 's_02'] }, { tr: 'page', trd: .25 });
  s(w('Қауіпті', 263.8), 'idcard', { k: 's_capuniv', name: 'ҒАРЫШТЫҚ ӨРМЕКШІ', year: '1989', src: 'ӘЛЕМДІК КҮШ', stamp: 'ЕҢ МЫҚТЫ' }, { tr: 'glitch', trd: .25 });
  B.glitch(w('Қауіпті', 263.8), .3); B.nocap(w('Қауіпті', 263.8) - .05, w('Бірақ', 266.1));
  B.hud(w('Бірақ', 266.1), 394.3, { name: 'ҒАРЫШТЫҚ ӨРМЕКШІ АДАМ', year: 1989, src: 'SPECTACULAR SPIDER-MAN #158', col: Wc, power: .55 });
  // Uncle Ben
  s(w('Бірақ', 266.1), 'img', { k: 's_af15', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Бір', 268.6), 'img', { k: 's_00', z0: 1.02, z1: 1.08, v: 2 }, { tr: 'cut' });
  s(w('ұрыны', 271.2) - .3, 'kwbg', { k: 's_peter', col: '#8aa0ff', set: 'night' }, { tr: 'cut' });
  B.kw(w('Менің', 272.5), 'МЕНІҢ ШАРУАМ ЕМЕС', 1.5, { col: '#ffd23a', size: 130 });
  s(w('Сол', 274.1), 'img', { k: 's_11', z0: 1, z1: 1.05 }, { tr: 'dip', trd: .3, look: { vig: .65 } });
  s(w('Бен', 275.9) - .3, 'pup', { k: 's_ben', set: 'night', act: 'push', h: .84, rim: '#ffcf8a' }, { tr: 'cut' });
  s(w('өлтіреді', 276.6), 'img', { k: 's_05', z0: 1.03, z1: 1.08, v: 3 }, { tr: 'ink', trd: .35 });
  s(w('Сол', 278.6), 'img', { k: 's_06', z0: 1, z1: 1.05 }, { tr: 'dip', trd: .3 });
  s(w('ұмытпайтын', 280.8), 'img', { k: 's_11', z0: 1.03, z1: 1.08, v: 2 }, { tr: 'cut' });
  s(w('үлкен', 282.6) - .1, 'kwbg', { k: 's_peter', col: '#3a6aff', set: 'night', v: 2 }, { tr: 'benday', trd: .3 });
  B.kw(w('үлкен', 282.6), 'ҮЛКЕН КҮШ —', 1.3, { col: '#ffd23a', size: 140, y: H * .42 });
  B.kw(w('үлкен', 284.0), 'ҮЛКЕН ЖАУАПКЕРШІЛІК', 2.2, { col: '#ff2a2a', size: 120, y: H * .6 });
  // 1989: the Uni-Power
  s(w('Бірақ', 286.5), 'kwbg', { k: 's_capuniv', col: Wc, set: 'space', v: 3 }, { tr: 'flash', trd: .2 });
  B.kw(w('1989', 288.9) - .3, '1989', 1.0, { col: '#ffffff', size: 260 });
  s(w('бәрі', 290.5), 'comet', {}, { tr: 'whip', trd: .25 });
  s(w('Ғарыштан', 293.2) - .1, 'comet', { v: 2 }, { tr: 'cut' });
  s(w('аталатын', 295.2) - .1, 'energy', { col: Wc, set: 'space', r0: 60, r1: 400 }, { tr: 'flash', trd: .15 });
  s(w('Ол', 296.6), 'img', { k: 's_10', z0: 1, z1: 1.05 }, { tr: 'page', trd: .3 });
  s(w('Ал', 299.3), 'img', { k: 's_spec158', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Питерді', 300.3), 'energy', { k: 's_peter', col: Wc, set: 'space', h: .78, r0: 100, r1: 700 }, { tr: 'zoom', trd: .2 });
  const fl = w('жарқыл', 303.4) - .3;
  s(fl, 'white', {}, { tr: 'flash', trd: .1 }); B.sfx(fl + .05, 'ЖАРҚ!', { col: '#9fd0ff', size: 300, shake: 34 });
  s(w('Костюм', 304.4) - .1, 'split', { L: 's_peter', R: 's_capuniv', ll: 'ӨРМЕКШІ АДАМ', rl: 'ҒАРЫШТЫҚ ӨРМЕКШІ', crackT: 2.6 }, { tr: 'flash', trd: .2 });
  // cosmic powers
  s(w('Енді', 308.6), 'xray', {}, { tr: 'zoom', trd: .25 });
  s(w('Қолынан', 310.7), 'beam', { k: 's_capuniv', col: Wc, at: .4 }, { tr: 'cut' });
  s(w('Бұрын', 312.3), 'img', { k: 's_03', z0: 1.02, z1: 1.07, v: 2 }, { tr: 'whip', trd: .2 });
  s(w('таудай', 315.5) - .2, 'img', { k: 's_spec160', z0: 1, z1: 1.06 }, { tr: 'cut' });
  B.sfx(w('лақтырады', 317.6) - .4, 'ГҮРС!', { col: '#ffd23a', shake: 30 });
  s(w('Ең', 318.3), 'pup', { k: 's_capuniv', set: 'night', act: 'float', h: .82, rim: Wc }, { tr: 'cut' });
  B.f(w('білмеді', 320.9) - .3, 'label', { txt: '???', d: 1.4, size: 200, col: '#ffd23a' });
  s(w('Өз', 321.7), 'img', { k: 's_spec158', z0: 1.02, z1: 1.07, v: 2 }, { tr: 'cut' });
  // villains, one after another
  s(w('Ал', 324.1), 'img', { k: 's_web59', z0: 1, z1: 1.05 }, { tr: 'page', trd: .3 });
  s(w('жіберіліп', 326.8) - .3, 'img', { k: 's_08', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Металды', 328.1) - .1, 'pup', { k: 's_magneto', set: 'space', act: 'slam', h: .84, rim: '#ff4a8a', aura: '#c040ff' }, { tr: 'panel', trd: .2 });
  s(w('Алып', 329.9) - .1, 'pup', { k: 's_titania', set: 'night', act: 'slam', h: .88, rim: '#ffb0d0' }, { tr: 'panel', trd: .2 });
  s(w('Тіпті', 331.3), 'img', { k: 's_09', z0: 1, z1: 1.05 }, { tr: 'panel', trd: .2 });
  s(w('Бұрынғы', 333.0), 'img', { k: 's_asm327', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Ал', 336.9), 'img', { k: 's_09', z0: 1.03, z1: 1.08, v: 2 }, { tr: 'whip', trd: .2 });
  B.sfx(w('бәріне', 337.9), 'ТАРС!', { col: '#ffd23a', x: W * .3 });
  s(w('бетпе-бет', 339.1) - .2, 'img', { k: 's_spec160', z0: 1.03, z1: 1.08, v: 2 }, { tr: 'cut' });
  B.sfx(w('берді', 339.8), 'ШАРТ!', { col: '#ff3a3a', x: W * .7 });
  // Tri-Sentinel over New York
  s(w('Сол', 340.7), 'nyc', {}, { tr: 'dip', trd: .3 });
  s(w('Үш-Сентинель', 343.1) - .2, 'nyc', { giant: 1 }, { tr: 'cut' });
  s(w('Локи', 345.1) - .1, 'img', { k: 's_asm329', z0: 1, z1: 1.05 }, { tr: 'flash', trd: .15 });
  s(w('роботты', 346.5), 'img', { k: 's_trisent', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Мақсаты', 348.3), 'nyc', { plant: 1 }, { tr: 'cut' });
  s(w('бүкіл', 351.0), 'nyc', { giant: 1, eye: 1, v: 2 }, { tr: 'zoom', trd: .2 });
  s(w('Оны', 353.0), 'img', { k: 's_trisent', z0: 1.03, z1: 1.08, v: 2 }, { tr: 'cut' });
  s(w('Ал', 355.6), 'pup', { k: 's_capuniv', set: 'night', act: 'rise', h: .72, rim: Wc, aura: Wc }, { tr: 'cut' });
  s(w('жалғыз', 358.7) - .3, 'beam', { k: 's_capuniv', target: 'robot', at: 9, h: .55, x: .2 }, { tr: 'cut' });
  [['Соққы', 359.7, 'ДҮҢК!', 's_asm329'], ['соққы', 361.0, 'ГҮРС!', 's_trisent']].forEach(([wd, h, txt, k], i) => {
    const t = w(wd, h); s(t - .05, 'img', { k, z0: 1.05, z1: 1.1, v: 10 + i }, { tr: 'flash', trd: .1 }); B.sfx(t + .05, txt, { col: i ? '#ff3a3a' : '#ffd23a', shake: 34 }); });
  s(w('Робот', 361.9), 'nyc', { giant: 1, v: 3 }, { tr: 'cut' });
  B.shake(w('Робот', 361.9) + .3, 14, .8);
  s(w('Сосын', 363.4), 'pup', { k: 's_capuniv', set: 'space', act: 'push', h: .86, rim: Wc, aura: Wc }, { tr: 'cut' });
  s(w('Ғарыштық', 365.2) - .1, 'beam', { k: 's_capuniv', target: 'robot', at: .25, h: .6, x: .2 }, { tr: 'zoom', trd: .15 });
  B.flash(w('алып', 367.5), { d: .3, col: '#ffffff' }); B.sfx(w('алып', 367.5), 'ЖАРҚ!', { col: '#9fd0ff', size: 260, shake: 40 });
  s(w('темір', 368.1), 'beam', { target: 'robot', at: -.6, v: 2 }, { tr: 'cut' });
  // the power leaves
  s(w('Бірақ', 370.7), 'nyc', { v: 5 }, { tr: 'dip', trd: .4 });
  s(w('Ол', 373.5), 'energy', { k: 's_peter', col: Wc, set: 'night', r0: 500, r1: 60, h: .8 }, { tr: 'cut' });
  s(w('Содан', 375.4), 'pup', { k: 's_peter', set: 'night', act: 'push', h: .78, rim: '#8aa0ff' }, { tr: 'cut' });
  s(w('Бір', 378.0), 'pup', { k: 's_capuniv', set: 'space', act: 'float', h: .82, rim: Wc, aura: Wc, v: 2 }, { tr: 'flash', trd: .15 });
  s(w('Бірақ', 380.5) - .1, 'split', { L: 's_capuniv', R: 's_peter', ll: 'ҚҰДАЙДАЙ', rl: 'КӘДІМГІ ПИТЕР', crackT: 1.8 }, { tr: 'cut' });
  s(w('Питер', 384.3) - .1, 'meter', { lvl: 1, k: 's_capuniv', fillT: .9 }, { tr: 'flash', trd: .2 });
  B.nocap(w('Питер', 384.3) - .15, w('Ал', 387.0) - .1);
  // bridge to Binary
  s(w('Ал', 387.0), 'img', { k: 'b_07', z0: 1, z1: 1.05 }, { tr: 'cut', pal: 'binary' });
  s(w('жоғалды', 389.4) - .3, 'photos', { ks: ['b_06', 'b_08', 'b_07'], gray: 1, fade: 1 }, { tr: 'cut', pal: 'binary' });
  s(w('мың', 391.9) - .3, 'portal', { c1: Wc, c2: '#ffb03a', k: 'b_carol' }, { tr: 'zoom', trd: .3 });
};
