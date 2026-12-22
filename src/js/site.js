// Commun à toutes les pages : année du pied de page, en-tête au défilement,
// bouton clair / sombre et menu sur téléphone.
(function () {
  var root = document.documentElement;
  var header = document.querySelector('header.header');

  /* ---------- Année du pied de page ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- En-tête : un léger fond dès qu'on défile ---------- */

  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mode clair / sombre ---------- */

  var themeToggle = document.querySelector('.theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function updateThemeUi() {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (themeToggle) themeToggle.setAttribute('aria-label', dark ? 'Activer le mode clair' : 'Activer le mode sombre');
    // La barre du navigateur prend la couleur du fond de la page.
    if (themeColor) themeColor.setAttribute('content', getComputedStyle(document.body).backgroundColor);
  }

  function toggleTheme() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var apply = function () {
      // Tout bascule en même temps, sans que chaque élément change de couleur à son rythme.
      root.classList.add('theme-switching');
      root.setAttribute('data-theme', next);
      updateThemeUi();
    };
    try { localStorage.setItem('ambrisme-theme', next); } catch (e) { /* stockage indisponible */ }

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { root.classList.remove('theme-switching'); });
      });
      return;
    }
    // Fondu enchaîné entre l'ancien et le nouveau thème (durée réglée dans components.css).
    document.startViewTransition(apply).finished.finally(function () {
      root.classList.remove('theme-switching');
    });
  }

  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  updateThemeUi();

  /* ---------- Menu sur téléphone ---------- */

  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    // Un lien choisi : le menu se referme.
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    // Un clic ailleurs sur la page referme aussi le menu.
    document.addEventListener('click', function (e) {
      if (header.classList.contains('menu-open') && !header.contains(e.target)) setMenu(false);
    });
    window.matchMedia('(min-width: 1001px)').addEventListener('change', function (e) {
      if (e.matches) setMenu(false);
    });
  }
})();
