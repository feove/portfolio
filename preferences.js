const get = (selector) => document.querySelector(selector);
const dialog = get("dialog");
const categories = ["All", ...new Set(projects.map((item) => item.category))];
const languages = ["en", "fr", "de", "zh"];
function loadSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

let lang = loadSetting("language");
if (!languages.includes(lang)) lang = "en";
let active = "All";
const tr = (key) => messages[key][lang];
const cat = tr;
const skillTerms = {
  "ANSI terminal": ["Terminal ANSI", "ANSI-Terminal", "ANSI 终端"],
  "Compiler design": ["Compilation", "Compilerbau", "编译器设计"],
  "Data structures": ["Structures de données", "Datenstrukturen", "数据结构"],
  "Level design": ["Conception de niveaux", "Leveldesign", "关卡设计"],
  Processes: ["Processus", "Prozesse", "进程"],
  "Dependency graphs": ["Graphes de dépendances", "Abhängigkeitsgraphen", "依赖图"],
  "Virtual memory": ["Mémoire virtuelle", "Virtueller Speicher", "虚拟内存"],
  "TCP sockets": ["Sockets TCP", "TCP-Sockets", "TCP 套接字"],
};
function localProject(p) {
  const skills = p.skills
    .split(" · ")
    .map((k) => skillTerms[k]?.[languages.indexOf(lang) - 1] || k)
    .join(" · ");
  return { ...p, ...p.translations[lang], skills };
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const btn = get("#theme");
  btn.title = tr(dark ? "light" : "dark");
  btn.setAttribute("aria-label", btn.title);
  btn.innerHTML = dark
    ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/></svg>';
}

function translatePage() {
  document.documentElement.lang = lang;
  updateMenus();
  updateFold();
  setupChat();
  updateSoundButton();
  const topLink = get(".back-top");
  topLink.title = tr("backTop");
  topLink.setAttribute("aria-label", topLink.title);
  for (const email of document.querySelectorAll("button.email")) {
    email.title = tr("copyEmail");
    email.setAttribute("aria-label", email.title + " · " + email.querySelector("span").textContent);
  }
  drawHistory();
  get("#locale").setAttribute("aria-label", tr("language"));
  get("dialog form button").setAttribute("aria-label", tr("close"));
  get(".sprite").setAttribute("aria-label", tr("found"));
  get("#categories").setAttribute("aria-label", tr("projects"));
  for (const key of ["me"]) {
    const link = get('nav > a[href="#' + key + '"]');
    link.querySelector("span").textContent = tr(key);
    link.title = tr(key);
    link.setAttribute("aria-label", link.title);
  }
  const labels = {
    ".heading h2": "projects",
    "#education h2": "education",
    "#experience h2": "experience",
    "#me h2": "me",
    "#hobbies-title": "hobbies",
    "#interview-caption": "album",
    "#interview-project span": "viewProject",
    ".eyebrow": "subtitle",
    ".intro p": "intro",
    ".intro p+p": "location",
    ".sprite span": "found",
    ".motto p": "quote",
  };
  for (const [selector, key] of Object.entries(labels)) get(selector).textContent = tr(key);
  document.querySelectorAll("[data-hobby]").forEach(label => {
    label.textContent = tr(label.dataset.hobby);
  });
  const duration = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "year",
    unitDisplay: "long"
  });
  document.querySelectorAll("[data-years]").forEach(label => {
    label.textContent = duration.format(Number(label.dataset.years));
  });
  document.querySelectorAll(".timeline li").forEach(row => {
    const key = row.dataset.entry;
    if (key === "un") row.querySelector("time").textContent = tr("since");
    if (key === "epita") row.querySelector("time").textContent = tr("graduation");
    row.querySelector("h3 span").textContent = tr(key) + " ↗";
    row.querySelector("strong").textContent = tr(key + "Role");
    row.querySelector("p").textContent = tr(key + "Story");
  });
  get("#categories").replaceChildren();
  for (const category of categories) {
    const button = document.createElement("button");
    button.value = category;
    const count = projects.filter(
      (item) => category === "All" || item.category === category,
    ).length;
    button.innerHTML = cat(category) + " <span>" + count + "</span>";
    button.onclick = () => selectCategory(category);
    get("#categories").append(button);
  }
  selectCategory(active);
  setTheme(loadSetting("theme") === "dark");
}

get("#theme").onclick = () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  setTheme(dark);
  saveSetting("theme", dark ? "dark" : "light");
};
