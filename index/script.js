document.addEventListener("DOMContentLoaded", () => {
  // ================= FORCE LOADING STATE =================
  document.body.classList.add("loading");

  const letters = document.querySelectorAll(".char");
  const subtitle = document.querySelector(".subtitle");
  const loader = document.getElementById("loader");

  // ================= LOADER LETTER ANIMATION =================
  letters.forEach((letter, index) => {
    setTimeout(() => {
      letter.classList.add("show");
    }, index * 250);
  });

  setTimeout(() => {
    subtitle.classList.add("show");
  }, 1600);

  setTimeout(() => {
    loader.style.opacity = "0";
  }, 3200);

  setTimeout(() => {
    loader.remove();
    document.body.classList.remove("loading"); // 🔥 NAVBAR COMES BACK HERE
  }, 4200);

  // ================= SCROLL TO TOP =================
  const homeLogo = document.getElementById("homeLogo");
  if (homeLogo) {
    homeLogo.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ================= TYPING EFFECT =================
  const words = [
    "Script Writer",
    "Developer",
    "YouTuber",
    "Video Editor",
    "Coder"
  ];

  const typingEl = document.getElementById("typing");
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      charIndex++;
    } else {
      charIndex--;
    }

    typingEl.innerHTML =
      currentWord.substring(0, charIndex) +
      '<span class="cursor">|</span>';

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = 1400;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
});

// ================= SCROLL REVEAL =================
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);

// run once after loader
setTimeout(() => {
  revealOnScroll();
}, 4200);

// ================= IMAGE REVEAL =================
const imageReveal = document.querySelector(".image-reveal");
if (imageReveal) {
  setTimeout(() => {
    imageReveal.classList.add("show");
  }, 4400);
}
// ===== THEME TOGGLE LOGIC =====
    // ================= THEME TOGGLE =================
  const themeToggle = document.getElementById("themeToggle");

  if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.body.classList.add("light");
      themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light");

      const isLight = document.body.classList.contains("light");
      localStorage.setItem("theme", isLight ? "light" : "dark");
      themeToggle.textContent = isLight ? "☀️" : "🌙";
    });
  }
