// Web Green sample interaction layer. No framework or runtime service required.
const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
if (toggle && mobileNav) {
  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
}

// Local-only demo forms: validate, explain that nothing is submitted, and do not persist data.
document.querySelectorAll('[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = form.querySelector('.form-status');
    if (status) status.textContent = 'Thank you. This demonstration form is working locally, but no information has been sent or stored.';
    form.reset();
  });
});

// Category filters (menu, properties, programmes).
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const group = button.closest('.filter-bar');
    if (group) group.querySelectorAll('[data-filter]').forEach((other) => other.classList.toggle('is-active', other === button));
    const value = button.dataset.filter;
    const cards = document.querySelectorAll('[data-category]');
    cards.forEach((card) => {
      const category = card.dataset.category;
      card.classList.toggle('is-hidden', value !== 'all' && category !== value && category !== value.replace(/s$/, ''));
    });
  });
});

// Accessible image lightbox.
const galleryButtons = [...document.querySelectorAll('[data-gallery-image]')];
if (galleryButtons.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image viewer');
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image">CLOSE ×</button><img alt="">';
  document.body.appendChild(lightbox);
  const photo = lightbox.querySelector('img');
  const close = () => { lightbox.classList.remove('open'); photo.src = ''; };
  galleryButtons.forEach((button) => button.addEventListener('click', () => {
    photo.src = button.dataset.galleryImage;
    photo.alt = button.dataset.galleryAlt || 'Gallery image';
    lightbox.classList.add('open');
    lightbox.querySelector('button').focus();
  }));
  lightbox.querySelector('button').addEventListener('click', close);
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
}

// Mark the current section in navigation and prevent choosing past demo dates.
const currentFile = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.desktop-nav a, .mobile-nav a').forEach((link) => {
  if (link.getAttribute('href') === currentFile) link.setAttribute('aria-current', 'page');
});
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelectorAll('input[type="date"]').forEach((input) => { input.min = localToday; });
// Set a footer year without hard-coding it into every HTML file.
document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
