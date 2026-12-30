// Textes ajoutés (FR, EN, AR), même système data-i18n
I18N.fr.ui = {
 "all": "Tout",
 "poles": "Pôles principaux",
 "parts": "Partenaires",
 "logi": "Logistique",
 "inT": "Inclus (journée, à confirmer)",
 "in": "Navette, guide, visites, atelier et déjeuner.",
 "outT": "Non inclus",
 "out": "Paniers, totems et achats personnels.",
 "q1": "Puis-je venir avec des enfants ?",
 "a1": "Oui, accompagnés d’un adulte.",
 "q2": "Que porter ?",
 "a2": "Chaussures fermées, chapeau et tenue adaptée.",
 "q3": "L’équitation est-elle garantie ?",
 "a3": "Non, elle dépend de l’encadrement et de la météo.",
 "chT": "Charte de respect des lieux",
 "ch": "Je demande avant de photographier, je reste discret à Sidi Ali El Hattab, je remporte mes déchets et j’approche les animaux avec l’encadrant.",
 "ok": "J’accepte la charte",
 "lead": "Démonstration : rien n’est réservé ni payé. La jauge est simulée sur cet appareil et WhatsApp ne part que si vous l’envoyez.",
 "left": "Places restantes",
 "full": "Complet : inscription sur liste d’attente.",
 "over": "Réduisez le nombre de participants.",
 "wait": "Rejoindre la liste d’attente",
 "waitOk": "Liste d’attente (simulation)",
 "send": "Ouvrir WhatsApp",
 "basket": "Panier",
 "zero": "Précommande zéro gaspillage : on prépare seulement ce qui est demandé.",
 "with": "Précommander avec ma sortie",
 "cartWa": "Récapitulatif WhatsApp du panier",
 "specify": "Précisez votre choix « Autre »."
};
I18N.en.ui = {
 "all": "All",
 "poles": "Main hubs",
 "parts": "Partners",
 "logi": "Logistics",
 "inT": "Included (full day, to be confirmed)",
 "in": "Shuttle, guide, visits, workshop and lunch.",
 "outT": "Not included",
 "out": "Baskets, totems and personal purchases.",
 "q1": "Can I bring children?",
 "a1": "Yes, with an adult.",
 "q2": "What should I wear?",
 "a2": "Closed shoes, a hat and suitable clothes.",
 "q3": "Is horse riding guaranteed?",
 "a3": "No, it depends on supervision and weather.",
 "chT": "Respect charter",
 "ch": "I ask before taking photos, stay discreet at Sidi Ali El Hattab, take my waste with me and approach animals only with a supervisor.",
 "ok": "I accept the charter",
 "lead": "Demo: nothing is booked or paid. Capacity is simulated on this device and WhatsApp is only sent if you send it.",
 "left": "Places left",
 "full": "Full: you will join the waiting list.",
 "over": "Reduce the number of participants.",
 "wait": "Join the waiting list",
 "waitOk": "Waiting list (simulation)",
 "send": "Open WhatsApp",
 "basket": "Basket",
 "zero": "Zero-waste pre-order: we only prepare what is requested.",
 "with": "Pre-order with my outing",
 "cartWa": "WhatsApp basket summary",
 "specify": "Please specify your “Other” choice."
};
I18N.ar.ui = {
 "all": "الكل",
 "poles": "الأقطاب الرئيسية",
 "parts": "الشركاء",
 "logi": "التنظيم",
 "inT": "مشمول (يوم كامل، للتأكيد)",
 "in": "النقل والمرافق والزيارات والورشة والغداء.",
 "outT": "غير مشمول",
 "out": "السلال والطواطم والمشتريات الشخصية.",
 "q1": "هل يمكن اصطحاب الأطفال؟",
 "a1": "نعم، برفقة شخص بالغ.",
 "q2": "ماذا أرتدي؟",
 "a2": "حذاء مغلق وقبعة ولباس مناسب.",
 "q3": "هل ركوب الخيل مضمون؟",
 "a3": "لا، حسب التأطير والطقس.",
 "chT": "ميثاق احترام المكان",
 "ch": "أستأذن قبل التصوير، ألتزم الهدوء في سيدي علي الحطاب، أحمل نفاياتي، ولا أقترب من الحيوانات إلا مع المؤطر.",
 "ok": "أوافق على الميثاق",
 "lead": "تجربة: لا حجز ولا دفع. عدد الأماكن محاكاة على هذا الجهاز ولا تُرسل رسالة واتساب إلا إذا أرسلتها.",
 "left": "الأماكن المتبقية",
 "full": "اكتمل العدد: التسجيل في قائمة الانتظار.",
 "over": "قلّص عدد المشاركين.",
 "wait": "الانضمام إلى قائمة الانتظار",
 "waitOk": "قائمة الانتظار (محاكاة)",
 "send": "فتح واتساب",
 "basket": "السلة",
 "zero": "طلب مسبق دون تبذير: نحضّر المطلوب فقط.",
 "with": "الطلب مع رحلتي",
 "cartWa": "ملخص السلة عبر واتساب",
 "specify": "حدّد اختيارك «آخر»."
};
const ui = (k) => I18N[getLang()].ui[k];
// Numéro de réception, ex. '216XXXXXXXX'. Vide : le visiteur choisit le destinataire.
const WA_NUMERO = '';
const lienWa = (texte) => `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(texte)}`;
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (_) { return d; } };
const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
I18N.fr.ui.okT = 'Demande prête (simulation)';
I18N.en.ui.okT = 'Request ready (simulation)';
I18N.ar.ui.okT = 'الطلب جاهز (محاكاة)';

