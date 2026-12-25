#!/usr/bin/python3.12
"""The site as the small Mac app shows it: WebKit, the address school://app/ and the same rules for what may load.
xvfb-run -a /usr/bin/python3.12 tools/t/scheme.py <prepared site folder> [folder for pictures]
Checks: fonts, scripts and styles load, saved progress survives a restart, nothing reaches the network, every page opens.
Needs the packages gir1.2-webkit2-4.1, python3-gi and python3-gi-cairo. The rules come from mac/native/main.c, so they cannot drift apart."""
import base64, json, os, re, shutil, sys, tempfile
os.environ.setdefault('WEBKIT_DISABLE_DMABUF_RENDERER', '1'); os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE', '1'); os.environ.setdefault('NO_AT_BRIDGE', '1')
import gi
import cairo  # for the pictures
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1'); gi.require_version('Soup', '3.0')
from gi.repository import Gio, GLib, Gtk, Soup, WebKit2
SITE = os.path.abspath(sys.argv[1]); OUT = sys.argv[2] if len(sys.argv) > 2 else None; HERE = os.path.dirname(os.path.abspath(__file__))
POLICY = re.search(r'#define POLICY "(.*)"', open(os.path.join(HERE, '../../mac/native/main.c')).read()).group(1)
TYPES = dict(re.findall(r'\{ "(\.\w+)", "([^"]+)" \}', open(os.path.join(HERE, '../../mac/native/main.c')).read()))
data = tempfile.mkdtemp(prefix='school-'); bad = 0; asked = []; saved = []
def ok(name, good, info=''):
    global bad; bad += not good; print(('ok   ' if good else 'BAD  ') + name + ('' if good else '  ' + str(info)[:500]))

def context():
    c = WebKit2.WebContext.new_with_website_data_manager(WebKit2.WebsiteDataManager(base_data_directory=data + '/d', base_cache_directory=data + '/c'))
    def serve(req):
        path = GLib.Uri.parse(req.get_uri(), GLib.UriFlags.NONE).get_path(); path = '/index.html' if path in ('', '/') else path; f = SITE + path; asked.append(path)
        good = '..' not in path and os.path.isfile(f); body = open(f, 'rb').read() if good else b''
        r = WebKit2.URISchemeResponse.new(Gio.MemoryInputStream.new_from_data(body), len(body)); r.set_status(200 if good else 404, None); h = Soup.MessageHeaders.new(Soup.MessageHeadersType.RESPONSE)
        if good:
            t = TYPES.get(os.path.splitext(f)[1], 'application/octet-stream'); r.set_content_type(t); h.append('Content-Security-Policy', POLICY); h.append('Cache-Control', 'no-cache')
        r.set_http_headers(h); req.finish_with_response(r)
    c.register_uri_scheme('school', serve); s = c.get_security_manager(); s.register_uri_scheme_as_secure('school'); s.register_uri_scheme_as_cors_enabled('school')
    return c

class Page:
    def __init__(self, w=1320, h=840):
        self.win = Gtk.Window(); self.win.set_default_size(w, h); m = WebKit2.UserContentManager()
        m.add_script(WebKit2.UserScript.new("window.__errs=[];addEventListener('error',e=>__errs.push(String(e.message)));addEventListener('unhandledrejection',e=>__errs.push('promise: '+(e.reason&&e.reason.message||e.reason)));document.addEventListener('securitypolicyviolation',e=>__errs.push('refused: '+e.violatedDirective+' '+e.blockedURI))", WebKit2.UserContentInjectedFrames.TOP_FRAME, WebKit2.UserScriptInjectionTime.START, None, None))
        m.connect('script-message-received::save', lambda _, r: saved.append([r.get_js_value().object_get_property_at_index(i).to_string() for i in (0, 1)])); m.register_script_message_handler('save')
        self.v = WebKit2.WebView(web_context=context(), user_content_manager=m); self.win.add(self.v); self.win.show_all(); self.v.load_uri('school://app/index.html'); self.until("!!document.querySelector('#view h1')")
    def js(self, body):
        box = []; self.v.call_async_javascript_function('return JSON.stringify(await (async () => { %s })())' % body, -1, None, None, None, None, lambda v, r: box.append(self.take(r)))
        self.spin(lambda: box); return box[0]
    def take(self, r):
        try: t = self.v.call_async_javascript_function_finish(r).to_string(); return json.loads(t) if t not in ('undefined', 'null') else None
        except GLib.Error as e: return {'stopped': e.message}
    def spin(self, done, ms=15000):
        end = GLib.get_monotonic_time() + ms * 1000
        while not done() and GLib.get_monotonic_time() < end: GLib.MainContext.default().iteration(False) or GLib.usleep(2000)
        return bool(done())
    def until(self, test, ms=15000):
        end = GLib.get_monotonic_time() + ms * 1000
        while GLib.get_monotonic_time() < end:
            if self.js('return ' + test) is True: return True
            self.wait(60)
        return False
    def wait(self, ms): t = []; GLib.timeout_add(ms, lambda: t.append(1) or False); self.spin(lambda: t, ms + 2000)
    def shot(self, name):
        if not OUT: return
        os.makedirs(OUT, exist_ok=True); self.wait(500); box = []; self.v.get_snapshot(WebKit2.SnapshotRegion.VISIBLE, WebKit2.SnapshotOptions.NONE, None, lambda v, r: box.append(v.get_snapshot_finish(r))); self.spin(lambda: box); box[0].write_to_png(os.path.join(OUT, name + '.png'))
    def close(self): self.wait(400); self.win.destroy(); self.wait(300)

