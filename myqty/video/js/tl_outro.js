// tl_outro.js — recap of the six, the price, the question, CTA. 1025.3 – end.
TL.outro = B => {
  const s = B.s, R = '#ff2a3a', Y = '#ffd23a';
  B.sec(1026.9, 'outro', 'wanda');
  B.hi(['халк', 'өрмекші', 'кэрол', 'тони', 'тор', 'уанда', 'күштісі'], ['бағасы', 'өмірі', 'жалғыздық', 'қымбат', 'кім?']);
  s(1026.9, 'kwbg', { k: 'w_17', col: R, set: 'red' }, { tr: 'dip', trd: .4 });
  B.kw(w('Енді', 1027.5), 'ЕНДІ ОЙЛАП КӨР', 1.1, { col: '#fff', size: 140 });
  const six = [['Халк', 1028.8, 'h_11', 'ӨЛІМНЕН КҮШТІ', '#7dff3a', 'gamma'], ['Өрмекші', 1030.9, 's_capuniv', 'ҒАРЫШ КҮШІ', '#e8eeff', 'space'], ['Кэрол', 1033.4, 'b_carol', 'ЖҰЛДЫЗ', '#ffb03a', 'space'],
    ['Тони', 1035.1, 'i_tony_mcu', 'БІР ШЕРТУ', '#ffd27a', 'battle'], ['Тор', 1037.5, 't_king', 'ӨМІР БЕРДІ', '#7fc4ff', 'deadearth'], ['Уанда', 1040.4, 'w_wanda', 'ҮШ СӨЗ', R, 'red']];
  six.forEach(([wd, h, k, txt, col, set], i) => { const t = w(wd, h); s(t - .1, 'pup', { k, set, act: i % 2 ? 'push' : 'slam', h: .88, rim: col, aura: col }, { tr: i % 2 ? 'whip' : 'flash', trd: .15 });
    B.kw(t + .25, txt, 1.0, { col, size: 150, y: H * .8 }); });
  const names = ['ХАЛК', 'ӨРМЕКШІ', 'БИНАРИ', 'ТЕМІР АДАМ', 'ПАТША ТОР', 'СКАРЛЕТ УИЧ'], ks = six.map(x => x[2]), cols = six.map(x => x[4]), imgs = ['h_02c', 's_capuniv', 'b_carol', 'i_14', 't_king', 'w_wanda'];
  s(w('бүтін', 1042.4) - .1, 'cards', { ks, names, cols, imgs, per: .14 }, { tr: 'zoom', trd: .25 });
  // the price
  s(w('Бірақ', 1044.9), 'cards', { ks, names, cols, imgs, per: .01, v: 2 }, { tr: 'cut', look: { sat: .4, vig: .8 } });
  B.kw(w('назар', 1046.0), 'НАЗАР АУДАР', .9, { col: Y, size: 140, y: H * .2 });
  s(w('Бұл', 1047.1), 'cards', { ks, names, cols, imgs, per: .01, v: 4 }, { tr: 'cut', look: { sat: .15, vig: .85 } });
  s(w('орнына', 1049.6) - .3, 'black', { dust: 1 }, { tr: 'dip', trd: .25 });
  B.kw(w('орнына', 1049.6) - .2, 'БАҒАСЫ', 1.0, { col: R, size: 220 });
  s(w('Тониға', 1050.7) - .1, 'reactor', { off: .8 }, { tr: 'fade', trd: .4 });
  B.f(w('өмірі', 1051.2), 'label', { txt: 'ТОНИ → ӨМІРІ', d: 1.4, size: 84, y: H * .88, x: W * .5, col: '#ffd27a' });
  s(w('Торға', 1052.4) - .1, 'life', { k: 't_king', at: 999, h: .45 }, { tr: 'fade', trd: .4 });
  B.f(w('жалғыздық', 1054.7) - .3, 'label', { txt: 'ТОР → ЖАЛҒЫЗДЫҚ', d: 1.4, size: 84, y: H * .2, x: W * .5, col: '#7fc4ff' });
  s(w('Уандаға', 1055.8) - .1, 'dust', { k: 'w_billy', set: 'red' }, { tr: 'fade', trd: .4 });
  B.f(w('қымбат', 1057.5) - .2, 'label', { txt: 'УАНДА → БАЛАЛАРЫ', d: 1.2, size: 84, y: H * .2, x: W * .5, col: R });
  s(w('Ең', 1058.8) - .3, 'black', { dust: 1 }, { tr: 'dip', trd: .4 });
  B.kw(w('Ең', 1058.8), 'ЕҢ ҮЛКЕН КҮШ', 1.2, { col: '#fff', size: 150, y: H * .4 });
  B.kw(w('ең', 1061.2), 'ЕҢ ҮЛКЕН БАҒА', 2.3, { col: R, size: 150, y: H * .6 });
  // the question
  s(w('Ал', 1063.4) - .1, 'cards', { ks, names, cols, imgs, per: .1, v: 3 }, { tr: 'fade', trd: .3, look: { vig: .8 } });
  B.kw(w('күштісі', 1066.1) - .3, 'ЕҢ КҮШТІСІ КІМ?', 1.0, { col: Y, size: 160 });
  [['Халк', 1067.1, 'h_11', '#7dff3a', 'gamma'], ['Тор', 1068.1, 't_king', '#7fc4ff', 'deadearth'], ['Уанда', 1069.3, 'w_wanda', R, 'red']].forEach(([wd, h, k, col, set], i) => {
    s(w(wd, h) - .08, 'pup', { k, set, act: 'slam', h: .9, rim: col, aura: col, v: 2 }, { tr: 'flash', trd: .12 }); B.sfx(w(wd, h) + .15, '?', { col, size: 280, x: W * .8, shake: 18 }); });
  // CTA
  s(w('Комментарийге', 1070.2) - .1, 'cta', { k: 'w_17', per: .9 }, { tr: 'ink', trd: .3 });
  s(w('Келесі', 1074.6) - .1, 'silhouetteRed', { k: 'w_17', z0: 1, z1: 1.1, eyes: .4 }, { tr: 'dip', trd: .3, look: { vig: .8 } });
  B.kw(w('Келесі', 1074.6), 'КЕЛЕСІ ВИДЕОДА КЕЗДЕСЕМІЗ', 1.8, { col: '#fff', size: 100, y: H * .82 });
  s(1077.0, 'black', { dust: 1 }, { tr: 'fade', trd: 1.0 });
  B.nocap(1076.3, 1090);
};
