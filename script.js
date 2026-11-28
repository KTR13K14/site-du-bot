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
