// Buyer checklists for the "best / top exporter" searches. They explain how to judge a supplier and state our own
// facts; they do not rank us or anyone else.
import { COMPANY } from '@/config/site';
import { q, FACTS, commonFaqs } from './common.js';

const CHECKS = {
  title: 'Checks to make with any exporter',
  list: [
    'Ask for the Importer Exporter Code and the registrations that apply to your food (Spices Board, APEDA, FSSAI), and verify them with the issuing body.',
    'Ask for a written specification for each product: grade, moisture, admixture or broken, packing and shelf life.',
    'Ask for a sample from the grade you will be shipped, and a certificate of analysis per lot.',
    'Compare quotes on the same basis: Incoterm, port, packing, quantity and validity date.',
    'Confirm the payment terms, the lead time and which documents will come with the shipment before you pay an advance.',
  ],
};

const OURS = {
  title: 'How Sunita Agri Exports answers those checks',
  list: [
    `Exporting from Mumbai since ${COMPANY.foundingYear}, as a Govt. recognised Star Export House registered with the Spices Board, APEDA and FSSAI.`,
    'Specification sheet for each catalogue product, and a sample before you confirm.',
    'FOB, CFR or CIF quote in writing within 24 hours of a complete enquiry.',
    'Minimum 1 MT per product, or one mixed 20 ft container.',
    'Ready stock ships in 7 to 10 working days; private label takes 2 to 4 weeks.',
  ],
};

const guide = ({ slug, category, crumb, metaTitle, description, h1, lead, keywords, what, intro, extra, slugs, faqs }) => ({
  slug, category, crumb, metaTitle, description, keywords, h1, lead,
  eyebrow: 'Buyer guide',
  image: '/images/scenes/ship-aerial.webp',
  imageAlt: 'Container ship carrying Indian food exports',
  quote: what,
  facts: [FACTS.moq(), FACTS.lead, FACTS.since, FACTS.quote, FACTS.terms, FACTS.port],
  sections: [{ title: intro[0], paras: [intro[1]] }, CHECKS, extra, OURS],
  table: { title: 'Products buyers ask about', groups: [{ title: 'Popular lines', slugs }] },
  featured: slugs.slice(0, 4),
  guides: ['export-documents-for-indian-food-imports', 'fob-cfr-cif-explained-for-food-buyers', 'mixed-container-checklist-for-importers'],
  related: [
    { href: '/indian-spices-exporter/', label: 'Indian spices exporter' },
    { href: '/indian-grocery-exporter/', label: 'Indian grocery exporter' },
    { href: '/mixed-container/', label: 'Mixed container' },
  ],
  faqs: [...faqs, ...commonFaqs(what, { steam: false })],
});