// v3
Object.assign(I18N.fr.ui, {"places": "Lieux à visiter", "do": "Choses à faire", "top": "Principales attractions", "types": "Types d’attraction", "best": "Meilleures expériences", "themes": "Thèmes", "a1": "Huilerie Ben Yedder", "a2": "Aïn Essid", "a3": "Ferme Hmaïem", "a4": "Sidi Ali El Hattab", "a5": "Little Garden Coffee", "a6": "Espace Fawazir", "a7": "Club Équestre Guitouni", "y1": "Oléiculture & terroir", "y2": "Nature & eau", "y3": "Ferme & savoir-faire", "y4": "Patrimoine & mémoire", "y5": "Détente & pause", "y6": "Équestre", "b1": "Atelier tabouna & couscous", "b2": "Randonnée douce à Aïn Essid", "b3": "Découverte & dégustation d’huile d’olive", "b4": "Immersion à la ferme", "b5": "Visite patrimoniale à Sidi Ali El Hattab", "b6": "Initiation équestre", "h1": "Gastronomie & terroir", "h2": "Nature & plein air", "h3": "Culture & patrimoine", "h4": "Famille & groupes", "h": "Depuis Tunis : journée complète à Mornaguia — De la Terre à la Table", "fake": "avis fictifs de démonstration", "org": "Organisateur : LAMA’GINA", "fav": "♡ Favoris", "faved": "♥ Enregistré", "share": "Partager", "copied": "Lien copié", "k1": "Annulation ou report flexible 24 h (à confirmer)", "k2": "Réservez maintenant, payez sur place (prototype)", "k3": "Durée 10 h (08h00 → 18h00)", "k4": "Guide local AR, FR, EN (à confirmer)", "k5": "Navette incluse depuis Tunis (Passage)", "pts": "Points forts", "p1": "De l’olive à l’huile chez Ben Yedder", "p2": "Marche douce à Aïn Essid", "p3": "Atelier tabouna ou couscous à Hmaïem", "p4": "Patrimoine à Sidi Ali El Hattab", "p5": "Découverte des chevaux à Guitouni", "desc": "Description complète", "d1": "À moins de 30 minutes du Grand Tunis, passez de l’oliveraie à la table.", "d2": "La journée relie quatre pôles principaux et trois étapes partenaires, en petit groupe, toutes les deux semaines, sans nouvelle construction. Les partenariats et horaires restent à confirmer.", "more": "Voir plus", "less": "Voir moins", "info": "Informations importantes", "i1t": "À emporter", "i1": "Chaussures fermées, chapeau, eau.", "i2t": "Interdit sur place / respect des lieux", "i2": "Pas de déchets abandonnés ni de photos sans accord. Retenue à Sidi Ali El Hattab. Ne pas nourrir ni approcher les animaux sans l’encadrant.", "i3t": "Bon à savoir", "i3": "Programme adapté à la météo. Équitation sous réserve. Précommande zéro gaspillage.", "rev": "Avis", "r1": "Démo : « L’atelier donne envie de revenir. »", "r2": "Démo : « Belle journée, prévoir un chapeau. »", "add": "Laisser un avis", "fn": "Prénom", "fd": "Formule / date", "fs": "Note sur 5", "fc": "Commentaire", "pub": "Enregistrer", "mod": "Simulation prototype : avis gardé sur cet appareil, modération requise en production.", "cal": "Calendrier des sorties (12 mois)", "calN": "Dates et jauge simulées, une sortie toutes les deux semaines.", "wl": "Liste d’attente", "price": "~65 DT par personne (journée complète, à confirmer au pilote)", "f1": "Journée ~65 DT", "f2": "Demi-journée ~35 DT", "adult": "Adulte", "date": "Date", "lang": "Langue", "see": "Voir les disponibilités"});
Object.assign(I18N.en.ui, {"places": "Places to visit", "do": "Things to do", "top": "Top attractions", "types": "Attraction types", "best": "Best experiences", "themes": "Themes", "a1": "Ben Yedder Oil Mill", "a2": "Aïn Essid", "a3": "Hmaïem Farm", "a4": "Sidi Ali El Hattab", "a5": "Little Garden Coffee", "a6": "Fawazir Space", "a7": "Guitouni Riding Club", "y1": "Olive growing & local produce", "y2": "Nature & water", "y3": "Farm & crafts", "y4": "Heritage & memory", "y5": "Relaxation & breaks", "y6": "Equestrian", "b1": "Tabouna & couscous workshop", "b2": "Gentle hike at Aïn Essid", "b3": "Olive oil discovery & tasting", "b4": "Farm immersion", "b5": "Heritage visit to Sidi Ali El Hattab", "b6": "Horse riding introduction", "h1": "Food & local produce", "h2": "Nature & outdoors", "h3": "Culture & heritage", "h4": "Families & groups", "h": "From Tunis: full day in Mornaguia — From Land to Table", "fake": "fictitious demo reviews", "org": "Organiser: LAMA’GINA", "fav": "♡ Save", "faved": "♥ Saved", "share": "Share", "copied": "Link copied", "k1": "Flexible 24h cancellation or rescheduling (to be confirmed)", "k2": "Reserve now, pay on site (prototype)", "k3": "10 hours (08:00 → 18:00)", "k4": "Local guide AR, FR, EN (to be confirmed)", "k5": "Shuttle from Tunis (Passage) included", "pts": "Highlights", "p1": "From olive to oil at Ben Yedder", "p2": "Gentle walk at Aïn Essid", "p3": "Tabouna or couscous workshop in Hmaïem", "p4": "Heritage at Sidi Ali El Hattab", "p5": "Meet the horses at Guitouni", "desc": "Full description", "d1": "Less than 30 minutes from Greater Tunis, go from olive grove to table.", "d2": "The day links four main hubs and three partner stops, in a small group, every two weeks, with no new construction. Partnerships and times are to be confirmed.", "more": "Show more", "less": "Show less", "info": "Important information", "i1t": "What to bring", "i1": "Closed shoes, hat, water.", "i2t": "Not allowed / respect the places", "i2": "No litter, no photos without consent. Be discreet at Sidi Ali El Hattab. Do not feed or approach animals without a supervisor.", "i3t": "Good to know", "i3": "Programme adapts to weather. Riding subject to conditions. Zero-waste pre-order.", "rev": "Reviews", "r1": "Demo: “The workshop makes you want to return.”", "r2": "Demo: “Lovely day, bring a hat.”", "add": "Leave a review", "fn": "First name", "fd": "Option / date", "fs": "Rating out of 5", "fc": "Comment", "pub": "Save", "mod": "Prototype simulation: review stored on this device, moderation required in production.", "cal": "Outing calendar (12 months)", "calN": "Simulated dates and capacity, one outing every two weeks.", "wl": "Waiting list", "price": "~65 DT per person (full day, to be confirmed at pilot)", "f1": "Full day ~65 DT", "f2": "Half day ~35 DT", "adult": "Adult", "date": "Date", "lang": "Language", "see": "Check availability"});
Object.assign(I18N.ar.ui, {"places": "أماكن للزيارة", "do": "أنشطة", "top": "أبرز المعالم", "types": "أنواع المعالم", "best": "أفضل التجارب", "themes": "المواضيع", "a1": "معصرة بن يدر", "a2": "عين الصيد", "a3": "ضيعة حمايم", "a4": "سيدي علي الحطاب", "a5": "مقهى ليتل غاردن", "a6": "فضاء فوازير", "a7": "نادي القيطوني للفروسية", "y1": "الزيتون ومنتوجات الأرض", "y2": "الطبيعة والماء", "y3": "الضيعة والمهارات", "y4": "التراث والذاكرة", "y5": "الراحة والاستراحة", "y6": "الفروسية", "b1": "ورشة الطابونة والكسكسي", "b2": "جولة خفيفة في عين الصيد", "b3": "اكتشاف وتذوق زيت الزيتون", "b4": "معايشة الضيعة", "b5": "زيارة تراثية لسيدي علي الحطاب", "b6": "مدخل إلى ركوب الخيل", "h1": "المأكولات ومنتوجات الأرض", "h2": "الطبيعة والهواء الطلق", "h3": "الثقافة والتراث", "h4": "العائلات والمجموعات", "h": "من تونس: يوم كامل في المرناقية — من الأرض إلى المائدة", "fake": "آراء وهمية للتجربة", "org": "المنظم: LAMA’GINA", "fav": "♡ المفضلة", "faved": "♥ محفوظ", "share": "مشاركة", "copied": "تم نسخ الرابط", "k1": "إلغاء أو تأجيل مرن قبل 24 ساعة (للتأكيد)", "k2": "احجز الآن وادفع في المكان (نموذج)", "k3": "10 ساعات (08:00 → 18:00)", "k4": "مرافق محلي بالعربية والفرنسية والإنجليزية (للتأكيد)", "k5": "النقل من تونس (الباساج) مشمول", "pts": "أبرز النقاط", "p1": "من الزيتونة إلى الزيت في معصرة بن يدر", "p2": "مشي خفيف في عين الصيد", "p3": "ورشة طابونة أو كسكسي في حمايم", "p4": "التراث في سيدي علي الحطاب", "p5": "التعرف على الخيل في القيطوني", "desc": "الوصف الكامل", "d1": "على أقل من 30 دقيقة من تونس الكبرى، من غابة الزيتون إلى المائدة.", "d2": "يربط اليوم أربعة أقطاب رئيسية وثلاث محطات شريكة، في مجموعة صغيرة كل أسبوعين دون بناء جديد. الشراكات والتوقيت للتأكيد.", "more": "عرض المزيد", "less": "عرض أقل", "info": "معلومات هامة", "i1t": "ماذا تحضر", "i1": "حذاء مغلق وقبعة وماء.", "i2t": "الممنوعات واحترام المكان", "i2": "لا ترمِ النفايات ولا تصوّر دون إذن. التزم الهدوء في سيدي علي الحطاب. لا تطعم الحيوانات ولا تقترب منها دون المؤطر.", "i3t": "للعلم", "i3": "يتأقلم البرنامج مع الطقس. ركوب الخيل حسب الظروف. طلب مسبق دون تبذير.", "rev": "الآراء", "r1": "تجربة: «الورشة تشجع على العودة».", "r2": "تجربة: «يوم جميل، أحضروا قبعة».", "add": "أضف رأيك", "fn": "الاسم", "fd": "الصيغة / التاريخ", "fs": "التقييم من 5", "fc": "التعليق", "pub": "حفظ", "mod": "محاكاة: يُحفظ الرأي على هذا الجهاز، والمراجعة ضرورية عند الإطلاق.", "cal": "روزنامة الرحلات (12 شهرا)", "calN": "تواريخ وأماكن محاكاة، رحلة كل أسبوعين.", "wl": "قائمة الانتظار", "price": "حوالي 65 د.ت للشخص (يوم كامل، للتأكيد)", "f1": "يوم كامل ~65 د.ت", "f2": "نصف يوم ~35 د.ت", "adult": "كهل", "date": "التاريخ", "lang": "اللغة", "see": "عرض الأماكن المتاحة"});
Object.assign(I18N.fr.ui, {in: 'Navette Passage, guide, visites, atelier et déjeuner (journée).', out: 'Paniers fermiers, totems et dépenses personnelles.'});
// Sorties bimensuelles et jauge de démonstration
const JAUGE = 20;
const DEJA = { '2027-01-10': 8, '2027-01-24': 20, '2027-02-07': 17 };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sorties = () => {
  const now = new Date(), fin = new Date(now.getFullYear() + 1, now.getMonth() + 1, 0), liste = [];
  for (let d = new Date(2027, 0, 10); d <= fin; d.setDate(d.getDate() + 14)) if (iso(d) >= iso(now)) liste.push(iso(d));
  return liste;
};
const restantes = (date) => Math.max(0, JAUGE - (DEJA[date] || 0) - (lire('lamagina_resa', {})[date] || 0));
const locale = () => ({ fr: 'fr-FR', en: 'en-GB', ar: 'ar-TN' })[getLang()];
const dateTexte = (v, o = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) => new Date(v + 'T12:00').toLocaleDateString(locale(), o);

