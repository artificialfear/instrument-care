/* Raven Band Instrument Care — app.
   URL params:
     inst=<name>   instrument (any spelling Band Ninja uses; matched via aliases)
     embed=1       Dojo mode: no instrument picker, compact padding
     r=<routine>   open a routine (daily | weekly | deep | mouthpiece | uhoh)
*/
(function () {
  const VERSION = '0.3.3';
  const DATA = window.CARE;
  const qs = new URLSearchParams(location.search);
  const EMBED = qs.get('embed') === '1';
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (EMBED) document.body.classList.add('embed');

  const store = {
    get(k, d) { try { const v = localStorage.getItem('ic:' + k); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ic:' + k, v); } catch (e) { } }
  };

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z]/g, '');

  // Match any Band Ninja spelling ("Bb Clarinet 1", "Alto Sax", "French Horn") to a guide id.
  function matchInstrument(raw) {
    const n = norm(raw);
    if (!n) return null;
    for (const ins of DATA.instruments) if (ins.id === raw || ins.aliases.includes(n)) return ins;
    let best = null, bestLen = 0;
    for (const ins of DATA.instruments) for (const a of ins.aliases) {
      if (a.length >= 4 && n.includes(a) && a.length > bestLen) { best = ins; bestLen = a.length; }
    }
    return best;
  }

  const state = {
    rawInst: qs.get('inst') || (EMBED ? '' : store.get('inst', '')),
    inst: null,
    routine: qs.get('r') || 'daily',
    step: 0,
    view: store.get('view2', 'list'),
    paused: reduceMotion
  };
  state.inst = matchInstrument(state.rawInst);

  const app = document.getElementById('app');

  function guideFor(ins) { return ins ? DATA.guides[ins.id] : null; }
  function variantOf(ins, guide) {
    if (!guide || !guide.variants) return null;
    const saved = store.get('variant:' + ins.id, '');
    return guide.variants.options.some(o => o.id === saved) ? saved : guide.variants.options[0].id;
  }
  function stepsOf(routine, variant) {
    return routine.steps.filter(s => !s.only || (variant && s.only.includes(variant)));
  }
  function suppliesFor(guide, routine) {
    const ids = routine.needs || [];
    return ids.map(id => guide.supplies.find(s => s.id === id)).filter(Boolean);
  }

  function render() {
    const ins = state.inst, guide = guideFor(ins);
    let h = '<div class="wrap">';

    // header
    h += '<div class="top"><div>' + (!EMBED && ins ? '<button class="backbtn" id="allinst">← All instruments</button>' : '') + '<div class="kicker">Raven Band • Instrument Care</div>';
    h += `<h1>${ins ? esc(ins.name) : 'Instrument Care Guide'}</h1></div>`;
    if (!EMBED) {
      h += '<label class="picker"><span class="sr">Instrument </span><select id="pick"><option value="">Choose your instrument…</option>';
      for (const i of DATA.instruments) h += `<option value="${i.id}"${ins && ins.id === i.id ? ' selected' : ''}>${esc(i.name)}${DATA.guides[i.id] ? '' : ' (coming soon)'}</option>`;
      h += '</select></label>';
    }
    h += '</div>';

    if (!ins) {
      h += EMBED
        ? `<div class="card empty"><div class="big">🎷</div><h2>We couldn't find a care guide${state.rawInst ? ` for "${esc(state.rawInst)}"` : ''}.</h2><p>Ask Mr. Graham to check the instrument listed for you in Band Ninja.</p></div>`
        : `<div class="card empty"><h2>Pick your instrument to get started</h2><div class="instgrid">${DATA.instruments.map(i => DATA.guides[i.id]
            ? `<button class="instbtn" data-inst="${i.id}">${esc(i.name)}</button>`
            : `<button class="instbtn soon" data-inst="${i.id}">${esc(i.name)}<small>coming soon</small></button>`).join('')}</div></div>`;
      app.innerHTML = h + '</div>'; bind(); return;
    }
    if (!guide) {
      h += `<div class="card empty"><div class="big">🛠️</div><h2>The ${esc(ins.name)} guide is being built.</h2><p>Check back soon! Until then, ask Mr. Graham before you clean, oil, or grease anything.</p></div>`;
      app.innerHTML = h + '</div>'; bind(); return;
    }

    // variant toggle
    const variant = variantOf(ins, guide);
    state.variant = variant;
    if (guide.variants) {
      h += `<div class="variant"><span>${esc(guide.variants.label)}</span><span class="seg">`;
      for (const o of guide.variants.options) h += `<button data-variant="${o.id}" class="${o.id === variant ? 'on' : ''}">${esc(o.name)}</button>`;
      h += `</span>${guide.variants.help ? `<span class="help">${esc(guide.variants.help)}</span>` : ''}</div>`;
    }

    // tabs
    if (!guide.routines.some(r => r.id === state.routine)) state.routine = guide.routines[0].id;
    h += '<div class="tabs" role="tablist">';
    for (const r of guide.routines) h += `<button role="tab" class="tab${r.id === 'uhoh' ? ' uhoh' : ''}${r.id === state.routine ? ' on' : ''}" data-routine="${r.id}"><span class="ico">${r.icon || ''}</span>${esc(r.title)}</button>`;
    h += '</div>';

    const routine = guide.routines.find(r => r.id === state.routine);
    const steps = stepsOf(routine, variant);
    const listMode = routine.mode === 'list' || state.view === 'list';
    if (state.step > steps.length) state.step = 0;

    h += '<div class="card">';
    h += `<div class="routine-head"><div><h2>${esc(routine.title)}</h2><div class="when">${esc(routine.when || '')}</div></div>${routine.time ? `<span class="pill">⏱ ${esc(routine.time)}</span>` : ''}</div>`;

    const sup = suppliesFor(guide, routine);
    if (sup.length) {
      h += '<div class="needs"><h3>🧰 What you need</h3><ul>';
      for (const s of sup) h += `<li>${esc(s.name)}${s.note ? ` <small>(${esc(s.note)})</small>` : ''}</li>`;
      h += '</ul></div>';
    }

    if (routine.mode !== 'list') {
      h += `<div class="viewtoggle"><button class="linkbtn" id="viewtoggle">${listMode ? '▶ Step-by-step mode' : '☰ See all steps at once'}</button></div>`;
    }

    if (listMode) {
      h += `<div class="list${state.paused ? ' still' : ''}">`;
      steps.forEach((s, i) => {
        h += `<div class="item"><div class="stage">${Scenes.render(Object.assign({ v: state.variant }, s.anim))}</div><div>`;
        h += routine.mode === 'list' ? '' : `<div class="num">Step ${i + 1}</div>`;
        h += `<h3>${esc(s.title)}</h3>${whereBox(s)}<p>${esc(s.text)}</p>${callouts(s)}</div></div>`;
      });
      h += '</div>';
    } else if (state.step === steps.length) {
      h += `<div class="finish"><div class="big">✅</div><h2>${esc(routine.title)} done!</h2><p>Nice work taking care of your ${esc(ins.name.toLowerCase())}.</p><button class="linkbtn" id="restart">↺ Start over</button></div>`;
      h += navBar(steps.length);
    } else {
      const s = steps[state.step];
      h += `<div class="stage${state.paused ? ' still' : ''}" id="stage">${Scenes.render(Object.assign({ v: state.variant }, s.anim))}
        <div class="ctrl"><button class="iconbtn" id="pause" aria-label="${state.paused ? 'Play animation' : 'Pause animation'}">${state.paused ? '▶ Play' : '❚❚ Pause'}</button></div></div>`;
      h += `<div class="step"><div class="stepcount">Step ${state.step + 1} of ${steps.length}</div><h3>${esc(s.title)}</h3>${whereBox(s)}<p>${esc(s.text)}</p>${callouts(s)}</div>`;
      h += navBar(steps.length);
    }
    h += '</div>';
    h += `<div class="foot">Not sure about something? Ask Mr. Graham <b>before</b> you try it.<br><small>v${VERSION}</small></div>`;
    app.innerHTML = h + '</div>';
    bind();
  }

  function whereBox(s) {
    const w = s.anim && s.anim.where ? Scenes.where(state.inst.id, s.anim.where, state.variant) : '';
    return w ? `<div class="where">📍 Where:${w}</div>` : '';
  }
  function callouts(s) {
    return (s.tip ? `<div class="callout tip"><b>💡 Tip:</b>${esc(s.tip)}</div>` : '') +
      (s.warn ? `<div class="callout warn"><b>⚠️ Careful:</b>${esc(s.warn)}</div>` : '');
  }
  function navBar(n) {
    let dots = '';
    for (let i = 0; i < n; i++) dots += `<button data-step="${i}" class="${i === state.step ? 'on' : i < state.step ? 'done' : ''}" aria-label="Step ${i + 1}"></button>`;
    const last = state.step === n - 1, done = state.step === n;
    return `<div class="nav"><button class="prev" id="prev"${state.step === 0 ? ' disabled' : ''}>← Back</button><div class="dots">${dots}</div><button class="next" id="next"${done ? ' disabled' : ''}>${last ? 'Done ✓' : 'Next →'}</button></div>`;
  }

  function go(step) { state.step = step; render(); const st = document.querySelector('.card'); if (st && !EMBED) st.scrollIntoView({ block: 'nearest' }); }

  function bind() {
    const $ = id => document.getElementById(id);
    if ($('pick')) $('pick').onchange = e => {
      state.rawInst = e.target.value; state.inst = matchInstrument(e.target.value); state.step = 0;
      store.set('inst', e.target.value);
      try { const u = new URL(location.href); if (e.target.value) u.searchParams.set('inst', e.target.value); else u.searchParams.delete('inst'); history.replaceState(null, '', u); } catch (err) { }
      render();
    };
    if ($('allinst')) $('allinst').onclick = () => { const pk = $('pick'); pk.value = ''; pk.onchange({ target: pk }); };
    document.querySelectorAll('[data-inst]').forEach(b => b.onclick = () => { const pk = $('pick'); pk.value = b.dataset.inst; pk.onchange({ target: pk }); });
    document.querySelectorAll('[data-routine]').forEach(b => b.onclick = () => { state.routine = b.dataset.routine; state.step = 0; render(); });
    document.querySelectorAll('[data-variant]').forEach(b => b.onclick = () => { store.set('variant:' + state.inst.id, b.dataset.variant); state.step = 0; render(); });
    document.querySelectorAll('[data-step]').forEach(b => b.onclick = () => go(+b.dataset.step));
    if ($('prev')) $('prev').onclick = () => go(Math.max(0, state.step - 1));
    if ($('next')) $('next').onclick = () => go(state.step + 1);
    if ($('restart')) $('restart').onclick = () => go(0);
    if ($('viewtoggle')) $('viewtoggle').onclick = () => { state.view = state.view === 'list' ? 'steps' : 'list'; store.set('view2', state.view); render(); };
    if ($('pause')) $('pause').onclick = () => { state.paused = !state.paused; render(); };
  }

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'SELECT') return;
    const n = document.getElementById('next'), p = document.getElementById('prev');
    if (e.key === 'ArrowRight' && n && !n.disabled) n.click();
    if (e.key === 'ArrowLeft' && p && !p.disabled) p.click();
  });

  // Dojo mode: tell the parent page how tall the guide is so its iframe can grow to fit (no inner scrollbar).
  if (EMBED && window.parent !== window) {
    let last = 0;
    const post = () => {
      const h = Math.ceil(document.documentElement.scrollHeight);
      if (Math.abs(h - last) > 4) { last = h; try { window.parent.postMessage({ type: 'instrument-care:height', height: h }, '*'); } catch (e) { } }
    };
    try { new ResizeObserver(post).observe(document.body); } catch (e) { setInterval(post, 1000); }
    window.addEventListener('load', post);
  }

  window.InstrumentCare = { matchInstrument, version: VERSION };
  render();
})();
