/* A course in short: what to remember from every lesson, on one page. To read, to listen to, or to say from memory first. */
(function () {
"use strict";
const { $, $$, esc, md, icon, plural } = window.UI, St = window.Store, pages = window.PAGES = window.PAGES || [], pg = () => window.Page;
let cover = false, open = new Set(), c = null; // cover: the lines stay hidden until the student has tried. open: the lessons whose lines are shown then
const item = (l, i) => {
  const hid = cover && !open.has(i);
  return `<li><span class="st-outline" aria-hidden="true">${i + 1}</span><div><h3 aria-level="2"><a href="#lesson-${l.id}">${esc(l.title)}</a>${St.passed(l.id) ? icon("check") : ""}</h3>${cover ? `<p class="sh-cue">${esc(l.summary)}</p>` : ""}${hid ? "" : l.keep.map(k => `<p>${md(k)}</p>`).join("")}${cover ? `<button type="button" class="st-btn glass small" data-show="${i}" aria-expanded="${!hid}" aria-label="${hid ? "Show" : "Hide"}: ${esc(l.title)}">${hid ? "Show" : "Hide"}</button>` : ""}</div></li>`;
};
function draw() {
  const el = $("#sh-list"); el.innerHTML = c.lessons.map(item).join(""); el.closest(".st-room").classList.toggle("covering", cover); $$("[data-cover]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cover === String(cover))));
  $("#sh-say").textContent = cover ? "Say aloud what you remember about each lesson. Then look." : "Tap a title to read the whole lesson again.";
  $$("[data-show]", el).forEach(b => b.onclick = () => { const i = +b.dataset.show; if (open.has(i)) open.delete(i); else open.add(i); draw(); $(`[data-show="${i}"]`, el).focus({ preventScroll: true }); });
}
function page(m) {
  const { view, room, light, back, C, courseById, nextStep, complete } = pg(); c = courseById[m[1]] || (nextStep() || { c: C[0] }).c; open = new Set(); light(c.color, c.color2);
  const nx = C[c.n], row = (h, t, s, b) => `<a class="courserow wide" href="#${h}"><span class="cr-text"><b>${esc(t)}</b><small>${s}</small></span><span class="st-btn glass">${b}</span></a>`;
  view.innerHTML = room(`<div class="crumbs">${back("course-" + c.id, c.title)}</div>
    <header class="lesson-head"><span class="st-outline" aria-hidden="true">${c.n}</span><h1>In short</h1><p>What to remember from the ${plural(c.lessons.length, "lesson")} of <b>${esc(c.title)}</b>.</p></header>
    <nav class="st-chips wrap" aria-label="All courses in short">${C.map(x => `<a href="#short-${x.id}" aria-label="Course ${x.n}: ${esc(x.title)}" ${x === c ? 'aria-current="page"' : ""}>${x.n}</a>`).join("")}</nav>
    <div class="sh-how"><div class="st-chips" role="group" aria-label="How to use this page"><button type="button" data-cover="false">Read</button><button type="button" data-cover="true">From memory</button></div><p class="note" id="sh-say" aria-live="polite"></p></div>
    <ol class="numbered blocks sh-list" id="sh-list"></ol>
    <div class="pair sh-end">${/basic-strategy|soft-hands/.test(c.id) ? window.Card.link() : ""}${complete(c) ? "" : row("exam-" + c.id, "Final exam", "Twelve questions from the whole course.", "Take the exam")}${nx ? row("short-" + nx.id, nx.title, "The next course in short.", "Open it") : ""}</div>`, "page-room");
  $$("[data-cover]", view).forEach(b => b.onclick = () => { cover = b.dataset.cover === "true"; open = new Set(); window.Listen.close(); draw(); }); draw();
  window.Listen.mount({ id: "short-" + c.id, title: c.title, blocks: [] });
}
const link = x => `<section class="courserow wide"><span class="cr-text"><b>In short</b><small>What to remember from every lesson, on one page. To read, to listen to, or to say from memory.</small></span><a class="st-btn glass" href="#short-${x.id}">Open it</a></section>`;
pages.push({ re: /^short(?:-(.+))?$/, tab: "courses", run: page });
window.Short = { link };
})();
