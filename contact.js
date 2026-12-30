// Simulation : aucun message n'est envoyé ni enregistré
const formulaireContact = document.getElementById('contact');
const recu = document.getElementById('recu');

formulaireContact.addEventListener('submit', (e) => {
  e.preventDefault();
  const nom = new FormData(formulaireContact).get('nom');
  const lang = typeof getLang === 'function' ? getLang() : 'fr';
  const msg = I18N?.[lang]?.contact?.sent;
  recu.textContent = typeof msg === 'function'
    ? msg(nom)
    : `Merci ${nom}. Formulaire validé (simulation) : rien n’a été transmis.`;
  formulaireContact.reset();
});