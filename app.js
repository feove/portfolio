function cover(project) {
  if (project.mark) {
    const style = project.mark === "42sh" ? "shell" : project.mark;
    return `<span class="wordmark ${style}" aria-hidden="true"><b>${project.title}</b></span>`;
  }

  if (project.thumbnail) return `<img class="ime" src="media/${project.thumbnail}" alt="">`;
  if (project.images.length) return `<img src="media/${project.images[0]}" alt="">`;

  return example(project);
}

function fitThumbnail(image) {
  const ratio = image.naturalWidth / image.naturalHeight;
  image.parentNode.classList.toggle("inset", Math.abs(ratio - 1.8) > 0.01);
}

function projectCard(item) {
  const project = localProject(item);
  const card = document.createElement("button");
  card.className = "post";

  card.innerHTML = `
    <div class="cover">${cover(project)}</div>
    <div class="copy">
      <div class="meta">
        <small>${projectMeta(project)}</small>
        ${teamIcons(project)}
      </div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <strong>${project.skills}</strong>
      ${projectFooter(project)}
    </div>`;

  const image = card.querySelector(".cover img:not(.ime)");
  if (image) {
    image.onload = () => fitThumbnail(image);
    if (image.complete) fitThumbnail(image);
  }

  card.onclick = () => openPost(project);
  return card;
}

const preferred = {
  All: [
    "Brainix Runner",
    "Treashunt",
    "Linux-Hantype",
    "Zig Sudoku",
    "Ping",
    "Sendix",
    "Iboren Mod",
    "Toodix",
    "Iboren Website",
    "NeuroTraffic",
  ],
  Tools: ["Linux-Hantype", "Sendix", "Toodix"],
};

function rank(project, order) {
  const index = order.indexOf(project.title);
  return index < 0 ? order.length : index;
}

const cardObserver =
  "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches
    ? new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting, intersectionRatio } of entries) {
            target.classList.toggle("offscreen", !isIntersecting || intersectionRatio < 0.025);
          }
        },
        { threshold: [0, 0.025, 0.08] },
      )
    : null;

function selectCategory(category) {
  active = category;

  for (const button of get("#categories").children) {
    button.setAttribute("aria-pressed", button.value === category);
  }

  const order = preferred[category] || [];
  const visible = projects
    .filter((item) => category === "All" || item.category === category)
    .sort((a, b) => {
      const priority = rank(a, order) - rank(b, order);
      return priority || (b.end || "").localeCompare(a.end || "");
    });

  get("#count").textContent = visible.length;
  cardObserver?.disconnect();
  const cards = visible.map(projectCard);
  get("#posts").replaceChildren(...cards);
  if (cardObserver) for (const card of cards) cardObserver.observe(card);
  updateScrollbar();
}

const sections = [
  ["projects", ".heading", "#collection"],
  ["me", "h2", ".album"],
  ["chat", "h2", ".console, .chat-intro p, .chat-intro a"],
  ["hobbies", "h2", ".hobby-grid"]
].map(([id, header, content]) => {
  const section = get("#" + id);
  const original = get("#fold");
  const button = id === "projects" ? original : original.cloneNode(true);
  button.id = id === "projects" ? "fold" : "fold-" + id;
  const items = [...section.querySelectorAll(content)];
  const ids = items.map((item, i) => item.id ||= id + "-part-" + i);
  button.setAttribute("aria-controls", ids.join(" "));
  if (id !== "projects") {
    let host = section.querySelector(header);
    if (header === "h2") {
      const wrap = document.createElement("div");
      wrap.className = "fold-title";
      host.before(wrap);
      wrap.append(host);
      host = wrap;
    }
    host.prepend(button);
  }

  function setExpanded(open) {
    section.classList.toggle("collapsed", !open);
    if (!open && id === "me") get("#me video").pause();
    for (const item of items) item.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    const label = open ? ["Collapse", "Replier", "Einklappen", "收起"] : ["Expand", "Déplier", "Ausklappen", "展开"];
    const name = {projects:tr("projects"),me:tr("me"),chat:chatText("title"),hobbies:tr("hobbies")};
    button.title = label[languages.indexOf(lang)] + " · " + name[id];
    button.setAttribute("aria-label", button.title);
  }
  button.onclick = () => {
    setExpanded(section.classList.contains("collapsed"));
    updateScrollbar();
  };
  return {section, setExpanded};
});

function updateFold() {
  for (const {section, setExpanded} of sections) setExpanded(!section.classList.contains("collapsed"));
}

translatePage();
refreshHistory();

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle(
        "pending",
        !entry.isIntersecting && entry.boundingClientRect.top > 0,
      );
    }
  });
  document.querySelectorAll(".timeline li").forEach((row) => {
    row.classList.add("pending");
    reveal.observe(row);
  });
}

let scrollFrame;

function stopSectionScroll() {
  cancelAnimationFrame(scrollFrame);
}

function scrollToSection(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const hash = event.currentTarget.hash;
  const section = document.querySelector(hash);
  if (!section) return;

  event.preventDefault();
  stopSectionScroll();
  sections.find(item => item.section === section)?.setExpanded(true);

  if (location.hash !== hash) history.pushState(null, "", hash);
  (hash === "#chat" ? get("#question input") : section).focus({ preventScroll: true });

  const start = window.scrollY;
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  const end = Math.min(limit, start + section.getBoundingClientRect().top);

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, end);
    return;
  }

  const duration = Math.min(1150, 380 + Math.sqrt(Math.abs(end - start)) * 9);
  const started = performance.now();
  function tick(now) {
    const elapsed = Math.min(1, Math.max(0, (now - started) / duration));
    const eased = (1 - Math.cos(Math.PI * elapsed)) / 2;
    window.scrollTo(0, start + (end - start) * eased);
    if (elapsed < 1) scrollFrame = requestAnimationFrame(tick);
  }

  scrollFrame = requestAnimationFrame(tick);
}

document.querySelectorAll('nav a[href^="#"]:not([data-cv]), .chat-link, .back-top').forEach((link) => {
  link.addEventListener("click", scrollToSection);
});

for (const event of ["wheel", "touchstart", "keydown", "popstate"]) {
  window.addEventListener(event, stopSectionScroll, { passive: true });
}

const backTop = get(".back-top");

function updateBackTop() {
  backTop.classList.toggle("visible", window.scrollY > 320);
  const footer = get("footer").getBoundingClientRect();
  const visible = Math.min(footer.height, Math.max(0, innerHeight - footer.top));
  backTop.style.setProperty("--footer-lift", visible + "px");
}

window.addEventListener("scroll", updateBackTop, { passive: true });
window.addEventListener("resize", updateBackTop);
new ResizeObserver(updateBackTop).observe(get("footer"));
updateBackTop();

get("#interview-project").onclick = () => {
  get("#me video").pause();
  openPost(localProject(projects.find(project => project.title === "Treashunt")));
};
