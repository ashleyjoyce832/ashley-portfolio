// Mobile nav + dropdowns
(function () {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('.nav-drop-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const item = btn.closest('.nav-item');
      const open = !item.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach((i) => i.classList.remove('open'));
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-item.open').forEach((i) => i.classList.remove('open'));
    }
  });
  if (links) {
    links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      links.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }));
  }
})();

// Open the dropdown unit a link points to (internships.html#jo-agency etc.)
(function () {
  function openFromHash() {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') {
      el.open = true;
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }
  window.addEventListener('hashchange', openFromHash);
  window.addEventListener('load', openFromHash);
})();

// Pause videos inside a unit when it is closed
document.querySelectorAll('details.unit').forEach((d) => {
  d.addEventListener('toggle', () => {
    if (!d.open) d.querySelectorAll('video').forEach((v) => v.pause());
    else d.querySelectorAll('.carousel').forEach((c) => c.dispatchEvent(new Event('sync')));
  });
});

// Carousels
document.querySelectorAll('.carousel').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const prev = carousel.querySelector('.carousel-btn-prev');
  const next = carousel.querySelector('.carousel-btn-next');
  if (!track) return;
  const step = () => {
    const item = track.querySelector('.carousel-item');
    return item ? (item.getBoundingClientRect().width + 18) * 2 : 400;
  };
  if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  const sync = () => carousel.classList.toggle('is-static', track.scrollWidth <= track.clientWidth + 2);
  sync();
  carousel.addEventListener('sync', sync);
  window.addEventListener('resize', sync);
  setTimeout(sync, 400);
});

// Hero scrapbook: once each polaroid is placed and taped, give it a slow idle drift
(function () {
  const scraps = Array.from(document.querySelectorAll('.scrapbook .scrap'));
  if (!scraps.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scraps.forEach((scrap, i) => {
    setTimeout(() => {
      scrap.style.setProperty('--float-dur', (6.5 + Math.random() * 3).toFixed(2) + 's');
      scrap.style.setProperty('--float-delay', (Math.random() * 1.5).toFixed(2) + 's');
      scrap.classList.add('is-floating');
    }, (0.2 + i * 0.3 + 1.1) * 1000); // after it is placed and taped
  });
})();

// Phone carousel (Chi Omega posts)
document.querySelectorAll('[data-phone-carousel]').forEach((root) => {
  const slides = Array.from(root.querySelectorAll('.phone-slide'));
  const caption = root.querySelector('.phone-caption');
  const dotWrap = root.querySelector('.phone-dots');
  if (!slides.length) return;
  let index = 0;
  const dots = slides.map((_, i) => {
    const d = document.createElement('button');
    d.className = 'phone-dot';
    d.type = 'button';
    d.setAttribute('aria-label', 'Post ' + (i + 1));
    d.addEventListener('click', () => show(i));
    if (dotWrap) dotWrap.appendChild(d);
    return d;
  });
  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === index));
    dots.forEach((d, n) => d.classList.toggle('is-active', n === index));
    if (caption) caption.innerHTML = slides[index].getAttribute('data-caption') || '';
  }
  const prev = root.querySelector('.phone-prev');
  const next = root.querySelector('.phone-next');
  if (prev) prev.addEventListener('click', () => show(index - 1));
  if (next) next.addEventListener('click', () => show(index + 1));
  show(0);
});

// Lightbox for work images
(function () {
  const imgs = document.querySelectorAll('.zoom img');
  if (!imgs.length) return;
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  const big = box.querySelector('img');
  const close = () => box.classList.remove('open');
  imgs.forEach((img) => {
    img.classList.add('zoomable');
    img.addEventListener('click', () => { big.src = img.currentSrc || img.src; big.alt = img.alt; box.classList.add('open'); });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();

// Typewriter on the home hero name
(function () {
  const el = document.getElementById('heroName');
  if (!el) return;
  const text = el.getAttribute('data-text') || el.textContent;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  let i = 0;
  (function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      i++;
      setTimeout(type, 90);
    } else {
      setTimeout(() => cursor.remove(), 1400);
    }
  })();
})();

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
