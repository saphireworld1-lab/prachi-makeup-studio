const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const topButton = document.querySelector('.to-top');

if (topButton) {
  window.addEventListener('scroll', () => {
    topButton.classList.toggle('show', window.scrollY > 500);
  });

  topButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// Website configuration
const cfg = window.SITE_CONFIG || {};

const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el && value) {
    el.textContent = value;
  }
};

setText('hero-description', cfg.heroDescription);
setText('about-text-1', cfg.aboutText1);
setText('about-text-2', cfg.aboutText2);
setText('contact-lead', cfg.contactLead);
setText('studio-location', cfg.location);
setText('appointment-text', cfg.appointmentText);
setText('studio-hours', cfg.hours);
setText('review-text', cfg.reviewText);

// Studio name
if (cfg.studioName) {
  document.querySelectorAll('.brand-name').forEach(el => {
    const small = el.querySelector('small');
    el.childNodes[0].textContent =
      cfg.studioName.toUpperCase() + ' ';
    if (small) {
      small.textContent = 'MAKE UP ARTIST';
    }
  });
}

// Tagline
if (cfg.tagline) {
  document.querySelectorAll('.footer>p').forEach(el => {
    el.textContent = cfg.tagline;
  });
}

// Google Maps
const map = document.getElementById('map-link');

if (map && cfg.mapLink) {
  map.href = cfg.mapLink;
}

// Instagram links
const instaAnchors = [
  ...document.querySelectorAll('a[href*="instagram.com/"]')
];

const insta1 = cfg.instagram1 ||
  'https://www.instagram.com/glam_by_prachi_07/';

const insta2 = cfg.instagram2 ||
  'https://www.instagram.com/prachi_makeup_studio07/';

instaAnchors.forEach(a => {
  if (a.textContent.includes('prachi_makeup_studio07')) {
    a.href = insta2;
  } else if (
    a.textContent.includes('glam_by_prachi_07') ||
    a.textContent.includes('Instagram 1')
  ) {
    a.href = insta1;
  }
});

// Services
if (cfg.services && cfg.services.length) {
  document.querySelectorAll('.service-card').forEach((card, i) => {
    const item = cfg.services[i];

    if (!item) return;

    const h = card.querySelector('h3');
    const p = card.querySelector('p');

    if (h) h.textContent = item.name;
    if (p) p.textContent = item.description;
  });
}
