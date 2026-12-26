#!/usr/bin/env python3
"""Only on this branch: every kind of white button of the school in the app on a real Mac, as it is, under the real pointer, held down and after a press. Large pictures of each."""
import json, os, re, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build, painted, test
import numpy as np
from PIL import Image, ImageDraw

PART, PARTS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '1/1').split('/')]
C = r"""
#include <ApplicationServices/ApplicationServices.h>
#include <stdio.h>
int main(void) { char what[16]; double x, y; setbuf(stdout, NULL); CGEventSourceRef s = CGEventSourceCreate(kCGEventSourceStateHIDSystemState);
  while (scanf("%15s %lf %lf", what, &x, &y) == 3) { CGPoint p = CGPointMake(x, y); CGEventType t = what[0] == 'd' ? kCGEventLeftMouseDown : what[0] == 'u' ? kCGEventLeftMouseUp : kCGEventMouseMoved; CGEventRef e = CGEventCreateMouseEvent(s, t, p, kCGMouseButtonLeft); if (what[0] != 'm') CGEventSetIntegerValueField(e, kCGMouseEventClickState, 1); CGEventPost(kCGHIDEventTap, e); CFRelease(e); puts("ok"); } return 0; }
"""
TOUR = r"""
window.addEventListener("load", () => setTimeout(async () => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), wait = ms => new Promise(f => setTimeout(f, ms));
  if (!localStorage.getItem("tour")) { localStorage.setItem("tour", "1"); localStorage.setItem(SAVED, STUDENT); return location.reload(); }
  window.addEventListener("error", e => tell("ERROR " + e.message)); window.print = () => {};
  const scan = SCAN, told = new Set(), until = async (f, ms) => { const end = performance.now() + ms; while (performance.now() < end) { if (f()) return true; await wait(15); } return false; };
  const mark = document.body.appendChild(document.createElement("div")); mark.style.cssText = "position:fixed;inset:0;z-index:99999;background:#f0f"; await wait(1200); tell("mark " + innerHeight); await wait(2500); mark.remove();
  tell("reduced motion " + matchMedia("(prefers-reduced-motion: reduce)").matches + ", ratio " + devicePixelRatio + ", contrast " + matchMedia("(prefers-contrast: more)").matches + ", scheme " + matchMedia("(prefers-color-scheme: dark)").matches);
  let n = 0;
  const light = () => { const L = scan(), seen = new Set(), out = []; for (const x of L) { if (seen.has(x.i)) continue; const e = document.querySelector(`[data-wh="${x.i}"]`), q = e.getBoundingClientRect(); if (/\bpc\b/.test(e.className) || q.width < 14 || q.top < 4 || q.bottom > innerHeight - 4 || q.left < 4 || q.right > innerWidth - 4) continue; const mid = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!mid || !(e.contains(mid) || mid.contains(e))) continue; seen.add(x.i); out.push([e, x]); } return out; };
  const kind = x => x.h.replace(/\d+/g, "#").replace(/\[current\]|\[pressed\]/g, "");
  // one white thing: say where it is, wait for the picture, then for the pointer, then for the press
  const show = async (e, x, where) => {
    const q = e.getBoundingClientRect(), id = ++n, cs = () => { const c = getComputedStyle(e); return c.color + " on " + c.backgroundColor + ", " + c.fontFamily.split(",")[0] + " " + c.fontWeight + " " + c.fontSize + " " + c.fontStretch; }; let over = false, down = false, left = false;
    const on = () => { over = true; }, dn = ev => { down = true; }, off = () => { left = true; }; e.addEventListener("pointerenter", on); e.addEventListener("pointerdown", dn); e.addEventListener("pointerleave", off);
    // a press only shows how it looks: it does nothing
    const stop = ev => { ev.preventDefault(); ev.stopImmediatePropagation(); }; window.addEventListener("click", stop, true);
    tell("white " + JSON.stringify({ id, where, k: x.h, t: e.textContent.trim().replace(/\s+/g, " ").slice(0, 34), box: [q.left, q.top, q.width, q.height].map(v => Math.round(v * 10) / 10), cs: cs() })); await wait(330); tell("next " + id);
    const a = await until(() => over, 2500); await wait(320); tell("over " + JSON.stringify({ id, came: a, cs: cs(), hover: e.matches(":hover") })); await wait(330); tell("next " + id);
    const b = await until(() => down, 2500); await wait(220); tell("down " + JSON.stringify({ id, came: b, cs: cs(), active: e.matches(":active") })); await wait(330); tell("next " + id);
    await until(() => left, 2500); await wait(60); window.removeEventListener("click", stop, true); e.removeEventListener("pointerenter", on); e.removeEventListener("pointerdown", dn); e.removeEventListener("pointerleave", off);
  };
  const all = async where => { for (const [e, x] of light()) { const k = kind(x) + (e.disabled ? "off" : ""); if (told.has(k) || !e.isConnected) continue; told.add(k); await show(e, x, where); } };
  for (const page of (PAGES)().filter((_, i) => i % PARTS === PART - 1)) {
    location.hash = page; await wait(420); await all(page);
    // further down, and after an answer or a press on the first button that moves the page on
    for (let k = 1; k < 4; k++) { const y = Math.round(k * innerHeight * .8), end = document.documentElement.scrollHeight - innerHeight; if (y - innerHeight * .8 >= end) break; window.scrollTo({ top: y, behavior: "instant" }); await wait(160); await all(page + " further down"); }
    window.scrollTo({ top: 0, behavior: "instant" });
    for (let k = 0; k < 3; k++) { const b = document.querySelector("#view .opts .st-btn:not(:disabled), #view .action-bar [data-act]:not(:disabled), #view .st-panel button.st-btn.primary:not(:disabled), #view [data-go='deal']"); if (!b) break; b.click(); await wait(600); if (location.hash !== "#" + page) break; await all(page + " after " + (k + 1)); }
  }
  tell("done");
}, 700));
"""

