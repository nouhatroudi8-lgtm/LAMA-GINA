// Panier partagé (toutes les pages) : stockage, tiroir latéral, confirmation d’ajout, recherche rapide
const ICONES = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h8.9a1.5 1.5 0 0 0 1.5-1.2L21.5 8H6"/>',
  shield: '<path d="M12 3 20 6v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  truck: '<path d="M2 6h11v11H2zM13 10h5l3 3v4h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  retour: '<path d="M3 12a9 9 0 1 0 3-6.700L3 8"/><path d="M3 3v5h5"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  help: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v5H6a2 2 0 0 1-2-2Zm16 0h-3v5h1a2 2 0 0 0 2-2Z"/>',
  phone: '<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="2.500"/><path d="M11 18h2"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chat: '<path d="M3 21l1.700-5A9 9 0 1 1 8 19.300Z"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m7.500 12 3 3 6-6"/>',
  coeur: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11Z"/>',
  comparer: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  oeil: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>'
};
const icone = (n, t = 22) => `<svg class="ico" viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n]}</svg>`;

const Panier = (() => {
  const CLE = 'lamagina_panier', MAX = 20, LIVRAISON = 7;
  // Les lignes d’un produit retiré du catalogue sont ignorées
  const charger = () => lire(CLE, []).filter((i) => !i.pid || produit(i.pid));
  let items = charger();
  // Nom recalculé dans la langue courante ; les lignes d’une ancienne version gardent leur nom
  const detail = (i) => {
    const p = produit(i.pid), o = p?.options.find((x) => x.id === i.option);
    if (!p) return { titre: i.nom, variante: '', prix: null, img: 'images/prod-panier.svg' };
    let variante = o ? nomOption(o) : '';
    if (i.option === 'autre') variante = `${sh('other')} : ${i.libre} (${sh('quote')})`;
    return { titre: tx(p.nom), variante, prix: o ? o.prix : null, img: image(p) };
  };
  const nom = (i) => { const d = detail(i); return d.variante ? `${d.titre} : ${d.variante}` : d.titre; };
  const ligne = (i) => { const d = detail(i); return `${nom(i)} × ${i.qte}${d.prix !== null ? ` = ${argent(d.prix * i.qte)}` : i.option === 'autre' ? '' : ` (${sh('quote')})`}`; };
  const totaux = () => {
    let sousTotal = 0, nb = 0, devis = 0;
    items.forEach((i) => { const d = detail(i); nb += i.qte; if (d.prix === null) devis += i.qte; else sousTotal += d.prix * i.qte; });
    const livraison = sousTotal ? LIVRAISON : 0;
    return { sousTotal, nb, devis, livraison, total: sousTotal + livraison };
  };
  const resumeLignes = () => {
    const t = totaux();
    return [
      ['cartSub', t.sousTotal || !t.devis ? argent(t.sousTotal) : sh('quote')],
      ['delivery', t.livraison ? argent(t.livraison) : sh('tbc')],
      ['total', t.total ? argent(t.total) : sh('quote')]
    ];
  };
  const message = (client) => [sh('waTitle'), client && `${sh('waName')} : ${client}`, ...items.map((i) => `• ${ligne(i)}`),
    ...resumeLignes().map(([k, v]) => `${sh(k)} : ${v}`), totaux().devis && sh('quoteN', { n: totaux().devis }), sh('pilot'), ui('zero')].filter(Boolean).join('\n');
  const enregistrer = () => {
    items.forEach((i) => { i.nom = nom(i); });
    ecrire(CLE, items);
    document.dispatchEvent(new CustomEvent('lg:panier'));
  };
  const cle = (pid, option, libre) => `${pid}|${option}|${libre}`;
  return {
    MAX, detail, nom, totaux, resumeLignes, message,
    items: () => items,
    texte: () => items.map((i) => `${nom(i)} × ${i.qte}`).join(', '),
    ajouter(pid, option, qte, libre = '') {
      const id = cle(pid, option, libre);
      let i = items.find((x) => x.id === id);
      if (!i) { i = { id, pid, option, libre, qte: 0 }; items.push(i); }
      const avant = i.qte;
      i.qte = Math.min(MAX, i.qte + qte);
      enregistrer();
      return { item: i, ajoute: i.qte - avant };
    },
    changer(id, pas) {
      const i = items.find((x) => x.id === id);
      if (!i) return;
      i.qte = Math.min(MAX, i.qte + pas);
      if (i.qte < 1) items = items.filter((x) => x !== i);
      enregistrer();
    },
    retirer(id) { items = items.filter((x) => x.id !== id); enregistrer(); },
    vider() { items = []; enregistrer(); },
    recharger() { items = charger(); document.dispatchEvent(new CustomEvent('lg:panier')); }
  };
})();

