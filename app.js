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

const preferred = [
  "Brainix Runner",
  "Sendix",
  "Zig Sudoku",
  "Ping",
  "Treashunt",
  "Iboren Mod",
  "Linux-Hantype",
  "Iboren Website",
  "NeuroTraffic",
];

function rank(project) {
  const index = preferred.indexOf(project.title);
  return index < 0 ? preferred.length : index;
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

  const visible = projects
    .filter((item) => category === "All" || item.category === category)
    .sort((a, b) => {
      const priority = category === "All" ? rank(a) - rank(b) : 0;
      return priority || (b.end || "").localeCompare(a.end || "");
    });

  get("#count").textContent = visible.length;
  cardObserver?.disconnect();
  const cards = visible.map(projectCard);
  get("#posts").replaceChildren(...cards);
  if (cardObserver) for (const card of cards) cardObserver.observe(card);
  updateScrollbar();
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

  if (location.hash !== hash) history.pushState(null, "", hash);
  section.focus({ preventScroll: true });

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

document.querySelectorAll('nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", scrollToSection);
});

for (const event of ["wheel", "touchstart", "keydown", "popstate"]) {
  window.addEventListener(event, stopSectionScroll, { passive: true });
}
