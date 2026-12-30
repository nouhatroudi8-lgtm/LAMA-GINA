(() => {
  if (window.__lamaginaMainLoaded) return;
  window.__lamaginaMainLoaded = true;

  const liens = [
    ['index', 'Accueil'],
    ['projet', 'Le projet'],
    ['territoire', 'Le territoire'],
    ['experiences', 'Expériences'],
    ['circuit', 'Le circuit'],
    ['boutique', 'Boutique'],
    ['carnet', 'Carnet'],
    ['contact', 'Contact'],
    ['reservation', 'Réserver']
  ];

  const NAV_LABELS = {
    fr: {
      index: 'Accueil',
      projet: 'Le projet',
      territoire: 'Le territoire',
      experiences: 'Expériences',
      circuit: 'Le circuit',
      boutique: 'Boutique',
      carnet: 'Carnet',
      contact: 'Contact',
      reservation: 'Réserver'
    },
    en: {
      index: 'Home',
      projet: 'Project',
      territoire: 'Territory',
      experiences: 'Experiences',
      circuit: 'Route',
      boutique: 'Shop',
      carnet: 'Journal',
      contact: 'Contact',
      reservation: 'Book'
    },
    ar: {
      index: 'الرئيسية',
      projet: 'المشروع',
      territoire: 'المجال',
      experiences: 'التجارب',
      circuit: 'المسار',
      boutique: 'المتجر',
      carnet: 'دفتر الرحلة',
      contact: 'اتصل بنا',
      reservation: 'احجز'
    }
  };

  const pageActive = decodeURIComponent(location.pathname.split('/').pop() || 'index')
    .replace(/\.html$/i, '') || 'index';

  const entete = document.getElementById('entete');
  const pied = document.getElementById('pied');

  function syncNavLang(lang) {
    const labels = NAV_LABELS[lang] || NAV_LABELS.fr;
    document.querySelectorAll('#nav a[data-i18n^="nav."]').forEach((a) => {
      const key = a.getAttribute('data-i18n').replace('nav.', '');
      if (labels[key]) {
        a.textContent = labels[key];
      }
    });
  }

  function applyLangEverywhere(lang) {
    const next = ['fr', 'en', 'ar'].includes(lang) ? lang : 'fr';
    if (typeof setLang === 'function') {
      setLang(next);
    } else {
      try { localStorage.setItem('lamagina_lang', next); } catch (_) {}
      document.documentElement.lang = next;
      document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
      if (typeof applyTranslations === 'function') {
        applyTranslations(next);
      }
    }
    syncNavLang(next);
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.setAttribute('aria-checked', String(b.dataset.lang === next));
    });
  }

  if (entete) {
    const langCourante = typeof getLang === 'function' ? getLang() : 'fr';

    entete.innerHTML =
      '<a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">LAMA’GINA</a>' +
      '<button id="menu" type="button" aria-expanded="false" aria-controls="nav" data-i18n="ui.menu">Menu</button>' +
      '<nav id="nav">' +
      liens.map(([page, nom]) =>
        `<a href="${page}.html" data-i18n="nav.${page}"${page === 'reservation' ? ' class="btn"' : ''}${page === pageActive ? ' aria-current="page"' : ''}>${nom}</a>`
      ).join('') +
      '</nav>';

    const NOMS = { fr: 'Français', en: 'English', ar: 'العربية' };
    entete.querySelector('.logo').insertAdjacentHTML('afterend',
      '<div class="outils-entete"><div class="langue">' +
      '<button type="button" id="ouvrir-langue" aria-haspopup="menu" aria-expanded="false" aria-controls="menu-langue" data-i18n-aria="ui.lang" aria-label="Langue">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg></button>' +
      '<div id="menu-langue" role="menu" data-i18n-aria="ui.lang" aria-label="Langue" hidden>' +
      Object.entries(NOMS).map(([l, nom]) =>
        `<button type="button" role="menuitemradio" class="lang-btn" data-lang="${l}" lang="${l}" aria-checked="${l === langCourante}">${nom}</button>`).join('') +
      '</div></div></div>');

    const zone = entete.querySelector('.langue'), globe = zone.querySelector('#ouvrir-langue'), menu = zone.querySelector('#menu-langue');
    const choix = [...menu.children];
    const ouvrir = (oui) => { menu.hidden = !oui; globe.setAttribute('aria-expanded', oui); };
    globe.addEventListener('click', () => {
      ouvrir(menu.hidden);
      if (!menu.hidden) menu.querySelector('[aria-checked="true"]').focus();
    });
    menu.addEventListener('click', (e) => { if (e.target.closest('.lang-btn') && !menu.hidden) { ouvrir(false); globe.focus(); } });
    document.addEventListener('click', (e) => { if (!zone.contains(e.target)) ouvrir(false); });
    zone.addEventListener('focusout', (e) => { if (e.relatedTarget && !zone.contains(e.relatedTarget)) ouvrir(false); });
    zone.addEventListener('keydown', (e) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') { ouvrir(false); globe.focus(); return; }
      const pas = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!pas) return;
      e.preventDefault();
      choix[(choix.indexOf(document.activeElement) + pas + choix.length) % choix.length].focus();
    });
  }

  if (pied) {
    // contenu construit à la fin de ce fichier
  }

  const bouton = document.getElementById('menu');
  const nav = document.getElementById('nav');
  if (bouton && nav) {
    bouton.addEventListener('click', () => {
      bouton.setAttribute('aria-expanded', nav.classList.toggle('open'));
    });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.lang-btn');
    if (!btn) return;
    applyLangEverywhere(btn.dataset.lang);
  });

  if (!document.querySelector('link[rel="icon"]')) {
    document.head.insertAdjacentHTML('beforeend', '<link rel="icon" href="images/logo.svg">');
  }

  const langInit = typeof getLang === 'function' ? getLang() : 'fr';
  applyLangEverywhere(langInit);
})();