// v4 : pied de page
Object.assign(I18N.fr.ui, {"ft_tag": "De la terre à la table, du patrimoine à l’expérience", "ft_c1": "Le projet", "ft_c2": "Terroir & boutique", "ft_c3": "Pratique", "ft_l1": "Le projet", "ft_l2": "Le circuit", "ft_l3": "Nos expériences", "ft_l4": "Carnet de voyage", "ft_l5": "Découvrir le territoire", "ft_l6": "Boutique du terroir", "ft_l7": "Charte & FAQ", "ft_l8": "Réserver", "ft_l9": "Contact", "ft_l10": "WhatsApp (numéro à confirmer)", "ft_legal": "Mentions légales (à confirmer)", "ft_legalT": "Prototype académique (Master Design pour le Développement Durable, ESSTED). Éditeur et contact officiels à confirmer.", "ft_priv": "Confidentialité", "ft_privT": "Panier, réservations simulées, favoris, avis et langue sont gardés dans ce navigateur. WhatsApp ne part que si vous envoyez le message. Les polices sont chargées depuis Google Fonts.", "ft_map": "Plan du site", "ft_home": "Accueil", "ft_up": "Retour en haut"});
Object.assign(I18N.en.ui, {"ft_tag": "From land to table, from heritage to experience", "ft_c1": "The project", "ft_c2": "Local produce & shop", "ft_c3": "Practical", "ft_l1": "The project", "ft_l2": "The route", "ft_l3": "Our experiences", "ft_l4": "Travel journal", "ft_l5": "Discover the territory", "ft_l6": "Local shop", "ft_l7": "Charter & FAQ", "ft_l8": "Book", "ft_l9": "Contact", "ft_l10": "WhatsApp (number to be confirmed)", "ft_legal": "Legal notice (to be confirmed)", "ft_legalT": "Academic prototype (Master in Design for Sustainable Development, ESSTED). Official publisher and contact to be confirmed.", "ft_priv": "Privacy", "ft_privT": "Basket, simulated bookings, favourites, reviews and language are stored in this browser. WhatsApp is only sent if you send the message. Fonts load from Google Fonts.", "ft_map": "Site map", "ft_home": "Home", "ft_up": "Back to top"});
Object.assign(I18N.ar.ui, {"ft_tag": "من الأرض إلى المائدة، ومن التراث إلى التجربة", "ft_c1": "المشروع", "ft_c2": "منتوجات الأرض والمتجر", "ft_c3": "معلومات عملية", "ft_l1": "المشروع", "ft_l2": "المسار", "ft_l3": "تجاربنا", "ft_l4": "دفتر الرحلة", "ft_l5": "اكتشف المجال", "ft_l6": "متجر منتوجات الأرض", "ft_l7": "الميثاق والأسئلة الشائعة", "ft_l8": "احجز", "ft_l9": "اتصل بنا", "ft_l10": "واتساب (الرقم للتأكيد)", "ft_legal": "البيانات القانونية (للتأكيد)", "ft_legalT": "نموذج أكاديمي (ماجستير التصميم للتنمية المستدامة). الناشر وجهة الاتصال الرسمية للتأكيد.", "ft_priv": "الخصوصية", "ft_privT": "تُحفظ السلة والحجوزات المحاكاة والمفضلة والآراء واللغة في هذا المتصفح. لا تُرسل رسالة واتساب إلا إذا أرسلتها. تُحمّل الخطوط من Google Fonts.", "ft_map": "خريطة الموقع", "ft_home": "الرئيسية", "ft_up": "العودة إلى الأعلى"});