// Liste des lignes du panier, commune au tiroir et à la section « Mon panier »
function lignesPanier(cible) {
  cible.innerHTML = Panier.items().map((i) => {
    const d = Panier.detail(i);
    return `<div class="ligne" data-id="${esc(i.id)}"><img src="${d.img}" alt="${esc(sh('cart'))} : ${esc(d.titre)}" width="64" height="48">
      <div><strong>${esc(d.titre)}</strong>${d.variante ? `<span><bdi>${esc(d.variante)}</bdi></span>` : ''}<span class="prix"><bdi>${d.prix === null ? sh('quote') : argent(d.prix * i.qte)}</bdi></span></div>
      <div class="stepper"><button type="button" data-pas="-1" aria-label="${esc(sh('minus'))}">−</button><b>${i.qte}</b><button type="button" data-pas="1" aria-label="${esc(sh('plus'))}" ${i.qte >= Panier.MAX ? 'disabled' : ''}>+</button></div>
      <button type="button" class="lien" data-suppr>${sh('remove')}</button></div>`;
  }).join('');
}
function clicLigne(e) {
  const l = e.target.closest('.ligne'), b = e.target.closest('button');
  if (!l || !b) return;
  const { id } = l.dataset, zone = l.parentElement, pas = b.dataset.pas;
  if (b.hasAttribute('data-suppr')) Panier.retirer(id);
  else Panier.changer(id, Number(pas));
  // La liste est reconstruite : on remet le focus au même endroit
  [...zone.children].find((x) => x.dataset.id === id)?.querySelector(`[data-pas="${pas}"]`)?.focus();
}

const Fenetres = (() => {
  const creer = (id, classe) => {
    const d = document.createElement('dialog');
    d.id = id;
    d.className = `boite ${classe}`;
    document.body.append(d);
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-fermer]')) d.close(); });
    d.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.style.overflow = ''; });
    return d;
  };
  const ouvrir = (d) => { if (!d.open) d.showModal(); document.body.style.overflow = 'hidden'; };
  const croix = () => `<button type="button" class="croix" data-fermer aria-label="${sh('close')}">${icone('close')}</button>`;
  return { creer, ouvrir, croix };
})();

