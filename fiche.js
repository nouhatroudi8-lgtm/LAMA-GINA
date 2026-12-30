// Fiche excursion : favoris, partage, avis, calendrier, encart
(() => {
  const $ = (id) => document.getElementById(id);
  const dates = sorties();
  const etat = { date: dates[0], pax: 1 };
  const moisActuel = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const premier = new Date(etat.date + 'T12:00');
  let decalage = (premier.getFullYear() - moisActuel.getFullYear()) * 12 + premier.getMonth() - moisActuel.getMonth();

  function calendrier() {
    const m = new Date(moisActuel.getFullYear(), moisActuel.getMonth() + decalage, 1);
    const vide = (m.getDay() + 6) % 7, n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    let h = `<div class="actions"><button type="button" class="btn second" data-m="-1" aria-label="←" ${decalage <= 0 ? 'disabled' : ''}>‹</button><strong>${m.toLocaleDateString(locale(), { month: 'long', year: 'numeric' })}</strong><button type="button" class="btn second" data-m="1" aria-label="→" ${decalage >= 12 ? 'disabled' : ''}>›</button></div><div class="grille">`;
    for (let i = 0; i < 7; i++) h += `<b>${new Date(2027, 0, 4 + i).toLocaleDateString(locale(), { weekday: 'narrow' })}</b>`;
    h += '<span></span>'.repeat(vide);
    for (let j = 1; j <= n; j++) {
      const v = iso(new Date(m.getFullYear(), m.getMonth(), j));
      if (!dates.includes(v)) { h += `<span>${j}</span>`; continue; }
      const r = restantes(v);
      h += `<button type="button" data-d="${v}" aria-pressed="${v === etat.date}" aria-label="${dateTexte(v)}, ${r ? ui('left') + ' ' + r : ui('wl')}" class="${r ? '' : 'plein'}">${j}<small>${r || '⏳'}</small></button>`;
    }
    $('calendrier').innerHTML = h + '</div>';
  }
  function encart() {
    const r = restantes(etat.date);
    etat.pax = Math.min(etat.pax, r || JAUGE);
    $('e-date').innerHTML = dates.map((v) => `<option value="${v}">${dateTexte(v)}</option>`).join('');
    $('e-date').value = etat.date;
    $('e-lang').value = getLang();
    $('pax').textContent = `× ${etat.pax}`;
    $('moins').disabled = etat.pax <= 1;
    $('plus-pax').disabled = etat.pax >= (r || JAUGE);
    $('e-jauge').textContent = r ? `${ui('left')} : ${r} / ${JAUGE}` : ui('full');
    const q = new URLSearchParams({ date: etat.date, formule: $('e-formule').value, pax: etat.pax, lang: getLang() });
    document.querySelectorAll('.voir').forEach((a) => { a.href = `reservation.html?${q}`; });
  }
  function avis() {
    const tous = [{ prenom: 'Démo A', note: 5, texte: ui('r1') }, { prenom: 'Démo B', note: 4, texte: ui('r2') }, ...lire('lamagina_avis', [])];
    $('nb').textContent = tous.length;
    $('note').textContent = (tous.reduce((s, a) => s + Number(a.note), 0) / tous.length).toFixed(1) + ' / 5';
    $('liste-avis').replaceChildren(...tous.map((a) => {
      const p = document.createElement('p');
      p.textContent = `${'★'.repeat(a.note)} ${a.prenom}${a.sortie ? ' (' + a.sortie + ')' : ''} : ${a.texte}`;
      return p;
    }));
  }
  function favori() {
    const oui = lire('lamagina_fav', false);
    $('fav').setAttribute('aria-pressed', oui);
    $('fav').textContent = ui(oui ? 'faved' : 'fav');
    $('plus').textContent = ui($('suite').classList.contains('ouvert') ? 'less' : 'more');
  }
  const tout = () => { calendrier(); encart(); avis(); favori(); };

  $('calendrier').addEventListener('click', (e) => {
    e.stopPropagation();
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.m) decalage += Number(b.dataset.m); else etat.date = b.dataset.d;
    calendrier(); encart();
  });
  $('e-date').onchange = (e) => {
    etat.date = e.target.value;
    const d = new Date(etat.date + 'T12:00');
    decalage = (d.getFullYear() - moisActuel.getFullYear()) * 12 + d.getMonth() - moisActuel.getMonth();
    calendrier(); encart();
  };
  $('e-formule').onchange = encart;
  $('moins').onclick = () => { etat.pax--; encart(); };
  $('plus-pax').onclick = () => { etat.pax++; encart(); };
  $('e-lang').onchange = (e) => document.querySelector(`.lang-btn[data-lang="${e.target.value}"]`).click();
  $('fav').onclick = () => { ecrire('lamagina_fav', !lire('lamagina_fav', false)); favori(); };
  $('share').onclick = async () => {
    try {
      if (navigator.share) await navigator.share({ title: ui('h'), url: location.href });
      else { await navigator.clipboard.writeText(location.href); $('share').textContent = ui('copied'); }
    } catch (_) {}
  };
  $('plus').onclick = () => { $('plus').setAttribute('aria-expanded', $('suite').classList.toggle('ouvert')); favori(); };
  $('ouvrir-avis').onclick = () => { $('form-avis').hidden = !$('form-avis').hidden; $('ouvrir-avis').setAttribute('aria-expanded', !$('form-avis').hidden); };
  $('form-avis').onsubmit = (e) => {
    e.preventDefault();
    ecrire('lamagina_avis', [...lire('lamagina_avis', []), Object.fromEntries(new FormData(e.target))]);
    e.target.reset(); e.target.hidden = true; avis();
  };
  document.addEventListener('click', (e) => { if (e.target.closest('.lang-btn')) tout(); });
  tout();
})();
