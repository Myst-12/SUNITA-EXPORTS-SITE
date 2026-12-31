// The "exporter in India" pages: one root-level page per buyer search. Each page has its own folder in
// src/app/(site)/<slug>/ that renders <SpecialistLanding slug=… />; the words live in the files below.
import { SPICE_PAGES } from './spices.js';
import { RICE_PAGES } from './rice.js';
import { CATEGORY_PAGES } from './categories.js';
import { GUIDE_PAGES } from './guides.js';

/* OWNER DATA NEEDED: dated indicative prices. The website and catalogue hold no prices, so none is shown and none may be made up.
   For each page send: grade, packing, lowest and highest FOB Nhava Sheva price (US$ per MT) and the date.
   Pages: cumin seeds, turmeric, red chilli, sesame seeds, coriander seeds, fennel seeds, cardamom, black pepper, basmati rice,
   pulses, psyllium husk, /indian-grocery-exporter/ and /fmcg/. */
export const SPECIALIST_PAGES = [...SPICE_PAGES, ...RICE_PAGES, ...CATEGORY_PAGES, ...GUIDE_PAGES];

const bySlug = Object.fromEntries(SPECIALIST_PAGES.map((p) => [p.slug, p]));
export const getSpecialist = (slug) => bySlug[slug];
export const specialistHref = (slug) => `/${slug}/`;

// A page label mid-sentence: lower-case the first letter, but keep proper names ("Indian…", "Sona Masoori…", "1121…").
export { labelInSentence } from '@/lib/sentenceCase';

// Pages built elsewhere that play the same role for a category (FMCG has its own grocery page).
const EXTRA_CATEGORY_PAGES = { 'foodstuff-fmcg': { href: '/indian-grocery-exporter/', label: 'Indian grocery exporter' } };

// Category → its main "exporter in India" page.
export function specialistForCategory(category) {
  const p = SPECIALIST_PAGES.find((s) => s.categoryPage && s.category === category);
  if (p) return { href: specialistHref(p.slug), label: p.crumb };
  return EXTRA_CATEGORY_PAGES[category] || null;
}

