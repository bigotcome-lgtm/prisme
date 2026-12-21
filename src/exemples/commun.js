// Commun aux sites d'exemple : rien n'est envoyé ni appelé, chaque bouton explique ce qu'il ferait.
(function () {
  if (new URLSearchParams(location.search).has('apercu')) document.documentElement.classList.add('is-preview');

  var toast = document.querySelector('.ex-toast');
  var timer;
  function say(text) {
    toast.textContent = text;
    toast.classList.add('is-open');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('is-open'); }, 5000);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-demo]');
    if (el) say(el.dataset.demo);
  });
  document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      say(form.dataset.sent);
    });
  });

  // Nombre de couverts (restaurant)
  document.querySelectorAll('[data-step]').forEach(function (button) {
    button.addEventListener('click', function () {
      var out = document.getElementById('couverts');
      var n = Math.min(12, Math.max(1, Number(out.textContent) + Number(button.dataset.step)));
      out.textContent = n;
    });
  });
})();
