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

// Prepare a WhatsApp conversation without sending or storing the form data here.
for (const form of document.querySelectorAll('.diagnostic-form')) {
  const fields = form.elements;
  const result = form.closest('.form-card').querySelector('.form-result');
  const next = result.querySelector('a');
  form.hidden = false;

  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    result.hidden = true;
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = fields.nome.value.trim();
    let phone = fields.telefone.value.replace(/\D/g, '');
    const company = fields.empresa.value.trim();

    if (phone.startsWith('55') && (phone.length === 12 || phone.length === 13)) {
      phone = phone.slice(2);
    }

    fields.nome.setCustomValidity(name.length < 2 ? 'Informe seu nome.' : '');
    fields.telefone.setCustomValidity(/^[1-9]{2}\d{8,9}$/.test(phone) ? '' : 'Informe um WhatsApp válido com DDD.');
    if (!form.reportValidity()) return;

    const identification = company ? `${name}, da empresa ${company}` : name;
    const message = `Olá! Meu nome é ${identification}. Gostaria de agendar meu diagnóstico empresarial gratuito. Meu WhatsApp é +55 ${phone}.`;
    next.href = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(message)}`;
    result.hidden = false;
    window.open(next.href, '_blank', 'noopener,noreferrer');
  });
}

// Load the external player only after a visitor chooses to watch a video.
const dialog = document.getElementById('video-dialog');

if (dialog && typeof dialog.showModal === 'function') {
  const title = dialog.querySelector('h2');
  const player = dialog.querySelector('.video-player');
  const watchOnYouTube = dialog.querySelector('a');
  let trigger;

  for (const link of document.querySelectorAll('[data-video]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      title.textContent = link.dataset.videoTitle;
      watchOnYouTube.href = link.href;

      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
      frame.title = title.textContent;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      player.replaceChildren(frame);
      dialog.showModal();
    });
  }

  dialog.addEventListener('close', () => {
    player.replaceChildren();
    trigger?.focus();
  });
}
