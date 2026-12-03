// Initialize scroll animations when the library is available.
if (typeof AOS !== 'undefined') {
  AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 70 });
}

const header = document.getElementById('header');
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const sections = document.querySelectorAll('main section[id]');
const navigationAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function updateHeader() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 24);
}

function updateActiveNavigation() {
  const scrollPosition = window.scrollY + 140;
  let activeId = '';

  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
      activeId = section.id;
    }
  });

  navigationAnchors.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', isActive);
  });
}

function closeMenu() {
  navLinks?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation menu');
  menuToggle?.querySelector('i')?.classList.replace('bi-x-lg', 'bi-list');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  const icon = menuToggle.querySelector('i');
  if (icon) icon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
});

navigationAnchors.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('click', (event) => {
  if (navLinks?.classList.contains('open') && !navLinks.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
});
window.addEventListener('scroll', () => {
  updateHeader();
  updateActiveNavigation();
}, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeMenu();
});

document.getElementById('currentYear').textContent = new Date().getFullYear();
updateHeader();
updateActiveNavigation();
