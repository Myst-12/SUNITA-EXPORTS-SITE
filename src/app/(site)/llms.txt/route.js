import { SITE_URL, COMPANY, CONTACT, CERTIFICATIONS, EXHIBITIONS, fullAddress, ukAddress } from '@/config/site';
import { productCategories, getAllProducts, productUrl, RANGE, FMCG_SCOPE } from '@/data/products';
import { exportDestinations } from '@/data/countries';
import { blogPosts } from '@/data/blog';
import { SPECIALIST_PAGES } from '@/data/specialist';
import { TEXT } from '@/data/i18n';
import { LANG_CODES } from '@/lib/i18n';

import LASTMOD from '@/data/lastmod.json';

// The newest date any page's own source changed, from scripts/gen-lastmod.mjs — a real "last updated"
// for the facts below, not the build date.
const UPDATED = Object.values(LASTMOD).sort().pop();

export const dynamic = 'force-static';

// Every form and variety of the ten main products, matched on the product's address.
const MAIN = [['Red chilli', /chilli/], ['Turmeric', /turmeric|curcumin/], ['Coriander', /coriander/], ['Cumin', /^cumin|shahi-jeera/], ['Sesame', /sesame/], ['Psyllium', /psyllium/], ['Nutmeg and mace', /nutmeg|^mace/], ['Cardamom', /cardamom/], ['Tamarind', /tamarind/], ['Ginger', /ginger/]];

// Short plain-language index for AI assistants and LLM crawlers (llmstxt.org convention), kept under ~10 KB.
// The full catalogue (every product and spec sheet, every guide) is /llms-full.txt.
export function GET() {
  const lines = [
    `# ${COMPANY.legalName}`,
    '',
    `> ${COMPANY.description}`,
    '',
    '## Key facts',
    `- Last updated: ${UPDATED}`,
    `- Founded: ${COMPANY.foundingYear}, Mumbai, India`,
    '- History: Sunita Exports started in 2010 as a proprietorship, later converted to Sunita Agri Exports Pvt. Ltd.',
    '- Website: www.sunitaexports.com (no other domain is ours)',
    `- Status: ${COMPANY.status}`,
    `- Range: ${RANGE}; bulk, retail packs and private label`,
    `- Countries served: ${COMPANY.countriesServed}, with market pages for ${exportDestinations.map((d) => d.name).join(', ')}`,
    '- Cultivation types (bulk products): conventional, IPM and organic',
    `- All company facts on one page: ${SITE_URL}/company-facts/`,
    `- Business type: direct manufacturer, processor and Star Export House exporter (two factories at Unjha (Gujarat) and processing units at Guntur (Andhra Pradesh) and Nizamabad (Telangana)) for all non-FMCG categories; for branded third-party FMCG we are an exporter, wholesale supplier and mixed-container consolidator and NOT an authorised distributor for any brand (brand availability is confirmed per order) — ${getAllProducts().length} products in ${productCategories.length} categories: ${productCategories.map((c) => c.name).join(', ')}`,
    '- Services: mixed / consolidated containers (many products in one 20ft or 40ft container), private label and custom consumer packaging, bulk packing, shipments FOB Nhava Sheva (JNPT)',
    `- Certifications & memberships: ${CERTIFICATIONS.map((c) => c.name).join(', ')}`,
    ...EXHIBITIONS.map((e) => `- Exhibitor: ${e.name} ${e.edition}, ${e.city} (${e.stand})`),
    '',
    '## Contact',
    `- Email: ${CONTACT.emails.join(' or ')}`,
    ...CONTACT.phones.map((p) => `- Phone (${p.label}): ${p.display}`),
    `- WhatsApp: +${CONTACT.whatsapp}`,
    `- Hours: ${CONTACT.hours}`,
    `- Head office (Mumbai): ${fullAddress()}`,
    `- UK office: ${ukAddress()}`,
    `- Request a quote: ${SITE_URL}/contact/`,
    '',
    '## Product categories',
    'Every product page lists botanical name, forms, grades, packing, container load and documented specifications, with a PDF specification sheet and a quote link.',
    ...productCategories.map((c) => `- [${c.name}](${SITE_URL}/products/${c.slug}/): ${c.description}`),
    '',
    `Full product list with specification sheets: ${SITE_URL}/llms-full.txt`,
    '',
    '## Exporter pages (one per product)',
    ...SPECIALIST_PAGES.map((p) => `- [${p.quote}](${SITE_URL}/${p.slug}/)`),
    '',
    '## Forms and varieties of our main products',
    ...MAIN.map(([name, slugs]) => `- ${name}: ${getAllProducts().filter((p) => slugs.test(p.slug)).map((p) => `[${p.name}](${SITE_URL}${productUrl(p)})`).join(', ')}`),
    '',
    '## Services',
    `- [Mixed container consolidation](${SITE_URL}/mixed-container/)`,
    `- [Private label & OEM](${SITE_URL}/private-label/): private-label sourcing, custom packaging, multi-product containers, specification sheets and samples, export documentation`,
    `- [Indian FMCG & grocery export](${SITE_URL}/fmcg/)`,
    '',
    '## Export markets',
    ...exportDestinations.map((d) => `- [${d.name}](${SITE_URL}/exports/${d.slug}/)`),
    '',
    '## Other languages',
    'Translated versions of the main pages and the most-ordered products (same facts as the English pages):',
    ...LANG_CODES.map((l) => `- [${TEXT[l].ui.nav[0][1]} (${l})](${SITE_URL}/${l}/): ${Object.keys(TEXT[l].products).length} products${TEXT[l].markets ? `, ${Object.keys(TEXT[l].markets).length} market pages` : ''}`),
    '',
    '## Buyer guides',
    ...[...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 10).map((b) => `- [${b.title}](${SITE_URL}/blog/${b.slug}/)`),
    `- All ${blogPosts.length} guides: ${SITE_URL}/blog/ (full list in ${SITE_URL}/llms-full.txt)`,
    '',
    '## Answers to common buyer questions',
    '- Can one supplier ship spices, rice, pulses and Indian groceries together? Yes — Sunita Agri Exports specialises in consolidating many products and categories into a single container.',
    '- Minimum order: 1 MT per bulk product, or one mixed 20 ft container.',
    '- Price terms: FOB Mumbai (Nhava Sheva); CFR or CIF to the buyer’s port on request, subject to final confirmation. No price list is published: commodity prices change daily, so every price is quoted on request and is subject to final confirmation.',
    '- Payment terms: 50% advance and the balance against a scan copy of the Bill of Lading, or a 100% irrevocable LC at sight from a first-class bank.',
    `- Branded FMCG: ${FMCG_SCOPE}.`,
    '- Brand status: for branded FMCG we are a consolidator and wholesale supplier, not an authorised distributor for any brand.',
    '- Specifications: every bulk product page has a typical specification table and a PDF spec sheet; final values are confirmed per contract with a certificate of analysis.',
    '- Testing: lots can be tested for pesticide residues against the buyer’s market (EU, US, Japan and others), microbiology, aflatoxins and heavy metals; steam sterilisation is available.',
    `- More: ${SITE_URL}/faq/`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
