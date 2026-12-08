/* Iconic Doll — boutique de mode féminine (Mauritanie)
   Données enregistrées dans le navigateur (localStorage). */

const STORE_KEY = "boutiqueLallaData";
const CART_KEY = "boutiqueLallaCart";
const LANG_KEY = "boutiqueLallaLang";

const CATEGORIES = [
  { id: "all", fr: "Tout", ar: "الكل" },
  { id: "melhfa", fr: "Melhfas & voiles", ar: "ملاحف وأوشحة" },
  { id: "robes", fr: "Robes", ar: "فساتين" },
  { id: "abayas", fr: "Abayas", ar: "عبايات" },
  { id: "bijoux", fr: "Bijoux", ar: "مجوهرات" },
  { id: "parfums", fr: "Parfums & encens", ar: "عطور وبخور" },
  { id: "beaute", fr: "Henné & beauté", ar: "حناء وتجميل" },
  { id: "sacs", fr: "Sacs & chaussures", ar: "حقائب وأحذية" },
  { id: "accessoires", fr: "Accessoires", ar: "إكسسوارات" }
];

const PALETTE = {
  melhfa: ["#c94f7c", "#f2a7c3"], robes: ["#e0729b", "#fbd0de"], abayas: ["#6b3a57", "#b07a98"],
  bijoux: ["#c9963a", "#f3dca3"], parfums: ["#9b6bb8", "#dcc3ec"], beaute: ["#e08a8a", "#fbd3c9"],
  sacs: ["#b5637f", "#eab4c6"], accessoires: ["#8d5fa8", "#e6c6ef"]
};

const ICONS = {
  melhfa: '<path d="M32 6c-9 0-15 7-15 16 0 6 2 10 2 14L10 58h44L45 36c0-4 2-8 2-14 0-9-6-16-15-16Z"/><path d="M22 30c6 4 14 4 20 0"/>',
  robes: '<path d="M24 6h16l-2 12 12 40H14l12-40-2-12Z"/><path d="M26 18h12"/>',
  abayas: '<path d="M22 6h20l4 14 6 38H12l6-38 4-14Z"/><path d="M32 6v52"/>',
  bijoux: '<circle cx="32" cy="38" r="16"/><path d="M24 12l8 10 8-10"/><circle cx="32" cy="38" r="5"/>',
  parfums: '<rect x="18" y="22" width="28" height="34" rx="6"/><path d="M26 22v-8h12v8M28 8h8"/>',
  beaute: '<path d="M18 46c6-18 22-28 28-34 2 10-2 28-18 36"/><path d="M14 52l10-8"/>',
  sacs: '<path d="M12 22h40l-4 34H16l-4-34Z"/><path d="M22 22a10 10 0 0 1 20 0"/>',
  accessoires: '<circle cx="20" cy="36" r="10"/><circle cx="44" cy="36" r="10"/><path d="M30 36h4M10 34l-4-8M54 34l4-8"/>'
};

