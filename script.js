// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Reveal sections on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.section, .project-card, .hero-card').forEach(element => {
  element.classList.add('reveal');
  observer.observe(element);
});

// Current year in footer
const footer = document.querySelector('footer p');

if (footer) {
  footer.innerHTML = `© ${new Date().getFullYear()} Pragyansh Gaur. Built with passion.`;
}

// Console message
console.log('Welcome to Pragyansh Gaur Portfolio!');
