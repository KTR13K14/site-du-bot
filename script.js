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
const musicToggle = document.getElementById("musicToggle");

if (music && musicToggle) {
  music.volume = 0.08; // très bas
  musicToggle.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicToggle.classList.add("active");
        musicToggle.innerHTML = "♫ <span>Musique ON</span>";
      } catch {
        musicToggle.innerHTML = "♫ <span>Clique pour lancer</span>";
      }
    } else {
      music.pause();
      musicToggle.classList.remove("active");
      musicToggle.innerHTML = "♫ <span>Musique</span>";
    }
  });
}
