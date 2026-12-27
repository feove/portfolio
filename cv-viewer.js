const cvScreen = get("#cv-screen");
const cvPages = get("#cv-pages");
const cvBack = get("#cv-back");
const cvDownload = get("#cv-download");
const cvDownloadStatus = get("#cv-download-status");
let openCvLanguage = null;
let storedScroll = 0;

function showCv(code, scroll = true) {
  const option = options.find(([id]) => id === code);
  if (!option || !cvPreviews[code]) return;
  openCvLanguage = code;
  stopSectionScroll();
  showMenu(null);
  get("#me video").pause();
  if (dialog.open) dialog.close();
  document.body.classList.add("cv-open");
  selectTrack(secondMusic);
  cvScreen.hidden = false;
  cvBack.querySelector("span").textContent = tr("cvBack");
  cvDownload.querySelector("span").textContent = tr("cvDownload");
  cvDownloadStatus.textContent = "";
  get("#cv-heading").textContent = tr("cvTitle") + " · " + option[1];
  cvPages.replaceChildren();
  for (const page of cvPreviews[code]) {
    const paper = document.createElement("figure");
    paper.className = "cv-paper";
    paper.lang = code;
    const preview = document.createElement("img");
    preview.src = page.image;
    preview.alt = "Léo Sibour · " + option[1] + " CV";
    preview.width = 1786;
    preview.height = 2526;
    const layer = document.createElement("div");
    layer.className = "cv-link-layer";
    for (const link of page.links) {
      const anchor = document.createElement("a");
      anchor.className = "cv-annotation";
      anchor.href = link.href;
      anchor.target = "_blank";
      anchor.rel = "noopener";
      anchor.title = link.label;
      anchor.setAttribute("aria-label", link.label);
      Object.assign(anchor.style, {
        left: link.x + "%",
        top: link.y + "%",
        width: link.width + "%",
        height: link.height + "%"
      });
      layer.append(anchor);
    }
    paper.append(preview, layer);
    cvPages.append(paper);
  }
  if (scroll) window.scrollTo(0, 0);
  cvBack.focus({preventScroll:true});
  updateScrollbar();
}

function closeCv() {
  if (!openCvLanguage) return;
  openCvLanguage = null;
  cvScreen.hidden = true;
  document.body.classList.remove("cv-open");
  selectTrack(music);
  cvPages.replaceChildren();
  requestAnimationFrame(() => {
    window.scrollTo(0, storedScroll);
    get("nav .cv .trigger").focus({preventScroll:true});
    updateScrollbar();
  });
}

function openCv(code) {
  if (!cvPreviews[code]) return;
  if (!openCvLanguage) storedScroll = window.scrollY;
  history.pushState({cv:code, portfolioScroll:storedScroll}, "", "#cv-" + code);
  showCv(code);
}

function backFromCv() {
  if (history.state?.cv) history.back();
  else {
    history.replaceState(null, "", location.pathname + location.search);
    closeCv();
  }
}

function syncCvRoute() {
  const code = /^#cv-(en|fr|de|zh)$/.exec(location.hash)?.[1];
  if (code) {
    if (history.state?.cv) storedScroll = history.state.portfolioScroll;
    if (openCvLanguage !== code) showCv(code);
  } else if (openCvLanguage) closeCv();
}

document.addEventListener("click", event => {
  const choice = event.target.closest("[data-cv]");
  if (!choice || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openCv(choice.dataset.cv);
});

async function downloadCv() {
  const option = options.find(([id]) => id === openCvLanguage);
  if (!option || cvDownload.disabled) return;

  const file = option[2];
  cvDownload.disabled = true;
  cvDownloadStatus.textContent = tr("cvPreparing");

  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error("CV download failed");
    const bytes = await response.arrayBuffer();
    if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
      throw new Error("Invalid PDF");
    }

    const url = URL.createObjectURL(new Blob([bytes], {type:"application/octet-stream"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    link.target = "_self";
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    cvDownloadStatus.textContent = "";
  } catch {
    cvDownloadStatus.textContent = tr("cvDownloadError");
  } finally {
    cvDownload.disabled = false;
  }
}

cvDownload.onclick = downloadCv;
cvBack.onclick = backFromCv;
window.addEventListener("popstate", syncCvRoute);
window.addEventListener("hashchange", syncCvRoute);
window.addEventListener("keydown", event => {
  if (openCvLanguage && event.key === "Escape") {
    playClick(true);
    backFromCv();
  }
});
syncCvRoute();
