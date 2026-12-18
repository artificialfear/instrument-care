# Instrument Care — handoff

Raven Band instrument maintenance guide. Static site (GitHub Pages), no build step, no libraries.
Will be embedded as a tab in the Band Ninja Dojo (Apps Script web app, MyProgress.gs).

## Files
- `index.html` — shell; bump `?v=` on all three assets with every release (cache-busting for student iPads).
- `js/guides.js` — ALL content (instruments, aliases, supplies, routines, steps). Edit text here.
- `js/scenes.js` — core animated SVG scenes + master drawings (trumpet, clarinet, percussion). Exports `window.SceneKit` (helpers, S registry, FULL views, SPOTS for "Where" thumbnails).
- `js/brass.js` — horn, trombone, euphonium, tuba drawings + scenes (extends SceneKit).
- `js/woodwinds.js` — flute, oboe, bassoon, bass clarinet, alto sax drawings + scenes (extends SceneKit).
- Step `anim` can carry `where: '<spot>'` (see SPOTS) for the 📍 thumbnail; app passes the variant as `v`.
- `js/app.js` — UI: picker, variant toggle, routine tabs, step viewer, list view. `VERSION` constant.
- `css/app.css` — styles + `.an-*` animation primitives (move, in, wipe, drop, fall, show, show-late, rot, lid, spin, pulse, wave, bob, thru) driven by CSS vars --x --y --r --d --dl --o.
- `tests/smoke.py` — Playwright: alias matching + every guide/routine/step renders with no console errors. `--shots` saves screenshots to tests/shots (gitignored). `tests/gallery.html` shows every scene used.

## URL params
- `inst` — any Band Ninja spelling; matched by `matchInstrument()` (exact alias, else longest alias ≥4 letters contained in the name).
- `embed=1` — Dojo mode: no picker. Unknown instrument → "ask Mr. Graham" message.
- `r` — routine id to open (daily | weekly | deep | mouthpiece | uhoh).

## Decisions (Mat, Dec 2026)
- All concert band instruments; saxes = Alto Sax guide only. Horn: single + double. Trombone: straight + F-attachment. Euphonium: compensating + non-compensating (use guide `variants` toggle; stored per device in localStorage).
- Routines: daily, weekly, monthly deep clean, reed/mouthpiece (sticks & mallets for percussion), uh-oh. One Percussion guide covering everything.
- Students may bath/deep clean both personal and checked-out school instruments.
- "What you need" list per routine. Reference only (no tracking) for now. Light diagram style.
- Band Ninja tracker already stores one instrument per student → Dojo passes it in an iframe.

## Drawing accuracy rules (Mat, Dec 2026)
- Valve oil goes on the silver lower piston (with the port holes), below the spring, never the top.
- Slide grease goes on the RAW (dull, unlacquered) inner tubes only, never on lacquer. Draw raw brass in C.raw.
- Clarinet tenon cork is about the same diameter as the body.
- Reeds: flat butt, bark at the butt, U-shaped vamp, gently curved tip (use reedV/reedH).
- No silver ferrules on slide tubes. Mouthpiece shank = leadpipe diameter and goes inside it.
- Clarinet: always press left-hand keys to lift the bridge key, taking apart AND putting together.
- Case scenes: take the instrument apart, each piece into its own slot (trumpet mouthpiece has a slot).
- Water key spout sits near the end of the slide bend.
- Default view is "all steps at once" (localStorage key ic:view2).

## Status / open items
- v0.3.0: all 12 guides built (Mat asked to build them all). Drawings made from Wikimedia reference photos (not copied into the repo).
- Needs Mat's review: new instrument drawings + all woodwind/brass content (swab directions, double-reed soak times, trombone cream vs oil, horn water dump).
- Dojo integration (Dec 17): added in the Band Ninja Dojo Apps Script project (bound to the Band Ninja Tracker sheet, project 1o5SUv7QKTAqVlGt0HmWI20IyYpfCwWoPTu0qaTboi7rgrXZZJWpJZnIK, single file MyProgress.gs, ~4,240 lines) as Dojo v87:
  - `tabs` array: ["care", "🧰", "Care"] before Arcade; `pane("care", careHtml)` before the arcade pane.
  - `careUrl`/`careHtml` defined right after the `pane()` helper: iframe #careFrame inside #careWrap (data-src = guide URL with ?embed=1&inst=record.instrument) + "Open it in a new tab" fallback link.
  - Client: `dojoTab()` calls `careLoad()` for "care" (sets the iframe src once); a `message` listener (origin https://artificialfear.github.io, type instrument-care:height) sizes the iframe.
  - Saved in the editor; deploy = Manage deployments → edit → New version (keep the same /exec URL).
- Timpani: pedals all the way down (heel down) to release tension when done (Mat, Dec 2026).
- Reed strengths: 6th grade 2–2.5; 7th/8th 2.5–3 (applies to all reed guides).
- Content review flag: whether students may tune drums (written as "report, don't tune").
