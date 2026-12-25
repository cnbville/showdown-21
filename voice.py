"""Listens to the app on a Mac: what the Mac's own voice does while a lesson is read aloud. Once with the voice.js from before, once with the new one."""
import sys, time
sys.path.insert(0, 'mac')
import test as T, build
SAY = r"""
window.addEventListener("load", () => setTimeout(() => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), t0 = performance.now(), at = () => ((performance.now() - t0) / 1000).toFixed(1), S = window.speechSynthesis;
  window.addEventListener("error", e => tell("ERROR " + e.message));
  if (!S) return tell("no speechSynthesis at all");
  const speak = S.speak.bind(S), cancel = S.cancel.bind(S); let n = 0;
  S.speak = u => { const k = ++n; tell(`${at()} speak ${k}, ${u.text.length} letters, ${u.voice && u.voice.name}`); for (const e of ["start", "end", "error"]) u.addEventListener(e, x => tell(`${at()} ${e} ${k} ${x.error || ""}`)); speak(u); };
  S.cancel = () => { tell(at() + " cancel"); cancel(); };
  S.addEventListener("voiceschanged", () => tell(`${at()} voiceschanged: ${S.getVoices().length} voices, kind "${Voice.kind}"`));
  tell(`${at()} ${S.getVoices().length} voices, kind "${Voice.kind}"`);
  location.hash = "lesson-pair-always-never";
  setTimeout(() => { const b = document.querySelector("#listen"); tell(b ? "button there" : "no button"); if (b) b.click(); }, 1500);
  let was = ""; setInterval(() => { const L = window.Listen && window.Listen.now, s = L ? `passage ${L.i}, run ${L.run}, waits ${L.waits}, kind "${Voice.kind}", note "${L.note}"` : `no reading, kind "${Voice.kind}"`; if (s !== was) { was = s; tell(at() + " " + s); } }, 200);
}, 600));
"""
def packed(old):
    files = build.site(); files['js/mac-test.js'] = SAY.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    if old: files['js/voice.js'] = open('old-voice.js', 'rb').read()
    return build.pack(files, '1.0.0', '2026-01-01')
for old in (False,):
    T.tidy(); p = packed(old); app = T.copy(p, 1, T.HOME + ('/old' if old else '/new'))
    with T.Server():
        T.offer('1.0.0', p)
        with T.App(app) as a: time.sleep(75); print('=== ' + ('before' if old else 'now')); print(a.said())
T.tidy()
