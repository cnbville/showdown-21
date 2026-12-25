#!/usr/bin/env python3
"""Goes through the pages of the school in the finished app on this Mac and looks at the screen itself: every text that the page says is there has to be
painted. The web engine can lose parts of a page without an error, and no other test sees that. Run python3 mac/build.py first.

python3 mac/painted.py [part/parts]     needs Pillow and NumPy. Pictures of what is missing go to out/pictures/."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build, test
import numpy as np
from PIL import Image

PART, PARTS = [int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else '1/1').split('/')]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# the page walks through the school by itself and says at every stop where its texts are. Then it stands still for the picture
TOUR = r"""
window.addEventListener("load", () => setTimeout(async () => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), wait = ms => new Promise(f => setTimeout(f, ms)), KEY = "twenty-one-school";
  if (!localStorage.getItem("tour")) { localStorage.setItem("tour", "1"); localStorage.setItem(KEY, STATE); return location.reload(); }
  window.addEventListener("error", e => tell("ERROR " + e.message)); const S = window.School;
  const all = ["home", "courses", "short", "train", "library", "rules", "you", "daily", "placement", "play", "class", "live", "plan", "visits", "guard", "countdown", "notebook", "watch", "lab", "my-chart", "sprint", "deck", "dealer", "night", "search", "card", "evening", "paint", "tonight", "casino", "best-move", "best-move-A7-9", "certificate-table", ...S.watch.slice(0, 3).map(w => "watch-" + w.id), ...Object.keys(window.Tables.GAMES).map(k => "table-" + k), ...["charts", "counting", "rules", "odds", "tools", "glossary"].map(x => "library-" + x), ...window.Drills.LIST.map(d => "drill-" + d.id), ...S.courses.flatMap(c => ["course-" + c.id, "short-" + c.id, "exam-" + c.id, "decisions-" + c.id, ...c.lessons.map(l => "lesson-" + l.id)])];
  // something that is cut off on purpose, like a word only for screen readers
  const cut = (e, x, y) => { for (; e && e !== document.body; e = e.parentElement) { const s = getComputedStyle(e); if (s.overflow === "visible" && s.clip === "auto" && s.clipPath === "none") continue; const q = e.getBoundingClientRect(); if (x < q.left || x > q.right || y < q.top || y > q.bottom) return true; } return false; };
  const texts = () => {
    const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), r = document.createRange();
    for (let n; (n = w.nextNode()) && out.length < 160;) {
      const t = n.data.trim(), e = n.parentElement; if (t.length < 2 || !e || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      r.selectNodeContents(n); const b = r.getClientRects()[0]; if (!b || b.width < 10 || b.height < 9 || b.left < 0 || b.right > innerWidth || b.top < 0 || b.bottom > innerHeight) continue;
      const x = b.left + Math.min(b.width, 30) / 2, y = b.top + b.height / 2, at = document.elementFromPoint(x, y); if (cut(e, x, y)) continue; if (!at || !(e.contains(at) || at.contains(e) && getComputedStyle(at).position !== "fixed")) continue;
      out.push([Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height), t.slice(0, 24)]);
    }
    return out;
  };
  // where the page is on the screen: one picture of a page in one colour
  const mark = document.body.appendChild(document.createElement("div")); mark.style.cssText = "position:fixed;inset:0;z-index:99999;background:#f0f"; await wait(1200); tell("mark " + innerHeight); await wait(2500); mark.remove();
  tell("tour " + JSON.stringify({ pages: all.filter((_, i) => i % PARTS === PART - 1).length }));
  for (const [i, page] of all.entries()) {
    if (i % PARTS !== PART - 1) continue; location.hash = page; await wait(1000);
    for (let k = 0; k < 6; k++) {
      const y = Math.round(k * innerHeight * .8), end = document.documentElement.scrollHeight - innerHeight; if (k && y - innerHeight * .8 >= end) break;
      if (k) { window.scrollTo({ top: y, behavior: "instant" }); await wait(380); }
      tell("stop " + JSON.stringify({ page, k, w: innerWidth, h: innerHeight, texts: texts() })); await wait(620);
    }
  }
  tell("tour done");
}, 700));
"""

def app():
    with open(os.path.join(ROOT, 'tools/state-real.json'), encoding='utf-8') as f: state = f.read()
    files = build.site(); files['js/mac-test.js'] = TOUR.replace('STATE', json.dumps(state)).replace('PARTS', str(PARTS)).replace('PART', str(PART)).encode()
    files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    return build.pack(files, '1.0.0', '2026-01-01')

def main():
    test.tidy(); packed = app(); path = test.copy(packed, 1, test.HOME + '/tour'); shot = test.HOME + '/shot.png'; os.makedirs(test.PICTURES, exist_ok=True)
    stops = seen = late = 0; missing = []; sheet = []
    with test.Server():
        test.offer('1.0.0', packed)
        with test.App(path) as a:
            done = 0; quiet = time.time(); X = Y = Z = None
            while True:
                lines = a.said().split('\n')[:-1]; new = lines[done:]; done = len(lines)
                if new: quiet = time.time()
                for i, line in enumerate(new):
                    if 'page: ERROR' in line: missing.append(line)
                    if 'page: tour' in line: print(line, flush=True)
                    if 'page: mark ' in line:
                        subprocess.run(['screencapture', '-x', shot], check=True); c = np.asarray(Image.open(shot).convert('RGB')).astype(int); on = (c[..., 0] > 180) & (c[..., 1] < 90) & (c[..., 2] > 180)
                        xs, ys = [np.nonzero(on.sum(k) > 200)[0] for k in (0, 1)]; X, Y = int(xs[0]), int(ys[0]); Z = (int(ys[-1]) + 1 - Y) / int(line.rsplit(' ', 1)[1]); print(f'the page begins at {X}, {Y} and one of its pixels is {Z:.3f} on the screen', flush=True)
                    if 'page: stop ' not in line or any('page: stop ' in l for l in new[i + 1:]): late += 'page: stop ' in line; continue
                    s = json.loads(line.split('page: stop ', 1)[1]); stops += 1; subprocess.run(['screencapture', '-x', shot], check=True)
                    im = Image.open(shot).convert('RGB'); g = np.asarray(im.convert('L')).astype(int); gone = []
                    for x, y, w, h, t in s['texts']:
                        c = g[int(Y + y * Z):int(Y + (y + h) * Z), int(X + x * Z):int(X + (x + w) * Z)]; seen += 1
                        if c.size and np.percentile(c, 99.5) - np.percentile(c, .5) < 16: gone.append(t)
                    page = im.crop((X, Y, X + int(s['w'] * Z), Y + int(s['h'] * Z)))
                    if gone:
                        missing.append(f"{s['page']} at {s['k']}: {len(gone)} of {len(s['texts'])} texts are not painted: {gone[:5]}"); print('BAD  ' + missing[-1], flush=True)
                        if len(missing) < 14: page.save(f"{test.PICTURES}/{s['page']}-{s['k']}.jpg", quality=70)
                    sheet.append(page.resize((400, int(400 * s['h'] / s['w']))))
                if any('page: tour done' in l for l in new): break
                if time.time() - quiet > 40: missing.append('the tour stopped'); break
                time.sleep(.03)
    test.tidy()
    for n in range(0, len(sheet), 24):
        part = sheet[n:n + 24]; w, h = part[0].size; S = Image.new('RGB', (w * 4 + 12, (h + 4) * -(-len(part) // 4)), (90, 90, 90))
        for i, im in enumerate(part): S.paste(im, (i % 4 * (w + 4), i // 4 * (h + 4)))
        S.save(f'{test.PICTURES}/sheet-{PART}-{n // 24:02}.jpg', quality=70)
    print(f'{stops} stops, {late} missed, {seen} texts looked at'); print('\n'.join(['BAD  ' + m for m in missing]) or 'all good'); sys.exit(1 if missing else 0)

if __name__ == '__main__': main()
