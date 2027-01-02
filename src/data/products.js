import { categoryList } from './catalog/categories.js';
import { products as baseProducts } from './catalog/products.js';
import { addedProducts, renamedProducts } from './catalog/products-added.js';
import { productImages } from './catalog/images.js';
import { PRODUCT_CONTENT } from './catalog/productContent.js';
import { typicalSpecs, typicalSupply } from './catalog/typicalSpecs.js';

/**
 * Catalogue API used by pages. Data lives in ./catalog/ (categories + products).
 * A product has one canonical URL (/products/<primary category>/<slug>/) and can be listed in
 * further categories through `also`.
 */

const catBySlug = Object.fromEntries(categoryList.map((c) => [c.slug, c]));
const subName = (cat, sub) => catBySlug[cat]?.subcategories.find((s) => s.slug === sub)?.name || '';

// Meta description built from whole sentences only (no "…" cut mid-phrase): head, then as many sentences of body
// as fit, then tail, within n characters.
export function fitDescription(head, body, tail, n = 158) {
  let out = head;
  for (const sentence of String(body || '').split(/(?<=[.!?])\s+/)) {
    if (`${out} ${sentence} ${tail}`.length > n) break;
    out = `${out} ${sentence}`;
  }
  return `${out} ${tail}`.length <= n ? `${out} ${tail}` : out;
}

export const shortName = (name) => name.split(' (')[0];

// "Malabar Garbled 1 (MG-1)" → "MG-1"; "Singapore Grade (99% Purity)" → "Singapore"; "AGEB (Alleppey…)" → "AGEB".
const shortGrade = (g) => {
  const code = /\(([A-Z][A-Z0-9-]{1,6})\)/.exec(g)?.[1];
  return code || g.replace(/\s*\([^)]*\)/g, '').replace(/\s+Grade$/i, '').trim();
};
const listOf = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0]);
const firstSentence = (text) => String(text || '').split(/(?<=[.!?])\s+/)[0];
// The longest start of a sentence that fits in `room` characters, cut only at a clause break and keeping at
// least five words, so a long sentence still contributes a readable phrase. Commas count as a break only before
// a new clause ("…, used for…"), never inside a list ("Kerala, Tamil Nadu and Karnataka" stays whole).
const CLAUSE = / — | – |; |, (?=(?:used|for|with|sold|prized|graded|cleaned|supplied|packed|popular|traded|grown|milled|dried|made|ideal|known|valued|preferred|widely|mainly|mostly|often|also|which|then|ready|available)\b)/g;
function clauseThatFits(sentence, room) {
  if (sentence.length <= room) return sentence;
  const breaks = [...sentence.matchAll(CLAUSE)].map((m) => m.index).reverse();
  for (const i of breaks) {
    const head = sentence.slice(0, i).trim();
    if (head.length + 1 <= room && head.split(' ').length >= 5) return `${head}.`;
  }
  return '';
}

/**
 * Meta description for a product page, from catalogue data only. It opens with the phrase buyers search
 * ("<product> exporter, supplier & manufacturer in India"), then adds what fits of: the description's first
 * sentence, grades or forms, HS code and minimum order; it always ends with the call to action. Max 158 characters.
 */
export function productDescription(p, n = 158) {
  const fmcg = p.type === 'fmcg';
  const cta = fmcg ? 'Mixed containers, quote in 24 h.' : 'Samples, FOB quote in 24 h.';
  const budget = n - cta.length - 1;
  const grades = (p.grades || []).map(shortGrade).filter(Boolean).slice(0, 3);
  const forms = (p.forms || []).map((f) => f.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase()).filter(Boolean).slice(0, 3);
  const head = fmcg ? `${p.name} supplier & exporter in India.` : `${p.name} exporter, supplier & manufacturer in India.`;
  // Three grades if they fit, else two, else one.
  const gradeLine = grades.length ? [3, 2, 1].map((k) => `Grades: ${listOf(grades.slice(0, k))}.`).find((g) => `${head} ${g}`.length <= budget) : '';
  const facts = [
    gradeLine || (!grades.length && forms.length > 1 ? `Forms: ${listOf(forms)}.` : ''),
    p.hsCode && !fmcg ? `HS ${p.hsCode}.` : '',
    fmcg ? '' : 'MOQ 1 MT.',
  ].filter(Boolean);
  const sentence = firstSentence(p.description);
  // Named grades are what buyers compare first. Without them, the whole first sentence reads best: keep it with
  // the full or the short call to action when it fits.
  for (const end of grades.length ? [] : [cta, 'Quote in 24 h.', '']) {
    const whole = `${head} ${sentence} ${end}`.trim();
    if (whole.length <= n && whole.length >= 120) return whole;
  }
  // Otherwise: a clause of the sentence plus grades or forms, HS code and minimum order, then the full call to action.
  let out = head;
  const keep = /^(Grades|Forms):/.test(facts[0] || '') ? facts[0].length + 1 : 0;
  const lead = clauseThatFits(sentence, budget - out.length - 1 - keep);
  for (const part of [lead, ...facts].filter(Boolean)) if (`${out} ${part}`.length <= budget) out = `${out} ${part}`;
  return `${out} ${cta}`;
}
export const productUrl = (p) => `/products/${p.category}/${p.slug}/`;
export const specSheetUrl = (p) => `/spec-sheets/${p.slug}.pdf`;
export const quoteUrl = (p) => `/contact/?product=${encodeURIComponent(p.name)}`;

