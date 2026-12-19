const soundButton = get("#sound");
let soundsEnabled = loadSetting("sounds") !== "off";
let soundContext;

function updateSoundButton() {
  soundButton.setAttribute("aria-pressed", String(soundsEnabled));
  soundButton.title = tr(soundsEnabled ? "muteSound" : "enableSound");
  soundButton.setAttribute("aria-label", soundButton.title);
  const speaker = '<path d="M3 9h4l5-4v14l-5-4H3z"/>';
  const waves = soundsEnabled
    ? '<path d="M15 8a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14"/>'
    : '<path d="m16 9 5 6m0-6-5 6"/>';
  soundButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">' + speaker + waves + '</svg>';
}

async function playClick() {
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
    tone.type = "triangle";
    tone.frequency.setValueAtTime(720, now);
    tone.frequency.setValueAtTime(440, now + .035);
    volume.gain.setValueAtTime(.001, now);
    volume.gain.linearRampToValueAtTime(.035, now + .006);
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

soundButton.onclick = () => {
  soundsEnabled = !soundsEnabled;
  saveSetting("sounds", soundsEnabled ? "on" : "off");
  updateSoundButton();
  if (soundsEnabled) playClick();
};

document.addEventListener("click", event => {
  const target = event.target.closest("button, a[href]");
  if (!event.isTrusted || !target || target === soundButton || target.disabled) return;
  playClick();
}, true);
