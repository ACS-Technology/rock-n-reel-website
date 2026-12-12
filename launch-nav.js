const nav = document.querySelector('.main-nav');
const menu = document.querySelector('.menu');
const links = document.querySelector('#nav-links');
function toggleMenu(open, restoreFocus = false) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
  if (restoreFocus) menu.focus();
}
menu.hidden = false;
nav.dataset.enhanced = 'true';
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
links.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  const destination = event.target.getAttribute('href');
  toggleMenu(false);
  if (destination.startsWith('#')) {
    const target = document.querySelector(destination);
    if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
  }
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') toggleMenu(false, true);
});
window.matchMedia('(min-width: 761px)').addEventListener('change', () => toggleMenu(false));
