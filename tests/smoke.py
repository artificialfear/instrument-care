"""Smoke test: every instrument x routine x step renders with no console errors.
Usage: python3 tests/smoke.py [--shots]  (serves the repo on :8765)"""
import sys, threading, http.server, functools, os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = '--shots' in sys.argv
os.makedirs(os.path.join(ROOT, 'tests', 'shots'), exist_ok=True)
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8765), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
fails = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='chromium')
    pg = b.new_page(viewport={'width': 820, 'height': 1000})
    errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8765/index.html')
    data = pg.evaluate('window.CARE')
    # default is list view; check it renders every step, then switch to step mode for the walk-through
    pg.goto('http://127.0.0.1:8765/index.html?embed=1&inst=trumpet&r=weekly')
    if pg.locator('.list .item').count() != 5: fails.append('list view default: wrong item count')
    pg.evaluate("localStorage.setItem('ic:view2','steps')")
    # alias matching
    for raw, want in [('Bb Clarinet', 'clarinet'), ('Bass Clarinet', 'bass-clarinet'), ('Alto Sax', 'alto-sax'),
                      ('French Horn', 'horn'), ('Trumpet 1', 'trumpet'), ('Bass Trombone', 'trombone'),
                      ('Euphonium', 'euphonium'), ('Baritone Sax', 'alto-sax'), ('Percussion', 'percussion'), ('Snare', 'percussion')]:
        got = pg.evaluate('r => (InstrumentCare.matchInstrument(r)||{}).id', raw)
        if got != want: fails.append(f'alias {raw!r} -> {got} (want {want})')
    for gid, g in data['guides'].items():
        for r in g['routines']:
            pg.goto(f'http://127.0.0.1:8765/index.html?embed=1&inst={gid}&r={r["id"]}')
            n = pg.locator('.nav .dots button').count() if r.get('mode') != 'list' else 1
            for i in range(n if r.get('mode') != 'list' else 1):
                if SHOTS:
                    pg.wait_for_timeout(1500)
                    pg.screenshot(path=os.path.join(ROOT, 'tests', 'shots', f'{gid}-{r["id"]}-{i+1}.png'), full_page=True)
                if r.get('mode') != 'list' and i < n - 1:
                    pg.click('#next')
            # scene placeholder check
            for s in r['steps']:
                sc = s.get('anim', {}).get('s')
                if not pg.evaluate('s => Scenes.list().includes(s)', sc): fails.append(f'{gid}/{r["id"]}: unknown scene {sc}')
    for gid in ['oboe', 'nonsense']:
        pg.goto(f'http://127.0.0.1:8765/index.html?embed=1&inst={gid}')
    b.close()
srv.shutdown()
fails += [f'console: {e}' for e in errs]
print('\n'.join(fails) if fails else 'ALL PASS')
sys.exit(1 if fails else 0)
