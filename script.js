const $ = s => document.querySelector(s), root = document.documentElement;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Theme
$("#theme").onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = t; try { localStorage.setItem("vb-theme", t); } catch (e) {} };
$("#burger").onclick = e => { const o = $("#menu").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
$("#menu").onclick = e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); };
$("#yr").textContent = new Date().getFullYear();
// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
const watch = () => document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el)); watch();
// Gallery
const img = (p, [f, w, h], alt, lazy = true) => `<img src="images/work/${p.slug}/${f}" width="${w}" height="${h}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ""} onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'glass',style:'aspect-ratio:${w}/${h};display:grid;place-items:center;border-radius:12px',textContent:'Image coming soon'}))">`;
let current = "All", shown = [];
function render() {
  shown = PROJECTS.filter(p => current === "All" || p.category === current);
  $("#grid").innerHTML = shown.map((p, i) => `<button class="card reveal" data-i="${i}" aria-label="Open ${esc(p.title)}"><div class="ph">${img(p, p.images[0], p.title + " cover")}<span class="tag glass">${esc(p.category)}</span></div>
  <h3>${esc(p.title)}</h3><p>${esc(p.brand)} · ${esc(p.year)} · ${p.images.length} pieces</p></button>`).join("");
  watch();
}
const cats = ["All", ...new Set(PROJECTS.map(p => p.category))];
$("#filters").innerHTML = cats.map(c => `<button aria-pressed="${c === "All"}">${esc(c)}</button>`).join("");
$("#filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; current = b.textContent; [...$("#filters").children].forEach(x => x.setAttribute("aria-pressed", x === b)); render(); };
// Case study dialog
const dlg = $("#case"); let idx = 0;
function open(i) {
  idx = (i + shown.length) % shown.length; const p = shown[idx];
  $("#c-meta").textContent = `${p.category} · ${p.year} · ${p.brand}`; $("#c-title").textContent = p.title; $("#c-desc").textContent = p.description;
  $("#c-shots").innerHTML = p.images.map((im, n) => img(p, im, `${p.title}, piece ${n + 1}`)).join("");
  $(".case").scrollTop = 0; if (!dlg.open) dlg.showModal();
}
$("#grid").onclick = e => { const c = e.target.closest(".card"); if (c) open(+c.dataset.i); };
$("#c-close").onclick = () => dlg.close(); $("#c-prev").onclick = () => open(idx - 1); $("#c-next").onclick = () => open(idx + 1);
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
render();

// Testimonials: public only when approved:true. Add ?preview to the address to see drafts privately.
(() => { const T = typeof TESTIMONIALS !== "undefined" ? TESTIMONIALS : [], pv = location.search.includes("preview"), l = T.filter(t => t.approved || pv); if (!l.length) return;
  $("#testimonials").hidden = false; $("#t-note").hidden = !(pv && T.some(t => !t.approved));
  $(".tgrid").innerHTML = l.map(t => `<figure class="tcard glass reveal"><blockquote>${esc(t.quote)}</blockquote><figcaption>${t.name ? esc(t.name) + (t.role ? `<span>${esc(t.role)}, ${esc(t.brand)}</span>` : `<span>${esc(t.brand)}</span>`) : esc(t.brand)}</figcaption></figure>`).join(""); watch(); })();
