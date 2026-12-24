// Builds the page from content.js. You shouldn't need to change this file.
const $ = id => document.getElementById(id);
const el = (tag, cls, ...kids) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.append(...kids.filter(Boolean));
  return n;
};
// Stand-in clip played by placeholders: Big Buck Bunny, Blender Foundation (CC BY).
const SAMPLE = "aqz-KE-bpKQ";
const videoId = link => {
  const s = (link || "").trim();
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(s) ? s : "";
};

function player(item, tall) {
  const id = videoId(item.video);
  if (item.video && !id) console.warn(`Could not read the YouTube link for "${item.title}": ${item.video}`);
  const b = el("button", `frame${tall ? " tall" : ""}${id ? "" : " empty"}`);
  b.type = "button";
  b.setAttribute("aria-label", `Play ${item.title}${id ? "" : " (placeholder)"}`);
  if (id) {
    const img = el("img");
    img.alt = "";
    img.loading = "lazy";
    // Use the sharp thumbnail; YouTube sends a tiny grey one when it doesn't exist.
    const basic = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    const fallback = () => { if (img.src !== basic) img.src = basic; };
    img.onerror = fallback;
    img.onload = () => { if (img.naturalWidth <= 120) fallback(); };
    img.src = `https://i.ytimg.com/vi/${id}/${tall ? "oardefault" : "maxresdefault"}.jpg`;
    b.append(img);
  } else b.append(el("span", "tag", "Placeholder"));
  b.append(el("span", "play"));
  if (item.length) b.append(el("span", "time", item.length));
  b.onclick = () => {
    const f = el("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id || SAMPLE}?autoplay=1&playsinline=1&rel=0`;
    f.title = item.title;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    const open = el("div", `frame${tall ? " tall" : ""}`, f);
    open.close = () => open.replaceWith(b);
    b.replaceWith(open);
    f.focus();
  };
  return b;
}

$("name").textContent = SITE.name;
document.title = `${SITE.name}, video editor`;
$("headline").textContent = SITE.headline;
$("intro").textContent = SITE.intro;

const details = p => {
  const dl = el("dl");
  [["Channel", p.channel], ["Goal", p.goal], ["My edit", p.work], ["Result", p.result]]
    .forEach(([k, v]) => v && dl.append(el("div", "", el("dt", "", k), el("dd", "", v))));
  return el("div", "details", el("h3", "", p.title), dl, p.note && el("p", "", p.note));
};
const projects = SITE.longform.map((p, i) => ({ ...p, id: `video-${i + 1}` }));
const card = p => {
  const a = el("article", "", player(p), details(p));
  a.id = p.id;
  return a;
};

// Sliding gallery. It moves by itself until someone uses it.
function gallery(list) {
  const slides = list.map(card);
  const strip = el("div", "strip", ...slides);
  const button = (label, text, fn) => {
    const b = el("button", "", text);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.onclick = fn;
    return b;
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let moving = !calm, hover = false, visible = false, current = 0;
  const count = el("span", "count");
  const show = () => {
    count.textContent = `${current + 1} of ${slides.length}`;
    slides.forEach((s, i) => s.classList.toggle("on", i === current));
  };
  const left = i => slides[i].offsetLeft - (strip.clientWidth - slides[i].offsetWidth) / 2;
  const go = i => strip.scrollTo({ left: left((i + slides.length) % slides.length), behavior: calm ? "auto" : "smooth" });
  const setMoving = on => {
    moving = on;
    toggle.textContent = on ? "\u275A\u275A" : "\u25B6\uFE0E";
    toggle.setAttribute("aria-label", on ? "Pause the gallery" : "Move the gallery automatically");
  };
  const toggle = button("", "", () => setMoving(!moving));
  const step = n => { setMoving(false); go(current + n); };

  strip.addEventListener("scroll", () => {
    const off = slides.map((_, i) => Math.abs(left(i) - strip.scrollLeft));
    const next = off.indexOf(Math.min(...off));
    if (next === current) return;
    slides[current].querySelector("iframe")?.parentNode.close(); // stop a video when it slides away
    current = next;
    show();
  }, { passive: true });
  // Clicking a side slide brings it forward; clicking the middle one plays it.
  strip.addEventListener("click", e => {
    const i = slides.findIndex(s => s.contains(e.target));
    if (i < 0) return;
    setMoving(false);
    if (i !== current) { e.stopPropagation(); e.preventDefault(); go(i); }
  }, true);
  strip.addEventListener("touchstart", () => setMoving(false), { passive: true });
  strip.addEventListener("wheel", e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) setMoving(false); }, { passive: true });
  strip.addEventListener("focusin", e => {
    if (!e.target.matches(":focus-visible")) return;
    setMoving(false);
    go(slides.findIndex(s => s.contains(e.target)));
  });

  const box = el("section", "gallery", strip, el("div", "controls", count, toggle,
    button("Previous video", "\u2190", () => step(-1)), button("Next video", "\u2192", () => step(1))));
  box.setAttribute("aria-label", `Videos for ${SITE.gallery}`);
  box.onmouseenter = () => { hover = true; };
  box.onmouseleave = () => { hover = false; };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .4 }).observe(strip);
  setInterval(() => { if (moving && !hover && visible && !document.hidden) go(current + 1); }, 4000);
  setMoving(moving);
  show();
  return box;
}