const DEFAULT_DATA = {
  settings: { name: "Iconic Doll", whatsapp: "22247478247", feeNkc: 100, feeOther: 300 },
  products: [
    { id: "p1", name: "Melhfa voile de Tunis", nameAr: "ملحفة فوال تونسي", cat: "melhfa", price: 1800, old: 2200, stock: 15, colors: ["Bleu nuit", "Noir", "Bordeaux"], desc: "Voile léger et fluide, idéal pour la chaleur. 4,5 m.", descAr: "فوال خفيف وناعم، مثالي للحر. 4.5 متر." },
    { id: "p2", name: "Melhfa khart imprimée", nameAr: "ملحفة خرط مطبوعة", cat: "melhfa", price: 1200, stock: 25, colors: ["Rose", "Vert", "Jaune"], desc: "Coton imprimé, couleurs vives, pour tous les jours.", descAr: "قطن مطبوع بألوان زاهية للاستعمال اليومي." },
    { id: "p3", name: "Melhfa mariage brodée", nameAr: "ملحفة عرس مطرزة", cat: "melhfa", price: 4500, stock: 6, colors: ["Blanc", "Doré", "Rose poudré"], desc: "Voile brodé à la main avec perles, pour les grandes occasions.", descAr: "فوال مطرز يدويا باللؤلؤ للمناسبات الكبيرة." },
    { id: "p4", name: "Melhfa indigo (nila)", nameAr: "ملحفة نيلة", cat: "melhfa", price: 2500, stock: 8, colors: ["Indigo"], desc: "Teinture indigo traditionnelle, tissu épais et brillant.", descAr: "صبغة نيلة تقليدية، قماش سميك ولامع." },
    { id: "p5", name: "Robe longue d'intérieur", nameAr: "فستان منزلي طويل", cat: "robes", price: 900, stock: 30, colors: ["Beige", "Bleu", "Lilas"], sizes: ["S", "M", "L", "XL"], desc: "Robe confortable en coton, à porter sous la melhfa.", descAr: "فستان قطني مريح يلبس تحت الملحفة." },
    { id: "p6", name: "Robe de soirée satinée", nameAr: "فستان سهرة ساتان", cat: "robes", price: 3200, old: 3800, stock: 7, colors: ["Émeraude", "Bordeaux", "Noir"], sizes: ["S", "M", "L", "XL"], desc: "Satin fluide, manches longues, coupe élégante.", descAr: "ساتان ناعم بأكمام طويلة وقصة أنيقة." },
    { id: "p7", name: "Abaya noire brodée", nameAr: "عباية سوداء مطرزة", cat: "abayas", price: 2800, stock: 10, colors: ["Noir"], sizes: ["52", "54", "56", "58"], desc: "Crêpe de qualité avec broderie dorée aux manches.", descAr: "كريب عالي الجودة مع تطريز ذهبي على الأكمام." },
    { id: "p8", name: "Abaya kimono beige", nameAr: "عباية كيمونو بيج", cat: "abayas", price: 2400, stock: 0, colors: ["Beige", "Taupe"], sizes: ["52", "54", "56"], desc: "Coupe ouverte moderne, tissu léger.", descAr: "قصة مفتوحة عصرية وقماش خفيف." },
    { id: "p9", name: "Parure dorée mariage", nameAr: "طقم ذهبي للعرس", cat: "bijoux", price: 3500, stock: 5, colors: ["Doré"], desc: "Collier, boucles d'oreilles et bracelet assortis.", descAr: "عقد وأقراط وسوار متناسقة." },
    { id: "p10", name: "Bracelets traditionnels (lot de 6)", nameAr: "أساور تقليدية (6 قطع)", cat: "bijoux", price: 600, stock: 40, colors: ["Doré", "Argenté"], desc: "Bracelets fins inspirés des bijoux maures.", descAr: "أساور رفيعة مستوحاة من الحلي الموريتانية." },
    { id: "p11", name: "Encens thiouraye", nameAr: "بخور", cat: "parfums", price: 400, stock: 50, desc: "Mélange parfumé maison, pot de 250 g.", descAr: "خلطة بخور منزلية معطرة، علبة 250 غ." },
    { id: "p12", name: "Parfum oud & rose", nameAr: "عطر عود وورد", cat: "parfums", price: 1500, old: 1800, stock: 12, desc: "Eau de parfum orientale, tenue longue durée, 100 ml.", descAr: "عطر شرقي يدوم طويلا، 100 مل." },
    { id: "p13", name: "Henné naturel + kit", nameAr: "حناء طبيعية مع الأدوات", cat: "beaute", price: 350, stock: 60, desc: "Henné en poudre de qualité, scotch et cônes inclus.", descAr: "حناء عالية الجودة مع اللاصق والأقماع." },
    { id: "p14", name: "Sac à main cuir", nameAr: "حقيبة يد جلدية", cat: "sacs", price: 2200, stock: 9, colors: ["Camel", "Noir"], desc: "Sac élégant avec bandoulière amovible.", descAr: "حقيبة أنيقة مع حزام كتف قابل للنزع." },
    { id: "p15", name: "Sandales dorées", nameAr: "صنادل ذهبية", cat: "sacs", price: 1100, stock: 14, colors: ["Doré", "Argenté"], sizes: ["37", "38", "39", "40", "41"], desc: "Sandales plates confortables pour les fêtes.", descAr: "صنادل مسطحة مريحة للحفلات." },
    { id: "p16", name: "Melhfa légère ghaza", nameAr: "ملحفة غزة خفيفة", cat: "melhfa", price: 1500, stock: 20, colors: ["Blanc", "Ciel", "Rose"], desc: "Voile très léger et respirant, parfait pour l'été.", descAr: "فوال خفيف جدا ومريح، مثالي للصيف." },
    { id: "p17", name: "Melhfa dégradé tie-dye", nameAr: "ملحفة متدرجة الألوان", cat: "melhfa", price: 2000, old: 2400, stock: 12, colors: ["Orange", "Violet", "Turquoise"], desc: "Teinture artisanale en dégradé, chaque pièce est unique.", descAr: "صباغة يدوية متدرجة، كل قطعة فريدة." },
    { id: "p18", name: "Melhfa soie (harir)", nameAr: "ملحفة حرير", cat: "melhfa", price: 3800, stock: 5, colors: ["Champagne", "Noir", "Vert sapin"], desc: "Soie fluide et brillante pour les soirées et les mariages.", descAr: "حرير ناعم ولامع للسهرات والأعراس." },
    { id: "p19", name: "Robe caftan brodée", nameAr: "قفطان مطرز", cat: "robes", price: 3500, stock: 6, colors: ["Bleu roi", "Bordeaux", "Blanc"], sizes: ["S", "M", "L", "XL"], desc: "Caftan aux broderies dorées, ceinture assortie.", descAr: "قفطان بتطريز ذهبي مع حزام متناسق." },
    { id: "p20", name: "Robe d'été fleurie", nameAr: "فستان صيفي مزهر", cat: "robes", price: 1300, stock: 18, colors: ["Jaune", "Rose", "Bleu"], sizes: ["S", "M", "L", "XL"], desc: "Coton léger à fleurs, manches 3/4.", descAr: "قطن خفيف مزهر بأكمام متوسطة." },
    { id: "p21", name: "Ensemble robe + voile", nameAr: "طقم فستان ووشاح", cat: "robes", price: 2600, old: 3000, stock: 10, colors: ["Mauve", "Beige", "Noir"], sizes: ["M", "L", "XL"], desc: "Robe et voile assortis, prêt à porter.", descAr: "فستان ووشاح متناسقان، جاهز للبس." },
    { id: "p22", name: "Abaya papillon", nameAr: "عباية فراشة", cat: "abayas", price: 2600, stock: 9, colors: ["Noir", "Bleu nuit"], sizes: ["52", "54", "56", "58"], desc: "Coupe papillon ample et élégante, tissu nidha.", descAr: "قصة فراشة واسعة وأنيقة، قماش نداء." },
    { id: "p23", name: "Abaya colorée lin", nameAr: "عباية كتان ملونة", cat: "abayas", price: 2300, stock: 11, colors: ["Rose poudré", "Vert d'eau", "Sable"], sizes: ["52", "54", "56"], desc: "Lin léger aux couleurs douces, boutons dorés.", descAr: "كتان خفيف بألوان هادئة وأزرار ذهبية." },
    { id: "p24", name: "Boucles d'oreilles pendantes", nameAr: "أقراط متدلية", cat: "bijoux", price: 450, stock: 35, colors: ["Doré", "Argenté"], desc: "Légères et brillantes, pour tous les jours.", descAr: "خفيفة ولامعة للاستعمال اليومي." },
    { id: "p25", name: "Collier de perles", nameAr: "عقد لؤلؤ", cat: "bijoux", price: 900, stock: 15, colors: ["Blanc nacré", "Rose"], desc: "Perles nacrées avec fermoir doré.", descAr: "لؤلؤ صدفي مع قفل ذهبي." },
    { id: "p26", name: "Montre dorée femme", nameAr: "ساعة نسائية ذهبية", cat: "bijoux", price: 1700, old: 2000, stock: 8, colors: ["Doré", "Or rose"], desc: "Bracelet maille fine, cadran nacré.", descAr: "سوار معدني رفيع وواجهة صدفية." },
    { id: "p27", name: "Musc blanc", nameAr: "مسك أبيض", cat: "parfums", price: 700, stock: 30, desc: "Musc doux et propre, flacon roll-on 12 ml.", descAr: "مسك ناعم ونظيف، عبوة 12 مل." },
    { id: "p28", name: "Bkhour luxe (dukhoon)", nameAr: "بخور فاخر (دخون)", cat: "parfums", price: 1200, stock: 20, desc: "Bois d'agar parfumé pour la maison et les vêtements.", descAr: "عود معطر للبيت والملابس." },
    { id: "p29", name: "Coffret cadeau parfums", nameAr: "علبة هدية عطور", cat: "parfums", price: 2900, stock: 6, desc: "Parfum, musc et bkhour dans un joli coffret.", descAr: "عطر ومسك وبخور في علبة جميلة." },
    { id: "p30", name: "Khôl naturel", nameAr: "كحل طبيعي", cat: "beaute", price: 200, stock: 45, desc: "Khôl traditionnel en poudre avec applicateur.", descAr: "كحل تقليدي مع المرود." },
    { id: "p31", name: "Huile d'argan pure", nameAr: "زيت أرغان أصلي", cat: "beaute", price: 600, stock: 25, desc: "Pour les cheveux et la peau, 50 ml.", descAr: "للشعر والبشرة، 50 مل." },
    { id: "p32", name: "Kit henné mariée", nameAr: "طقم حناء العروس", cat: "beaute", price: 900, stock: 10, desc: "Henné premium, modèles de motifs et huile pour fixer.", descAr: "حناء ممتازة مع نماذج نقوش وزيت للتثبيت." },
    { id: "p33", name: "Pochette de soirée", nameAr: "حقيبة سهرة صغيرة", cat: "sacs", price: 1200, stock: 12, colors: ["Doré", "Argenté", "Noir"], desc: "Pochette brillante avec chaînette.", descAr: "حقيبة لامعة صغيرة مع سلسلة." },
    { id: "p34", name: "Babouches brodées", nameAr: "نعال مطرزة", cat: "sacs", price: 800, stock: 20, colors: ["Rose", "Doré", "Blanc"], sizes: ["37", "38", "39", "40", "41"], desc: "Babouches confortables brodées à la main.", descAr: "نعال مريحة مطرزة يدويا." },
    { id: "p35", name: "Grand sac cabas", nameAr: "حقيبة كبيرة", cat: "sacs", price: 1500, stock: 10, colors: ["Camel", "Beige", "Noir"], desc: "Spacieux, idéal pour le marché et les voyages.", descAr: "واسعة، مثالية للسوق والسفر." },
    { id: "p36", name: "Melhfa coton bazin", nameAr: "ملحفة بزان قطنية", cat: "melhfa", price: 1700, stock: 16, colors: ["Blanc cassé", "Bleu ciel", "Vert menthe"], desc: "Coton bazin doux et résistant, pour tous les jours.", descAr: "قطن بزان ناعم ومتين للاستعمال اليومي." },
    { id: "p37", name: "Melhfa paillettes fête", nameAr: "ملحفة لامعة للحفلات", cat: "melhfa", price: 3200, old: 3600, stock: 7, colors: ["Or", "Argent", "Rose"], desc: "Voile scintillant pour les mariages et l'Aïd.", descAr: "فوال لامع للأعراس والعيد." },
    { id: "p38", name: "Melhfa noire classique", nameAr: "ملحفة سوداء كلاسيكية", cat: "melhfa", price: 1400, stock: 30, colors: ["Noir"], desc: "L'indispensable : voile noir opaque et élégant.", descAr: "الأساسية: فوال أسود أنيق وغير شفاف." },
    { id: "p39", name: "Robe longue plissée", nameAr: "فستان طويل بكسرات", cat: "robes", price: 1900, stock: 12, colors: ["Moutarde", "Rose", "Noir"], sizes: ["S", "M", "L", "XL"], desc: "Jupe plissée fluide, haut ajusté.", descAr: "تنورة بكسرات ناعمة وجزء علوي مضبوط." },
    { id: "p40", name: "Robe velours d'hiver", nameAr: "فستان مخمل شتوي", cat: "robes", price: 2400, stock: 8, colors: ["Bordeaux", "Bleu nuit", "Vert"], sizes: ["M", "L", "XL"], desc: "Velours chaud et doux pour les soirées fraîches.", descAr: "مخمل دافئ وناعم للأمسيات الباردة." },
    { id: "p41", name: "Abaya brodée de perles", nameAr: "عباية مطرزة باللؤلؤ", cat: "abayas", price: 3600, stock: 5, colors: ["Noir", "Gris anthracite"], sizes: ["52", "54", "56", "58"], desc: "Perles cousues main sur les manches et le col.", descAr: "لؤلؤ مخيط يدويا على الأكمام والياقة." },
    { id: "p42", name: "Abaya sport zippée", nameAr: "عباية عملية بسحاب", cat: "abayas", price: 1900, stock: 14, colors: ["Noir", "Kaki", "Marine"], sizes: ["52", "54", "56"], desc: "Pratique avec poches et fermeture éclair.", descAr: "عملية بجيوب وسحاب." },
    { id: "p43", name: "Bague dorée ajustable", nameAr: "خاتم ذهبي قابل للتعديل", cat: "bijoux", price: 350, stock: 40, colors: ["Doré", "Argenté"], desc: "S'adapte à toutes les tailles de doigt.", descAr: "يناسب جميع المقاسات." },
    { id: "p44", name: "Khalkhal (chaîne de cheville)", nameAr: "خلخال", cat: "bijoux", price: 500, stock: 25, colors: ["Doré", "Argenté"], desc: "Fine chaîne de cheville avec petites breloques.", descAr: "سلسلة كاحل رفيعة مع تعليقات صغيرة." },
    { id: "p45", name: "Parfum ambre & vanille", nameAr: "عطر عنبر وفانيليا", cat: "parfums", price: 1600, stock: 10, desc: "Notes chaudes et sucrées, 100 ml.", descAr: "روائح دافئة وحلوة، 100 مل." },
    { id: "p46", name: "Brûle-encens (mabkhara)", nameAr: "مبخرة", cat: "parfums", price: 950, stock: 12, colors: ["Doré", "Argenté", "Noir"], desc: "Mabkhara décorative en métal ciselé.", descAr: "مبخرة مزخرفة من المعدن المنقوش." },
    { id: "p47", name: "Crème éclaircissante naturelle", nameAr: "كريم طبيعي للبشرة", cat: "beaute", price: 750, stock: 20, desc: "Au karité et au lait, peau douce et lumineuse.", descAr: "بزبدة الشيا والحليب، بشرة ناعمة ومشرقة." },
    { id: "p48", name: "Gloss & rouge à lèvres", nameAr: "أحمر شفاه ولمعة", cat: "beaute", price: 400, stock: 35, colors: ["Nude", "Rose", "Rouge"], desc: "Couleur longue tenue et effet brillant.", descAr: "لون يدوم طويلا ولمعة جميلة." },
    { id: "p49", name: "Sac bandoulière", nameAr: "حقيبة كتف", cat: "sacs", price: 1300, stock: 15, colors: ["Noir", "Beige", "Bordeaux"], desc: "Petit sac pratique pour sortir.", descAr: "حقيبة صغيرة عملية للخروج." },
    { id: "p50", name: "Mules à talon", nameAr: "حذاء بكعب", cat: "sacs", price: 1600, old: 1900, stock: 9, colors: ["Nude", "Noir", "Doré"], sizes: ["37", "38", "39", "40", "41"], desc: "Talon carré confortable de 5 cm.", descAr: "كعب مربع مريح 5 سم." },
    { id: "p51", name: "Lunettes de soleil", nameAr: "نظارات شمسية", cat: "accessoires", price: 700, stock: 20, colors: ["Noir", "Écaille", "Doré"], desc: "Protection UV400, monture tendance.", descAr: "حماية من الأشعة UV400، إطار عصري." },
    { id: "p52", name: "Bonnet sous-voile", nameAr: "طاقية تحت الوشاح", cat: "accessoires", price: 250, stock: 50, colors: ["Noir", "Blanc", "Beige", "Rose"], desc: "Maintient le voile en place toute la journée.", descAr: "تثبت الوشاح طوال اليوم." },
    { id: "p53", name: "Épingles à voile (lot de 12)", nameAr: "دبابيس وشاح (12 قطعة)", cat: "accessoires", price: 200, stock: 60, colors: ["Perles", "Doré"], desc: "Épingles décoratives qui n'abîment pas le tissu.", descAr: "دبابيس مزخرفة لا تضر القماش." },
    { id: "p54", name: "Éventail brodé", nameAr: "مروحة يدوية مطرزة", cat: "accessoires", price: 300, stock: 25, colors: ["Blanc", "Rose", "Doré"], desc: "Éventail pliable, idéal pour la chaleur.", descAr: "مروحة قابلة للطي، مثالية للحر." },
    { id: "p55", name: "Ceinture dorée", nameAr: "حزام ذهبي", cat: "accessoires", price: 650, stock: 18, colors: ["Doré", "Argenté"], desc: "À porter sur une robe ou une abaya.", descAr: "يلبس على الفستان أو العباية." }
  ],
  samplesVersion: 3,
  orders: []
};

