// timeline.js — the shot list as data. Times are ORIGINAL voice times passed through o(t, offset) -> edited seconds.
'use strict';
let SECTIONS = [];
function TIMELINE() {
  const shots = [], fx = [];
  const S_ = (t, type, a = {}, opt = {}) => shots.push({ at: t, type, a, ...opt });
  const X = (t, kind, opt = {}) => fx.push({ at: t, kind, ...opt });
  SECTIONS = [
    { at: 0, id: 'hook', pal: 'hook', look: { vig: .5, grade: '#e8a948', gradeA: .15, half: .3 } },
    { at: o(94.62) - .3, id: 'hydra', pal: 'hydra', look: { vig: .5, grade: '#c9783a', gradeA: .2, half: .32 } },
    { at: o(178.46) - .3, id: 'logan', pal: 'logan', look: { vig: .5, grade: '#d0a85a', gradeA: .22, half: .3 } },
    { at: o(261.78) - .3, id: 'maestro', pal: 'maestro', look: { vig: .5, grade: '#7fbf4a', gradeA: .18, half: .3 } },
    { at: o(345.1) - .3, id: 'sim', pal: 'sim', look: { vig: .45, grade: '#f0c75e', gradeA: .16, half: .28 } },
    { at: o(422.98) - .3, id: 'maker', pal: 'maker', look: { vig: .5, grade: '#4f8fe0', gradeA: .2, half: .3 } },
    { at: o(500.02) - .3, id: 'zombie', pal: 'zombie', look: { vig: .55, grade: '#8fd13a', gradeA: .16, half: .32 } },
    { at: o(567.14) - .3, id: 'strange', pal: 'strange', look: { vig: .55, grade: '#9b5fe0', gradeA: .18, half: .3 } },
    { at: o(646.02) - .2, id: 'final', pal: 'final', look: { vig: .5, grade: '#e8a948', gradeA: .12, half: .3 } },
  ];
  const EV = (e) => ({ look: { evil: e } });
  // ============================ HOOK ============================
  S_(0, 'sky', { view: 'wide' });
  S_(o(0.9), 'sky', { view: 'side' }, { tr: 'whip', trd: .35 });
  S_(o(1.9), 'cabin', { v: 'wide' }, { tr: 'flash', trd: .2 });
  S_(o(3.1), 'img', { k: 'cap_classic', z0: 1.05, z1: 1.3, fx: .35, fy: .35, rim: '#ffd27a' }, { tr: 'panel', trd: .4 });
  S_(o(4.7), 'shieldshot', {}, { tr: 'flash', trd: .25 });
  S_(o(6.2), 'img', { k: 'cap_sr1_2016', mode: 'cut', z0: 1.0, z1: 1.25, fx: .5, fy: .3, rim: '#ffd27a' }, { tr: 'benday', trd: .5 });
  S_(o(8.2), 'cabin', { v: 'partner' }, { tr: 'whip', trd: .3, tro: { dir: -1 } });
  S_(o(9.8), 'cabin', { v: 'face' });
  S_(o(11.8), 'cabin', { v: 'feet' });
  S_(o(13.6), 'profile', { z0: 1.25, dz: .12 });
  S_(o(15.0), 'cabin', { v: 'door' }, { sfx: 'hydraulic' });
  S_(o(16.8), 'cabin', { v: 'push' });
  X(o(17.7), 'sfx', { txt: 'ДҮҢК!', d: .8, x: W * .66, y: H * .38, rot: -10 }); X(o(17.7), 'shake', { amp: 22 });
  S_(o(18.8), 'sky', { view: 'down' }, { tr: 'whip', trd: .3 });
  S_(o(20.5), 'cabin', { v: 'edge' }, EV(.3));
  S_(o(22.2), 'profile', { z0: 1.0, dz: .2, talk: true }, EV(.5));
  S_(o(25.14), 'profile', { z0: 1.6, dz: .4, dark: .25 }, EV(.6));
  S_(o(25.14) + 1.5, 'profile', { z0: 2.1, dz: .15, talk: true, dark: .45 }, EV(.8));
  X(o(25.3), 'kw', { txt: 'ХАЙЛЬ ГИДРА', d: 1.9, size: 210, col: '#e8202a', y: H * .5 });
  S_(o(27.15), 'hydra', {}, { look: { evil: .9 } });
  X(o(27.15), 'glitch', { amt: 1, d: .8 }); X(o(27.15), 'shake', { amp: 30, sd: .7 }); X(o(27.15), 'flash', { col: '#ff2a1a', d: .4, a: .7 });
  S_(o(28.2), 'img', { k: 'm_hydra_cap_07', mode: 'full', z0: 1.1, z1: 1.3, fx: .4 }, { tr: 'ink', trd: .5, ...EV(.5) });
  S_(o(29.3), 'img', { k: 'cap_vs_hydra', mode: 'panel', z0: 1.0, z1: 1.15, pw: 1300, ph: 860 }, { tr: 'panel', trd: .4 });
  S_(o(30.8), 'img', { k: 'm_hydra_cap_08', mode: 'full', z0: 1.2, z1: 1.5, fx: .5, fy: .45 }, { tr: 'whip', trd: .25 });
  X(o(31.25), 'sfx', { txt: 'ТАРС!', d: .7, x: W * .7, y: H * .3, rot: 8 }); X(o(31.25), 'shake', { amp: 18 });
  S_(o(32.9), 'split', { L: 'cap_classic', R: 'm_hydra_cap_06', lt: 'НАҒЫЗ БАТЫР', rt: 'ГИДРА АДАМЫ' }, { tr: 'shield', trd: .6 });
  S_(o(34.6), 'img', { k: 'cap_se10', mode: 'full', z0: 1.15, z1: 1.4, fx: .5, fy: .35 }, EV(.7));
  S_(o(37.3), 'desk', { k: 'cap_sr1_2016' }, { tr: 'page', trd: .5 });
  X(o(37.6), 'kw', { style: 'label', txt: '2016', size: 70, d: 1.5, x: 220, y: 150 });
  S_(o(38.7), 'screens', {}, { tr: 'flash', trd: .2 });
  X(o(39.5), 'sfx', { txt: 'ЖАРҚ!', d: .8, x: W * .3, y: H * .3, rot: -12, burst: '#fff36a' });
  S_(o(40.9), 'comments', {}, { tr: 'whip', trd: .3 });
  S_(o(43.2), 'crumple', { k: 'cap_sr1_2016' }, { tr: 'cut' });
  S_(o(45.0), 'multiverse', { fly: true }, { tr: 'iris', trd: .5 });
  S_(o(46.8), 'multiverse', { fly: true, red: true });
  // teasers (each villain 1-2 s)
  S_(o(48.6), 'claws', { at: .15 }, { tr: 'flash', trd: .25, ...EV(.3) });
  X(o(48.8), 'sfx', { txt: 'ШЫҢ!', d: .6, x: W * .78, y: H * .3, rot: 10, burst: '#cfe6ff', fill: '#1d2f5a' });
  S_(o(50.7), 'img', { k: 'logan_oml_cover2', mode: 'cut', z0: 1.3, z1: 1.6, fx: .5, fy: .35 }, { tr: 'claw', trd: .55, ...EV(.5) });
  S_(o(52.6), 'xfall', {}, { tr: 'redflash', trd: .25, ...EV(.6) });
  X(o(53.2), 'sfx', { txt: 'ЖЫРТ!', d: .7, x: W * .3, y: H * .3, rot: -8 });
  S_(o(55.4), 'img', { k: 'maestro', mode: 'cut', z0: 1.1, z1: 1.4, fx: .5, fy: .3, tint: '#5fbf3a', rim: '#9dff5a' }, { tr: 'gamma', trd: .5, ...EV(.4) });
  X(o(55.6), 'sfx', { txt: 'ГҮРС!', d: .8, x: W * .25, y: H * .3, rot: -10, burst: '#9dff5a' }); X(o(55.6), 'shake', { amp: 26 });
  S_(o(57.2), 'img', { k: 'm_maestro_02', mode: 'full', z0: 1.1, z1: 1.3, fy: .4, tint: '#5fbf3a' }, { tr: 'flash', trd: .2, ...EV(.5) });
  S_(o(58.9), 'img', { k: 'sim_cover1', mode: 'cut', z0: 1.0, z1: 1.3, fx: .5, fy: .35, rim: '#fff1c0' }, { tr: 'hex', trd: .5 });
  S_(o(60.4), 'money', {}, { tr: 'repulsor', trd: .3 });
  S_(o(62.3), 'img', { k: 'maker', mode: 'cut', z0: 1.0, z1: 1.3, fx: .5, fy: .35, tint: '#4f8fe0', rim: '#7fc0ff' }, { tr: 'data', trd: .5, ...EV(.4) });
  S_(o(64.4), 'worldmap', {}, { tr: 'glitch', trd: .3 });
  S_(o(67.1), 'fan', { ks: ['cap_sr1_2016', 'logan_oml_cover1', 'maestro_fi1', 'sim_cover2', 'maker_cover1', 'm_zombies_02', 'whatif_ep4'] }, { tr: 'page', trd: .4 });
  S_(o(69.8), 'fan', { ks: ['cap_sr1_2016', 'logan_oml_cover1', 'maestro_fi1', 'sim_cover2', 'maker_cover1', 'm_zombies_02', 'whatif_ep4'], open: true });
  X(o(71.6), 'stamp', { txt: 'РЕСМИ', x: W * .5, y: H * .55, size: 150, d: 1.4, rot: -14 });
  S_(o(73.8), 'void', { col: '#b3202a', rays: true }, { tr: 'glitch', trd: .3 });
  X(o(73.85), 'kw', { txt: 'БАТЫР ҚАЛАЙ ЗҰЛЫМҒА АЙНАЛАДЫ?', d: 1.4, size: 120, fam: F.glitch }); X(o(73.85), 'glitch', { amt: .7, d: .4 });
  S_(o(75.2), 'scales', {}, { tr: 'benday', trd: .45 });
  S_(o(77.6), 'shadowself', {}, { tr: 'dip', trd: .4 });
  S_(o(81.5), 'cards', { per: .68, ks: ['m_hydra_cap_06', 'logan_oml', 'maestro', 'sim_cover1', 'maker', 'zombie_cap'], labels: ['ГИДРА КАПИТАН', 'ҚАРТ ЛОГАН', 'МАЭСТРО', 'СУПЕРИОР', 'МЕЙКЕР', 'ЗОМБИЛЕР'] }, { tr: 'whip', trd: .3 });
  S_(o(86.9), 'mystery', {}, { tr: 'dip', trd: .3 });
  S_(o(88.3), 'mystery', { shatter: true });
  S_(o(90.4), 'void', { col: '#9b5fe0', rays: true, glow: .35 }, { tr: 'glitch', trd: .3 });
  X(o(90.45), 'kw', { style: 'type', txt: 'СОҢЫНА ДЕЙІН ҚАЛ', d: 3.2, size: 150, col: '#ffd23a' });
  X(o(94.2), 'flash', { d: .5 });
  // ============================ №1 HYDRA ============================
  S_(o(94.2), 'cover', { num: '№1', title: 'ГИДРА КАПИТАН', k: 'm_hydra_cap_06' }, { tr: 'shield', trd: .5 });
  return { shots, fx };
}
