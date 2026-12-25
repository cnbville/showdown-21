"""Pictures of the pages with two columns in the app on a real Mac: with the files from before, and with the new ones."""
import sys, time, os, subprocess
sys.path.insert(0, 'mac')
import test as T, build
PAGES = ['you', 'library-tools', 'library-counting', 'library-rules']
SAY = r"""
window.addEventListener("load", () => setTimeout(() => {
  const tell = s => webkit.messageHandlers.update.postMessage("note " + s), pages = PAGES; let i = 0;
  const next = () => { const p = pages[i++]; if (!p) return; location.hash = p; setTimeout(() => { const g = document.querySelector(".you-grid, .toolgrid"); scrollTo(0, g.getBoundingClientRect().top + scrollY - 90); setTimeout(() => tell(`at ${p}, window ${innerWidth} x ${innerHeight}, ${g.getBoundingClientRect().height | 0} high`), 1200); }, 900); setTimeout(next, 6500); };
  next(); window.addEventListener("error", e => tell("ERROR " + e.message));
}, 900));
""".replace('PAGES', repr(PAGES))
def packed(folder):
    here = os.getcwd(); files = build.site() if not folder else old_site(folder)
    files['js/mac-test.js'] = SAY.encode(); files['index.html'] = files['index.html'].replace(b'</body>', b'<script src="js/mac-test.js"></script></body>'); return build.pack(files, '1.0.0', '2026-01-01')
def old_site(folder):
    files = build.site()
    for f in ('js/ui.js', 'js/app.js', 'js/update.js', 'school.css'): files[f] = open(os.path.join(folder, f), 'rb').read()
    return files
for tag, folder in (('before', 'site-before'), ('now', '')):
    T.tidy(); p = packed(folder); app = T.copy(p, 1, T.HOME + '/' + tag)
    with T.Server():
        T.offer('1.0.0', p)
        with T.App(app) as a:
            for page in PAGES: a.hears('at ' + page + ',.*'); time.sleep(.6); T.picture(f'{tag}-{page}')
T.tidy()
for f in sorted(os.listdir(T.PICTURES)):
    name = f[:-4]; j = f'/tmp/{name}.jpg'; subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '65', '-Z', '1300', f'{T.PICTURES}/{f}', '--out', j], check=True, capture_output=True)
    print('PIC ' + name); s = subprocess.run(['base64', '-i', j], capture_output=True, text=True).stdout.replace('\n', '')
    for i in range(0, len(s), 2000): print(s[i:i + 2000])
    print('END ' + name)