def app():
    text = {}
    for name in ('state-real.json', 'pages.js'):
        with open(os.path.join(painted.ROOT, 'tools', name), encoding='utf-8') as f: text[name] = f.read()
    with open(os.path.join(painted.ROOT, 'mac', 'scan.txt'), encoding='utf-8') as f: scan = f.read()
    saved, pages = re.search(r'exports\.saved = (".*?")', text['pages.js'])[1], re.search(r'^module\.exports = (.*?);\n', text['pages.js'], re.S | re.M)[1]
    tour = TOUR.replace('SCAN', scan).replace('SAVED', saved).replace('PAGES', pages).replace('PARTS', str(PARTS)).replace('PART', str(PART)).replace('STUDENT', json.dumps(text['state-real.json']))
    files = build.site(); files['js/mac-test.js'] = tour.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    return build.pack(files, '1.0.0', '2026-01-01')

def main():
    test.tidy(); packed = app(); path = test.copy(packed, 1, test.HOME + '/tour'); os.makedirs(test.PICTURES, exist_ok=True)
    with open(test.HOME + '/pointer.c', 'w') as f: f.write(C)
    subprocess.run(['clang', '-O1', '-framework', 'ApplicationServices', '-o', test.HOME + '/pointer', test.HOME + '/pointer.c'], check=True)
    P = subprocess.Popen([test.HOME + '/pointer'], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True)
    def point(what, x, y): P.stdin.write(f'{what} {x} {y}\n'); P.stdin.flush(); P.stdout.readline()
    cards = []; bad = []; n = 0; where = None
    with test.Server():
        test.offer('1.0.0', packed)
        with test.App(path) as a:
            at = 0; quiet = time.time(); cur = None
            while True:
                said = a.said(); line = None; i = said.find('page: ', at); j = said.find('\n', i) if i >= 0 else -1
                if i < 0 or j < 0:
                    if time.time() - quiet > 60: bad.append('the walk stopped'); break
                    time.sleep(.01); continue
                line = said[i + 6:j]; at = j; quiet = time.time()
                if line.startswith('mark ') and not where: where = X, Y, Z = painted.place(int(line[5:])); print('the page begins at', where, flush=True); point('m', X + 5, Y + 300); continue
                if line.startswith(('reduced', 'ERROR')): print(line, flush=True); continue
                if line == 'done': break
                if not line.startswith(('white ', 'over ', 'down ')): continue
                word, rest = line.split(' ', 1); s = json.loads(rest); im = painted.picture()
                if word == 'white': cur = s; cur['pics'] = []; cur['says'] = []; n += 1
                x, y, w, h = cur['box']; m = 10; c = im.crop((int(X + (x - m) * Z), int(Y + (y - m) * Z), int(X + (x + w + m) * Z), int(Y + (y + h + m) * Z))); cur['pics'].append(c)
                g = np.asarray(im.crop((int(X + (x + 2) * Z), int(Y + (y + 2) * Z), int(X + (x + w - 2) * Z), int(Y + (y + h - 2) * Z))).convert('L')).astype(int); lo, mid, hi = (int(v) for v in (np.percentile(g, .5), np.percentile(g, 50), np.percentile(g, 99.5))); cur['says'].append(f"{word}{'' if s.get('came', True) else ' (no pointer)'} {lo}/{mid}/{hi} {s['cs']}")
                if hi - lo < 120: bad.append(f"{cur['where']} {word}: \"{cur['t']}\" dark {lo}, middle {mid}, light {hi}, {s['cs']} {cur['k']}")
                if word == 'white': point('m', X + (x + w / 2) * Z, Y + (y + h / 2) * Z)
                elif word == 'over': point('d', X + (x + w / 2) * Z, Y + (y + h / 2) * Z)
                else: point('u', X + (x + w / 2) * Z, Y + (y + h / 2) * Z); point('m', X + 5, Y + 300); cards.append(cur); print(f"{cur['where']} | {cur['t']} | {cur['k'][:90]}\n    " + '\n    '.join(cur['says']), flush=True)
    test.tidy(); P.terminate()
    # sheets: one row for each button, three pictures, three times as large
    rows = []
    for c in cards:
        pics = [p.resize((p.width * 2, p.height * 2), Image.LANCZOS) for p in c['pics']]; w = max(p.width for p in pics); r = Image.new('RGB', (min(1500, 3 * min(w, 480) + 20), min(260, max(p.height for p in pics)) + 18), (70, 70, 78)); ImageDraw.Draw(r).text((4, 2), f"{c['where']}: {c['t']}".encode('ascii', 'replace').decode(), fill=(255, 255, 120))
        for i, p in enumerate(pics): r.paste(p.crop((0, 0, min(p.width, 480), min(p.height, 242))), (i * (min(w, 480) + 8), 16))
        rows.append(r)
    k = 0
    while rows:
        cols = [[], []]; H = [0, 0]
        while rows:
            i = H.index(min(H)); r = rows[0]
            if H[i] + r.height > 1700: break
            cols[i].append(rows.pop(0)); H[i] += r.height + 6
        if not any(cols): rows.pop(0); continue
        W = [max([r.width for r in c] or [10]) for c in cols]; sheet = Image.new('RGB', (sum(W) + 10, max(H)), (30, 30, 34)); x = 0
        for c, w in zip(cols, W):
            y = 0
            for r in c: sheet.paste(r, (x, y)); y += r.height + 6
            x += w + 10
        sheet.save(f'{test.PICTURES}/white-{PART}-{k:02}.jpg', quality=88); k += 1
    print(f'{n} kinds of white things'); print('\n'.join('LOW  ' + b for b in bad) or 'all readable')

if __name__ == '__main__': main()
