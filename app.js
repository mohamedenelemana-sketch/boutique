/* Iconic Doll — boutique de mode féminine (Mauritanie)
   Produits, réglages et commandes stockés dans Supabase.
   Le panier et la langue restent dans le navigateur. */

/* Clé publique (publishable) : faite pour être dans le site.
   La sécurité est assurée par les règles RLS de Supabase (voir supabase/schema.sql). */
const SUPABASE_URL = "https://ffohwmwuhzjoutwdupdx.supabase.co";
const SUPABASE_KEY = "sb_publishable_MZPfjb6pP5Ht0apLR9nHVA_9DfR8RR3";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const CACHE_KEY = "iconicDollCache";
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

const DEFAULT_SETTINGS = { name: "Iconic Doll", whatsapp: "22248101045", feeNkc: 100, feeOther: 300 };

const T = {
  fr: {
    topbar: "Livraison à Nouakchott en 24h · Paiement à la livraison, Bankily, Masrvi, Sedad",
    search: "Rechercher une melhfa, une robe…", searchAdmin: "Rechercher un produit, une cliente, un n° de commande…", admin: "Gestion",
    heroEyebrow: "Nouvelle collection", heroTitle: "L'élégance mauritanienne, à portée de main",
    heroSub: "Melhfas en voile, robes, abayas, bijoux, parfums et encens — choisis avec soin pour chaque occasion.",
    heroCta: "Découvrir la boutique",
    f1t: "Livraison rapide", f1d: "Nouakchott, Nouadhibou et toutes les wilayas",
    f2t: "Paiement facile", f2d: "À la livraison ou par Bankily / Masrvi / Sedad",
    f3t: "Commande WhatsApp", f3d: "Votre panier envoyé directement à la boutique",
    catalogue: "Nos produits", sortNew: "Nouveautés", sortAsc: "Prix croissant", sortDesc: "Prix décroissant",
    empty: "Aucun produit trouvé.", noResult: "Aucun résultat.", add: "Ajouter au panier", out: "Épuisé", promo: "Promo",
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
    footer: "Nouakchott, Mauritanie", langBtn: "العربية",
    loginTitle: "Espace administratrice", loginHint: "Entrez votre email et votre mot de passe pour gérer la boutique.",
    email: "Email", password: "Mot de passe", login: "Se connecter",
    logout: "Se déconnecter", wrongPw: "Email ou mot de passe incorrect.", notAdmin: "Ce compte n'a pas accès à la gestion.",
    pwShort: "8 caractères minimum.", locked: "Trop d'essais. Réessayez dans 30 secondes.",
    pwTitle: "Changer le mot de passe", pwCurrent: "Mot de passe actuel", pwNew: "Nouveau mot de passe",
    pwChanged: "Mot de passe modifié ✓", loggedOut: "Déconnectée ✓", welcome: "Bienvenue ✓",
    waLabel: "Discuter avec nous", waHello: "Bonjour Iconic Doll, j'ai une question :",
    loading: "Chargement des produits…", netError: "Connexion impossible. Vérifiez votre internet et réessayez.",
    stockChanged: "Un article n'est plus disponible en quantité suffisante. Le panier a été mis à jour.",
    orderError: "La commande n'a pas pu être enregistrée. Réessayez.", saving: "Enregistrement…",
    uploadError: "La photo n'a pas pu être envoyée.", errorGeneric: "Une erreur est survenue. Réessayez."
  },
  ar: {
    topbar: "توصيل في نواكشوط خلال 24 ساعة · الدفع عند الاستلام، بنكيلي، مصرفي، سداد",
    search: "ابحثي عن ملحفة، فستان…", searchAdmin: "ابحثي عن منتج، زبونة، رقم طلب…", admin: "الإدارة",
    heroEyebrow: "تشكيلة جديدة", heroTitle: "الأناقة الموريتانية بين يديك",
    heroSub: "ملاحف، فساتين، عبايات، مجوهرات، عطور وبخور — مختارة بعناية لكل مناسبة.",
    heroCta: "اكتشفي المتجر",
    f1t: "توصيل سريع", f1d: "نواكشوط، نواذيبو وجميع الولايات",
    f2t: "دفع سهل", f2d: "عند الاستلام أو عبر بنكيلي / مصرفي / سداد",
    f3t: "الطلب عبر واتساب", f3d: "سلتك تُرسل مباشرة إلى المتجر",
    catalogue: "منتجاتنا", sortNew: "الأحدث", sortAsc: "السعر: من الأقل", sortDesc: "السعر: من الأعلى",
    empty: "لا توجد منتجات.", noResult: "لا توجد نتائج.", add: "أضيفي إلى السلة", out: "نفد", promo: "تخفيض",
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
    footer: "نواكشوط، موريتانيا", langBtn: "Français",
    loginTitle: "فضاء المسيّرة", loginHint: "أدخلي بريدك الإلكتروني وكلمة المرور لإدارة المتجر.",
    email: "البريد الإلكتروني", password: "كلمة المرور", login: "دخول",
    logout: "تسجيل الخروج", wrongPw: "البريد أو كلمة المرور غير صحيحة.", notAdmin: "هذا الحساب لا يملك صلاحية الإدارة.",
    pwShort: "8 أحرف على الأقل.", locked: "محاولات كثيرة. أعيدي المحاولة بعد 30 ثانية.",
    pwTitle: "تغيير كلمة المرور", pwCurrent: "كلمة المرور الحالية", pwNew: "كلمة المرور الجديدة",
    pwChanged: "تم تغيير كلمة المرور ✓", loggedOut: "تم تسجيل الخروج ✓", welcome: "مرحبا ✓",
    waLabel: "تواصلي معنا", waHello: "السلام عليكم Iconic Doll، عندي سؤال:",
    loading: "جاري تحميل المنتجات…", netError: "تعذر الاتصال. تحققي من الإنترنت وأعيدي المحاولة.",
    stockChanged: "أحد المنتجات لم يعد متوفرا بالكمية المطلوبة. تم تحديث السلة.",
    orderError: "تعذر تسجيل الطلب. أعيدي المحاولة.", saving: "جاري الحفظ…",
    uploadError: "تعذر رفع الصورة.", errorGeneric: "حدث خطأ. أعيدي المحاولة."
  }
};

