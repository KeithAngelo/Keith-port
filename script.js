const boards = document.querySelector(".boards");
const filters = document.querySelector(".filters");

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
function makeCard(p) {
  const art = p.image
    ? el("img", { src: p.image, alt: p.title, loading: "lazy", draggable: false })
    : el("div", { className: "empty", textContent: "your image here" });
  const card = el(p.link ? "a" : "article", { className: "card", draggable: false },
    el("span", { className: "grip", title: "Drag me" }), art,
    el("h3", { textContent: p.title }), el("p", { textContent: p.type }));
  if (p.link) Object.assign(card, { href: p.link, target: "_blank", rel: "noopener" });
  else card.tabIndex = 0;
  return card;
}

// One section per category. Each gets data-section="category-name" for its own style.
const types = [...new Set(PROJECTS.map(p => p.type))];
for (const t of types) {
  const board = el("div", { className: "board" },
    el("div", { className: "board-head" },
      el("h3", { textContent: t }),
      el("button", { type: "button", className: "tidy", textContent: "Tidy up" })),
    el("div", { className: "pile" }, ...PROJECTS.filter(p => p.type === t).map(makeCard)));
  board.dataset.section = t.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  boards.append(board);
}
["All", ...types].forEach((t, i) => {
  const b = el("button", { type: "button", textContent: t });
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    [...boards.children].forEach((board, n) => { board.hidden = t !== "All" && types[n] !== t; });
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