const T = {
  fr: {
    topbar: "Livraison à Nouakchott en 24h · Paiement à la livraison, Bankily, Masrvi, Sedad",
    search: "Rechercher une melhfa, une robe…", admin: "Gestion",
    heroEyebrow: "Nouvelle collection", heroTitle: "L'élégance mauritanienne, à portée de main",
    heroSub: "Melhfas en voile, robes, abayas, bijoux, parfums et encens — choisis avec soin pour chaque occasion.",
    heroCta: "Découvrir la boutique",
    f1t: "Livraison rapide", f1d: "Nouakchott, Nouadhibou et toutes les wilayas",
    f2t: "Paiement facile", f2d: "À la livraison ou par Bankily / Masrvi / Sedad",
    f3t: "Commande WhatsApp", f3d: "Votre panier envoyé directement à la boutique",
    catalogue: "Nos produits", sortNew: "Nouveautés", sortAsc: "Prix croissant", sortDesc: "Prix décroissant",
    empty: "Aucun produit trouvé.", add: "Ajouter au panier", out: "Épuisé", promo: "Promo",
    color: "Couleur", size: "Taille", qty: "Quantité", inStock: "en stock",
    cart: "Mon panier", subtotal: "Sous-total", checkout: "Commander", emptyCart: "Votre panier est vide.",
    remove: "Retirer", added: "Ajouté au panier ✓",
    checkoutTitle: "Finaliser la commande", cName: "Nom complet", cPhone: "Téléphone", cCity: "Ville",
    cAddr: "Quartier / adresse", cPay: "Mode de paiement", cNote: "Note (taille, couleur…)",
    payCod: "Paiement à la livraison", sendWa: "Envoyer la commande sur WhatsApp",
    delivery: "Livraison", total: "Total", orderSent: "Commande enregistrée ! WhatsApp s'ouvre…",
    adminTitle: "Gestion de la boutique", backShop: "← Retour à la boutique",
    tabProducts: "Produits", tabOrders: "Commandes", tabSettings: "Paramètres",
    fName: "Nom (français)", fNameAr: "Nom (arabe)", fCat: "Catégorie", fPrice: "Prix (MRU)", fOld: "Ancien prix (optionnel)",
    fStock: "Stock", fColors: "Couleurs (séparées par des virgules)", fImg: "Photo", fDesc: "Description",
    save: "Enregistrer", cancel: "Annuler", edit: "Modifier", del: "Supprimer", confirmDel: "Supprimer ce produit ?",
    saved: "Enregistré ✓", date: "Date", client: "Cliente", items: "Articles", status: "Statut",
    stNew: "Nouvelle", stConfirmed: "Confirmée", stDelivered: "Livrée", stCancelled: "Annulée",
    statOrders: "Commandes", statRevenue: "Chiffre d'affaires (livrées)", statProducts: "Produits", statLow: "Stock faible",
    noOrders: "Aucune commande pour le moment.",
    sName: "Nom de la boutique", sWa: "Numéro WhatsApp (avec 222)", sFeeNkc: "Livraison Nouakchott (MRU)", sFeeOther: "Livraison autres villes (MRU)",
    resetData: "Réinitialiser les données", confirmReset: "Effacer tous les produits et commandes et revenir aux données d'exemple ?",
    footer: "Nouakchott, Mauritanie", langBtn: "العربية",
    loginTitle: "Espace administratrice", setupTitle: "Créer votre mot de passe",
    setupHint: "Première connexion : choisissez un mot de passe (6 caractères minimum). Vous seule y aurez accès.",
    loginHint: "Entrez votre mot de passe pour gérer la boutique.",
    password: "Mot de passe", pwConfirm: "Confirmer le mot de passe", login: "Se connecter", create: "Créer et entrer",
    logout: "Se déconnecter", wrongPw: "Mot de passe incorrect.", pwMismatch: "Les mots de passe ne correspondent pas.",
    pwShort: "6 caractères minimum.", locked: "Trop d'essais. Réessayez dans 30 secondes.",
    pwTitle: "Changer le mot de passe", pwCurrent: "Mot de passe actuel", pwNew: "Nouveau mot de passe",
    pwChanged: "Mot de passe modifié ✓", loggedOut: "Déconnectée ✓", welcome: "Bienvenue ✓",
    waLabel: "Discuter avec nous", waHello: "Bonjour Iconic Doll, j'ai une question :"
  },
  ar: {
    topbar: "توصيل في نواكشوط خلال 24 ساعة · الدفع عند الاستلام، بنكيلي، مصرفي، سداد",
    search: "ابحثي عن ملحفة، فستان…", admin: "الإدارة",
    heroEyebrow: "تشكيلة جديدة", heroTitle: "الأناقة الموريتانية بين يديك",
    heroSub: "ملاحف، فساتين، عبايات، مجوهرات، عطور وبخور — مختارة بعناية لكل مناسبة.",
    heroCta: "اكتشفي المتجر",
    f1t: "توصيل سريع", f1d: "نواكشوط، نواذيبو وجميع الولايات",
    f2t: "دفع سهل", f2d: "عند الاستلام أو عبر بنكيلي / مصرفي / سداد",
    f3t: "الطلب عبر واتساب", f3d: "سلتك تُرسل مباشرة إلى المتجر",
    catalogue: "منتجاتنا", sortNew: "الأحدث", sortAsc: "السعر: من الأقل", sortDesc: "السعر: من الأعلى",
    empty: "لا توجد منتجات.", add: "أضيفي إلى السلة", out: "نفد", promo: "تخفيض",
    color: "اللون", size: "المقاس", qty: "الكمية", inStock: "متوفر",
    cart: "سلتي", subtotal: "المجموع الفرعي", checkout: "اطلبي الآن", emptyCart: "سلتك فارغة.",
    remove: "حذف", added: "تمت الإضافة ✓",
    checkoutTitle: "إتمام الطلب", cName: "الاسم الكامل", cPhone: "الهاتف", cCity: "المدينة",
    cAddr: "الحي / العنوان", cPay: "طريقة الدفع", cNote: "ملاحظة (المقاس، اللون…)",
    payCod: "الدفع عند الاستلام", sendWa: "إرسال الطلب عبر واتساب",
    delivery: "التوصيل", total: "المجموع", orderSent: "تم تسجيل الطلب! يتم فتح واتساب…",
    adminTitle: "إدارة المتجر", backShop: "→ العودة إلى المتجر",
    tabProducts: "المنتجات", tabOrders: "الطلبات", tabSettings: "الإعدادات",
    fName: "الاسم (فرنسي)", fNameAr: "الاسم (عربي)", fCat: "الفئة", fPrice: "السعر (أوقية)", fOld: "السعر القديم (اختياري)",
    fStock: "المخزون", fColors: "الألوان (مفصولة بفواصل)", fImg: "الصورة", fDesc: "الوصف",
    save: "حفظ", cancel: "إلغاء", edit: "تعديل", del: "حذف", confirmDel: "حذف هذا المنتج؟",
    saved: "تم الحفظ ✓", date: "التاريخ", client: "الزبونة", items: "المنتجات", status: "الحالة",
    stNew: "جديدة", stConfirmed: "مؤكدة", stDelivered: "تم التوصيل", stCancelled: "ملغاة",
    statOrders: "الطلبات", statRevenue: "المبيعات (المسلّمة)", statProducts: "المنتجات", statLow: "مخزون منخفض",
    noOrders: "لا توجد طلبات حتى الآن.",
    sName: "اسم المتجر", sWa: "رقم واتساب (مع 222)", sFeeNkc: "التوصيل في نواكشوط (أوقية)", sFeeOther: "التوصيل للمدن الأخرى (أوقية)",
    resetData: "إعادة تعيين البيانات", confirmReset: "حذف كل المنتجات والطلبات والعودة إلى البيانات الأصلية؟",
    footer: "نواكشوط، موريتانيا", langBtn: "Français",
    loginTitle: "فضاء المسيّرة", setupTitle: "أنشئي كلمة المرور",
    setupHint: "أول دخول: اختاري كلمة مرور (6 أحرف على الأقل). أنتِ وحدك من سيدخل.",
    loginHint: "أدخلي كلمة المرور لإدارة المتجر.",
    password: "كلمة المرور", pwConfirm: "تأكيد كلمة المرور", login: "دخول", create: "إنشاء والدخول",
    logout: "تسجيل الخروج", wrongPw: "كلمة المرور غير صحيحة.", pwMismatch: "كلمتا المرور غير متطابقتين.",
    pwShort: "6 أحرف على الأقل.", locked: "محاولات كثيرة. أعيدي المحاولة بعد 30 ثانية.",
    pwTitle: "تغيير كلمة المرور", pwCurrent: "كلمة المرور الحالية", pwNew: "كلمة المرور الجديدة",
    pwChanged: "تم تغيير كلمة المرور ✓", loggedOut: "تم تسجيل الخروج ✓", welcome: "مرحبا ✓",
    waLabel: "تواصلي معنا", waHello: "السلام عليكم Iconic Doll، عندي سؤال:"
  }
};

