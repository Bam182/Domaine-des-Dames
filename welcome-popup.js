/* Pop-up d'accueil (accueil + gîtes). Pour le retirer : mettre ACTIVE à false, ou supprimer la balise <script> des pages. */
(function () {
  var ACTIVE = true;
  if (!ACTIVE) return;

  var T = {
    fr: { t: "Bienvenue au domaine",
          p: ["Le domaine change de propriétaire et prépare sa réouverture après des travaux de modernisation. Vous pouvez dès à présent réserver votre hébergement pour votre prochain séjour.",
              "Les photos actuellement présentées sur le site ne reflètent pas encore les lieux tels qu’ils seront à votre arrivée. Après les travaux, les hébergements seront modernisés et améliorés. De nouvelles photos seront bientôt publiées.",
              "Nous avons hâte de vous accueillir et de vous faire découvrir le domaine !"],
          b: "OK" },
    en: { t: "Welcome to the estate",
          p: ["The estate is changing hands and getting ready to reopen after modernisation works. You can already book your accommodation for your next stay.",
              "The photos currently shown on the website do not yet reflect the places as they will be when you arrive. After the works, the accommodation will be modernised and improved. New photos will be published soon.",
              "We can’t wait to welcome you and show you around the estate!"],
          b: "OK" },
    nl: { t: "Welkom op het domein",
          p: ["Het domein heeft een nieuwe eigenaar en bereidt zich voor op de heropening na moderniseringswerken. U kunt nu al uw accommodatie boeken voor uw volgende verblijf.",
              "De foto’s die momenteel op de website staan, geven de plekken nog niet weer zoals ze bij uw aankomst zullen zijn. Na de werken worden de accommodaties gemoderniseerd en verbeterd. Binnenkort worden nieuwe foto’s gepubliceerd.",
              "Wij kijken ernaar uit u te verwelkomen en u het domein te laten ontdekken!"],
          b: "OK" }
  };
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  var c = T[lang] || T.fr;

  var KEY = 'dd-welcome-seen';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '.dd-pop-ov{position:fixed;inset:0;z-index:10000;background:rgba(20,12,4,.62);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;transition:opacity .5s ease}' +
    '.dd-pop-ov.on{opacity:1}' +
    '.dd-pop{background:#f7ece0;max-width:560px;width:100%;max-height:calc(100vh - 40px);overflow:auto;border-radius:3px;box-shadow:0 24px 70px rgba(0,0,0,.45);text-align:center;transform:translateY(18px) scale(.98);transition:transform .6s cubic-bezier(.2,.7,.2,1);border-top:6px solid #5a1228}' +
    '.dd-pop-ov.on .dd-pop{transform:none}' +
    '.dd-pop-in{padding:38px 40px 34px}' +
    '.dd-pop h2{font-family:"Playfair Display",serif;font-weight:400;font-size:clamp(26px,5vw,34px);color:#5a1228;margin:0 0 18px;line-height:1.15}' +
    '.dd-pop p{font-family:"Jost",sans-serif;font-size:16px;line-height:1.7;color:#2e1a0e;margin:0 0 14px}' +
    '.dd-pop p:last-of-type{font-family:"Playfair Display",serif;font-style:italic;font-size:18px;color:#5a1228;margin-bottom:24px}' +
    '.dd-pop button{font-family:"Jost",sans-serif;background:#5a1228;color:#fff;border:0;padding:14px 56px;font-size:14px;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;border-radius:2px;transition:background .25s}' +
    '.dd-pop button:hover,.dd-pop button:focus-visible{background:#3d0b1b;outline:2px solid #c9a96e;outline-offset:3px}' +
    '@media(max-width:600px){.dd-pop-in{padding:30px 22px 26px}.dd-pop p{font-size:15px}}' +
    '@media(prefers-reduced-motion:reduce){.dd-pop-ov,.dd-pop{transition:none}}';
  document.head.appendChild(css);

  function build() {
    var ov = document.createElement('div');
    ov.className = 'dd-pop-ov';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-labelledby', 'dd-pop-t');
    var inner = '<div class="dd-pop"><div class="dd-pop-in"><h2 id="dd-pop-t"></h2>';
    c.p.forEach(function () { inner += '<p></p>'; });
    inner += '<button type="button"></button></div></div>';
    ov.innerHTML = inner;
    ov.querySelector('h2').textContent = c.t;
    var ps = ov.querySelectorAll('p');
    c.p.forEach(function (txt, i) { ps[i].textContent = txt; });
    var btn = ov.querySelector('button');
    btn.textContent = c.b;

    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('on'); btn.focus(); });

    btn.addEventListener('click', function () {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      ov.classList.remove('on');
      document.documentElement.style.overflow = prevOverflow;
      setTimeout(function () { ov.remove(); }, 500);
    });
    // le focus reste sur le bouton tant que la fenêtre est ouverte
    ov.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); btn.focus(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
