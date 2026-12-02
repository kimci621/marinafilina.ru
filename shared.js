/* Общие куски для главной и страницы кейса: кнопка «Скопировать» и запасной показ без анимаций. */
window.SITE_SHARED = {
  bindCopyButton(root, c) {
    const btn = root.querySelector('.contact__copy');
    let timer;
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(c.email).then(() => {
        btn.textContent = c.copiedLabel;
        clearTimeout(timer);
        timer = setTimeout(() => { btn.textContent = c.copyLabel; }, 2000);
      }, () => { location.href = `mailto:${c.email}`; });
    });
  },

  // GSAP/Lenis с CDN не пришли: убираем прелоадер, курсор и показываем все reveal-блоки
  showWithoutMotion() {
    ['preloader', 'cursorV', 'cursorH', 'cursorLabel'].forEach((id) => document.getElementById(id)?.remove());
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  },
};
