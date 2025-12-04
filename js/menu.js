const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');
const ctaContainer = document.querySelector('.cta-container');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('active');
  ctaContainer.classList.toggle('active');
});

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
    ctaContainer.classList.remove('active');
  });
});