// Menus déroulants « Lieux à visiter » et « Choses à faire »
(() => {
  const nav = document.getElementById('nav');
  if (!nav || typeof ui !== 'function') return;
  const MENUS = [["places", [["top", [["a1", "circuit.html#s2"], ["a2", "circuit.html#s4"], ["a3", "circuit.html#s5"], ["a4", "circuit.html#s7"], ["a5", "circuit.html#s3"], ["a6", "circuit.html#s6"], ["a7", "circuit.html#s8"]]], ["types", [["y1", "territoire.html#p1"], ["y2", "territoire.html#p2"], ["y3", "territoire.html#p3"], ["y4", "territoire.html#p4"], ["y5", "territoire.html#part1"], ["y6", "territoire.html#part3"]]]]], ["do", [["best", [["b1", "experiences.html#e2"], ["b2", "experiences.html#e3"], ["b3", "experiences.html#e1"], ["b4", "experiences.html#e4"], ["b5", "experiences.html#e5"], ["b6", "experiences.html#e6"]]], ["themes", [["h1", "experiences.html#e2"], ["h2", "experiences.html#e3"], ["h3", "experiences.html#e5"], ["h4", "experiences.html#publics"]]]]]];
  const t = (tag, k, a = '') => `<${tag}${a} data-i18n="ui.${k}">${ui(k)}</${tag}>`;
  nav.insertAdjacentHTML('afterbegin', MENUS.map(([titre, sections], i) =>
    `<div class="menu-d">${t('button', titre, ` type="button" aria-expanded="false" aria-controls="pan${i}"`)}<div class="panneau" id="pan${i}" hidden>` +
    sections.map(([h, liens]) => `<div>${t('strong', h)}${liens.map(([k, href]) => t('a', k, ` href="${href}"`)).join('')}</div>`).join('') +
    '</div></div>').join(''));
  const boutons = [...nav.querySelectorAll('.menu-d > button')];
  const ouvrir = (cible) => boutons.forEach((b) => {
    b.setAttribute('aria-expanded', b === cible);
    b.nextElementSibling.hidden = b !== cible;
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.menu-d > button');
    ouvrir(b && b.getAttribute('aria-expanded') !== 'true' ? b : null);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const b = boutons.find((x) => x.getAttribute('aria-expanded') === 'true');
    ouvrir(null); b?.focus();
  });
})();