// v5 : boutique
Object.assign(I18N.fr.ui, {"sh_crumb": "Boutique", "sh_find": "Chercher un produit", "sh_cheese": "Fromage frais", "sh_oil": "Huile d’olive", "sh_wood": "Totems & bois", "sh_none": "Aucun produit trouvé. Essayez un autre mot ou « Tout ».", "sh_totems": "Olive · Pause · Source · Terre · Patrimoine · Cheval · Pack"});
Object.assign(I18N.en.ui, {"sh_crumb": "Shop", "sh_find": "Search a product", "sh_cheese": "Fresh cheese", "sh_oil": "Olive oil", "sh_wood": "Totems & wood", "sh_none": "No product found. Try another word or “All”.", "sh_totems": "Olive · Break · Spring · Land · Heritage · Horse · Pack"});
Object.assign(I18N.ar.ui, {"sh_crumb": "المتجر", "sh_find": "ابحث عن منتوج", "sh_cheese": "الجبن الطازج", "sh_oil": "زيت الزيتون", "sh_wood": "الطواطم والخشب", "sh_none": "لا يوجد منتوج. جرّب كلمة أخرى أو «الكل».", "sh_totems": "زيتونة · استراحة · عين · أرض · تراث · حصان · مجموعة"});

// v6
Object.assign(I18N.fr.ui, {"menu": "Menu", "sh_see": "Voir les produits", "sh_close": "Fermer", "sh_add": "Ajouter au panier", "sh_v1": "Huilerie Ben Yedder", "sh_v5": "Créations en bois · Denden"});
Object.assign(I18N.en.ui, {"menu": "Menu", "sh_see": "View products", "sh_close": "Close", "sh_add": "Add to basket", "sh_v1": "Ben Yedder Oil Mill", "sh_v5": "Wooden creations · Denden"});
Object.assign(I18N.ar.ui, {"menu": "القائمة", "sh_see": "عرض المنتوجات", "sh_close": "إغلاق", "sh_add": "أضف إلى السلة", "sh_v1": "معصرة بن يدر", "sh_v5": "إبداعات خشبية · الدندان"});