/* ---------- State ---------- */
// Copie locale de la dernière version connue : affichage immédiat, puis mise à jour depuis Supabase.
const cached = load(CACHE_KEY, null);
let data = {
  settings: { ...DEFAULT_SETTINGS, ...(cached?.settings || {}) },
  products: Array.isArray(cached?.products) ? cached.products : [],
  orders: []
};
let loaded = false;
let cart = load(CART_KEY, []);
let lang = localStorage.getItem(LANG_KEY) || "fr";
let activeCat = "all";
let pendingImage = null;

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? structuredClone(fallback); }
  catch { return structuredClone(fallback); }
}
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); renderCart(); }

/* ---------- Supabase ---------- */
const fromRow = (r) => ({
  id: r.id, name: r.name, nameAr: r.name_ar || "", cat: r.cat, price: r.price, old: r.old || 0, stock: r.stock,
  colors: r.colors || [], sizes: r.sizes || [], desc: r.descr || "", descAr: r.desc_ar || "", img: r.img || ""
});
const toRow = (p) => ({
  id: p.id, name: p.name, name_ar: p.nameAr || null, cat: p.cat, price: p.price, old: p.old || 0, stock: p.stock,
  colors: p.colors || [], sizes: p.sizes || [], descr: p.desc || null, desc_ar: p.descAr || null, img: p.img || null
});

async function loadShop() {
  const [pr, st] = await Promise.all([
    sb.from("products").select("*").order("created_at"),
    sb.from("settings").select("*").eq("id", 1).single()
  ]);
  if (pr.error || st.error) {
    console.error(pr.error || st.error);
    if (!data.products.length) toast(t("netError"));
    return false;
  }
  data.products = pr.data.map(fromRow);
  data.settings = { name: st.data.name, whatsapp: st.data.whatsapp, feeNkc: st.data.fee_nkc, feeOther: st.data.fee_other };
  loaded = true;
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ settings: data.settings, products: data.products })); } catch { /* cache facultatif */ }
  // Retirer du panier les produits supprimés et ajuster aux stocks réels
  cart = cart.filter((l) => data.products.some((p) => p.id === l.id));
  data.products.forEach((p) => {
    let left = p.stock;
    cart.filter((l) => l.id === p.id).forEach((l) => { l.qty = Math.min(l.qty, left); left -= l.qty; });
  });
  cart = cart.filter((l) => l.qty > 0);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderAll();
  return true;
}

