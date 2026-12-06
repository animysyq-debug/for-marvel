// tl_thor.js — №5 ПАТША ТОР 705.4 – 852.0. Blue lightning + gold, then dead red planet. Signature: lightning cut / bifrost.
TL.thor = B => {
  const s = B.s, Bl = '#7fc4ff', Au = '#ffd27a';
  B.sec(707.0, 'thor', 'thor');
  B.hi(['тор', 'асгард', 'одиннің', 'мьёльнир', 'лайықты', 'хела', 'штормбрейкер', 'ваканда', 'галактус', 'тіршілік', 'өмір', 'патша', 'бифрост'],
       ['уатып', 'қарусыз', 'күл', 'өлі', 'жемек', 'жоқ', 'таносты', 'өлім']);
  s(w('Бесінші', 707.2) - .2, 'cover', { num: '№5', title: 'ПАТША ТОР', k: 't_king', year: 1962, col: '#0e2a5a', inside: 't_jim83' }, { tr: 'bolt', trd: .3 });
  B.nocap(706.9, w('Асгард', 710.3));
  s(w('Асгард', 710.3), 'pup', { k: 't_odin', set: 'asgard', act: 'push', h: .9, rim: Au }, { tr: 'bolt', trd: .3 });
  B.hud(w('Асгард', 710.3), 851.8, { name: 'ТОР · ТОР ОДИНСОН', year: 1962, src: 'JOURNEY INTO MYSTERY #83', col: Bl, power: .92 });
  s(w('Жас', 712.1), 'img', { k: 't_jim83', z0: 1, z1: 1.05 }, { tr: 'panel', trd: .25 });
  s(w('тәкаппар', 713.3) - .1, 'pup', { k: 't_thor', set: 'asgard', act: 'push', h: .9, rim: Bl }, { tr: 'cut' });
  B.kw(w('тәкаппар', 713.3), 'ТӘКАППАР', .9, { col: Au, size: 170, y: H * .8 });
  s(w('ұрысқұмар', 714.6) - .05, 'img', { k: 't_04', z0: 1, z1: 1.06 }, { tr: 'flash', trd: .12 });
  B.sfx(w('ұрысқұмар', 714.6) + .3, 'ТАРС!', { col: Bl, shake: 24 });
  s(w('менсінбейтін', 716.1) - .1, 'img', { k: 't_02', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Один', 718.2) - .1, 'img', { k: 't_odin', z0: 1, z1: 1.06 }, { tr: 'bolt', trd: .25 });
  s(w('айырып', 719.2), 'storm', { k: 't_thor', set: 'night', h: .8 }, { tr: 'cut' });
  s(w('Жерге', 719.8), 'meteor', {}, { tr: 'whip', trd: .2 });
  s(w('Балғасы', 721.2), 'img', { k: 't_12', z0: 1, z1: 1.05 }, { tr: 'flash', trd: .15 });
  s(w('Мьёльнирдің', 722.2), 'storm', { k: 'p_hammer', set: 'space', h: .7, y: .85 }, { tr: 'cut' });
  s(w('сиқыр', 723.6) - .1, 'img', { k: 't_14', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('көтере', 726.4) - .1, 'storm', { k: 'p_hammer', set: 'space', h: .62, y: .85, v: 2 }, { tr: 'bolt', trd: .2 });
  B.kw(w('лайықты', 725.4), 'ЛАЙЫҚТЫ', 1.4, { col: Au, size: 200, y: H * .78 });
  s(w('Тор', 727.4) + .05, 'img', { k: 't_13', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('алдымен', 729.4), 'img', { k: 't_mjolnir', z0: 1, z1: 1.05 }, { tr: 'bolt', trd: .25 });
  s(w('басқалар', 731.7) - .1, 'img', { k: 't_08', z0: 1, z1: 1.05 }, { tr: 'cut' });
  // origin card
  s(w('Тор', 734.3) - .4, 'montage', { ks: ['t_jim83', 't_00', 't_09', 't_thor'] }, { tr: 'page', trd: .25 });
  s(w('құдайы', 735.5) - .1, 'idcard', { k: 't_thor', name: 'ТОР', year: '1962', src: 'ҚҰДАЙ', stamp: 'НАЙЗАҒАЙ' }, { tr: 'bolt', trd: .3 });
  B.nocap(w('Тор', 734.3) - .45, w('Бірақ', 736.3) + .6);
  s(w('екі', 739.2) - .2, 'kwbg', { k: 't_thor', col: Bl, set: 'space' }, { tr: 'glitch', trd: .2 });
  B.kw(w('екі', 739.2), 'ЕКІ СӘТ', 1.2, { col: Au, size: 220 });
  // moment 0: Hela breaks Mjolnir (film)
  s(w('Кинода', 740.7), 'img', { k: 't_thor_mcu', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('балғасынан', 742.0), 'img', { k: 't_13', z0: 1.05, z1: 1.12, v: 2 }, { tr: 'cut' });
  s(w('Өлім', 743.5), 'img', { k: 't_hela', z0: 1, z1: 1.06 }, { tr: 'ink', trd: .3, look: { vig: .7 } });
  s(w('Мьёльнирді', 745.2) - .1, 'shatter2', { k: 'p_hammer', at: w('уатып', 747.6) - w('Мьёльнирді', 745.2) + .1 }, { tr: 'cut' });
  B.sfx(w('уатып', 747.6) + .05, 'ШАРТ!', { col: '#ffffff', size: 260, shake: 34 });
  s(w('Тор', 748.7), 'img', { k: 't_11', z0: 1, z1: 1.05 }, { tr: 'cut', look: { vig: .7 } });
  s(w('қарусыз', 749.2) + .2, 'pup', { k: 't_18', set: 'night', act: 'push', h: .9, tint: '#203048', tintA: .35 }, { tr: 'fade', trd: .3 });
  // moment 1: Stormbreaker
  s(w('Бірінші', 750.8) - .1, 'kwbg', { k: 't_18', col: Bl, set: 'space' }, { tr: 'bolt', trd: .25 });
  B.kw(w('Бірінші', 750.8), '1 · БІРІНШІ СӘТ', 1.0, { col: Au, size: 150 });
  s(w('Танос', 751.7) + .1, 'gauntlet', { light: .3 }, { tr: 'cut' });
  s(w('жинап', 754.6) - .2, 'gauntlet', { light: .1, v: 2 }, { tr: 'cut' });
  s(w('Тор', 756.0), 'forge', {}, { tr: 'zoom', trd: .3 });
  s(w('жұлдыздың', 758.8) - .1, 'forge', { v: 2 }, { tr: 'cut' });
  s(w('Ұста', 760.3), 'forge', { fig: 't_thor', v: 3 }, { tr: 'cut' });
  s(w('бүкіл', 763.6) - .2, 'energy', { col: '#fff2c0', set: 'space', r0: 120, r1: 900, white: .3 }, { tr: 'flash', trd: .15 });
  B.sfx(w('қабылдайды', 765.2), 'ЖАРҚ!', { col: Au, shake: 30, size: 250 });
  s(w('қабылдайды', 765.2) - .2, 'forge', { fig: 't_thor', v: 4 }, { tr: 'flash', trd: .2, look: { vig: .5 } });
  s(w('Тор', 769.7) + .05, 'storm', { k: 't_thor', set: 'space', h: .86 }, { tr: 'cut' });
  B.kw(w('шыдады', 770.1), 'ТОР ШЫДАДЫ', 1.0, { col: Au, size: 170, y: H * .8 });
  s(w('оттан', 771.6) - .1, 'forge', { k: 't_10', v: 5 }, { tr: 'flash', trd: .15 });
  B.sfx(w('Штормбрейкер', 772.1) + .3, 'ЖАРҚ!', { col: Bl, x: W * .3, shake: 24 });
  s(w('құдайларды', 773.6), 'img', { k: 't_storm', z0: 1, z1: 1.06 }, { tr: 'bolt', trd: .25 });
  s(w('балта', 774.8) + .1, 'storm', { k: 't_10', set: 'space', h: .7, y: .88 }, { tr: 'cut' });
  // Wakanda
  s(w('Содан', 776.6), 'dust', { army: 1, set: 'battle' }, { tr: 'whip', trd: .2 });
  s(w('Шайқас', 778.4), 'dust', { army: 1, set: 'battle', v: 2 }, { tr: 'cut', look: { vig: .7 } });
  s(w('Кенет', 780.7), 'storm', { set: 'battle' }, { tr: 'cut' });
  s(w('Найзағай', 782.7) - .1, 'storm', { set: 'battle', v: 2 }, { tr: 'bolt', trd: .2 });
  B.sfx(w('Найзағай', 782.7) + .05, 'ЖАРҚ!', { col: Bl, shake: 30, size: 260 });
  s(w('Көпір', 783.3) - .05, 'bifrost', { k: 't_thor', set: 'battle' }, { tr: 'flash', trd: .1 });
  s(w('жауларды', 786.0) - .1, 'pup', { k: 't_thor', set: 'battle', act: 'slam', h: .9, rim: Bl, aura: '#6ab0ff' }, { tr: 'whip', trd: .15 });
  B.sfx(w('жайпап', 786.6), 'ГҮРС!', { col: Au, shake: 36 });
  s(w('айқайлайды', 788.6) - .5, 'img', { k: 't_thor_mcu', z0: 1.04, z1: 1.12, v: 2 }, { tr: 'bolt', trd: .2 });
  B.kw(w('Таносты', 789.1), 'ТАНОСТЫ МАҒАН ӘКЕЛІҢДЕР!', 1.9, { col: Au, size: 110 });
  B.shake(w('Таносты', 789.1), 18, 1.2);
  // moment 2: King Thor (comics) — palette turns dead red
  s(w('Екінші', 792.3) - .15, 'kwbg', { k: 't_king', col: '#ff7a3a', set: 'deadearth' }, { tr: 'ink', trd: .35, look: { sat: .7, vig: .7 } });
  B.kw(w('Екінші', 792.3), '2 · ЕКІНШІ СӘТ', 1.0, { col: '#ffb070', size: 150 });
  s(w('Ғаламның', 794.4), 'planet', { dead: 1, r: 380 }, { tr: 'cut' });
  s(w('алыс', 796.0), 'img', { k: 't_07', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Тор', 797.2), 'pup', { k: 't_king', set: 'deadearth', act: 'push', h: .9, rim: '#ffd0a0' }, { tr: 'cut' });
  s(w('Бір', 799.3) - .05, 'img', { k: 't_06', z0: 1.02, z1: 1.08 }, { tr: 'cut' });
  s(w('Бір', 800.4) - .05, 'img', { k: 't_kingthor1', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Жер', 802.0), 'planet', { dead: 1, r: 420, z: 1.25, v: 2 }, { tr: 'zoom', trd: .25 });
  s(w('Адамзат', 804.3) - .1, 'life', { at: 999 }, { tr: 'cut' });
  s(w('Бірақ', 805.6), 'img', { k: 't_king', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Ол', 807.4), 'life', { k: 't_king', at: 999, h: .5 }, { tr: 'fade', trd: .3 });
  // Galactus
  s(w('Бір', 809.8), 'planet', { dead: 1, r: 320, fx: 'galactus' }, { tr: 'cut' });
  s(w('Галактус', 811.0) - .05, 'pup', { k: 't_galactus', set: 'space', act: 'push', h: .95, rim: '#ff6a9a' }, { tr: 'flash', trd: .15 });
  s(w('жұтатын', 813.3) - .1, 'img', { k: 't_16', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Ол', 815.1), 'img', { k: 't_galactus', z0: 1, z1: 1.08 }, { tr: 'cut', look: { vig: .7 } });
  s(w('жемек', 817.3) - .3, 'img', { k: 't_15', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Қарт', 818.1), 'storm', { k: 't_king', set: 'deadearth', h: .9 }, { tr: 'bolt', trd: .25 });
  s(w('Шайқас', 820.2), 'img', { k: 't_01', z0: 1, z1: 1.06 }, { tr: 'flash', trd: .12 });
  B.sfx(w('Шайқас', 820.2) + .3, 'ГҮРС!', { col: Bl, shake: 34 });
  s(w('тітіретеді', 821.9) - .4, 'img', { k: 't_03', z0: 1, z1: 1.06 }, { tr: 'bolt', trd: .2 });
  s(w('Галактусты', 822.8), 'img', { k: 't_17', z0: 1, z1: 1.04 }, { tr: 'cut' });
  B.sfx(w('Галактусты', 822.8) + .4, 'ЖАРҚ!', { col: Au, x: W * .7, shake: 28 });
  s(w('өлім', 824.2), 'pup', { k: 't_galactus', set: 'space', act: 'push', h: .95, rim: '#6ab0ff', tint: '#200810', tintA: .35 }, { tr: 'bolt', trd: .2 });
  B.sfx(w('жеткізеді', 825.8) - .3, 'ДҮҢК!', { col: '#ff5a3a', shake: 30 });
  // life returns
  s(w('Ал', 826.4), 'pup', { k: 't_king', set: 'deadearth', act: 'push', h: .85, tint: '#200a06', tintA: .3, v: 3 }, { tr: 'dip', trd: .4 });
  s(w('ғажап', 827.7) - .2, 'img', { k: 't_06', z0: 1.04, z1: 1.1, v: 2 }, { tr: 'cut' });
  s(w('Тордың', 829.0) - .2, 'drop', {}, { tr: 'cut' });
  s(w('топыраққа', 830.9) - .3, 'drop', { green: 1, T: .9, v: 2 }, { tr: 'cut' });
  s(w('өлі', 833.0), 'life', { at: .2, dur: 3 }, { tr: 'fade', trd: .3 });
  s(w('Бұл', 836.5), 'life', { k: 't_king', at: 0, dur: 2, aura: '#9aff6a', h: .8 }, { tr: 'cut' });
  s(w('мықты', 838.2) - .2, 'img', { k: 't_king', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Ол', 839.6), 'img', { k: 't_kingthor1', z0: 1.02, z1: 1.08 }, { tr: 'cut' });
  s(w('Ол', 841.1), 'life', { k: 't_king', at: 0, dur: 1.2, aura: '#9aff6a', h: .8, v: 2 }, { tr: 'flash', trd: .2 });
  B.kw(w('өмір', 841.6), 'ӨМІР БЕРЕ АЛАДЫ', 1.6, { col: '#bfff8a', size: 150, y: H * .78 });
  s(w('Ал', 843.0), 'meter', { lvl: 3, k: 't_king', fillT: 1.1 }, { tr: 'bolt', trd: .25 });
  B.nocap(w('Ал', 843.0) - .05, w('Оның', 845.3));
  // the last one: no hammer, no armour, no stone — only a wish
  s(w('балғасы', 845.6) - .1, 'storm', { k: 'p_hammer', set: 'red', h: .6, y: .85 }, { tr: 'cut' });
  s(w('сауыты', 846.6) - .1, 'img', { k: 'i_23', z0: 1, z1: 1.05, v: 9 }, { tr: 'cut' });
  s(w('шексіздік', 847.6) - .1, 'gauntlet', { light: 0, v: 9 }, { tr: 'cut' });
  [['балғасы', 845.6], ['сауыты', 846.6], ['тасы', 848.4]].forEach(([wd, h]) => B.f(w(wd, h) + .2, 'label', { txt: '✗', d: .8, size: 300, x: W * .5, y: H * .55, col: '#ff2a3a' }));
  s(w('Оған', 849.2), 'silhouetteRed', { k: 'w_17' }, { tr: 'redflash', trd: .2 });
  s(w('жеткілікті', 850.2) + .2, 'portal', { c1: Bl, c2: '#ff1a3a', k: 'w_17' }, { tr: 'zoom', trd: .3 });
};
