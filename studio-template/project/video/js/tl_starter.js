// tl_starter.js — smallest working timeline. Copy it per section: tl_<id>.js, TL.<id> = B => { ... }
// Times are in ORIGINAL voice seconds; w('word', hintSeconds) snaps to the real script word. Shots change every 1-3 s.
TL.starter = B => {
  B.sec(0, 'starter', 'hulk', { vig: .5 });           // section id, palette (see PAL2 in core.js / kit.js), look overrides
  B.hi(['сәлем'], ['әлем']);                           // caption words coloured yellow / red
  const s = B.s;
  s(0, 'void', {});
  s(1.2, 'nyc', {}, { tr: 'whip', trd: .25 });         // drawn city scene, no character art
  B.kw(1.6, 'СӘЛЕМ', 1.0);                             // kinetic keyword slam
  s(3.0, 'energy', {}, { tr: 'flash', trd: .15 });
  B.sfx(3.0, 'ГҮРС!');                                 // Kazakh comic SFX word
  s(4.5, 'black', {});
};
