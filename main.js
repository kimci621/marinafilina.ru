/* Awwwards-portfolio (Aicher/Ulm-system direction) — Марина Филина / WithArt.
   Разметка собирается заранее (tools/build.js), здесь только поведение поверх готового HTML.
   Grid-calibration preloader, Lenis+GSAP scroll, drafting-crosshair cursor, scroll reveals. */

document.addEventListener('DOMContentLoaded', () => {
  const C = window.SITE_CONTENT;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  const { bindCopyButton, showWithoutMotion } = window.SITE_SHARED;

  // картинка в HTML начинает грузиться до скрипта: ошибка могла уже случиться
  function attachPhotoFallback(img) {
    if (img.complete && !img.naturalWidth) { img.style.display = 'none'; return; }
    img.addEventListener('error', () => { img.style.display = 'none'; }, { once: true });
  }

  // ---- навигация: подсвечиваем раздел, который пересекает середину экрана ----
  function setupNavCurrent() {
    const links = document.querySelectorAll('#navLinks a:not(.nav__cta)');
    const linkFor = { work: '#work', about: '#about', terms: '#terms' };
    let current = null;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) current = e.target.id;
        else if (current === e.target.id) current = null;
      });
      links.forEach((a) => {
        if (current && a.getAttribute('href') === linkFor[current]) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    Object.keys(linkFor).forEach((id) => observer.observe(document.getElementById(id)));
  }

  // ---- hero: работы в первом экране, по очереди все проекты тем же пиксельным переходом ----
  function setupHeroReel() {
    const projects = C.work.projects;
    const reel = document.getElementById('heroReel');
    const box = reel.querySelector('.project-card__image');
    const img = reel.querySelector('img');
    attachPhotoFallback(img);
    const show = (i) => {
      const p = projects[i];
      reel.href = `/work/${p.slug}/`;
      box.className = `project-card__image project-card__image--${p.color}`;
      img.style.display = '';
      img.src = `/${p.covers[0]}`;
      img.alt = p.title;
      reel.querySelector('.hero__reel-index').textContent = `${p.index} / ${pad(projects.length)}`;
      reel.querySelector('b').textContent = p.title;
      reel.querySelector('p').textContent = p.subtitle;
    };
    setupCoverCycle(reel, projects.length, show);
  }

  function setupWork() {
    const grid = document.getElementById('workGrid');
    const projects = C.work.projects;
    grid.querySelectorAll('img[data-fallback]').forEach(attachPhotoFallback);
    grid.querySelectorAll('.project-card').forEach((card, i) => {
      const p = projects[i];
      if (!p) return;
      const img = card.querySelector('.project-card__photo');
      setupCoverCycle(card, p.covers.length, (k) => { img.src = `/${p.covers[k]}`; });
    });
  }

  // ---- project cards: cycle 3 covers every 5s with a right-to-left pixelation wipe, pausing on hover ----
  const PIXEL_COLS = 8;
  const PIXEL_ROWS = 5;

  // лёгкий тон фона проекта поверх белого — вместо нейтрального серого
  function tintWithWhite(rgb, ratio) {
    const [r, g, b] = rgb;
    const mix = (c) => Math.round(255 * (1 - ratio) + c * ratio);
    return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
  }

  // show(i) меняет содержимое кадра под пикселями: обложку на карточке или целый проект в hero
  function setupCoverCycle(card, count, show) {
    if (count < 2 || !window.gsap) return;
    const imageBox = card.querySelector('.project-card__image');

    const pixelate = document.createElement('div');
    pixelate.className = 'project-card__pixelate';
    for (let i = 0; i < PIXEL_ROWS * PIXEL_COLS; i++) pixelate.appendChild(document.createElement('span'));
    imageBox.appendChild(pixelate);
    const cells = pixelate.children;

    // тон берём из текущего фона: в hero он меняется вместе с проектом
    function paintCells() {
      const bg = getComputedStyle(imageBox).backgroundColor.match(/\d+/g).map(Number);
      [...cells].forEach((cell, i) => {
        const t = (i % PIXEL_COLS) / (PIXEL_COLS - 1);
        cell.style.background = tintWithWhite(bg, 0.3 + t * 0.15);
      });
    }

    let index = 0;
    let hovered = false;
    const schedule = () => { setTimeout(tick, 5000); };

    function tick() {
      if (hovered) { schedule(); return; }
      const next = (index + 1) % count;
      paintCells();
      gsap.timeline({ onComplete: schedule })
        .to(cells, {
          opacity: 0.92,
          duration: 0.5,
          ease: 'sine.inOut',
          stagger: { each: 0.035, from: 'end', grid: [PIXEL_ROWS, PIXEL_COLS], axis: 'x' },
        })
        .call(() => { show(next); index = next; })
        .to(cells, {
          opacity: 0,
          duration: 0.5,
          ease: 'sine.inOut',
          stagger: { each: 0.035, from: 'end', grid: [PIXEL_ROWS, PIXEL_COLS], axis: 'x' },
        });
    }

    card.addEventListener('mouseenter', () => { hovered = true; });
    card.addEventListener('mouseleave', () => { hovered = false; });
    schedule();
  }

  attachPhotoFallback(document.querySelector('.about__photo'));
  setupHeroReel();
  setupWork();
  bindCopyButton(document.getElementById('contactActions'), C.contact);
  setupNavCurrent();

  // CDN с GSAP/Lenis не загрузился: показываем контент без анимаций, а не пустой прелоадер
  if (!window.gsap || !window.ScrollTrigger) {
    showWithoutMotion();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (prefersReducedMotion) gsap.globalTimeline.timeScale(50);

  // ---- Lenis + GSAP ticker sync ----
  if (!prefersReducedMotion && window.Lenis) {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // ---- preloader: mark + thin fill line, no text ----
  const preloader = document.getElementById('preloader');
  document.getElementById('preloaderMark').innerHTML = window.BRAND_MARK_SVG;

  function revealHero() {
    gsap.to(preloader, {
      autoAlpha: 0,
      duration: 0.4,
      onComplete: () => {
        preloader.remove();
        animateHeroIn();
      },
    });
  }

  gsap.to('#preloaderFill', {
    width: '100%',
    duration: prefersReducedMotion ? 0.1 : 0.9,
    ease: 'power1.inOut',
    onComplete: revealHero,
  });

  // ---- hero: grid draws in column-by-column, then the headline wipes into place ----
  function animateHeroIn() {
    const gridSpans = document.querySelectorAll('#heroGrid span');
    const words = document.querySelectorAll('#heroTitle .word');
    gsap.set(gridSpans, { scaleY: 0 });
    gsap.set(words, { clipPath: 'inset(0 0 100% 0)' });

    gsap.timeline()
      .to(gridSpans, { scaleY: 1, duration: 0.5, ease: 'power2.out', stagger: 0.025 })
      .to(words, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power3.out', stagger: 0.06 }, '-=0.25')
      .fromTo('#heroReel', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.8, ease: 'power3.out' }, '-=0.45')
      .fromTo('.hero__sub, .hero__scroll',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
        '-=0.2'
      );
  }

  // ---- custom cursor: drafting crosshair with a live column/row readout ----
  if (hasFinePointer && !prefersReducedMotion) {
    const vLine = document.getElementById('cursorV');
    const hLine = document.getElementById('cursorH');
    const label = document.getElementById('cursorLabel');
    let hoverText = null;

    window.addEventListener('mousemove', (e) => {
      const { clientX: x, clientY: y } = e;
      document.body.classList.add('has-cursor');
      vLine.style.left = `${x}px`;
      hLine.style.top = `${y}px`;
      label.style.left = `${x + 14}px`;
      label.style.top = `${y + 14}px`;
      if (!hoverText) {
        const col = Math.min(12, Math.floor((x / innerWidth) * 12) + 1);
        const row = Math.floor(y / 48) + 1;
        label.textContent = `C${pad(col)} / R${pad(row)}`;
      }
    });

    document.querySelectorAll('[data-cursor-label]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        hoverText = el.dataset.cursorLabel;
        label.textContent = hoverText;
      });
      el.addEventListener('mouseleave', () => { hoverText = null; });
    });
  } else {
    document.getElementById('cursorV')?.remove();
    document.getElementById('cursorH')?.remove();
    document.getElementById('cursorLabel')?.remove();
  }

  // ---- scroll reveals (hero sub, eyebrows, work cards, process steps, contact) ----
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 85%',
    onEnter: (batch) => batch.forEach((el) => el.classList.add('is-visible')),
  });

  // ---- refresh after fonts/images settle ----
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
});
