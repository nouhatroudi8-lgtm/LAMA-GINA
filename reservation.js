// Simulation : aucune demande n'est envoyée ni enregistrée, aucun paiement n'est demandé
const formulaire = document.getElementById('reservation');
const recap = document.getElementById('recap');
const confirmation = document.getElementById('confirmation');

function getReservationDict() {
  const lang = typeof getLang === 'function' ? getLang() : 'fr';
  return I18N?.[lang]?.reservation || I18N.fr.reservation;
}

function majRecap() {
  const dict = getReservationDict();
  const d = new FormData(formulaire);
  const dateSelect = formulaire.querySelector('select[name="date"]');
  const formuleSelect = formulaire.querySelector('select[name="formule"]');
  const dateLabel = dateSelect?.selectedOptions?.[0]?.textContent || d.get('date') || dict.notProvided;
  const formuleLabel = formuleSelect?.selectedOptions?.[0]?.textContent || d.get('formule') || dict.notProvided;

  const lignes = [
    [dict.dateLabel, d.get('date') ? dateLabel : dict.notProvided],
    [dict.formuleLabel, formuleLabel],
    [dict.paxLabel, d.get('participants') || dict.notProvided],
    [dict.name, d.get('nom') || dict.notProvided],
    [dict.email, d.get('email') || dict.notProvided],
    [dict.tel, d.get('tel') || dict.notProvided],
    [dict.message, d.get('message') || dict.notProvided]
  ];
  recap.innerHTML = lignes
    .map(([k, v]) => `<dt>${k}</dt><dd>${String(v).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]))}</dd>`)
    .join('');
}

formulaire.addEventListener('input', majRecap);
formulaire.addEventListener('change', majRecap);

document.addEventListener('click', (e) => {
  if (e.target.closest('.lang-btn')) {
    majRecap();
    const autreBtn = confirmation.querySelector('button[data-again]');
    if (autreBtn) autreBtn.textContent = getReservationDict().again;
  }
});

const panierTexte = () => Panier.texte();

function majJauge() {
  const { date, participants } = formulaire.elements;
  const bouton = formulaire.querySelector('[type="submit"]');
  const reste = date.value ? restantes(date.value) : null;
  const trop = reste > 0 && Number(participants.value) > reste;
  document.getElementById('jauge').textContent = reste === null ? ''
    : reste === 0 ? ui('full') : `${ui('left')} : ${reste} / ${JAUGE}${trop ? '. ' + ui('over') : ''}`;
  bouton.disabled = trop;
  bouton.textContent = reste === 0 ? ui('wait') : getReservationDict().submit;
  if (panierTexte()) recap.insertAdjacentHTML('beforeend', '<dt></dt><dd></dd>');
  if (panierTexte()) { recap.lastChild.textContent = panierTexte(); recap.lastChild.previousSibling.textContent = ui('basket'); }
}
const rafraichir = () => { majRecap(); majJauge(); };
formulaire.addEventListener('input', rafraichir);
formulaire.addEventListener('change', rafraichir);
document.addEventListener('click', (e) => { if (e.target.closest('.lang-btn')) rafraichir(); });

formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  const { date, formule, participants, nom } = formulaire.elements;
  const n = Number(participants.value);
  const attente = restantes(date.value) === 0;
  if (!attente && n > restantes(date.value)) return majJauge();
  if (!attente) {
    const resa = lire('lamagina_resa', {});
    resa[date.value] = (resa[date.value] || 0) + n;
    ecrire('lamagina_resa', resa);
  }
  const titre = attente ? ui('waitOk') : ui('okT');
  const message = [`LAMA’GINA : ${titre}`, nom.value.trim(), date.selectedOptions[0].textContent,
    formule.selectedOptions[0].textContent, `${getReservationDict().paxLabel.split('(')[0].trim()} : ${n}`,
    panierTexte() && `${ui('basket')} : ${panierTexte()}`, ui('chT') + ' ✓'].filter(Boolean).join('\n');
  confirmation.innerHTML = '<h2></h2><p style="white-space:pre-line"></p><a class="btn" target="_blank" rel="noopener"></a>';
  const [h, p, a] = confirmation.children;
  h.textContent = titre; p.textContent = message; a.textContent = ui('send'); a.href = lienWa(message);
  confirmation.hidden = false;
  formulaire.reset();
  rafraichir();
  confirmation.focus();
});

function majDates() {
  const select = formulaire.elements.date, choisi = select.value;
  select.length = 1;
  sorties().forEach((v) => select.add(new Option(dateTexte(v), v)));
  select.value = choisi;
}
// Pré-remplissage depuis la fiche circuit
const params = new URLSearchParams(location.search);
if (params.get('lang')) document.querySelector(`.lang-btn[data-lang="${params.get('lang')}"]`)?.click();
majDates();
if (sorties().includes(params.get('date'))) formulaire.elements.date.value = params.get('date');
if (params.get('formule') === 'demi') formulaire.elements.formule.selectedIndex = 1;
const pax = parseInt(params.get('pax'), 10);
if (pax >= 1 && pax <= JAUGE) formulaire.elements.participants.value = pax;
document.addEventListener('click', (e) => { if (e.target.closest('.lang-btn')) { majDates(); rafraichir(); } });
rafraichir();

// Panier modifié depuis le tiroir latéral : le récapitulatif suit
document.addEventListener('lg:panier', rafraichir);