async function loadOrders() {
  const { data: rows, error } = await sb.from("orders").select("*").order("id");
  if (error) { console.error(error); toast(t("netError")); return; }
  data.orders = rows.map((o) => ({ ...o, date: o.created_at }));
  if (!$("#adminView").hidden) renderAdmin();
}

const $ = (s) => document.querySelector(s);
const t = (k) => T[lang][k] ?? k;
const money = (n) => `${Number(n).toLocaleString("fr-FR")} ${lang === "ar" ? "أوقية" : "MRU"}`;
const pName = (p) => (lang === "ar" && p.nameAr) ? p.nameAr : p.name;
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {})[lang] || id;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function productImage(p) {
  if (p.img) return `<img src="${esc(p.img)}" alt="${esc(pName(p))}" loading="lazy">`;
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
  if (!$("#adminView").hidden) $("#searchInput").placeholder = t("searchAdmin");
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
  $("#emptyMsg").textContent = loaded || data.products.length ? t("empty") : t("loading");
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

async function submitOrder(e) {
  e.preventDefault();
  const lines = cartLines();
  if (!lines.length) return;
  const btn = e.target.querySelector("[type=submit]");
  if (btn.disabled) return;
  btn.disabled = true;
  // Fenêtre ouverte tout de suite (avant l'attente réseau) pour ne pas être bloquée comme pop-up
  const waWin = window.open("", "_blank");
  if (waWin) waWin.opener = null;

  const form = {
    name: $("#cName").value.trim(), phone: $("#cPhone").value.trim(),
    city: $("#cCity").value, address: $("#cAddr").value.trim(),
    pay: $("#cPay").value, note: $("#cNote").value.trim()
  };
  // Prix, stock et frais de livraison sont vérifiés et calculés par Supabase
  const { data: res, error } = await sb.rpc("place_order", {
    p_name: form.name, p_phone: form.phone, p_city: form.city, p_address: form.address,
    p_pay: form.pay, p_note: form.note,
    p_items: lines.map((l) => ({ id: l.id, color: l.color, size: l.size, qty: l.qty }))
  });
  btn.disabled = false;
  if (error) {
    console.error(error);
    if (waWin) waWin.close();
    const stock = /out_of_stock|unknown_product/.test(error.message || "");
    toast(stock ? t("stockChanged") : t("orderError"));
    if (stock) await loadShop();
    return;
  }
  const order = { ...form, id: res.id, items: res.items, fee: res.fee, total: res.total };
  const fee = order.fee;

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
  const waUrl = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  if (waWin) waWin.location.href = waUrl;
  else location.href = waUrl;

  cart = [];
  saveCart();
  e.target.reset();
  $("#checkoutDialog").close();
  toggleCart(false);
  toast(t("orderSent"));
  loadShop(); // stocks à jour
}

/* ---------- Accès administratrice ----------
   Compte Supabase (email + mot de passe). Les inscriptions publiques sont désactivées :
   seuls les comptes listés dans la table admins peuvent gérer la boutique. */
let isAdminUser = false;
let failedTries = 0, lockedUntil = 0;
const isLogged = () => isAdminUser;

async function refreshAuth() {
  const { data: { session } } = await sb.auth.getSession();
  isAdminUser = false;
  if (session) {
    const { data: ok } = await sb.rpc("is_admin");
    isAdminUser = ok === true;
  }
  updateAdminUi();
}

function updateAdminUi() { $("#adminBtn").hidden = !isLogged(); }

function openLogin() {
  $("#loginError").hidden = true;
  $("#loginForm").reset();
  if (!$("#loginDialog").open) $("#loginDialog").showModal();
  $("#loginEmail").focus();
}

function requireAdmin() {
  if (isLogged()) showAdmin(true);
  else openLogin();
}

async function submitLogin(e) {
  e.preventDefault();
  const err = (k) => { $("#loginError").textContent = t(k); $("#loginError").hidden = false; };
  if (Date.now() < lockedUntil) return err("locked");
  const btn = $("#loginSubmit");
  btn.disabled = true;
  const { error } = await sb.auth.signInWithPassword({ email: $("#loginEmail").value.trim(), password: $("#loginPw").value });
  btn.disabled = false;
  if (error) {
    console.error(error);
    if (++failedTries >= 5) { lockedUntil = Date.now() + 30000; failedTries = 0; return err("locked"); }
    return err(error.status === 400 || error.status === 401 ? "wrongPw" : "netError");
  }
  failedTries = 0;
  await refreshAuth();
  if (!isAdminUser) { await sb.auth.signOut(); return err("notAdmin"); }
  $("#loginDialog").close();
  showAdmin(true);
  toast(t("welcome"));
}

async function logout() {
  await sb.auth.signOut();
  isAdminUser = false;
  data.orders = [];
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
  $("#searchInput").value = "";
  $("#searchInput").placeholder = t(show ? "searchAdmin" : "search");
  if (!show) renderProducts();
  window.scrollTo(0, 0);
  if (show) { renderAdmin(); loadOrders(); }
}

function renderAdmin() {
  $("#pCat").innerHTML = CATEGORIES.filter((c) => c.id !== "all").map((c) => `<option value="${c.id}">${c[lang]}</option>`).join("");
  // La barre de recherche filtre aussi les produits et les commandes côté gestion
  const q = $("#searchInput").value.trim().toLowerCase();
  const match = (...vals) => !q || vals.join(" ").toLowerCase().includes(q);
  const products = data.products.filter((p) => match(p.name, p.nameAr, p.desc, catName(p.cat)));
  const orders = data.orders.filter((o) => match(o.id, o.name, o.phone, o.city, o.address, o.note, ...o.items.map((i) => i.name)));
  $("#adminProducts").innerHTML = products.length ? [...products].reverse().map((p) => `
    <tr>
      <td><div class="mini">${productImage(p)}</div></td>
      <td>${esc(pName(p))}</td>
      <td>${catName(p.cat)}</td>
      <td>${money(p.price)}</td>
      <td style="color:${p.stock <= 3 ? "#b3261e" : "inherit"};font-weight:600">${p.stock}</td>
      <td><button class="link-btn" data-edit="${p.id}" type="button">${t("edit")}</button><button class="link-btn del" data-del="${p.id}" type="button">${t("del")}</button></td>
    </tr>`).join("") : `<tr><td colspan="6" class="empty">${t(q ? "noResult" : "empty")}</td></tr>`;

  const delivered = data.orders.filter((o) => o.status === "delivered");
  $("#orderStats").innerHTML = [
    [t("statOrders"), data.orders.length],
    [t("statRevenue"), money(delivered.reduce((s, o) => s + o.total, 0))],
    [t("statProducts"), data.products.length],
    [t("statLow"), data.products.filter((p) => p.stock <= 3).length]
  ].map(([k, v]) => `<div class="stat"><span>${k}</span><strong>${v}</strong></div>`).join("");

  const statuses = ["new", "confirmed", "delivered", "cancelled"];
  const stLabel = { new: t("stNew"), confirmed: t("stConfirmed"), delivered: t("stDelivered"), cancelled: t("stCancelled") };
  $("#adminOrders").innerHTML = orders.length ? [...orders].reverse().map((o) => `
    <tr>
      <td>${o.id}</td>
      <td>${new Date(o.date).toLocaleString(lang === "ar" ? "ar-MR" : "fr-FR", { dateStyle: "short", timeStyle: "short" })}</td>
      <td>${esc(o.name)}<br><small>${esc(o.phone)} · ${esc(o.address)}, ${esc(o.city)} · ${esc(o.pay === "cod" ? t("payCod") : o.pay)}</small>${o.note ? `<br><small>${esc(o.note)}</small>` : ""}</td>
      <td>${o.items.map((i) => `${i.qty} × ${esc(i.name)}${[i.color, i.size].filter(Boolean).length ? ` <small>(${[i.color, i.size].filter(Boolean).map(esc).join(", ")})</small>` : ""}`).join("<br>")}</td>
      <td><strong>${money(o.total)}</strong></td>
      <td><select class="status-select" data-order="${o.id}">${statuses.map((s) => `<option value="${s}" ${s === o.status ? "selected" : ""}>${stLabel[s]}</option>`).join("")}</select></td>
    </tr>`).join("") : `<tr><td colspan="6" class="empty">${t(data.orders.length ? "noResult" : "noOrders")}</td></tr>`;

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

// Réduit la photo (1000 px max) et la convertit en JPEG avant l'envoi
function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const max = 1000, scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob((blob) => blob ? resolve(blob) : reject(new Error("toBlob")), "image/jpeg", 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
    img.src = url;
  });
}

