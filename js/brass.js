/* Raven Band Instrument Care — horn, trombone, euphonium, tuba drawings + scenes.
   Builds on window.SceneKit from scenes.js. */
(function () {
  const K = window.SceneKit, C = K.C, an = K.an, lbl = K.lbl, svg = K.svg;
  const S = K.S;

  // gold tube helper (lacquered brass): dark edge, body, highlight
  const tube = (d, w = 7, o = '') => `<path d="${d}" fill="none" stroke="${C.goldD}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round" ${o}/><path d="${d}" fill="none" stroke="${C.gold}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const hi = (d, w = 1.6) => `<path d="${d}" fill="none" stroke="${C.goldL}" stroke-width="${w}" stroke-linecap="round" opacity=".85"/>`;
  const mp = (x, y, s, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">${K.mouthpieceBrass(0, 0, 1)}</g>`;

  /* ---------------- FRENCH HORN (bell left, rotary valves right) ---------------- */
  // Side view (reference: Yamaha double horn): big round wrap on the right, bell flaring out to the lower LEFT,
  // rotary valves on the right side of the wrap with levers sticking out, leadpipe up to the top right.
  function horn(x, y, s = 1, v = 'double', noMp = false) {
    const dbl = v === 'double';
    const rotor = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="12" fill="${C.gold}" stroke="${C.goldD}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="8" fill="#F1D27A" stroke="${C.goldD}"/><path d="M${cx - 5},${cy} h10 M${cx},${cy - 5} v10" stroke="${C.goldD}" stroke-width="1.2"/>`;
    const valves = dbl ? [[244, 72], [256, 98], [262, 124], [264, 150]] : [[256, 98], [262, 124], [264, 150]];
    let levers = '', rotors = '', loops = '';
    valves.forEach(([vx, vy], i) => {
      const thumb = dbl && i === 0;
      levers += thumb
        ? `<path d="M${vx + 6},${vy - 9} L${vx + 30},${vy - 30}" stroke="${C.goldD}" stroke-width="3"/><rect x="${vx + 26}" y="${vy - 38}" width="16" height="9" rx="3" fill="${C.gold}" stroke="${C.goldD}"/>`
        : `<path d="M${vx + 11},${vy + 3} L${vx + 48},${vy + 12}" stroke="${C.goldD}" stroke-width="3"/><rect x="${vx + 44}" y="${vy + 6}" width="20" height="10" rx="4" fill="${C.gold}" stroke="${C.goldD}"/>`;
      rotors += rotor(vx, vy);
      if (!thumb) loops += tube(`M${vx - 10},${vy - 6} Q${vx - 48},${vy - 34} ${vx - 72},${vy - 12} Q${vx - 80},${vy + 6} ${vx - 52},${vy + 8} L${vx - 12},${vy + 5}`, 5);
      if (dbl && !thumb) loops += tube(`M${vx - 9},${vy + 8} Q${vx - 30},${vy + 34} ${vx - 56},${vy + 30} Q${vx - 70},${vy + 22} ${vx - 50},${vy + 14} L${vx - 12},${vy + 9}`, 4);
    });
    return `<g transform="translate(${x},${y}) scale(${s})">
${tube('M222,26 A92,92 0 1 1 221.9,26', 10)}
${tube('M222,44 A78,78 0 1 1 221.9,44', 8)}
${tube('M160,170 A62,62 0 0 1 200,62', 6)}
${hi('M150,48 A88,88 0 0 1 300,76', 2.2)}
${tube('M196,44 Q150,44 146,82 Q144,108 176,108 L214,108', 6)}
${dbl ? tube('M232,56 Q264,40 290,64 Q300,84 280,96', 5) : ''}
${loops}
<path d="M210,204 Q150,200 108,172 Q76,148 48,60 L16,200 Q92,236 214,218 Z" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.8"/>
<path d="M200,212 Q120,212 70,180 Q46,160 34,128" fill="none" stroke="${C.goldL}" stroke-width="3.5" opacity=".85"/>
<ellipse cx="32" cy="130" rx="13" ry="72" transform="rotate(-11,32,130)" fill="#B98A22" stroke="${C.goldD}" stroke-width="2"/>
<ellipse cx="34" cy="130" rx="7" ry="58" transform="rotate(-11,34,130)" fill="#8E6A17"/>
${tube('M252,86 Q282,52 316,18', 5)}
<rect x="310" y="10" width="14" height="10" rx="2" fill="${C.gold}" stroke="${C.goldD}" transform="rotate(-50,317,15)"/>
${rotors}${levers}
${noMp ? '' : mp(350, -22, .34, 130)}
</g>`;
  }

  /* ---------------- TROMBONE (side view; split into bell section + slide) ---------------- */
  function tbnBell(v = 'straight') {
    const f = v === 'f';
    return `<g>
${tube('M120,84 L30,84 Q12,84 12,62 Q12,40 30,40 L188,40', 7)}
${hi('M32,37 L186,37')}
<path d="M180,33 Q216,30 238,0 L242,0 L242,84 L238,84 Q216,52 180,47 Z" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.6"/>
<ellipse cx="241" cy="42" rx="4" ry="42" fill="#B98A22" stroke="${C.goldD}"/>
<path d="M60,40 L60,84" stroke="${C.goldD}" stroke-width="3"/>
${f ? `${tube('M96,84 Q118,120 84,126 Q50,128 52,100 Q54,78 80,70', 6)}<circle cx="96" cy="84" r="10" fill="${C.gold}" stroke="${C.goldD}" stroke-width="2"/><circle cx="96" cy="84" r="5" fill="${C.goldL}" stroke="${C.goldD}"/><path d="M104,78 L124,62" stroke="${C.silverD}" stroke-width="3"/><rect x="120" y="56" width="10" height="8" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>` : ''}
<rect x="114" y="80" width="14" height="10" rx="3" fill="${C.silver}" stroke="${C.silverD}"/>
</g>`;
  }
  function tbnSlide(noMp = false) {
    return `<g>
<path d="M118,104 L150,104 M118,126 L150,126" stroke="${C.silverD}" stroke-width="7"/><path d="M118,104 L150,104 M118,126 L150,126" stroke="${C.silver}" stroke-width="5"/>
${tube('M146,104 L362,104 Q378,104 378,115 Q378,126 362,126 L146,126', 7)}
${hi('M150,101 L360,101')}
<path d="M132,104 L132,126 M340,104 L340,126" stroke="${C.silverD}" stroke-width="4"/>
<circle cx="132" cy="104" r="5" fill="${C.silver}" stroke="${C.silverD}"/>
<g transform="translate(372,126)"><rect x="-4" y="0" width="8" height="6" fill="${C.goldD}"/><rect x="-14" y="5" width="20" height="4" rx="2" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".8"/></g>
<path d="M118,126 L120,90" stroke="${C.silverD}" stroke-width="7"/><path d="M118,126 L120,90" stroke="${C.silver}" stroke-width="5"/>
${noMp ? '' : mp(62, 104, .38)}
</g>`;
  }
  function trombone(x, y, s = 1, v = 'straight', noMp = false) {
    return `<g transform="translate(${x},${y}) scale(${s})">${tbnBell(v)}${tbnSlide(noMp)}</g>`;
  }

  /* ---------------- EUPHONIUM / TUBA (upright, bell up) ---------------- */
  // opts: comp (4th side valve + comp loops), tuba (4 top valves, bigger, mirrored)
  function upright(x, y, s = 1, o = {}) {
    const tb = !!o.tuba, w = tb ? 14 : 10, nTop = tb ? 4 : 3;
    let valves = '', vslides = '';
    for (let i = 0; i < nTop; i++) {
      const vx = 84 + i * 22;
      vslides += tube(`M${vx + 9},138 L${vx + 9},${150 + i * 6} Q${vx + 9},${166 + i * 6} ${vx - 6},${166 + i * 6} Q${vx - 20},${166 + i * 6} ${vx - 20},${150 + i * 6} L${vx - 20},140`, 4);
      valves += `<rect x="${vx + 6}" y="44" width="5" height="16" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".8"/><ellipse cx="${vx + 9}" cy="42" rx="9" ry="3.5" fill="${C.pearl}" stroke="${C.silverD}"/>
<rect x="${vx - 2}" y="58" width="22" height="8" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>
<rect x="${vx}" y="66" width="18" height="74" rx="2" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/><rect x="${vx + 3}" y="68" width="3" height="70" fill="${C.goldL}" opacity=".7"/>
<rect x="${vx - 2}" y="138" width="22" height="8" rx="2" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/>`;
    }
    const comp = o.comp ? `${tube('M84,76 Q60,70 58,92 Q56,112 82,110', 4)}${tube('M150,76 Q170,70 170,92', 4)}
<g><rect x="34" y="104" width="40" height="16" rx="3" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/><rect x="26" y="106" width="9" height="12" rx="2" fill="${C.silver}" stroke="${C.silverD}"/><ellipse cx="24" cy="112" rx="3" ry="8" fill="${C.pearl}" stroke="${C.silverD}"/></g>` : '';
    const body = `
${tube(`M44,60 L44,200 Q44,232 84,232 L140,232 Q176,232 176,200 L174,128`, w + 4)}
${tube(`M44,60 Q44,20 78,20 L112,20 Q140,20 140,50 L138,64`, w)}
${hi('M40,70 L40,196')}
<path d="M${166 - w},200 L${160 - w / 2},96 Q${156 - w},42 ${118 - w * 2},8 L${232 + w * 2},8 Q${196 + w},42 ${192 + w / 2},96 L${188 + w},200 Z" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.8"/>
<path d="M${172 - w / 2},196 L${170 - w / 2},96 Q${168 - w / 2},48 ${136 - w},14" fill="none" stroke="${C.goldL}" stroke-width="3" opacity=".8"/>
<ellipse cx="${175}" cy="8" rx="${57 + w * 2}" ry="6" fill="#B98A22" stroke="${C.goldD}"/>
<g transform="translate(46,40)"><rect x="-4" y="0" width="8" height="6" fill="${C.goldD}"/><rect x="-14" y="5" width="20" height="4" rx="2" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".8"/></g>
${comp}${vslides}${valves}
${tube(`M150,96 Q190,86 ${tb ? 224 : 214},84`, 5)}
<rect x="${tb ? 218 : 208}" y="79" width="12" height="10" rx="2" fill="${C.gold}" stroke="${C.goldD}"/>
${o.noMp ? '' : mp(tb ? 220 : 210, 84, tb ? .5 : .42, 180)}`;
    return `<g transform="translate(${x},${y}) scale(${s})">${body}</g>`;
  }
  const euphonium = (x, y, s, v, noMp) => upright(x, y, s, { comp: v === 'comp', noMp });
  const tuba = (x, y, s, v, noMp) => upright(x, y, s, { tuba: true, noMp });

  /* full views + "where is it" spots (400x240 frame) */
  Object.assign(K.FULL, {
    horn: (v) => horn(46, 30, .8, v || 'double'),
    trombone: (v) => trombone(8, 50, 1.0, v || 'straight'),
    euphonium: (v) => euphonium(110, 8, .8, v || 'noncomp'),
    tuba: (v) => tuba(105, 8, .8, v)
  });
  Object.assign(K.SPOTS, {
    horn: { rotors: [252, 118, 34], levers: [292, 124, 24], mainSlide: [182, 88, 26], leadpipe: [288, 58, 22], mouthpiece: [320, 18, 18], slides: [214, 116, 38] },
    trombone: { slide: [260, 165, 40], stockings: [180, 165, 36], lock: [140, 154, 16], waterKey: [380, 180, 16], tuningSlide: [26, 112, 26], bellLock: [128, 136, 18], mouthpiece: [82, 154, 22], rotor: [104, 134, 20] },
    euphonium: { valves: [198, 88, 34], mainSlide: [182, 24, 26], waterKey: [147, 43, 14], mouthpiece: [290, 75, 20], valveSlides: [186, 136, 30], comp: [150, 88, 28] },
    tuba: { valves: [201, 88, 40], mainSlide: [177, 24, 26], waterKey: [142, 43, 14], mouthpiece: [293, 75, 20], valveSlides: [193, 140, 34] }
  });

  /* ---------------- generic: wipe + case for these instruments ---------------- */
  const BIG = {
    horn: { full: K.FULL.horn, draw: (x, y, s, v) => horn(x, y, s, v, true), box: [330, 210], mpHome: [346, -14, .34, 125] },
    euphonium: { full: K.FULL.euphonium, draw: (x, y, s, v) => euphonium(x, y, s, v, true), box: [250, 236], mpHome: [210, 84, .42, 180] },
    tuba: { full: K.FULL.tuba, draw: (x, y, s, v) => tuba(x, y, s, v, true), box: [260, 236], mpHome: [220, 84, .5, 180] }
  };
  const oldWipe = S.wipe;
  S.wipe = (p) => {
    if (!K.FULL[p.t] || ['trumpet', 'clarinet'].includes(p.t)) return oldWipe(p);
    return svg(`${K.FULL[p.t](p.v)}
<g ${an('wipe', { x: '150px', d: '2.4s' })}>${K.cloth(130, 110)}</g>
${K.sparkle(90, 60, '0s')}${K.sparkle(280, 50, '.6s')}${K.sparkle(320, 180, '1.1s')}
<rect x="40" y="214" width="320" height="24" rx="8" fill="#fff" opacity=".9"/>${lbl(200, 231, p.label || 'Soft cloth — wipe off fingerprints', { b: 1 })}`, 'Wiping the instrument with a soft cloth');
  };

  const oldCase = S.inCase;
  S.inCase = (p) => {
    if (p.t === 'trombone') {
      const k = .78, v = p.v;
      const bell = (dx, dy) => `<g transform="translate(${dx},${dy}) scale(${k})">${tbnBell(v)}</g>`;
      const slide = (dx, dy) => `<g transform="translate(${dx},${dy}) scale(${k})">${tbnSlide(true)}</g>`;
      const mpS = [300, 112], mpK = .38 * k;
      return svg(K.caseShell(`${K.slot(bell(70, 72))}${K.slot(slide(-30, 118))}${K.slot(`<g transform="translate(${mpS[0]},${mpS[1]}) scale(${mpK})">${K.mouthpieceBrass(0, 0, 1)}</g>`)}
<g ${an('place', { x: '-30px', y: '-110px', d: '6s', dl: '.2s' })}>${bell(70, 72)}</g>
<g ${an('place', { x: '30px', y: '-120px', d: '6s', dl: '.5s' })}>${slide(-30, 118)}</g>
<g ${an('place', { x: '-210px', y: '-30px', d: '6s' })}><g transform="translate(${mpS[0]},${mpS[1]}) scale(${mpK})">${K.mouthpieceBrass(0, 0, 1)}</g></g>`), 'Taking the trombone apart and placing the bell section, slide and mouthpiece in their slots');
    }
    const B = BIG[p.t];
    if (!B) return oldCase(p);
    const k = Math.min(300 / B.box[0], 124 / B.box[1]);
    const bx = 200 - B.box[0] * k / 2 - 30, by = 96;
    const mpS = [326, 120];
    const body = B.draw(bx, by, k, p.v);
    return svg(K.caseShell(`${K.slot(body)}${K.slot(mp(mpS[0], mpS[1], .3, 0))}
<g ${an('place', { x: '0px', y: '-70px', d: '6s', dl: '.25s' })}>${body}</g>
<g ${an('place', { x: '-60px', y: '-90px', d: '6s' })}>${mp(mpS[0], mpS[1], .3, 0)}</g>`), 'Taking the mouthpiece out and placing the instrument and mouthpiece in their slots');
  };

  /* ---------------- horn scenes ---------------- */
  // Rotary valve: press the lever, pull the slide, drip rotor oil into the open tube.
  S.rotorOil = () => svg(`
<circle cx="110" cy="124" r="52" fill="${C.gold}" stroke="${C.goldD}" stroke-width="3"/>
<circle cx="110" cy="124" r="34" fill="${C.goldL}" stroke="${C.goldD}" stroke-width="2"/>
<circle cx="110" cy="124" r="5" fill="${C.goldD}"/>
<path d="M150,96 L196,96 M150,152 L196,152" stroke="${C.goldD}" stroke-width="18"/><path d="M150,96 L196,96 M150,152 L196,152" stroke="${C.gold}" stroke-width="14"/>
<g ${an('move', { x: '74px', d: '6s' })}>
  <path d="M166,96 L210,96 M166,152 L210,152" stroke="${C.rawD}" stroke-width="12"/><path d="M166,96 L210,96 M166,152 L210,152" stroke="${C.raw}" stroke-width="9"/>
  ${tube('M210,96 L250,96 Q284,96 284,124 Q284,152 250,152 L210,152', 14)}
</g>
<g ${an('show', { d: '6s' })}>${K.okBox(184, 82, 30, 28)}<g transform="translate(232,30) rotate(-35)"><rect x="-12" y="0" width="24" height="42" rx="5" fill="#4A90D9" stroke="#1F5FA3" stroke-width="2"/><path d="M-5,0 L-3,-14 L3,-14 L5,0 Z" fill="#fff" stroke="#1F5FA3"/><text x="0" y="27" class="lbl s" text-anchor="middle" fill="#fff">ROTOR</text></g></g>
<path ${an('drop', { x: '-18px', y: '34px', d: '6s' })} d="M216,52 q-5,9 0,12 q5,-3 0,-12" fill="${C.grease}" stroke="${C.goldD}"/>
<path ${an('drop', { x: '-18px', y: '38px', d: '6s', dl: '.35s' })} d="M216,52 q-5,9 0,12 q5,-3 0,-12" fill="${C.grease}" stroke="${C.goldD}"/>
${lbl(110, 40, 'Press the lever,', { b: 1 })}${lbl(110, 58, 'then pull the slide', { b: 1 })}
${lbl(200, 206, '2–3 drops of ROTOR oil into the open tube', { b: 1 })}
${lbl(200, 226, 'Push the slide back in, then work the lever', { s: 1 })}`, 'Pressing the lever, pulling a valve slide and dripping rotor oil into the tube');

  // Front of a rotor: stop arm, spindle, one drop on the spindle and one on the back bearing.
  S.spindleOil = () => svg(`
<g transform="translate(130,124)">
<circle r="58" fill="${C.gold}" stroke="${C.goldD}" stroke-width="3"/>
<circle r="44" fill="${C.goldL}" stroke="${C.goldD}" stroke-width="2"/>
<g ${an('rot', { r: '35deg', d: '5s' })}><path d="M-34,-6 L34,-6 L34,6 L-34,6 Z" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/><rect x="-6" y="-30" width="12" height="60" rx="3" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/></g>
<rect x="-50" y="-48" width="10" height="14" rx="3" fill="${C.cork}" stroke="${C.corkD}"/><rect x="40" y="34" width="10" height="14" rx="3" fill="${C.cork}" stroke="${C.corkD}"/>
<circle r="7" fill="${C.silverD}" stroke="#555"/>
${K.okBox(-14, -14, 28, 28)}
</g>
<path ${an('drop', { y: '70px', d: '5s' })} d="M130,46 q-5,9 0,12 q5,-3 0,-12" fill="${C.grease}" stroke="${C.goldD}"/>
<g transform="translate(300,124)"><circle r="40" fill="${C.gold}" stroke="${C.goldD}" stroke-width="3"/><circle r="24" fill="#C9A245" stroke="${C.goldD}" stroke-width="2"/><circle r="6" fill="${C.goldD}"/>${K.okBox(-30, -30, 60, 60)}</g>
<path ${an('drop', { y: '60px', d: '5s', dl: '1.2s' })} d="M300,56 q-5,9 0,12 q5,-3 0,-12" fill="${C.grease}" stroke="${C.goldD}"/>
${lbl(130, 30, 'Front: spindle under the stop arm', { s: 1 })}${lbl(300, 30, 'Back: bearing', { s: 1 })}
${lbl(200, 212, 'ONE drop of spindle/bearing oil on each', { b: 1 })}
${lbl(200, 232, 'Work the lever, then wipe off the extra', { s: 1 })}`, 'One drop of spindle oil on the front spindle and one on the back bearing');

  // Dump water from the horn: turn it like a steering wheel so water runs out the leadpipe.
  S.hornDump = () => {
    let drops = '';
    for (let i = 0; i < 3; i++) drops += `<path ${an('drop', { y: '22px', d: '5s', dl: (i * .3) + 's' })} d="M284,186 q-5,9 0,12 q5,-3 0,-12" fill="${C.waterD}"/>`;
    return svg(`
<g ${an('rot', { r: '75deg', d: '5s', o: '50% 50%' })}>${horn(90, 30, .62, 'double', true)}</g>
${drops}
${lbl(330, 40, 'Mouthpiece', { b: 1 })}${lbl(330, 58, 'out first', { b: 1 })}
${lbl(200, 214, 'Slowly turn the horn like a steering wheel', { b: 1 })}
${lbl(200, 232, 'Still hear water? Pull the main slide and dump it.', { s: 1 })}`, 'Turning the horn to pour water out of the leadpipe');
  };

  /* ---------------- trombone scenes ---------------- */
  S.slideLock = () => svg(`
<path d="M60,90 L360,90 M60,150 L360,150" stroke="${C.goldD}" stroke-width="16"/><path d="M60,90 L360,90 M60,150 L360,150" stroke="${C.gold}" stroke-width="12"/>
<path d="M150,90 L150,150" stroke="${C.silverD}" stroke-width="10"/>
<g ${an('rot', { r: '90deg', d: '4s' })}><circle cx="150" cy="90" r="18" fill="${C.silver}" stroke="${C.silverD}" stroke-width="3"/><rect x="146" y="70" width="8" height="12" rx="2" fill="${C.silverD}"/></g>
<g ${an('show-late', { d: '4s' })}>${lbl(260, 128, 'LOCKED', { b: 1, fill: C.green })}${K.okBox(124, 64, 52, 52)}</g>
${lbl(200, 40, 'Slide lock ON whenever you are not playing', { b: 1 })}
${lbl(200, 214, 'A slide that slips off and hits the floor gets dented —', { s: 1 })}${lbl(200, 232, 'and a dented slide stops working.', { s: 1 })}`, 'Turning the slide lock on');

  S.tbnApart = (p) => svg(`
<g transform="translate(36,48) scale(.84)">
  <g ${an('move', { x: '-20px', y: '-26px', d: '5s', dl: '.4s' })}>${tbnBell(p.v)}</g>
  <g ${an('move', { x: '18px', y: '24px', d: '5s', dl: '.4s' })}>${tbnSlide(true)}</g>
</g>
<g ${an('show', { d: '5s' })}>${K.twist(137, 120, 12)}${K.okBox(122, 106, 32, 32)}</g>
${lbl(200, 22, 'Slide LOCKED. Loosen the bell lock nut.', { b: 1 })}
${lbl(200, 206, 'Lift the bell section off. Hold the slide by its braces —', { s: 1 })}${lbl(200, 224, 'never by the slide tubes.', { s: 1 })}`, 'Loosening the bell lock and separating the bell section from the slide');

  // Slide cream on the stockings, then a mist of water.
  S.slideCream = (p) => {
    const oil = p.kind === 'oil';
    let dots = '', mist = '';
    [252, 270, 288].forEach(x => { dots += `<circle cx="${x}" cy="96" r="3.5" fill="#fff" stroke="#bbb"/><circle cx="${x}" cy="146" r="3.5" fill="#fff" stroke="#bbb"/>`; });
    for (let i = 0; i < 9; i++) mist += `<circle cx="${236 + (i % 3) * 22 + (i % 2) * 6}" cy="${70 + Math.floor(i / 3) * 6 + (i % 2) * 70}" r="2" fill="${C.waterD}" opacity=".7"/>`;
    return svg(`
<path d="M30,96 L300,96 M30,146 L300,146" stroke="${C.silverD}" stroke-width="11"/><path d="M30,96 L300,96 M30,146 L300,146" stroke="${C.silver}" stroke-width="8"/>
<path d="M236,96 L300,96 M236,146 L300,146" stroke="${C.silverD}" stroke-width="14"/><path d="M236,96 L300,96 M236,146 L300,146" stroke="#E6ECF1" stroke-width="10"/>
<path d="M30,96 L30,146" stroke="${C.silverD}" stroke-width="5"/>
<g ${an('show', { d: '7s' })}>${dots}${K.okBox(230, 84, 76, 74)}</g>
<g ${an('show-late', { d: '7s' })}>${oil ? '' : mist}<g transform="translate(320,36)"><rect x="-12" y="0" width="24" height="44" rx="6" fill="#9FD3F2" stroke="#3A8CC2" stroke-width="2"/><rect x="-8" y="-12" width="16" height="12" fill="#3A8CC2"/><rect x="-22" y="-10" width="12" height="5" fill="#3A8CC2"/></g></g>
<g ${an('move', { x: '120px', d: '7s' })}>
  ${tube('M186,96 L330,96 Q356,96 356,121 Q356,146 330,146 L186,146', 13)}
</g>
${lbl(200, 40, 'Outer slide off. Wipe the inner slide.', { b: 1 })}
${lbl(200, 196, oil ? 'A few drops of slide oil on the stockings' : 'Small dots of slide cream on the stockings', { b: 1 })}
${lbl(200, 216, oil ? 'Slide it back on and move it to spread' : 'Slide it back on, then mist with water', { s: 1 })}
${lbl(268, 74, 'Stockings', { s: 1 })}`, 'Putting slide cream on the trombone slide stockings and misting it with water');
  };

  // Cleaning rod with cloth through the outer slide.
  S.slideRod = () => svg(`
<rect x="20" y="100" width="360" height="44" rx="22" fill="${C.goldD}"/>
<rect x="26" y="106" width="348" height="32" rx="16" fill="#F7E7B5"/>
<g ${an('wipe', { x: '200px', d: '4s' })}>
  <line x1="-300" y1="122" x2="80" y2="122" stroke="${C.silverD}" stroke-width="4"/>
  <rect x="60" y="110" width="44" height="24" rx="10" fill="#fff" stroke="#bbb" stroke-width="2"/>
  <path d="M66,112 l6,20 M76,112 l6,20 M86,112 l6,20" stroke="#ddd"/>
</g>
<rect x="20" y="100" width="360" height="6" fill="${C.gold}"/><rect x="20" y="138" width="360" height="6" fill="${C.gold}"/>
${lbl(200, 64, 'Cleaning rod + cloth through each outer slide tube', { b: 1 })}
${lbl(200, 186, 'Wrap the cloth all the way over the tip —', { s: 1 })}${lbl(200, 204, 'bare metal can scratch the inside of the slide', { s: 1, fill: C.red })}`, 'Pushing a cleaning rod wrapped in cloth through the outer slide');

  /* ---------------- valve-count aware valve oil label for euph/tuba ---------------- */
})();
