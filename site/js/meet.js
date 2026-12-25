/* An evening with the class: somebody names a day and a time, the others say if they come. The plan is kept in the document of the person who made it
   (posts/<id>, field m), an answer in the document of the person who gives it (votes/<id>, field m). Everybody reads the time on their own clock. */
(function () {
"use strict";
const { $, $$, esc, icon, toast, plural, settle } = window.UI, St = window.Store, K = window.Klass, MIN = 6e4, HOUR = 60 * MIN, DAY = 24 * HOUR;
const LONG = 3 * HOUR, AHEAD = 90 * DAY, MOST = 3, told = new Set(); // an evening counts for three hours, and one person plans at most three
const isId = x => /^[a-z0-9]{6,24}$/.test(x), isPlan = y => K.isObj(y) && Number.isFinite(y.at) && y.at > Date.now() - LONG && y.at < Date.now() + AHEAD + DAY;
// what is ahead or going on, the next one first
function plans() {
  const L = []; K.rows("posts").forEach((x, by) => { if (K.isObj(x.m)) Object.entries(x.m).slice(0, 10).forEach(([id, y]) => { if (isId(id) && isPlan(y)) L.push({ id, by, at: y.at, text: K.txt(y.text, 80), made: K.num(y.made) }); }); });
  return L.sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
}
// who comes: the person who planned it, and everybody who said yes
function who(p) { const yes = [p.by], no = []; K.rows("votes").forEach((x, by) => { if (by === p.by || !K.isObj(x.m)) return; if (x.m[p.id] === 1) yes.push(by); else if (x.m[p.id] === 0) no.push(by); }); return { yes, no }; }

/* ---------- writing: old plans and old answers go when a new one comes ---------- */
const add = (at, text) => K.edit("posts", v => { v.m = Object.fromEntries([...Object.entries(K.isObj(v.m) ? v.m : {}).filter(x => isPlan(x[1])), [K.newId(), { at, text, made: Date.now() }]]); });
const drop = id => K.edit("posts", v => { if (K.isObj(v.m)) delete v.m[id]; });
const say = (id, yes) => K.edit("votes", v => { v.m = Object.fromEntries([...Object.entries(K.isObj(v.m) ? v.m : {}).filter(x => x[0] !== id).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-20), [id, yes ? 1 : 0]]); });

/* ---------- on the Class page and on the home page ---------- */
const part = (t, o) => new Date(t).toLocaleDateString("en-GB", o), clock = t => new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), start = t => new Date(t).setHours(0, 0, 0, 0);
function soon(t) { const m = Math.ceil((t - Date.now()) / MIN), d = Math.round((start(t) - start(Date.now())) / DAY); return m <= 0 ? "now" : m < 60 ? `in ${plural(m, "minute")}` : d < 1 ? new Date(t).getHours() >= 17 ? "tonight" : "today" : d === 1 ? "tomorrow" : `in ${d} days`; }
const and = L => { const a = L.map(i => `<b data-nm="${esc(i)}"></b>`); return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; };
function html(p) {
  const { yes, no } = who(p), me = K.uid(), mine = p.by === me, said = yes.includes(me) ? 1 : no.includes(me) ? 0 : -1, now = p.at - Date.now() < 30 * MIN, on = v => `aria-pressed="${said === v}"`;
  return `<article class="meet" data-plan="${p.id}"><div class="mt-day" aria-hidden="true"><small>${part(p.at, { weekday: "short" })}</small><b>${new Date(p.at).getDate()}</b><small>${part(p.at, { month: "short" })}</small></div><div class="mt-text"><h3>${part(p.at, { weekday: "long" })}, ${clock(p.at)} <small>${soon(p.at)}</small></h3>${p.text ? `<p class="mt-say">${esc(p.text)}</p>` : ""}<div class="mt-who"><span class="mt-faces">${yes.slice(0, 5).map(i => K.face(i)).join("")}</span><p>${and(yes)} ${yes.length > 1 ? "are" : "is"} in.${no.length ? ` ${and(no)} cannot come.` : ""}</p></div></div>
    <div class="st-actions">${now ? '<a class="st-btn primary" href="#live">To the table</a>' : ""}${mine ? '<button type="button" class="st-btn glass" data-off>Call it off</button>' : K.canWrite() ? `<div class="st-chips" role="group" aria-label="Do you come?"><button type="button" data-say="1" ${on(1)}>I'm in</button><button type="button" data-say="0" ${on(0)}>Can't come</button></div>` : ""}</div></article>`;
}
function draw(el) {
  const page = el.id === "cl-meet", all = St.link() ? plans() : [], L = page ? all.slice(0, 5) : all.filter(p => p.at < Date.now() + 7 * DAY).slice(0, 1), can = page && K.canWrite() && all.filter(p => p.by === K.uid()).length < MOST;
  const more = !can ? "" : L.length ? '<div class="st-actions"><button type="button" class="st-btn glass small" data-new>Plan another evening</button></div>' : '<div class="courserow wide"><span class="cr-text"><b>Plan an evening</b><small>Name a day and a time. Your friends see it here and on their home page, and say if they come.</small></span><button type="button" class="st-btn glass" data-new>Pick a day</button></div>';
  const h = (L.length ? `<div class="st-shelf-head"><h2>${L.length > 1 ? "Evenings together" : "An evening together"}</h2>${page ? "<span>In your own time zone</span>" : ""}</div>${L.map(html).join("")}` : "") + more; if (el.last === h) return;
  const a = document.activeElement, held = el.contains(a) && a.closest("[data-plan]") && [a.closest("[data-plan]").dataset.plan, a.dataset.say]; el.last = el.innerHTML = h;
  $$("[data-say]", el).forEach(b => b.onclick = async () => { const id = b.closest("[data-plan]").dataset.plan, yes = b.dataset.say === "1"; if (b.getAttribute("aria-pressed") === "true") return; if (await say(id, yes)) toast(yes ? "You are in" : "Your friends see that you cannot come"); redraw(); });
  $$("[data-off]", el).forEach(b => b.onclick = async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to call it off"; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "Call it off"; } }, 4000); return; } if (await drop(b.closest("[data-plan]").dataset.plan)) toast("The evening is off"); redraw(); });
  const n = $("[data-new]", el); if (n) n.onclick = sheet; K.faces(el); if (held) { const b = $(`[data-plan="${held[0]}"] [data-say="${held[1]}"]`, el); if (b) b.focus({ preventScroll: true }); }
}
const redraw = () => $$("[data-meet]").forEach(draw), card = el => { if (el && el.isConnected) { el.dataset.meet = "1"; draw(el); } };
function sheet() {
  const d = document.createElement("dialog"), t = new Date(), sat = (6 - t.getDay() + 7) % 7 || (t.getHours() < 18 ? 0 : 7), day = n => St.dayKey(new Date(t.getFullYear(), t.getMonth(), t.getDate() + n)); d.className = "ask sheet"; d.setAttribute("aria-labelledby", "mt-t");
  d.innerHTML = `<form class="sheet-in" method="dialog" novalidate><header><h2 id="mt-t">Plan an evening</h2><button type="button" class="st-icon-btn sm" data-x aria-label="Close">${icon("x")}</button></header><p class="note">You meet at the table with friends, each on your own screen. One of you opens the table when it is time.</p><div class="nt-form"><label class="field"><span>Day</span><input type="date" name="day" required min="${day(0)}" max="${day(90)}" value="${day(sat)}"></label><label class="field"><span>Time</span><input type="time" name="time" required value="20:00"></label></div><label class="field"><span>A word to your friends (optional)</span><input type="text" name="text" maxlength="80" autocomplete="off" placeholder="Twenty rounds, loser makes the drinks"></label><p class="note" id="mt-no" role="alert"></p><div class="st-actions"><button type="submit" class="st-btn primary">Plan it</button><button type="button" class="st-btn glass" data-x>Cancel</button></div></form>`;
  document.body.append(d); d.addEventListener("close", () => d.remove()); d.addEventListener("click", e => { if (e.target === d) d.close(); }); $$("[data-x]", d).forEach(b => b.onclick = () => d.close());
  $("form", d).oninput = () => { $("#mt-no", d).textContent = ""; };
  $("form", d).onsubmit = async e => {
    e.preventDefault(); const f = e.target.elements, at = new Date(`${f.day.value}T${f.time.value}`).getTime(), b = $('[type="submit"]', d), no = !Number.isFinite(at) ? "Pick a day and a time." : at < Date.now() ? "This moment is over already. Pick a later one." : at > Date.now() + AHEAD + DAY ? "Pick a day in the next three months." : ""; $("#mt-no", d).textContent = no; if (no) return;
    b.disabled = true; if (await add(at, f.text.value.trim())) { d.close(); toast("Planned. Your friends see it on their home page"); redraw(); } else b.disabled = false;
  }; d.showModal();
}
// the clock: "in 20 minutes" goes on, and whoever is in hears it when the evening begins
setInterval(() => { if (!St.link()) return; plans().forEach(p => { const ago = Date.now() - p.at; if (ago >= 0 && ago < 2 * MIN && !told.has(p.id) && who(p).yes.includes(K.uid())) { told.add(p.id); if (location.hash !== "#live") toast(`It is ${clock(p.at)}. Your evening with the class begins`); } }); settle(redraw); }, 20000);
window.Meet = { card, redraw, plans, who, fresh: since => plans().some(p => p.by !== K.uid() && p.made > since) };
})();
