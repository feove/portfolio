function languageChart(p) {
  const colors = {
    TypeScript: "#367ac2",
    Java: "#dc7945",
    CSS: "#9c65d4",
    Python: "#5196cf",
    Zig: "#e79a36",
    Shell: "#33a683",
    JavaScript: "#d8b534",
    HTML: "#ee6750",
  };
  const entries = Object.entries(p.bytes || {});
  if (!entries.length) return "";
  const total = entries.reduce((s, [, bytes]) => s + bytes, 0);
  const rows = entries
    .map(([name, bytes]) => {
      const pct = (100 * bytes) / total;
      return `<div class="usage"><span>${name}</span><i><b style="width:${pct}%;background:${colors[name] || "#8296a3"}"></b></i><span>${pct.toLocaleString(lang, { maximumFractionDigits: 1 })}%</span></div>`;
    })
    .join("");
  return `<section class="breakdown"><b>${tr("languages")}</b><span>${tr("source")}</span>${rows}</section>`;
}

function teamIcons(p) {
  const person =
    '<svg viewBox="0 0 16 18" aria-hidden="true"><circle cx="8" cy="5" r="3.2"/><path d="M2 16v-1a6 5 0 0 1 12 0v1z"/></svg>';
  return `<span class="team" role="img" aria-label="${tr("team")} · ${p.team}" title="${tr("team")} · ${p.team}">${person.repeat(p.team)}</span>`;
}

function month(value) {
  const [year, number] = value.split("-");
  return new Date(year, number - 1).toLocaleDateString(lang, { month: "short", year: "numeric" });
}

function dates(project) {
  if (project.duration) {
    const n = parseInt(project.duration);
    return new Intl.NumberFormat(lang, {
      style: "unit",
      unit: "month",
      unitDisplay: "long",
    }).format(n);
  }
  if (!project.start) return "EPITA";
  if (project.start === project.end) return month(project.start);
  return month(project.start) + " – " + month(project.end);
}

const languageNames = {
  java: "Java",
  typescript: "TypeScript",
  python: "Python",
  zig: "Zig",
  cplusplus: "C++",
  html5: "HTML",
  css3: "CSS",
  javascript: "JavaScript",
  csharp: "C#",
  c: "C",
};
function projectMeta(project) {
  if (project.developing) return `<span class="in-progress">${tr("developing")}</span>`;
  const school = project.epita
    ? '<span class="school"><img src="media/epita.webp" alt="">EPITA</span>'
    : "";
  return school + (project.start ? (school ? " · " : "") + dates(project) : "");
}

function projectLanguages(project) {
  const icons = project.languages
    .map(
      (key) =>
        `<img src="media/lang/${key}.svg" alt="${languageNames[key]}" title="${languageNames[key]}">`,
    )
    .join("");
  return `<span class="langs bordered-langs" aria-label="${tr("languages")}">${icons}</span>`;
}

function projectFooter(project) {
  const icons = projectLanguages(project);
  if (project.developing) return `<span class="stats"><span></span>${icons}</span>`;
  return `<span class="stats"><span class="loc" title="${tr("estimate")}" aria-label="${tr("estimate")} · ${project.estimatedLines}">${project.estimatedLines.toLocaleString(lang)} ${tr("lines")}</span>${icons}</span>`;
}

function example(project) {
  const code = document.createElement("code");
  code.textContent = project.example;
  return `<div class="example"><pre>${code.outerHTML}</pre></div>`;
}

function projectLinks(project) {
  const links = [];
  const repo = project.repo || project.websiteRepo;
  if (repo)
    links.push([project.repo ? "GitHub" : tr("website"), "https://github.com/feove/" + repo, "repository"]);
  if (project.curseforge) links.push(["CurseForge", project.curseforge, "curseforge"]);
  if (project.trailer) links.push([tr("trailer"), "https://youtu.be/" + project.trailer]);
  if (project.live) links.push([tr("visit"), project.live]);

  return links
    .map(([label, url, style = ""]) => `<a class="${style}" target="_blank" rel="noopener" href="${url}">${label} ↗</a>`)
    .join("");
}

