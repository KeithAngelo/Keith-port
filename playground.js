// Draggable photocards + the pixel ducks (click one to get an egg)
(() => {
const work = document.getElementById("work");
work.querySelector(".duck")?.remove(); // birds are created below
const bubble = work.querySelector(".bubble");
const toggle = work.querySelector(".duck-toggle");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- DUCK SETTINGS ---
const BLOCK_CHANCE = 0.25;      // 0 = never, 1 = as often as allowed
const BLOCK_COOLDOWN = 5000;    // milliseconds between blocks
const LINES = ["QUACK!", "quack. mine.", "QUACK QUACK!", "no touchy. quack."];
const GOOSE_LINES = ["HONK!", "HONK HONK!", "my card. HONK."];
const GOOSE_CHANCE = 0.12;      // chance that an egg hatches a goose
const MAX_BIRDS = 12;           // birds + eggs
const HATCH_TIME = 3000;        // milliseconds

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
const GOOSE = [
  ".........kkkk...",
  "........kyyyyk..",
  "........kyykyooo",
  "........kyyyyooo",
  "........kyyykk..",
  "........kyyk....",
  "........kyyk....",
  "k......kyyyk....",
  "kk..kkkyyyyyk...",
  "kykkyyyyyyyyk...",
  "kyyysssssyyyk...",
  ".kyyyssssyyk....",
  "..kkyyyyyykk....",
  "....kkkkkk......",
];
const GOOSE_FEET_A = [".....o..o.......", "....oo.ooo......"];
const GOOSE_FEET_B = ["......oo........", ".....oooo......."];
const EGG = ["...kkkk...", "..kwwyyk..", ".kwwyyyyk.", ".kwyyyyyk.", "kyyyyyyyyk", "kyyyyyyyyk",
             "kyyyyyyysk", "kyyyyyyssk", ".kyyyyssk.", "..kkkkkk.."];
const CRACK = [[1,5],[2,4],[3,5],[4,6],[5,5],[6,4],[7,5],[8,6]];
const BASE = { k: "#05051c", o: "#ff6a13", w: "#8fd3ff" };
// duck colours: y body, s wing. The first one is the starting duck.
const DUCKS = [
  { y: "#ffffff", s: "#cfd6e6" },                 // white
  { y: "#ffd62e", s: "#e8a914" },                 // yellow
  { y: "#ff8fc7", s: "#e0599e" },                 // pink
  { y: "#6fc3ff", s: "#3a8fd6" },                 // blue
  { y: "#b58cff", s: "#8a5ee0" },                 // purple
  { y: "#b97a4a", s: "#8c5430" },                 // brown
  { y: "#4a4a5e", s: "#2e2e3e", o: "#ffb020" },   // charcoal
  { y: "#ff5148", s: "#c42e2e", o: "#ffb020" },   // red
];
const GOOSE_COLORS = [
  { y: "#f4f1e6", s: "#c9c4b2" },                 // white goose
  { y: "#a9a49a", s: "#77716a" },                 // grey goose
];
function pixels(rows, colors, dy = 0) {
  return rows.map((r, y) => [...r].map((c, x) =>
    colors[c] ? `<rect x="${x}" y="${y + dy}" width="1.03" height="1.03" fill="${colors[c]}"/>` : "").join("")).join("");
}
function birdArt(goose, color) {
  const c = { ...BASE, ...color };
  const body = goose ? GOOSE : TOP, a = goose ? GOOSE_FEET_A : FEET_A, b = goose ? GOOSE_FEET_B : FEET_B;
  return `<svg viewBox="0 0 16 ${body.length + 2}">${pixels(body, c)}<g class="step-a">${pixels(a, c, body.length)}</g><g class="step-b">${pixels(b, c, body.length)}</g></svg>`;
}
const pick = list => list[Math.floor(Math.random() * list.length)];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const birds = [], eggs = [];
let asleep = false, last = 0;
let pickups = 0, lastBlock = -Infinity, justBlocked = null, bubbleTimer, speaker = null;

function placeBubble() {
  if (!speaker || !bubble.classList.contains("show")) return;
  const half = bubble.offsetWidth / 2;
  bubble.style.transform = `translate(${clamp(speaker.x + speaker.w / 2 - half, 6, work.clientWidth - half * 2 - 10)}px, ${Math.max(30, speaker.y - 52)}px)`;
}
function place(bird) {
  bird.node.style.transform = `translate(${bird.x}px, ${bird.y}px)`;
}
function say(bird, text) {
  speaker = bird;
  bubble.textContent = text;
  bubble.classList.add("show");
  placeBubble();
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 1400);
}
// pick a new spot inside the part of the work section that is on screen
function wander(bird) {
  const r = work.getBoundingClientRect();
  const top = clamp(-r.top + 40, 40, work.offsetHeight - 120);
  const bottom = clamp(-r.top + innerHeight - 100, top, work.offsetHeight - 100);
  bird.goalX = 10 + Math.random() * Math.max(0, work.clientWidth - 110);
  bird.goalY = top + Math.random() * (bottom - top);
}
function addBird(x, y, goose, color) {
  const node = document.createElement("button");
  node.type = "button";
  node.className = goose ? "duck goose" : "duck";
  node.setAttribute("aria-label", goose ? "Goose. Click to get an egg" : "Duck. Click to get an egg");
  node.innerHTML = `<div class="duck-art">${birdArt(goose, color)}</div>`;
  node.hidden = asleep;
  work.append(node);
  const bird = { node, goose, x, y, goalX: x, goalY: y, rest: performance.now() + 700,
    w: goose ? 90 : 80, h: goose ? 101 : 75, egg: false, offset: Math.random() * 320 };
  node.onclick = () => layEgg(bird);
  birds.push(bird);
  place(bird);
  return bird;
}
const quack = bird => pick(bird.goose ? GOOSE_LINES : LINES);

function layEgg(bird) {
  if (bird.egg) return say(bird, bird.goose ? "honk. wait." : "quack. wait.");
  if (birds.length + eggs.length >= MAX_BIRDS) return say(bird, "too many birds!");
  bird.egg = true;
  bird.rest = performance.now() + 1200; // stand still while laying
  say(bird, bird.goose ? "HONK! (egg)" : "quack! (egg)");
  const ex = clamp(bird.x + 4, 4, work.clientWidth - 44);
  const ey = clamp(bird.y + bird.h - 36, 40, work.offsetHeight - 50);
  const egg = document.createElement("div");
  egg.className = "egg";
  egg.setAttribute("aria-hidden", "true");
  egg.style.left = ex + "px";
  egg.style.top = ey + "px";
  const colors = { k: BASE.k, y: "#fff3d6", s: "#e3cda0", w: "#ffffff" };
  egg.innerHTML = `<svg viewBox="0 0 10 10">${pixels(EGG, colors)}<g class="crack">${CRACK.map(([x, y]) =>
    `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${BASE.k}"/>`).join("")}</g></svg>`;
  egg.hidden = asleep;
  work.append(egg);
  eggs.push(egg);
  setTimeout(() => egg.classList.add("cracking"), HATCH_TIME * .65);
  setTimeout(() => {
    egg.remove();
    eggs.splice(eggs.indexOf(egg), 1);
    bird.egg = false;
    const goose = Math.random() < GOOSE_CHANCE;
    // a new duck is never the same colour as its parent
    const color = goose ? pick(GOOSE_COLORS) : pick(DUCKS.filter(c => c !== bird.color));
    const baby = addBird(clamp(ex - 20, 0, work.clientWidth - 90), clamp(ey - 40, 40, work.offsetHeight - 105), goose, color);
    baby.color = color;
    baby.node.classList.add("born");
    if (!asleep) say(baby, goose ? "HONK!!" : "peep!");
  }, HATCH_TIME);
}

function walk(t) {
  const dt = Math.min((t - last) / 1000, .05);
  last = t;
  for (const bird of birds) {
    let moving = false;
    if (!asleep && !calm && t > bird.rest && document.activeElement !== bird.node && !bird.node.matches(":hover")) {
      const dx = bird.goalX - bird.x, dy = bird.goalY - bird.y, d = Math.hypot(dx, dy);
      if (d < 3) { bird.rest = t + 600 + Math.random() * 1800; wander(bird); }
      else {
        const step = Math.min(d, (bird.goose ? 70 : 95) * dt);
        bird.x += dx / d * step; bird.y += dy / d * step;
        bird.node.firstElementChild.style.transform = dx < 0 ? "scaleX(-1)" : "";
        moving = true;
      }
    }
    bird.node.classList.toggle("walking", moving);
    bird.node.classList.toggle("alt", Math.floor((t + bird.offset) / 160) % 2 === 1);
    place(bird);
  }
  placeBubble();
  requestAnimationFrame(walk);
}
const first = addBird(40, 120, false, DUCKS[0]);
first.color = DUCKS[0];
wander(first);
requestAnimationFrame(walk);

toggle.onclick = () => {
  asleep = !asleep;
  toggle.setAttribute("aria-pressed", asleep);
  toggle.textContent = asleep ? "Wake the ducks" : "Put the ducks to sleep";
  birds.forEach(b => { b.node.hidden = asleep; });
  eggs.forEach(e => { e.hidden = asleep; });
  bubble.classList.remove("show");
};
toggle.textContent = "Put the ducks to sleep";

function duckBlocks(card) {
  if (calm || asleep || card === justBlocked) return false; // second try always works
  const now = performance.now();
  pickups++;
  // the 2nd pickup is always blocked so visitors meet a duck; after that it is random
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
      const bird = pick(birds);
      bird.x = clamp(e.clientX - w.left - bird.w / 2, 0, w.width - bird.w);
      // stand just below the pointer so the next click reaches the card
      bird.y = clamp(e.clientY - w.top + 18, 40, w.height - bird.h);
      bird.goalX = bird.x; bird.goalY = bird.y; bird.rest = performance.now() + 1500;
      place(bird);
      say(bird, quack(bird));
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
addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; tidy(work);
  birds.forEach(b => { b.x = clamp(b.x, 0, work.clientWidth - b.w); wander(b); }); } });
})();
