"""Pictures of the soft lights in the app on a real Mac: as a blur (before) and as painted gradients (now)."""
import sys, time, os, subprocess
sys.path.insert(0, 'mac')
import test as T, build
PAGES = ["you", "library-rules", "daily", "lesson-start-goal"]
SAY = r"""
window.addEventListener("load", () => setTimeout(() => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), pages = PAGES; let i = 0;
  const next = () => { const p = pages[i++]; if (!p) return; location.hash = p; setTimeout(() => tell(`at ${p}, window ${innerWidth} x ${innerHeight}, ${[...document.querySelectorAll(".st-room > i")].map(x => getComputedStyle(x).filter).join()}`), 2600); setTimeout(next, 6000); };
  next(); window.addEventListener("error", e => tell("ERROR " + e.message));
}, 900));
""".replace('PAGES', repr(PAGES))
def packed(new):
    files = build.site(); files['js/mac-test.js'] = SAY.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>')
    if new: files['school.css'] += open('lights.css', 'rb').read()
    return build.pack(files, '1.0.0', '2026-01-01')
subprocess.run("system_profiler SPDisplaysDataType | head -20", shell=True)
for tag in ('before', 'now'):
    T.tidy(); p = packed(tag == 'now'); app = T.copy(p, 1, T.HOME + '/' + tag)
    with T.Server():
        T.offer('1.0.0', p)
        with T.App(app) as a:
            for page in PAGES: a.hears('at ' + page + ',.*'); time.sleep(.5); T.picture(f'{tag}-{page}')
T.tidy()
for f in sorted(os.listdir(T.PICTURES)):
    name = f[:-4]; j = f'/tmp/{name}.jpg'; subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '65', '-Z', '1300', f'{T.PICTURES}/{f}', '--out', j], check=True, capture_output=True)
    print('PIC ' + name); s = subprocess.run(['base64', '-i', j], capture_output=True, text=True).stdout.replace('\n', '')
    for i in range(0, len(s), 2000): print(s[i:i + 2000])
    print('END ' + name)