// v7 : catalogue, fiche produit, panier, pied de page enrichi
I18N.fr.shop = {
  cur: 'TND', from: 'À partir de : {p}', quote: 'Sur devis / à confirmer', piece: 'Pièce : {p}', pack: 'Pack 6 pièces : {p}',
  pilot: 'Tarifs repères à confirmer au pilote.',
  grid: 'Grille', list: 'Liste', view: 'Affichage', sort: 'Trier par', s_rel: 'Pertinence', s_az: 'Nom A–Z', s_za: 'Nom Z–A', s_up: 'Prix croissant', s_down: 'Prix décroissant',
  count1: '1 article', countN: '{n} articles', sub: 'Fromage frais', all: 'Tous les produits',
  format: 'Poids / format', capacity: 'Contenance', variety: 'Variété', model: 'Modèle', other: 'Autre', otherCap: 'Précisez la contenance souhaitée', otherCapPh: 'Ex. : bidon de 10 L', otherCapReq: 'Indiquez la contenance souhaitée.', otherReq: 'Veuillez écrire votre commande pour « Autre ».',
  qty: 'Quantité', minus: 'Diminuer la quantité', plus: 'Augmenter la quantité', ref: 'Prix repère', unit: 'Prix unitaire', lineSub: 'Sous-total',
  compare: 'Comparer', compared: '✓ Au comparateur', wish: '♡ Liste d’envies', wished: '♥ Dans mes envies', wishT: 'Liste d’envies', compareT: 'Comparateur', compareMax: 'Comparateur limité à 3 produits : retirez-en un.', emptyWish: 'Votre liste d’envies est vide.', emptyCompare: 'Aucun produit à comparer.', remove: 'Retirer', open: 'Voir la fiche', category: 'Catégorie', formats: 'Formats et prix repères',
  shareL: 'Partager', copy: 'Copier le lien', copied: 'Lien copié', copyFail: 'Copiez l’adresse dans la barre du navigateur.',
  r1: 'Sécurité', r1t: 'Aucun paiement en ligne dans ce prototype. Politique à confirmer.', r2: 'Livraison', r2t: 'Retrait ou livraison sur précommande. Zones et délais à confirmer.', r3: 'Retour', r3t: 'Conditions de retour des produits frais à confirmer.', proto: 'prototype / à confirmer',
  added: 'Produit ajouté au panier avec succès', cont: 'Continuer mes achats', order: 'Commander', cart: 'Mon panier', openCart: 'Ouvrir le panier', close: 'Fermer', cartSub: 'Sous-total du panier', emptyCart: 'Votre panier est vide.', quoteN: 'Articles sur devis non inclus dans le total : {n}', delivery: 'Livraison (repère, à confirmer)', total: 'Total estimé', tbc: 'À confirmer', limit: 'Quantité limitée à 20 par article.',
  search: 'Recherche rapide', searchPh: 'Rechercher un produit…', noResult: 'Aucun produit trouvé.',
  waTitle: 'LAMA’GINA : précommande (simulation)', waName: 'Nom', sendOrder: 'Ouvrir WhatsApp',
  d_ricotta: 'Fromage frais, à préciser selon l’arrivage.', d_sicilien: 'Fromage de type sicilien, selon disponibilité.'
};
I18N.en.shop = {
  cur: 'TND', from: 'From: {p}', quote: 'Quote on request / to be confirmed', piece: 'Piece: {p}', pack: '6-piece pack: {p}',
  pilot: 'Indicative prices, to be confirmed during the pilot.',
  grid: 'Grid', list: 'List', view: 'View', sort: 'Sort by', s_rel: 'Relevance', s_az: 'Name A–Z', s_za: 'Name Z–A', s_up: 'Price: low to high', s_down: 'Price: high to low',
  count1: '1 item', countN: '{n} items', sub: 'Fresh cheese', all: 'All products',
  format: 'Weight / format', capacity: 'Capacity', variety: 'Variety', model: 'Model', other: 'Other', otherCap: 'Specify the capacity you want', otherCapPh: 'E.g. 10 L can', otherCapReq: 'Please enter the capacity you want.', otherReq: 'Please write your order for “Other”.',
  qty: 'Quantity', minus: 'Decrease quantity', plus: 'Increase quantity', ref: 'Indicative price', unit: 'Unit price', lineSub: 'Subtotal',
  compare: 'Compare', compared: '✓ Comparing', wish: '♡ Wishlist', wished: '♥ In wishlist', wishT: 'Wishlist', compareT: 'Comparison', compareMax: 'You can compare up to 3 products: remove one first.', emptyWish: 'Your wishlist is empty.', emptyCompare: 'No product to compare.', remove: 'Remove', open: 'View product', category: 'Category', formats: 'Formats and indicative prices',
  shareL: 'Share', copy: 'Copy link', copied: 'Link copied', copyFail: 'Copy the address from the browser bar.',
  r1: 'Security', r1t: 'No online payment in this prototype. Policy to be confirmed.', r2: 'Delivery', r2t: 'Pickup or delivery on pre-order. Areas and lead times to be confirmed.', r3: 'Returns', r3t: 'Return conditions for fresh products to be confirmed.', proto: 'prototype / to be confirmed',
  added: 'Product successfully added to your basket', cont: 'Continue shopping', order: 'Order', cart: 'My basket', openCart: 'Open basket', close: 'Close', cartSub: 'Basket subtotal', emptyCart: 'Your basket is empty.', quoteN: 'Quote-only items not included in the total: {n}', delivery: 'Delivery (indicative, to be confirmed)', total: 'Estimated total', tbc: 'To be confirmed', limit: 'Quantity is limited to 20 per item.',
  search: 'Quick search', searchPh: 'Search a product…', noResult: 'No product found.',
  waTitle: 'LAMA’GINA: pre-order (simulation)', waName: 'Name', sendOrder: 'Open WhatsApp',
  d_ricotta: 'Fresh cheese, details depend on the batch.', d_sicilien: 'Sicilian-style cheese, subject to availability.'
};
I18N.ar.shop = {
  cur: 'د.ت', from: 'ابتداءً من: {p}', quote: 'حسب الطلب / للتأكيد', piece: 'القطعة: {p}', pack: 'مجموعة 6 قطع: {p}',
  pilot: 'أسعار استرشادية تُؤكَّد خلال المرحلة التجريبية.',
  grid: 'شبكة', list: 'قائمة', view: 'العرض', sort: 'الترتيب حسب', s_rel: 'الأنسب', s_az: 'الاسم (أ–ي)', s_za: 'الاسم (ي–أ)', s_up: 'السعر تصاعدياً', s_down: 'السعر تنازلياً',
  count1: 'منتوج واحد', countN: 'عدد المنتوجات: {n}', sub: 'الجبن الطازج', all: 'كل المنتوجات',
  format: 'الوزن / الحجم', capacity: 'السعة', variety: 'النوع', model: 'النموذج', other: 'آخر', otherCap: 'حدّد السعة المطلوبة', otherCapPh: 'مثال: وعاء 10 لتر', otherCapReq: 'أدخل السعة المطلوبة.', otherReq: 'اكتب طلبك في خانة «آخر».',
  qty: 'الكمية', minus: 'إنقاص الكمية', plus: 'زيادة الكمية', ref: 'السعر الاسترشادي', unit: 'سعر الوحدة', lineSub: 'المجموع الفرعي',
  compare: 'قارن', compared: '✓ في المقارنة', wish: '♡ قائمة الأمنيات', wished: '♥ في أمنياتي', wishT: 'قائمة الأمنيات', compareT: 'المقارنة', compareMax: 'يمكن مقارنة 3 منتوجات كحد أقصى: احذف أحدها.', emptyWish: 'قائمة أمنياتك فارغة.', emptyCompare: 'لا يوجد منتوج للمقارنة.', remove: 'حذف', open: 'عرض المنتوج', category: 'الصنف', formats: 'الأحجام والأسعار الاسترشادية',
  shareL: 'مشاركة', copy: 'نسخ الرابط', copied: 'تم نسخ الرابط', copyFail: 'انسخ العنوان من شريط المتصفح.',
  r1: 'الأمان', r1t: 'لا يوجد دفع إلكتروني في هذا النموذج. السياسة للتأكيد.', r2: 'التوصيل', r2t: 'استلام أو توصيل بطلب مسبق. المناطق والآجال للتأكيد.', r3: 'الإرجاع', r3t: 'شروط إرجاع المنتجات الطازجة للتأكيد.', proto: 'نموذج / للتأكيد',
  added: 'تمت إضافة المنتوج إلى السلة بنجاح', cont: 'مواصلة التسوق', order: 'اطلب', cart: 'سلتي', openCart: 'فتح السلة', close: 'إغلاق', cartSub: 'المجموع الفرعي للسلة', emptyCart: 'سلتك فارغة.', quoteN: 'منتوجات حسب الطلب غير محتسبة في المجموع: {n}', delivery: 'التوصيل (استرشادي، للتأكيد)', total: 'المجموع التقديري', tbc: 'للتأكيد', limit: 'الكمية محدودة بـ20 لكل منتوج.',
  search: 'بحث سريع', searchPh: 'ابحث عن منتوج…', noResult: 'لا يوجد منتوج.',
  waTitle: 'لاما جينا: طلب مسبق (محاكاة)', waName: 'الاسم', sendOrder: 'فتح واتساب',
  d_ricotta: 'جبن طازج، التفاصيل حسب التوفر.', d_sicilien: 'جبن صقلي، حسب التوفر.'
};
I18N.fr.boutique.vRicotta = 'Ricotta'; I18N.en.boutique.vRicotta = 'Ricotta'; I18N.ar.boutique.vRicotta = 'ريكوتا';
I18N.fr.boutique.p7Desc = 'Collection en bois inspirée des 6 étapes (olive, pause, source, terre, patrimoine, cheval) : à la pièce ou en porte-clés complet de 6 pièces. Tarifs repères à confirmer au pilote.';
I18N.en.boutique.p7Desc = 'Wooden collection inspired by the 6 stops (olive, break, spring, land, heritage, horse): single pieces or a complete 6-piece keychain. Indicative prices to be confirmed during the pilot.';
I18N.ar.boutique.p7Desc = 'مجموعة خشبية مستوحاة من المحطات الست (الزيتون، الاستراحة، العين، الأرض، التراث، الخيل): بالقطعة أو ميدالية كاملة من 6 قطع. أسعار استرشادية تُؤكَّد خلال المرحلة التجريبية.';

