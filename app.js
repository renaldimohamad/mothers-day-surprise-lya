import { motherConfig as config } from "./config.js";

const experience = document.querySelector("#experience");
const openButton = document.querySelector("#open-button");
const greeting = document.querySelector("#greeting");
const photoFrame = document.querySelector("#portrait");
const photo = document.querySelector("#mother-photo");
const audio = document.querySelector("#music");
const musicButton = document.querySelector("#music-toggle");
const musicLabel = musicButton.querySelector(".music-label");
let musicAvailable = false;

document.querySelector("#greeting-copy").textContent = config.greeting;
document.querySelector(".arabic").textContent = config.prayer;
document.querySelector(".translation").textContent = config.translation;
document.querySelector("#signature").textContent = config.signature;

if (config.photo?.src) {
  photo.src = config.photo.src;
  photo.alt = config.photo.alt || "Foto Mama dan keluarga";
  photo.style.objectPosition = /^[\w.% -]+$/.test(config.photo.position || "") ? config.photo.position : "50% 50%";
  document.querySelector("#photo-caption").textContent = config.photo.alt || "";
  photoFrame.hidden = false;
  photo.addEventListener("error", () => { photoFrame.remove(); experience.classList.add("no-photo"); }, { once: true });
} else experience.classList.add("no-photo");

if (config.music?.src) {
  musicAvailable = true;
  audio.preload = "none";
  audio.src = config.music.src;
  audio.loop = true;
  audio.volume = 0.3;
  musicButton.hidden = false;
}

const track = [config.music?.title, config.music?.artist].filter(Boolean).join(" — ");
function paintMusic(state) {
  const playing = state === "playing";
  musicButton.setAttribute("aria-pressed", String(playing));
  musicButton.classList.toggle("is-playing", playing);
  musicButton.classList.toggle("is-failed", state === "failed");
  const action = state === "failed" ? "Coba putar musik" : playing ? "Jeda" : "Putar musik";
  musicLabel.textContent = `${action}${track ? ` · ${track}` : ""}`;
}

function startMusicFromGesture() {
  if (!musicAvailable) return;
  // Keep play() in the original tap/click stack for iOS Safari and in-app browsers.
  try {
    const attempt = audio.play();
    attempt.then(() => paintMusic("playing")).catch(() => paintMusic("failed"));
  } catch {
    paintMusic("failed");
  }
}

function reveal() {
  if (experience.classList.contains("is-open")) return;
  experience.classList.add("is-open");
  greeting.setAttribute("aria-hidden", "false");
  openButton.disabled = true;
  openButton.setAttribute("aria-hidden", "true");
  window.setTimeout(() => openButton.remove(), 850);
}

openButton.addEventListener("click", () => {
  startMusicFromGesture();
  reveal();
}, { once: true });

musicButton.addEventListener("click", () => {
  if (audio.paused) startMusicFromGesture();
  else audio.pause();
});
audio.addEventListener("play", () => paintMusic("playing"));
audio.addEventListener("pause", () => paintMusic(audio.error ? "failed" : "paused"));
audio.addEventListener("error", () => { if (musicAvailable) paintMusic("failed"); });
