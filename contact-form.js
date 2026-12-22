/* Formulaire de contact : envoi par Web3Forms vers la boîte e-mail du domaine.
   1) Créer la clé gratuite sur https://web3forms.com avec l'adresse ledomainedesdames@orange.fr (elle arrive par e-mail)
   2) La coller ci-dessous à la place de VOTRE_CLE_WEB3FORMS */
(function () {
  var ACCESS_KEY = 'VOTRE_CLE_WEB3FORMS';

  var form = document.getElementById('contact-form');
  if (!form) return;
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  var M = {
    fr: { ok: 'Message envoyé ! Nous vous répondrons sous 24 h.', err: 'Envoi impossible pour le moment. Merci de nous appeler au 06 26 47 73 95.', wait: 'Envoi…' },
    en: { ok: 'Message sent! We will reply within 24 hours.', err: 'Unable to send right now. Please call us on +33 6 26 47 73 95.', wait: 'Sending…' },
    nl: { ok: 'Bericht verzonden! Wij antwoorden binnen 24 uur.', err: 'Verzenden is nu niet mogelijk. Bel ons op +33 6 26 47 73 95.', wait: 'Verzenden…' }
  };
  var m = M[lang] || M.fr;
  function say(txt) { if (typeof window.showNotif === 'function') window.showNotif(txt); else alert(txt); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var f = form.elements;
    if (f.botcheck && f.botcheck.checked) { form.reset(); return; }   // anti-spam : robot
    if (ACCESS_KEY.indexOf('VOTRE_') === 0) { say(m.err); return; }    // clé pas encore renseignée : on n'affiche jamais un faux succès
    var label = btn.textContent; btn.disabled = true; btn.textContent = m.wait;
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: 'Nouveau message depuis le site (' + lang.toUpperCase() + ')',
        from_name: 'Site Domaine des Dames',
        name: (f.firstname.value + ' ' + f.lastname.value).trim(),
        email: f.email.value,
        message: f.message.value,
        langue: lang,
        botcheck: ''
      })
    }).then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.success) { say(m.ok); form.reset(); } else { say(m.err); } })
      .catch(function () { say(m.err); })
      .then(function () { btn.disabled = false; btn.textContent = label; });
  });
})();
