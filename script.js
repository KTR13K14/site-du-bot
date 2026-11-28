const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.14});

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 55, 250)}ms`;
  observer.observe(el);
});

const audio = document.getElementById("bgMusic");
const muteBtn = document.getElementById("muteBtn");
const volume = document.getElementById("volume");

if (audio) {
  audio.volume = 0.08;

  async function startMusic() {
    try {
      await audio.play();
      muteBtn.textContent = audio.muted ? "🔇" : "🔊";
    } catch {
      // Autoplay with sound may be blocked by the browser.
    }
  }

  startMusic();

  const firstInteraction = () => {
    if (audio.paused) startMusic();
    window.removeEventListener("pointerdown", firstInteraction);
    window.removeEventListener("keydown", firstInteraction);
  };
  window.addEventListener("pointerdown", firstInteraction);
  window.addEventListener("keydown", firstInteraction);

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value) / 100;
    audio.muted = Number(volume.value) === 0;
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
  });

  muteBtn.addEventListener("click", async () => {
    audio.muted = !audio.muted;
    if (!audio.muted && audio.paused) {
      try { await audio.play(); } catch {}
    }
    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
  });
}


// Countdown: 16 février 2027 à 19h30, heure de Paris.
const targetDate = new Date("2027-02-16T19:30:00+01:00").getTime();
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const diff = targetDate - Date.now();
  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);
