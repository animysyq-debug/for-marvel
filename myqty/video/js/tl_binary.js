// tl_binary.js — №3 БИНАРИ — КАПИТАН МАРВЕЛ 394.5 – 541.1. Gold fire on deep-blue space. Signature: fire burn wipe / sun flare.
Object.assign(SAFE2, { // publisher corner boxes + side strips cut away
  b_00: [.11, .17, 1, 1], b_01: [.11, .17, 1, 1], b_02: [.11, .17, 1, 1], b_04: [0, .24, 1, .88], b_05: [0, .17, 1, .86], b_ann10: [0, .19, 1, .92] });
TL.binary = B => {
  const s = B.s, O = '#ffb03a';
  B.sec(394.9, 'binary', 'binary');
  B.hi(['кэрол', 'дэнверс', 'ұшқыш', 'солдат', 'супергерой', 'кри', 'днқ', '1981', 'роуг', 'брудтар', 'ақ', 'жұлдыздың', 'бинари', 'икс-адамдарды', 'капитан', 'марвел', 'таностың'],
       ['мәңгілікке', 'жалынға', 'от', 'жұлдыз', 'қиратты', 'жарылады', 'суперкүші']);
  s(w('Үшінші', 395.1) - .2, 'cover', { num: '№3', title: 'БИНАРИ', k: 'b_carol', year: 1982, col: '#7a2a0a', inside: 'b_ux164' }, { tr: 'flash', trd: .25 });
  B.nocap(394.8, w('Кэрол', 399.4));
  s(w('Кэрол', 399.4), 'dossier', { k: 'b_07', name: 'КЭРОЛ ДЭНВЕРС', lines: ['АҚШ ӘУЕ КҮШТЕРІ', 'ҰШҚЫШ · МАЙОР', '1968'], set: 'night' }, { tr: 'burn', trd: .4 });
  [['Ұшқыш', 400.6, 'jet', {}], ['Солдат', 402.2, 'img', { k: 'b_08', z0: 1, z1: 1.05 }], ['Супергерой', 402.6, 'pup', { k: 'b_ann10', set: 'night', act: 'slam', h: .86, rim: '#ffd27a' }]].forEach(([wd, h, ty, a], i) => {
    const t = w(wd, h); s(t - .05, ty, a, { tr: 'zoom', trd: .12 }); B.kw(t, wd.toUpperCase() + '.', .6, { col: i === 2 ? O : '#ffffff', size: 170, y: H * .8 }); });
  B.hud(w('Ол', 403.8), 541.0, { name: 'БИНАРИ · КЭРОЛ ДЭНВЕРС', year: 1968, src: 'MARVEL SUPER-HEROES #13', col: O, power: .82 });
  s(w('Ол', 403.8), 'jet', { v: 2 }, { tr: 'whip', trd: .25 });
  s(w('Бір', 406.5), 'jet', { v: 3 }, { tr: 'cut' });
  const boom = w('жарылады', 410.8);
  s(w('Кри', 408.1), 'energy', { col: '#6ab0ff', set: 'space', r0: 40, r1: 120 }, { tr: 'cut' });
  s(boom - .1, 'energy', { col: '#cfe6ff', set: 'space', r0: 80, r1: 900, white: .6 }, { tr: 'flash', trd: .1 });
  B.sfx(boom, 'ГҮРС!', { col: O, shake: 36, size: 260 });
  s(w('Жарылыс', 411.7) + .3, 'dna', {}, { tr: 'flash', trd: .2 });
  s(w('жауынгерінің', 413.7), 'dna', { v: 2 }, { tr: 'cut' });
  // origin card
  s(w('Ол', 416.5), 'montage', { ks: ['b_07', 'b_ann10', 'b_03', 'b_06'] }, { tr: 'page', trd: .25 });
  s(w('айналады', 420.1) - .6, 'idcard', { k: 'b_carol', name: 'БИНАРИ', year: '1982', src: 'АҚ ТЕСІК', stamp: 'ЖҰЛДЫЗ' }, { tr: 'burn', trd: .3 });
  B.nocap(w('айналады', 420.1) - .65, w('Бірақ', 421.0) + .9);
  // 1981: Rogue
  s(w('Бірақ', 421.0) + .9, 'kwbg', { k: 'b_rogue', col: '#3a6a2a', set: 'red' }, { tr: 'glitch', trd: .2 });
  B.kw(w('1981', 422.3), '1981', 1.0, { col: '#ffd23a', size: 260 });
  s(w('ең', 424.4), 'img', { k: 'b_05', z0: 1, z1: 1.05 }, { tr: 'cut', look: { vig: .65 } });
  s(w('Роуг', 426.2), 'pup', { k: 'b_rogue', set: 'red', act: 'push', h: .86, rim: '#9dff5a' }, { tr: 'cut' });
  s(w('қол', 428.3) - .2, 'energy', { k: 'b_rogue', col: '#5aa0ff', set: 'night', h: .84, r0: 300, r1: 80 }, { tr: 'cut' });
  s(w('сорып', 431.0) - .5, 'pup', { k: 'b_ann10', set: 'night', act: 'pull', h: .84, tint: '#556070', tintA: .5, v: 2 }, { tr: 'glitch', trd: .2 });
  s(w('Бірақ', 433.2), 'img', { k: 'b_06', z0: 1, z1: 1.05 }, { tr: 'cut' });
  B.glitch(w('басқаша', 433.8), .4);
  s(w('Роуг', 435.2), 'photos', { ks: ['b_06', 'b_08', 'b_07', 'b_ann10', 'b_03'], set: 'space' }, { tr: 'page', trd: .3 });
  s(w('Кешегі', 439.7), 'pup', { k: 'b_ann10', set: 'night', act: 'push', h: .84, rim: '#ffd27a' }, { tr: 'cut' });
  s(w('өткенін', 441.6), 'photos', { ks: ['b_06', 'b_08', 'b_07'], gray: 1, fade: 1, v: 2 }, { tr: 'cut' });
  s(w('күші', 443.4), 'pup', { k: 'b_carol_mcu', set: 'night', act: 'pull', h: .84, tint: '#556070', tintA: .55 }, { tr: 'cut' });
  // POV
  s(w('Елестетіп', 445.9) - .1, 'pov', { k: 'b_08' }, { tr: 'dip', trd: .35 });
  s(w('өміріңді', 449.0), 'pov', { k: 'b_06', v: 2 }, { tr: 'cut' });
  // the Brood
  s(w('Бір', 451.6), 'img', { k: 'b_04', z0: 1, z1: 1.05 }, { tr: 'ooze', trd: .35 });
  s(w('жәндік', 452.9), 'lair', {}, { tr: 'cut' });
  s(w('Брудтар', 455.1) - .2, 'img', { k: 'b_brood', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Олар', 456.4), 'lair', { k: 'b_carol', v: 2 }, { tr: 'cut' });
  s(w('Мақсаттары', 458.7), 'img', { k: 'b_10', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Бірақ', 461.5), 'img', { k: 'b_13', z0: 1, z1: 1.05 }, { tr: 'cut' });
  // white hole
  s(w('Тәжірибе', 463.8), 'energy', { k: 'b_carol', col: '#ffffff', set: 'space', h: .8, r0: 40, r1: 300 }, { tr: 'flash', trd: .2 });
  s(w('ақ', 466.1) - .2, 'holes', { side: 'white' }, { tr: 'zoom', trd: .25 });
  s(w('ғарыштағы', 468.5), 'holes', { side: 'white', v: 2 }, { tr: 'cut' });
  s(w('Қара', 471.1) - .1, 'holes', { side: 'both' }, { tr: 'cut' });
  // ignition
  s(w('Кэролдың', 475.1), 'img', { k: 'b_01', z0: 1, z1: 1.06 }, { tr: 'burn', trd: .3 });
  s(w('Шашы', 478.5), 'energy', { k: 'b_carol', col: '#ff8a2a', set: 'space', h: .82 }, { tr: 'cut' });
  s(w('Денесінен', 480.6), 'energy', { k: 'b_carol', col: '#ffd27a', set: 'space', h: .82, r0: 200, r1: 900, v: 2 }, { tr: 'cut' });
  const born = w('Бинари', 485.6);
  s(w('Сол', 484.1), 'img', { k: 'b_00', z0: 1, z1: 1.06 }, { tr: 'flash', trd: .2 });
  B.kw(born, 'БИНАРИ', 1.4, { col: O, size: 240 }); B.flash(born, { d: .3, col: '#fff0c0' }); B.shake(born, 30, .6);
  s(w('Ол', 487.9), 'img', { k: 'b_03', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Жұлдыздың', 490.4), 'energy', { k: 'b_carol', col: O, set: 'space', h: .7, cy: .45, v: 3 }, { tr: 'cut' });
  // attack on the Brood base, charging the ship
  s(w('Жалғыз', 492.5), 'img', { k: 'b_02', z0: 1, z1: 1.06 }, { tr: 'burn', trd: .3 });
  s(w('базасына', 494.0), 'lair', { v: 3 }, { tr: 'cut' });
  B.flash(w('шабуыл', 494.5), { d: .25, col: O }); B.sfx(w('шабуыл', 494.5), 'ГҮРС!', { col: O, shake: 30 });
  s(w('отқа', 495.9) - .1, 'img', { k: 'b_12', z0: 1, z1: 1.05 }, { tr: 'cut' });
  B.sfx(w('орайды', 496.1), 'ЖАРҚ!', { col: '#ffd23a', x: W * .7, size: 170 });
  s(w('Тұзақтан', 498.0), 'ship', { mode: 'fly', col: '#3a3a44', glow: '#ffd27a', neb: '#ff9a3a' }, { tr: 'whip', trd: .25 });
  s(w('Сонда', 501.2), 'ship', { mode: 'charge', k: 'b_carol' }, { tr: 'cut' });
  s(w('Икс-адамдарды', 504.2) - .2, 'img', { k: 'b_ux164', z0: 1, z1: 1.05 }, { tr: 'flash', trd: .15 });
  s(w('Брудтар', 506.5), 'lair', { v: 4 }, { tr: 'cut' });
  s(w('құбыжықтан', 508.3) - .3, 'img', { k: 'b_brood', z0: 1.02, z1: 1.07, v: 2 }, { tr: 'cut' });
  s(w('Бинариді', 510.0), 'energy', { k: 'b_carol', col: O, set: 'space', h: .82, v: 4 }, { tr: 'burn', trd: .3 });
  B.kw(w('адам', 512.3), 'АДАМ КЕЙПІНДЕГІ ЖҰЛДЫЗ', 2.0, { col: O, size: 120 });
  s(w('жұлдыз', 513.7) + .5, 'energy', { k: 'b_carol', col: '#ffd27a', set: 'space', h: .7, r0: 300, r1: 340, v: 5 }, { tr: 'dip', trd: .3 });
  // the film (Avengers: Endgame)
  const kino = 516.4;
  s(kino, 'img', { k: 'b_15', z0: 1, z1: 1.05 }, { tr: 'flash', trd: .2, look: { vig: .6 } });
  s(w('шайқасында', 519.8), 'ship', { mode: 'attack' }, { tr: 'cut' });
  s(w('Батырлар', 523.5), 'ship', { mode: 'attack', v: 2 }, { tr: 'cut' });
  s(w('Кенет', 525.2), 'energy', { col: '#ffd27a', set: 'battle', r0: 10, r1: 160 }, { tr: 'cut' });
  s(w('Капитан', 527.4), 'pup', { k: 'b_carol_mcu', set: 'battle', act: 'rise', h: .86, aura: O, rim: '#ffe0a0' }, { tr: 'flash', trd: .15 });
  s(w('кеменің', 528.6), 'ship', { mode: 'pierce' }, { tr: 'cut' });
  B.sfx(w('қиратты', 531.2) - .2, 'ГҮРС!', { col: O, shake: 40, size: 280 });
  s(w('қиратты', 531.2) + .6, 'img', { k: 'b_16', z0: 1, z1: 1.04 }, { tr: 'dip', trd: .35 });
  s(w('Бірақ', 535.4) - .2, 'meter', { lvl: 2, k: 'b_carol', fillT: 1.0 }, { tr: 'burn', trd: .3 });
  B.nocap(w('Бірақ', 535.4) - .25, w('Нағыз', 538.4) - .1);
  s(w('Нағыз', 538.4), 'portal', { c1: O, c2: '#ff3a2a', k: 'b_carol_mcu' }, { tr: 'zoom', trd: .3 });
};
