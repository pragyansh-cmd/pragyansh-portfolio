// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    menuToggle.textContent =
      navLinks.classList.contains('active') ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.textContent = '☰';
    });
  });
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(event) {
    const target = document.querySelector(
      this.getAttribute('href')
    );

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Reveal animations
const revealElements = document.querySelectorAll(
  '.section, .project-card, .skill-card, .contact-section'
);

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add('visible');
  });
}

// Dynamic copyright year
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Small interactive hover glow
const glow = document.querySelector('.cursor-glow');

if (glow && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', event => {
    glow.style.left = `${event.clientX - 175}px`;
    glow.style.top = `${event.clientY - 175}px`;
    glow.style.right = 'auto';
  });
}

// Welcome message
console.log(
  '%cWelcome to Pragyansh Gaur Portfolio!',
  'color: #a78bfa; font-size: 18px; font-weight: bold;'
);
