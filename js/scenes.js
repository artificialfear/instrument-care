/* Raven Band Instrument Care — animated SVG scenes.
   Each scene is a function returning an <svg> string (viewBox 400x240).
   Motion comes from the .an-* CSS classes in css/app.css; per-element
   distances/timing are passed as CSS variables (--x, --y, --r, --d, --dl, --o). */
(function () {
  const C = {
    gold: '#E8B93F', goldD: '#9C7414', goldL: '#F6DC8C',
    silver: '#D3DAE1', silverD: '#7B8794',
    black: '#2E2E33', blackD: '#111114', chan: '#9AA0A6',
    cork: '#C99A5B', corkD: '#8E6530',
    water: '#8FD0F5', waterD: '#3A9AD9',
    cloth: '#F4A261', clothD: '#C46F2A',
    red: '#D93025', green: '#1E8E3E', blue: '#2F6FDE',
    wood: '#A0633A', woodD: '#6B3F20', head: '#F3EBDD', headD: '#B9AE9A',
    ink: '#33363B', grease: '#FFE27A', skin: '#E9B48E', skinD: '#B57F57',
    raw: '#B9874A', rawD: '#7A5526', pearl: '#FBF6EA',
    copper: '#C27C4E', copperD: '#7E4A28', bag: '#2B4C7E', bagD: '#1A2F50'
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function svg(inner, label) {
    return `<svg viewBox="0 0 400 240" class="scene" role="img" aria-label="${esc(label || '')}" xmlns="http://www.w3.org/2000/svg">
<defs><filter id="dil" x="-10%" y="-10%" width="120%" height="120%"><feMorphology operator="dilate" radius="3.5"/></filter><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.blue}"/></marker></defs>
${inner}</svg>`;
  }
  // animation attribute helper
  function an(type, vars) {
    const st = Object.entries(vars || {}).map(([k, v]) => `--${k}:${v}`).join(';');
    return `class="an an-${type}" style="${st}"`;
  }
  function lbl(x, y, t, o = {}) {
    return `<text x="${x}" y="${y}" class="lbl${o.b ? ' b' : ''}${o.s ? ' s' : ''}" text-anchor="${o.a || 'middle'}"${o.fill ? ` fill="${o.fill}"` : ''}>${esc(t)}</text>`;
  }
  function arrow(x1, y1, x2, y2) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.blue}" stroke-width="3" stroke-linecap="round" marker-end="url(#ah)"/>`;
  }
  function twist(cx, cy, r) {
    return `<path d="M${cx - r},${cy} A${r},${r} 0 1 1 ${cx},${cy + r}" fill="none" stroke="${C.blue}" stroke-width="3" marker-end="url(#ah)"/>`;
  }
  const bigX = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="#fff" stroke="${C.red}" stroke-width="6"/><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/></g>`;
  const bigCheck = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="#fff" stroke="${C.green}" stroke-width="6"/><path d="M-14,0 L-4,11 L15,-12" fill="none" stroke="${C.green}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const sparkle = (x, y, dl) => `<g ${an('show', { dl: dl || '0s' })}><path d="M${x},${y - 9} L${x + 2.5},${y - 2.5} L${x + 9},${y} L${x + 2.5},${y + 2.5} L${x},${y + 9} L${x - 2.5},${y + 2.5} L${x - 9},${y} L${x - 2.5},${y - 2.5} Z" fill="${C.grease}" stroke="${C.goldD}" stroke-width="1"/></g>`;

  /* ---------- reusable drawings ---------- */
  // Side view, mouthpiece left, bell right. Approx 345 x 150.
  function trumpet(x = 40, y = 60, s = 1, noMp = false) {
    const tube = (d, w = 7) => `<path d="${d}" fill="none" stroke="${C.goldD}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.gold}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.goldL}" stroke-width="1.5" stroke-linecap="round" opacity=".8" transform="translate(0,-1.5)"/>`;
    let valves = '';
    for (let i = 0; i < 3; i++) {
      const vx = 150 + i * 23;
      valves += `<rect x="${vx + 7}" y="8" width="4" height="16" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".8"/>
<ellipse cx="${vx + 9}" cy="7" rx="9" ry="3.5" fill="${C.pearl}" stroke="${C.silverD}"/>
<rect x="${vx - 2}" y="23" width="22" height="9" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>
<path d="M${vx + 1},24 v7 M${vx + 5},24 v7 M${vx + 9},24 v7 M${vx + 13},24 v7 M${vx + 17},24 v7" stroke="${C.silverD}" stroke-width=".6"/>
<rect x="${vx}" y="32" width="18" height="88" rx="2" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/>
<rect x="${vx + 3}" y="34" width="3" height="84" fill="${C.goldL}" opacity=".7"/>
<rect x="${vx - 1}" y="68" width="20" height="5" fill="${C.goldD}" opacity=".35"/>
<rect x="${vx - 2}" y="118" width="22" height="9" rx="2" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/>`;
    }
    return `<g transform="translate(${x},${y}) scale(${s})">
${tube('M298,40 L84,40 Q52,40 52,68 Q52,96 84,96 L152,96')}
${tube('M32,68 L248,68 Q280,68 280,94 Q280,120 248,120 L212,120', 6)}
<g transform="translate(270,121)"><rect x="-3" y="0" width="6" height="7" fill="${C.goldD}"/><rect x="-14" y="6" width="22" height="4" rx="2" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".8"/></g>
${tube('M152,106 L118,106 Q106,106 106,114 Q106,122 118,122 L152,122', 5)}
${tube('M214,132 L246,132 Q256,132 256,139 Q256,146 246,146 L196,146 L196,128', 5)}
<circle cx="232" cy="153" r="5" fill="none" stroke="${C.silverD}" stroke-width="2.5"/>
${valves}
<path d="M286,35 Q318,32 340,0 L344,0 L344,80 L340,80 Q318,48 286,45 Z" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/>
<path d="M292,37 Q320,32 338,6" fill="none" stroke="${C.goldL}" stroke-width="2"/>
<ellipse cx="343" cy="40" rx="4" ry="40" fill="${C.goldD}"/><ellipse cx="342" cy="40" rx="2.5" ry="38" fill="#B98A22"/>
<rect x="22" y="63" width="14" height="10" rx="2" fill="${C.gold}" stroke="${C.goldD}"/>
${noMp ? '' : `<g transform="translate(-28,68) scale(.36)">${mouthpieceBrass(0, 0, 1)}</g>`}
</g>`;
  }

  // clarinet pieces, horizontal; returns array of [svgString] so scenes can animate each
  // Clarinet pieces, horizontal, mouthpiece on the LEFT. Body is 18 tall (±9).
  // Tenons (cork) are drawn separately so the assembled view can hide them inside the sockets.
  // Mouthpiece: tenon right. Barrel: sockets both ends. Upper joint: tenon left (into barrel), socket right.
  // Lower joint: tenons both ends. Bell: socket left.
  function clarinetPieces() {
    const cork = (x, w = 14) => `<rect x="${x}" y="-7.5" width="${w}" height="15" rx="2" fill="${C.cork}" stroke="${C.corkD}" stroke-width="1"/><path d="M${x + 3},-6 v12 M${x + 7},-6 v12 M${x + 11},-6 v12" stroke="${C.corkD}" stroke-width=".6" opacity=".5"/>`;
    const ring = (x) => `<rect x="${x}" y="-10.5" width="4" height="21" rx="1" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".8"/>`;
    const hole = (x, ringed) => ringed
      ? `<circle cx="${x}" cy="0" r="4" fill="${C.blackD}"/><circle cx="${x}" cy="0" r="5.6" fill="none" stroke="${C.silver}" stroke-width="2.2"/>`
      : `<circle cx="${x}" cy="0" r="3.6" fill="${C.blackD}" stroke="#555" stroke-width="1"/>`;
    const sh = (w) => `<rect x="0" y="-9" width="${w}" height="3" fill="#4A4A52"/>`;
    return [
      { name: 'mouthpiece', w: 40,
        ten: cork(40),
        body: `<path d="M0,-3 Q1,-6 6,-6.5 L34,-9 L40,-9 L40,9 L6,8 L1,7 Q0,6 0,3 Z" fill="${C.black}"/>
<path d="M2,6.5 L34,8.5" stroke="#EBD49A" stroke-width="3"/>
<rect x="16" y="-11" width="13" height="22" rx="3" fill="${C.silver}" stroke="${C.silverD}"/><rect x="18" y="10" width="3" height="4" fill="${C.silverD}"/><rect x="24" y="10" width="3" height="4" fill="${C.silverD}"/>` },
      { name: 'barrel', w: 30,
        ten: '',
        body: `<path d="M0,-10.5 Q15,-12.5 30,-10.5 L30,10.5 Q15,12.5 0,10.5 Z" fill="${C.black}"/>${sh(30)}${ring(0)}${ring(26)}` },
      { name: 'upper joint', w: 104,
        ten: cork(-14),
        body: `<rect x="0" y="-9" width="104" height="18" rx="2" fill="${C.black}"/>${sh(104)}
<path d="M6,-6 L44,-6" stroke="${C.silver}" stroke-width="1.6"/>
<rect x="8" y="-12" width="10" height="4" rx="2" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/><rect x="22" y="-12" width="12" height="4" rx="2" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>
<ellipse cx="28" cy="4" rx="5" ry="3" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>
${hole(50, false)}${hole(68, true)}${hole(86, true)}
<path d="M50,-6.5 L98,-6.5" stroke="${C.silver}" stroke-width="1.6"/>
<rect x="94" y="-12" width="14" height="4" rx="1.5" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>
${ring(100)}` },
      { name: 'lower joint', w: 112,
        ten: cork(-14) + cork(112, 12),
        body: `<rect x="0" y="-9" width="112" height="18" rx="2" fill="${C.black}"/>${sh(112)}
<rect x="-4" y="-12" width="14" height="4" rx="1.5" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>
${hole(24, true)}${hole(42, true)}${hole(60, true)}
<path d="M14,-6.5 L74,-6.5" stroke="${C.silver}" stroke-width="1.6"/>
<rect x="70" y="2" width="10" height="5" rx="2.5" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>
<rect x="84" y="-7" width="14" height="5" rx="2.5" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/><rect x="86" y="-1" width="14" height="5" rx="2.5" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/><rect x="90" y="5" width="14" height="5" rx="2.5" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>
<path d="M76,-6.5 L106,-6.5" stroke="${C.silver}" stroke-width="1.6"/>` },
      { name: 'bell', w: 50,
        ten: '',
        body: `<path d="M0,-10 L24,-11 Q40,-14 50,-27 L50,27 Q40,14 24,11 L0,10 Z" fill="${C.black}"/><path d="M4,-8 L24,-9 Q38,-12 47,-23" fill="none" stroke="#4A4A52" stroke-width="2.5"/>${ring(0)}` }
    ].map(p => ({ ...p, d: p.ten + p.body }));
  }
  function clarinet(x, y, s = 1) {
    let cx = 0, out = '';
    for (const p of clarinetPieces()) { out += `<g transform="translate(${cx},0)">${p.body}</g>`; cx += p.w; }
    return `<g transform="translate(${x},${y}) scale(${s})">${out}</g>`;
  }

  // Snare drum, side view: hoops with claw hooks, tube lugs and tension rods, strainer (right), butt plate (left), wires under the bottom head.
  function snare(x, y, s = 1, o = {}) {
    let lugs = '', rods = '';
    for (let i = 0; i < 5; i++) {
      const lx = 14 + i * 32;
      lugs += `<rect x="${lx}" y="12" width="9" height="26" rx="4" fill="${C.silver}" stroke="${C.silverD}"/>`;
      rods += `<rect x="${lx + 3}" y="-9" width="3" height="21" fill="${C.silverD}"/><rect x="${lx + 3}" y="38" width="3" height="21" fill="${C.silverD}"/><rect x="${lx}" y="-11" width="9" height="4" rx="1" fill="${C.silver}" stroke="${C.silverD}" stroke-width=".6"/>`;
    }
    let wires = '';
    for (let i = 0; i < 13; i++) wires += `<path d="M${14 + i * 11},62 q3,4 5.5,0 t5.5,0" fill="none" stroke="${C.silverD}" stroke-width="1.4"/>`;
    return `<g transform="translate(${x},${y}) scale(${s})">
<rect x="0" y="0" width="172" height="50" rx="3" fill="#2F5DA8" stroke="#1D3E73" stroke-width="2"/>
<rect x="0" y="4" width="172" height="6" fill="#5A86CF" opacity=".7"/>
<circle cx="60" cy="25" r="3" fill="#1D3E73" stroke="${C.silver}"/>
${rods}${lugs}
<rect x="-4" y="-6" width="180" height="9" rx="3" fill="${C.silver}" stroke="${C.silverD}"/>
<rect x="-4" y="47" width="180" height="9" rx="3" fill="${C.silver}" stroke="${C.silverD}"/>
<ellipse cx="86" cy="-6" rx="90" ry="3.5" fill="${C.head}" stroke="${C.headD}"/>
<rect x="-6" y="18" width="10" height="16" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>
<rect x="164" y="16" width="12" height="22" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>
${o.noLever ? '' : `<rect x="172" y="10" width="6" height="22" rx="3" fill="${C.ink}" transform="rotate(-20,175,32)"/>`}
<g class="wires">${o.noWires ? '' : wires}</g>
</g>`;
  }

  // Keyboard (marimba/xylophone/bells), top view: naturals row in front, accidentals row behind in groups of 2 and 3.
  function keyboard(x, y, s = 1, metal = false) {
    const fill = metal ? C.silver : C.wood, st = metal ? C.silverD : C.woodD;
    let bars = '';
    for (let i = 0; i < 8; i++) {
      const h = 64 - i * 2, bx = i * 36;
      bars += `<rect x="${bx}" y="58" width="30" height="${h}" rx="3" fill="${fill}" stroke="${st}" stroke-width="1.5"/><circle cx="${bx + 15}" cy="66" r="2" fill="${C.ink}"/><circle cx="${bx + 15}" cy="${58 + h - 8}" r="2" fill="${C.ink}"/>`;
    }
    [0, 1, 3, 4, 5].forEach((i, k) => {
      const h = 50 - k * 2, bx = i * 36 + 18;
      bars += `<rect x="${bx}" y="${52 - h}" width="28" height="${h}" rx="3" fill="${fill}" stroke="${st}" stroke-width="1.5"/><circle cx="${bx + 14}" cy="${52 - h + 7}" r="2" fill="${C.ink}"/><circle cx="${bx + 14}" cy="45" r="2" fill="${C.ink}"/>`;
    });
    return `<g transform="translate(${x},${y}) scale(${s})">
<rect x="-10" y="64" width="300" height="5" fill="${C.ink}" opacity=".55"/><rect x="-10" y="108" width="300" height="5" fill="${C.ink}" opacity=".55"/>
<rect x="-10" y="6" width="300" height="5" fill="${C.ink}" opacity=".55"/><rect x="-10" y="42" width="300" height="5" fill="${C.ink}" opacity=".55"/>
${bars}</g>`;
  }

  // Pedal timpani, front view: copper bowl, head, counter hoop with tension rods, tuning gauge, struts, pedal.
  function timpani(x, y, s = 1) {
    let rods = '';
    [-62, -30, 30, 62].forEach(rx => rods += `<rect x="${rx - 2}" y="2" width="4" height="${rx * rx > 2000 ? 18 : 22}" fill="${C.silverD}"/><circle cx="${rx}" cy="-3" r="3.5" fill="${C.silver}" stroke="${C.silverD}"/>`);
    return `<g transform="translate(${x},${y}) scale(${s})">
<path d="M-52,70 L-66,126 M52,70 L66,126 M0,96 L0,118" stroke="${C.silverD}" stroke-width="5" stroke-linecap="round"/>
<path d="M-14,114 L26,114 L36,128 L-14,128 Z" fill="${C.ink}"/><rect x="-14" y="110" width="28" height="6" rx="2" fill="#555"/>
<path d="M-75,0 Q-75,90 0,98 Q75,90 75,0 Z" fill="${C.copper}" stroke="${C.copperD}" stroke-width="2"/>
<path d="M-55,12 Q-50,60 -20,80" fill="none" stroke="#E7A87D" stroke-width="5" opacity=".7"/>
${rods}
<ellipse cx="0" cy="0" rx="78" ry="13" fill="${C.head}" stroke="${C.headD}" stroke-width="2"/>
<rect x="-80" y="-3" width="160" height="7" rx="3" fill="${C.silver}" stroke="${C.silverD}"/>
<g transform="translate(70,-6)"><rect x="0" y="-26" width="4" height="30" fill="${C.silverD}"/><rect x="-6" y="-34" width="18" height="10" rx="2" fill="#fff" stroke="${C.silverD}"/><path d="M-3,-29 h12" stroke="${C.ink}" stroke-width=".8"/></g>
</g>`;
  }

  // Side profile: rim + cup at left, throat, long tapering shank to the right. ~150 long.
  function mouthpieceBrass(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
<path d="M0,-23 Q0,-28 5,-28 L8,-28 Q15,-27 21,-19 Q29,-10 39,-9 L56,-11 L150,-7.5 L150,7.5 L56,11 L39,9 Q29,10 21,19 Q15,27 8,28 L5,28 Q0,28 0,23 Z" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/>
<path d="M4,-26 L4,26" stroke="${C.silverD}" stroke-width="1.2"/>
<path d="M10,-24 Q17,-20 22,-14 Q30,-7 40,-6 L56,-7.5 L148,-4.5" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/>
<path d="M56,-11 L56,11" stroke="${C.silverD}" stroke-width="1"/>
</g>`;
  }

  // Reed, top view, tip UP. 26 wide x 130 long. Bark at the butt, U-shaped vamp toward the tip.
  function reedV(x, y, sx = 1, sy, o = {}) {
    sy = sy || sx;
    const chip = o.chip ? `<path d="M9,6.5 L13,15 L17,5.5 Z" fill="#fff" stroke="#9C7A35" stroke-width=".8"/>` : '';
    const crack = o.crack ? `<path d="M15,7 L13.5,30 L15.5,48" fill="none" stroke="#6E5320" stroke-width="1.4"/>` : '';
    return `<g transform="translate(${x},${y}) scale(${sx},${sy})">
<path d="M0,130 L0,10 Q13,1 26,10 L26,130 Z" fill="#D9B466" stroke="#9C7A35" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
<path d="M5,78 V128 M10,82 V128 M16,82 V128 M21,78 V128" stroke="#B48C3C" stroke-width=".8" opacity=".7" vector-effect="non-scaling-stroke"/>
<path d="M.6,10.3 Q13,1.6 25.4,10.3 L25.4,56 Q13,100 .6,56 Z" fill="#F1E2B3"/>
<path d="M.8,10.6 Q13,2.4 25.2,10.6 L25.2,20 Q13,13 .8,20 Z" fill="#FBF4DC"/>
${chip}${crack}
</g>`;
  }
  // same reed lying sideways, tip pointing RIGHT; spans x..x+130*s
  const reedH = (x, y, s = 1, o) => `<g transform="translate(${x + 130 * s},${y}) rotate(90)">${reedV(0, 0, s, s, o)}</g>`;

  // Pointing hand: index fingertip at (0,4), hand above it.
  function finger(x, y) {
    return `<g transform="translate(${x},${y})">
<path d="M-7,2 Q-8,-1 -8,-6 L-8,-34 Q0,-40 8,-34 L8,-6 Q8,2 0,4 Q-5,4 -7,2 Z" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1.5"/>
<path d="M-5,-2 Q0,1 5,-2" fill="none" stroke="#F7D9C4" stroke-width="2"/>
<path d="M-10,-30 Q-14,-60 4,-64 L26,-62 Q36,-58 34,-44 L30,-28 Q26,-22 18,-24 L8,-28 L8,-34 Q0,-40 -8,-34 Z" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1.5"/>
<path d="M10,-30 Q16,-34 22,-30 M14,-40 Q20,-44 27,-40 M18,-50 Q24,-53 31,-50" fill="none" stroke="${C.skinD}" stroke-width="1.2"/>
<path d="M-10,-30 Q-20,-34 -20,-44 Q-18,-52 -10,-48" fill="${C.skin}" stroke="${C.skinD}" stroke-width="1.5"/>
</g>`;
  }

  // Color rule: green dashed = do it here, red dashed = never here.
  const okBox = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="none" stroke="${C.green}" stroke-width="3" stroke-dasharray="7 4" ${extra}/>`;
  const noBox = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="none" stroke="${C.red}" stroke-width="3" stroke-dasharray="7 4" ${extra}/>`;

  function cloth(x, y) {
    return `<g transform="translate(${x},${y})"><rect x="-26" y="-18" width="52" height="36" rx="8" fill="${C.cloth}" stroke="${C.clothD}" stroke-width="2"/><path d="M-18,-6 Q0,-12 18,-6 M-18,6 Q0,0 18,6" fill="none" stroke="${C.clothD}" stroke-width="1.5"/></g>`;
  }

  function stickPair(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})">
