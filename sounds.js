const audioButtons = [...document.querySelectorAll("[data-audio]")];
const music = get("#menu-music");
let soundsEnabled = loadSetting("sounds") !== "off";
let musicEnabled = loadSetting("music") !== "off";
let audioUnlocked = false;
let soundContext;

music.volume = .10;

function updateSoundButton() {
  for (const button of audioButtons) {
    const isMusic = button.dataset.audio === "music";
    const enabled = isMusic ? musicEnabled : soundsEnabled;
    const label = isMusic ? (enabled ? "muteMusic" : "enableMusic") : (enabled ? "muteSound" : "enableSound");
    button.setAttribute("aria-pressed", String(enabled));
    button.title = tr(label);
    button.setAttribute("aria-label", button.title);
    const speaker = '<path d="M3 9h4l5-4v14l-5-4H3z"/>';
    const waves = '<path d="M15 8a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/>';
    const note = '<path d="M9 18V5l11-2v13M9 7l11-2"/><ellipse cx="6.5" cy="18" rx="2.5" ry="2"/><ellipse cx="17.5" cy="16" rx="2.5" ry="2"/>';
    const cross = '<path d="M3 3l18 18"/>';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">' +
      (isMusic ? note : speaker + (enabled ? waves : "")) + (enabled ? "" : cross) + "</svg>";
  }
}

function syncMusic() {
  const videoPlaying = [...document.querySelectorAll("video")].some(video => !video.paused && !video.ended);
  const trailerOpen = !!get("dialog[open] iframe");
  if (!musicEnabled || document.hidden || videoPlaying || trailerOpen) {
    music.pause();
  } else if (audioUnlocked) {
    music.play().catch(() => {});
  }
}

async function playClick(back = false) {
  if (!soundsEnabled) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    soundContext ||= new Audio();
    if (soundContext.state === "suspended") await soundContext.resume();
    if (!soundsEnabled || soundContext.state !== "running") return;
    const now = soundContext.currentTime;
    const tone = soundContext.createOscillator();
    const volume = soundContext.createGain();
    tone.type = back ? "sine" : "triangle";
    tone.frequency.setValueAtTime(back ? 400 : 720, now);
    tone.frequency.setValueAtTime(back ? 240 : 440, now + .035);
    volume.gain.setValueAtTime(.001, now);
    volume.gain.linearRampToValueAtTime(back ? .080 : .065, now + .006);
    volume.gain.exponentialRampToValueAtTime(.001, now + .08);
    tone.connect(volume).connect(soundContext.destination);
    tone.start(now);
    tone.stop(now + .085);
    tone.onended = () => {
      tone.disconnect();
      volume.disconnect();
    };
  } catch {}
}

function isBackAction(target) {
  return target.matches('[data-sound="back"], .back-top, .dismiss, dialog form button, .toggle[aria-expanded="true"], #reset-chat') ||
    target.matches('.trigger[aria-expanded="true"]') && target.closest(".chooser")?.matches(":not(:hover)");
}

for (const button of audioButtons) {
  button.onclick = () => {
    audioUnlocked = true;
    if (button.dataset.audio === "sound") {
      soundsEnabled = !soundsEnabled;
      saveSetting("sounds", soundsEnabled ? "on" : "off");
      if (soundsEnabled) playClick();
    } else {
      musicEnabled = !musicEnabled;
      saveSetting("music", musicEnabled ? "on" : "off");
      playClick(!musicEnabled);
    }
    updateSoundButton();
    syncMusic();
  };
}

document.addEventListener("click", event => {
  if (!event.isTrusted) return;
  audioUnlocked = true;
  const target = event.target.closest("button, a[href]");
  if (target?.matches("[data-audio]")) return;
  syncMusic();
  if (target && !target.disabled) playClick(isBackAction(target));
  else if (event.target.matches("dialog[open]") || event.target.closest("#viewer") && event.target !== enlarged) playClick(true);
  requestAnimationFrame(syncMusic);
}, true);

document.addEventListener("keydown", event => {
  if (!event.isTrusted) return;
  if (event.key === "Escape" && (get("dialog[open]") || get(".chooser.open"))) playClick(true);
  if (!audioUnlocked && (event.key === "Enter" || event.key === " ")) {
    audioUnlocked = true;
    syncMusic();
  }
});

for (const name of ["play", "pause", "ended"]) {
  document.addEventListener(name, event => {
    if (event.target instanceof HTMLVideoElement) syncMusic();
  }, true);
}

for (const modal of document.querySelectorAll("dialog")) {
  modal.addEventListener("close", () => requestAnimationFrame(syncMusic));
}
document.addEventListener("visibilitychange", syncMusic);
