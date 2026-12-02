/* Страница кейса /work/<slug>/: разметку собирает tools/build.js, здесь только поведение. */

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

  document.querySelectorAll('img[data-fallback]').forEach(attachPhotoFallback);

  // ячейка галереи повторяет пропорции загруженного кадра (на мобильном это mobile-версия), без полей вокруг фото
  document.querySelectorAll('#projectGallery img').forEach((img) => {
    const fit = () => { img.closest('figure').style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`; };
    // load слушаем всегда: при повороте экрана <picture> переключает кадр на mobile-версию и обратно
    img.addEventListener('load', fit);
    if (img.complete && img.naturalWidth) fit();
  });

  bindCopyButton(document.getElementById('contactActions'), C.contact);

  if (!window.gsap || !window.ScrollTrigger) {
    showWithoutMotion();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (prefersReducedMotion) gsap.globalTimeline.timeScale(50);

  if (!prefersReducedMotion && window.Lenis) {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // ---- entrance: grid draws in, title wipes up, meta fades ----
  const gridSpans = document.querySelectorAll('#projectGrid span');
  const titleWords = document.querySelectorAll('.project-hero__title span');
  gsap.set(gridSpans, { scaleY: 0 });
  gsap.set(titleWords, { yPercent: 110 });
  gsap.timeline()
    .to(gridSpans, { scaleY: 1, duration: 0.5, ease: 'power2.out', stagger: 0.025 })
    .to(titleWords, { yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06 }, '-=0.25')
    .fromTo('#projectCover', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.8, ease: 'power3.out' }, '-=0.45')
    .fromTo('.project-hero__back', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0);

  // ---- custom cursor ----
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

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 85%',
    onEnter: (batch) => batch.forEach((el) => el.classList.add('is-visible')),
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
});
