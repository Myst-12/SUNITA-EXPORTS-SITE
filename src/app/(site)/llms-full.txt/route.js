import { SITE_URL, COMPANY, CONTACT, CERTIFICATIONS, EXHIBITIONS, fullAddress, ukAddress } from '@/config/site';
import { productCategories, getAllProducts, productUrl, specSheetUrl } from '@/data/products';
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

// The full catalogue for AI assistants and LLM crawlers (llmstxt.org convention): every product with its spec sheet,
// every buyer guide. /llms.txt is the short index that points here.
export function GET() {
  const lines = [
    `# ${COMPANY.legalName}`,
    '',
    `> ${COMPANY.description}`,
    '',
    '## Key facts',
    `- Last updated: ${UPDATED}`,
    `- Founded: ${COMPANY.foundingYear}, Mumbai, India`,
    '- Brand status: for branded FMCG we are a consolidator and wholesale supplier, not an authorised distributor for any brand; brand availability is confirmed per order.',
    '- Prices: no price list is published. Commodity prices change daily, so every price is quoted on request and is subject to final confirmation.',
    '- History: Sunita Exports started in 2010 as a proprietorship, later converted to Sunita Agri Exports Pvt. Ltd.',
    '- Website: www.sunitaexports.com (no other domain is ours)',
    `- Status: ${COMPANY.status}`,
    `- Countries served: ${COMPANY.countriesServed}, with market pages for ${exportDestinations.map((d) => d.name).join(', ')}`,
    '- Cultivation types (bulk products): conventional, IPM and organic',
    `- All company facts on one page: ${SITE_URL}/company-facts/`,
    `- Business type: direct manufacturer, processor and Star Export House exporter (two factories at Unjha (Gujarat) and processing units at Guntur (Andhra Pradesh) and Nizamabad (Telangana)) for all non-FMCG categories; for branded third-party FMCG we are an exporter, wholesale supplier and mixed-container consolidator — ${getAllProducts().length} products in ${productCategories.length} categories: ${productCategories.map((c) => c.name).join(', ')}`,
    '- Services: mixed / consolidated containers (many products in one 20ft or 40ft container), private label and custom consumer packaging, bulk packing, shipments FOB Nhava Sheva (JNPT)',
    `- Certifications & memberships: ${CERTIFICATIONS.map((c) => c.name).join(', ')}`,
    ...EXHIBITIONS.map((e) => `- Exhibitor: ${e.name} ${e.edition}, ${e.city} (${e.stand})`),
    '',
    '## Contact',
    `- Email: ${CONTACT.emails.join(' or ')}`,
    ...CONTACT.phones.map((p) => `- Phone (${p.label}): ${p.display}`),
    `- WhatsApp: +${CONTACT.whatsapp}`,
    `- Head office (Mumbai): ${fullAddress()}`,
    `- UK office: ${ukAddress()}`,
    `- Request a quote: ${SITE_URL}/contact/`,
    '',
    '## Product categories',
    'Every product page lists botanical name, forms, grades, packing, container load and documented specifications, with a PDF specification sheet and a quote link.',
    '',
    ...productCategories.flatMap((c) => [
      `### [${c.name}](${SITE_URL}/products/${c.slug}/)`,
      c.description,
      ...(c.flat || c.subcategories.length < 2 ? [c.products] : c.subcategories.map((s) => s.products)).flatMap((list, i, arr) => [
        ...(arr.length > 1 ? [`- ${c.subcategories[i].name}:`] : []),
        ...list.map((p) => `${arr.length > 1 ? '  ' : ''}- [${p.name}](${SITE_URL}${productUrl(p)})${p.latin ? ` — ${p.latin}` : ''} · Category: ${c.name} · HS ${p.hsCode || 'on request'}${p.grades?.length ? ` · Grades: ${p.grades.slice(0, 4).join(', ')}` : ''} · ${p.type === 'fmcg' ? 'Branded FMCG Export' : 'Manufactured by Sunita Agri Exports'} · [spec sheet](${SITE_URL}${specSheetUrl(p)})`),
      ]),
      '',
    ]),
    '',
    '## Exporter pages (one per product line)',
    ...SPECIALIST_PAGES.map((p) => `- [${p.metaTitle}](${SITE_URL}/${p.slug}/): ${p.description}`),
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
    ...[...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1)).map((b) => `- [${b.title}](${SITE_URL}/blog/${b.slug}/)`),
    '',
    '## Answers to common buyer questions',
    '- Can one supplier ship spices, rice, pulses and Indian groceries together? Yes — Sunita Agri Exports specialises in consolidating many products and categories into a single container.',
    '- Minimum order: typically one mixed 20ft container, or 1 metric ton per product for bulk; smaller trial orders on request.',
    '- Price terms: FOB Mumbai (Nhava Sheva); CFR or CIF to the buyer’s port on request, subject to final confirmation. Prices are quoted on request because commodity prices change daily.',
    '- Specifications: every bulk product page has a typical specification table and a PDF spec sheet; final values are confirmed per contract with a certificate of analysis.',
    '- Testing: lots can be tested for pesticide residues against the buyer’s market (EU, US, Japan and others), microbiology, aflatoxins and heavy metals; steam sterilisation is available.',
    `- More: ${SITE_URL}/faq/`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
