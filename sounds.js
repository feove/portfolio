const audioButtons = [...document.querySelectorAll("[data-audio]")];
const music = get("#menu-music");
const secondMusic = get("#second-music");
let soundsEnabled = loadSetting("sounds") !== "off";
let musicEnabled = loadSetting("music") !== "off";
let soundContext;

const playlist = [music, secondMusic];
let currentTrack = music;
let fadeFrame;
let fadeStart;
let fadeLength;
let startVolumes;

for (const track of playlist) {
  track.volume = 0;
  track.addEventListener("timeupdate", () => {
    const length = Number.isFinite(track.duration) ? track.duration : (track === music ? 60 : 48);
    if (track !== currentTrack || track.paused || length - track.currentTime > 2.5) return;
    advanceTrack();
  });
  track.addEventListener("ended", () => {
    if (track === currentTrack) advanceTrack();
  });
}

function advanceTrack() {
  const next = currentTrack === music ? secondMusic : music;
  next.currentTime = 0;
  selectTrack(next, 2500);
}

function selectTrack(track, duration = 900) {
  if (track === currentTrack) return;
  currentTrack = track;
  cancelAnimationFrame(fadeFrame);
  fadeFrame = null;
  if (track.ended || track.duration - track.currentTime < 3) track.currentTime = 0;
  syncMusic(duration);
}

function fadeTracks(now) {
  const progress = Math.min(1, Math.max(0, (now - fadeStart) / fadeLength));
  playlist.forEach((track, index) => {
    const target = track === currentTrack ? .10 : 0;
    track.volume = startVolumes[index] * (1 - progress) + target * progress;
    if (progress === 1 && target === 0) track.pause();
  });
  fadeFrame = progress < 1 ? requestAnimationFrame(fadeTracks) : null;
}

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

function syncMusic(duration = 700) {
  const videoPlaying = [...document.querySelectorAll("video")].some(video => !video.paused && !video.ended);
  if (!musicEnabled || document.hidden || videoPlaying || get("dialog[open] iframe")) {
    cancelAnimationFrame(fadeFrame);
    fadeFrame = null;
    for (const track of playlist) {
      track.pause();
      track.volume = 0;
    }
    return;
  }

  if (!currentTrack.paused && (fadeFrame || (currentTrack.volume === .10 && playlist.every(track => track === currentTrack || track.paused)))) return;
  cancelAnimationFrame(fadeFrame);
  startVolumes = playlist.map(track => track.volume);
  fadeLength = typeof duration === "number" ? duration : 700;
  fadeStart = performance.now();
  if (currentTrack.paused) currentTrack.play().catch(() => {});
  fadeFrame = requestAnimationFrame(fadeTracks);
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
    volume.gain.linearRampToValueAtTime(back ? .17 : .19, now + .006);
    volume.gain.exponentialRampToValueAtTime(.001, now + .105);
    tone.connect(volume).connect(soundContext.destination);
    tone.start(now);
    tone.stop(now + .11);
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
  const target = event.target.closest("button, a[href]");
  if (target?.matches("[data-audio]")) return;
  syncMusic();
  if (target && !target.disabled) playClick(isBackAction(target));
  else if (event.target.matches("dialog[open]") || event.target.closest("#viewer") && event.target !== enlarged) playClick(true);
  requestAnimationFrame(() => syncMusic());
}, true);

document.addEventListener("keydown", event => {
  if (!event.isTrusted) return;
  if (event.key === "Escape" && (get("dialog[open]") || get(".chooser.open"))) playClick(true);
  syncMusic();
});

for (const name of ["play", "pause", "ended"]) {
  document.addEventListener(name, event => {
    if (event.target instanceof HTMLVideoElement) syncMusic();
  }, true);
}

for (const modal of document.querySelectorAll("dialog")) {
  modal.addEventListener("close", () => requestAnimationFrame(() => syncMusic()));
}
document.addEventListener("visibilitychange", syncMusic);
document.addEventListener("pointerup", event => {
  if (event.isTrusted && !event.target.closest("[data-audio]")) syncMusic();
}, {passive:true});
syncMusic();