(() => {
  const entete = document.getElementById('entete');
  const outils = entete.querySelector('.outils-entete');
  outils.insertAdjacentHTML('beforeend', `<button type="button" id="ouvrir-recherche">${icone('search')}</button><button type="button" id="ouvrir-panier">${icone('cart', 24)}<span class="badge" id="badge"></span></button>`);

  const tiroir = Fenetres.creer('tiroir', 'tiroir');
  const ajout = Fenetres.creer('ajout', 'ajout');
  const recherche = Fenetres.creer('recherche', 'recherche');
  let dernierAjout = null;

  function majBadge() {
    const { nb } = Panier.totaux();
    const badge = document.getElementById('badge');
    badge.textContent = nb;
    badge.hidden = !nb;
    document.getElementById('ouvrir-panier').setAttribute('aria-label', `${sh('openCart')} (${nb})`);
    document.getElementById('ouvrir-recherche').setAttribute('aria-label', sh('search'));
  }
  function majTiroir() {
    const vide = !Panier.items().length;
    const defile = tiroir.querySelector('.lignes')?.scrollTop || 0;
    tiroir.setAttribute('aria-label', sh('cart'));
    tiroir.innerHTML = `${Fenetres.croix()}<h2>${sh('cart')}</h2>` + (vide ? `<p>${sh('emptyCart')}</p><p><a class="btn" href="boutique.html">${tx('ui.ft_l6')}</a></p>` :
      `<div class="lignes"></div><dl class="totaux">${Panier.resumeLignes().map(([k, v]) => `<div><dt>${sh(k)}</dt><dd><bdi>${v}</bdi></dd></div>`).join('')}</dl>
      ${Panier.totaux().devis ? `<p class="note">${sh('quoteN', { n: Panier.totaux().devis })}</p>` : ''}<p class="note">${sh('pilot')}</p>
      <div class="actions"><a class="btn" href="boutique.html#precommande" data-commander>${sh('order')}</a><a class="btn second" target="_blank" rel="noopener" href="${lienWa(Panier.message())}">${ui('cartWa')}</a></div>`);
    const zone = tiroir.querySelector('.lignes');
    if (zone) { lignesPanier(zone); zone.addEventListener('click', clicLigne); zone.scrollTop = defile; }
  }
  function majAjout() {
    if (!dernierAjout) return;
    const i = dernierAjout.item, d = Panier.detail(i), q = dernierAjout.ajoute;
    ajout.setAttribute('aria-label', sh('added'));
    ajout.innerHTML = `${Fenetres.croix()}<p class="succes" role="status">${icone('check', 28)} <span>${q ? sh('added') : sh('limit')}</span></p>
      <div class="apercu"><img src="${d.img}" alt="${esc(tx('alt.prod', { n: d.titre }))}" width="120" height="90"><div><strong>${esc(d.titre)}</strong>${d.variante ? `<span><bdi>${esc(d.variante)}</bdi></span>` : ''}
      <span>${sh('qty')} : ${q}</span><span class="prix">${sh('lineSub')} : <bdi>${d.prix === null ? sh('quote') : argent(d.prix * q)}</bdi></span></div></div>
      <p>${sh('cartSub')} : <b><bdi>${Panier.resumeLignes()[0][1]}</bdi></b></p>
      <div class="actions"><button type="button" class="btn second" data-fermer>${sh('cont')}</button><a class="btn" href="boutique.html#precommande" data-commander>${sh('order')}</a></div>`;
  }
  function resultats() {
    const simple = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const q = simple(recherche.querySelector('input').value.trim());
    const trouves = PRODUITS.filter((p) => simple(`${tx(p.nom)} ${tx(CATS[p.cat])} ${p.options.map(nomOption).join(' ')}`).includes(q));
    recherche.querySelector('.resultats').innerHTML = trouves.map((p) =>
      `<a href="boutique.html?p=${p.id}" data-fiche="${p.id}"><img src="${image(p)}" alt="" width="48" height="36"><span>${esc(tx(p.nom))}</span><small><bdi>${prixCarte(p)}</bdi></small></a>`).join('') || `<p>${sh('noResult')}</p>`;
  }

  document.getElementById('ouvrir-panier').onclick = () => { majTiroir(); Fenetres.ouvrir(tiroir); };
  document.getElementById('ouvrir-recherche').onclick = () => {
    recherche.setAttribute('aria-label', sh('search'));
    recherche.innerHTML = `${Fenetres.croix()}<h2>${sh('search')}</h2><input type="search" placeholder="${sh('searchPh')}" aria-label="${sh('searchPh')}" autofocus><div class="resultats"></div>`;
    recherche.querySelector('input').addEventListener('input', resultats);
    resultats();
    Fenetres.ouvrir(recherche);
  };
  // Sur la boutique, les résultats ouvrent la fiche sans recharger ; « Commander » ferme la fenêtre avant de descendre
  document.addEventListener('click', (e) => {
    const res = e.target.closest('[data-fiche]');
    if (res && window.ouvrirFiche && !e.ctrlKey && !e.metaKey) { e.preventDefault(); recherche.close(); window.ouvrirFiche(res.dataset.fiche); }
    const cmd = e.target.closest('[data-commander]'), zone = document.getElementById('precommande');
    if (cmd && zone) {
      e.preventDefault();
      document.querySelectorAll('dialog[open]').forEach((d) => d.close());
      document.body.style.overflow = '';
      zone.scrollIntoView();
    }
  });
  Panier.confirmer = (resultat) => { dernierAjout = resultat; majAjout(); Fenetres.ouvrir(ajout); };

  const tout = () => { majBadge(); if (tiroir.open) majTiroir(); if (ajout.open) majAjout(); };
  document.addEventListener('lg:panier', tout);
  document.addEventListener('lg:lang', tout);
  addEventListener('storage', (e) => { if (e.key === 'lamagina_panier') Panier.recharger(); });
  majBadge();
})();