export const GUIDE_PAGES = [
  guide({
    slug: 'best-indian-spices-exporter', category: 'indian-spices', crumb: 'Choosing a spices exporter',
    metaTitle: 'Best Indian Spices Exporter: How to Choose One',
    description: 'How to find the best Indian spices exporter for your market: registrations, specifications, lab testing, samples and terms to check before you order.',
    h1: 'How to choose the best Indian spices exporter',
    lead: 'No single exporter is best for every buyer. The right one can prove its registrations, meet your specification and ship your quantity on time.',
    keywords: ['best Indian spices exporter', 'how to choose a spice exporter in India', 'reliable spice supplier India'],
    what: 'Indian spices',
    intro: ['What "best" means for a spice buyer', 'A retailer in the EU needs residue and microbial control. A wholesaler in the Gulf may care most about colour, cleanliness and a mixed load. Start from your own specification and market rules, then judge exporters against them.'],
    extra: { title: 'Spice-specific points', list: ['Ask which residue limits the testing covers and whether your market limits are included.', 'For chilli and turmeric, ask for colour or pungency values and curcumin content.', 'Ask whether steam sterilisation is available if your market expects low microbial counts.'] },
    slugs: ['cumin-seeds', 'turmeric-powder', 'black-pepper', 'coriander-seeds', 'green-cardamom', 'teja-chilli'],
    faqs: [q('Who is the best spices exporter in India?', 'It depends on your product, market and quantity. Compare verified registrations, written specifications, samples, lab reports and quotes on the same terms.')],
  }),
  guide({
    slug: 'top-indian-food-exporters', category: 'indian-spices', crumb: 'Choosing a food exporter',
    metaTitle: 'Top Indian Food Exporters: What to Compare',
    description: 'Comparing top Indian food exporters? See what separates manufacturers, merchant exporters and consolidators, and what to verify before ordering.',
    h1: 'Top Indian food exporters: what to compare',
    lead: 'Exporters differ in what they make, what they source and how small an order they will take. Compare those first, then price.',
    keywords: ['top Indian food exporters', 'Indian food export company', 'compare Indian food suppliers'],
    what: 'Indian food products',
    intro: ['Three kinds of food exporter', 'A manufacturer processes its own lines and suits large repeat volumes of them. A merchant exporter sources from several makers and offers a wider list. A consolidator builds mixed containers of many small quantities. Some firms, ours included, do more than one.'],
    extra: { title: 'Questions that separate them', list: ['Which products do you process yourselves, and which do you source?', 'What is the smallest quantity of one item you will load?', 'Can you label in my language and under my brand?'] },
    slugs: ['1121-basmati-rice', 'cumin-seeds', 'hulled-white-sesame', 'kabuli-chickpeas', 'turmeric-powder', 'sona-masuri-rice'],
    faqs: [q('How do I compare Indian food exporters?', 'Ask each the same questions: registrations, what they make and what they source, minimum quantity, lead time, documents and price basis.')],
  }),
  guide({
    slug: 'best-indian-grocery-exporter', category: 'foodstuff-fmcg', crumb: 'Choosing a grocery exporter',
    metaTitle: 'Best Indian Grocery Exporter: Buyer Checklist',
    description: 'Looking for the best Indian grocery exporter? Check assortment, remaining shelf life, labelling, stowage and documents before you place an order.',
    h1: 'How to choose an Indian grocery exporter',
    lead: 'A grocery order has hundreds of lines. What matters is the right assortment, enough shelf life on arrival and paperwork that clears customs.',
    keywords: ['best Indian grocery exporter', 'Indian grocery supplier checklist', 'Indian FMCG exporter for distributors'],
    what: 'Indian groceries',
    intro: ['What to settle before the first order', 'Send your list with pack sizes and quantities. Ask what is available, the case configuration of each line and the manufacturing dates the goods will carry.'],
    extra: { title: 'Grocery-specific points', list: ['Agree the minimum remaining shelf life at loading for each category.', 'Confirm ingredient and nutrition labelling for your country, and who applies stickers.', 'Ask for a carton-wise packing list and a loading plan for mixed containers.'] },
    slugs: ['1121-basmati-rice', 'turmeric-powder', 'garam-masala', 'chana-dal', 'jaggery-powder', 'wheat-flour'],
    faqs: [q('What makes a good Indian grocery exporter?', 'Accurate availability, fresh stock with agreed shelf life, correct labels, careful mixed-container loading and complete documents.')],
  }),
  guide({
    slug: 'mixed-container-supplier-india', category: 'indian-spices', crumb: 'Mixed container supplier',
    metaTitle: 'Mixed Container Supplier in India: Buyer Guide',
    description: 'Choosing a mixed container supplier in India: how one 20 ft load combines spices, rice, pulses and groceries, and what to confirm before loading.',
    h1: 'Choosing a mixed container supplier in India',
    lead: 'One 20 ft container can carry spices, rice, pulses, flour and groceries together. A good supplier plans the weight, the stowage and the documents.',
    keywords: ['best mixed container supplier India', 'consolidated container supplier India', 'mixed food container from India'],
    what: 'a mixed container',
    intro: ['When a mixed container makes sense', 'It suits distributors, retailers and new importers who need many lines in smaller quantities and want one supplier, one shipment and one set of documents.'],
    extra: { title: 'Points to confirm before loading', list: ['Keep strong-smelling spices away from flour, tea and other odour-sensitive goods.', 'Check which lines need a phytosanitary or health certificate at destination.', 'Ask for the gross weight plan so heavy bags and light cartons fill the box well.'] },
    slugs: ['cumin-seeds', 'sona-masuri-rice', 'chana-dal', 'wheat-flour', 'turmeric-powder', 'jaggery-powder'],
    faqs: [q('Can one container carry different food products?', 'Yes. We combine spices, rice, pulses, flour and packaged groceries in one 20 ft container, subject to stowage and destination rules.')],
  }),
];
