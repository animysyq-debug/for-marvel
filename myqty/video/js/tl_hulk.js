Object.assign(SAFE2, { h_00: [0, 0, .87, 1], h_01: [0, 0, .87, 1], h_immortal50: [0, .13, 1, 1], s_af15: [0, 0, .86, 1] }); // comics-code / MC boxes and logo cut away
// tl_hulk.js — №1 МӘҢГІ ХАЛК 87.1 – 237.4. Gamma green; desert -> space -> hell. Signature: gamma shockwave + ground crack.
TL.hulk = B => {
  const s = B.s, G = '#7dff3a';
  B.sec(87.6, 'hulk', 'hulk');
  B.hi(['халк', 'бэннер', 'гамма', 'сұр', 'жасыл', 'жасылға', '2007', '2018', 'мәңгі', 'есік', 'әлемді', 'қиратушы', 'тамыр', 'сүйек', 'бұлшық', 'ақылды', 'суық', 'есептеулі', 'үлкен', 'ашулы'],
       ['жарқ', 'тоқтатуға', 'жарылып', 'төменгі', 'қараңғы', 'жеңіп', 'ғарыштың']);
  // cover -> freeze -> origin panels -> id card
  s(w('Бірінші', 87.6) - .1, 'cover', { num: '№1', title: 'МӘҢГІ ХАЛК', k: 'h_12', year: 2018, col: '#14501c', inside: 'h_06' }, { tr: 'shatter', trd: .4 });
  B.nocap(87.4, w('Бірақ', 90.6));
  s(w('Бірақ', 90.6), 'freeze', { k: 'h_00' }, { tr: 'gamma', trd: .35 });
  B.flash(w('Бірақ', 90.6), { d: .2, col: '#e8ffd0' });
  s(w('шықты', 92.5) + .2, 'montage', { ks: ['h_02c', 'h_03', 'h_05', 'h_04'] }, { tr: 'page', trd: .25 });
  s(w('1962', 93.8) - .05, 'idcard', { k: 'h_02c', name: 'ХАЛК', year: '1962', src: 'ГАММА', stamp: 'МӘҢГІ' }, { tr: 'glitch', trd: .25 });
  B.glitch(w('1962', 93.8) - .05, .3); B.nocap(w('1962', 93.8) - .1, w('Шөл', 95.7));
  B.hud(w('Шөл', 95.7), 237.8, { name: 'ХАЛК', year: 1962, src: 'THE INCREDIBLE HULK #1', col: G, power: .78 });
  // 1962 desert test
  s(w('Шөл', 95.7), 'desert', { view: 'wide' }, { tr: 'gamma', trd: .4 });
  B.f(w('Шөл', 95.7) + .2, 'label', { txt: '1962 · НЬЮ-МЕКСИКО', d: 2.2 });
  s(w('Ғалым', 96.6), 'img', { k: 'h_08', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('ойлап', 98.3), 'desert', { view: 'jeep', v: 2 }, { tr: 'whip', trd: .25 });
  s(w('қаруды', 99.4), 'desert', { view: 'bomb' }, { tr: 'cut' });
  s(w('гамма-бомбаны', 100.2) + .5, 'desert', { view: 'bomb', v: 5 }, { tr: 'zoom', trd: .2 });
  s(w('Санау', 102.3), 'desert', { view: 'board', n: 10 }, { tr: 'cut' });
  [['Он', 104.2, 10, 'board'], ['тоғыз', 105.2, 9, 'bomb'], ['сегіз', 106.1, 8, 'board']].forEach(([wd, h, n, v], i) => {
    const t = w(wd, h); s(t - .04, 'desert', { view: v, n, v: 10 + i }, { tr: 'cut' }); B.kw(t, String(n), .8, { col: '#ff2a2a', size: 300 }); B.shake(t, 14, .3); });
  s(w('Сол', 107.0), 'desert', { view: 'binoc' }, { tr: 'iris', trd: .3 });
  s(w('жас', 109.4) - .2, 'pup', { k: 'h_rick', set: 'desert', act: 'push', h: .8, rim: '#ffcf8a' }, { tr: 'cut' });
  s(w('Ойланбастан', 110.4), 'desert', { view: 'run' }, { tr: 'whip', trd: .2 });
  s(w('Жігітті', 111.8), 'desert', { view: 'run', v: 3 }, { tr: 'cut' });
  s(w('итеріп', 113.9) - .3, 'img', { k: 'h_03', z0: 1, z1: 1.05 }, { tr: 'panel', trd: .3 });
  s(w('Ал', 116.2), 'desert', { view: 'wide', v: 4 }, { tr: 'cut' });
  s(w('үлгермейді', 118.8) - .6, 'energy', { col: '#eaffd0', set: 'desert', r0: 40, r1: 700 }, { tr: 'cut' });
  const jarq = w('Жарқ', 119.8);
  s(jarq, 'white', {}, { tr: 'flash', trd: .1 });
  B.sfx(jarq + .05, 'ЖАРҚ!', { col: '#9dff5a', size: 300, shake: 34 }); B.f(jarq + .4, 'chroma', { amt: 18, d: .5 });
  s(w('Гамма-сәуле', 121.2) - .1, 'veins', { g: 1 }, { tr: 'gamma', trd: .3 });
  s(w('Бэннердің', 122.2), 'panels', { k: 'h_03', rects: [[.66, 0, 1, 1], [.68, .05, .98, .9]] }, { tr: 'cut' });
  s(w('тесіп', 123.5) - .2, 'veins', { g: 1, v: 6 }, { tr: 'zoom', trd: .2 });
  // the first night: grey Hulk
  s(w('Сол', 124.8), 'img', { k: 'h_05', z0: 1, z1: 1.05 }, { tr: 'dip', trd: .3 });
  s(w('басқа', 127.2), 'pup', { k: 'h_02c', set: 'night', act: 'rise', h: .82, rim: '#9fb0c0' }, { tr: 'cut' });
  [['Үлкен', 129.8, 'ҮЛКЕН.'], ['Ашулы', 130.5, 'АШУЛЫ.'], ['Тоқтатуға', 131.2, 'ТОҚТАТУҒА БОЛМАЙТЫН.']].forEach(([wd, h, txt], i) => {
    const t = w(wd, h); s(t - .05, 'kwbg', { k: ['h_02c', 'h_11', 'h_12'][i], col: G, set: 'gamma', v: i }, { tr: 'zoom', trd: .15 }); B.kw(t, txt, i === 2 ? 1.3 : .7, { col: i === 2 ? '#ff2a2a' : '#ffd23a', size: i === 2 ? 120 : 190 }); });
  // fun fact: the first Hulk was grey
  s(w('Тағы', 132.8), 'img', { k: 'h_00', z0: 1, z1: 1.06 }, { tr: 'page', trd: .4 });
  B.f(w('Тағы', 132.8) + .3, 'label', { txt: 'ҚЫЗЫҚ ДЕРЕК', d: 2.0 });
  s(w('комиксте', 134.8), 'img', { k: 'h_02c', z0: 1.02, z1: 1.08 }, { tr: 'cut' });
  s(w('Бірақ', 137.5), 'press', {}, { tr: 'page', trd: .35 });
  s(w('бірқалыпты', 139.3), 'press', { green: 1, v: 2 }, { tr: 'cut' });
  s(w('Сондықтан', 140.7), 'img', { k: 'h_01', z0: 1, z1: 1.06 }, { tr: 'benday', trd: .45 });
  s(w('Біз', 143.9) - .1, 'split', { L: 'h_02c', R: 'h_11', ll: '1962 · СҰР', rl: '1962 · ЖАСЫЛ', crackT: 1.7 }, { tr: 'benday', trd: .4 });
  // rage = power
  s(w('Халктың', 146.6), 'pup', { k: 'h_11', set: 'gamma', act: 'push', h: .62 }, { tr: 'gamma', trd: .3 });
  s(w('күші', 148.4), 'pup', { k: 'h_11', set: 'gamma', act: 'pull', h: .9, aura: G, v: 2 }, { tr: 'zoom', trd: .15 });
  s(w('белгілі', 149.9) - .2, 'img', { k: 'h_10', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Бірақ', 151.5), 'img', { k: 'h_13', z0: 1, z1: 1.05 }, { tr: 'gamma', trd: .3 });
  s(w('2007', 154.2) - .1, 'kwbg', { k: 'h_wwh1', col: '#ff3a2a', set: 'red' }, { tr: 'glitch', trd: .2 });
  B.kw(w('2007', 154.2), '2007', 1.0, { col: '#ffd23a', size: 260 });
  s(w('Халкты', 155.3), 'ship', { mode: 'launch' }, { tr: 'whip', trd: .25 });
  s(w('ғарышқа', 156.1) + .2, 'ship', { mode: 'fly', neb: '#3aff6a', glow: '#9dff5a' }, { tr: 'cut' });
  s(w('Ол', 157.6), 'meteor', {}, { tr: 'cut' });
  const land = w('ашулы', 159.7) - .3; B.flash(land, { d: .2, col: '#e8ffd0' }); B.sfx(land, 'ГҮРС!', { col: '#9dff5a', size: 260, shake: 36 });
  s(w('Оны', 160.0), 'pup', { k: 'h_wwh1', set: 'gamma', act: 'slam', h: .86, aura: G, rim: '#d0ff9a' }, { tr: 'gamma', trd: .3 });
  s(w('Аяғын', 162.6), 'crack', { k: 'h_wwh1' }, { tr: 'cut' });
  B.sfx(w('басқан', 163.0) + .1, 'ДҮҢК!', { col: '#ffd23a', y: H * .35, shake: 40 });
  s(w('Ғалымдар', 164.7), 'monitors', {}, { tr: 'gamma', trd: .3 });
  s(w('планетаның', 167.0) - .2, 'planet', { fx: 'crack', r: 360 }, { tr: 'zoom', trd: .2 });
  s(w('кетуі', 169.1) - .3, 'planet', { fx: 'crack', r: 420, z: 1.3, v: 2 }, { tr: 'cut' });
  B.shake(w('кетуі', 169.1), 18, .6);
  // 2018 — the Immortal Hulk
  s(w('Бірақ', 170.2), 'pup', { k: 'h_12', set: 'hell', act: 'rise', h: .82, rim: '#9dff5a' }, { tr: 'dip', trd: .3 });
  s(w('2018', 173.2) - .1, 'kwbg', { k: 'h_12', col: G, set: 'hell', v: 4 }, { tr: 'glitch', trd: .2 });
  B.kw(w('2018', 173.2), '2018', .9, { col: '#ffd23a', size: 260 });
  B.kw(w('Мәңгі', 175.1) - .05, 'МӘҢГІ ХАЛК', 1.4, { col: G, size: 190 }); B.glitch(w('Мәңгі', 175.1), .3);
  s(w('Бұл', 176.6), 'img', { k: 'h_07', z0: 1, z1: 1.04 }, { tr: 'cut', look: { vig: .7 } });
  s(w('жымиып', 180.1) - 1.2, 'img', { k: 'h_08', z0: 1, z1: 1.04 }, { tr: 'dip', trd: .3, look: { vig: .7 } });
  [['Ақылды', 181.1, 'h_07', 'АҚЫЛДЫ.'], ['Суық', 182.1, 'h_08', 'СУЫҚ.'], ['Есептеулі', 182.9, 'h_06', 'ЕСЕПТЕУЛІ.']].forEach(([wd, h, k, txt], i) => {
    const t = w(wd, h); s(t - .05, 'img', { k, z0: 1.04, z1: 1.1, v: 20 + i }, { tr: 'zoom', trd: .12 }); B.kw(t, txt, .75, { col: '#9dff5a', size: 170, y: H * .82 }); });
  // torn apart, comes back at midnight
  s(w('Оны', 183.8), 'img', { k: 'h_10', z0: 1, z1: 1.05 }, { tr: 'gamma', trd: .3 });
  B.sfx(w('жарып', 185.5), 'ГҮРС!', { col: '#ffd23a', shake: 30 });
  s(w('Бөлшектеп', 186.2), 'img', { k: 'h_19', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Тіпті', 189.0), 'img', { k: 'h_20', z0: 1, z1: 1.05 }, { tr: 'cut', look: { vig: .75 } });
  s(w('Түн', 191.1), 'clock', { m0: 59.6, adv: .4, z0: 1.1, z1: 1.2, v: 30 }, { tr: 'dip', trd: .3 });
  s(w('бөлшектер', 192.3), 'parts', { k: 'h_12' }, { tr: 'cut' });
  [['Тамыр', 194.5, 'veins', { g: 1, v: 31 }], ['Сүйек', 195.7, 'img', { k: 'h_14', z0: 1.02, z1: 1.08, v: 32 }], ['Бұлшық', 196.2, 'veins', { g: 1, col: '#ff3a3a', v: 33 }]].forEach(([wd, h, ty, a]) => {
    const t = w(wd, h); s(t - .05, ty, a, { tr: 'zoom', trd: .12 }); B.shake(t, 8, .2); });
  s(w('Халк', 197.4) - .1, 'pup', { k: 'h_12', set: 'hell', act: 'rise', h: .86, aura: G, rim: '#d0ff9a', v: 34 }, { tr: 'flash', trd: .15 });
  B.sfx(w('тұрды', 198.6), 'ДҮҢК!', { col: '#9dff5a', shake: 30 });
  // the Green Door and the Below-Place
  s(w('Неге', 200.2), 'door', {}, { tr: 'dip', trd: .35 });
  s(w('Жасыл', 203.7) - .2, 'img', { k: 'h_15', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Есіктің', 205.1) + .4, 'door', { open: 1, z1: 1.8, v: 2 }, { tr: 'cut' });
  s(w('Төменгі', 207.1), 'abyss', {}, { tr: 'zoom', trd: .3 });
  s(w('бүкіл', 209.5), 'abyss', { k: 'h_21', v: 2 }, { tr: 'cut' });
  s(w('қараңғы', 210.7) - .1, 'abyss', { eye: 1, v: 3 }, { tr: 'cut' });
  s(w('Сол', 212.4), 'energy', { k: 'h_12', col: '#3aff4a', set: 'hell', h: .8 }, { tr: 'gamma', trd: .3 });
  s(w('тірілтіп', 214.4) - .2, 'img', { k: 'h_18', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Мәңгі', 215.8), 'img', { k: 'h_immortal50', z0: 1, z1: 1.05 }, { tr: 'panel', trd: .3 });
  s(w('бетпе-бет', 219.1) - .4, 'img', { k: 'h_20', z0: 1.02, z1: 1.08, v: 40 }, { tr: 'gamma', trd: .25 });
  B.sfx(w('бетпе-бет', 219.1) + .3, 'ГҮРС!', { col: '#ff3a2a', shake: 30 });
  s(w('Әлемнің', 220.2), 'img', { k: 'h_21', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('тереңдігінде', 222.6) - .2, 'abyss', { eye: 1, v: 5 }, { tr: 'zoom', trd: .2 });
  s(w('Және', 223.4), 'img', { k: 'h_22', z0: 1, z1: 1.06 }, { tr: 'flash', trd: .2 });
  // power level: ҒАЛАМ
  s(w('шықты', 224.9) + .35, 'meter', { lvl: 3, k: 'h_12', fillT: 1.0 }, { tr: 'gamma', trd: .3 });
  B.f(w('шықты', 224.9) + 1.35, 'shake', { amp: 20, sd: .4 }); B.nocap(w('шықты', 224.9) + .3, w('Халк', 226.6) - .1);
  // bridge to Spider-Man: portal green -> white space
  s(w('Ал', 228.4), 'pup', { k: 'h_11', set: 'gamma', act: 'push', h: .84, v: 50, rim: '#9dff5a' }, { tr: 'cut' });
  s(w('ешқашан', 229.8), 'pup', { k: 's_peter', set: 'night', act: 'push', h: .8, rim: '#bcd0ff' }, { tr: 'gamma', trd: .3, pal: 'spider' });
  s(w('көршінің', 232.2), 'pup', { k: 's_peter', set: 'night', act: 'pull', h: .9, x: .42, v: 2, rim: '#bcd0ff' }, { tr: 'cut', pal: 'spider' });
  s(w('бір', 234.1), 'comet', {}, { tr: 'whip', trd: .25, pal: 'spider' });
  s(w('ғарыштың', 235.2) - .1, 'portal', { c1: G, c2: '#e6f2ff', k: 's_capuniv' }, { tr: 'zoom', trd: .3 });
};
