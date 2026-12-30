// Catalogue LAMA’GINA. TOUS LES PRIX (en TND) sont des repères fictifs de prototype :
// modifiez-les ici, ils sont repris partout (catalogue, fiche, panier, WhatsApp).
// prix: null => « sur devis / à confirmer »
// Fromage frais : liste fermée de poids. Les prix 1 KG / 2 KG sont proportionnels au 0,5 KG (provisoires).
const poids = (prix, ...ids) => ids.map((n) => ({ id: `${n}kg`, label: `${n} KG`, prix: Math.round(prix * n * 200) / 100 }));
const frais = (id, nom, prix, ids, infos = {}) => ({ id, cat: 'cheese', nom, desc: `shop.d_${id}`, type: 'format', options: poids(prix, ...ids), ...infos });
const choix = (cles, prix) => cles.map((cle, i) => ({ id: String(i), cle, prix }));
const PRODUITS = [
  // jours = à consommer de préférence ; les deux valeurs viennent du producteur (à confirmer).
  // Pour mettre une photo : ajoutez photo: 'assets/mon-fichier.jpg' au produit.
  { id: 'ricotta', cat: 'cheese', nom: 'boutique.vRicotta', desc: 'shop.d_ricotta', type: 'format', options: [{ id: '0.5kg', label: '0.5 KG', prix: 7.9 }, { id: '1kg', label: '1 KG', prix: 14.9 }] },
  { id: 'sicilien', cat: 'cheese', nom: 'boutique.vFromage1', desc: 'shop.d_sicilien', type: 'format', options: [{ id: '0.5kg', label: '0.5 KG', prix: 12.5 }, { id: '1kg', label: '1 KG', prix: 24 }] },
  frais('persil', 'boutique.vPersil', 16.5, [0.5, 1]),
  frais('basilic', 'boutique.vBasilic', 16.5, [0.5, 1], { jours: 6, temp: 8 }),
  frais('cuit', 'boutique.vCuit', 21.25, [0.5, 1, 2], { jours: 21, temp: 8 }),
  frais('carre', 'boutique.vCarre', 16, [0.5, 1], { jours: 6, temp: 8 }),
  { id: 'huile', cat: 'oil', nom: 'boutique.p1', desc: 'boutique.p1Desc', type: 'capacity', options: [
    { id: '1l', label: '1 L', prix: 28 }, { id: '2l', label: '2 L', prix: 54 }, { id: '5l', label: '5 L', prix: 130 }, { id: 'autre', cle: 'shop.other', prix: null }] },
  { id: 'souvenir', cat: 'wood', nom: 'boutique.p7', desc: 'boutique.p7Desc', type: 'model', options: [
    ...['olive', 'pause', 'source', 'terre', 'patrimoine', 'cheval'].map((id, i) => ({ id, totem: i, prix: 6 })), { id: 'pack', cle: 'shop.packName', prix: 32 }] }
];
I18N.fr.shop.packName = 'Pack complet 6 pièces'; I18N.en.shop.packName = 'Full 6-piece pack'; I18N.ar.shop.packName = 'المجموعة الكاملة (6 قطع)';
const CATS = { cheese: 'ui.sh_cheese', oil: 'ui.sh_oil', wood: 'ui.sh_wood' };

const tx = (cle, vars = {}) => Object.entries(vars).reduce((s, [k, v]) => s.replace(`{${k}}`, v), getByPath(I18N[getLang()], cle) ?? cle);
const sh = (k, vars) => tx(`shop.${k}`, vars);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const argent = (n) => {
  const v = n.toFixed(2);
  return getLang() === 'en' ? `${v} TND` : `${v.replace('.', getLang() === 'fr' ? ',' : '.')} ${sh('cur')}`;
};
const produit = (id) => PRODUITS.find((p) => p.id === id);
const image = (p) => p.photo || `images/prod-${p.id}.svg`;
const prixMin = (p) => (p.options.some((o) => o.prix !== null) ? Math.min(...p.options.filter((o) => o.prix !== null).map((o) => o.prix)) : null);
const prixCarte = (p) => {
  if (p.id === 'souvenir') return `${sh('piece', { p: argent(6) })} · ${sh('pack', { p: argent(32) })}`;
  return prixMin(p) === null ? sh('quote') : sh('from', { p: argent(prixMin(p)) });
};
// Libellé d’une option ; les six totems reprennent la liste traduite « Olive · Pause · … »
const nomOption = (o) => (o.totem !== undefined ? tx('ui.sh_totems').split(' · ')[o.totem] : o.cle ? tx(o.cle) : o.label);
