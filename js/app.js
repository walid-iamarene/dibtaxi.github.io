
function qs(selector, root = document) {
  return root.querySelector(selector);
}

function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function initMobileNav() {
  const toggle = qs('.nav-toggle');
  const nav = qs('#site-nav');

  if (!toggle || !nav) return;

  function setExpanded(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    nav.classList.toggle('is-open', isOpen);
  }

  setExpanded(false);

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setExpanded(!isOpen);
  });

  qsa('a', nav).forEach((link) => {
    link.addEventListener('click', () => setExpanded(false));
  });

  document.addEventListener('click', (e) => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (!isOpen) return;

    if (nav.contains(e.target) || toggle.contains(e.target)) return;
    setExpanded(false);
  });
}

function initSmoothScroll() {
  qsa('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = qs(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', href);
    });
  });
}

function encodeMailto(value) {
  return encodeURIComponent(value).replace(/%20/g, '+');
}

function initBookingForm() {
  const form = qs('#booking-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const datetime = String(data.get('datetime') || '').trim();
    const from = String(data.get('from') || '').trim();
    const to = String(data.get('to') || '').trim();
    const roundtrip = String(data.get('roundtrip') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !phone || !datetime || !from || !to || !roundtrip) {
      return;
    }

    const subject = `Demande transport médical - ${name}`;
    const body =
      `Bonjour,\n\n` +
      `Je souhaite réserver un transport médical.\n\n` +
      `Nom : ${name}\n` +
      `Téléphone : ${phone}\n` +
      `Date & heure : ${datetime}\n` +
      `Départ : ${from}\n` +
      `Destination : ${to}\n` +
      `Aller/retour : ${roundtrip}\n` +
      (message ? `\nInformations complémentaires :\n${message}\n` : '') +
      `\nMerci.`;

    const toEmail = 'contact@taxi-conventionne.fr';
    const mailto = `mailto:${toEmail}?subject=${encodeMailto(subject)}&body=${encodeMailto(body)}`;
    window.location.href = mailto;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initSmoothScroll();
  initBookingForm();
});
