// Section « Mon panier » et précommande simulée : aucune commande, aucun paiement, aucune donnée transmise
(() => {
  const liste = document.getElementById('liste');
  const formulaire = document.getElementById('commande');
  const merci = document.getElementById('merci');
  const etat = document.getElementById('etat');
  let envoi = null;

  function afficher() {
    const t = Panier.totaux(), dict = I18N[getLang()].boutique;
    lignesPanier(liste);
    etat.textContent = !t.nb ? sh('emptyCart') : typeof dict.count === 'function' ? dict.count(t.nb) : sh('countN', { n: t.nb });
    const resume = document.getElementById('panier-resume');
    resume.hidden = !t.nb;
    resume.innerHTML = Panier.resumeLignes().map(([k, v]) => `<div><dt>${sh(k)}</dt><dd><bdi>${v}</bdi></dd></div>`).join('')
      + (t.devis ? `<p class="note">${sh('quoteN', { n: t.devis })}</p>` : '') + `<p class="note">${sh('pilot')}</p>`;
    const wa = document.getElementById('panier-wa');
    wa.hidden = !t.nb;
    wa.href = lienWa(Panier.message());
  }
  function confirmation() {
    if (!envoi) return;
    merci.hidden = false;
    merci.innerHTML = '<p></p><p class="pre"></p><a class="btn" target="_blank" rel="noopener"></a>';
    const [p, detail, a] = merci.children;
    const dict = I18N[getLang()].boutique;
    p.textContent = typeof dict.sent === 'function' ? dict.sent(envoi.nom, envoi.resume()) : `${envoi.nom} : ${envoi.resume()}`;
    detail.textContent = envoi.message();
    a.textContent = sh('sendOrder');
    a.href = lienWa(envoi.message());
  }

  liste.addEventListener('click', clicLigne);
  formulaire.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!Panier.items().length) { etat.textContent = I18N[getLang()].boutique.needItem || sh('emptyCart'); return; }
    const nom = new FormData(formulaire).get('nom').trim();
    // Copie des lignes : le récapitulatif reste disponible, et retraduisible, après vidage du panier
    const items = Panier.items().map((i) => ({ ...i }));
    const messageFige = Panier.message(nom), langue = getLang(), resumeFige = Panier.texte();
    envoi = {
      nom,
      resume: () => (getLang() === langue ? resumeFige : items.map((i) => `${Panier.nom(i)} × ${i.qte}`).join(', ')),
      message: () => messageFige
    };
    confirmation();
    merci.focus();
    Panier.vider();
    formulaire.reset();
  });
  document.addEventListener('lg:panier', afficher);
  document.addEventListener('lg:lang', () => { afficher(); confirmation(); });
  afficher();
})();