function projectGallery(project) {
  if (project.developing) return "";
  if (project.example) return example(project);

  const gallery = project.images.map(
    (image, index) =>
      `<button class="preview" type="button"><img src="media/${image}" alt="${project.captions?.[index] || project.title + " screenshot " + (index + 1)}"></button>`,
  );
  if (project.video) {
    const video = `<video controls playsinline preload="metadata" poster="media/${project.videoPoster || project.images[0]}"><source src="media/${project.video}" type="video/mp4"><source src="media/${project.video.replace(".mp4", ".webm")}" type="video/webm"></video>`;
    if (project.videoPoster) gallery.unshift(video);
    else gallery[0] = video;
  }

  const lead = project.video || gallery.length % 2 ? gallery.shift() : "";
  if (!gallery.length) return lead;
  return lead + `<div class="gallery">${gallery.join("")}</div>`;
}

function trailerPlayer(project) {
  if (!project.trailer) return "";
  const content = `<img src="media/trail.webp" alt=""><span>▶ ${tr("play")}</span>`;
  const play = location.protocol === "file:"
    ? `<a class="trailer" target="_blank" rel="noopener" href="https://youtu.be/${project.trailer}">${content}</a>`
    : `<button class="trailer" type="button" data-trailer="${project.trailer}" aria-label="${tr("play")} · Treashunt">${content}</button>`;
  return `<h3>Treashunt · ${tr("trailer")}</h3>${play}`;
}

get("article").addEventListener("click", event => {
  const trailer = event.target.closest("button[data-trailer]");
  if (!trailer) return;
  const player = document.createElement("iframe");
  player.title = "Treashunt · " + tr("trailer");
  player.src = "https://www.youtube-nocookie.com/embed/" + trailer.dataset.trailer + "?autoplay=1";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allow = "autoplay; fullscreen; picture-in-picture";
  player.allowFullscreen = true;
  trailer.replaceWith(player);
  syncMusic();
});

function openPost(project) {
  get("article").innerHTML = `
    <small>${cat(project.category)} · ${projectMeta(project)}</small>
    <h2 id="title">${project.title}</h2><strong>${project.skills}</strong>
    <div class="actions">${projectLinks(project)}</div>
    ${project.restricted ? `<div class="private">${tr("private")}</div>` : ""}
    ${languageChart(project)}
    <p>${project.story}</p>
    ${project.detail ? `<p>${project.detail}</p>` : ""}
    <aside class="lesson"><h3>${tr(project.developing ? "aim" : "lesson")}</h3><p>${project.learned}</p></aside>
    ${projectGallery(project)}
    ${trailerPlayer(project)}
    <h3>${tr(project.developing ? "goal" : "steps")}</h3>
    <ol>${project.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
    ${project.snippet ? `<h3>${tr("sample")}</h3>${example({ example: project.snippet })}` : ""}
    `;
  dialog.showModal();
  selectTrack(music);
  dialog.scrollTop = 0;
}

dialog.onclose = () => get("article").replaceChildren();
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close();
};

const viewer = get("#viewer");
const enlarged = viewer.querySelector("img");
const viewport = viewer.querySelector(".viewport");
const dismiss = viewer.querySelector(".dismiss");

get("article").addEventListener("click", (event) => {
  const preview = event.target.closest(".preview");
  if (!preview) return;

  const image = preview.querySelector("img");
  enlarged.style.setProperty("--ratio", image.naturalWidth / image.naturalHeight);
  enlarged.src = image.src;
  enlarged.alt = image.alt;
  viewer.setAttribute("aria-label", image.alt);
  dismiss.setAttribute("aria-label", tr("closeImage"));
  viewer.showModal();
});

enlarged.onclick = (event) => {
  const box = enlarged.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  if (viewport.classList.toggle("zoomed")) {
    viewport.scrollLeft = x * enlarged.width - viewport.clientWidth / 2;
    viewport.scrollTop = y * enlarged.height - viewport.clientHeight / 2;
  }
};

viewer.onclick = (event) => {
  if (event.target !== enlarged) viewer.close();
};

viewer.onclose = () => {
  viewport.classList.remove("zoomed");
  enlarged.removeAttribute("src");
};