/* ---------- State ---------- */
let data = load(STORE_KEY, DEFAULT_DATA);
if (data.settings?.name === "Boutique Lalla") data.settings.name = "Iconic Doll"; // ancien nom
if (!data.settings?.whatsapp || data.settings.whatsapp === "22236000000") data.settings.whatsapp = "22247478247"; // ancien numéro d'exemple
if ((data.samplesVersion || 1) < DEFAULT_DATA.samplesVersion) {
  // Ajoute les nouveaux produits d'exemple une seule fois, sans toucher à vos produits
  const ids = new Set(data.products.map((p) => p.id));
  DEFAULT_DATA.products.forEach((d) => {
    const mine = data.products.find((p) => p.id === d.id);
    if (mine && !mine.descAr && mine.desc === d.desc) mine.descAr = d.descAr;
    if (!ids.has(d.id) && Number(d.id.slice(1)) > 15) data.products.push(structuredClone(d));
  });
  data.samplesVersion = DEFAULT_DATA.samplesVersion;
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}
let cart = load(CART_KEY, []);
let lang = localStorage.getItem(LANG_KEY) || "fr";
let activeCat = "all";
let pendingImage = null;

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? structuredClone(fallback); }
  catch { return structuredClone(fallback); }
}
function saveData() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  catch { alert("Espace de stockage plein : utilisez des photos plus petites."); }
}
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); renderCart(); }

