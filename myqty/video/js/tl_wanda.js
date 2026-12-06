// tl_wanda.js — №6 ФИНАЛ: СКАРЛЕТ УИЧ 852.0 – 1025.3. Blood-red chaos, black, red moon. Signature: red ink / chaos burst / shatter.
Object.assign(SAFE2, { w_11: [0, .2, 1, .9], w_12: [0, .3, 1, .98], w_xm4: [0, .06, 1, 1] });
TL.wanda = B => {
  const s = B.s, R = '#ff2a3a', Pk = '#ff7a9a';
  B.sec(852.3, 'wanda', 'wanda');
  B.hi(['уанда', 'максимофф', 'скарлет', 'уич', '1964', 'ртуть', 'магнетоның', 'вижнге', 'вижн', '2004', '2005', 'әулеті', 'уандавижн', 'стрэндждің'],
       ['жоғалды', 'жарыла', 'қаза', 'мутанттар', 'болмасын', 'жою', 'жеңіледі', 'шындық', 'шындықтың', 'хоукай', 'құмырсқа']);
  s(w('Финал', 852.9) - .3, 'cover', { num: '№6', title: 'СКАРЛЕТ УИЧ', k: 'w_wanda', year: 1964, col: '#6a0010', inside: 'w_00' }, { tr: 'ink', trd: .35 });
  B.nocap(852.4, w('Басында', 855.6));
  s(w('Басында', 855.6), 'silhouetteRed', { k: 'w_17', z0: 1, z1: 1.08 }, { tr: 'dip', trd: .3, look: { vig: .75 } });
  s(w('Үш-ақ', 857.2), 'silhouetteRed', { k: 'w_17', z0: 1.1, z1: 1.2, eyes: .3, v: 2 }, { tr: 'cut', look: { vig: .8 } });
  s(w('әлемді', 858.4) - .1, 'chaos', { k: 'w_17', burst: .4, h: .9 }, { tr: 'redflash', trd: .2 });
  s(w('Уанда', 860.3) - .05, 'pup', { k: 'w_wanda', set: 'red', act: 'push', h: .9, rim: Pk }, { tr: 'ink', trd: .3 });
  B.f(w('Уанда', 860.3) + .1, 'label', { txt: 'УАНДА МАКСИМОФФ', d: 1.6, size: 90, y: H * .85, x: W * .5, col: '#fff' });
  B.hud(w('Уанда', 860.3), 1025.0, { name: 'СКАРЛЕТ УИЧ · УАНДА МАКСИМОФФ', year: 1964, src: 'X-MEN #4', col: R, power: 1 });
  s(w('Скарлет', 861.5), 'pup', { k: 'w_15', set: 'red', act: 'push', h: .9, rim: Pk, aura: R }, { tr: 'cut' });
  // 1964: old comic colour
  s(w('Марвелге', 863.4) - .1, 'img', { k: 'w_xm4', z0: 1, z1: 1.04 }, { tr: 'page', trd: .3 });
  B.kw(w('1964', 864.8) + .1, '1964', 1.0, { col: '#ffd23a', size: 240 });
  s(w('шықты', 866.5) - .2, 'img', { k: 'w_00', z0: 1, z1: 1.05 }, { tr: 'panel', trd: .25 });
  s(w('Батыр', 867.4), 'img', { k: 'w_02', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('зұлымдардың', 868.7) - .1, 'img', { k: 'w_04', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Егіз', 870.2), 'pup', { k: 'w_pietro', set: 'red', act: 'push', h: .9, rim: '#7affb0' }, { tr: 'whip', trd: .2 });
  s(w('Магнетоның', 871.8) - .1, 'img', { k: 'w_05', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Икс-адамдарға', 873.3) - .1, 'img', { k: 'w_03', z0: 1, z1: 1.05 }, { tr: 'cut' });
  B.sfx(w('соғысты', 874.5), 'ТАРС!', { col: R, shake: 24 });
  s(w('Кейін', 875.0), 'montage', { ks: ['w_00', 'w_02', 'w_03', 'w_av503'] }, { tr: 'page', trd: .25 });
  s(w('Кек', 876.9) - .2, 'idcard', { k: 'w_wanda', name: 'СКАРЛЕТ УИЧ', year: '1964', src: 'СИҚЫР', stamp: 'ХАОС' }, { tr: 'redflash', trd: .3 });
  B.nocap(w('Кек', 876.9) - .25, w('Робот', 878.3));
  // family
  s(w('Робот', 878.3), 'pup', { k: 'w_vision', set: 'night', act: 'push', h: .9, rim: '#ffd27a' }, { tr: 'fade', trd: .3 });
  s(w('Егіз', 880.4) - .05, 'pup', { k: 'w_tommy', set: 'night', act: 'push', h: .86, rim: '#ffd27a', x: .35 }, { tr: 'cut' });
  s(w('сүйіп', 881.0), 'pup', { k: 'w_billy', set: 'night', act: 'push', h: .86, rim: '#ffd27a', x: .65 }, { tr: 'cut' });
  s(w('Бірақ', 882.3), 'img', { k: 'w_08', z0: 1, z1: 1.06 }, { tr: 'cut', look: { vig: .7 } });
  s(w('балаларды', 884.4), 'chaos', { k: 'w_billy', h: .8 }, { tr: 'cut' });
  s(w('сиқырымен', 886.5) - .2, 'chaos', { k: 'w_tommy', h: .8, v: 2 }, { tr: 'cut' });
  s(w('Және', 887.9), 'dust', { k: 'w_tommy', set: 'red' }, { tr: 'cut' });
  s(w('Сол', 889.4), 'img', { k: 'w_02', z0: 1.05, z1: 1.15 }, { tr: 'fade', trd: .3, look: { vig: .75 } });
  s(w('Уанданың', 891.0), 'img', { k: 'w_08', z0: 1, z1: 1.06, v: 2 }, { tr: 'shatter', trd: .5 });
  B.glitch(w('жарыла', 891.7), .5, .7);
  // 2004 Disassembled
  s(w('2004', 893.2) - .1, 'kwbg', { k: 'w_wanda', col: R, set: 'red' }, { tr: 'glitch', trd: .2 });
  B.kw(w('2004', 893.2) + .05, '2004', .9, { col: '#ffd23a', size: 240 });
  s(w('бақылаудан', 895.1) - .3, 'chaos', { k: 'w_wanda', burst: .6, h: .9 }, { tr: 'cut' });
  B.sfx(w('кетті', 895.6), 'ГҮРС!', { col: R, shake: 34 });
  s(w('Соның', 896.5), 'img', { k: 'w_12', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('достары', 898.4) - .2, 'img', { k: 'w_av503', z0: 1, z1: 1.05 }, { tr: 'cut' });
  [['Вижн', 900.4, 'w_vision'], ['Хоукай', 900.9, 'w_hawkeye'], ['Құмырсқа', 901.9, 'w_antman']].forEach(([wd, h, k], i) => {
    const t = w(wd, h); s(t - .05, i === 2 ? 'img' : 'pup', i === 2 ? { k, z0: 1, z1: 1.05 } : { k, set: 'red', act: 'push', h: .88, tint: '#300008', tintA: .3 }, { tr: 'cut' });
    B.f(t + .15, 'label', { txt: '✗', d: i === 2 ? 1.3 : .5, size: 320, x: W * .5, y: H * .55, col: R }); B.shake(t + .15, 14, .3); });
  // the council
  s(w('Батырлар', 903.4), 'council', {}, { tr: 'dip', trd: .3 });
  s(w('Уанданы', 906.1) - .1, 'council', { v: 2, eye: 1.2 }, { tr: 'cut' });
  B.kw(w('Уанданы', 906.1), 'УАНДАНЫ ҚАЙТЕМІЗ?', 1.0, { col: '#fff', size: 120 });
  s(w('Уанда', 908.2) - .1, 'silhouetteRed', { k: 'w_17', z0: 1.2, z1: 1.3, eyes: .2, v: 3 }, { tr: 'cut', look: { vig: .8 } });
  s(w('күтіп', 909.4) - .1, 'img', { k: 'w_08', z0: 1.05, z1: 1.12, v: 3 }, { tr: 'redflash', trd: .2 });
  // reality warping
  s(w('Оның', 911.2), 'chaos', { k: 'w_wanda', h: .9, v: 2 }, { tr: 'ink', trd: .3 });
  s(w('шындықтың', 913.5) - .1, 'reality', { mode: 'erase' }, { tr: 'cut' });
  B.kw(w('шындықтың', 913.5), 'ШЫНДЫҚТЫ ӨЗГЕРТЕДІ', 1.2, { col: R, size: 120, y: H * .5 });
  s(w('Ол', 916.2), 'reality', { mode: 'erase', v: 2 }, { tr: 'cut' });
  B.f(w('болған', 917.1), 'label', { txt: 'БОЛҒАН → БОЛМАЙДЫ', d: 1.8, size: 84, y: H * .88, x: W * .5, col: '#ffd23a' });
  s(w('Болмаған', 919.1) - .05, 'reality', { mode: 'create' }, { tr: 'glitch', trd: .2 });
  B.f(w('Болмаған', 919.1) + .2, 'label', { txt: 'БОЛМАҒАН → БОЛАДЫ', d: 1.6, size: 84, y: H * .88, x: W * .5, col: '#ffd23a' });
  // 2005 House of M
  s(w('2005', 921.3) - .1, 'kwbg', { k: 'w_hom1', col: R, set: 'red' }, { tr: 'glitch', trd: .2 });
  B.kw(w('2005', 921.3) + .05, '2005', .9, { col: '#ffd23a', size: 240 });
  s(w('«М', 922.7) - .1, 'img', { k: 'w_11', z0: 1, z1: 1.05 }, { tr: 'cut' });
  B.kw(w('әулеті»', 923.2), 'М ӘУЛЕТІ', 1.0, { col: R, size: 170, y: H * .8 });
  s(w('Уанданың', 925.0), 'img', { k: 'w_hom7', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Ол', 926.9), 'img', { k: 'w_hom1', z0: 1, z1: 1.06 }, { tr: 'ink', trd: .3 });
  s(w('батырға', 929.4) - .3, 'img', { k: 'w_10', z0: 1, z1: 1.05 }, { tr: 'cut' });
  s(w('Бірақ', 931.8), 'img', { k: 'w_09', z0: 1, z1: 1.06 }, { tr: 'glitch', trd: .25 });
  B.shake(w('астан-көстең', 932.6), 20, .8); B.glitch(w('астан-көстең', 932.6), .6, .8);
  // Magneto
  s(w('Әкесі', 934.4), 'pup', { k: 's_magneto', set: 'red', act: 'push', h: .9, rim: '#c0a0ff' }, { tr: 'whip', trd: .2 });
  s(w('әлемнің', 936.0) - .1, 'img', { k: 'w_04', z0: 1.02, z1: 1.08 }, { tr: 'cut' });
  s(w('Бастарына', 937.7), 'img', { k: 'w_05', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('мутанттарды', 939.6) - .1, 'img', { k: 'w_09', z0: 1.05, z1: 1.1, v: 2 }, { tr: 'cut' });
  s(w('балаларын', 941.5) - .1, 'img', { k: 'w_02', z0: 1.1, z1: 1.2, v: 2 }, { tr: 'cut', look: { vig: .75 } });
  // the three words
  s(w('Уанданың', 942.6), 'chaos', { k: 'w_wanda', h: .9, v: 3 }, { tr: 'redflash', trd: .2 });
  s(w('шегіне', 943.6) - .1, 'chaos', { k: 'w_17', h: .95, burst: .3, v: 4 }, { tr: 'cut' });
  s(w('Айнала', 945.1), 'silhouetteRed', { k: 'w_17', z0: 1.1, z1: 1.16, v: 4 }, { tr: 'fade', trd: .5, look: { vig: .85 } });
  s(w('Ол', 946.5), 'img', { k: 'w_07', z0: 1.5, z1: 1.75, fx: .16, fy: .78 }, { tr: 'dip', trd: .3, look: { vig: .85 } });
  s(w('«Мутанттар', 949.2) - .1, 'black', { dust: 1 }, { tr: 'cut' });
  B.kw(w('«Мутанттар', 949.2), 'МУТАНТТАР', 1.0, { col: R, size: 190, y: H * .38 });
  B.kw(w('бұдан', 950.2), 'БҰДАН БЫЛАЙ', .6, { col: '#fff', size: 150, y: H * .55 });
  B.kw(w('болмасын', 950.8), 'БОЛМАСЫН', .9, { col: R, size: 200, y: H * .7 });
  s(w('болмасын', 950.8) + .85, 'white', {}, { tr: 'flash', trd: .3 });
  // decimation
  s(w('аппақ', 954.0) + .2, 'planet', { r: 380, fx: 'lights' }, { tr: 'fade', trd: .6 });
  s(w('мутанттардың', 957.4) - .2, 'img', { k: 'w_09', z0: 1, z1: 1.06, v: 3 }, { tr: 'cut' });
  s(w('күшінен', 959.1), 'planet', { r: 420, fx: 'lights', dead: 1, v: 2 }, { tr: 'cut' });
  s(w('Бір', 960.6), 'counter', { from: 0, to: 1000000, lab: 'КҮШІНЕН АЙЫРЫЛДЫ', at: .1, dur: 1.2 }, { tr: 'cut' });
  s(w('Ал', 962.5), 'counter', { from: 1000000, to: 198, lab: 'КҮШІН САҚТАҒАНДАР', at: .3, dur: w('сегіз', 966.8) - w('Ал', 962.5) - .1 }, { tr: 'redflash', trd: .2 });
  B.kw(w('ғана', 967.2), '198', .8, { col: R, size: 300 });
  s(w('Бір', 967.9), 'nyc', {}, { tr: 'dip', trd: .3, look: { sat: .4, vig: .8 } });
  s(w('Бүтін', 969.2), 'img', { k: 'w_09', z0: 1.1, z1: 1.16, v: 4 }, { tr: 'cut', look: { sat: .3, vig: .8 } });
  // the film: WandaVision
  s(w('Кинодағы', 971.1), 'pup', { k: 'w_17', set: 'red', act: 'push', h: .9, rim: Pk }, { tr: 'ink', trd: .35 });
  s(w('Вижн', 973.3), 'img', { k: 'w_16', z0: 1, z1: 1.06 }, { tr: 'cut', look: { vig: .7 } });
  s(w('бір', 975.7) - .1, 'dome', {}, { tr: 'cut' });
  s(w('күмбезінің', 977.7) - .3, 'dome', { v: 2 }, { tr: 'cut' });
  s(w('Қаладағыларды', 979.2), 'tv', { k: 'w_13' }, { tr: 'zoom', trd: .3 });
  s(w('телесериалының', 980.5), 'tv', { k: 'w_14', z0: 1.08, z1: 1 }, { tr: 'cut' });
  s(w('Өлген', 982.8), 'img', { k: 'w_19', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('онымен', 984.7) - .1, 'tv', { k: 'w_13', z0: 1.05, z1: 1.12, v: 2 }, { tr: 'cut' });
  B.f(w('«бақытты', 985.8), 'label', { txt: '«БАҚЫТТЫ ОТБАСЫ»', d: 1.4, size: 84, y: H * .9, x: W * .5, col: '#fff' });
  s(w('Оны', 988.1), 'img', { k: 'w_18', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Оның', 990.4), 'chaos', { k: 'w_17', h: .9, v: 5 }, { tr: 'cut' });
  s(w('қайғыдан', 991.4), 'img', { k: 'w_18', z0: 1.08, z1: 1.16, v: 2 }, { tr: 'cut', look: { vig: .75 } });
  s(w('Бұл', 993.6), 'tv', { k: 'w_13', color: 1, v: 3 }, { tr: 'rewind', trd: .3 });
  s(w('Сериалдың', 995.8), 'img', { k: 'w_15', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('шын', 997.8) - .1, 'pup', { k: 'w_15', set: 'red', act: 'slam', h: .92, rim: Pk, aura: R }, { tr: 'redflash', trd: .2 });
  B.kw(w('есімі', 998.3) + .1, 'СКАРЛЕТ УИЧ', 1.0, { col: R, size: 170, y: H * .8 });
  s(w('Ежелгі', 999.3), 'img', { k: 'w_darkhold', z0: 1, z1: 1.08 }, { tr: 'page', trd: .3 });
  B.kw(w('тумайды', 1002.1), 'ТУМАЙДЫ — СОҒЫЛАДЫ', 1.3, { col: R, size: 120, y: H * .8 });
  s(w('Оның', 1003.9), 'chaos', { k: 'w_wanda', h: .9, v: 6 }, { tr: 'cut' });
  s(w('Жоғарғы', 1004.6), 'pup', { k: 'i_strange', set: 'space', act: 'push', h: .86, rim: '#3aff6a' }, { tr: 'cut' });
  s(w('асып', 1006.3) - .2, 'chaos', { k: 'w_17', h: .95, burst: .2, v: 7 }, { tr: 'redflash', trd: .15 });
  s(w('тағдыры', 1007.8) - .2, 'img', { k: 'w_08', z0: 1, z1: 1.06, v: 4 }, { tr: 'cut' });
  s(w('әлемді', 1008.2), 'planet', { r: 400, fx: 'crack', dead: 1, z: 1.2 }, { tr: 'cut' });
  B.sfx(w('жою', 1010.3) - .3, 'ГҮРС!', { col: R, shake: 36, size: 260 });
  // multiverse chase
  s(w('Кейінгі', 1011.1), 'img', { k: 'w_19', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Доктор', 1013.5) - .1, 'pup', { k: 'i_strange', set: 'space', act: 'push', h: .86, rim: '#3aff6a', aura: '#3aff6a', v: 2 }, { tr: 'mandala', trd: .3 });
  s(w('қашып', 1015.4) - .1, 'multi', { ks: ['i_strange', 'w_17', 'i_16', 'w_15'] }, { tr: 'portal', trd: .3 });
  s(w('Басқалар', 1017.9), 'img', { k: 'i_16', z0: 1, z1: 1.06 }, { tr: 'cut' });
  s(w('Ал', 1020.2), 'chaos', { k: 'w_17', h: .92, v: 8 }, { tr: 'redflash', trd: .2 });
  s(w('шындықтың', 1021.3) - .1, 'meter', { lvl: 4, brk: 1, k: 'w_17', fillT: 1.2 }, { tr: 'shatter', trd: .4 });
  B.nocap(w('шындықтың', 1021.3) - .15, w('Және', 1023.3));
  s(w('Және', 1023.3), 'chaos', { k: 'w_wanda', burst: .4, h: .95, v: 9 }, { tr: 'shatter', trd: .4 });
  B.kw(w('шындық', 1023.5) + .1, 'ШЫНДЫҚ ЖЕҢІЛЕДІ', 1.8, { col: R, size: 140 });
  B.shake(w('шындық', 1023.5) + .2, 26, 1.0);
};
