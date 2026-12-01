const boards = document.querySelector(".boards");
const filters = document.querySelector(".filters");

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
function makeCard(p, shortForm = false) {
  let art;
  if (p.video) {
    art = el("video", {
      src: p.video, poster: p.image || "", controls: true,
      preload: "none", playsInline: true, ariaLabel: p.title
    });
  } else if (p.image) {
    art = el("img", { src: p.image, alt: p.title, loading: "lazy", draggable: false });
  } else {
    art = el("div", { className: "empty", textContent: shortForm ? "Add a video thumbnail" : "your image here" });
  }
  const card = el(p.link && !p.video ? "a" : "article", {
    className: `card${shortForm ? " short-card" : ""}${p.video ? " video-card" : ""}`,
    draggable: false
  },
    el("span", { className: "grip", title: "Drag me" }), art,
    el("h3", { textContent: p.title }), ...(shortForm ? [] : [el("p", { textContent: p.type })]));
  if (p.link && !p.video) Object.assign(card, { href: p.link, target: "_blank", rel: "noopener" });
  else card.tabIndex = 0;
  return card;
}

function makeShortGallery(items) {
  const board = el("div", { className: "board" });
  board.dataset.section = "short-form-videos";
  const head = el("div", { className: "board-head" },
    el("h3", { textContent: "Short form videos" }),
    el("p", { className: "short-feed-note", textContent: "Swipe up or scroll for the next video" }));
  const feed = el("div", { className: "short-feed", tabIndex: 0, role: "region" });
  feed.setAttribute("aria-label", "Vertical short-form video feed. Scroll or swipe to browse.");
  const track = el("div", { className: "short-track" });
  const sets = [];
  for (let i = 0; i < 3; i++) {
    const set = el("div", { className: "short-set" }, ...items.map(p => makeCard(p, true)));
    if (i !== 1) {
      set.setAttribute("aria-hidden", "true");
      set.inert = true;
    }
    sets.push(set);
    track.append(set);
  }
  feed.append(track);
  board.append(head, feed);
  boards.append(board);

  const stride = () => sets[0].getBoundingClientRect().height;
  const centerOnSet = () => { feed.scrollTop = stride(); };
  requestAnimationFrame(centerOnSet);
  window.addEventListener("resize", centerOnSet);
  let recentering = false;
  feed.addEventListener("scroll", () => {
    if (recentering) return;
    const width = stride();
    if (!width) return;
    if (feed.scrollTop < width * .5 || feed.scrollTop > width * 1.5) {
      recentering = true;
      feed.scrollTop += feed.scrollTop < width * .5 ? width : -width;
      recentering = false;
    }
  }, { passive: true });
  feed.addEventListener("keydown", event => {
    if (event.target !== feed) return;
    const direction = event.key === "ArrowDown" || event.key === "PageDown" ? 1
      : event.key === "ArrowUp" || event.key === "PageUp" ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    feed.scrollBy({ top: direction * feed.clientHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, { passive: false });
}

// One section per category; short-form videos use a seamless, looping rail.
const types = [...new Set(PROJECTS.map(p => p.type))];
for (const t of types) {
  const items = PROJECTS.filter(p => p.type === t);
  if (t === "Short form videos") {
    makeShortGallery(items);
    continue;
  }
  const board = el("div", { className: "board" },
    el("div", { className: "board-head" },
      el("h3", { textContent: t }),
      el("button", { type: "button", className: "tidy", textContent: "Tidy up" })),
    el("div", { className: "pile" }, ...items.map(p => makeCard(p))));
  board.dataset.section = t.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  boards.append(board);
}
[...types].forEach(t => {
  const b = el("button", { type: "button", textContent: t });
  b.setAttribute("aria-pressed", "false");
  b.onclick = () => {
    const selecting = b.getAttribute("aria-pressed") !== "true";
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b && selecting));
    [...boards.children].forEach((board, n) => { board.hidden = selecting && types[n] !== t; });
  };
  filters.append(b);
});

const mail = document.getElementById("mail");
if (EMAIL) mail.href = "mailto:" + EMAIL;
else mail.textContent = "Add your email in projects.js";

const resume = document.querySelector(".resume");
if (typeof RESUME !== "undefined" && RESUME) { resume.href = RESUME; resume.hidden = false; }

// Depth: layers shift at different speeds with the mouse (or finger) and on scroll
const hero = document.querySelector(".hero");
const layers = [...document.querySelectorAll("[data-depth]")];
const cat = document.querySelector(".cat");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let tx = 0, ty = 0, x = 0, y = 0;
  hero.addEventListener("pointermove", e => {
    tx = e.clientX / innerWidth - .5;
    ty = e.clientY / innerHeight - .5;
  });
  hero.addEventListener("pointerleave", () => { tx = ty = 0; });
  (function tick() {
    x += (tx - x) * .07; y += (ty - y) * .07;
    const s = Math.min(scrollY, innerHeight);
    for (const l of layers) {
      const d = +l.dataset.depth;
      l.style.translate = `${-x * d * 1.6}px ${-y * d + s * d * .004}px`;
    }
    cat.style.rotate = `y ${x * 14}deg`;
    requestAnimationFrame(tick);
  })();
}
