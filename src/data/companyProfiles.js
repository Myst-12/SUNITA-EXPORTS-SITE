// Copy-paste company profiles for trade directories and press (50, 150 and 300 words), shown on /company-facts/.
// Every figure comes from the site's own data. After an edit, keep each text at its word count.
import { COMPANY, CONTACT, SITE_URL } from '@/config/site';
import { TOTAL_PRODUCTS, TOTAL_CATEGORIES } from '@/data/products';

const { legalName, foundingYear, countriesServed } = COMPANY;
const site = SITE_URL.replace('https://', '');
const phone = CONTACT.quotePhone.display;
const email = 'sales@sunitaexports.com';

export const COMPANY_PROFILES = [
  {
    words: 50,
    text: [
      `${legalName} is a Govt. recognised Star Export House in Mumbai, India, exporting since ${foundingYear}. We supply ${TOTAL_PRODUCTS} export products across ${TOTAL_CATEGORIES} categories, including spices, rice, pulses and groceries, to ${countriesServed} countries. Minimum order 1 MT per product or one mixed container. Contact: ${email}, ${phone}.`,
    ],
  },
  {
    words: 150,
    text: [
      `${legalName} is a Govt. recognised Star Export House based in Mumbai, India, exporting since ${foundingYear}. The company supplies ${TOTAL_PRODUCTS} export products across ${TOTAL_CATEGORIES} categories to ${countriesServed} countries: spices, herbs, rice, pulses, flours, oilseeds, dehydrated onion and garlic, coconut products, coffee, jaggery, raisins, psyllium, animal feed and Indian groceries.`,
      'The minimum order is 1 MT per bulk product, or several products together in one mixed 20 ft container. Goods are packed in bulk bags, retail packs or the buyer’s own brand, and ship from Nhava Sheva, Mumbai. For branded FMCG the company is a consolidator, not an authorised distributor.',
      `Certificates and registrations: ISO 22000, ISO 9001, Kosher, FSSAI, APEDA and Spices Board India. Payment is 50% advance and the balance against a scan copy of the Bill of Lading, or a 100% irrevocable LC at sight. Written quotes within 24 hours. Contact: ${email}, ${phone}, ${site}.`,
    ],
  },
  {
    words: 300,
    text: [
      `${legalName} is a Govt. recognised Star Export House based in Mumbai, India. It started in ${foundingYear} as Sunita Exports, a proprietorship, and was later converted to a private limited company. Today it supplies ${TOTAL_PRODUCTS} export products across ${TOTAL_CATEGORIES} categories to ${countriesServed} countries.`,
      'The range covers spices, herbs and botanicals, rice, pulses, flours, oilseeds, dehydrated onion and garlic, coconut products, coffee, jaggery, raisins, superfoods such as psyllium, animal and bird feed, and Indian groceries. The company has two factories at Unjha in Gujarat, and processing units at Guntur in Andhra Pradesh and Nizamabad in Telangana. Bulk products are offered as conventional, IPM or organic.',
      'Importers can buy 1 MT of a single bulk product, or load several products together in one mixed 20 ft or 40 ft container. Packing runs from 50 g and 100 g retail packs to 25 kg and 50 kg bags, under the buyer’s own label if required. For branded FMCG the company is a consolidator and wholesale supplier, not an authorised distributor for any brand.',
      'Certificates and registrations: ISO 22000, ISO 9001, Kosher, FSSAI, APEDA, Spices Board India and Star Export House. A certificate of analysis comes with every lot, and third-party laboratory tests can be arranged for the buyer’s market. Ready stock usually ships in 7–10 working days; private label takes 2 to 4 weeks. Shipments leave from Nhava Sheva port, Mumbai.',
      'Prices are quoted in writing within 24 hours, FOB Nhava Sheva, with CFR or CIF on request, subject to final confirmation. Payment is 50% advance and the balance against a scan copy of the Bill of Lading, or a 100% irrevocable LC at sight from a first-class bank.',
      `Office: 1014 Ghanshyam Enclave, Laljipada, Link Road, Kandivali West, Mumbai 400067. Phone and WhatsApp: ${phone}. Email: ${email}. Website: ${site}.`,
    ],
  },
];
