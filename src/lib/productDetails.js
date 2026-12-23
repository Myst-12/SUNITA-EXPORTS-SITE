import { CONTACT } from '@/config/site';

/** Shared by the product page and the PDF spec sheet so both always say the same thing. */

export const ON_REQUEST = 'On request';
export const SPEC_ON_REQUEST =
  'Full specification on request. We send the current specification and a certificate of analysis for the lot you are buying.';
export const FEED_NOTE = 'For animal feed use only. Not for human consumption.';
export const REGULATED_NOTE =
  'Export of this item is regulated (Indian export policy / CITES). It is supplied only from legal, documented sources with the required permits, and only where export is allowed.';
export const FMCG_NOTE =
  'Product family. Exact brands, pack sizes, units per carton and destination eligibility are confirmed with each order.';
// Position checked on 23 Dec 2026: DGFT Notifications 33/2025-26 and 47/2026-27; APEDA country requirements.
export const RICE_EXPORT_RULES =
  'Export contracts are registered with APEDA first, and shipments to the EU, the UK, Switzerland, Norway, Iceland and Liechtenstein also need an official certificate of inspection. India has changed its rice rules several times, so we confirm the position for your port in every quote.';
export const SPEC_DISCLAIMER = 'Values are typical. Final specifications are confirmed per contract and lot, with a certificate of analysis.';

// Every bulk (non-FMCG) product is offered in these three cultivation types.
export const FARMING = [
  { key: 'conventional', label: 'Conventional', note: 'Standard farming, tested to your market’s residue limits.' },
  { key: 'ipm', label: 'IPM', note: 'Integrated Pest Management: fewer, controlled sprays for low-residue lots.' },
  { key: 'organic', label: 'Organic', note: 'Certified organic farms and processing, with certificates per shipment.' },
];
// Not grown as a crop in India: wild lichen, and hing blended from imported resin.
const NOT_FARMED = new Set(['stone-flower', 'asafoetida', 'asafoetida-powder', 'anardana', 'anardana-powder']);
export const farmingFor = (p) => (p.type === 'fmcg' || NOT_FARMED.has(p.slug) ? [] : FARMING);

// Indian 8-digit rice lines since 1 May 2025 (Finance Act 2025; DGFT Notification 44/2025-26).
const GI_RICE = '1006 30 91 for GI-recognised lots, otherwise 1006 30 99';
const PARBOILED = 'Basmati 1006 30 12; other rice 1006 30 19';
const RICE_LINES = {
  'matta-rice': '1006 30 11 for GI Palakkadan Matta, otherwise 1006 30 19', 'idli-rice': '1006 30 19',
  'kalanamak-rice': GI_RICE, 'gobindobhog-rice': GI_RICE,
  'parboiled-rice': PARBOILED, 'white-sella-rice': PARBOILED, 'cream-sella-rice': PARBOILED, 'golden-sella-rice': PARBOILED,
};
export function indianRiceCode(p) {
  if (p.category !== 'rice') return null;
  if (p.hsCode !== '1006.30') return `${p.hsCode.replace('.', ' ')} 00`;
  if (RICE_LINES[p.slug]) return RICE_LINES[p.slug];
  if (p.subcategory === 'basmati-rice') return '1006 30 92; parboiled (sella) 1006 30 12';
  if (p.subcategory === 'processing-forms') return 'Basmati 1006 30 92; other rice 1006 30 99';
  return /parboiled|sella|boiled/i.test(p.forms.join()) ? '1006 30 99; parboiled 1006 30 19' : '1006 30 99';
}

export function containerLoadText(p) {
  const c = p.containerLoad;
  if (!c) return { twenty: ON_REQUEST, forty: ON_REQUEST };
  return { twenty: c.twenty || ON_REQUEST, forty: c.forty || ON_REQUEST };
}

const PER_CONTRACT = 'Per agreed specification';
// First typical-spec value whose label matches (e.g. Moisture, Mesh), so the details table never invents a number.
const specValue = (p, re) => Object.entries(p.specifications || {}).find(([k, v]) => re.test(k) && v)?.[1];

/** Label/value rows for the "Product details" table. */
export function detailRows(p) {
  const load = containerLoadText(p);
  const bulk = p.type !== 'fmcg';
  return [
    ['Product', p.name],
    p.botanicalName && ['Botanical / technical name', p.botanicalName],
    ['Category', p.subcategoryName && p.subcategoryName !== p.categoryName ? `${p.categoryName} › ${p.subcategoryName}` : p.categoryName],
    p.forms.length > 0 && [p.type === 'fmcg' ? 'Pack types' : 'Forms available', p.forms.join(', ')],
    p.grades.length > 0 && ['Varieties / grades', p.grades.join(', ')],
    farmingFor(p).length > 0 && ['Cultivation', 'Conventional, IPM and Organic'],
    ['Origin', p.origin ? (/^india|blended|roasted/i.test(p.origin) ? p.origin : `India — ${p.origin}`) : 'Confirmed per lot'],
    p.hsCode && ['HS code (indicative)', p.hsCode],
    p.category === 'rice' && ['Indian ITC-HS code (8-digit)', indianRiceCode(p)],
    bulk && ['Purity / grade', specValue(p, /^purity$|^grade|^quality|^cleanliness|^recipe/i) || (p.grades.length ? p.grades.slice(0, 3).join('; ') : PER_CONTRACT)],
    bulk && ['Moisture', specValue(p, /moisture|loss on drying/i) || PER_CONTRACT],
    bulk && ['Mesh / size', specValue(p, /mesh|\bsize\b|grain length|^grain type|^count/i) || PER_CONTRACT],
    ['Packing', `${p.packaging.join('; ')}${bulk ? '; retail packs and private label on request' : ''}`],
    p.type !== 'fmcg' && ['Container load, 20 ft', load.twenty],
    p.type !== 'fmcg' && ['Container load, 40 ft', load.forty],
    ['Shelf life', p.shelfLife || ON_REQUEST],
    ['Minimum order (MOQ)', p.type === 'fmcg' ? 'Mixed container; cartons per SKU on request' : '1 MT, or part of a mixed container'],
    bulk && ['Delivery time', 'Ready stock 7–10 working days; private label 2–4 weeks'],
    bulk && ['Payment terms', 'T/T with an advance and the balance against documents, or irrevocable L/C at sight'],
    ['Port & terms', `${CONTACT.port} · FOB, CFR, CIF`],
  ].filter(Boolean);
}