const productList = [...baseProducts, ...addedProducts].map((p) => (renamedProducts[p.slug] ? { ...p, name: renamedProducts[p.slug] } : p));

function normalize(raw) {
  // Approved catalogue photos (client-supplied or generated) take precedence over the original stock images.
  const image = productImages[raw.slug] || raw.image;
  const p = image === raw.image ? raw : { ...raw, image, gallery: [image] };
  const n = shortName(p.name);
  // Scientific name worth showing next to the product name (not "Spice blend", "Various"…).
  const latin = p.botanicalName && p.type !== 'fmcg' && !/blend|various/i.test(p.botanicalName) ? p.botanicalName : null;
  const lead = latin ? `${p.name} (${latin})` : p.name;
  return {
    forms: [],
    grades: [],
    specifications: {},
    gallery: p.image ? [p.image] : [],
    ...p,
    // Typical specifications from the product write-up fill in products that had none listed.
    specifications: Object.keys(p.specifications || {}).length ? p.specifications : PRODUCT_CONTENT[p.slug]?.specs || typicalSpecs(p),
    ...typicalSupply(p),
    origin: 'India', // owner: every product is listed with origin India
    shortName: n,
    latin,
    categoryName: catBySlug[p.category].name,
    subcategoryName: subName(p.category, p.subcategory),
    image: p.image || null,
    // Short enough that Google shows the whole title with the " | Sunita Agri Exports" suffix (about 60 characters).
    // "in India" is how buyers search ("cumin seeds exporter in India"); "supplier" is the second most searched word.
    // Long names drop "Manufacturer" so the title still fits in Google's ~60 characters.
    metaTitle: p.metaTitle || metaTitleFor(p, n),
    metaDescription: productDescription(p),
  };
}

// Tea comes from the garden's own factory, salt from a mine or a kiln, and the meals, cakes and brans from other
// people's oil mills, wet mills and gum plants: on those we are the supplier and exporter, not the maker.
const SUPPLIED_SLUGS = new Set(['assam-ctc-tea', 'assam-orthodox-tea', 'darjeeling-tea', 'nilgiri-tea', 'black-salt', 'rock-salt', 'maize-grits', 'instant-coffee']);
const SUPPLIED_SUBS = new Set(['meals-milling-by-products', 'milling-by-products', 'oilseed-meals-de-oiled-cakes']);
export const madeByUs = (p) => p.type !== 'fmcg' && !SUPPLIED_SLUGS.has(p.slug) && !SUPPLIED_SUBS.has(p.subcategory);

// Bulk products we process are made and packed by us; FMCG is other companies' brands that we supply in mixed containers.
// Each title stays within about 60 characters so Google shows all of it; the longer wording is dropped first.
function metaTitleFor(p, n) {
  const pick = (list) => list.find((t) => t.length <= 60) || list[list.length - 1];
  if (p.type === 'fmcg') return pick([`${n} Exporter from India: Mixed Container`, `${n} Exporter from India`, `${n} Exporter in India`]);
  return madeByUs(p)
    // The full name carries the Indian or trade name buyers also search: "Nigella Seeds (Kalonji)".
    ? pick([`${p.name} Manufacturer & Exporter in India`, `${n} Manufacturer & Exporter in India`, `${n} Exporter in India`])
    : pick([`${n} Exporter & Supplier in India`, `${n} Exporter in India`]);
}

const all = productList.map(normalize);
const bySlug = Object.fromEntries(all.map((p) => [p.slug, p]));

