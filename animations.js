/* Animations du site : apparition au défilement + compteurs. Aucun contenu n'est masqué sans JavaScript. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SEL = [
    '.domaine-imgs img', '.galerie-item', '.pico-list > *', '.gites-home-caps > *',
    '.gite-row > *',
    '.resto-pillar', '.resto-groups',
    '.act-card', '.sej-card',
    '.ev-occ', '.ev-stats > *', '.ev-cols > *'
  ];
  var seen = [], counts = new Map();
  SEL.forEach(function (s) {
    document.querySelectorAll(s).forEach(function (el) {
      if (seen.indexOf(el) > -1) return;
      seen.push(el);
      var p = el.parentNode, n = counts.get(p) || 0;
      counts.set(p, n + 1);
      el.style.setProperty('--d', (Math.min(n, 5) * 0.12) + 's');
      el.classList.add('rv');
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.classList.add('in');
      // une fois l'effet terminé, on rend l'élément à ses styles normaux (survols, etc.)
      setTimeout(function () { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, 2200);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  seen.forEach(function (el) { io.observe(el); });

  // Compteurs (chiffres du bloc gîtes de l'accueil) : le texte final reste dans le HTML
  var nums = document.querySelectorAll('.gites-home-caps .ghc-num');
  if (nums.length) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; co.unobserve(e.target);
        var el = e.target, fin = el.textContent.trim();
        if (!/^\d+$/.test(fin)) return;
        var end = parseInt(fin, 10), t0 = performance.now();
        (function tick(now) {
          var p = Math.min((now - t0) / 1400, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick); else el.textContent = fin;
        })(t0);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { co.observe(n); });
  }
})();