const inGallery = projects.filter(p => SITE.gallery && p.channel === SITE.gallery);
let rest = projects;
let hero = SITE.showreel.video ? player(SITE.showreel) : null;
if (inGallery.length > 1) {
  rest = projects.filter(p => !inGallery.includes(p));
  const g = gallery(inGallery);
  if (hero) $("longform").before(el("div", "desk spaced", g));
  else hero = g;
}
if (!hero && rest.length) {
  hero = card(rest[0]);
  hero.classList.add("featured");
  rest = rest.slice(1);
}
$("showreel").append(hero || player(SITE.showreel));
$("longform").append(...rest.map(card));
if (inGallery.length > 1 && !SITE.showreel.video) $("longform-title").textContent = "More YouTube videos";
$("longform-title").hidden = !rest.length && !SITE.showreel.video;

SITE.shorts.forEach((p, i) => {
  const a = el("article", "", player(p, true), details(p));
  a.id = `short-${i + 1}`;
  $("shorts").append(a);
});

// Own Instagram page, with a cover picture for each reel that has one.
const own = SITE.ownPage;
if (own) {
  const link = el("a", "button", `See @${own.handle} on Instagram`);
  link.href = `https://www.instagram.com/${own.handle}/`;
  const text = details({ title: "", work: own.work, result: own.result });
  text.querySelector("h3").replaceWith(el("h2", "", own.title), el("p", "", own.about));
  const panel = el("div", "panel", text);
  const covers = own.reels.filter(r => r.cover).map((r, i) => {
    const img = el("img");
    img.src = r.cover;
    img.alt = "";
    img.loading = "lazy";
    const a = el("a", "frame tall", img, el("span", "play"));
    a.href = r.link;
    a.setAttribute("aria-label", `Watch ${own.title} reel ${i + 1} on Instagram`);
    return a;
  });
  if (covers.length) {
    text.append(link);
    panel.classList.add("with-reels");
    panel.append(el("div", "reels", ...covers));
  } else panel.append(link);
  $("own-page").append(panel);
  $("own-page").hidden = false;
}

SITE.services.forEach(s => $("service-list").append(
  el("div", "service", el("dt", "", s.name), el("dd", "", s.detail), s.turnaround && el("dd", "", `Delivered in ${s.turnaround}`))));

SITE.testimonials.forEach(t => $("quotes").append(
  el("blockquote", "", t.quote, el("footer", "", [t.name, t.role].filter(Boolean).join(", ")))));
$("testimonials").hidden = !SITE.testimonials.length;

const c = SITE.contact;
[
  ["Email me", c.email && `mailto:${c.email}`],
  ["WhatsApp me", c.whatsapp && `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`],
  ["Message me on Instagram", c.instagram && `https://instagram.com/${c.instagram.replace(/^@/, "")}`]
].forEach(([label, href]) => {
  if (!href) return;
  const a = el("a", "button", label);
  a.href = href;
  $("links").append(a);
});
if (!$("links").children.length) $("links").append(el("span", "todo", "Add your email, WhatsApp or Instagram in content.js"));
