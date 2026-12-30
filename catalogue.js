// Catalogue (grille / liste, tri, filtres), fiche produit, comparateur, liste d’envies
(() => {
  const $ = (id) => document.getElementById(id);
  const zone = $('produits'), champ = $('cherche'), tri = $('tri');
  const params = new URLSearchParams(location.search);
  let cat = CATS[params.get('cat')] ? params.get('cat') : 'all';
  let vue = lire('lamagina_vue', 'grid');
  const envies = () => lire('lamagina_wish', []).filter(produit);
  const comparaison = () => lire('lamagina_compare', []).filter(produit);
  const fiche = Fenetres.creer('fiche', 'fiche-produit');
  const panneau = Fenetres.creer('panneau-listes', 'listes');
  let etat = null; // fiche ouverte : { id, option, qte, libre, rapide, onglet }
  let listeOuverte = null;
  const simple = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function catalogue() {
    const q = simple(champ.value.trim());
    const liste = PRODUITS.filter((p) => (cat === 'all' || p.cat === cat)
      && simple(`${tx(p.nom)} ${tx(p.desc)} ${tx(CATS[p.cat])} ${p.options.map(nomOption).join(' ')}`).includes(q));
    const parNom = (a, b) => tx(a.nom).localeCompare(tx(b.nom), getLang());
    const parPrix = (sens) => (a, b) => {
      const x = prixMin(a), y = prixMin(b);
      return x === null || y === null ? (x === null) - (y === null) : (x - y) * sens;
    };
    const ordre = { az: parNom, za: (a, b) => parNom(b, a), up: parPrix(1), down: parPrix(-1) }[tri.value];
    if (ordre) liste.sort(ordre);
    zone.className = `catalogue vue-${vue}`;
    zone.innerHTML = liste.map((p) => `<article class="carte-produit" data-id="${p.id}">
      <button type="button" class="vignette" data-voir tabindex="-1" aria-hidden="true"><img src="${image(p)}" alt="${esc(tx('alt.prod', { n: tx(p.nom) }))}" width="400" height="300"></button>
      <div class="corps"><p class="rubrique">${esc(tx(CATS[p.cat]))}</p><h3>${esc(tx(p.nom))}</h3><p class="resume">${esc(tx(p.desc))}</p></div>
      <div class="bas"><p class="prix"><bdi>${prixCarte(p)}</bdi></p><button type="button" class="btn voir-produit" data-voir aria-haspopup="dialog">${tx('ui.sh_see')}</button>
      <div class="rapides">${[['envie', 'coeur', 'wishAdd', envies().includes(p.id)], ['comparer', 'comparer', 'compareAdd', comparaison().includes(p.id)], ['apercu', 'oeil', 'quick']].map(([a, i, k, on]) =>
        `<button type="button" data-rapide="${a}" aria-label="${esc(sh(k))} : ${esc(tx(p.nom))}" title="${esc(sh(k))}"${on === undefined ? '' : ` aria-pressed="${on}"`}>${icone(i, 18)}</button>`).join('')}</div></div></article>`).join('');
    $('vide').hidden = liste.length > 0;
    $('compteur').textContent = liste.length === 1 ? sh('count1') : sh('countN', { n: liste.length });
    $('titre-catalogue').textContent = cat === 'all' ? sh('all') : cat === 'cheese' ? sh('sub') : tx(CATS[cat]);
    document.querySelectorAll('#cats [data-cat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
    document.querySelectorAll('[data-vue]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.vue === vue));
    champ.setAttribute('aria-label', champ.placeholder);
    compteurs();
  }
  function compteurs() {
    $('n-envies').textContent = envies().length;
    $('n-comparer').textContent = comparaison().length;
  }

  const lien = (id) => { const u = new URL(location.href); u.search = `?p=${id}`; u.hash = ''; return u.href; };
  const option = () => produit(etat.id).options.find((o) => o.id === etat.option);

  function majPrix() {
    const p = produit(etat.id), o = option();
    const prix = o ? o.prix : null;
    fiche.querySelector('[data-unit]').textContent = prix === null ? sh('quote') : argent(prix);
    fiche.querySelector('[data-total]').textContent = prix === null ? sh('quote') : argent(prix * etat.qte);
    fiche.querySelector('[data-qte]').textContent = etat.qte;
    fiche.querySelector('[data-pas="-1"]').disabled = etat.qte <= 1;
    fiche.querySelector('[data-pas="1"]').disabled = etat.qte >= Panier.MAX;
    const libre = fiche.querySelector('#champ-libre');
    if (libre) libre.hidden = etat.option !== 'autre';
  }
  function majSuivi() {
    const w = envies().includes(etat.id), c = comparaison().includes(etat.id);
    const bw = fiche.querySelector('[data-envie]'), bc = fiche.querySelector('[data-comparer]');
    bw.textContent = sh(w ? 'wished' : 'wish'); bw.setAttribute('aria-pressed', w);
    bc.textContent = sh(c ? 'compared' : 'compare'); bc.setAttribute('aria-pressed', c);
  }
  // Onglets Description / Détails, réassurance et produits de la même catégorie
  function complement(p) {
    const lignes = [[sh('category'), tx(CATS[p.cat])],
      [sh('formats'), p.options.map((o) => `${nomOption(o)}${nomOption(o) ? ' : ' : ''}${o.prix === null ? sh('quote') : argent(o.prix)}`).join(' · ')]];
    if (p.cat === 'cheese') lignes.push([sh('keepDays'), p.jours ? sh('days', { n: p.jours }) : sh('tbc')], [sh('keepTemp'), p.temp ? sh('maxTemp', { n: p.temp }) : sh('tbc')]);
    const panneaux = [['desc', sh('tabDesc'), `<p>${esc(tx(p.desc))}</p>`],
      ['det', sh('tabDet'), `<dl class="details-produit">${lignes.map(([k, v]) => `<div><dt>${k}</dt><dd><bdi>${esc(v)}</bdi></dd></div>`).join('')}</dl><p class="note">${sh('proto')}</p>`]];
    const proches = PRODUITS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    return `<div class="onglets" role="tablist">${panneaux.map(([id, t]) => `<button type="button" role="tab" id="tab-${id}" data-onglet="${id}" aria-controls="pan-${id}" aria-selected="${etat.onglet === id}" tabindex="${etat.onglet === id ? 0 : -1}">${t}</button>`).join('')}</div>
    ${panneaux.map(([id, , h]) => `<div class="panneau-onglet" role="tabpanel" id="pan-${id}" aria-labelledby="tab-${id}" ${etat.onglet === id ? '' : 'hidden'}>${h}</div>`).join('')}
    <div class="reassurance">${[['shield', 'r1'], ['truck', 'r2'], ['retour', 'r3']].map(([i, k]) => `<div>${icone(i, 28)}<h3>${sh(k)}</h3><p>${sh(`${k}t`)}</p><em>${sh('proto')}</em></div>`).join('')}</div>
    ${proches.length ? `<h3 class="meme">${sh('same')}</h3><div class="proches">${proches.map((x) => `<button type="button" data-autre="${x.id}"><img src="${image(x)}" alt="" width="200" height="150"><span>${esc(tx(x.nom))}</span><small><bdi>${prixCarte(x)}</bdi></small></button>`).join('')}</div>` : ''}`;
  }
  function choisirOnglet(id) {
    etat.onglet = id;
    fiche.querySelectorAll('[role="tab"]').forEach((t) => { const on = t.dataset.onglet === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    fiche.querySelectorAll('[role="tabpanel"]').forEach((d) => { d.hidden = d.id !== `pan-${id}`; });
  }
  function dessinerFiche() {
    fiche.classList.toggle('rapide', etat.rapide);
    const p = produit(etat.id), nom = tx(p.nom);
    const capacite = p.type === 'capacity';
    const titre = { format: 'format', capacity: 'capacity', variety: 'variety', model: 'model' }[p.type];
    const url = encodeURIComponent(lien(p.id)), texte = encodeURIComponent(`LAMA’GINA : ${nom} ${lien(p.id)}`);
    fiche.setAttribute('aria-labelledby', 'fiche-titre');
    fiche.innerHTML = `${Fenetres.croix()}<div class="fiche-grille"><div class="visuel"><img src="${image(p)}" alt="${esc(tx('alt.prod', { n: nom }))}" width="400" height="300"></div>
    <div><p class="rubrique">${esc(tx(CATS[p.cat]))}</p><h2 id="fiche-titre">${esc(nom)}</h2>
      <p class="prix grand"><bdi>${prixCarte(p)}</bdi></p><p class="note">${sh('pilot')}</p>
      ${titre ? `<fieldset class="choix"><legend>${sh(p.cat === 'cheese' ? 'weight' : titre)}</legend>${p.options.map((o) =>
        `<label><input type="radio" name="opt" value="${o.id}" ${o.id === etat.option ? 'checked' : ''}><span><bdi>${esc(nomOption(o))}</bdi></span></label>`).join('')}</fieldset>` : ''}
      ${p.options.some((o) => o.id === 'autre') ? `<label id="champ-libre"><span>${sh(capacite ? 'otherCap' : 'otherFmt')}</span>
        <input type="text" id="libre" maxlength="120" value="${esc(etat.libre)}" placeholder="${esc(sh(capacite ? 'otherCapPh' : 'otherFmtPh'))}" aria-describedby="erreur">
        <small>${sh('quote')}</small></label>` : ''}
      <p id="erreur" class="erreur" role="alert"></p>
      <p>${sh('unit')} : <b><bdi data-unit></bdi></b></p>
      <div class="achat"><span>${sh('qty')}</span><div class="stepper"><button type="button" data-pas="-1" aria-label="${sh('minus')}">−</button><b data-qte aria-live="polite"></b><button type="button" data-pas="1" aria-label="${sh('plus')}">+</button></div>
        <span>${sh('lineSub')} : <b class="prix"><bdi data-total></bdi></b></span></div>
      <div class="actions"><button type="button" class="btn" data-ajouter>${tx('ui.sh_add')}</button><button type="button" class="btn contour" data-comparer></button><button type="button" class="btn contour" data-envie></button></div>
      <p class="retour" role="status"></p>
      <div class="partage"><span>${sh('shareL')} :</span><a href="https://wa.me/?text=${texte}" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener">Facebook</a><a href="mailto:?subject=${encodeURIComponent(nom)}&body=${texte}">E-mail</a><button type="button" class="lien" data-copier>${sh('copy')}</button></div>
      <p class="note">${tx('ui.zero')}</p>
      ${etat.rapide ? `<p><button type="button" class="lien" data-complet>${sh('open')}</button></p>` : ''}</div></div>
    ${etat.rapide ? '' : complement(p)}`;
    majPrix(); majSuivi();
  }
  window.ouvrirFiche = (id, rapide = false) => {
    const p = produit(id);
    if (!p) return;
    if (panneau.open) panneau.close();
    etat = { id, option: p.options[0]?.id || '', qte: 1, libre: '', rapide, onglet: 'desc' };
    dessinerFiche();
    Fenetres.ouvrir(fiche);
    fiche.scrollTop = 0;
  };

  function basculer(cle, id) {
    const liste = lire(cle, []).filter(produit);
    const i = liste.indexOf(id);
    if (i >= 0) liste.splice(i, 1);
    else if (cle === 'lamagina_compare' && liste.length >= 3) return false;
    else liste.push(id);
    ecrire(cle, liste);
    compteurs();
    return true;
  }

  fiche.addEventListener('change', (e) => {
    if (e.target.name !== 'opt') return;
    etat.option = e.target.value;
    fiche.querySelector('#erreur').textContent = '';
    majPrix();
  });
  fiche.addEventListener('input', (e) => {
    if (e.target.id !== 'libre') return;
    etat.libre = e.target.value;
    e.target.removeAttribute('aria-invalid');
    fiche.querySelector('#erreur').textContent = '';
  });
  fiche.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || !etat) return;
    if (b.dataset.onglet) choisirOnglet(b.dataset.onglet);
    if (b.dataset.autre) { window.ouvrirFiche(b.dataset.autre); return; }
    if (b.hasAttribute('data-complet')) { etat.rapide = false; dessinerFiche(); fiche.querySelector('[role="tab"]').focus(); }
    if (b.dataset.pas) { etat.qte = Math.max(1, Math.min(Panier.MAX, etat.qte + Number(b.dataset.pas))); majPrix(); }
    if (b.hasAttribute('data-envie')) { basculer('lamagina_wish', etat.id); majSuivi(); catalogue(); }
    if (b.hasAttribute('data-comparer')) {
      const ok = basculer('lamagina_compare', etat.id);
      fiche.querySelector('.retour').textContent = ok ? '' : sh('compareMax');
      majSuivi(); catalogue();
    }
    if (b.hasAttribute('data-copier')) {
      try { await navigator.clipboard.writeText(lien(etat.id)); b.textContent = sh('copied'); }
      catch (_) { fiche.querySelector('.retour').textContent = sh('copyFail'); }
    }
    if (b.hasAttribute('data-ajouter')) {
      const p = produit(etat.id);
      const besoin = etat.option === 'autre';
      const libre = besoin ? etat.libre.trim() : '';
      if (besoin && !libre) {
        fiche.querySelector('#erreur').textContent = sh(p.type === 'capacity' ? 'otherCapReq' : 'otherFmtReq');
        const champLibre = fiche.querySelector('#libre');
        champLibre.setAttribute('aria-invalid', 'true');
        champLibre.focus();
        return;
      }
      const resultat = Panier.ajouter(etat.id, etat.option, etat.qte, libre);
      fiche.close();
      Panier.confirmer(resultat);
    }
  });

  fiche.addEventListener('keydown', (e) => {
    if (!e.target.matches('[role="tab"]') || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    choisirOnglet(etat.onglet === 'desc' ? 'det' : 'desc');
    fiche.querySelector(`#tab-${etat.onglet}`).focus();
  });

  function dessinerListe() {
    const comparer = listeOuverte === 'compare';
    const ids = comparer ? comparaison() : envies();
    const boutons = (p) => `<button type="button" class="btn" data-ouvrir="${p.id}">${sh('open')}</button> <button type="button" class="lien" data-retirer="${p.id}">${sh('remove')}</button>`;
    const vignette = (p) => `<img src="${image(p)}" alt="${esc(tx('alt.prod', { n: tx(p.nom) }))}" width="96" height="72"><strong>${esc(tx(p.nom))}</strong>`;
    let corps = `<p>${sh(comparer ? 'emptyCompare' : 'emptyWish')}</p>`;
    if (ids.length && comparer) {
      const ps = ids.map(produit);
      const rang = (titre, fn) => `<tr><th scope="row">${titre}</th>${ps.map((p) => `<td>${fn(p)}</td>`).join('')}</tr>`;
      corps = `<div class="defile"><table><tr><td></td>${ps.map((p) => `<th scope="col">${vignette(p)}</th>`).join('')}</tr>
        ${rang(sh('category'), (p) => esc(tx(CATS[p.cat])))}
        ${rang(sh('ref'), (p) => `<bdi>${prixCarte(p)}</bdi>`)}
        ${rang(sh('formats'), (p) => p.options.map((o) => `<span><bdi>${esc(nomOption(o))}${nomOption(o) ? ' : ' : ''}${o.prix === null ? sh('quote') : argent(o.prix)}</bdi></span>`).join('') || sh('quote'))}
        ${rang('', boutons)}</table></div>`;
    } else if (ids.length) {
      corps = ids.map(produit).map((p) => `<div class="envie">${vignette(p)}<span class="prix"><bdi>${prixCarte(p)}</bdi></span><div>${boutons(p)}</div></div>`).join('');
    }
    const titre = sh(comparer ? 'compareT' : 'wishT');
    panneau.setAttribute('aria-label', titre);
    panneau.innerHTML = `${Fenetres.croix()}<h2>${titre}</h2>${corps}`;
  }
  panneau.addEventListener('click', (e) => {
    const { ouvrir, retirer } = e.target.closest('button')?.dataset || {};
    if (ouvrir) window.ouvrirFiche(ouvrir);
    if (retirer) { basculer(listeOuverte === 'compare' ? 'lamagina_compare' : 'lamagina_wish', retirer); dessinerListe(); catalogue(); }
  });
  document.querySelectorAll('[data-liste]').forEach((b) => b.addEventListener('click', () => {
    listeOuverte = b.dataset.liste; dessinerListe(); Fenetres.ouvrir(panneau);
  }));

  zone.addEventListener('click', (e) => {
    // En vue grille ou liste, toute la carte ouvre la fiche
    const carte = e.target.closest('.carte-produit');
    if (!carte) return;
    const { id } = carte.dataset, action = e.target.closest('[data-rapide]')?.dataset.rapide;
    if (!action) return window.ouvrirFiche(id);
    if (action === 'apercu') return window.ouvrirFiche(id, true);
    const ok = basculer(action === 'envie' ? 'lamagina_wish' : 'lamagina_compare', id);
    catalogue();
    $('retour-rapide').textContent = ok ? '' : sh('compareMax');
    zone.querySelector(`[data-id="${id}"] [data-rapide="${action}"]`)?.focus();
  });
  champ.addEventListener('input', catalogue);
  tri.addEventListener('change', catalogue);
  $('cats').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (b) { cat = b.dataset.cat; catalogue(); }
  });
  document.querySelectorAll('[data-vue]').forEach((b) => b.addEventListener('click', () => {
    vue = b.dataset.vue; ecrire('lamagina_vue', vue); catalogue();
  }));
  document.addEventListener('lg:lang', () => {
    catalogue();
    if (fiche.open) dessinerFiche();
    if (panneau.open) dessinerListe();
  });
  addEventListener('storage', compteurs);
  catalogue();
  if (params.get('p')) window.ouvrirFiche(params.get('p'));
  // Arrivée par « Commander » depuis une autre page : on se replace une fois le catalogue affiché
  if (location.hash === '#precommande') addEventListener('load', () => $('precommande').scrollIntoView());
})();
