// readthedocs-like small enhancements: active sidebar link and search filter.

const sideLinks = Array.from(document.querySelectorAll('.wy-menu-vertical a[href^="#"], .wy-menu-vertical a[href="index.html"]'));
const targets = sideLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateActiveLink() {
  const y = window.scrollY + 100;
  let current = targets[0];
  for (const section of targets) {
    if (section.offsetTop <= y) current = section;
  }
  sideLinks.forEach((link) => {
    link.classList.toggle('active', current && link.getAttribute('href') === '#' + current.id);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

const search = document.getElementById('search-input');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  sideLinks.forEach((link) => {
    const match = !query || link.textContent.toLowerCase().includes(query);
    link.parentElement.style.display = match ? '' : 'none';
  });
});

// mobile hamburger menu
const navToggle = document.getElementById('nav-toggle');
const navSide = document.getElementById('wy-nav-side');
let mask = document.querySelector('.wy-body-mask');
if (!mask) {
  mask = document.createElement('div');
  mask.className = 'wy-body-mask';
  document.body.appendChild(mask);
}

function setNav(open) {
  document.body.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
  setNav(!document.body.classList.contains('nav-open'));
});
mask.addEventListener('click', () => setNav(false));
navSide.addEventListener('click', (event) => {
  if (event.target.closest('a')) setNav(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setNav(false);
});
