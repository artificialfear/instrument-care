/* Raven Band Instrument Care — flute, oboe, bassoon, bass clarinet, alto sax drawings + scenes.
   Builds on window.SceneKit from scenes.js. */
(function () {
  const K = window.SceneKit, C = K.C, an = K.an, lbl = K.lbl, svg = K.svg, S = K.S;
  const SIL = C.silver, SILD = C.silverD;
  const WOOD = '#6B2A22', WOODD = '#3F140F', WOODL = '#8E4436';
  const cork = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${C.cork}" stroke="${C.corkD}" stroke-width="1"/>`;
  const cup = (x, y, r = 6, open = false) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${SIL}" stroke="${SILD}" stroke-width="1.2"/>${open ? `<circle cx="${x}" cy="${y}" r="${r * .38}" fill="#555"/>` : `<circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .3}" fill="#fff" opacity=".8"/>`}`;
  const rod = (x1, y, x2) => `<path d="M${x1},${y} L${x2},${y}" stroke="${SILD}" stroke-width="1.6"/>`;

  /* ---------------- FLUTE (horizontal, headjoint LEFT) ---------------- */
  // Each piece: { name, w, body, ten } — tenon drawn past the right end.
  function flutePieces() {
    const tubeR = (w) => `<rect x="0" y="-7" width="${w}" height="14" rx="2" fill="${SIL}" stroke="${SILD}" stroke-width="1.2"/><rect x="2" y="-5" width="${w - 4}" height="3" fill="#fff" opacity=".7"/>`;
    return [
      { name: 'headjoint', w: 96, ten: `<rect x="96" y="-6" width="14" height="12" fill="#C2CAD2" stroke="${SILD}"/>`,
        body: `${tubeR(96)}<rect x="-7" y="-8" width="9" height="16" rx="4" fill="${SIL}" stroke="${SILD}" stroke-width="1.2"/>
<ellipse cx="34" cy="-7" rx="13" ry="5" fill="${SIL}" stroke="${SILD}" stroke-width="1.2"/><ellipse cx="34" cy="-7" rx="5" ry="2.4" fill="#444"/>` },
      { name: 'body', w: 168, ten: `<rect x="168" y="-6" width="12" height="12" fill="#C2CAD2" stroke="${SILD}"/>`,
        body: `${tubeR(168)}<rect x="0" y="-8" width="8" height="16" rx="1" fill="${SIL}" stroke="${SILD}"/>
${rod(14, -8, 160)}${[30, 48, 66, 86, 104, 122, 140].map((x, i) => cup(x, -2, 6, i % 3 !== 1)).join('')}
<rect x="148" y="2" width="12" height="5" rx="2.5" fill="${SIL}" stroke="${SILD}"/>` },
      { name: 'footjoint', w: 64, ten: '',
        body: `${tubeR(64)}<rect x="0" y="-8" width="8" height="16" rx="1" fill="${SIL}" stroke="${SILD}"/>
${rod(10, -8, 60)}${cup(24, -2, 6)}${cup(42, -2, 6)}<rect x="50" y="1" width="12" height="7" rx="3" fill="${SIL}" stroke="${SILD}"/><circle cx="56" cy="4.5" r="2" fill="${SILD}"/>` }
    ];
  }
  function flute(x, y, s = 1) {
    let cx = 0, out = '';
    for (const p of flutePieces()) { out += `<g transform="translate(${cx},0)">${p.body}</g>`; cx += p.w; }
    return `<g transform="translate(${x},${y}) scale(${s})">${out}</g>`;
  }

  /* ---------------- OBOE (horizontal, reed LEFT) ---------------- */
  // Bassoon reed, horizontal, tip LEFT: fan-shaped blades, two brass wires, thread wrap and the "turban" ball.
  function bsnReed(x, y, s = 1, o = {}) {
    return `<g transform="translate(${x},${y}) scale(${s})">
<path d="M0,-11 Q2,-13 6,-13 L34,-6 L34,6 L6,13 Q2,13 0,11 Z" fill="#EEDDB0" stroke="#A88B44" stroke-width="1.2"/>
<path d="M2,0 L34,0" stroke="#A88B44" stroke-width=".8"/><path d="M6,-9 L32,-4 M6,9 L32,4" stroke="#D8C38D" stroke-width="1"/>
${o.chip ? `<path d="M0,-4 L6,-1 L0,2 Z" fill="#fff" stroke="#A88B44" stroke-width=".8"/>` : ''}
<rect x="34" y="-6.5" width="14" height="13" fill="#E6D39F" stroke="#A88B44"/>
<rect x="36" y="-7.5" width="2.5" height="15" rx="1" fill="#C9A13B"/><rect x="43" y="-7.5" width="2.5" height="15" rx="1" fill="#C9A13B"/>
<rect x="48" y="-6" width="10" height="12" fill="#D9541E" stroke="#8C3010"/>
<circle cx="64" cy="0" r="9" fill="#E36A2E" stroke="#8C3010" stroke-width="1.2"/><path d="M57,-5 L71,5 M57,5 L71,-5 M64,-9 L64,9" stroke="#8C3010" stroke-width=".7"/>
</g>`;
  }
  // Double reed standing up, tip UP (for reed rotation / checking).
  function dReedV(x, y, kind, s = 1, o = {}) {
    return `<g transform="translate(${x},${y}) rotate(90) scale(${s})">${kind === 'bassoon' ? bsnReed(0, 0, 1, o) : oboeReed(0, 0, 1.25, o)}</g>`;
  }

  function oboeReed(x, y, s = 1, o = {}) {
    return `<g transform="translate(${x},${y}) scale(${s})">
<path d="M0,-5 Q4,-7 22,-5 L22,5 Q4,7 0,5 Z" fill="#E8D49A" stroke="#A88B44"/><path d="M1,0 L22,0" stroke="#A88B44" stroke-width=".8"/>${o.chip ? `<path d="M0,-3 L5,-1 L0,1.5 Z" fill="#fff" stroke="#A88B44" stroke-width=".6"/>` : ''}
<rect x="22" y="-4.5" width="16" height="9" fill="#C0392B" stroke="#7B241C"/><path d="M24,-4 v8 M27,-4 v8 M30,-4 v8 M33,-4 v8" stroke="#7B241C" stroke-width=".6"/>
${cork(38, -4.5, 16, 9)}</g>`;
  }
  function oboePieces() {
    const keys = (w, n) => `${rod(6, -7.5, w - 6)}${Array.from({ length: n }, (_, i) => cup(16 + i * ((w - 28) / (n - 1)), 0, 4.2, i % 2 === 0)).join('')}`;
    return [
      { name: 'top joint', w: 116, ten: cork(116, -5.5, 14, 11),
        body: `<path d="M0,-6 L116,-7.5 L116,7.5 L0,6 Z" fill="${C.black}"/><rect x="-3" y="-7" width="7" height="14" rx="2" fill="${SIL}" stroke="${SILD}"/>${keys(116, 6)}<rect x="106" y="-11" width="12" height="4" rx="1.5" fill="${SIL}" stroke="${SILD}" stroke-width=".6"/>` },
      { name: 'bottom joint', w: 120, ten: cork(120, -6, 12, 12),
        body: `<path d="M0,-8.5 L120,-9 L120,9 L0,8.5 Z" fill="${C.black}"/><rect x="0" y="-9.5" width="5" height="19" fill="${SIL}" stroke="${SILD}"/>${keys(120, 6)}<rect x="-4" y="-12" width="12" height="4" rx="1.5" fill="${SIL}" stroke="${SILD}" stroke-width=".6"/><rect x="92" y="3" width="14" height="5" rx="2.5" fill="${SIL}" stroke="${SILD}"/>` },
      { name: 'bell', w: 58, ten: '',
        body: `<path d="M0,-9.5 L34,-11 Q50,-14 58,-20 L58,20 Q50,14 34,11 L0,9.5 Z" fill="${C.black}"/><rect x="0" y="-10" width="5" height="20" fill="${SIL}" stroke="${SILD}"/>${cup(18, 0, 4.2)}<rect x="54" y="-21" width="5" height="42" rx="2" fill="#222"/>` }
    ];
  }
  function oboe(x, y, s = 1) {
    let cx = 0, out = '';
    for (const p of oboePieces()) { out += `<g transform="translate(${cx},0)">${p.body}</g>`; cx += p.w; }
    return `<g transform="translate(${x},${y}) scale(${s})">${oboeReed(-52, 0)}${out}</g>`;
  }

  /* ---------------- BASSOON (vertical) ---------------- */
  // wing joint + long joint stand in the boot; bell on top of the long joint; bocal curves out of the wing joint.
  // Bocal drawn as a tapered filled shape. Cork end at (0,0) going DOWN into the wing joint.
  function bocalShape(reed = false) {
    return `<path d="M-3.5,0 L-3.5,-22 Q-4,-48 18,-54 Q36,-58 50,-40 Q66,-18 96,14 L97.5,12.5 Q70,-20 54,-44 Q38,-66 16,-60 Q-11,-52 -10.5,-22 L-10.5,0 Z" fill="${SIL}" stroke="${SILD}" stroke-width="1.2" transform="translate(7,0)"/>
<path d="M0,-24 Q0,-46 18,-50" fill="none" stroke="#fff" stroke-width="1.5" opacity=".8"/>
<circle cx="4" cy="-34" r="1.8" fill="#555"/>
<rect x="-6" y="-8" width="12" height="22" rx="2" fill="${C.cork}" stroke="${C.corkD}"/><path d="M-3,-6 v18 M2,-6 v18" stroke="${C.corkD}" stroke-width=".6" opacity=".5"/>
${reed ? `<g transform="translate(102,18) rotate(225) scale(.55)">${bsnReed(0, 0)}</g>` : ''}`;
  }

  function bassoonParts() {
    const ring = (x, y, w, h = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#E3E7EB" stroke="${SILD}"/><rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="2" fill="#fff" opacity=".8"/>`;
    const grain = (x, h) => `<rect x="${x}" y="2" width="4" height="${h - 4}" fill="${WOODL}" opacity=".55"/>`;
    const tkey = (x, y) => `<path d="M${x},${y - 14} L${x},${y + 14} M${x - 6},${y} L${x + 6},${y}" stroke="${SIL}" stroke-width="2.4"/><circle cx="${x}" cy="${y + 14}" r="3" fill="${SIL}" stroke="${SILD}"/>`;
    return {
      bell: `<path d="M0,0 L22,0 L22,90 L0,90 Z" fill="${WOOD}" stroke="${WOODD}" stroke-width="1.5"/>${grain(3, 90)}
<path d="M1,0 Q11,-12 21,0 Z" fill="#4A1A15" stroke="${WOODD}"/>${ring(0, -3, 22, 5)}${ring(-1, 84, 24)}${tkey(14, 40)}`,
      long: `<path d="M0,0 L24,0 L24,210 L0,210 Z" fill="${WOOD}" stroke="${WOODD}" stroke-width="1.5"/>${grain(3, 210)}
<path d="M18,30 L18,196" stroke="${SIL}" stroke-width="1.8"/>${cup(18, 120, 4)}${cup(18, 150, 4)}${tkey(10, 176)}${ring(-1, 204, 26)}`,
      wing: `<path d="M0,0 L16,0 L17,180 L0,180 Z" fill="${WOOD}" stroke="${WOODD}" stroke-width="1.5"/>${grain(2, 180)}
<path d="M14,20 L14,170" stroke="${SIL}" stroke-width="1.6"/>${cup(8, 78, 3.6, true)}${cup(8, 100, 3.6, true)}${cup(8, 122, 3.6, true)}
<ellipse cx="12" cy="56" rx="4" ry="7" fill="${SIL}" stroke="${SILD}"/><ellipse cx="13" cy="142" rx="4" ry="6" fill="${SIL}" stroke="${SILD}"/>${ring(-1, -4, 18, 6)}`,
      boot: `<path d="M0,0 L40,0 L40,146 L0,146 Z" fill="${WOOD}" stroke="${WOODD}" stroke-width="1.5"/>${grain(4, 146)}
${ring(-1, -2, 42, 9)}<rect x="-1" y="140" width="42" height="14" rx="3" fill="#DDE2E7" stroke="${SILD}"/><rect x="1" y="142" width="38" height="3" fill="#fff" opacity=".8"/>
${cup(16, 30, 4.4, true)}${cup(16, 52, 4.4, true)}${cup(26, 74, 4.4)}<path d="M30,16 L30,128" stroke="${SIL}" stroke-width="1.8"/>
${tkey(20, 104)}<ellipse cx="32" cy="40" rx="4" ry="8" fill="${SIL}" stroke="${SILD}"/>`,
      bocal: bocalShape()
    };
  }
  // Assembled: boot at the bottom, long joint + bell behind, wing joint in front with the bocal on top. Slanted like the photo.
  function bassoon(x, y, s = 1, noBocal = false) {
    const P = bassoonParts();
    return `<g transform="translate(${x},${y}) scale(${s}) rotate(18,20,225)">
<g transform="translate(0,90)">${P.long}</g>
<g transform="translate(1,0)">${P.bell}</g>
<g transform="translate(0,300)">${P.boot}</g>
<g transform="translate(24,120)">${P.wing}</g>
${noBocal ? '' : `<g transform="translate(32,120)">${bocalShape(true)}</g>`}
</g>`;
  }

  /* ---------------- BASS CLARINET (vertical) ---------------- */
  function bassClarinet(x, y, s = 1, noNeck = false) {
    let holes = '';
    [60, 78, 96, 130, 148, 166].forEach(yy => holes += `<circle cx="13" cy="${yy}" r="4.5" fill="${C.blackD}"/><circle cx="13" cy="${yy}" r="6.2" fill="none" stroke="${SIL}" stroke-width="2.2"/>`);
    return `<g transform="translate(${x},${y}) scale(${s})">
<rect x="0" y="20" width="24" height="200" rx="3" fill="${C.black}"/><rect x="3" y="22" width="4" height="196" fill="#4A4A52"/>
<path d="M22,36 L22,210" stroke="${SIL}" stroke-width="2"/>${holes}
<rect x="18" y="104" width="10" height="12" rx="2" fill="${SIL}" stroke="${SILD}"/><rect x="-1" y="112" width="26" height="5" fill="${SIL}" stroke="${SILD}"/>
<path d="M6,218 Q4,250 30,252 Q52,252 54,226 Q56,206 72,198 L84,206 Q72,214 70,232 Q66,270 30,270 Q-8,268 -4,226" fill="${SIL}" stroke="${SILD}" stroke-width="1.5"/>
<rect x="10" y="252" width="5" height="34" fill="${SILD}"/><circle cx="12.5" cy="288" r="4" fill="#222"/>
<rect x="-2" y="14" width="28" height="8" rx="2" fill="${SIL}" stroke="${SILD}"/><rect x="24" y="24" width="8" height="8" rx="2" fill="${SIL}" stroke="${SILD}"/>
${noNeck ? '' : `<path d="M12,16 L12,-4 Q12,-26 -10,-26 Q-30,-26 -32,-6" fill="none" stroke="${SILD}" stroke-width="10" stroke-linecap="round"/><path d="M12,16 L12,-4 Q12,-26 -10,-26 Q-30,-26 -32,-6" fill="none" stroke="${SIL}" stroke-width="7" stroke-linecap="round"/>
<g transform="translate(-32,-6) rotate(110)"><path d="M0,-6 L30,-9 L36,-9 L36,9 L4,7 Q0,6 0,3 Z" fill="${C.black}"/><rect x="14" y="-11" width="12" height="22" rx="3" fill="${SIL}" stroke="${SILD}"/></g>`}
</g>`;
  }

  /* ---------------- ALTO SAX (upright) ---------------- */
  // Sax neck alone (local coords match sax()): body socket at (61,30), octave key along the top, mouthpiece end at the left.
  // Neck alone, in sax() coordinates: body socket at (77,52), mouthpiece cork at the upper left.
  function saxNeck(withMp = true) {
    return `<path d="M78,58 L78,44 Q78,22 58,16 L30,12" fill="none" stroke="${C.goldD}" stroke-width="10" stroke-linecap="round"/>
<path d="M78,58 L78,44 Q78,22 58,16 L30,12" fill="none" stroke="${C.gold}" stroke-width="7.5" stroke-linecap="round"/>
<path d="M75,46 Q74,26 56,20" fill="none" stroke="${C.goldL}" stroke-width="1.8" opacity=".85"/>
<path d="M84,42 Q82,14 58,8 L44,6" fill="none" stroke="${C.goldD}" stroke-width="2.2"/><ellipse cx="44" cy="7" rx="5" ry="3" fill="${C.gold}" stroke="${C.goldD}"/>
<rect x="18" y="7.5" width="14" height="9" rx="2" fill="${C.cork}" stroke="${C.corkD}" transform="rotate(4,25,12)"/>
${withMp ? `<g transform="rotate(6,30,12)">${saxMp(-24, 12, .86)}</g>` : ''}`;
  }
  function saxMp(x, y, s = 1, lig = true) {
    return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-3 Q2,-9 10,-10 L52,-12 L56,-12 L56,12 L10,10 Q2,9 0,4 Z" fill="${C.black}"/>
<path d="M2,7 L44,9.5" stroke="#EBD49A" stroke-width="3.5"/>${lig ? `<rect x="22" y="-14" width="14" height="28" rx="3" fill="${SIL}" stroke="${SILD}"/><rect x="26" y="13" width="3" height="5" fill="${SILD}"/><rect x="31" y="13" width="3" height="5" fill="${SILD}"/>` : ''}</g>`;
  }
  function sax(x, y, s = 1, noNeck = false) {
    let keys = '';
    [[84, 92], [86, 110], [88, 128], [92, 160], [95, 180], [98, 200]].forEach(([kx, ky], i) => keys += `<circle cx="${kx}" cy="${ky}" r="7.5" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.1"/><circle cx="${kx}" cy="${ky}" r="4" fill="${C.pearl}" stroke="${C.goldD}" stroke-width=".7"/>`);
    let cups = '';
    [[104, 100], [106, 140], [110, 214], [112, 236]].forEach(([kx, ky]) => cups += `<ellipse cx="${kx}" cy="${ky}" rx="7" ry="9" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.1"/>`);
    return `<g transform="translate(${x},${y}) scale(${s})">
<path d="M70,54 L74,250 Q76,292 102,292 Q128,292 130,262 L138,198 Q142,178 162,164 L108,144 Q118,164 118,196 L114,250 Q112,258 108,258 Q104,258 104,248 L86,54 Z" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.8"/>
<path d="M74,60 L78,246 Q80,282 100,286" fill="none" stroke="${C.goldL}" stroke-width="3" opacity=".85"/>
<path d="M126,256 L133,198 Q137,182 152,170" fill="none" stroke="${C.goldL}" stroke-width="2.4" opacity=".7"/>
<ellipse cx="135" cy="154" rx="30" ry="8" transform="rotate(21,135,154)" fill="#B98A22" stroke="${C.goldD}" stroke-width="2"/>
<ellipse cx="135" cy="155" rx="22" ry="5" transform="rotate(21,135,155)" fill="#8E6A17"/>
<path d="M67,70 L71,236" stroke="${C.goldD}" stroke-width="1.6"/><path d="M91,64 L98,232" stroke="${C.goldD}" stroke-width="1.4"/>
${cups}${keys}
<circle cx="96" cy="276" r="8" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.1"/><circle cx="114" cy="270" r="7" fill="${C.gold}" stroke="${C.goldD}" stroke-width="1.1"/>
<rect x="68" y="50" width="20" height="8" rx="2" fill="${C.gold}" stroke="${C.goldD}"/><circle cx="90" cy="60" r="3.5" fill="${C.goldL}" stroke="${C.goldD}"/>
<circle cx="68" cy="120" r="3.2" fill="none" stroke="${C.goldD}" stroke-width="2"/>
${noNeck ? '' : saxNeck()}
</g>`;
  }

  /* full views + spots (400x240 frame) */
  Object.assign(K.FULL, {
    flute: () => flute(40, 120, 1.0),
    oboe: () => oboe(70, 120, 1.0),
    bassoon: () => bassoon(180, 8, .44),
    'bass-clarinet': () => bassClarinet(185, 36, .62),
    'alto-sax': () => sax(150, 6, .78)
  });
  Object.assign(K.SPOTS, {
    flute: { headjoint: [80, 114, 34], lipPlate: [74, 113, 18], crown: [36, 120, 14], body: [220, 118, 60], keys: [220, 116, 50], joints: [136, 120, 18] },
    oboe: { reed: [30, 120, 24], keys: [150, 118, 50], joints: [186, 120, 18], body: [200, 120, 70] },
    bassoon: { bocal: [228, 58, 18], reed: [247, 86, 12], boot: [168, 172, 22], wing: [196, 102, 16], joints: [179, 138, 16], body: [188, 109, 46], keys: [175, 165, 24] },
    'bass-clarinet': { neck: [180, 36, 24], mouthpiece: [165, 40, 18], peg: [193, 214, 18], keys: [194, 110, 34], body: [193, 120, 50], joints: [193, 108, 18] },
    'alto-sax': { neck: [201, 26, 20], mouthpiece: [158, 17, 16], neckScrew: [220, 53, 12], body: [222, 139, 50], keys: [220, 115, 30], bell: [255, 131, 26], octave: [200, 17, 12] }
  });

  /* ---------------- generic overrides: noSoak / inspect / inCase for these ---------------- */
  const WW = ['flute', 'oboe', 'bassoon', 'bass-clarinet', 'alto-sax'];
  const oldNoSoak = S.noSoak;
  S.noSoak = (p) => {
    if (!WW.includes(p.t)) return oldNoSoak(p);
    return svg(`${K.tubShape('')}
<g ${an('bob', { y: '-8px', d: '2s' })}><g transform="translate(0,-40) scale(1)">${p.t === 'flute' ? flute(40, 70, .95) : p.t === 'oboe' ? oboe(90, 70, .85) : p.t === 'alto-sax' ? sax(150, -6, .5) : p.t === 'bassoon' ? bassoon(190, 20, .42) : bassClarinet(195, 10, .36)}</g></g>
${K.bigX(340, 50, .8)}
${lbl(200, 234, p.label || 'Woodwinds NEVER go in water', { b: 1, fill: C.red })}`, 'Woodwinds never go in the water');
  };
  const oldInspect = S.inspect;
  S.inspect = (p) => {
    if (!K.FULL[p.t] || ['snare', 'bars', 'sticks'].includes(p.t)) return oldInspect(p);
    return svg(`${K.FULL[p.t](p.v)}
<g ${an('wipe', { x: '150px', y: '10px', d: '4s' })}><g transform="translate(110,90)"><circle r="34" fill="rgba(255,255,255,.35)" stroke="${C.ink}" stroke-width="6"/><line x1="24" y1="24" x2="52" y2="52" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/></g></g>
<rect x="20" y="196" width="360" height="42" rx="8" fill="#fff" opacity=".9"/>
${lbl(200, 214, p.label || 'Look closely', { b: 1 })}${lbl(200, 232, p.sub || 'Bent, loose, torn, or missing → tell Mr. Graham', { s: 1 })}`, 'Inspecting for damage');
  };

  // pieces into slots (top view case)
  function piecesCase(list, label) {
    let cav = '', parts = '';
    list.forEach((pc, i) => {
      const at = (x, y) => `<g transform="translate(${x},${y}) scale(${pc.k}) rotate(${pc.r || 0})">${pc.d}</g>`;
      cav += K.slot(at(pc.sx, pc.sy));
      parts += `<g ${an('place', { x: (pc.ax - pc.sx) + 'px', y: (pc.ay - pc.sy) + 'px', d: '6s', dl: (i * 0.12) + 's' })}>${at(pc.sx, pc.sy)}</g>`;
    });
    return svg(K.caseShell(cav + parts), label);
  }
  const oldCase = S.inCase;
  S.inCase = (p) => {
    if (p.t === 'flute') {
      const P = flutePieces(), k = 1.05; let ax = 46;
      const slots = [[70, 118], [70, 158], [250, 118]];
      return piecesCase(P.map((pc, i) => { const o = { d: pc.ten + pc.body, k, sx: slots[i][0], sy: slots[i][1], ax, ay: 50 }; ax += pc.w * k; return o; }), 'Taking the flute apart and placing each piece in its slot');
    }
    if (p.t === 'oboe') {
      const P = oboePieces(), k = 1.05; let ax = 50;
      const slots = [[70, 112], [70, 150], [220, 190]];
      const list = P.map((pc, i) => { const o = { d: pc.ten + pc.body, k, sx: slots[i][0], sy: slots[i][1], ax, ay: 50 }; ax += pc.w * k; return o; });
      list.unshift({ d: `<rect x="-6" y="-12" width="70" height="24" rx="4" fill="#5F6B7A"/>${oboeReed(4, 0, 1)}`, k: 1, sx: 250, sy: 120, ax: 20, ay: 50 });
      return piecesCase(list, 'Taking the oboe apart and placing each piece and the reed case in their slots');
    }
    if (p.t === 'bassoon') {
      const P = bassoonParts();
      return piecesCase([
        { d: P.boot, k: .75, r: -90, sx: 60, sy: 214, ax: 170, ay: 170 },
        { d: P.long, k: .75, r: -90, sx: 60, sy: 140, ax: 180, ay: 60 },
        { d: P.wing, k: .75, r: -90, sx: 60, sy: 168, ax: 200, ay: 80 },
        { d: P.bell, k: .75, r: -90, sx: 250, sy: 140, ax: 180, ay: -10 },
        { d: P.bocal, k: .8, sx: 270, sy: 196, ax: 200, ay: 60 }
      ], 'Taking the bassoon apart and placing each piece in its slot');
    }
    if (p.t === 'bass-clarinet') {
      return piecesCase([
        { d: bassClarinet(0, 0, 1, true), k: .45, r: -90, sx: 70, sy: 200, ax: 120, ay: 120 },
        { d: `<path d="M12,16 L12,-4 Q12,-26 -10,-26 Q-30,-26 -32,-6" fill="none" stroke="${SILD}" stroke-width="10" stroke-linecap="round"/><path d="M12,16 L12,-4 Q12,-26 -10,-26 Q-30,-26 -32,-6" fill="none" stroke="${SIL}" stroke-width="7" stroke-linecap="round"/>`, k: .9, sx: 290, sy: 150, ax: 160, ay: 40 }
      ], 'Taking the neck off and placing the bass clarinet and neck in their slots');
    }
    if (p.t === 'alto-sax') {
      return piecesCase([
        { d: sax(0, 0, 1, true), k: .55, r: -90, sx: 50, sy: 196, ax: 150, ay: 20 },
        { d: saxNeck(false), k: .9, sx: 270, sy: 130, ax: 150, ay: 30 },
        { d: saxMp(0, 0), k: .8, sx: 290, sy: 190, ax: 120, ay: 20 }
      ], 'Taking the neck and mouthpiece off and placing each piece in its slot');
    }
    return oldCase(p);
  };

  /* ---------------- swab: color + label per instrument ---------------- */
  const oldSwab = S.swab;
  S.swab = (p) => {
    let out = oldSwab(p);
    if (p.c === 'wood') out = out.split(C.black).join(WOOD);
    return out;
  };

  /* ---------------- flute scenes ---------------- */
  S.fluteApart = () => {
    const P = flutePieces(), offs = [-40, 0, 40];
    const marks = [K.okBox(72, -20, 24, 40), K.okBox(0, -20, 22, 40) + K.noBox(26, -14, 130, 20) + K.okBox(146, -20, 22, 40), K.okBox(40, -20, 24, 40)];
    let cx = 0, tens = '', bodies = '';
    P.forEach((pc, i) => { const g = (x) => `<g ${an('move', { x: offs[i] + 'px', d: '4.5s' })}><g transform="translate(${cx},0)">${x}</g></g>`; tens += g(pc.ten); bodies += g(pc.body + marks[i]); cx += pc.w; });
    return svg(`<g transform="translate(46,120) scale(.95)">${tens}${bodies}</g>
<g ${an('show', { d: '4.5s' })}>${K.twist(120, 86, 11)}${K.twist(292, 86, 11)}</g>
${lbl(200, 40, 'Gentle twists. Hold the ends — not the keys.', { b: 1 })}
${lbl(200, 186, 'Green = hold here.  Red = never squeeze the keys or rods.', { s: 1 })}
${lbl(200, 210, 'Never grease flute joints — just wipe them clean.', { s: 1, fill: C.red })}`, 'Twisting the headjoint and footjoint off the flute body');
  };

  S.fluteRod = () => svg(`
<rect x="20" y="96" width="360" height="40" rx="20" fill="${SILD}"/>
<rect x="26" y="102" width="348" height="28" rx="14" fill="#EEF2F6"/>
<g ${an('wipe', { x: '200px', d: '4s' })}>
  <line x1="-300" y1="116" x2="80" y2="116" stroke="${SILD}" stroke-width="4"/>
  <path d="M56,104 Q46,116 56,128 L104,128 Q112,116 104,104 Z" fill="#fff" stroke="#bbb" stroke-width="2"/>
  <path d="M64,106 l8,20 M76,106 l8,20 M88,106 l8,20" stroke="#ddd"/>
</g>
<rect x="20" y="96" width="360" height="6" fill="${SIL}"/><rect x="20" y="130" width="360" height="6" fill="${SIL}"/>
${lbl(200, 50, 'Cloth through the slot, then wrap it over the tip', { b: 1 })}
${lbl(200, 70, 'No metal showing — the rod can scratch', { s: 1, fill: C.red })}
${lbl(200, 176, 'Push it through the body and footjoint, twisting gently', { s: 1 })}
${lbl(200, 196, 'Headjoint: open end only — never push into the crown end', { s: 1 })}`, 'Pushing a cleaning rod wrapped in cloth through the flute');

  S.fluteCrown = () => svg(`
${flute(60, 110, 1.2)}
<g transform="translate(51,110)">${K.noBox(-14, -16, 28, 32)}</g>
${K.bigX(52, 60, .6)}
<g ${an('show', { d: '5s' })}>${K.twist(52, 140, 12)}</g>
${lbl(230, 46, "Don't twist the crown", { b: 1, fill: C.red })}
${lbl(230, 66, "It moves the cork inside and changes the tuning.", { s: 1 })}
${lbl(200, 186, 'Check it with your cleaning rod: the line on the rod', { s: 1 })}
${lbl(200, 206, 'should sit in the middle of the lip-plate hole.', { s: 1 })}
${lbl(200, 226, 'Off center? Tell Mr. Graham.', { b: 1 })}`, "Don't twist the flute crown");

  /* ---------------- double reed scenes ---------------- */
  S.reedSoak = (p) => {
    const bsn = p.kind === 'bassoon';
    return svg(`
<path d="M130,110 L270,110 L258,214 Q256,222 248,222 L152,222 Q144,222 142,214 Z" fill="#EEF4FA" stroke="${SILD}" stroke-width="3"/>
<path d="M134,140 L266,140 L258,214 Q256,220 248,220 L152,220 Q144,220 142,214 Z" fill="${C.water}" opacity=".7"/>
<g ${an('in', { y: '-60px', d: '5s' })}><g transform="translate(206,${bsn ? 212 : 178}) rotate(-90)">${bsn ? bsnReed(0, 0, 1.3) : oboeReed(0, 0, 1.5)}</g></g>
${lbl(200, 40, bsn ? 'Soak the whole reed 2–3 minutes' : 'Soak just the tip 1–2 minutes', { b: 1 })}
${lbl(200, 62, 'Clean water in a small cup', { s: 1 })}
${lbl(70, 160, 'Hold it by', { s: 1 })}${lbl(70, 178, bsn ? 'the wires/wrap' : 'the cork/thread', { s: 1 })}
${lbl(330, 160, 'Never touch', { s: 1, fill: C.red })}${lbl(330, 178, 'the tip', { s: 1, fill: C.red })}`, 'Soaking a double reed in a cup of water');
  };

  S.reedCase = (p) => {
    const bsn = p.kind === 'bassoon';
    const reed = (x, y) => bsn ? bsnReed(x, y, .9) : oboeReed(x, y, 1);
    return svg(`
<rect x="100" y="70" width="200" height="120" rx="12" fill="#5F6B7A" stroke="#333" stroke-width="2"/>
<rect x="114" y="84" width="172" height="92" rx="8" fill="#2E343C"/>
${[100, 128, 156].map(y => `<rect x="124" y="${y - 12}" width="152" height="24" rx="4" fill="#3E4652"/>`).join('')}
${reed(150, 128)}${reed(150, 156)}
<g ${an('in', { x: '-160px', y: '-40px', d: '4s' })}>${reed(150, 100)}</g>
${lbl(200, 40, 'Rinse it, blow the water out, then into the reed case', { b: 1 })}
${lbl(200, 218, 'Never leave a reed on the instrument or loose in the case', { s: 1 })}`, 'Putting the double reed into a reed case');
  };

  // Reed rotation and checking for double reeds; single reeds fall through to the clarinet versions.
  const oldRotate = S.reedRotate, oldCheck = S.reedCheck;
  S.reedRotate = (p) => {
    if (p.kind !== 'oboe' && p.kind !== 'bassoon') return oldRotate(p);
    const n = 3; let reeds = '';
    for (let i = 0; i < n; i++) reeds += `<g ${an('pulse-one', { d: '3s', dl: i + 's' })}>${dReedV(110 + i * 90, 60, p.kind, p.kind === 'bassoon' ? 1.25 : 1.75)}</g><text x="${110 + i * 90}" y="206" class="lbl b" text-anchor="middle">${i + 1}</text>`;
    return svg(`${reeds}${lbl(200, 36, 'Take turns: reed 1, 2, 3, then repeat', { b: 1 })}${lbl(200, 230, 'Rotating reeds makes every reed last longer', { s: 1 })}`, 'Rotating between three double reeds');
  };
  S.reedCheck = (p) => {
    if (p.kind !== 'oboe' && p.kind !== 'bassoon') return oldCheck(p);
    const k = p.kind === 'bassoon' ? 1.5 : 2;
    return svg(`${dReedV(110, 40, p.kind, k)}${dReedV(290, 40, p.kind, k, { chip: 1 })}
${K.bigCheck(40, 60, .6)}${K.bigX(360, 60, .6)}
${lbl(110, 225, 'Clean tip — keep', { b: 1 })}${lbl(290, 225, 'Chipped / cracked — toss', { b: 1 })}`, 'A good double reed and a chipped one');
  };

  /* ---------------- bassoon scenes ---------------- */
  S.bocalCare = () => svg(`
<rect x="50" y="160" width="40" height="80" rx="4" fill="${WOOD}" stroke="${WOODD}" stroke-width="2"/>
<rect x="88" y="166" width="8" height="34" rx="3" fill="${SIL}" stroke="${SILD}"/>
<g ${an('hold', { x: '6px', d: '5s' })}><rect x="94" y="170" width="20" height="10" rx="5" fill="${SIL}" stroke="${SILD}"/><circle cx="96" cy="175" r="7" fill="#E8EBEE" stroke="${SILD}"/></g>
<g ${an('move', { y: '-26px', d: '5s', dl: '.4s' })}>
  <g transform="translate(70,154) scale(1.9)">${bocalShape(false)}</g>
  ${K.okBox(54, 132, 34, 50)}${K.noBox(214, 150, 60, 44)}
</g>
${lbl(200, 22, '2. Hold the bocal near the cork — twist gently', { b: 1 })}
${lbl(110, 216, '1. Press the whisper key lock', { s: 1, a: 'start' })}${lbl(110, 234, '   so the pad lifts away', { s: 1, a: 'start' })}
${lbl(330, 100, 'Never hold', { s: 1, fill: C.red })}${lbl(330, 118, 'the thin end', { s: 1, fill: C.red })}`, 'Lifting the whisper key and twisting the bocal out by its cork end');

  S.bootSwab = () => svg(`<g transform="translate(62,18) scale(.7)">
<path d="M150,40 L150,170 Q150,206 186,206 L214,206 Q250,206 250,170 L250,40" fill="none" stroke="${WOODD}" stroke-width="54"/>
<path d="M150,40 L150,170 Q150,196 186,196 L214,196 Q240,196 240,170 L240,40" fill="none" stroke="#C9A79E" stroke-width="16"/>
<path d="M254,40 L254,170" stroke="#C9A79E" stroke-width="26"/>
<g ${an('thru', { y: '150px', d: '5s' })}><circle cx="150" cy="30" r="6" fill="${SILD}"/><line x1="150" y1="-30" x2="150" y2="30" stroke="${C.ink}" stroke-width="2"/></g>
<g ${an('show-late', { d: '5s' })}><rect x="242" y="44" width="24" height="54" rx="6" fill="${C.cloth}" stroke="${C.clothD}"/>${K.arrow(300, 110, 300, 44)}</g>
</g>
${lbl(20, 70, 'Weight down', { b: 1, a: 'start' })}${lbl(20, 88, 'the SMALL', { b: 1, a: 'start' })}${lbl(20, 106, 'bore', { b: 1, a: 'start' })}
${lbl(310, 150, 'Turn it over,', { s: 1, a: 'start' })}${lbl(310, 168, 'pull out the', { s: 1, a: 'start' })}${lbl(310, 186, 'BIG bore', { b: 1, a: 'start' })}
${lbl(200, 234, 'Boot joint', { s: 1 })}`, 'Swabbing the bassoon boot joint: weight down the small bore, pull out the large bore');

  /* ---------------- sax + bass clarinet scenes ---------------- */
  S.saxNeck = () => svg(`<g transform="translate(60,40) scale(.62)">
${sax(0, 0, 1, true)}
<g ${an('move', { x: '-18px', y: '-34px', d: '5s', dl: '.5s' })}>${saxNeck(false)}${K.noBox(40, 0, 50, 18)}${K.okBox(58, 14, 26, 24)}</g>
<g ${an('rot', { r: '-180deg', d: '5s' })}><circle cx="90" cy="60" r="7" fill="${C.goldL}" stroke="${C.goldD}" stroke-width="2"/><rect x="88" y="54" width="4" height="12" fill="${C.goldD}"/></g>
</g>
${lbl(300, 40, '1. Loosen the neck screw', { s: 1 })}
${lbl(300, 60, '2. Hold the neck by the tube', { s: 1 })}
${lbl(300, 80, '3. Gentle twist up and off', { s: 1 })}
<rect x="20" y="212" width="360" height="24" rx="6" fill="#fff" opacity=".92"/>${lbl(200, 228, 'Never grab the octave key — it bends easily', { b: 1, fill: C.red })}`, 'Loosening the neck screw and twisting the sax neck off, holding the tube and not the octave key');

  S.saxSwab = () => svg(`<g transform="translate(70,8) scale(.72)">
${sax(0, 0, 1, true)}
<g ${an('in', { y: '-70px', d: '6s' })}><circle cx="135" cy="156" r="7" fill="${SILD}"/><line x1="135" y1="86" x2="135" y2="156" stroke="${C.ink}" stroke-width="2"/></g>
<path d="M126,176 L122,248 Q120,284 102,284 Q82,284 80,250 L77,62" fill="none" stroke="${C.blue}" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#ah)"/>
<g ${an('show-late', { d: '6s' })}><rect x="68" y="12" width="18" height="40" rx="5" fill="${C.cloth}" stroke="${C.clothD}"/></g>
</g>
${lbl(310, 70, '1. Drop the weight', { s: 1 })}${lbl(310, 88, 'into the bell', { s: 1 })}
${lbl(310, 120, '2. Turn the sax over', { s: 1 })}
${lbl(310, 152, '3. Pull the swab', { s: 1 })}${lbl(310, 170, 'out the top', { s: 1 })}
<rect x="20" y="212" width="360" height="24" rx="6" fill="#fff" opacity=".92"/>${lbl(200, 228, 'Then the neck swab: big end in, small end out', { s: 1 })}`, 'Swabbing the sax: weight into the bell, pull the swab out the top');

  S.endPlug = () => svg(`<g transform="translate(70,20) scale(.68)">
${sax(0, 0, 1, true)}
<g ${an('in', { x: '-80px', y: '-60px', d: '4s' })}><rect x="67" y="30" width="22" height="16" rx="4" fill="#2E2E33"/><rect x="71" y="44" width="14" height="10" rx="2" fill="#2E2E33"/></g>
${K.okBox(58, 22, 40, 40)}
</g>
${lbl(280, 70, 'End plug in the top', { b: 1 })}
${lbl(280, 92, 'of the body', { b: 1 })}
${lbl(280, 126, 'It protects the octave key', { s: 1 })}
${lbl(280, 144, 'pin from bending in the case', { s: 1 })}`, 'Putting the end plug into the top of the sax body');

  // Single-reed mouthpiece off: ligature off, reed off, then twist and pull the mouthpiece.
  S.mpOffWW = (p) => {
    const gold = p.c === 'gold';
    return svg(`
<g ${an('move', { x: '-80px', d: '6s', dl: '1.6s' })}>
  <rect x="196" y="104" width="50" height="40" rx="3" fill="${C.cork}" stroke="${C.corkD}"/><path d="M206,106 v36 M218,106 v36 M230,106 v36" stroke="${C.corkD}" stroke-width=".8" opacity=".5"/>
  <path d="M40,148 Q58,122 106,102 L200,96 L200,150 L40,150 Z" fill="${C.black}"/>
  <path d="M60,128 Q84,110 106,104" fill="none" stroke="#555" stroke-width="2"/>
</g>
<g ${an('move', { y: '44px', d: '6s', dl: '.8s' })}><path d="M42,151 L176,151 L176,159 L50,159 Q42,158 42,151 Z" fill="#EBD49A" stroke="#A88B44"/></g>
<g ${an('move', { x: '-170px', d: '6s' })}><rect x="120" y="90" width="40" height="72" rx="6" fill="${SIL}" stroke="${SILD}" stroke-width="2"/><rect x="128" y="160" width="6" height="10" fill="${SILD}"/><rect x="146" y="160" width="6" height="10" fill="${SILD}"/></g>
<rect x="236" y="94" width="164" height="60" rx="4" fill="${gold ? C.gold : C.black}" stroke="${gold ? C.goldD : '#000'}" stroke-width="2"/>
${gold ? `<rect x="240" y="98" width="156" height="5" fill="${C.goldL}" opacity=".8"/>` : `<rect x="236" y="92" width="8" height="64" rx="2" fill="${SIL}" stroke="${SILD}"/>`}
${lbl(318, 182, gold ? 'Neck' : 'Barrel', { s: 1 })}
<g ${an('show', { d: '6s', dl: '1.6s' })}>${K.twist(220, 70, 14)}</g>
${lbl(200, 30, '1. Loosen the ligature and slide it off', { s: 1 })}
${lbl(200, 212, '2. Reed off — into the reed guard', { s: 1 })}
${lbl(200, 232, '3. Twist and pull the mouthpiece off', { b: 1 })}`, 'Sliding the ligature off, taking the reed off, then twisting the mouthpiece off');
  };

  S.bcPeg = () => svg(`
${bassClarinet(160, 10, .66, true)}
<g ${an('move', { y: '-26px', d: '5s' })}><rect x="166" y="176" width="4" height="26" fill="${SILD}"/><circle cx="168" cy="204" r="4" fill="#222"/></g>
<g ${an('rot', { r: '180deg', d: '5s' })}><circle cx="184" cy="176" r="6" fill="${C.silver}" stroke="${C.silverD}" stroke-width="2"/></g>
${K.okBox(152, 160, 44, 50)}
${lbl(90, 60, 'Neck off first:', { b: 1 })}${lbl(90, 78, 'loosen the screw,', { s: 1 })}${lbl(90, 96, 'gentle twist', { s: 1 })}
${lbl(300, 150, 'Floor peg UP', { b: 1 })}${lbl(300, 168, 'and screw tight', { s: 1 })}
${lbl(200, 228, 'A loose peg can slide out and scratch the case or the floor', { s: 1 })}`, 'Pulling the bass clarinet floor peg up and tightening it');
})();
/* cork grease in other colors (sax neck = gold, bassoon = wood) */
(function () {
  const K = window.SceneKit, S = K.S, old = S.corkGrease;
  S.corkGrease = (p) => {
    let out = old(p);
    if (p.c === 'gold') out = out.split(K.C.black).join(K.C.gold);
    if (p.c === 'wood') out = out.split(K.C.black).join('#6B2A22');
    return out;
  };
})();