const $ = (s) => document.querySelector(s);
const t = (k) => T[lang][k] ?? k;
const money = (n) => `${Number(n).toLocaleString("fr-FR")} ${lang === "ar" ? "أوقية" : "MRU"}`;
const pName = (p) => (lang === "ar" && p.nameAr) ? p.nameAr : p.name;
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {})[lang] || id;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function productImage(p) {
  if (p.img) return `<img src="${p.img}" alt="${esc(pName(p))}">`;
  const [a, b] = PALETTE[p.cat] || ["#666", "#aaa"];
  return `<div class="art" style="background:
    radial-gradient(circle at 20% 20%, rgba(255,255,255,.25) 0 3px, transparent 4px) 0 0/22px 22px,
    linear-gradient(160deg, ${a}, ${b})">
    <svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round">${ICONS[p.cat] || ""}</svg></div>`;
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $("#langBtn").textContent = t("langBtn");
  renderAll();
}

/* ---------- Shop ---------- */
function renderCategories() {
  $("#categories").innerHTML = CATEGORIES.map((c) =>
    `<button class="chip ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}" type="button">${c[lang]}</button>`
  ).join("");
}

function renderProducts() {
  const q = $("#searchInput").value.trim().toLowerCase();
  const sort = $("#sortSelect").value;
  let list = data.products.filter((p) =>
    (activeCat === "all" || p.cat === activeCat) &&
    (!q || `${p.name} ${p.nameAr || ""} ${p.desc || ""} ${p.descAr || ""} ${catName(p.cat)}`.toLowerCase().includes(q))
  );
  if (sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
  else if (sort === "desc") list = [...list].sort((a, b) => b.price - a.price);
  else list = [...list].reverse();

  $("#emptyMsg").hidden = list.length > 0;
  $("#productGrid").innerHTML = list.map((p) => {
    const out = p.stock <= 0;
    const badge = out ? `<span class="badge out">${t("out")}</span>` : (p.old > p.price ? `<span class="badge">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : "");
    return `<article class="product">
      <div class="thumb" data-open="${p.id}">${productImage(p)}${badge}</div>
      <div class="product-info">
        <span class="product-cat">${catName(p.cat)}</span>
        <span class="product-name" data-open="${p.id}">${esc(pName(p))}</span>
        <div class="price"><strong>${money(p.price)}</strong>${p.old > p.price ? `<s>${money(p.old)}</s>` : ""}</div>
        <button class="add-btn" data-quick="${p.id}" type="button" ${out ? "disabled" : ""}>${out ? t("out") : t("add")}</button>
      </div>
    </article>`;
  }).join("");
}

function openProduct(id) {
  const p = data.products.find((x) => x.id === id);
  if (!p) return;
  const sel = { color: p.colors?.[0] || "", size: p.sizes?.[0] || "", qty: 1 };
  const out = p.stock <= 0;
  const optRow = (label, key, values) => values?.length ? `
    <div><small>${label}</small><div class="options" data-key="${key}">
      ${values.map((v, i) => `<button type="button" class="opt ${i === 0 ? "active" : ""}" data-val="${esc(v)}">${esc(v)}</button>`).join("")}
    </div></div>` : "";

  $("#productDetail").innerHTML = `
    <div class="thumb">${productImage(p)}</div>
    <div class="pd-body">
      <span class="product-cat">${catName(p.cat)}</span>
      <h2>${esc(pName(p))}</h2>
      <div class="price"><strong>${money(p.price)}</strong>${p.old > p.price ? `<s>${money(p.old)}</s>` : ""}</div>
      <p>${esc(lang === "ar" && p.descAr ? p.descAr : p.desc)}</p>
      ${optRow(t("color"), "color", p.colors)}
      ${optRow(t("size"), "size", p.sizes)}
      <div><small>${t("qty")}</small><br>
        <div class="qty"><button type="button" data-q="-1">−</button><span id="pdQty">1</span><button type="button" data-q="1">+</button></div>
        <small style="margin-inline-start:.6rem;color:var(--muted)">${out ? t("out") : `${p.stock} ${t("inStock")}`}</small>
      </div>
      <button class="btn-primary block" id="pdAdd" type="button" ${out ? "disabled" : ""}>${out ? t("out") : t("add")}</button>
    </div>`;

  const box = $("#productDetail");
  box.querySelectorAll(".options").forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = e.target.closest(".opt");
      if (!btn) return;
      group.querySelectorAll(".opt").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      sel[group.dataset.key] = btn.dataset.val;
    });
  });
  box.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
    sel.qty = Math.min(Math.max(1, sel.qty + Number(b.dataset.q)), Math.max(1, p.stock));
    $("#pdQty").textContent = sel.qty;
  }));
  $("#pdAdd").addEventListener("click", () => {
    addToCart(p.id, sel.color, sel.size, sel.qty);
    $("#productDialog").close();
  });
  $("#productDialog").showModal();
}

/* ---------- Cart ---------- */
function addToCart(id, color = "", size = "", qty = 1) {
  const p = data.products.find((x) => x.id === id);
  if (!p) return;
  const key = `${id}|${color}|${size}`;
  const line = cart.find((l) => l.key === key);
  const inCart = cart.filter((l) => l.id === id).reduce((s, l) => s + l.qty, 0);
  const allowed = Math.max(0, Math.min(qty, p.stock - inCart));
  if (!allowed) { toast(t("out")); return; }
  if (line) line.qty += allowed;
  else cart.push({ key, id, color, size, qty: allowed });
  saveCart();
  toast(t("added"));
}

function cartLines() {
  return cart.map((l) => ({ ...l, p: data.products.find((x) => x.id === l.id) })).filter((l) => l.p);
}
const subtotal = () => cartLines().reduce((s, l) => s + l.p.price * l.qty, 0);

function renderCart() {
  const lines = cartLines();
  $("#cartCount").textContent = lines.reduce((s, l) => s + l.qty, 0);
  $("#cartSubtotal").textContent = money(subtotal());
  $("#checkoutBtn").disabled = !lines.length;
  $("#cartItems").innerHTML = lines.length ? lines.map((l) => `
    <div class="cart-item">
      <div class="mini">${productImage(l.p)}</div>
      <div>
        <strong>${esc(pName(l.p))}</strong>
        <small>${[l.color, l.size].filter(Boolean).map(esc).join(" · ")}</small>
        <small>${money(l.p.price)}</small>
        <button class="remove" data-remove="${esc(l.key)}" type="button">${t("remove")}</button>
      </div>
      <div class="qty"><button type="button" data-step="-1" data-key="${esc(l.key)}">−</button><span>${l.qty}</span><button type="button" data-step="1" data-key="${esc(l.key)}">+</button></div>
    </div>`).join("") : `<p class="empty">${t("emptyCart")}</p>`;
}

function changeQty(key, step) {
  const line = cart.find((l) => l.key === key);
  if (!line) return;
  const p = data.products.find((x) => x.id === line.id);
  const inCart = cart.filter((l) => l.id === line.id).reduce((s, l) => s + l.qty, 0);
  if (step > 0 && p && inCart >= p.stock) { toast(t("out")); return; }
  line.qty += step;
  if (line.qty <= 0) cart = cart.filter((l) => l.key !== key);
  saveCart();
}

function toggleCart(open) {
  $("#cartDrawer").classList.toggle("open", open);
  $("#cartDrawer").setAttribute("aria-hidden", String(!open));
  $("#overlay").classList.toggle("show", open);
}

/* ---------- Checkout ---------- */
function deliveryFee() {
  return $("#cCity").value === "Nouakchott" ? Number(data.settings.feeNkc) : Number(data.settings.feeOther);
}
function renderSummary() {
  const sub = subtotal(), fee = deliveryFee();
  $("#checkoutSummary").innerHTML = `
    ${cartLines().map((l) => `<div class="row"><span>${l.qty} × ${esc(pName(l.p))}</span><span>${money(l.p.price * l.qty)}</span></div>`).join("")}
    <div class="row"><span>${t("delivery")}</span><span>${money(fee)}</span></div>
    <div class="row total"><span>${t("total")}</span><span>${money(sub + fee)}</span></div>`;
}

function submitOrder(e) {
  e.preventDefault();
  const lines = cartLines();
  if (!lines.length) return;
  const fee = deliveryFee();
  const order = {
    id: (data.orders.length ? Math.max(...data.orders.map((o) => o.id)) : 1000) + 1,
    date: new Date().toISOString(),
    name: $("#cName").value.trim(), phone: $("#cPhone").value.trim(),
    city: $("#cCity").value, address: $("#cAddr").value.trim(),
    pay: $("#cPay").value, note: $("#cNote").value.trim(),
    items: lines.map((l) => ({ id: l.id, name: l.p.name, color: l.color, size: l.size, qty: l.qty, price: l.p.price })),
    fee, total: subtotal() + fee, status: "new"
  };
  // Réserver le stock
  order.items.forEach((it) => {
    const p = data.products.find((x) => x.id === it.id);
    if (p) p.stock = Math.max(0, p.stock - it.qty);
  });
  data.orders.push(order);
  saveData();

  const payLabel = order.pay === "cod" ? "À la livraison" : order.pay;
  const msg = [
    `*Nouvelle commande #${order.id} — ${data.settings.name}*`,
    "",
    ...order.items.map((it) => `• ${it.qty} × ${it.name}${it.color ? ` (${it.color}` : ""}${it.size ? `${it.color ? ", " : " ("}${it.size}` : ""}${it.color || it.size ? ")" : ""} — ${(it.price * it.qty).toLocaleString("fr-FR")} MRU`),
    "",
    `Livraison : ${fee.toLocaleString("fr-FR")} MRU`,
    `*TOTAL : ${order.total.toLocaleString("fr-FR")} MRU*`,
    "",
    `Cliente : ${order.name}`, `Téléphone : ${order.phone}`, `Adresse : ${order.address}, ${order.city}`, `Paiement : ${payLabel}`,
    order.note ? `Note : ${order.note}` : ""
  ].filter((x, i, arr) => x !== "" || arr[i - 1] !== "").join("\n");

  const num = String(data.settings.whatsapp).replace(/\D/g, "");
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");

  cart = [];
  saveCart();
  e.target.reset();
  $("#checkoutDialog").close();
  toggleCart(false);
  renderProducts();
  toast(t("orderSent"));
}

/* ---------- Accès administratrice ----------
   Mot de passe stocké haché (SHA-256 + sel) dans ce navigateur.
   La session dure tant que l'onglet reste ouvert. */
const AUTH_KEY = "boutiqueLallaAdmin";
const SESSION_KEY = "boutiqueLallaSession";
let failedTries = 0, lockedUntil = 0;

const getAuth = () => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch { return null; } };
const isLogged = () => sessionStorage.getItem(SESSION_KEY) === "1" && !!getAuth();

async function hashPw(pw, salt) {
  const bytes = new TextEncoder().encode(`${salt}:${pw}`);
  if (crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 5381; // secours si crypto.subtle n'est pas disponible
  for (const b of bytes) h = ((h << 5) + h + b) >>> 0;
  return "djb2-" + h.toString(16);
}
async function setPassword(pw) {
  const salt = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
  localStorage.setItem(AUTH_KEY, JSON.stringify({ salt, hash: await hashPw(pw, salt) }));
}
async function checkPassword(pw) {
  const a = getAuth();
  return !!a && (await hashPw(pw, a.salt)) === a.hash;
}

function updateAdminUi() { $("#adminBtn").hidden = !isLogged(); }

function openLogin() {
  const setup = !getAuth();
  $("#loginTitle").textContent = setup ? t("setupTitle") : t("loginTitle");
  $("#loginHint").textContent = setup ? t("setupHint") : t("loginHint");
  $("#loginSubmit").textContent = setup ? t("create") : t("login");
  $("#loginPw2Wrap").hidden = !setup;
  $("#loginPw2").required = setup;
  $("#loginPw").autocomplete = setup ? "new-password" : "current-password";
  $("#loginError").hidden = true;
  $("#loginForm").reset();
  if (!$("#loginDialog").open) $("#loginDialog").showModal();
  $("#loginPw").focus();
}

function requireAdmin() {
  if (isLogged()) showAdmin(true);
  else openLogin();
}

async function submitLogin(e) {
  e.preventDefault();
  const err = (k) => { $("#loginError").textContent = t(k); $("#loginError").hidden = false; };
  const pw = $("#loginPw").value;
  if (!getAuth()) {
    if (pw.length < 6) return err("pwShort");
    if (pw !== $("#loginPw2").value) return err("pwMismatch");
    await setPassword(pw);
  } else {
    if (Date.now() < lockedUntil) return err("locked");
    if (!(await checkPassword(pw))) {
      if (++failedTries >= 5) { lockedUntil = Date.now() + 30000; failedTries = 0; return err("locked"); }
      return err("wrongPw");
    }
    failedTries = 0;
  }
  sessionStorage.setItem(SESSION_KEY, "1");
  $("#loginDialog").close();
  updateAdminUi();
  showAdmin(true);
  toast(t("welcome"));
}

function logout() {
  sessionStorage.removeItem(SESSION_KEY);
  updateAdminUi();
  showAdmin(false);
  toast(t("loggedOut"));
}

/* ---------- Admin ---------- */
function showAdmin(show) {
  if (show && !isLogged()) { openLogin(); return; }
  if (!show && location.hash === "#admin") history.replaceState(null, "", location.pathname + location.search);
  $("#shopView").hidden = show;
  $("#waFloat").hidden = show;
  $("#adminView").hidden = !show;
  window.scrollTo(0, 0);
  if (show) renderAdmin();
}

function renderAdmin() {
  $("#pCat").innerHTML = CATEGORIES.filter((c) => c.id !== "all").map((c) => `<option value="${c.id}">${c[lang]}</option>`).join("");
  $("#adminProducts").innerHTML = [...data.products].reverse().map((p) => `
    <tr>
      <td><div class="mini">${productImage(p)}</div></td>
      <td>${esc(pName(p))}</td>
      <td>${catName(p.cat)}</td>
      <td>${money(p.price)}</td>
      <td style="color:${p.stock <= 3 ? "#b3261e" : "inherit"};font-weight:600">${p.stock}</td>
      <td><button class="link-btn" data-edit="${p.id}" type="button">${t("edit")}</button><button class="link-btn del" data-del="${p.id}" type="button">${t("del")}</button></td>
    </tr>`).join("");

  const delivered = data.orders.filter((o) => o.status === "delivered");
  $("#orderStats").innerHTML = [
    [t("statOrders"), data.orders.length],
    [t("statRevenue"), money(delivered.reduce((s, o) => s + o.total, 0))],
    [t("statProducts"), data.products.length],
    [t("statLow"), data.products.filter((p) => p.stock <= 3).length]
  ].map(([k, v]) => `<div class="stat"><span>${k}</span><strong>${v}</strong></div>`).join("");

  const statuses = ["new", "confirmed", "delivered", "cancelled"];
  const stLabel = { new: t("stNew"), confirmed: t("stConfirmed"), delivered: t("stDelivered"), cancelled: t("stCancelled") };
  $("#adminOrders").innerHTML = data.orders.length ? [...data.orders].reverse().map((o) => `
    <tr>
      <td>${o.id}</td>
      <td>${new Date(o.date).toLocaleString(lang === "ar" ? "ar-MR" : "fr-FR", { dateStyle: "short", timeStyle: "short" })}</td>
      <td>${esc(o.name)}<br><small>${esc(o.phone)} · ${esc(o.city)}</small></td>
      <td>${o.items.map((i) => `${i.qty} × ${esc(i.name)}`).join("<br>")}</td>
      <td><strong>${money(o.total)}</strong></td>
      <td><select class="status-select" data-order="${o.id}">${statuses.map((s) => `<option value="${s}" ${s === o.status ? "selected" : ""}>${stLabel[s]}</option>`).join("")}</select></td>
    </tr>`).join("") : `<tr><td colspan="6" class="empty">${t("noOrders")}</td></tr>`;

  const s = data.settings;
  $("#sName").value = s.name; $("#sWa").value = s.whatsapp; $("#sFeeNkc").value = s.feeNkc; $("#sFeeOther").value = s.feeOther;
}

function fillForm(p) {
  $("#pId").value = p.id; $("#pName").value = p.name; $("#pNameAr").value = p.nameAr || "";
  $("#pCat").value = p.cat; $("#pPrice").value = p.price; $("#pOld").value = p.old || "";
  $("#pStock").value = p.stock; $("#pColors").value = (p.colors || []).join(", "); $("#pDesc").value = p.desc || "";
  pendingImage = null;
  $("#productForm").scrollIntoView({ behavior: "smooth" });
}

function resizeImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 700, scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = img.width * scale; c.height = img.height * scale;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function saveProduct(e) {
  e.preventDefault();
  const id = $("#pId").value;
  const existing = data.products.find((p) => p.id === id);
  const p = existing || { id: "p" + Date.now() };
  if (existing && existing.desc !== $("#pDesc").value.trim()) delete existing.descAr; // description modifiée : l'ancienne traduction n'est plus valable
  Object.assign(p, {
    name: $("#pName").value.trim(), nameAr: $("#pNameAr").value.trim(), cat: $("#pCat").value,
    price: Number($("#pPrice").value), old: Number($("#pOld").value) || 0, stock: Number($("#pStock").value) || 0,
    colors: $("#pColors").value.split(",").map((x) => x.trim()).filter(Boolean), desc: $("#pDesc").value.trim()
  });
  if (pendingImage) p.img = pendingImage;
  if (!existing) data.products.push(p);
  saveData();
  e.target.reset(); $("#pId").value = ""; pendingImage = null;
  renderAll();
  toast(t("saved"));
}

/* ---------- Render all ---------- */
function renderAll() {
  $("#shopName").textContent = data.settings.name;
  $("#footerName").textContent = data.settings.name;
  document.title = `${data.settings.name} | ${lang === "ar" ? "أزياء نسائية في موريتانيا" : "Mode féminine en Mauritanie"}`;
  const waNum = String(data.settings.whatsapp).replace(/\D/g, "");
  $("#waFloat").href = `https://wa.me/${waNum}?text=${encodeURIComponent(t("waHello"))}`;
  $("#waFloat").hidden = !$("#adminView").hidden;
  renderCategories();
  renderProducts();
  renderCart();
  if (!$("#adminView").hidden) renderAdmin();
}

/* ---------- Events ---------- */
$("#categories").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  activeCat = b.dataset.cat;
  renderCategories(); renderProducts();
});
$("#searchInput").addEventListener("input", () => { if (!$("#adminView").hidden) showAdmin(false); renderProducts(); });
$("#sortSelect").addEventListener("change", renderProducts);
$("#productGrid").addEventListener("click", (e) => {
  const q = e.target.closest("[data-quick]");
  if (q) {
    const p = data.products.find((x) => x.id === q.dataset.quick);
    if (p?.sizes?.length || p?.colors?.length > 1) openProduct(p.id);
    else addToCart(p.id, p.colors?.[0] || "");
    return;
  }
  const o = e.target.closest("[data-open]");
  if (o) openProduct(o.dataset.open);
});

$("#cartBtn").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));
$("#cartItems").addEventListener("click", (e) => {
  const r = e.target.closest("[data-remove]");
  if (r) { cart = cart.filter((l) => l.key !== r.dataset.remove); saveCart(); return; }
  const s = e.target.closest("[data-step]");
  if (s) changeQty(s.dataset.key, Number(s.dataset.step));
});
$("#checkoutBtn").addEventListener("click", () => { renderSummary(); $("#checkoutDialog").showModal(); });
$("#cCity").addEventListener("change", renderSummary);
$("#checkoutForm").addEventListener("submit", submitOrder);