// Pied de page v7 (« f7 »)
I18N.fr.f7 = {
  logi: 'Logistique & infos', zones: 'Zones de livraison / retrait', zonesT: 'Retrait à Mornaguia et livraison dans le Grand Tunis envisagés. Zones exactes à confirmer.', mode: 'Mode & délai', modeT: 'Précommande zéro gaspillage : préparation à la demande. Délai à confirmer.', pay: 'Modalités de paiement', payT: 'Aucun paiement en ligne. Espèces au retrait ou à la livraison envisagées, à confirmer.', sav: 'Service clients (prototype)', savT: 'Service en cours de définition : horaires et contact à confirmer.',
  contact: 'Contact LAMA’GINA', perso: 'Particuliers', pro: 'Professionnels / Partenaires', phone: 'Téléphone', mobile: 'Mobile', mail: 'E-mail', tbc: 'à confirmer', wa: 'Écrire sur WhatsApp', waTbc: 'numéro à confirmer',
  project: 'Notre projet', charter: 'Charte & conditions', ct: 'Contact', map: 'Plan du site',
  news: 'Newsletter', newsT: 'Dates de sortie et arrivages du terroir.', newsLabel: 'Votre adresse e-mail', newsBtn: 'S’inscrire', newsOk: 'Merci ! Inscription simulée : aucune adresse n’a été envoyée ni enregistrée.', newsBad: 'Saisissez une adresse e-mail valide.', follow: 'Suivez-nous', insta: 'Instagram (compte à confirmer)', instaOn: 'Instagram LAMA’GINA'
};
I18N.en.f7 = {
  logi: 'Logistics & info', zones: 'Delivery / pickup areas', zonesT: 'Pickup in Mornaguia and delivery in Greater Tunis are being considered. Exact areas to be confirmed.', mode: 'Method & lead time', modeT: 'Zero-waste pre-order: prepared on request. Lead time to be confirmed.', pay: 'Payment methods', payT: 'No online payment. Cash on pickup or delivery is being considered, to be confirmed.', sav: 'Customer service (prototype)', savT: 'Service being defined: hours and contact to be confirmed.',
  contact: 'Contact LAMA’GINA', perso: 'Individuals', pro: 'Businesses / Partners', phone: 'Phone', mobile: 'Mobile', mail: 'Email', tbc: 'to be confirmed', wa: 'Message us on WhatsApp', waTbc: 'number to be confirmed',
  project: 'Our project', charter: 'Charter & conditions', ct: 'Contact', map: 'Site map',
  news: 'Newsletter', newsT: 'Outing dates and seasonal produce.', newsLabel: 'Your email address', newsBtn: 'Subscribe', newsOk: 'Thank you! Simulated sign-up: no address was sent or stored.', newsBad: 'Enter a valid email address.', follow: 'Follow us', insta: 'Instagram (account to be confirmed)', instaOn: 'LAMA’GINA on Instagram'
};
I18N.ar.f7 = {
  logi: 'التنظيم والمعلومات', zones: 'مناطق التوصيل / الاستلام', zonesT: 'يُنظر في الاستلام بالمرناقية والتوصيل بتونس الكبرى. المناطق الدقيقة للتأكيد.', mode: 'الطريقة والآجال', modeT: 'طلب مسبق دون تبذير: التحضير حسب الطلب. الآجال للتأكيد.', pay: 'طرق الدفع', payT: 'لا دفع إلكتروني. يُنظر في الدفع نقداً عند الاستلام أو التوصيل، للتأكيد.', sav: 'خدمة الحرفاء (نموذج)', savT: 'الخدمة قيد التحديد: التوقيت والاتصال للتأكيد.',
  contact: 'اتصل بـ LAMA’GINA', perso: 'الأفراد', pro: 'المهنيون / الشركاء', phone: 'الهاتف', mobile: 'الجوال', mail: 'البريد الإلكتروني', tbc: 'للتأكيد', wa: 'راسلنا على واتساب', waTbc: 'الرقم للتأكيد',
  project: 'مشروعنا', charter: 'الميثاق والشروط', ct: 'اتصل بنا', map: 'خريطة الموقع',
  news: 'النشرة البريدية', newsT: 'مواعيد الرحلات ووصول منتوجات الموسم.', newsLabel: 'بريدك الإلكتروني', newsBtn: 'اشترك', newsOk: 'شكراً! تسجيل محاكى: لم يُرسل أي عنوان ولم يُحفظ.', newsBad: 'أدخل بريداً إلكترونياً صحيحاً.', follow: 'تابعونا', insta: 'إنستغرام (الحساب للتأكيد)', instaOn: 'LAMA’GINA على إنستغرام'
};
Object.assign(I18N.fr.ui, { ft_privT: 'Panier, liste d’envies, comparateur, réservations simulées, favoris, avis et langue sont gardés dans ce navigateur. La newsletter n’enregistre rien. WhatsApp ne part que si vous envoyez le message. Les polices sont chargées depuis Google Fonts.' });
Object.assign(I18N.en.ui, { ft_privT: 'Basket, wishlist, comparison, simulated bookings, favourites, reviews and language are stored in this browser. The newsletter stores nothing. WhatsApp is only sent if you send the message. Fonts load from Google Fonts.' });
Object.assign(I18N.ar.ui, { ft_privT: 'تُحفظ السلة وقائمة الأمنيات والمقارنة والحجوزات المحاكاة والمفضلة والآراء واللغة في هذا المتصفح. النشرة البريدية لا تحفظ شيئاً. لا تُرسل رسالة واتساب إلا إذا أرسلتها. تُحمّل الخطوط من Google Fonts.' });

