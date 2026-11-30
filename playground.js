// Draggable photocards + the pixel duck
(() => {
const work = document.getElementById("work");
const duck = work.querySelector(".duck");
const bubble = work.querySelector(".bubble");
const toggle = work.querySelector(".duck-toggle");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- DUCK SETTINGS ---
const BLOCK_CHANCE = 0.25;      // 0 = never, 1 = as often as allowed
const BLOCK_COOLDOWN = 5000;    // milliseconds between blocks
const LINES = ["QUACK!", "quack. mine.", "QUACK QUACK!", "no touchy. quack."];

// pixel art: k outline, y body, s shade, o beak and feet, w shine
const TOP = [
  "........kkkk....",
  ".......kyyyyk...",
  "......kyywkyyk..",
  "......kyykkyyooo",
  "......kyyyyyyooo",
  ".......kyyyyk...",
  "k.....kyyyyyk...",
  "kk..kkyyyyyyyk..",
  "kykkyyyyyyyyyk..",
  "kyyysssssyyyyk..",
  ".kyyyssssyyyk...",
  "..kkyyyyyyykk...",
  "....kkkkkkk.....",
];
const FEET_A = [".....o...o......", "....ooo.ooo....."];
const FEET_B = ["......o.o.......", ".....oooooo....."];
const COLOR = { k: "#05051c", y: "#ffffff", s: "#cfd6e6", o: "#ff6a13", w: "#8fd3ff" };
function pixels(rows, dy = 0) {
  return rows.map((r, y) => [...r].map((c, x) =>
    COLOR[c] ? `<rect x="${x}" y="${y + dy}" width="1.03" height="1.03" fill="${COLOR[c]}"/>` : "").join("")).join("");
}
duck.firstElementChild.innerHTML = `<svg viewBox="0 0 16 15">${pixels(TOP)}<g class="step-a">${pixels(FEET_A, 13)}</g><g class="step-b">${pixels(FEET_B, 13)}</g></svg>`;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let x = 40, y = 120, goalX = x, goalY = y, rest = 0, last = 0, asleep = false;
let pickups = 0, lastBlock = -Infinity, justBlocked = null, bubbleTimer;

function place() {
  duck.style.transform = `translate(${x}px, ${y}px)`;
  if (bubble.classList.contains("show")) {
    const half = bubble.offsetWidth / 2;
    bubble.style.transform = `translate(${clamp(x + 40 - half, 6, work.clientWidth - half * 2 - 10)}px, ${Math.max(30, y - 52)}px)`;
  }
}
function say(text) {
  bubble.textContent = text;
  bubble.classList.add("show");
  place();
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 1400);
}
// pick a new spot inside the part of the work section that is on screen
function wander() {
  const r = work.getBoundingClientRect();
  const top = clamp(-r.top + 40, 40, work.offsetHeight - 110);
  const bottom = clamp(-r.top + innerHeight - 90, top, work.offsetHeight - 90);
  goalX = 10 + Math.random() * Math.max(0, work.clientWidth - 100);
  goalY = top + Math.random() * (bottom - top);
}
function walk(t) {
  const dt = Math.min((t - last) / 1000, .05);
  last = t;
  let moving = false;
  if (!asleep && t > rest) {
    const dx = goalX - x, dy = goalY - y, d = Math.hypot(dx, dy);
    if (d < 3) { rest = t + 600 + Math.random() * 1800; wander(); }
    else {
      const step = Math.min(d, 95 * dt);
      x += dx / d * step; y += dy / d * step;
      duck.firstElementChild.style.transform = dx < 0 ? "scaleX(-1)" : "";
      moving = true;
    }
  }
  duck.classList.toggle("walking", moving);
  duck.classList.toggle("alt", Math.floor(t / 160) % 2 === 1);
  place();
  requestAnimationFrame(walk);
}
wander(); place();
if (!calm) requestAnimationFrame(walk);

toggle.onclick = () => {
  asleep = !asleep;
  toggle.setAttribute("aria-pressed", asleep);
  toggle.textContent = asleep ? "Wake the duck" : "Put the duck to sleep";
  duck.hidden = asleep;
  bubble.classList.remove("show");
};
if (calm) toggle.hidden = true; // reduced motion: duck stands still and never blocks

function duckBlocks(card) {
  if (calm || asleep || card === justBlocked) return false; // second try always works
  const now = performance.now();
  pickups++;
  // the 2nd pickup is always blocked so visitors meet the duck; after that it is random
  if (now - lastBlock < BLOCK_COOLDOWN || (pickups !== 2 && Math.random() > BLOCK_CHANCE)) return false;
  lastBlock = now; justBlocked = card;
  return true;
}

// --- DRAGGING ---
let layer = 1;
const pos = new WeakMap();
function moveCard(card, nx, ny) {
  const pile = card.parentElement;
  // offsetLeft/Top (measured inside the pile) ignore the dragged offset
  const left = card.offsetLeft, top = card.offsetTop;
  nx = clamp(nx, -left, Math.max(-left, pile.clientWidth - left - card.offsetWidth));
  ny = clamp(ny, -top, Math.max(-top, pile.clientHeight - top - card.offsetHeight));
  pos.set(card, [nx, ny]);
  card.style.translate = `${nx}px ${ny}px`;
}
document.querySelectorAll(".pile").forEach(p => { p.style.position = "relative"; });

document.querySelectorAll(".pile .card").forEach(card => {
  let start = null, dragged = false, swallow = false;
  card.addEventListener("dragstart", e => e.preventDefault());
  card.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    dragged = false; swallow = false;
    // on touch screens only the tape drags, so the page can still scroll
    if (e.pointerType === "touch" && !e.target.closest(".grip")) return;
    if (duckBlocks(card)) {
      e.preventDefault();
      swallow = true;
      const w = work.getBoundingClientRect();
      x = clamp(e.clientX - w.left - 40, 0, w.width - 80);
      y = clamp(e.clientY - w.top - 35, 40, w.height - 80);
      goalX = x; goalY = y; rest = performance.now() + 1500;
      say(LINES[Math.floor(Math.random() * LINES.length)]);
      card.classList.add("nope");
      setTimeout(() => card.classList.remove("nope"), 450);
      return;
    }
    justBlocked = null;
    const [ox, oy] = pos.get(card) || [0, 0];
    start = { px: e.clientX, py: e.clientY, ox, oy };
    card.style.zIndex = ++layer % 15 || (layer = 1);
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener("pointermove", e => {
    if (!start) return;
    const dx = e.clientX - start.px, dy = e.clientY - start.py;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true;
    card.classList.add("dragging");
    moveCard(card, start.ox + dx, start.oy + dy);
  });
  const drop = () => { start = null; card.classList.remove("dragging"); };
  card.addEventListener("pointerup", drop);
  card.addEventListener("pointercancel", drop);
  // a drag or a duck block must not open the project link
  card.addEventListener("click", e => {
    if (e.detail && (dragged || swallow || e.target.closest(".grip"))) e.preventDefault();
  });
  card.addEventListener("keydown", e => {
    const move = { ArrowLeft: [-25, 0], ArrowRight: [25, 0], ArrowUp: [0, -25], ArrowDown: [0, 25] }[e.key];
    if (!move) return;
    e.preventDefault();
    const [ox, oy] = pos.get(card) || [0, 0];
    card.style.zIndex = ++layer % 15 || (layer = 1);
    moveCard(card, ox + move[0], oy + move[1]);
  });
});

function tidy(scope) {
  scope.querySelectorAll(".card").forEach(c => { pos.delete(c); c.style.translate = ""; c.style.zIndex = ""; });
}
document.querySelectorAll(".tidy").forEach(b => { b.onclick = () => tidy(b.closest(".board")); });
let width = innerWidth;
addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; tidy(work); wander(); } });
})();
