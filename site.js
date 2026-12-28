// Tabby website: small interactions only. The demo runs in an iframe from newtab.html.
(function () {
  // Header gets a soft glass background after the page scrolls.
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const setMenu = open => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
  document.addEventListener('click', event => {
    if (links.classList.contains('open') && !event.target.closest('.nav')) setMenu(false);
  });

  // Water background gallery.
  const styles = {
    text: { name: 'Text Waves', note: 'Your word, drawn in waves', alt: 'Tabby new tab with the Text Waves background' },
    photo: { name: 'Your Photo or Video', note: 'Your own wallpaper, moving with water', alt: 'Tabby new tab with your own photo as the wallpaper' },
    bends: { name: 'Color Bends', note: 'Wide ribbons of light', alt: 'Tabby new tab with the Color Bends background' },
    flux: { name: 'Flux Lines', note: 'Thin lines of light', alt: 'Tabby new tab with the Flux Lines background' },
    pixels: { name: 'Pixel Blast', note: 'A field of glowing dots', alt: 'Tabby new tab with the Pixel Blast background' }
  };
  const tabs = Array.from(document.querySelectorAll('.water-tab'));
  const preview = document.getElementById('waterPreview');
  const nameEl = document.getElementById('waterName');
  const noteEl = document.getElementById('waterNote');
  const showStyle = key => {
    const style = styles[key];
    if (!style) return;
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.style === key)));
    preview.src = `assets/shots/${key}.webp`;
    preview.alt = style.alt;
    nameEl.textContent = style.name;
    noteEl.textContent = style.note;
  };
  tabs.forEach(tab => tab.addEventListener('click', () => showStyle(tab.dataset.style)));

  // Preload the other shots after the page is idle, so switching feels instant.
  const warm = () => Object.keys(styles).forEach(key => { const img = new Image(); img.src = `assets/shots/${key}.webp`; });
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 3000 });
  else window.addEventListener('load', warm, { once: true });

  // Smooth entrance: content fades in, unblurs and lifts up as it enters the screen.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const targets = [];
    document.querySelectorAll('.hero-copy > *, .showcase').forEach((el, i) => targets.push({ el, delay: Math.min(i, 4) * 90 }));
    document.querySelectorAll('main > section:not(.hero) > .wrap > *, .site-footer .wrap > *').forEach((el, i) => targets.push({ el, delay: Math.min(i, 4) * 70 }));
    targets.forEach(({ el, delay }) => {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', delay + 'ms');
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(({ el }) => observer.observe(el));
  }
})();
