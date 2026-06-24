// Constructora Forestal Chiloé — prototipo
// Menú móvil
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Despliegue de ficha técnica (puede haber uno por página de modelo)
  document.querySelectorAll('[data-ft-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var label = btn.querySelector('[data-ft-label]');
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (panel) panel.hidden = open;
      if (label) label.textContent = open ? 'Ver ficha técnica completa' : 'Ocultar ficha técnica';
    });
  });
});
