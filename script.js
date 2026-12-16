const menuToggle = document.getElementById("menuToggle");
const sideNav = document.getElementById("sideNav");
const visitorClock = document.getElementById("visitorClock");
const year = document.getElementById("year");
const cursorGlow = document.getElementById("cursorGlow");
const loader = document.getElementById("loader");

// Mobile navigation
menuToggle?.addEventListener("click", () => {
  const isOpen = sideNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-link, .space-nav a").forEach(link => {
  link.addEventListener("click", () => {
    sideNav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Visitor's local clock
function updateClock() {
  if (!visitorClock) return;

  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  visitorClock.textContent = `LOCAL TIME — ${time}`;
}

updateClock();
setInterval(updateClock, 1000);

// Automatic copyright year
if (year) {
  year.textContent = new Date().getFullYear();
}

// Cursor glow
document.addEventListener("mousemove", event => {
  if (!cursorGlow) return;

  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

// Active navigation while scrolling
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${entry.target.id}`
      );
    });
  });
}, { threshold: 0.35 });

sections.forEach(section => sectionObserver.observe(section));

// Smooth reveal animations
const revealElements = document.querySelectorAll(
  ".section-heading, .project-card, .step, .values-grid article, .about-copy, .space-window"
);

revealElements.forEach(element => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(element => revealObserver.observe(element));

// Entrance loader
window.addEventListener("load", () => {
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("loader-hidden");
  }, 500);
});

// Respect reduced-motion preferences
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.style.scrollBehavior = "auto";
}