<rect x="-14" y="0" width="8" height="120" rx="4" fill="#E5C48F" stroke="${C.woodD}"/><ellipse cx="-10" cy="0" rx="5" ry="7" fill="#E5C48F" stroke="${C.woodD}"/>
<rect x="6" y="0" width="8" height="120" rx="4" fill="#E5C48F" stroke="${C.woodD}"/><ellipse cx="10" cy="0" rx="5" ry="7" fill="#E5C48F" stroke="${C.woodD}"/></g>`;
  }

  function malletYarn(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-3" y="0" width="6" height="110" fill="#D8B07A" stroke="${C.woodD}"/><circle cx="0" cy="-4" r="15" fill="#6A4C93" stroke="#3F2B5C" stroke-width="2"/><path d="M-10,-12 Q0,-6 10,-12 M-12,-2 Q0,4 12,-2" stroke="#8E72B8" fill="none" stroke-width="2"/></g>`;
  }
  function malletHard(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-3" y="0" width="6" height="110" fill="#D8B07A" stroke="${C.woodD}"/><circle cx="0" cy="-3" r="9" fill="#F3F3F3" stroke="${C.silverD}" stroke-width="2"/></g>`;
  }

  function tubShape(inner) {
    return `<path d="M40,110 L360,110 L345,200 Q340,215 320,215 L80,215 Q60,215 55,200 Z" fill="#EEF2F6" stroke="${C.silverD}" stroke-width="3"/>
<clipPath id="tubclip"><path d="M44,128 L356,128 L345,200 Q340,213 320,213 L80,213 Q60,213 55,200 Z"/></clipPath>
<g clip-path="url(#tubclip)">
<rect x="40" y="128" width="320" height="90" fill="${C.water}" opacity=".75"/>
<g ${an('wave', { d: '2.5s' })}><path d="M20,130 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0" fill="none" stroke="${C.waterD}" stroke-width="2"/></g>
${inner || ''}
<rect x="60" y="200" width="280" height="10" rx="4" fill="${C.cloth}" opacity=".9"/>
</g>`;
  }

  function faucet(x, y) {
    let drops = '';
    for (let i = 0; i < 4; i++) drops += `<path ${an('fall', { y: '70px', d: '1.2s', dl: (i * 0.3) + 's' })} d="M${x + 38},${y + 32} q-4,8 0,10 q4,-2 0,-10" fill="${C.waterD}"/>`;
    return `<g><path d="M${x},${y} L${x + 30},${y} Q${x + 44},${y} ${x + 44},${y + 14} L${x + 44},${y + 26} L${x + 32},${y + 26} L${x + 32},${y + 16} Q${x + 32},${y + 12} ${x + 28},${y + 12} L${x},${y + 12} Z" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/>${drops}</g>`;
  }

  /* ---------- scenes ---------- */
  const S = {};

  S.wipe = (p) => {
    const t = p.t || 'trumpet';
    let target, cy = 120;
    if (t === 'trumpet') { target = trumpet(38, 40, 1); cy = 100; }
    else if (t === 'clarinet') { target = clarinet(28, 125, 1); cy = 112; }
    else if (t === 'snare') { target = snare(120, 110, 1); cy = 112; }
    else if (t === 'bars') { target = keyboard(60, 60, 1, false); cy = 112; }
    else target = trumpet(38, 40, 1);
    return svg(`${target}
<g ${an('wipe', { x: '150px', d: '2.4s' })}>${cloth(140, cy)}</g>
${sparkle(110, 60, '0s')}${sparkle(260, 55, '.6s')}${sparkle(320, 160, '1.1s')}
${lbl(200, 228, p.label || 'Soft cloth — wipe off fingerprints', { b: 1 })}`, 'Wiping the instrument with a soft cloth');
  };

  // Top view of an open case. Pieces start assembled above, come apart, and drop into their own slots.
  function caseShell(inner) {
    return `<rect x="34" y="10" width="332" height="74" rx="14" fill="#3A3D42" stroke="#C9CED4" stroke-width="3"/>
<rect x="44" y="18" width="312" height="58" rx="10" fill="#1E1F23"/>
<rect x="30" y="84" width="340" height="146" rx="14" fill="#3A3D42" stroke="#C9CED4" stroke-width="3"/>
<rect x="40" y="92" width="320" height="130" rx="10" fill="#1E1F23"/>
${inner}
<g ${an('show-late', { d: '6s' })}><rect x="96" y="224" width="26" height="12" rx="3" fill="${C.green}"/><rect x="278" y="224" width="26" height="12" rx="3" fill="${C.green}"/>
<rect x="52" y="24" width="296" height="40" rx="8" fill="#fff" opacity=".95"/>${lbl(200, 50, 'Close the lid. Latch EVERY latch.', { b: 1 })}</g>
<rect x="96" y="224" width="26" height="12" rx="3" fill="#C9CED4" opacity=".9"/><rect x="278" y="224" width="26" height="12" rx="3" fill="#C9CED4" opacity=".9"/>`;
  }
  const slot = (inner) => `<g class="cavity" filter="url(#dil)">${inner}</g>`;

  S.inCase = (p) => {
    if (p.t === 'clarinet') {
      const pcs = clarinetPieces(), k = 1.1;
      // assembled position (hovering over the lid) and slot position for each piece
      const slots = { 'mouthpiece': [64, 150], 'barrel': [152, 150], 'upper joint': [128, 110], 'lower joint': [116, 200], 'bell': [256, 150] };
      let ax = 18, cav = '', parts = '';
      pcs.forEach((pc, i) => {
        const [sx, sy] = slots[pc.name];
        cav += slot(`<g transform="translate(${sx},${sy}) scale(${k})">${pc.d}</g>`);
        parts += `<g ${an('place', { x: (ax - sx) + 'px', y: (48 - sy) + 'px', d: '6s', dl: (i * 0.12) + 's' })}><g transform="translate(${sx},${sy}) scale(${k})">${pc.d}</g></g>`;
        ax += pc.w * k;
      });
      return svg(caseShell(cav + parts), 'Taking the clarinet apart and placing each piece in its own slot in the case');
    }
    // trumpet: mouthpiece comes out first and goes in its own slot
    const tx = 104, ty = 120, k = .62;
    const tr = (x, y) => trumpet(x, y, k, true);
    const mpAt = (x, y) => `<g transform="translate(${x},${y}) scale(${.36 * k})">${mouthpieceBrass(0, 0, 1)}</g>`;
    const mpSlot = [306, 108];
    const mpOnHorn = [tx - 28 * k, ty + 68 * k];
    return svg(caseShell(`
${slot(tr(tx, ty))}${slot(mpAt(mpSlot[0], mpSlot[1]))}
<g ${an('place', { x: '0px', y: '-62px', d: '6s', dl: '.25s' })}>${tr(tx, ty)}</g>
<g ${an('place', { x: (mpOnHorn[0] - mpSlot[0]) + 'px', y: (mpOnHorn[1] - 62 - mpSlot[1]) + 'px', d: '6s' })}>${mpAt(mpSlot[0], mpSlot[1])}</g>`), 'Taking the mouthpiece out, then placing the trumpet and mouthpiece in their slots in the case');
  };

  S.waterKey = () => {
    let drops = '';
    for (let i = 0; i < 3; i++) drops += `<path ${an('drop', { y: '34px', d: '3.4s', dl: (i * 0.22) + 's' })} d="M160,202 q-5,9 0,12 q5,-3 0,-12" fill="${C.waterD}"/>`;
    return svg(`<g transform="translate(0,-30)">
<path d="M390,70 L170,70 Q112,70 112,120 Q112,170 170,170 L390,170" fill="none" stroke="${C.goldD}" stroke-width="30" stroke-linecap="butt"/>
<path d="M390,70 L170,70 Q112,70 112,120 Q112,170 170,170 L390,170" fill="none" stroke="${C.gold}" stroke-width="24" stroke-linecap="butt"/>
<path d="M390,64 L170,64 Q120,64 118,120" fill="none" stroke="${C.goldL}" stroke-width="3"/>
<rect x="153" y="181" width="14" height="9" rx="2" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/>
<rect x="201" y="183" width="8" height="12" fill="${C.goldD}"/>
${drops}
<g ${an('rot', { r: '-11deg', d: '3.4s', o: '44% 50%' })}>
  <rect x="148" y="196" width="122" height="7" rx="3" fill="${C.silver}" stroke="${C.silverD}" stroke-width="1.5"/>
  <rect x="147" y="189" width="26" height="8" rx="3" fill="${C.cork}" stroke="${C.corkD}"/>
  <path d="M256,196 Q264,186 272,186 L278,186 L278,194 L266,196 Z" fill="${C.silver}" stroke="${C.silverD}" stroke-width="1.5"/>
  <circle cx="205" cy="199" r="4" fill="${C.silverD}"/>
</g>
<g ${an('move', { y: '-8px', d: '3.4s' })}><g transform="translate(272,252) rotate(180)">${finger(0, 0)}</g></g>
<g ${an('wipe', { x: '-26px', d: '1.2s' })}>${arrow(392, 70, 330, 70)}</g>
${lbl(300, 100, 'Blow air — no buzz', { s: 1 })}
</g>
${lbl(8, 232, 'Cork lifts → water drains', { s: 1, a: 'start' })}
${lbl(292, 206, '← Press', { b: 1, a: 'start' })}${lbl(292, 224, 'the paddle', { b: 1, a: 'start' })}`, 'Pressing the water key paddle so the cork lifts and water drains out');
  };

  S.mpOut = (p) => {
    const k = 1.3;   // shank end = 7.5*1.3 ≈ ±10 → matches the 20px leadpipe
    return svg(`
<g ${an('move', { x: '-88px', d: '4s' })}>${mouthpieceBrass(110, 118, k)}</g>
<rect x="272" y="106" width="44" height="24" rx="3" fill="${C.gold}" stroke="${C.goldD}" stroke-width="2"/>
<rect x="316" y="108" width="84" height="20" fill="${C.gold}" stroke="${C.goldD}" stroke-width="2"/>
<rect x="276" y="109" width="122" height="4" fill="${C.goldL}" opacity=".8"/>
<g ${an('show', { d: '4s' })}>${twist(230, 74, 16)}${lbl(230, 42, 'Gentle twist', { b: 1 })}</g>
${lbl(350, 158, 'Leadpipe', { s: 1 })}
${lbl(200, 205, 'In with a gentle twist. Out with a gentle twist.', { b: 1 })}
${lbl(200, 226, 'Never tap it in. Never leave it in the case loose.', { s: 1 })}`, 'Twisting the mouthpiece in and out of the leadpipe');
  };

  S.valveOil = () => {
    let spring = 'M200,121';
    for (let i = 0; i < 6; i++) spring += ` L${i % 2 ? 196 : 204},${125 + i * 4}`;
    return svg(`
<g ${an('move', { y: '-72px', d: '5.5s' })}>
  <ellipse cx="200" cy="82" rx="20" ry="7" fill="${C.pearl}" stroke="${C.silverD}" stroke-width="2"/>
  <rect x="196" y="86" width="8" height="16" fill="${C.silver}" stroke="${C.silverD}"/>
  <rect x="181" y="101" width="38" height="12" rx="2" fill="${C.silver}" stroke="${C.silverD}" stroke-width="1.5"/>
  <path d="M186,103 v8 M191,103 v8 M196,103 v8 M201,103 v8 M206,103 v8 M211,103 v8 M216,103 v8" stroke="${C.silverD}" stroke-width=".8"/>
  <rect x="186" y="113" width="28" height="40" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.5"/>
  <rect x="193" y="117" width="14" height="32" rx="2" fill="#5C4A1C"/>
  <path d="${spring}" fill="none" stroke="${C.silver}" stroke-width="2"/>
  <rect x="214" y="140" width="7" height="6" rx="1" fill="${C.goldD}"/>
  <rect x="186" y="153" width="28" height="110" fill="${C.silver}" stroke="${C.silverD}" stroke-width="1.5"/>
  <rect x="189" y="155" width="5" height="106" fill="#fff" opacity=".7"/>
  <ellipse cx="202" cy="176" rx="8" ry="9" fill="#4A5058"/><ellipse cx="202" cy="204" rx="8" ry="9" fill="#4A5058"/><ellipse cx="202" cy="232" rx="7" ry="8" fill="#4A5058"/>
  <g ${an('show', { d: '5.5s' })}><rect x="206" y="158" width="5" height="70" rx="2" fill="#fff" opacity=".95"/><path d="M196,160 q-3,8 0,14" stroke="#fff" stroke-width="2" fill="none"/></g>
</g>
<rect x="178" y="154" width="44" height="90" fill="${C.gold}" stroke="${C.goldD}" stroke-width="2"/>
<rect x="183" y="156" width="5" height="86" fill="${C.goldL}" opacity=".8"/>
<rect x="173" y="148" width="54" height="10" rx="2" fill="${C.gold}" stroke="${C.goldD}" stroke-width="2"/>
<path d="M177,150 v6 M182,150 v6 M187,150 v6 M192,150 v6 M197,150 v6 M202,150 v6 M207,150 v6 M212,150 v6 M217,150 v6 M222,150 v6" stroke="${C.goldD}" stroke-width=".7"/>
<g ${an('show', { d: '5.5s' })}><g transform="translate(262,46) rotate(-40)"><rect x="-13" y="0" width="26" height="46" rx="5" fill="#4A90D9" stroke="#1F5FA3" stroke-width="2"/><path d="M-6,0 L-3,-16 L3,-16 L6,0 Z" fill="#fff" stroke="#1F5FA3"/><text x="0" y="29" class="lbl s" text-anchor="middle" fill="#fff">OIL</text></g></g>
<path ${an('drop', { x: '-34px', y: '50px', d: '5.5s' })} d="M246,62 q-5,9 0,12 q5,-3 0,-12" fill="${C.grease}" stroke="${C.goldD}"/>
<path ${an('drop', { x: '-34px', y: '62px', d: '5.5s', dl: '.4s' })} d="M246,62 q-5,9 0,12 q5,-3 0,-12" fill="${C.grease}" stroke="${C.goldD}"/>
<g ${an('show', { d: '5.5s' })}>${okBox(182, 84, 36, 66)}${noBox(182, 42, 36, 40)}</g>
<g ${an('show', { d: '5.5s' })}>${lbl(18, 92, 'Oil goes on the', { b: 1, a: 'start' })}${lbl(18, 112, 'SILVER part with', { b: 1, a: 'start' })}${lbl(18, 132, 'the holes', { b: 1, a: 'start' })}${arrow(140, 112, 180, 112)}
${lbl(18, 160, 'Not on the spring', { s: 1, a: 'start', fill: C.red })}</g>
${lbl(300, 196, 'Lift it halfway.', { s: 1 })}${lbl(300, 214, '2–3 drops.', { s: 1 })}${lbl(300, 232, 'One valve at a time.', { s: 1 })}`, 'Lifting the valve halfway and putting oil on the silver lower part with the holes');
  };

  S.valveClick = () => svg(`
<circle cx="200" cy="115" r="70" fill="${C.gold}" stroke="${C.goldD}" stroke-width="3"/>
<circle cx="200" cy="115" r="54" fill="#F7E7B5" stroke="${C.goldD}" stroke-width="2"/>
<g ${an('rot', { r: '25deg', d: '3s' })}><circle cx="200" cy="115" r="44" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/><rect x="194" y="62" width="12" height="16" rx="2" fill="${C.silverD}"/><text x="200" y="124" class="lbl b" text-anchor="middle">1</text></g>
<rect x="192" y="58" width="16" height="8" fill="${C.goldD}"/>
<g ${an('show-late', { d: '3s' })}>${lbl(300, 70, 'CLICK!', { b: 1, fill: C.green })}</g>
${lbl(200, 222, 'Turn the valve until it clicks into its guide', { b: 1 })}`, 'Turning the valve until the guide clicks into place');

  S.slideGrease = (p) => {
    const kind = p.kind || 'grease';
    const gold = (d, w) => `<path d="${d}" fill="none" stroke="${C.goldD}" stroke-width="${w + 4}"/><path d="${d}" fill="none" stroke="${C.gold}" stroke-width="${w}"/><path d="${d}" fill="none" stroke="${C.goldL}" stroke-width="2" transform="translate(0,-${w / 3})"/>`;
    const raw = (d) => `<path d="${d}" fill="none" stroke="${C.rawD}" stroke-width="15"/><path d="${d}" fill="none" stroke="${C.raw}" stroke-width="12"/>`;
    return svg(`
<g ${an('move', { x: '92px', d: '6s' })}>
  ${raw('M70,100 L180,100 M70,160 L180,160')}
  <g ${an('show', { d: '6s' })}><path d="M96,100 L180,100 M96,160 L180,160" stroke="${C.grease}" stroke-width="12" opacity=".35"/></g>
  ${gold('M184,100 L226,100 Q262,100 262,130 Q262,160 226,160 L184,160', 16)}
</g>
${gold('M20,100 L172,100 M20,160 L172,160', 16)}
<g ${an('show', { d: '6s' })}>
  <g ${an('wipe', { x: '50px', d: '1.3s' })}>${finger(205, 97)}</g>
  ${lbl(232, 200, kind === 'oil' ? 'RAW (dull) brass: oil / light grease HERE' : 'RAW (dull) brass: grease goes HERE', { b: 1, fill: C.rawD })}${arrow(232, 186, 232, 172)}
  ${lbl(90, 66, 'Shiny lacquer: no grease', { s: 1, fill: C.red })}${okBox(172, 86, 96, 88)}
</g>
${lbl(200, 30, p.press ? 'Hold the valve down while you pull the slide' : 'Pull the slide out', { b: 1 })}
${lbl(200, 232, kind === 'oil' ? 'Wipe off the old, thin new layer on the raw brass' : 'Wipe off the old grease, thin new layer on the raw brass', { s: 1 })}`, 'Pulling out a tuning slide and greasing only the raw brass inner tubes');
  };

  S.mpBrush = (p) => svg(`
${p.t === 'clarinet' ? `<path d="M60,90 L250,80 L250,150 L60,140 Z" fill="${C.black}"/><rect x="250" y="80" width="40" height="70" fill="${C.cork}" stroke="${C.corkD}"/>` : mouthpieceBrass(80, 115, 1.4)}
<g ${an('wipe', { x: '90px', d: '1.8s' })}><line x1="170" y1="115" x2="390" y2="115" stroke="${C.silverD}" stroke-width="3"/><rect x="150" y="105" width="40" height="20" rx="6" fill="#F2F2F2" stroke="${C.silverD}"/><path d="M150,105 l4,-4 m6,4 l4,-4 m6,4 l4,-4 m6,4 l4,-4 m6,4 l4,-4" stroke="${C.silverD}"/></g>
${p.t === 'clarinet' ? '' : faucet(60, 20)}
${lbl(200, 215, p.label || 'Lukewarm water + mouthpiece brush', { b: 1 })}`, 'Cleaning the mouthpiece with a brush');

  S.tub = (p) => {
    const t = p.t || 'brass';
    let item = t === 'empty' ? '' : t === 'brass'
      ? `<path d="M90,170 L230,170 Q262,170 262,150 Q262,130 230,130 L90,130" fill="none" stroke="${C.gold}" stroke-width="12" stroke-linecap="round"/><g transform="translate(110,92) scale(.5)">${trumpet(0, 0, 1)}</g>`
      : `<rect x="100" y="150" width="200" height="14" rx="5" fill="${C.silver}"/>`;
    let bubbles = '';
    for (let i = 0; i < 5; i++) bubbles += `<circle ${an('fall', { y: '-50px', d: '2.4s', dl: (i * .45) + 's' })} cx="${90 + i * 55}" cy="195" r="${3 + (i % 3)}" fill="#fff" opacity=".8"/>`;
    return svg(`
${tubShape(`<g ${an('in', { y: '-80px', d: '5s' })}>${item}</g>${bubbles}`)}
<g transform="translate(372,20)"><rect x="-6" y="0" width="12" height="80" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="-3" y="40" width="6" height="38" fill="#F29E4C"/><circle cx="0" cy="84" r="9" fill="#F29E4C" stroke="${C.ink}" stroke-width="2"/></g>
${lbl(190, 40, 'LUKEWARM water — not hot', { b: 1 })}${lbl(190, 62, 'A few drops of mild dish soap', { s: 1 })}${lbl(190, 84, 'Towel on the bottom', { s: 1 })}
${lbl(200, 235, p.label || 'Soak 10–15 minutes', { b: 1 })}`, 'Soaking parts in a tub of lukewarm soapy water');
  };

  S.noSoak = (p) => svg(`
${tubShape('')}
<g ${an('bob', { y: '-8px', d: '2s' })}>${p.t === 'valves'
      ? `<g transform="translate(150,30)"><rect x="0" y="0" width="30" height="70" rx="5" fill="${C.silver}" stroke="${C.silverD}"/><rect x="40" y="0" width="30" height="70" rx="5" fill="${C.silver}" stroke="${C.silverD}"/><rect x="80" y="0" width="30" height="70" rx="5" fill="${C.silver}" stroke="${C.silverD}"/></g>`
      : clarinet(40, 70, 0.9)}</g>
${bigX(330, 60, .9)}
${lbl(200, 235, p.label || 'Woodwinds NEVER go in water', { b: 1, fill: C.red })}`, p.label || 'Do not soak this in water');

  S.snake = (p) => svg(`
<rect x="20" y="95" width="360" height="50" rx="25" fill="${C.goldD}"/>
<rect x="26" y="101" width="348" height="38" rx="19" fill="#F7E7B5"/>
<g ${an('thru', { x: '320px', d: '3s' })}>
  <path d="M-200,120 Q-140,108 -80,120 T40,120" fill="none" stroke="${C.silverD}" stroke-width="4"/>
  <rect x="34" y="106" width="36" height="28" rx="10" fill="#F2F2F2" stroke="${C.silverD}"/>
  <path d="M38,106 l0,-5 m8,5 l0,-5 m8,5 l0,-5 m8,5 l0,-5 m8,5 l0,-5 M38,134 l0,5 m8,-5 l0,5 m8,-5 l0,5 m8,-5 l0,5 m8,-5 l0,5" stroke="${C.silverD}"/>
</g>
<rect x="20" y="95" width="360" height="6" fill="${C.gold}"/><rect x="20" y="139" width="360" height="6" fill="${C.gold}"/>
${lbl(200, 70, p.label || 'Snake brush through every tube', { b: 1 })}
${lbl(200, 190, p.sub || 'Push it through gently — never force it around a tight bend', { s: 1 })}`, 'Pushing a snake brush through the tubing');

  S.towelDry = (p) => {
    let drops = '';
    [[120, 120], [220, 115], [300, 128]].forEach(([x, y], i) => drops += `<path ${an('fall', { y: '30px', d: '2s', dl: (i * .6) + 's' })} d="M${x},${y} q-4,8 0,10 q4,-2 0,-10" fill="${C.waterD}"/>`);
    const parts = p.t === 'clarinet'
      ? clarinet(40, 110, .95)
      : `<path d="M70,130 L160,130 Q180,130 180,115 Q180,100 160,100 L70,100" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>
<path d="M210,135 L300,135 Q318,135 318,122 Q318,108 300,108 L210,108" fill="none" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>
<rect x="330" y="90" width="20" height="50" rx="4" fill="${C.silver}" stroke="${C.silverD}"/>`;
    return svg(`
<rect x="30" y="80" width="340" height="90" rx="6" fill="#E3F1FB" stroke="#A9CBE3" stroke-width="2"/>
<path d="M30,95 L370,95 M30,155 L370,155" stroke="#A9CBE3" stroke-dasharray="6 4"/>
${parts}${drops}
${lbl(200, 50, p.label || 'Dry with a towel, then let it air dry', { b: 1 })}
${lbl(200, 205, p.sub || 'Put it back together only when everything is dry', { s: 1 })}`, 'Drying parts on a towel');
  };

  S.stop = (p) => svg(`
<g ${an('pulse', { d: '2s' })}><g transform="translate(110,110)"><path d="M-29,-70 L29,-70 L70,-29 L70,29 L29,70 L-29,70 L-70,29 L-70,-29 Z" fill="${C.red}" stroke="#fff" stroke-width="5"/><text x="0" y="12" class="stop-t" text-anchor="middle">STOP</text></g></g>
<foreignObject x="195" y="40" width="195" height="150"><div xmlns="http://www.w3.org/1999/xhtml" class="fo">${esc(p.msg || "Don't force it. Bring it to Mr. Graham.")}</div></foreignObject>`, p.msg || 'Stop and bring it to Mr. Graham');

  S.tell = (p) => svg(`
<g transform="translate(90,120)"><circle cx="0" cy="-40" r="22" fill="${C.skin}" stroke="${C.skinD}" stroke-width="2"/><path d="M-36,60 Q-36,0 0,0 Q36,0 36,60 Z" fill="${C.blue}"/></g>
<g ${an('pulse', { d: '2.2s' })}><path d="M160,40 L380,40 Q392,40 392,52 L392,150 Q392,162 380,162 L210,162 L180,190 L186,162 L160,162 Q148,162 148,150 L148,52 Q148,40 160,40 Z" fill="#fff" stroke="${C.blue}" stroke-width="3"/></g>
<foreignObject x="160" y="50" width="222" height="104"><div xmlns="http://www.w3.org/1999/xhtml" class="fo fo-blue">${esc(p.msg || 'Tell Mr. Graham right away!')}</div></foreignObject>`, p.msg || 'Tell Mr. Graham');

  S.clarinetApart = () => {
    const pcs = clarinetPieces();
    const offs = [-48, -24, 0, 24, 48];
    let cx = 0, tens = '', bodies = '';
    pcs.forEach((pc, i) => { const g = (x) => `<g ${an('move', { x: offs[i] + 'px', d: '4.5s' })}><g transform="translate(${cx},0)">${x}</g></g>`; tens += g(pc.ten); bodies += g(pc.body); cx += pc.w; });
    return svg(`<g transform="translate(50,120) scale(.9)">${tens}${bodies}</g>
<g ${an('show', { d: '4.5s' })}>${twist(76, 86, 11)}${twist(104, 86, 11)}${twist(196, 86, 11)}${twist(306, 86, 11)}</g>
${lbl(200, 40, 'Reed off first — then small twists at each joint', { b: 1 })}
${lbl(200, 190, 'Mouthpiece • barrel • upper • lower • bell', { s: 1 })}
${lbl(200, 212, 'Upper/lower joint: hold the left-hand keys down first!', { s: 1, fill: C.red })}`, 'Twisting the clarinet apart into its pieces');
  };

  // Close-up of the upper/lower joint and the bridge key.
  S.bridgeKey = () => svg(`
<g ${an('move', { x: '46px', d: '5s', dl: '.3s' })}>
  <rect x="186" y="110" width="22" height="38" rx="2" fill="${C.cork}" stroke="${C.corkD}"/>
  <rect x="206" y="104" width="190" height="50" rx="3" fill="${C.black}"/>
  <rect x="206" y="110" width="190" height="8" fill="#4A4A52"/>
  <rect x="212" y="98" width="64" height="6" rx="2" fill="${C.silver}" stroke="${C.silverD}"/><rect x="210" y="92" width="9" height="12" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>
  ${[262, 312, 362].map(x => `<circle cx="${x}" cy="129" r="9" fill="${C.blackD}"/><circle cx="${x}" cy="129" r="12" fill="none" stroke="${C.silver}" stroke-width="4"/>`).join('')}
</g>
<rect x="10" y="104" width="196" height="50" rx="3" fill="${C.black}"/>
<rect x="10" y="110" width="196" height="8" fill="#4A4A52"/>
<rect x="198" y="100" width="9" height="58" rx="2" fill="${C.silver}" stroke="${C.silverD}"/>
${[60, 105, 150].map(x => `<circle cx="${x}" cy="129" r="9" fill="${C.blackD}"/>`).join('')}
<g ${an('hold', { y: '4px', d: '5s' })}>${[60, 105, 150].map(x => `<circle cx="${x}" cy="129" r="12" fill="none" stroke="${C.silver}" stroke-width="4"/>`).join('')}<path d="M60,114 L150,114" stroke="${C.silver}" stroke-width="3"/></g>
<g ${an('hold', { r: '-14deg', d: '5s', o: '0% 50%' })}><rect x="150" y="96" width="62" height="6" rx="2" fill="${C.silver}" stroke="${C.silverD}"/><rect x="204" y="96" width="9" height="13" rx="2" fill="${C.silver}" stroke="${C.silverD}"/></g>
${okBox(36, 106, 140, 46)}
<g ${an('hold', { y: '5px', d: '5s' })}>${finger(105, 112)}</g>
<g ${an('show', { d: '5s' })}>${twist(250, 172, 13)}</g>
${lbl(200, 26, 'Press the left-hand keys → the bridge key lifts', { b: 1 })}
${lbl(232, 74, 'Bridge key', { s: 1, a: 'start' })}
${lbl(200, 220, 'Small twists — taking apart AND putting together', { b: 1 })}
${lbl(200, 237, 'If the bridge key is down, it can bend or break off', { s: 1, fill: C.red })}`, 'Pressing the left-hand keys to lift the bridge key, then twisting the joints apart');

  S.swab = (p) => svg(`
<rect x="186" y="50" width="28" height="160" rx="4" fill="${C.black}"/>
<rect x="194" y="50" width="12" height="160" fill="${C.chan}"/>
<g ${an('thru', { y: '230px', d: '3.4s' })}>
  <circle cx="200" cy="-10" r="6" fill="${C.silverD}"/>
  <line x1="200" y1="-70" x2="200" y2="-10" stroke="${C.ink}" stroke-width="2"/>
  <rect x="194" y="-120" width="12" height="52" rx="4" fill="${C.cloth}" stroke="${C.clothD}"/>
</g>
<rect x="186" y="50" width="8" height="160" fill="${C.black}"/><rect x="206" y="50" width="8" height="160" fill="${C.black}"/>
<circle cx="200" cy="90" r="4" fill="${C.blackD}" stroke="${C.silver}" stroke-width="2"/><circle cx="200" cy="130" r="4" fill="${C.blackD}" stroke="${C.silver}" stroke-width="2"/><circle cx="200" cy="170" r="4" fill="${C.blackD}" stroke="${C.silver}" stroke-width="2"/>
${arrow(250, 60, 250, 200)}
${lbl(40, 70, 'Drop the weight', { b: 1, a: 'start' })}${lbl(40, 90, 'in the TOP end', { b: 1, a: 'start' })}
${lbl(275, 160, 'Pull it out', { b: 1, a: 'start' })}${lbl(275, 180, 'the bottom', { b: 1, a: 'start' })}
${lbl(200, 232, p.label || 'Same direction as your air — 2 or 3 times per piece', { s: 1 })}`, 'Pulling a swab through the clarinet');

  S.corkGrease = () => {
    let dots = '';
    [[214, 92], [232, 130], [250, 100], [266, 146], [282, 112], [224, 150], [258, 124], [290, 90], [240, 108], [274, 136]].forEach(([x, y]) => dots += `<circle cx="${x}" cy="${y}" r="1.6" fill="${C.corkD}" opacity=".7"/>`);
    return svg(`
<rect x="20" y="70" width="160" height="100" rx="4" fill="${C.black}"/>
<rect x="20" y="78" width="160" height="10" fill="#4A4A52"/>
<circle cx="70" cy="120" r="12" fill="${C.blackD}" stroke="${C.silver}" stroke-width="4"/><circle cx="120" cy="120" r="12" fill="${C.blackD}" stroke="${C.silver}" stroke-width="4"/>
<path d="M40,96 L160,96" stroke="${C.silver}" stroke-width="4"/>
<rect x="172" y="66" width="12" height="108" rx="3" fill="${C.silver}" stroke="${C.silverD}" stroke-width="1.5"/>
<rect x="184" y="80" width="14" height="80" fill="${C.black}"/>
<rect x="198" y="76" width="98" height="88" rx="6" fill="${C.cork}" stroke="${C.corkD}" stroke-width="1.5"/>
<rect x="198" y="84" width="98" height="12" fill="#DDB57A" opacity=".8"/>
<rect x="198" y="146" width="98" height="12" fill="${C.corkD}" opacity=".25"/>
${dots}
<path d="M296,80 L314,82 Q320,84 320,90 L320,150 Q320,156 314,158 L296,160 Z" fill="${C.black}"/>
<g ${an('show-late', { d: '5s' })}><rect x="198" y="76" width="98" height="88" rx="6" fill="${C.grease}" opacity=".45"/></g>
<g ${an('show', { d: '5s' })}><g ${an('wipe', { x: '56px', d: '1.4s' })}><g transform="translate(222,52) rotate(20)"><rect x="-10" y="-46" width="20" height="52" rx="5" fill="#E8EDF2" stroke="${C.silverD}" stroke-width="2"/><rect x="-8" y="4" width="16" height="10" fill="${C.grease}" stroke="${C.goldD}"/><text x="0" y="-16" class="lbl s" text-anchor="middle">GREASE</text></g></g></g>
${lbl(100, 50, 'Cork on the tenon →', { b: 1 })}${okBox(193, 71, 108, 98)}
${lbl(200, 200, 'A tiny bit on the cork — rub it in with your finger', { b: 1 })}
${lbl(200, 222, 'Only when a joint feels tight. Wipe your hands after.', { s: 1 })}`, 'Rubbing a small amount of cork grease onto the tenon cork');
  };

  S.reedGuard = () => svg(`
<rect x="196" y="56" width="176" height="132" rx="8" fill="#5F6B7A" stroke="#333" stroke-width="2"/>
<rect x="206" y="66" width="156" height="24" rx="3" fill="#3E4652"/><rect x="206" y="96" width="156" height="24" rx="3" fill="#3E4652"/><rect x="206" y="126" width="156" height="24" rx="3" fill="#3E4652"/><rect x="206" y="156" width="156" height="24" rx="3" fill="#3E4652"/>
${reedH(214, 69, .7)}${reedH(214, 129, .7)}${reedH(214, 159, .7)}
<g ${an('in', { x: '-190px', d: '4s' })}>${reedH(214, 99, .7)}</g>
${lbl(95, 80, 'Reed OFF the', { b: 1 })}${lbl(95, 100, 'mouthpiece', { b: 1 })}${lbl(95, 130, 'Flat side down,', { s: 1 })}${lbl(95, 150, 'into the guard', { s: 1 })}
${lbl(200, 222, 'Never leave a reed on the mouthpiece or loose in the case', { s: 1 })}`, 'Sliding the reed into a reed guard');

  S.reedOn = () => svg(`
<path d="M166,44 Q200,26 234,44 L242,170 L158,170 Z" fill="${C.black}"/>
<rect x="160" y="170" width="80" height="44" fill="${C.cork}" stroke="${C.corkD}"/>
<g ${an('in', { y: '70px', d: '5s' })}>${reedV(171, 32, 2.23, 1.25)}</g>
<g ${an('in', { y: '-150px', d: '5s' })}><rect x="154" y="128" width="92" height="30" rx="6" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/><rect x="246" y="132" width="10" height="8" rx="2" fill="${C.silverD}"/><rect x="246" y="146" width="10" height="8" rx="2" fill="${C.silverD}"/><circle cx="262" cy="136" r="5" fill="${C.silverD}"/><circle cx="262" cy="150" r="5" fill="${C.silverD}"/></g>
${lbl(80, 46, 'Tip of the reed', { s: 1 })}${lbl(80, 64, 'lines up with the', { s: 1 })}${lbl(80, 82, 'mouthpiece tip', { s: 1 })}${arrow(130, 52, 168, 40)}
${lbl(325, 120, 'Ligature:', { s: 1 })}${lbl(325, 138, 'snug, not', { s: 1 })}${lbl(325, 156, 'cranked', { s: 1 })}
${lbl(200, 232, 'Line up the tips • ligature on • tighten gently', { b: 1 })}`, 'Putting the reed and ligature on the mouthpiece');

  S.reedRotate = () => {
    let reeds = '';
    for (let i = 0; i < 4; i++) reeds += `<g ${an('pulse-one', { d: '4s', dl: i + 's' })}>${reedV(68 + i * 75, 62, 1.15, 1)}</g><text x="${83 + i * 75}" y="210" class="lbl b" text-anchor="middle">${i + 1}</text>`;
    return svg(`${reeds}${lbl(200, 40, 'Take turns: reed 1, 2, 3, 4, then repeat', { b: 1 })}${lbl(200, 232, 'Rotating reeds makes every reed last longer', { s: 1 })}`, 'Rotating between four reeds');
  };

  S.reedCheck = () => svg(`${reedV(72, 58, 2, 1.12)}${reedV(274, 58, 2, 1.12, { chip: 1, crack: 1 })}${bigCheck(40, 50, .6)}${bigX(360, 50, .6)}${lbl(98, 225, 'Smooth tip — keep', { b: 1 })}${lbl(300, 225, 'Chipped / cracked — toss', { b: 1 })}`, 'A good reed and a chipped, cracked reed');

  S.padPaper = () => svg(`
<rect x="40" y="140" width="320" height="40" rx="6" fill="${C.black}"/>
<rect x="160" y="128" width="80" height="12" rx="3" fill="#7A6A55"/>
<g ${an('move', { x: '150px', d: '5s', dl: '0s' })}><rect x="110" y="122" width="150" height="6" fill="#fff" stroke="#999"/></g>
<g ${an('rot', { r: '14deg', d: '5s', o: '0% 50%' })}><rect x="140" y="104" width="130" height="14" rx="5" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/><circle cx="200" cy="118" r="18" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/></g>
${lbl(200, 50, 'Sticky pad? Slide cleaning paper under it', { b: 1 })}
${lbl(200, 72, 'Close the key gently, then slide the paper out', { s: 1 })}
${lbl(200, 220, 'Never pull the key up or bend it', { s: 1, fill: C.red })}`, 'Using pad cleaning paper under a sticky pad');

  S.dustBrush = (p) => svg(`
${p.t === 'bars' ? keyboard(60, 70, 1, false) : `<rect x="20" y="100" width="360" height="40" rx="6" fill="${C.black}"/>
<path d="M50,92 L340,92" stroke="${C.silver}" stroke-width="4"/>
${[70, 120, 170, 220, 270, 320].map(x => `<circle cx="${x}" cy="120" r="10" fill="${C.blackD}" stroke="${C.silver}" stroke-width="3"/>`).join('')}`}
<g ${an('wipe', { x: '200px', d: '3s' })}><g transform="translate(90,70) rotate(-30)"><rect x="-4" y="-60" width="8" height="60" rx="3" fill="${C.wood}"/><path d="M-10,0 L10,0 L14,22 L-14,22 Z" fill="#E8D7C0" stroke="#A89270"/></g></g>
${lbl(200, 40, p.label || 'Soft, clean brush — dust around the keys', { b: 1 })}
${lbl(200, 215, p.sub || 'No polish, no sprays, no water', { s: 1 })}`, 'Dusting with a soft brush');

  S.sticksBag = () => svg(`
<rect x="110" y="110" width="180" height="110" rx="10" fill="${C.bag}" stroke="${C.bagD}" stroke-width="3"/>
<rect x="122" y="122" width="74" height="86" rx="6" fill="${C.bagD}"/><rect x="204" y="122" width="74" height="86" rx="6" fill="${C.bagD}"/>
<g ${an('in', { y: '-120px', d: '4s' })}><g transform="translate(160,56)">${stickPair(0, 0, .75)}</g></g>
<g ${an('in', { y: '-80px', d: '4s', dl: '.4s' })}><g transform="translate(240,70)">${malletYarn(0, 0, .65)}</g></g>
<rect x="110" y="160" width="180" height="60" rx="10" fill="${C.bag}" stroke="${C.bagD}" stroke-width="3"/>
${lbl(200, 30, 'Sticks & mallets go IN the bag — every time', { b: 1 })}`, 'Putting sticks and mallets into the stick bag');

  S.keyCover = (p) => svg(`
${keyboard(50, 60, 1, !!p.metal)}
<g ${an('in', { x: '380px', d: '4.5s' })}><rect x="36" y="56" width="316" height="128" rx="14" fill="#3A3F47" opacity=".95"/><text x="194" y="128" class="lbl b" text-anchor="middle" fill="#fff">COVER</text></g>
${lbl(200, 30, 'Cover on — flat and straight, all the way across', { b: 1 })}
${lbl(200, 215, 'Nothing goes on top of the cover', { s: 1 })}`, 'Pulling the cover over the keyboard');

  S.timpCover = () => svg(`
${timpani(200, 90, .95)}
<g ${an('in', { y: '-90px', d: '4.5s' })}><ellipse cx="200" cy="80" rx="80" ry="16" fill="#3A3F47"/><rect x="120" y="80" width="160" height="12" fill="#3A3F47"/></g>
${lbl(200, 30, 'Pedal all the way down, then cover on', { b: 1 })}
${lbl(200, 232, 'Never lean on, sit on, or set anything on a timpani head', { s: 1 })}`, 'Placing the cover on a timpani');

  S.snareOff = () => {
    let wires = '';
    for (let i = 0; i < 13; i++) wires += `<path d="M${14 + i * 11},62 q3,4 5.5,0 t5.5,0" fill="none" stroke="${C.silverD}" stroke-width="1.4"/>`;
    return svg(`
<g transform="translate(64,74) scale(1.4)">
${snare(0, 0, 1, { noLever: true, noWires: true })}
<g ${an('move', { y: '7px', d: '4s' })}>${wires}</g>
<g ${an('rot', { r: '62deg', d: '4s', o: '50% 100%' })}><rect x="172" y="10" width="6" height="22" rx="3" fill="${C.ink}"/></g>
</g>
${okBox(298, 70, 42, 58)}
${lbl(200, 34, 'Flip the throw-off lever DOWN: snares OFF', { b: 1 })}
${lbl(200, 226, 'The wires under the drum drop away from the bottom head', { s: 1 })}`, 'Flipping the snare throw-off lever to turn the snares off');
  };

  S.noStuff = (p) => svg(`
${p.t === 'bars' ? keyboard(50, 90, .9, false) : p.t === 'timp' ? timpani(200, 110, .8) : snare(120, 130, 1)}
<g ${an('bob', { y: '-10px', d: '1.8s' })}>
  <rect x="110" y="30" width="22" height="50" rx="6" fill="#6EC1E4" stroke="#2C7FA6" stroke-width="2"/><rect x="114" y="22" width="14" height="10" rx="2" fill="#2C7FA6"/>
  <rect x="160" y="40" width="70" height="44" rx="10" fill="#E35D6A" stroke="#9A2C37" stroke-width="2"/>
  <rect x="250" y="44" width="56" height="38" rx="3" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M258,54 h40 M258,62 h40 M258,70 h28" stroke="${C.ink}"/>
</g>
${bigX(345, 55, .8)}
${lbl(200, 228, 'Nothing on top — ever', { b: 1 })}`, 'Never set objects on percussion instruments');

  S.malletMatch = () => svg(`
<line x1="200" y1="20" x2="200" y2="200" stroke="#D0D5DB" stroke-width="2"/>
${keyboard(24, 120, .58, false)}${keyboard(222, 120, .58, false)}
<g ${an('rot', { r: '-16deg', d: '1.6s', o: '50% 100%' })}><g transform="translate(110,40) rotate(30)">${malletYarn(0, 0, .7)}</g></g>
<g ${an('rot', { r: '-16deg', d: '1.6s', o: '50% 100%' })}><g transform="translate(308,40) rotate(30)">${malletHard(0, 0, .7)}</g></g>
${bigCheck(40, 40, .55)}${bigX(240, 40, .55)}
${lbl(100, 215, 'Yarn mallets: marimba', { b: 1 })}
${lbl(300, 215, 'Hard plastic: NOT marimba', { b: 1, fill: C.red })}`, 'Yarn mallets on marimba are good; hard plastic mallets on marimba are not');

  S.strikeCenter = () => svg(`
<rect x="60" y="100" width="280" height="50" rx="6" fill="${C.wood}" stroke="${C.woodD}" stroke-width="2"/>
<circle cx="80" cy="125" r="3" fill="${C.ink}"/><circle cx="320" cy="125" r="3" fill="${C.ink}"/>
<circle ${an('pulse', { d: '1.4s' })} cx="200" cy="125" r="22" fill="none" stroke="${C.green}" stroke-width="4"/>
<g ${an('rot', { r: '-25deg', d: '1.4s', o: '100% 50%' })}><g transform="translate(200,82) rotate(-90)">${malletYarn(0, 0, .8)}</g></g>
${lbl(200, 40, 'Play in the middle of the bar or head', { b: 1 })}
${lbl(200, 190, 'Let the mallet bounce off — don\'t dig in', { s: 1 })}`, 'Striking the center of the bar');

  S.inspect = (p) => svg(`
${p.t === 'sticks' ? `<g transform="translate(140,60) rotate(-70)">${stickPair(0, 0, 1)}</g><g transform="translate(270,70) rotate(-70)">${malletYarn(0, 0, .9)}</g>` : p.t === 'bars' ? keyboard(60, 60, 1, false) : snare(120, 110, 1)}
<g ${an('wipe', { x: '150px', y: '10px', d: '4s' })}><g transform="translate(120,80)"><circle r="34" fill="rgba(255,255,255,.35)" stroke="${C.ink}" stroke-width="6"/><line x1="24" y1="24" x2="52" y2="52" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/></g></g>
${lbl(200, 30, p.label || 'Look closely', { b: 1 })}
${lbl(200, 228, p.sub || 'Cracks, dents, splinters, loose parts → tell Mr. Graham', { s: 1 })}`, 'Inspecting for damage');

  S.auxBin = () => svg(`
<rect x="110" y="130" width="180" height="85" rx="8" fill="#C9D6E3" stroke="${C.silverD}" stroke-width="3"/>
<g ${an('in', { y: '-110px', d: '4s' })}><path d="M150,120 L175,80 L200,120 Z" fill="none" stroke="${C.silverD}" stroke-width="5"/></g>
<g ${an('in', { y: '-120px', d: '4s', dl: '.5s' })}><circle cx="245" cy="110" r="24" fill="#E7C08A" stroke="${C.woodD}" stroke-width="4"/><circle cx="245" cy="88" r="5" fill="${C.silver}"/><circle cx="267" cy="110" r="5" fill="${C.silver}"/><circle cx="223" cy="110" r="5" fill="${C.silver}"/></g>
<rect x="110" y="150" width="180" height="65" rx="8" fill="#C9D6E3" stroke="${C.silverD}" stroke-width="3"/>
${lbl(200, 30, 'Small instruments go back in their bin or drawer', { b: 1 })}
${lbl(200, 234, 'Triangle • tambourine • shakers • woodblock', { s: 1 })}`, 'Putting small percussion back in the bin');

  // "Where is it?" thumbnails: the whole instrument with the part circled.
  const FULL = {
    trumpet: () => trumpet(38, 40, 1),
    clarinet: () => clarinet(32, 120, 1)
  };
  const SPOTS = {
    trumpet: { valves: [218, 112, 34], mainSlide: [318, 134, 26], waterKey: [308, 166, 16], mouthpiece: [26, 108, 20], valveSlides: [170, 156, 36], leadpipe: [150, 108, 22] },
    clarinet: { mouthpiece: [52, 120, 24], corks: [102, 120, 22], bridgeKey: [206, 112, 20], keys: [150, 120, 40], body: [200, 120, 70] }
  };
  function where(inst, spot, v) {
    const f = FULL[inst], sp = (SPOTS[inst] || {})[spot];
    if (!f || !sp) return '';
    return `<svg viewBox="0 0 400 240" class="where-svg" role="img" aria-label="Where this part is on the ${esc(inst)}" xmlns="http://www.w3.org/2000/svg">${f(v)}
<circle cx="${sp[0]}" cy="${sp[1]}" r="${sp[2]}" fill="rgba(30,142,62,.15)" stroke="${C.green}" stroke-width="6"/></svg>`;
  }
  window.SceneKit = { C, esc, svg, an, lbl, arrow, twist, bigX, bigCheck, sparkle, finger, cloth, okBox, noBox, trumpet, clarinet, clarinetPieces, mouthpieceBrass, reedV, reedH, tubShape, faucet, caseShell, slot, S, FULL, SPOTS };

  /* public API */
  window.Scenes = {
    where,
    render(spec) {
      if (!spec) return '';
      const fn = S[spec.s];
      if (!fn) return svg(lbl(200, 120, 'Animation coming soon', { b: 1 }), 'placeholder');
      try { return fn(spec); } catch (e) { console.error('scene error', spec, e); return svg(lbl(200, 120, 'Animation error', { b: 1 }), 'error'); }
    },
    list: () => Object.keys(S)
  };
})();
