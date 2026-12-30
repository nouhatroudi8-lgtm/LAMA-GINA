// Apparence Clair / Sombre / Auto. Chargé dans <head> pour éviter un éclair clair au chargement.
(() => {
  const CLE = 'lamagina_theme', sombre = matchMedia('(prefers-color-scheme: dark)');
  const lireChoix = () => {
    try { const v = localStorage.getItem(CLE); return ['light', 'dark', 'auto'].includes(v) ? v : 'light'; } catch (_) { return 'light'; }
  };
  let choix = lireChoix();
  const effectif = () => (choix === 'auto' ? (sombre.matches ? 'dark' : 'light') : choix);
  const appliquer = () => { document.documentElement.dataset.theme = effectif(); };
  appliquer();

  document.addEventListener('DOMContentLoaded', () => {
    const outils = document.querySelector('.outils-entete');
    if (!outils) return;
    const soleil = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19"/>';
    const lune = '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>';
    const ecran = '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>';
    const svg = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const bloc = document.createElement('div');
    bloc.className = 'apparence';
    bloc.innerHTML = `<button type="button" id="ouvrir-theme" aria-expanded="false" aria-controls="menu-theme"></button>
      <div id="menu-theme" role="radiogroup" data-i18n-aria="theme.titre" hidden><p data-i18n="theme.titre"></p>
      ${[['light', soleil], ['dark', lune], ['auto', ecran]].map(([v, d]) => `<label>${svg(d)}<span data-i18n="theme.${v}"></span><input type="radio" name="theme" value="${v}"></label>`).join('')}</div>`;
    outils.querySelector('.langue').after(bloc);
    const bouton = bloc.querySelector('button'), menu = bloc.querySelector('#menu-theme');
    const traduire = () => {
      const t = I18N[getLang()].theme;
      menu.setAttribute('aria-label', t.titre);
      menu.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t[el.dataset.i18n.split('.')[1]]; });
      bouton.setAttribute('aria-label', `${t.titre} : ${t[choix]}`);
      bouton.title = bouton.getAttribute('aria-label');
    };
    const maj = () => {
      appliquer();
      bouton.innerHTML = svg(effectif() === 'dark' ? lune : soleil);
      menu.querySelectorAll('input').forEach((i) => { i.checked = i.value === choix; });
      traduire();
    };
    const ouvrir = (oui) => { menu.hidden = !oui; bouton.setAttribute('aria-expanded', oui); };
    bouton.addEventListener('click', () => { ouvrir(menu.hidden); if (!menu.hidden) menu.querySelector('input:checked').focus(); });
    menu.addEventListener('change', (e) => {
      choix = e.target.value;
      try { localStorage.setItem(CLE, choix); } catch (_) {}
      maj();
    });
    menu.addEventListener('click', (e) => { if (e.target.matches('input') && e.detail) { ouvrir(false); bouton.focus(); } });
    document.addEventListener('click', (e) => { if (!bloc.contains(e.target)) ouvrir(false); });
    bloc.addEventListener('keydown', (e) => { if (e.key === 'Escape' || (e.key === 'Enter' && e.target.matches('input'))) { e.preventDefault(); ouvrir(false); bouton.focus(); } });
    bloc.addEventListener('focusout', (e) => { if (e.relatedTarget && !bloc.contains(e.relatedTarget)) ouvrir(false); });
    sombre.addEventListener('change', maj);
    addEventListener('storage', (e) => { if (e.key === CLE) { choix = lireChoix(); maj(); } });
    document.addEventListener('lg:lang', traduire);
    maj();
  });
})();