// Pied de page et retour en haut
addEventListener('DOMContentLoaded', () => {
  const pied = document.getElementById('pied');
  if (!pied || typeof ui !== 'function') return;
  const t = (tag, k, a = '') => `<${tag}${a} data-i18n="ui.ft_${k}">${ui('ft_' + k)}</${tag}>`;
  const a = ([k, href]) => t('a', k, ` href="${href}"`);
  const col = (titre, liens) => `<nav aria-label="${titre}">${t('h2', titre)}${liens.map(a).join('')}</nav>`;
  const plan = [['home', 'index'], ['l1', 'projet'], ['l5', 'territoire'], ['l3', 'experiences'], ['l2', 'circuit'], ['l6', 'boutique'], ['l4', 'carnet'], ['l9', 'contact'], ['l8', 'reservation']];
  pied.innerHTML =
    `<div class="pied-haut"><div class="marque"><img src="images/logo.svg" alt="" width="64" height="64"><strong dir="ltr">LAMA’GINA</strong>${t('p', 'tag')}</div>` +
    col('c1', [['l1', 'projet.html'], ['l2', 'circuit.html'], ['l3', 'experiences.html'], ['l4', 'carnet.html']]) +
    col('c2', [['l5', 'territoire.html'], ['l6', 'boutique.html'], ['l7', 'circuit.html#charte-faq']]) +
    col('c3', [['l8', 'reservation.html'], ['l9', 'contact.html']]).replace('</nav>', t('a', 'l10', ` href="${lienWa('LAMA’GINA')}" target="_blank" rel="noopener"`) + '</nav>') +
    `</div><div class="pied-bas"><p dir="ltr">© 2026–2027 LAMA’GINA</p>` +
    ['legal', 'priv'].map((k) => `<details>${t('summary', k)}${t('p', k + 'T')}</details>`).join('') +
    `<details>${t('summary', 'map')}<p>${plan.map(([k, p]) => a([k, p + '.html'])).join('')}</p></details></div>`;

  // v7 : bloc « infos, contact, projet, newsletter » placé avant les colonnes v4/v5
  const f = (tag, k, a = '') => `<${tag}${a} data-i18n="f7.${k}">${tx('f7.' + k)}</${tag}>`;
  const infos = [['pin', 'zones'], ['clock', 'mode'], ['card', 'pay'], ['help', 'sav']]
    .map(([i, k]) => `<details><summary>${icone(i, 20)}${f('span', k)}</summary>${f('p', k + 'T')}</details>`).join('');
  const bloc = (titre) => `<div class="contact-bloc">${f('h3', titre)}<ul>${[['phone', 'phone'], ['mobile', 'mobile'], ['mail', 'mail']]
    .map(([i, k]) => `<li>${icone(i, 18)}<span>${f('span', k)} : ${f('em', 'tbc')}</span></li>`).join('')}</ul>
    <a class="wa" href="${lienWa('LAMA’GINA')}" target="_blank" rel="noopener">${icone('chat', 18)}${f('span', 'wa')}</a>${WA_NUMERO ? '' : f('small', 'waTbc')}</div>`;
  const insta = INSTAGRAM_URL
    ? `<a class="social" href="${INSTAGRAM_URL}" target="_blank" rel="noopener" data-i18n-aria="f7.instaOn" aria-label="${tx('f7.instaOn')}">${icone('insta', 26)}</a>`
    : `<p class="social-tbc"><span class="social">${icone('insta', 26)}</span>${f('span', 'insta')}</p>`;
  pied.insertAdjacentHTML('afterbegin', `<div class="pied-infos">
    <div>${f('h2', 'logi')}${infos}</div>
    <div>${f('h2', 'contact')}${bloc('perso')}${bloc('pro')}</div>
    <div>${f('h2', 'project')}${[['charter', 'circuit.html#charte-faq'], ['ct', 'contact.html'], ['map', '#plan']].map(([k, h]) => f('a', k, ` href="${h}"`)).join('')}</div>
    <div>${f('h2', 'news')}${f('p', 'newsT')}<form id="newsletter" novalidate><label>${f('span', 'newsLabel')}<input type="email" name="email" autocomplete="email" required></label><button type="submit" class="btn">${f('span', 'newsBtn')}</button></form><p id="news-etat" role="status"></p>${f('h3', 'follow')}${insta}</div>
  </div>`);
  const news = document.getElementById('newsletter');
  let etatNews = '';
  const direNews = () => { document.getElementById('news-etat').textContent = etatNews ? tx(`f7.${etatNews}`) : ''; };
  news.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = news.elements.email.validity.valid;
    etatNews = ok ? 'newsOk' : 'newsBad';
    if (ok) news.reset();
    direNews();
  });
  document.addEventListener('lg:lang', direNews);
  const planSite = pied.querySelector('.pied-bas details:last-child');
  planSite.id = 'plan';
  pied.querySelector('.pied-infos a[href="#plan"]').addEventListener('click', () => { planSite.open = true; });

  const haut = document.createElement('button');
  haut.type = 'button';
  haut.id = 'haut';
  haut.hidden = true;
  haut.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
  const nommer = () => haut.setAttribute('aria-label', ui('ft_up'));
  document.body.append(haut);
  nommer();
  addEventListener('scroll', () => { haut.hidden = scrollY < 300; }, { passive: true });
  haut.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  document.addEventListener('click', (e) => { if (e.target.closest('.lang-btn')) nommer(); });
});
