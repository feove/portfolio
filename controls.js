const options = [
  ["en", "English", "Leo-Sibour-CV.pdf"],
  ["fr", "Français", "Leo-Sibour-CV-FR.pdf"],
  ["zh", "中文", "Leo-Sibour-CV-ZH.pdf"],
  ["de", "Deutsch", "Leo-Sibour-CV-DE.pdf"],
];

const choosers = [...document.querySelectorAll(".chooser")];

function showMenu(menu) {
  for (const item of choosers) {
    item.classList.toggle("open", item === menu);
    item.querySelector(".trigger").setAttribute("aria-expanded", item === menu);
  }
}

function updateMenus() {
  get("#locale span").textContent = options.find(([key]) => key === lang)[1];
  for (const button of document.querySelectorAll(".locale .choices button")) {
    button.setAttribute("aria-pressed", button.dataset.lang === lang);
  }
}

for (const chooser of choosers) {
  const trigger = chooser.querySelector(".trigger");
  const list = chooser.querySelector(".choices");
  const isCv = chooser.classList.contains("cv");
  for (const [key, label, file] of options) {
    const option = document.createElement(isCv ? "a" : "button");
    option.lang = key;
    option.textContent = label;
    if (isCv) {
      option.href = "#cv-" + key;
      option.dataset.cv = key;
      option.hreflang = key;
      option.onclick = () => showMenu(null);
    } else {
      option.dataset.lang = key;
      option.onclick = () => {
        lang = key;
        saveSetting("language", lang);
        translatePage();
        showMenu(null);
        trigger.focus({ preventScroll: true });
      };
    }
    list.append(option);
  }
  chooser.onpointerenter = (event) => {
    if (event.pointerType === "mouse") showMenu(chooser);
  };
  chooser.onpointerleave = (event) => {
    if (event.pointerType === "mouse" && chooser.classList.contains("open")) showMenu(null);
  };
  trigger.onclick = (event) => {
    const close = chooser.classList.contains("open") && event.pointerType !== "mouse";
    showMenu(close ? null : chooser);
  };
  chooser.onfocusout = (event) => {
    if (!chooser.contains(event.relatedTarget) && chooser.classList.contains("open"))
      showMenu(null);
  };
  chooser.onkeydown = (event) => {
    if (event.key === "Escape") {
      showMenu(null);
      trigger.focus();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      showMenu(chooser);
      const i = [...list.children].indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? i + 1 : i <= 0 ? options.length - 1 : i - 1;
      list.children[next % options.length].focus();
    }
  };
}
document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".chooser")) showMenu(null);
});

function createScrollbar() {
  const rail = document.createElement("div");
  rail.className = "rail";
  rail.setAttribute("aria-hidden", "true");
  rail.innerHTML = "<div></div>";
  document.body.append(rail);
  let offset = 0;
  const move = (event) => {
    const range = innerHeight - rail.firstChild.offsetHeight;
    if (range > 0)
      window.scrollTo(
        0,
        ((event.clientY - offset) / range) * (document.documentElement.scrollHeight - innerHeight),
      );
  };
  rail.onpointerdown = (event) => {
    if (event.button !== 0) return;
    stopSectionScroll();
    const thumb = rail.firstChild.getBoundingClientRect();
    offset = event.target === rail ? thumb.height / 2 : event.clientY - thumb.top;
    rail.setPointerCapture(event.pointerId);
    move(event);
  };
  rail.onpointermove = (event) => {
    if (rail.hasPointerCapture(event.pointerId)) move(event);
  };
  return rail;
}

const rail = createScrollbar();

function updateScrollbar() {
  const height = document.documentElement.scrollHeight;
  const size = Math.max(40, (innerHeight * innerHeight) / height);
  const position =
    ((innerHeight - size) * Math.max(scrollY, 0)) / Math.max(1, height - innerHeight);

  rail.hidden = height <= innerHeight;
  rail.firstChild.style.height = size + "px";
  rail.firstChild.style.transform = "translateY(" + position + "px)";
}

window.addEventListener("scroll", updateScrollbar, { passive: true });
window.addEventListener("resize", updateScrollbar);
new ResizeObserver(updateScrollbar).observe(document.body);
document.documentElement.classList.add("custom-scroll");

async function copyAddress(emailLabel) {
  try {
    await navigator.clipboard.writeText(emailLabel.textContent);
    return true;
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(emailLabel);
    try {
      if (!document.execCommand("copy")) return false;
      selection.removeAllRanges();
      return true;
    } catch {
      return false;
    }
  }
}

for (const button of document.querySelectorAll("button.email")) {
  const label = button.querySelector("span");
  const status = button.querySelector(".copy-status");
  let timer;

  button.addEventListener("click", async () => {
    const copied = await copyAddress(label);
    clearTimeout(timer);
    status.textContent = tr(copied ? "copied" : "copyFailed");
    button.classList.toggle("copied", copied);
    timer = setTimeout(() => {
      status.textContent = "";
      button.classList.remove("copied");
    }, 1900);
  });
}

const banner = get(".banner");
banner.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;
  const box = banner.getBoundingClientRect();
  banner.style.setProperty("--orbit-x", (event.clientX - box.left) + "px");
  banner.style.setProperty("--orbit-y", (event.clientY - box.top) + "px");
});