// Product → the single-spice or rice-variety page it belongs to (linked from the product page, above the category page).
const OWN = {
  'cumin-seeds-exporter-in-india': ['cumin-seeds', 'cumin-powder', 'shahi-jeera'],
  'turmeric-exporter-in-india': ['turmeric-fingers', 'turmeric-powder', 'erode-turmeric', 'salem-turmeric', 'nizamabad-turmeric', 'rajapuri-turmeric', 'alleppey-turmeric', 'lakadong-turmeric', 'lakadong-turmeric-powder', 'cut-turmeric'],
  'red-chilli-exporter-in-india': ['guntur-chilli', 's10-chilli', '334-chilli', 'teja-chilli', 'byadgi-chilli', 'kashmiri-chilli', 'wrinkled-273-chilli', 'resham-patti-chilli', 'endo-5-chilli', 'wonder-hot-chilli', 'dd-chilli', 'mundu-chilli', 'birds-eye-chilli', 'red-chilli-powder', 'kashmiri-chilli-powder', 'byadgi-chilli-powder', 'guntur-chilli-powder', 'teja-chilli-powder', 'red-chilli-flakes', 'chilli-seeds'],
  'coriander-seeds-exporter-in-india': ['coriander-seeds', 'coriander-powder'],
  'cardamom-exporter-in-india': ['green-cardamom', 'green-cardamom-powder', 'green-cardamom-husk', 'black-cardamom'],
  'black-pepper-exporter-in-india': ['black-pepper', 'black-pepper-powder', 'white-pepper', 'white-pepper-powder', 'long-pepper'],
  'fennel-seeds-exporter-in-india': ['fennel-seeds', 'fennel-powder'],
  'indian-masala-exporter': ['garam-masala', 'kitchen-king-masala', 'biryani-masala', 'chaat-masala', 'tea-masala', 'curry-powder', 'pav-bhaji-masala', 'chole-masala', 'sambar-masala', 'rasam-powder', 'tandoori-masala', 'chicken-masala', 'meat-masala', 'jaljeera-powder', 'pani-puri-masala', 'panch-phoron'],
  'nutmeg-exporter-in-india': ['nutmeg', 'nutmeg-powder', 'mace', 'mace-powder'],
  'tamarind-exporter-in-india': ['tamarind', 'tamarind-pulp-powder', 'tamarind-seed', 'tamarind-kernel-powder'],
  'dry-ginger-exporter-in-india': ['dry-ginger', 'dry-ginger-powder'],
  'guar-gum-exporter-in-india': ['guar-gum'],
  '1121-basmati-rice-exporter': ['1121-basmati-rice'],
  'basmati-rice-exporter-in-india': ['traditional-basmati-rice', '1509-basmati-rice', '1718-basmati-rice', '1401-basmati-rice', 'other-basmati-varieties', 'tibar-basmati', 'dubar-basmati', 'mogra-basmati', 'mini-mogra-basmati'],
  'parboiled-rice-exporter-in-india': ['parboiled-rice', 'golden-sella-rice', 'cream-sella-rice', 'white-sella-rice'],
  'sona-masoori-rice-exporter': ['sona-masuri-rice'],
  'non-basmati-rice-exporter-in-india': ['ir64-rice', 'ir36-rice', 'swarna-rice', 'ponni-rice', 'hmt-rice', 'kolam-rice', 'pr11-rice', 'pr14-rice', 'parmal-rice', 'mtu-1010-rice', 'rnr-rice', 'bpt-rice', 'jeera-samba-rice', 'idli-rice', 'matta-rice', 'kalanamak-rice', 'sharbati-rice', 'sugandha-rice', 'gobindobhog-rice', 'black-rice', 'red-rice', 'broken-rice', '100-broken-rice'],
  'millets-exporter-in-india': ['finger-millet', 'sorghum-jowar', 'pearl-millet-bajra', 'foxtail-millet', 'little-millet', 'kodo-millet', 'barnyard-millet', 'proso-millet', 'ragi-flour', 'jowar-flour', 'bajra-flour'],
  'dehydrated-vegetables-exporter-in-india': ['tomato-powder', 'beetroot-powder', 'spinach-powder', 'dehydrated-carrot', 'carrot-powder', 'dehydrated-cabbage', 'potato-flakes', 'potato-powder', 'green-chilli-powder', 'green-chilli-flakes', 'dehydrated-coriander-leaves', 'dehydrated-okra', 'bitter-gourd-powder'],
  'groundnut-exporter-in-india': ['raw-groundnuts', 'java-peanuts', 'bold-peanuts', 'blanched-peanuts', 'roasted-peanuts', 'groundnut-cake'],
};
const productMap = {};
for (const [page, slugs] of Object.entries(OWN)) for (const s of slugs) productMap[s] = page;
export function specialistForProduct(product) {
  const pages = [];
  const own = productMap[product.slug];
  if (own) pages.push({ href: specialistHref(own), label: bySlug[own].crumb });
  const cat = specialistForCategory(product.category);
  if (cat && !pages.some((x) => x.href === cat.href)) pages.push(cat);
  return pages;
}

// A product whose name is the head term of its own exporter page (cumin seeds → /cumin-seeds-exporter-in-india/).
// Its product page then targets grades and specifications instead, so the two pages don't compete for one search.
const normName = (t) => t.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
export function headTermPage(product) {
  const n = normName(product.shortName);
  const p = SPECIALIST_PAGES.find((s) => { const t = normName(s.metaTitle); return t.startsWith(`${n} exporter`) || t.startsWith(`${n} supplier`); });
  return p ? { href: specialistHref(p.slug), label: p.crumb } : null;
}
