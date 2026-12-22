// Chargé dans le <head>, avant l'affichage : applique le thème (clair ou sombre)
// et la palette du mode clair, pour éviter un flash de couleurs.
// Palette du mode clair : « couleurs » (abricot et bleu nuit, par défaut) ou « blanc » (l'ancienne version).
// Pour revoir l'ancienne version : ajouter ?palette=blanc à l'adresse. Pour revenir : ?palette=couleurs.
(function () {
  var root = document.documentElement;
  var theme = null;
  var palette = null;
  try { theme = localStorage.getItem('ambrisme-theme'); } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', theme);

  try {
    var asked = new URLSearchParams(window.location.search).get('palette');
    if (asked === 'blanc' || asked === 'couleurs') localStorage.setItem('ambrisme-palette', asked);
    palette = localStorage.getItem('ambrisme-palette');
  } catch (e) {}
  if (palette === 'blanc') root.setAttribute('data-palette', 'blanc');
})();
