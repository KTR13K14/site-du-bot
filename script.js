const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 45, 220)}ms`;
  observer.observe(el);
});

const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  nav.style.background = window.scrollY > 40
    ? "rgba(7,7,10,.86)"
    : "rgba(7,7,10,.65)";
}, { passive: true });


const music = document.getElementById("bgMusic");
const soundBtn = document.getElementById("soundBtn");
const volumeSlider = document.getElementById("volumeSlider");

if (music) {
  music.volume = 0.08;

  async function tryAutoplay() {
    try {
      await music.play();
      if (soundBtn) soundBtn.textContent = "🔊";
    } catch {
      // Browsers can block autoplay with audible audio.
      // Start on the first user interaction instead.
      const start = async () => {
        try {
          await music.play();
          if (soundBtn) soundBtn.textContent = "🔊";
        } catch {}
        window.removeEventListener("pointerdown", start);
        window.removeEventListener("keydown", start);
        window.removeEventListener("touchstart", start);
      };
      window.addEventListener("pointerdown", start, { once: true });
      window.addEventListener("keydown", start, { once: true });
      window.addEventListener("touchstart", start, { once: true });
    }
  }

  tryAutoplay();

  if (volumeSlider) {
    volumeSlider.addEventListener("input", () => {
      music.volume = Number(volumeSlider.value) / 100;
      music.muted = music.volume === 0;
      if (soundBtn) soundBtn.textContent = music.muted ? "🔇" : "🔊";
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", async () => {
      if (music.muted || music.volume === 0) {
        music.muted = false;
        if (volumeSlider && Number(volumeSlider.value) === 0) volumeSlider.value = 8;
        music.volume = Number(volumeSlider?.value || 8) / 100;
        try { await music.play(); } catch {}
        soundBtn.textContent = "🔊";
      } else {
        music.muted = true;
        soundBtn.textContent = "🔇";
      }
    });
  }
}
