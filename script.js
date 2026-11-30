const grid = document.querySelector(".grid");
const filters = document.querySelector(".filters");

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
function render(type) {
  grid.replaceChildren(...PROJECTS.filter(p => type === "All" || p.type === type).map(p => {
    const art = p.image
      ? el("img", { src: p.image, alt: p.title, loading: "lazy" })
      : el("div", { className: "empty", textContent: "your image here" });
    const card = el(p.link ? "a" : "article", { className: "card" }, art,
      el("h3", { textContent: p.title }), el("p", { textContent: p.type }));
    if (p.link) Object.assign(card, { href: p.link, target: "_blank", rel: "noopener" });
    return card;
  }));
}
["All", ...new Set(PROJECTS.map(p => p.type))].forEach((t, i) => {
  const b = el("button", { type: "button", textContent: t });
  b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    render(t);
  };
  filters.append(b);
});
render("All");

const mail = document.getElementById("mail");
if (EMAIL) mail.href = "mailto:" + EMAIL;
else mail.textContent = "Add your email in projects.js";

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
