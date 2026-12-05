const boards = document.querySelector(".boards");
const filters = document.querySelector(".filters");

function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
}
function youtubeVideoId(value) {
  if (!value) return "";
  const raw = value.trim();
  if (/^[\w-]{11}$/.test(raw)) return raw;
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    let id = "";
    if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || "";
    else if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtube-nocookie.com") {
      id = url.searchParams.get("v") || url.pathname.match(/^\/(?:shorts|embed|live)\/([^/?]+)/)?.[1] || "";
    }
    return /^[\w-]{11}$/.test(id) ? id : "";
  } catch {
    return "";
  }
}
function youtubeEmbed(p) {
  const videoProject = p.type === "Short form videos" || p.type === "Long form videos";
  const id = youtubeVideoId(p.youtube || (videoProject ? p.link : ""));
  if (!id) return null;
  return el("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${id}`,
    title: `${p.title} on YouTube`,
    loading: "lazy",
    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
    referrerPolicy: "strict-origin-when-cross-origin",
    allowFullscreen: true
  });
}
function makeCard(p, shortForm = false) {
  const hasGallery = Array.isArray(p.gallery) && p.gallery.length > 0;
  const videoProject = p.type === "Short form videos" || p.type === "Long form videos";
  const youtube = youtubeEmbed(p);
  let art;
  if (youtube) {
    art = youtube;
  } else if (p.video) {
    art = el("video", {
      src: p.video, poster: p.image || "", controls: true,
      preload: "none", playsInline: true, ariaLabel: p.title
    });
  } else if (p.image) {
    art = el("img", { src: p.image, alt: p.title, loading: "lazy", draggable: false });
  } else {
    art = el("div", { className: "empty", textContent: videoProject ? "Add a YouTube link" : shortForm ? "Add a video thumbnail" : "your image here" });
  }
  const externalLink = p.link && !p.video && !youtube && !videoProject && !hasGallery;
  const card = el(externalLink ? "a" : "article", {
    className: `card${shortForm ? " short-card" : ""}${p.video || videoProject ? " video-card" : ""}${hasGallery ? " project-card" : ""}`,
    draggable: false
  },
    el("span", { className: "grip", title: "Drag me" }), art,
    el("h3", { textContent: p.title }), ...(shortForm ? [] : [el("p", { textContent: p.type })]));
  if (externalLink) Object.assign(card, { href: p.link, target: "_blank", rel: "noopener" });
  else card.tabIndex = 0;
  if (hasGallery) {
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `Open ${p.title} project gallery`);
    card.addEventListener("click", () => openProject(p));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProject(p);
      }
    });
  }
  return card;
}

const projectDialog = el("dialog", { className: "project-dialog" });
const dialogPanel = el("div", { className: "project-dialog-panel" });
const dialogHeading = el("div", { className: "project-dialog-heading" });
const dialogTitle = el("h2");
const dialogClose = el("button", { type: "button", className: "project-dialog-close", textContent: "Close" });
dialogClose.setAttribute("aria-label", "Close project gallery");
const dialogGallery = el("div", { className: "project-gallery" });
dialogHeading.append(dialogTitle, dialogClose);
dialogPanel.append(dialogHeading, dialogGallery);
projectDialog.append(dialogPanel);
document.body.append(projectDialog);
dialogClose.addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", event => {
  if (event.target === projectDialog) projectDialog.close();
});

function openProject(project) {
  dialogTitle.textContent = project.title;
  dialogGallery.replaceChildren(...project.gallery.map((source, index) => {
    const item = typeof source === "string" ? { image: source } : source;
    const image = el("img", {
      src: item.image,
      alt: `${project.title}, image ${index + 1}`,
      loading: "lazy"
    });
    const driveLink = item.driveLink || project.driveLinks?.[index] || "";
    const picture = driveLink
      ? el("a", { className: "project-gallery-link", href: driveLink, target: "_blank", rel: "noopener" }, image)
      : image;
    return el("figure", { className: "project-gallery-item" }, picture);
  }));
  projectDialog.showModal();
}

function makeShortGallery(items) {
  const board = el("div", { className: "board" });
  board.dataset.section = "short-form-videos";
  const head = el("div", { className: "board-head" },
    el("h3", { textContent: "Short form videos" }),
    el("p", { className: "short-feed-note", textContent: "Swipe or use the buttons to browse" }));
  const feed = el("div", { className: "short-feed", tabIndex: 0, role: "region" });
  feed.setAttribute("aria-label", "Phone-shaped short-form video feed. Scroll or swipe to browse.");
  const screen = el("div", { className: "phone-screen" }, feed);
  const phone = el("div", { className: "phone-shell" }, screen);
  const previous = el("button", { type: "button", className: "short-previous", textContent: "Previous" });
  previous.setAttribute("aria-label", "Show previous short-form video");
  const next = el("button", { type: "button", className: "short-next", textContent: "Next" });
  next.setAttribute("aria-label", "Show next short-form video");
  const controls = el("div", { className: "short-feed-controls" }, previous, next);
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
  board.append(head, phone, controls);
  boards.append(board);

  const stride = () => sets[0].getBoundingClientRect().height;
  const centerOnSet = () => { feed.scrollTop = stride(); };
  requestAnimationFrame(centerOnSet);
  window.addEventListener("resize", centerOnSet);
  let recentering = false;
  feed.addEventListener("scroll", () => {
    if (recentering) return;
    const height = stride();
    if (!height) return;
    if (feed.scrollTop < height || feed.scrollTop >= height * 2) {
      recentering = true;
      const offset = ((feed.scrollTop - height) % height + height) % height;
      feed.scrollTop = height + offset;
      recentering = false;
    }
  }, { passive: true });
  const scrollByVideo = direction => feed.scrollBy({
    top: direction * feed.clientHeight,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
  previous.addEventListener("click", () => scrollByVideo(-1));
  next.addEventListener("click", () => scrollByVideo(1));
  feed.addEventListener("keydown", event => {
    if (event.target !== feed) return;
    const direction = event.key === "ArrowDown" || event.key === "PageDown" ? 1
      : event.key === "ArrowUp" || event.key === "PageUp" ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    scrollByVideo(direction);
  });
}

// One section per category; project galleries open in a dialog and short-form videos loop vertically inside a phone frame.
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
