// Shared wording for the "exporter in India" pages: the same company facts everywhere, so pages never contradict
// each other or the rest of the site. Product-specific wording lives in the page files next to this one.
import { COMPANY } from '@/config/site';

export const q = (question, answer) => ({ question, answer });
const since = COMPANY.foundingYear;

export const FACTS = {
  moq: (v = '1 MT per product, or one mixed 20 ft container') => ({ label: 'Minimum order', value: v }),
  port: { label: 'Port', value: 'Nhava Sheva (JNPT), Mumbai' },
  terms: { label: 'Price terms', value: 'FOB Mumbai, in US$; CFR or CIF on request' },
  quote: { label: 'Quote', value: 'In writing within 24 hours' },
  since: { label: 'Exporting since', value: `${since}, Star Export House` },
  lead: { label: 'Lead time', value: 'Ready stock 7–10 days; private label 2–4 weeks' },
};

// Questions every buyer asks, worded once. `what` is the product in lower case ("cumin seeds").
export const commonFaqs = (what, { steam = true } = {}) => [
  q(`What is the minimum order for ${what}?`, `1 MT per product for bulk ${what}, or one 20 ft mixed container if you want ${what} together with other spices, rice, pulses or groceries in smaller quantities.`),
  q(`Which price terms do you quote for ${what}?`, 'FOB Nhava Sheva (Mumbai), in US dollars. CFR or CIF to your port is available on request, subject to final confirmation. A written quote reaches you within 24 hours of a complete enquiry: product, grade, packing, quantity and destination port.'),
  q('What payment terms do you accept?', '50% advance and the balance against a scan copy of the Bill of Lading, or a 100% irrevocable LC at sight from a first-class bank. These are the terms for every buyer; we do not work on open account, DA or credit.'),
  q(`Can I get a sample of ${what} before ordering?`, 'Yes. We courier a sample of the grade you would receive, with its specification sheet, so you can test it before you confirm the order.'),
  q('Which documents come with the shipment?', 'Commercial invoice, packing list, bill of lading and certificate of origin, plus phytosanitary, fumigation and analysis certificates where the product or your market needs them.'),
  ...(steam ? [q(`Do you offer steam-sterilised ${what}?`, 'Yes. Steam sterilisation lowers microbial counts without chemicals and is usually asked for by buyers in the USA, the EU, the UK, Australia and New Zealand, and by makers of seasonings and ready-to-eat food.')] : []),
  q(`How long does it take to ship ${what} from Mumbai?`, `Ready stock usually sails from Nhava Sheva in 7 to 10 working days from order confirmation; private label takes 2 to 4 weeks. Vessel schedules can affect the date. Sea transit then takes roughly 5–10 days to the Gulf, 18–25 days to Europe and 25–35 days to the US East Coast.`),
];

export const whyUs = (what) => ({
  title: `Why buy ${what} from Sunita Agri Exports`,
  list: [
    `Exporting from Mumbai since ${since}, as a Govt. recognised Star Export House registered with the Spices Board, APEDA and FSSAI.`,
    'One team answers for quality, timing and documents: you deal with us directly, not with a chain of agents.',
    'A sample from the lot you will receive, a specification sheet on every product and a certificate of analysis with every shipment.',
    'Bulk bags or retail packs under your own brand, alone or in one mixed container with rice, pulses and groceries.',
    'Written FOB quotes in US dollars within 24 hours, CFR or CIF on request, and shipments to 40+ countries.',
  ],
});
