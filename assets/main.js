// Navigation remains visible when JavaScript is unavailable.
const toggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
const mobile = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}
function syncNavigation() {
  toggle.hidden = !mobile.matches;
  navigation.classList.toggle('is-collapsible', mobile.matches);
  setMenu(false);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
mobile.addEventListener('change', syncNavigation);
syncNavigation();
document.getElementById('year').textContent = new Date().getFullYear();