document.querySelectorAll("dialog").forEach((d) => {
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
});

$("#langBtn").addEventListener("click", () => {
  lang = lang === "fr" ? "ar" : "fr";
  localStorage.setItem(LANG_KEY, lang);
  applyLang();
});
$("#logo").addEventListener("click", (e) => { e.preventDefault(); showAdmin(false); });
$("#adminBtn").addEventListener("click", requireAdmin);
$("#logoutBtn").addEventListener("click", logout);
$("#loginForm").addEventListener("submit", submitLogin);
$("#passwordForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!(await checkPassword($("#pwCurrent").value))) { toast(t("wrongPw")); return; }
  if ($("#pwNew").value.length < 6) { toast(t("pwShort")); return; }
  await setPassword($("#pwNew").value);
  e.target.reset();
  toast(t("pwChanged"));
});
// Accès caché : ajouter #admin à l'adresse (ex. index.html#admin)
window.addEventListener("hashchange", () => { if (location.hash === "#admin") requireAdmin(); });
$("#backShop").addEventListener("click", () => showAdmin(false));

document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === tab));
  document.querySelectorAll(".tab-panel").forEach((p) => { p.hidden = p.id !== `panel-${tab.dataset.tab}`; });
}));

$("#pImg").addEventListener("change", async (e) => {
  const f = e.target.files[0];
  pendingImage = f ? await resizeImage(f) : null;
});
$("#productForm").addEventListener("submit", saveProduct);
$("#resetForm").addEventListener("click", () => { $("#pId").value = ""; pendingImage = null; });
$("#adminProducts").addEventListener("click", (e) => {
  const ed = e.target.closest("[data-edit]");
  if (ed) { fillForm(data.products.find((p) => p.id === ed.dataset.edit)); return; }
  const del = e.target.closest("[data-del]");
  if (del && confirm(t("confirmDel"))) {
    data.products = data.products.filter((p) => p.id !== del.dataset.del);
    cart = cart.filter((l) => l.id !== del.dataset.del);
    saveData(); saveCart(); renderAll();
  }
});
$("#adminOrders").addEventListener("change", (e) => {
  const s = e.target.closest("[data-order]");
  if (!s) return;
  const o = data.orders.find((x) => x.id === Number(s.dataset.order));
  if (!o) return;
  // Remettre le stock si la commande est annulée (ou ré-activée)
  if (s.value === "cancelled" && o.status !== "cancelled") o.items.forEach((it) => { const p = data.products.find((x) => x.id === it.id); if (p) p.stock += it.qty; });
  if (o.status === "cancelled" && s.value !== "cancelled") o.items.forEach((it) => { const p = data.products.find((x) => x.id === it.id); if (p) p.stock = Math.max(0, p.stock - it.qty); });
  o.status = s.value;
  saveData(); renderAll();
});
$("#settingsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  Object.assign(data.settings, {
    name: $("#sName").value.trim(), whatsapp: $("#sWa").value.replace(/\D/g, ""),
    feeNkc: Number($("#sFeeNkc").value) || 0, feeOther: Number($("#sFeeOther").value) || 0
  });
  saveData(); renderAll(); toast(t("saved"));
});
$("#resetData").addEventListener("click", () => {
  if (!confirm(t("confirmReset"))) return;
  data = structuredClone(DEFAULT_DATA); cart = [];
  saveData(); saveCart(); renderAll();
});

applyLang();
updateAdminUi();
if (location.hash === "#admin") requireAdmin();