// Lien Instagram officiel : vide tant que le compte n’est pas confirmé.
const INSTAGRAM_URL = '';

// Textes alternatifs des images
I18N.fr.alt = {
  e1: 'Illustration : découverte agricole et oléicole', e2: 'Illustration : ateliers culinaires traditionnels', e3: 'Illustration : nature et randonnée douce', e4: 'Illustration : immersion à la ferme', e5: 'Illustration : patrimoine culturel et spirituel', e6: 'Illustration : découverte équestre',
  t1: 'Huilerie Ben Yedder', t2: 'Aïn Essid', t3: 'Ferme à Hmaïem', t4: 'Sidi Ali El Hattab', prod: 'Illustration : {n}'
};
I18N.en.alt = {
  e1: 'Illustration: farming and olive discovery', e2: 'Illustration: traditional cooking workshops', e3: 'Illustration: nature and gentle hiking', e4: 'Illustration: farm immersion', e5: 'Illustration: cultural and spiritual heritage', e6: 'Illustration: introduction to horse riding',
  t1: 'Ben Yedder Oil Mill', t2: 'Aïn Essid', t3: 'Farm in Hmaïem', t4: 'Sidi Ali El Hattab', prod: 'Illustration: {n}'
};
I18N.ar.alt = {
  e1: 'رسم: اكتشاف الفلاحة والزيتون', e2: 'رسم: ورشات الطبخ التقليدي', e3: 'رسم: الطبيعة والمشي الخفيف', e4: 'رسم: معايشة الضيعة', e5: 'رسم: التراث الثقافي والروحي', e6: 'رسم: مدخل إلى ركوب الخيل',
  t1: 'معصرة بن يدر', t2: 'عين الصيد', t3: 'ضيعة في حمايم', t4: 'سيدي علي الحطاب', prod: 'رسم: {n}'
};

// Textes du récapitulatif de réservation absents en v6 (affichaient « undefined »)
Object.assign(I18N.fr.reservation, { notProvided: 'Non renseigné', again: 'Nouvelle demande' });
Object.assign(I18N.en.reservation, { notProvided: 'Not provided', again: 'New request' });
Object.assign(I18N.ar.reservation, { notProvided: 'غير مذكور', again: 'طلب جديد' });


// v8 : apparence
I18N.fr.theme = { titre: 'Apparence', light: 'Clair', dark: 'Sombre', auto: 'Auto (système)' };
I18N.en.theme = { titre: 'Appearance', light: 'Light', dark: 'Dark', auto: 'Auto (system)' };
I18N.ar.theme = { titre: 'المظهر', light: 'فاتح', dark: 'داكن', auto: 'تلقائي (النظام)' };

// v8 : page circuit. a1faq–a3faq : les réponses FAQ étaient écrasées par les noms de lieux (ui.a1–a3)
I18N.fr.c8 = { sur: 'Circuit d’une journée · Mornaguia', duree: 'Durée', dureeV: '10 h', navette: 'Navette', navetteD: 'Depuis Tunis, incluse (à confirmer)', langues: 'Langues', languesD: 'Guide local (à confirmer)', flex: 'Flexibilité', flexV: '24 h', flexD: 'Annulation ou report (à confirmer)', proto: 'Prototype : horaires, partenariats et tarifs à confirmer.', carte: 'Schéma des dix étapes dans l’ordre du programme' };
I18N.en.c8 = { sur: 'One-day route · Mornaguia', duree: 'Duration', dureeV: '10 h', navette: 'Shuttle', navetteD: 'From Tunis, included (to be confirmed)', langues: 'Languages', languesD: 'Local guide (to be confirmed)', flex: 'Flexibility', flexV: '24 h', flexD: 'Cancel or reschedule (to be confirmed)', proto: 'Prototype: times, partnerships and prices to be confirmed.', carte: 'Diagram of the ten stops in programme order' };
I18N.ar.c8 = { sur: 'مسار ليوم واحد · المرناقية', duree: 'المدة', dureeV: '10 ساعات', navette: 'النقل', navetteD: 'من تونس، مشمول (للتأكيد)', langues: 'اللغات', languesD: 'مرافق محلي (للتأكيد)', flex: 'المرونة', flexV: '24 ساعة', flexD: 'إلغاء أو تأجيل (للتأكيد)', proto: 'نموذج أولي: التوقيت والشراكات والأسعار للتأكيد.', carte: 'رسم للمحطات العشر حسب ترتيب البرنامج' };
I18N.fr.ui.less = 'Réduire'; I18N.en.ui.less = 'Show less'; I18N.ar.ui.less = 'عرض أقل';
Object.assign(I18N.fr.ui, { a1faq: 'Oui, accompagnés d’un adulte.', a2faq: 'Chaussures fermées, chapeau et tenue adaptée.', a3faq: 'Non, elle dépend de l’encadrement et de la météo.' });
Object.assign(I18N.en.ui, { a1faq: 'Yes, with an adult.', a2faq: 'Closed shoes, a hat and suitable clothes.', a3faq: 'No, it depends on supervision and weather.' });
Object.assign(I18N.ar.ui, { a1faq: 'نعم، برفقة شخص بالغ.', a2faq: 'حذاء مغلق وقبعة ولباس مناسب.', a3faq: 'لا، حسب التأطير والطقس.' });