async function saveProduct(e) {
  e.preventDefault();
  const btn = e.target.querySelector("[type=submit]");
  if (btn.disabled) return;
  const id = $("#pId").value;
  const existing = data.products.find((p) => p.id === id);
  const p = existing ? { ...existing } : { id: "p" + Date.now(), sizes: [] };
  if (existing && existing.desc !== $("#pDesc").value.trim()) p.descAr = ""; // description modifiée : l'ancienne traduction n'est plus valable
  Object.assign(p, {
    name: $("#pName").value.trim(), nameAr: $("#pNameAr").value.trim(), cat: $("#pCat").value,
    price: Number($("#pPrice").value), old: Number($("#pOld").value) || 0, stock: Math.max(0, Number($("#pStock").value) || 0),
    colors: $("#pColors").value.split(",").map((x) => x.trim()).filter(Boolean), desc: $("#pDesc").value.trim()
  });

  btn.disabled = true;
  btn.textContent = t("saving");
  const done = () => { btn.disabled = false; btn.textContent = t("save"); };

  if (pendingImage) {
    const path = `${p.id}-${Date.now()}.jpg`;
    const up = await sb.storage.from("products").upload(path, pendingImage, { contentType: "image/jpeg", upsert: false });
    if (up.error) { console.error(up.error); done(); toast(`${t("uploadError")} (${up.error.message || up.error.statusCode || "?"})`); return; }
    p.img = sb.storage.from("products").getPublicUrl(path).data.publicUrl;
  }
  const { error } = await sb.from("products").upsert(toRow(p));
  done();
  if (error) { console.error(error); toast(`${t("errorGeneric")} (${error.message || "?"})`); return; }
  e.target.reset(); $("#pId").value = ""; pendingImage = null;
  await loadShop();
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
$("#searchInput").addEventListener("input", () => { if (!$("#adminView").hidden) renderAdmin(); else renderProducts(); });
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
  if ($("#pwNew").value.length < 8) { toast(t("pwShort")); return; }
  const { data: { user } } = await sb.auth.getUser();
  if (!user) { toast(t("netError")); return; }
  // Vérifier le mot de passe actuel avant de le changer
  const check = await sb.auth.signInWithPassword({ email: user.email, password: $("#pwCurrent").value });
  if (check.error) { toast(t("wrongPw")); return; }
  const { error } = await sb.auth.updateUser({ password: $("#pwNew").value });
  if (error) { console.error(error); toast(t("errorGeneric")); return; }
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
  try { pendingImage = f ? await resizeImage(f) : null; }
  catch (err) { pendingImage = null; e.target.value = ""; toast(`${t("uploadError")} (${err.message})`); }
});
$("#productForm").addEventListener("submit", saveProduct);
$("#resetForm").addEventListener("click", () => { $("#pId").value = ""; pendingImage = null; });
$("#adminProducts").addEventListener("click", (e) => {
  const ed = e.target.closest("[data-edit]");
  if (ed) { fillForm(data.products.find((p) => p.id === ed.dataset.edit)); return; }
  const del = e.target.closest("[data-del]");
  if (del && confirm(t("confirmDel"))) {
    sb.from("products").delete().eq("id", del.dataset.del).then(({ error }) => {
      if (error) { console.error(error); toast(t("errorGeneric")); return; }
      loadShop();
    });
  }
});
$("#adminOrders").addEventListener("change", async (e) => {
  const s = e.target.closest("[data-order]");
  if (!s) return;
  s.disabled = true;
  // Supabase remet le stock si la commande est annulée (ou le reprend si elle est réactivée)
  const { error } = await sb.rpc("set_order_status", { p_id: Number(s.dataset.order), p_status: s.value });
  s.disabled = false;
  if (error) { console.error(error); toast(t("errorGeneric")); }
  else toast(t("saved"));
  await Promise.all([loadOrders(), loadShop()]);
});
$("#settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const next = {
    name: $("#sName").value.trim(), whatsapp: $("#sWa").value.replace(/\D/g, ""),
    fee_nkc: Number($("#sFeeNkc").value) || 0, fee_other: Number($("#sFeeOther").value) || 0
  };
  const { error } = await sb.from("settings").update(next).eq("id", 1);
  if (error) { console.error(error); toast(t("errorGeneric")); return; }
  await loadShop();
  toast(t("saved"));
});

applyLang();
updateAdminUi();
loadShop();
refreshAuth().then(() => { if (location.hash === "#admin") requireAdmin(); });
sb.auth.onAuthStateChange((event) => { if (event === "SIGNED_OUT") { isAdminUser = false; updateAdminUi(); } });