// Related: the same crop in other forms first (turmeric fingers → turmeric powder), then the same subcategory,
// then the rest of the primary category.
const GENERIC = new Set(['seeds', 'seed', 'powder', 'whole', 'dried', 'dehydrated', 'indian', 'flakes', 'extract', 'leaves', 'leaf', 'root', 'roots', 'organic', 'natural', 'split', 'with', 'without', 'skin', 'packaged', 'export', 'grade', 'fine', 'coarse', 'crushed', 'ground', 'bulk', 'other', 'mixed', 'premium', 'flowers', 'flower', 'bark', 'gum', 'polished', 'unpolished', 'black', 'white', 'green', 'yellow', 'brown', 'golden', 'pink', 'small', 'large', 'sweet']);
const words = (p) => new Set(p.shortName.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3 && !GENERIC.has(w)));
const wordsBySlug = Object.fromEntries(all.map((p) => [p.slug, words(p)]));
all.forEach((p) => {
  const mine = wordsBySlug[p.slug];
  const sameCrop = all.filter((q) => q !== p && [...wordsBySlug[q.slug]].some((w) => mine.has(w)));
  const sameSub = all.filter((q) => q !== p && q.category === p.category && q.subcategory === p.subcategory);
  const sameCat = all.filter((q) => q !== p && q.category === p.category && q.subcategory !== p.subcategory);
  const i = sameSub.findIndex((q) => all.indexOf(q) > all.indexOf(p));
  const ordered = i > 0 ? [...sameSub.slice(i), ...sameSub.slice(0, i)] : sameSub;
  // The whole spice, leaf or pod and its own powder always link to each other.
  const powders = (s) => [`${s}-powder`, ...['', '-leaf'].map((x) => `${s.replace(/-(leaves|pods|soapnut)$/, x)}-powder`)];
  const pair = all.filter((q) => powders(p.slug).includes(q.slug) || powders(q.slug).includes(p.slug));
  p.relatedProducts = [...new Set([...pair, ...sameCrop.slice(0, 2), ...ordered, ...sameCat])].slice(0, 4).map((q) => q.slug);
});

const listedIn = (p, cat) => p.category === cat || (p.also || []).some((a) => a.category === cat);
const subIn = (p, cat) => (p.category === cat ? p.subcategory : p.also.find((a) => a.category === cat).subcategory);

export const categories = categoryList.map((c) => {
  const products = c.service ? [] : all.filter((p) => listedIn(p, c.slug));
  const subcategories = c.subcategories
    ? c.subcategories.map((s) => ({ ...s, products: products.filter((p) => subIn(p, c.slug) === s.slug) })).filter((s) => s.products.length)
    : [];
  // productCount counts each product once, in its main category, so the category counts always add up to the
  // catalogue total. listedCount also includes products listed here from another category (shown on this page).
  const productCount = products.filter((p) => p.category === c.slug).length;
  return { ...c, href: c.href || `/products/${c.slug}/`, products, subcategories, productCount, listedCount: products.length };
});

export const productCategories = categories.filter((c) => !c.service);

export function getAllCategories() {
  return categories.map(({ products, subcategories, ...cat }) => cat);
}

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug);
}

/** Only the canonical category/slug pair resolves (no duplicate URLs). */
export function getProductBySlug(categorySlug, productSlug) {
  const p = bySlug[productSlug];
  return p && p.category === categorySlug ? p : null;
}

export function getProduct(slug) {
  return bySlug[slug] || null;
}

export function getAllProducts() {
  return all;
}

export function getRelatedProducts(productSlugs) {
  return productSlugs.map((s) => bySlug[s]).filter(Boolean);
}

// Live counts, for copy that states how much we sell. Always interpolate these instead of typing a number into
// the text: a hand-written "90+" went on contradicting the catalogue's real 98 for as long as it sat there.
// RANGE is the one phrase the whole site uses for its range, so every page says the same thing.
export const CATEGORY_COUNTS = Object.fromEntries(productCategories.map((c) => [c.slug, c.productCount]));
export const TOTAL_PRODUCTS = all.length;
export const TOTAL_CATEGORIES = productCategories.length;
export const RANGE = `${TOTAL_PRODUCTS} export products across ${TOTAL_CATEGORIES} categories`;
// How branded FMCG fits into that range. The order list has its own line count, but a third of its lines carry no brand
// name, so no page calls that number "branded SKUs" or shows it beside the company total.
export const FMCG_SCOPE = `branded FMCG lines available for consolidation, within the FMCG category of our ${TOTAL_PRODUCTS}-product export range`;