// v9 : fromage frais, fiche à onglets, partenaire bois
const AJOUTS = {
  fr: {
    noms: { vPersil: 'Fromage au persil', vBasilic: 'Fromage au basilic', vCuit: 'Fromage sicilien Cuit', vCarre: 'Fromage carré sans sel' },
    shop: {
      weight: 'Poids', wishAdd: 'Ajouter à ma liste d’envies', compareAdd: 'Ajouter pour comparer', quick: 'Aperçu rapide',
      tabDesc: 'Description', tabDet: 'Détails du produit', same: 'Dans la même catégorie', keepDays: 'À consommer de préférence', days: '{n} jours après fabrication', keepTemp: 'Conservation', maxTemp: '{n} degrés maximum',
      woodSur: 'Partenaire local', woodAlt: 'Artisanat du bois', woodNote: 'Pièces et tarifs à confirmer avec l’artisan.', woodCta: 'Nous contacter',
      d_persil: 'Fromage frais parfumé au persil. Composition, durée de conservation et température à confirmer avec le producteur.',
      d_basilic: 'Dans notre gamme de fromage frais, nous proposons aussi du Fromage au Basilic, fabriqué à partir de lait pasteurisé, du sel, de l\'ail et bien évidemment du Basilic. Au goût frais et bien parfumé avec la légèreté en plus ! Fromage 100% lait de ferme pasteurisé et demi-sel. À consommer de préférence 6 jours à partir de la date de fabrication. À conserver à 8 degrés maximum.',
      d_cuit: 'Quand la Sicile vient rencontrer la Tunisie, le Sicilien Cuit vient de naître ! Un fromage frais à la fois cuit, salé et poivré. Fromage 100% lait de ferme pasteurisé et demi-sel. À consommer de préférence 21 jours à partir de la date de fabrication. À conserver à 8 degrés maximum.',
      d_carre: 'Fromage blanc, frais avec un égouttage traditionnel, lent et naturel permettant de retrouver le goût typique du lait et de conserver une texture lisse et crémeuse. En lamelles avec pain de campagne et miel, en dés en salade ou nature. Fromage 100% lait de ferme pasteurisé et sans sel. À consommer de préférence 6 jours à partir de la date de fabrication. À conserver à 8 degrés maximum.'
    }
  },
  en: {
    noms: { vPersil: 'Parsley cheese', vBasilic: 'Basil cheese', vCuit: 'Cooked Sicilian cheese', vCarre: 'Unsalted square cheese' },
    shop: {
      weight: 'Weight', wishAdd: 'Add to my wishlist', compareAdd: 'Add to compare', quick: 'Quick view',
      tabDesc: 'Description', tabDet: 'Product details', same: 'In the same category', keepDays: 'Best before', days: '{n} days after production', keepTemp: 'Storage', maxTemp: '{n} degrees maximum',
      woodSur: 'Local partner', woodAlt: 'Woodcraft', woodNote: 'Pieces and prices to be confirmed with the craftsman.', woodCta: 'Contact us',
      d_persil: 'Fresh cheese flavoured with parsley. Ingredients, shelf life and temperature to be confirmed with the producer.',
      d_basilic: 'Our fresh cheese range also includes basil cheese, made from pasteurised milk, salt, garlic and, of course, basil. Fresh, fragrant and light. 100% pasteurised farm milk, semi-salted. Best within 6 days of production. Store at 8 degrees maximum.',
      d_cuit: 'Sicily meets Tunisia in the cooked Sicilian: a fresh cheese that is cooked, salted and peppered. 100% pasteurised farm milk, semi-salted. Best within 21 days of production. Store at 8 degrees maximum.',
      d_carre: 'Fresh white cheese, drained slowly and naturally in the traditional way to keep the taste of milk and a smooth, creamy texture. Enjoy sliced with country bread and honey, diced in salads or on its own. 100% pasteurised farm milk, unsalted. Best within 6 days of production. Store at 8 degrees maximum.'
    }
  },
  ar: {
    noms: { vPersil: 'جبن بالمعدنوس', vBasilic: 'جبن بالحبق', vCuit: 'جبن صقلي مطبوخ', vCarre: 'جبن مربّع دون ملح' },
    shop: {
      weight: 'الوزن', wishAdd: 'أضف إلى قائمة أمنياتي', compareAdd: 'أضف للمقارنة', quick: 'معاينة سريعة',
      tabDesc: 'الوصف', tabDet: 'تفاصيل المنتوج', same: 'من نفس الصنف', keepDays: 'يُفضّل استهلاكه', days: 'خلال {n} يوماً من تاريخ الصنع', keepTemp: 'الحفظ', maxTemp: '{n} درجات كحد أقصى',
      woodSur: 'شريك محلي', woodAlt: 'الحرف الخشبية', woodNote: 'القطع والأسعار للتأكيد مع الحرفي.', woodCta: 'اتصل بنا',
      d_persil: 'جبن طازج بنكهة المعدنوس. المكونات ومدة الحفظ ودرجة الحرارة للتأكيد مع المنتج.',
      d_basilic: 'ضمن تشكيلة الجبن الطازج نقترح أيضاً جبن الحبق، المصنوع من حليب مبستر وملح وثوم وحبق. طعم طازج ومعطّر وخفيف. 100% حليب ضيعة مبستر، نصف مملّح. يُفضّل استهلاكه خلال 6 أيام من تاريخ الصنع. يُحفظ في 8 درجات كحد أقصى.',
      d_cuit: 'حين تلتقي صقلية بتونس يولد الصقلي المطبوخ: جبن طازج مطبوخ ومملّح ومفلفل. 100% حليب ضيعة مبستر، نصف مملّح. يُفضّل استهلاكه خلال 21 يوماً من تاريخ الصنع. يُحفظ في 8 درجات كحد أقصى.',
      d_carre: 'جبن أبيض طازج بتصفية تقليدية بطيئة وطبيعية تحافظ على مذاق الحليب وعلى قوام ناعم ودسم. يؤكل شرائح مع خبز الريف والعسل، أو مكعبات في السلطة، أو كما هو. 100% حليب ضيعة مبستر، دون ملح. يُفضّل استهلاكه خلال 6 أيام من تاريخ الصنع. يُحفظ في 8 درجات كحد أقصى.'
    }
  }
};
Object.entries(AJOUTS).forEach(([l, a]) => { Object.assign(I18N[l].boutique, a.noms); Object.assign(I18N[l].shop, a.shop); });
I18N.fr.shop.d_ricotta = 'Fromage frais à la texture granuleuse et à la saveur douce. Détails selon l’arrivage, à confirmer.';
I18N.en.shop.d_ricotta = 'Fresh cheese with a grainy texture and mild taste. Details depend on the batch, to be confirmed.';
I18N.ar.shop.d_ricotta = 'جبن طازج بقوام حبيبي ومذاق لطيف. التفاصيل حسب التوفر، للتأكيد.';

// Extension du système data-i18n : alt, aria-label, et évènement « lg:lang » après chaque changement
const traduireBase = applyTranslations;
applyTranslations = (lang) => {
  traduireBase(lang);
  [['data-i18n-alt', 'alt'], ['data-i18n-aria', 'aria-label']].forEach(([data, attr]) => {
    document.querySelectorAll(`[${data}]`).forEach((el) => {
      const v = getByPath(I18N[lang] || I18N.fr, el.getAttribute(data));
      if (typeof v === 'string') el.setAttribute(attr, v);
    });
  });
  document.dispatchEvent(new CustomEvent('lg:lang', { detail: lang }));
};
