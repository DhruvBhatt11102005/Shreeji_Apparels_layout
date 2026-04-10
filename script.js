// ===== PAGE LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 300);
});
// Failsafe: never keep loader stuck if something else fails.
setTimeout(() => {
  const loader = document.getElementById("loader");
  if (loader) loader.classList.add("hidden");
}, 1200);

// ===== TYPEWRITER =====
const phrases = ["Crafting Premium\nSocks Since Decades"];
const el = document.getElementById("typewriter");
let charIndex = 0;
function type() {
  const text = phrases[0];
  if (charIndex < text.length) {
    const char = text[charIndex];
    if (char === "\n") el.innerHTML += "<br/>";
    else el.innerHTML += char;
    charIndex++;
    setTimeout(type, charIndex < 9 ? 80 : 55);
  }
}
setTimeout(type, 1800);

// ===== HERO SLIDESHOW =====
const slides = document.querySelectorAll(".hero-slide");
let current = 0;
setInterval(() => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 4500);

// ===== CUSTOM CURSOR =====
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");
const isTouch = window.matchMedia("(pointer: coarse)").matches;

if (!isTouch && cursorDot && cursorRing) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll("a, button, .btn, .gallery-item img, .cat-main-img");
  hoverTargets.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      cursorRing.style.transform = "translate(-50%,-50%) scale(1.4)";
      cursorRing.style.borderColor = "rgba(26,58,92,0.55)";
    });
    item.addEventListener("mouseleave", () => {
      cursorRing.style.transform = "translate(-50%,-50%) scale(1)";
      cursorRing.style.borderColor = "rgba(26,58,92,0.25)";
    });
  });
} else {
  document.documentElement.style.cursor = "auto";
  document.querySelectorAll("a, .btn, .gallery-item, .lightbox-close").forEach((item) => {
    item.style.cursor = "pointer";
  });
  if (cursorDot) cursorDot.style.display = "none";
  if (cursorRing) cursorRing.style.display = "none";
}

// ===== IMAGE TILT =====
document.querySelectorAll(".cat-main-img").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(800px) rotateY(0) rotateX(0) scale(1)";
  });
});

// ===== MOBILE NAV =====
const hamburger = document.getElementById("hamburger");
const nav = document.querySelector(".nav");
if (hamburger && nav) {
  hamburger.addEventListener("click", () => nav.classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => nav.classList.remove("open")));
}

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const msg = document.getElementById("form-success");
  msg.style.display = "block";
  e.target.reset();
  setTimeout(() => { msg.style.display = "none"; }, 5000);
}
window.handleSubmit = handleSubmit;

const interestSelect = document.querySelector(".contact-form select");
if (interestSelect) {
  interestSelect.addEventListener("change", () => interestSelect.classList.toggle("has-value", !!interestSelect.value));
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section-header, .about-text, .cat-info, .why-card, .contact-info, .contact-form, .gallery-item").forEach((node) => {
  node.classList.add("reveal");
  revealObserver.observe(node);
});
document.querySelectorAll(".about-img, .cat-main-img").forEach((node, i) => {
  node.classList.add(i % 2 === 0 ? "reveal-left" : "reveal-right");
  revealObserver.observe(node);
});
document.querySelectorAll(".media-video-wrap").forEach((node) => {
  node.classList.add("reveal");
  revealObserver.observe(node);
});
document.querySelectorAll(".media-photo-wrap").forEach((node) => {
  node.classList.add("reveal");
  revealObserver.observe(node);
});

// ===== COUNTER =====
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const node = entry.target;
      const target = parseInt(node.dataset.target, 10);
      const step = target / (1800 / 16);
      let count = 0;
      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          node.textContent = `${target}+`;
          clearInterval(timer);
          node.classList.add("stat-pop");
          node.addEventListener("animationend", () => node.classList.remove("stat-pop"), { once: true });
        } else {
          node.textContent = `${Math.floor(count)}+`;
        }
      }, 16);
      counterObserver.unobserve(node);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll(".counter").forEach((node) => counterObserver.observe(node));

// ===== LIGHTBOX =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".gallery-item img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
  img.addEventListener("error", () => {
    const currentSrc = img.getAttribute("src") || "";
    if (!currentSrc.startsWith("socks/")) return;
    if (img.dataset.errorFixed === "1") {
      img.src = "socks/i_m_1.jpg";
      return;
    }
    // Try common shared-host path mismatches first.
    let fixed = currentSrc.replace("socks/I_", "socks/i_");
    if (fixed.endsWith(".jpg")) fixed = fixed.replace(/\.jpg$/, ".jpeg");
    else if (fixed.endsWith(".jpeg")) fixed = fixed.replace(/\.jpeg$/, ".jpg");
    img.dataset.errorFixed = "1";
    img.src = fixed;
  });
});
function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}
if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightbox) {
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
}
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

// ===== TRUSTBAR STAGGER =====
const trustItems = document.querySelectorAll(".trust-item");
const trustObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll(".trust-item");
      items.forEach((item, i) => {
        setTimeout(() => item.classList.add("trust-visible"), i * 120);
      });
      trustObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
const trustbar = document.querySelector(".trustbar-inner");
if (trustbar) trustObserver.observe(trustbar);

// ===== SMOOTH SECTION BG TRANSITION =====
const sections = document.querySelectorAll("section[id], .cat-section");
const sectionBgObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const bg = window.getComputedStyle(entry.target).backgroundColor;
      document.body.style.transition = "background-color 0.6s ease";
      document.body.style.backgroundColor = bg !== "rgba(0, 0, 0, 0)" ? bg : "";
    }
  });
}, { threshold: 0.4 });
sections.forEach((s) => sectionBgObserver.observe(s));

// ===== HEADER SHADOW =====
const headerEl = document.querySelector(".header");
function updateHeaderState() {
  if (!headerEl) return;
  headerEl.classList.toggle("scrolled", window.scrollY > 10);
}
updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

// ===== SCROLL PROGRESS =====
const scrollProgress = document.getElementById("scroll-progress");
function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
}
updateScrollProgress();
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);

// ===== BACK TO TOP =====
const backToTop = document.getElementById("back-to-top");
function updateBackToTop() {
  if (!backToTop) return;
  backToTop.classList.toggle("visible", window.scrollY > 600);
}
updateBackToTop();
window.addEventListener("scroll", updateBackToTop, { passive: true });
if (backToTop) {
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