p = Page()
ok('the address', p.js('return location.href') == 'school://app/index.html', p.js('return location.href'))
ok('a safe place for the clipboard', p.js('return isSecureContext && !!navigator.clipboard'), p.js('return [isSecureContext, !!navigator.clipboard]'))
ok('the font comes from the app', p.js("await document.fonts.ready; return [...document.fonts].some(f => /Archivo/.test(f.family) && f.status === 'loaded')"), p.js("return [...document.fonts].map(f => f.family + ' ' + f.status)"))
ok('nothing reaches the network', p.js("return fetch('https://example.com').then(() => false, () => true)"))
p.js("window.__errs.length = 0; location.hash = 'you'; return 1"); p.wait(300)
p.js("const n = document.querySelector('#p-name'); n.value = 'Test Student'; n.dispatchEvent(new Event('change', { bubbles: true })); return 1"); p.wait(500); p.shot('you')
pages = p.js("return ['home', 'courses', 'short', 'train', 'library', 'rules', 'you', 'daily', 'placement', 'play', 'class', 'live', 'plan', 'visits', 'guard', 'countdown', 'notebook', 'evening', 'dealer', 'night', 'paint', 'lab', 'search', 'card', 'casino', 'best-move', 'best-move-A7-9', 'tonight', 'news', 'certificate-diploma', 'certificate-table', 'watch', ...School.watch.map(w => 'watch-' + w.id), ...Object.keys(Tables.GAMES).map(k => 'table-' + k), ...['charts', 'counting', 'rules', 'odds', 'tools', 'glossary'].map(x => 'library-' + x), ...School.courses.flatMap(c => ['course-' + c.id, 'short-' + c.id, ...c.lessons.map(l => 'lesson-' + l.id)])]")
r = []
for i in range(0, len(pages), 40): r += p.js("const out = []; for (const h of %s) { location.hash = h; await new Promise(f => setTimeout(f, 60)); const e = window.__errs.splice(0), t = document.querySelector('#view h1'); if (!t || e.length) out.push([h, !!t, e]); } return out" % json.dumps(pages[i:i + 40]))
ok('%d pages open, and nothing they need is refused' % len(pages), r == [], r)
p.js("location.hash = 'home'; return 1"); p.shot('home'); p.js("location.hash = 'table-full'; return 1"); p.wait(400); p.js("document.querySelector('#tb-dock [data-go=\"deal\"]')?.click(); return 1"); p.wait(2500); p.shot('table')
# pictures: the page hands them to the app, which saves them (see save() in main.c)
def picture(what, page, name):
    saved.clear(); p.js("location.hash = '%s'; return 1" % page); p.wait(900); p.js("document.querySelector('#pkt-save button, #ct-save button').click(); return 1"); p.spin(lambda: saved, 5000)
    raw = base64.b64decode(saved[0][1]) if saved else b''; ok(what, len(saved) == 1 and saved[0][0] == name and raw[:8] == b'\x89PNG\r\n\x1a\n' and raw[-8:-4] == b'IEND' and len(raw) > 60000, [x[0] for x in saved] + [len(raw)])
picture('the strategy card reaches the app as a picture', 'card', 'blackjack-strategy-print.png')
p.js("Store.exam(School.courses[0].id, 92); return 1"); picture('so does a certificate', 'certificate-' + p.js('return School.courses[0].id'), 'twenty-one-school-course-1.png')
# back, as the menu does it
p.js("location.hash = 'play'; return 1"); p.wait(200); p.js("location.hash = 'daily'; return 1"); p.wait(200); p.js("history.back(); return 1"); p.wait(300); ok('Back in the menu', p.js('return location.hash') == '#play', p.js('return location.hash'))
p.close(); q = Page(); q.js("location.hash = 'you'; return 1"); q.wait(400); ok('progress is still there after a restart', q.js("return document.querySelector('#p-name').value") == 'Test Student', q.js("return document.querySelector('#p-name').value")); q.close()
missing = sorted({a for a in asked if not os.path.isfile(SITE + a)}); ok('no missing files', not missing, missing); shutil.rmtree(data, ignore_errors=True); print(str(bad) + ' PROBLEMS' if bad else 'all good'); sys.stdout.flush(); os._exit(1 if bad else 0)
