// "Exporter in India" pages for spices: the main spices page and one page per top-searched spice.
// Specifications are typical trade values, confirmed per contract and lot (see the product pages for each sheet).
import { COMPANY } from '@/config/site';
import { FACTS, q, commonFaqs, whyUs } from './common.js';

const SPICE_RELATED = ['indian-spices-exporter', 'cumin-seeds-exporter-in-india', 'turmeric-exporter-in-india', 'red-chilli-exporter-in-india', 'coriander-seeds-exporter-in-india', 'cardamom-exporter-in-india', 'black-pepper-exporter-in-india', 'fennel-seeds-exporter-in-india', 'indian-masala-exporter'];
const others = (slug) => SPICE_RELATED.filter((s) => s !== slug);

export const SPICE_PAGES = [
  {
    slug: 'indian-spices-exporter',
    units: ['unjha', 'guntur', 'nizamabad'],
    categoryPage: true,
    category: 'indian-spices',
    crumb: 'Indian spices exporter',
    metaTitle: 'Spices Exporter & Supplier in Mumbai, India',
    description: `Indian spices exporter since ${COMPANY.foundingYear}: cumin, turmeric, chilli, coriander, cardamom, pepper and masalas. Bulk or private label, steam-sterilised, FOB/CIF Mumbai.`,
    keywords: ['spices exporter in India', 'Indian spices exporter', 'spice supplier in India', 'Indian spice exporters', 'bulk spices supplier India', 'whole spices exporter in India', 'spice powder exporter in India', 'private label spices India', 'spices exporters in India', 'Indian spices suppliers'],
    eyebrow: 'Indian spice export · Mumbai',
    h1: 'Indian spices exporter — whole, ground and blended',
    lead: 'Cumin, turmeric, chilli, coriander, cardamom, pepper and masalas sourced from India’s growing belts, graded to your specification and shipped from Mumbai.',
    image: '/images/scenes/sacks-spices.webp',
    imageAlt: 'Sacks of Indian spices',
    quote: 'Indian spices',
    facts: [{ label: 'Range', value: '50+ spice products' }, FACTS.moq(), FACTS.terms, FACTS.port, FACTS.lead, FACTS.since],
    sections: [
      {
        title: 'Spices exporter in India, sourcing from the growing belts',
        paras: [
          `Sunita Agri Exports is a Mumbai-based spices exporter and Govt. recognised Star Export House. Since ${COMPANY.foundingYear} we have shipped Indian spices to importers, repackers, food manufacturers and distributors in 40+ countries. Each spice is bought where it grows best: cumin and fennel from the Unjha belt of Gujarat and Rajasthan, turmeric from Erode, Sangli and Nizamabad, chilli from Guntur and Byadgi, coriander from Rajasthan and Madhya Pradesh, and black pepper and cardamom from Kerala and Karnataka.`,
          'The range covers more than 50 spice products: whole spices and chillies, spice powders, blended masalas, cut and flaked spices, plus dehydrated onion and garlic and Ayurvedic herbs. You can buy in bulk bags for grinding and manufacturing, in retail packs under your own brand, or as part of one mixed container with rice, pulses and groceries.',
        ],
      },
      {
        title: 'How buying works: grades, packing, minimums and terms',
        paras: [
          'Importers, wholesalers and food manufacturers who buy spices from India in bulk usually ask three things first: which grade, how it is packed and what the minimum is. Here is how wholesale spice orders work with us.',
          'Grades differ by spice and by market. Cumin is sold from 99% Singapore grade to 99.9% Sortex-cleaned; coriander by colour (Eagle, Scooter, Parrot); chilli by colour value (ASTA) and pungency (SHU); turmeric by curcumin; cardamom by pod size; black pepper by bulk density. Tell us how you use the spice and where it is going, and we suggest the grade and send a sample of it before you order.',
          'Bulk spices are packed in 25 kg or 50 kg PP or paper bags with food-grade liners. Retail packs run from 50 g to 5 kg in pouches, jars and cartons, with your artwork and your country’s labelling rules. The minimum is 1 MT per bulk spice, or one 20 ft mixed container for many products in smaller quantities.',
          'Quotes are in US dollars, FOB Nhava Sheva or CFR / CIF to your port, and reach you in writing within 24 hours of a complete enquiry. Typical lead time is 7 to 10 working days for ready stock and 2 to 4 weeks for private label, from confirmation to sailing.',
        ],
      },
      {
        title: 'Spice crops and seasons',
        paras: [
          'Spice prices and quality move with the harvest, so timing matters. As a rough guide, new-crop cumin and coriander reach the market from February to April, turmeric and Guntur chilli from about February, Malabar pepper from about January, and green cardamom through the autumn and winter. Many buyers book part of their yearly need soon after harvest, when colour and choice are best.',
        ],
      },
      {
        title: 'Indian spices for the Gulf, the USA, the UK and Europe',
        paras: [
          'The Gulf is our largest market: whole green cardamom, black pepper, cumin, coriander, turmeric and Kashmiri chilli in large volumes, on short sea routes from Mumbai, with Arabic/English labelling and the certificates GCC customs asks for.',
          'For the USA, the EU, the UK, Australia and New Zealand the limits on microbiology and pesticide residues are stricter. We arrange steam sterilisation and third-party testing against your market’s limits, and share the reports before the container sails.',
        ],
      },
      whyUs('Indian spices'),
    ],
    table: {
      title: 'Indian spices we export: grades and packing',
      lead: 'Each spice links to its own page with the full specification sheet.',
      groups: [
        { title: 'Whole spices and chillies', category: 'indian-spices', subcategory: 'whole-spices' },
        { title: 'Spice powders', category: 'indian-spices', subcategory: 'spice-powders', match: (p) => p.hsCode !== '0910.91' },
        { title: 'Blended masalas', category: 'indian-spices', match: (p) => p.hsCode === '0910.91' },
      ],
      note: 'Steam sterilisation is available on every spice above. Typical values, confirmed per contract and lot.',
    },
    featured: ['turmeric-powder', 'red-chilli-powder', 'cumin-seeds', 'coriander-seeds', 'green-cardamom', 'black-pepper', 'garam-masala', 'guntur-chilli'],
    featuredTitle: 'Best-selling spices',
    guides: ['how-to-choose-an-indian-spices-exporter', 'top-spices-exported-from-india', 'indian-spice-harvest-calendar', 'steam-sterilised-spices-explained', 'pesticide-residues-and-eu-mrls-for-spices', 'how-to-evaluate-a-spice-sample'],
    related: [...others('indian-spices-exporter'), 'top-spices-exporters-in-india', 'best-indian-spices-exporter', 'top-indian-food-exporters', 'best-indian-grocery-exporter', 'mixed-container-supplier-india'],
    faqTitle: 'Buying Indian spices',
    faqs: [
      q('How many tonnes of spices can you supply in a month?', 'Over 200 metric tons a month across our spice range, including red chilli, turmeric, coriander, cumin, fennel, fenugreek, black cumin, nutmeg, green and black cardamom, dry ginger and tamarind. Availability of a single spice depends on the season.'),
      q('Who do you supply spices to?', 'Importers and distributors, supermarkets and retailers, food manufacturers, and repackers and private label brands. Bulk goes in 25 or 50 kg bags; retail goes in pouches or jars.'),
      q('What checks can a spice order include?', 'Machine and Sortex cleaning for whole seeds, steam sterilisation on request, and a third-party lab report for the lot. Organic lots are sourced from a certified supplier.'),
      q('Are you a spices exporter in Mumbai?', 'Yes. Sunita Agri Exports is a Mumbai-based spices exporter and manufacturer. We ship from Nhava Sheva (JNPT) to importers and distributors, including in the UAE, UK and USA.'),
      q('Which Indian spices do you export?', 'Turmeric, red chilli, Kashmiri chilli, cumin, coriander, fennel, fenugreek, mustard, ajwain, green and black cardamom, black pepper, cloves, cinnamon, bay leaf, ginger, nutmeg, star anise and blended masalas, among 50+ spice products. Each has its own page with grades and a specification sheet.'),
      q('Can you supply spices under my brand?', 'Yes. We pack spices in retail pouches, jars and bulk bags under your private label, with your design and your country’s labelling rules. Pouches run from 50 g to 5 kg.'),
      q('Are you registered with the Spices Board of India?', 'Yes. We are a Spices Board registered exporter and also hold FSSAI, APEDA, ISO 22000, ISO 9001 and Kosher certificates and One Star Export House status. The certificates can be downloaded on our certifications page.'),
      q('Do you share lab reports?', 'Yes. A certificate of analysis comes with every lot, and third-party reports for moisture, colour, curcumin or volatile oil, pesticide residues, aflatoxin, heavy metals and microbiology are arranged when your market asks for them.'),
      q('Can spices ship together with rice, pulses and groceries?', 'Yes. Mixed containers are our speciality: bulk spices, rice, pulses and packaged goods in one 20 ft or 40 ft container, with one invoice, one packing list and one bill of lading.'),
      q('When is the best time to buy Indian spices?', 'Roughly, new-crop cumin and coriander arrive from February to April, turmeric and Guntur chilli from about February, and pepper from about January. Prices and quality are usually best soon after harvest.'),
      ...commonFaqs('spices'),
    ],
  },

  {
    slug: 'cumin-seeds-exporter-in-india',
    units: 'unjha',
    category: 'indian-spices',
    crumb: 'Cumin seeds exporter',
    metaTitle: 'Cumin Seeds Exporter, Supplier & Manufacturer in India',
    description: 'Cumin seeds (jeera) exporters in India: Singapore 99%, Europe 99.5% and Sortex 99.9% grades from Unjha, plus cumin powder. Samples, steam sterilisation, FOB/CIF.',
    keywords: ['cumin seeds exporter in India', 'cumin seeds supplier in India', 'jeera exporter India', 'Indian cumin exporters', 'Unjha cumin supplier', 'cumin seeds 99.5 Europe grade', 'Sortex cumin seeds', 'cumin powder exporter India', 'cumin seeds exporters in India', 'cumin seeds suppliers in India'],
    eyebrow: 'Cumin · jeera · Unjha',
    h1: 'Cumin seeds exporter in India',
    lead: 'Whole cumin from the Unjha belt of Gujarat and from Rajasthan — machine-cleaned and graded from 99% Singapore to 99.9% Sortex — plus cumin powder, in bulk or under your brand.',
    image: '/images/catalog/cumin-seeds.webp',
    imageAlt: 'Indian cumin seeds',
    quote: 'Cumin seeds',
    facts: [{ label: 'Grades', value: '99%, 99.5%, 99.9% Sortex' }, { label: 'HS code', value: '0909.31 (whole), 0909.32 (ground)' }, { label: 'Origin', value: 'Gujarat (Unjha) and Rajasthan' }, { label: 'New crop', value: 'February–April' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Indian cumin, bought where it is traded',
        paras: [
          'India grows most of the world’s cumin, in north Gujarat and western Rajasthan, and the crop is traded at Unjha, the largest seed-spice market in the world. We buy there and from the growing districts around it, then clean and grade the seed to the purity your market needs.',
          'Cumin (jeera, Cuminum cyminum) is sold whole to packers and seasoning makers, and as powder for grinders who prefer not to mill themselves. We supply both, along with shahi jeera (black cumin) on request.',
        ],
      },
      {
        title: 'Cumin grades: which one to buy',
        list: [
          'Singapore grade (about 99% purity): machine-cleaned seed for grinders and for markets that clean or mill again. Best value per tonne.',
          'Europe grade (about 99.5% purity): fewer stems and less dust, for whole-seed packers and stricter foreign-matter limits.',
          'Sortex cleaned (99.9% purity): colour-sorted seed for premium retail packs, the EU and the USA.',
          'Cumin powder: ground from cleaned seed to your mesh size, with volatile oil and microbiology tested per lot.',
        ],
        paras: ['Alongside purity, a good contract states moisture (usually max 8–9%), volatile oil (often min 2.0% v/w), total and acid-insoluble ash, and the pesticide and microbiology limits of your country.'],
      },
      {
        title: 'When to buy Indian cumin',
        paras: [
          'Cumin is sown in winter and new crop reaches Unjha from February to April, when the choice of colour and boldness is widest. Prices move with the size of the crop, the weather during harvest and demand from large buyers, so many importers book part of their yearly need soon after harvest and the rest through the season.',
        ],
      },
      {
        title: 'Testing, steam sterilisation and documents',
        paras: [
          'Every lot is sampled before you confirm and tested for moisture, volatile oil, ash, pesticide residues and microbiology against the limits of your market. Steam sterilisation is available for seasonings and ready-to-eat food. The container ships with a certificate of analysis, phytosanitary and origin certificates and the usual commercial documents.',
        ],
      },
      whyUs('cumin seeds'),
    ],
    table: { title: 'Cumin products and specifications', groups: [{ title: 'Cumin', slugs: ['cumin-seeds', 'cumin-powder', 'shahi-jeera', 'nigella-seeds'] }] },
    featured: ['cumin-seeds', 'cumin-powder', 'shahi-jeera', 'fennel-seeds'],
    guides: ['cumin-seed-grades-singapore-europe-sortex', 'cumin-prices-what-moves-them', 'indian-spice-harvest-calendar', 'how-to-evaluate-a-spice-sample'],
    related: [...others('cumin-seeds-exporter-in-india'), 'top-cumin-seeds-exporters-in-india'],
    faqs: [
      q('Which cumin grade should I buy?', 'Grinders usually buy Singapore grade (99%), whole-seed packers buy Europe grade (99.5%) and premium retail or EU buyers buy Sortex-cleaned 99.9%. Tell us your use and market and we suggest the grade.'),
      q('Where does your cumin come from?', 'From north Gujarat and western Rajasthan, traded at Unjha in Gujarat, the largest seed-spice market in the world.'),
      q('When does new-crop cumin arrive?', 'From February to April. Colour and choice are usually best soon after harvest.'),
      q('Do you supply cumin powder?', 'Yes, ground from cleaned seed to your mesh size, in 25 kg bags or retail packs, with steam sterilisation on request.'),
      ...commonFaqs('cumin seeds'),
    ],
  },

  {
    slug: 'turmeric-exporter-in-india',
    units: 'nizamabad',
    category: 'indian-spices',
    crumb: 'Turmeric exporter',
    metaTitle: 'Turmeric Powder Exporter & Manufacturer in India',
    description: 'Turmeric exporters in India: fingers and powder from Erode, Sangli, Nizamabad and Rajapuri, tested for curcumin and lead. Bulk or private label, FOB/CIF Mumbai.',
    keywords: ['turmeric exporter in India', 'turmeric powder exporter in India', 'turmeric fingers supplier India', 'haldi exporter', 'Erode turmeric exporter', 'Nizamabad turmeric', 'high curcumin turmeric India', 'turmeric supplier in India', 'turmeric exporters in India', 'turmeric suppliers in India'],
    eyebrow: 'Turmeric · haldi',
    h1: 'Turmeric exporter in India — fingers, powder and cut',
    lead: 'Polished and unpolished turmeric fingers, cut turmeric and turmeric powder from India’s main origins, tested for curcumin, lead and residues.',
    image: '/images/catalog/turmeric-powder.webp',
    imageAlt: 'Indian turmeric powder',
    quote: 'Turmeric',
    facts: [{ label: 'Forms', value: 'Fingers, bulbs, cut, powder' }, { label: 'Curcumin', value: 'About 2–5%, by origin' }, { label: 'HS code', value: '0910.30' }, { label: 'Origins', value: 'Erode, Sangli, Nizamabad, Rajapuri' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'India, the home of turmeric',
        paras: [
          'India grows and exports more turmeric than any other country. We supply it from the main trading origins: Erode and Salem in Tamil Nadu, Sangli and the Rajapuri crop in Maharashtra, and Nizamabad in Telangana. Each origin has its own colour, size and curcumin level, so the origin you choose depends on what you make.',
          'Fingers are boiled, dried and polished (or left unpolished for clean-label lines), then graded for size and colour. Powder is ground from selected fingers to your mesh size; cut turmeric suits tea blends and extraction.',
        ],
      },
      {
        title: 'Curcumin, colour and what to specify',
        list: [
          'Curcumin: usually about 2% to 5% depending on origin. Grinders and colour buyers look for higher curcumin; whole-finger packers look at size and polish.',
          'Moisture: typically max 10% for fingers and lower for powder.',
          'Lead and other heavy metals: tested per lot, to rule out added colours.',
          'Pesticide residues, aflatoxin and microbiology: tested against your market’s limits; steam sterilisation on request.',
        ],
      },
      {
        title: 'Fingers or powder?',
        paras: [
          'Buy fingers if you grind yourself or sell whole turmeric: you control the mill, the mesh and the blend, and fingers keep longer. Buy powder if you pack for retail or use turmeric as an ingredient and want a ready, tested product. Many buyers take both in the same container.',
        ],
      },
      {
        title: 'Harvest and buying season',
        paras: [
          'Turmeric is harvested from about January to April and processed over the following months, so new-crop fingers reach the market from about February. Prices follow the size of the crop and stock carried over from last year.',
        ],
      },
      whyUs('turmeric'),
    ],
    table: { title: 'Turmeric products and specifications', groups: [{ title: 'Turmeric', slugs: ['turmeric-fingers', 'turmeric-powder', 'cut-turmeric', 'curcumin-extract', 'wild-turmeric', 'black-turmeric'] }] },
    featured: ['turmeric-fingers', 'turmeric-powder', 'cut-turmeric', 'curcumin-extract'],
    guides: ['turmeric-powder-vs-fingers-for-importers', 'turmeric-curcumin-what-buyers-check', 'steam-sterilised-spices-explained', 'pesticide-residues-and-eu-mrls-for-spices'],
    related: [...others('turmeric-exporter-in-india'), 'top-turmeric-exporters-in-india'],
    faqs: [
      q('What curcumin level does Indian turmeric have?', 'Usually about 2% to 5%, depending on origin and crop. Tell us the minimum you need and we offer the origin and lot that meets it, with a test report.'),
      q('Do you test turmeric for lead?', 'Yes. Lead and other heavy metals are tested per lot, along with pesticide residues, aflatoxin and microbiology for your market.'),
      q('Polished or unpolished turmeric fingers?', 'Polished fingers look brighter and are the usual trade form. Unpolished fingers suit clean-label and organic lines. Both are available.'),
      q('Can you supply turmeric powder under my brand?', 'Yes, in pouches, jars or cartons with your artwork, or in 25 kg bags for repacking.'),
      ...commonFaqs('turmeric'),
    ],
  },

  {
    slug: 'red-chilli-exporter-in-india',
    units: 'guntur',
    category: 'indian-spices',
    crumb: 'Red chilli exporter',
    metaTitle: 'Red Chilli Exporter & Manufacturer in India',
    description: 'Red chilli exporters in India: Guntur S4/334, Teja, Byadgi and Kashmiri, whole, crushed and powder, graded by ASTA colour and SHU heat. FOB/CIF Mumbai.',
    keywords: ['red chilli exporter in India', 'dry red chilli supplier India', 'Guntur chilli exporter', 'Teja chilli exporter', 'Byadgi chilli supplier', 'red chilli powder exporter in India', 'Kashmiri chilli exporter', 'chilli flakes exporter India', 'red chilli exporters in India', 'red chilli suppliers in India'],
    eyebrow: 'Dried chillies · Guntur · Byadgi',
    h1: 'Red chilli exporter in India — whole, crushed and powder',
    lead: 'Guntur, Teja, Byadgi and Kashmiri chillies, with and without stem, plus chilli flakes and red chilli powder — graded for colour (ASTA) and heat (SHU).',
    image: '/images/scenes/chilli-drying.webp',
    imageAlt: 'Red chillies drying in the sun',
    quote: 'Red chilli',
    facts: [{ label: 'Varieties', value: 'S4/334, Teja, Byadgi, Kashmiri' }, { label: 'Graded by', value: 'ASTA colour, SHU heat' }, { label: 'HS code', value: '0904.21 / 0904.22' }, { label: 'New crop', value: 'From about February' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Indian dried chillies, by variety',
        paras: [
          'India is the world’s largest producer and exporter of dried chilli, and Guntur in Andhra Pradesh is its biggest market. The variety you choose decides colour, heat and price, so we start every enquiry with how you use the chilli.',
        ],
        list: [
          'Guntur S4 / 334 / Sannam: medium heat and good red colour, the most traded Indian chilli.',
          'Teja (S17): very hot, bright red; used for heat in sauces, seasonings and extracts.',
          'Byadgi: deep red with low heat, valued for colour in masalas and oleoresin.',
          'Kashmiri type: mild with rich colour, used in curries and tandoori blends.',
        ],
      },
      {
        title: 'Colour, heat and safety tests',
        paras: [
          'Chilli is bought on colour value (ASTA units), pungency (Scoville heat units, SHU), moisture, broken pods and foreign matter. Because chilli has a history of illegal dyes and high aflatoxin in the trade, we test lots for Sudan dyes, aflatoxin and pesticide residues against your market’s limits and share the reports before shipment.',
        ],
      },
      {
        title: 'Whole, stemless, crushed or powder',
        paras: [
          'Whole chillies ship with or without stem in pressed bales or bags. Crushed chilli and flakes are cut to the size you specify, with or without seeds. Red chilli powder is ground to your mesh and heat, and can be blended from several varieties to hold colour and heat steady from lot to lot.',
        ],
      },
      whyUs('red chilli'),
    ],
    table: { title: 'Chilli products and specifications', groups: [{ title: 'Chilli', slugs: ['guntur-chilli', 'teja-chilli', 'byadgi-chilli', 'kashmiri-chilli', 'wrinkled-273-chilli', 'resham-patti-chilli', 'red-chilli-powder', 'red-chilli-flakes', 'chilli-seeds'] }] },
    featured: ['guntur-chilli', 'teja-chilli', 'byadgi-chilli', 'red-chilli-powder'],
    guides: ['red-chilli-powder-asta-shu-sudan-dye', 'indian-chilli-varieties-guide', 'steam-sterilised-spices-explained', 'pesticide-residues-and-eu-mrls-for-spices'],
    related: [...others('red-chilli-exporter-in-india'), 'top-red-chilli-exporters-in-india'],
    faqs: [
      q('Which Indian chilli is the hottest?', 'Of the main trade varieties, Teja (S17) is the hottest. Guntur S4/334 is medium, while Byadgi and Kashmiri types are mild and bought mainly for colour.'),
      q('Do you test chilli for Sudan dye and aflatoxin?', 'Yes. Lots are tested for Sudan dyes, aflatoxin and pesticide residues against your market’s limits, and the reports are shared before shipment.'),
      q('Can you match a colour and heat specification?', 'Yes. Give us the ASTA and SHU range you need; we choose the variety or blend and confirm with a sample.'),
      q('Do you supply stemless chilli?', 'Yes, most varieties are available with stem or stemless.'),
      ...commonFaqs('red chilli'),
    ],
  },

  {
    slug: 'coriander-seeds-exporter-in-india',
    units: 'unjha',
    category: 'indian-spices',
    crumb: 'Coriander seeds exporter',
    metaTitle: 'Coriander Seeds Exporter, Supplier & Manufacturer in India',
    description: 'Coriander seeds (dhania) exporter in India: Eagle, Scooter and Parrot grades, splits and powder from Rajasthan and Madhya Pradesh. Samples, FOB/CIF Mumbai.',
    keywords: ['coriander seeds exporter in India', 'coriander seeds supplier in India', 'dhania exporter India', 'Eagle coriander seeds', 'Scooter coriander', 'coriander powder exporter India', 'coriander splits supplier', 'Indian coriander exporters'],
    eyebrow: 'Coriander · dhania',
    h1: 'Coriander seeds exporter in India',
    lead: 'Whole coriander graded by colour — Eagle, Scooter and Parrot — plus coriander splits and powder, from Rajasthan, Madhya Pradesh and Gujarat.',
    image: '/images/catalog/coriander-seeds.webp',
    imageAlt: 'Indian coriander seeds',
    quote: 'Coriander seeds',
    facts: [{ label: 'Grades', value: 'Eagle, Scooter, Parrot, Badami' }, { label: 'HS code', value: '0909.21 / 0909.22' }, { label: 'Origin', value: 'Rajasthan, MP, Gujarat' }, { label: 'New crop', value: 'March–April' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Indian coriander, graded by colour',
        paras: [
          'Indian coriander (Coriandrum sativum) grows mainly in Rajasthan, Madhya Pradesh and Gujarat. It is graded by colour and cleaning: the greener and brighter the seed, the higher the grade and price.',
        ],
        list: [
          'Eagle: the greenest, brightest seed, for whole-seed retail packs.',
          'Scooter: slightly less green, widely used by grinders.',
          'Single and double Parrot: machine-cleaned trade grades.',
          'Badami: brownish seed, economical for grinding.',
        ],
      },
      {
        title: 'Splits and powder',
        paras: [
          'Coriander splits (dhania dal) are used in mukhwas, snacks and grinding. Coriander powder is milled to your mesh size and tested for volatile oil, moisture and microbiology, with steam sterilisation on request.',
        ],
      },
      {
        title: 'Season and testing',
        paras: [
          'New crop arrives in March and April. Each lot is checked for moisture, purity, split percentage and volatile oil, and tested for pesticide residues against your market, including EU MRLs.',
        ],
      },
      whyUs('coriander seeds'),
    ],
    table: { title: 'Coriander products and specifications', groups: [{ title: 'Coriander', slugs: ['coriander-seeds', 'coriander-powder', 'celery-seeds', 'dill-seeds'] }] },
    featured: ['coriander-seeds', 'coriander-powder', 'cumin-seeds', 'fennel-seeds'],
    guides: ['coriander-seed-grades-eagle-scooter-parrot', 'indian-spice-harvest-calendar', 'how-to-evaluate-a-spice-sample'],
    related: others('coriander-seeds-exporter-in-india'),
    faqs: [
      q('What is the difference between Eagle and Scooter coriander?', 'Eagle is the greenest, brightest seed, preferred for whole-seed retail. Scooter is slightly less green and widely used by grinders. Both are machine-cleaned.'),
      q('Do you supply coriander splits?', 'Yes, coriander dal (splits) for mukhwas, snacks and grinding, in 25 kg bags.'),
      q('When is new-crop coriander available?', 'In March and April.'),
      ...commonFaqs('coriander seeds'),
    ],
  },

  {
    slug: 'cardamom-exporter-in-india',
    category: 'indian-spices',
    crumb: 'Cardamom exporter',
    metaTitle: 'Cardamom Exporter & Supplier in India: Green & Black',
    description: 'Green cardamom exporter in India from Kerala, graded 6 mm to 8 mm+ bold, plus black cardamom from Sikkim. For the Gulf, Europe and Asia. FOB/CIF Mumbai.',
    keywords: ['cardamom exporter in India', 'green cardamom supplier India', 'elaichi exporter', 'Kerala cardamom exporter', 'cardamom 8mm bold', 'black cardamom exporter India', 'Indian cardamom exporters', 'cardamom supplier to Saudi Arabia'],
    eyebrow: 'Green cardamom · Kerala',
    h1: 'Cardamom exporter in India — green and black',
    lead: 'Kerala green cardamom graded by pod size and colour, and smoky black cardamom from the eastern Himalaya, for the Gulf, Europe and Asia.',
    image: '/images/catalog/green-cardamom.webp',
    imageAlt: 'Indian green cardamom pods',
    quote: 'Green cardamom',
    facts: [{ label: 'Sizes', value: '6–7 mm, 7–8 mm, 8 mm+ bold' }, { label: 'HS code', value: '0908.31' }, { label: 'Origin', value: 'Kerala (Idukki), Tamil Nadu, Karnataka' }, { label: 'Harvest', value: 'About August–February' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Green cardamom from the Cardamom Hills',
        paras: [
          'Indian green cardamom (Elettaria cardamomum) grows in the hills of Idukki in Kerala and in neighbouring Tamil Nadu and Karnataka. It is picked by hand over several rounds through the season, dried, and graded by size, colour and the share of open or split pods.',
        ],
        list: [
          '8 mm and above (bold): the premium grade for the Gulf, where cardamom goes into coffee and rice.',
          '7–8 mm: a widely traded grade for retail packing.',
          '6–7 mm: economical pods for grinding and blends.',
          'Seeds and powder: for food manufacturers and masala makers.',
        ],
      },
      {
        title: 'Colour and freshness',
        paras: [
          'Buyers in the Middle East pay for deep green colour and a strong aroma, so we pack bold cardamom in lined bags or cartons that protect colour, and offer the newest available crop. We test for moisture, pesticide residues and, where needed, colour additives.',
        ],
      },
      {
        title: 'Black cardamom',
        paras: [
          'Black (large) cardamom from Sikkim and Darjeeling is dried over fire, which gives its smoky taste. It is used in garam masala, biryani and meat dishes, and we ship it whole in bags or cartons.',
        ],
      },
      whyUs('cardamom'),
    ],
    table: { title: 'Cardamom products and specifications', groups: [{ title: 'Cardamom', slugs: ['green-cardamom', 'black-cardamom', 'cloves', 'cinnamon'] }] },
    featured: ['green-cardamom', 'black-cardamom', 'cloves', 'black-pepper'],
    guides: ['green-cardamom-sizes-and-colour', 'indian-spice-harvest-calendar', 'how-to-evaluate-a-spice-sample'],
    related: others('cardamom-exporter-in-india'),
    faqs: [
      q('Which cardamom size sells best in the Gulf?', '8 mm and above (bold) green cardamom with deep green colour is the most asked-for grade in Saudi Arabia, the UAE and Kuwait.'),
      q('Where does Indian green cardamom come from?', 'Mainly the Idukki district of Kerala, with some from Tamil Nadu and Karnataka.'),
      q('Do you sell black cardamom?', 'Yes, whole black (large) cardamom from Sikkim and Darjeeling.'),
      q('How should cardamom be packed for export?', 'In lined bags or cartons that keep out light and moisture, so the colour and aroma hold through transit.'),
      ...commonFaqs('cardamom'),
    ],
  },

  {
    slug: 'black-pepper-exporter-in-india',
    category: 'indian-spices',
    crumb: 'Black pepper exporter',
    metaTitle: 'Black Pepper Exporter, Supplier & Manufacturer in India',
    description: 'Black pepper exporter in India: Malabar garbled and ungarbled, TGEB/TGSEB bold and 500–570 g/l grades, plus pepper powder, from Kerala. FOB/CIF Mumbai.',
    keywords: ['black pepper exporter in India', 'black pepper supplier in India', 'Malabar pepper exporter', 'Tellicherry pepper TGSEB', 'black pepper 550 g/l', 'pepper powder exporter India', 'Kerala black pepper', 'Indian pepper exporters'],
    eyebrow: 'Black pepper · Malabar',
    h1: 'Black pepper exporter in India',
    lead: 'Malabar black pepper from Kerala and Karnataka — graded by bulk density and berry size, garbled or ungarbled — plus pepper powder, cracked pepper and white pepper on request.',
    image: '/images/catalog/black-pepper.webp',
    imageAlt: 'Indian black pepper',
    quote: 'Black pepper',
    facts: [{ label: 'Grades', value: 'MG1, TGEB, TGSEB, 500–570 g/l' }, { label: 'HS code', value: '0904.11 / 0904.12' }, { label: 'Origin', value: 'Kerala and Karnataka' }, { label: 'Harvest', value: 'About December–March' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Malabar and Tellicherry pepper',
        paras: [
          'India’s black pepper (Piper nigrum) grows on the Malabar coast of Kerala and in the hills of Karnataka. It is bought on bulk density (grams per litre), berry size and the share of light berries and pinheads.',
        ],
        list: [
          'Malabar Garbled (MG1): cleaned, graded trade pepper.',
          'Tellicherry Garbled Extra Bold (TGEB) and Special Extra Bold (TGSEB): large berries for premium whole-pepper packs.',
          'Density grades such as 500, 550 and 570 g/l: heavier pepper means fewer light berries.',
          'Ungarbled pepper and powder: for grinders and food manufacturers.',
        ],
      },
      {
        title: 'Cleaning, testing and sterilisation',
        paras: [
          'Pepper is cleaned, de-stoned and graded before packing. Each lot is tested for moisture, density, light berries, piperine or volatile oil when asked, pesticide residues and microbiology. Because pepper often carries high microbial counts, steam sterilisation is the usual choice for the USA and Europe.',
        ],
      },
      whyUs('black pepper'),
    ],
    table: { title: 'Pepper products and specifications', groups: [{ title: 'Pepper', slugs: ['black-pepper', 'black-pepper-powder', 'nutmeg', 'mace'] }] },
    featured: ['black-pepper', 'black-pepper-powder', 'green-cardamom', 'cloves'],
    guides: ['black-pepper-density-garbled-ungarbled', 'steam-sterilised-spices-explained', 'how-to-evaluate-a-spice-sample'],
    related: others('black-pepper-exporter-in-india'),
    faqs: [
      q('What does 550 g/l mean for black pepper?', 'It is the bulk density: a litre of the pepper weighs about 550 g. Higher density means fewer light, empty berries and usually stronger flavour.'),
      q('What is TGSEB pepper?', 'Tellicherry Garbled Special Extra Bold: the largest graded Indian black pepper berries, sold for premium whole-pepper packs.'),
      q('Is your pepper steam sterilised?', 'On request. It is the usual choice for the USA and the EU, where microbial limits are strict.'),
      ...commonFaqs('black pepper'),
    ],
  },

  {
    slug: 'fennel-seeds-exporter-in-india',
    units: 'unjha',
    category: 'indian-spices',
    crumb: 'Fennel seeds exporter',
    metaTitle: 'Fennel Seeds Exporter, Supplier & Manufacturer in India',
    description: 'Fennel seeds (saunf) exporter in India from Unjha and Rajasthan: green Abu Road, Unjha regular and Sortex grades, plus fennel powder. Samples, FOB/CIF Mumbai.',
    keywords: ['fennel seeds exporter in India', 'fennel seeds supplier India', 'saunf exporter', 'Unjha fennel seeds', 'green fennel seeds', 'fennel powder exporter India', 'Indian fennel exporters', 'Lucknow fennel'],
    eyebrow: 'Fennel · saunf · Unjha',
    h1: 'Fennel seeds exporter in India',
    lead: 'Green and regular fennel from Gujarat and Rajasthan, machine-cleaned and Sortex-sorted, plus fennel powder for blends and bakery.',
    image: '/images/catalog/fennel-seeds.webp',
    imageAlt: 'Indian fennel seeds',
    quote: 'Fennel seeds',
    facts: [{ label: 'Grades', value: 'Abu Road green, Unjha, Sortex' }, { label: 'HS code', value: '0909.61 / 0909.62' }, { label: 'Origin', value: 'Gujarat and Rajasthan' }, { label: 'New crop', value: 'About March–May' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Fennel from the seed-spice belt',
        paras: [
          'Fennel (Foeniculum vulgare, saunf) grows alongside cumin in north Gujarat and Rajasthan and is traded at Unjha. It is graded by colour, size and cleanliness: the greener the seed, the higher the price.',
        ],
        list: [
          'Abu Road (vibrant green): the premium colour grade for mouth fresheners and retail.',
          'Unjha regular: the everyday trade grade for blends and grinding.',
          'Sortex cleaned: colour-sorted for premium packs and strict foreign-matter limits.',
          'Fennel powder: ground to your mesh for blends, bakery and tea.',
        ],
      },
      {
        title: 'What buyers check',
        paras: [
          'Colour, purity, moisture, volatile oil and the share of other seeds and stems. Lots are tested for pesticide residues against your market and can be steam sterilised.',
        ],
      },
      whyUs('fennel seeds'),
    ],
    table: { title: 'Fennel and seed spices', groups: [{ title: 'Seed spices', slugs: ['fennel-seeds', 'fennel-powder', 'fenugreek-seeds', 'ajwain-seeds', 'mustard-seeds', 'dill-seeds'] }] },
    featured: ['fennel-seeds', 'fennel-powder', 'fenugreek-seeds', 'ajwain-seeds'],
    guides: ['cumin-seed-grades-singapore-europe-sortex', 'indian-spice-harvest-calendar', 'how-to-evaluate-a-spice-sample'],
    related: others('fennel-seeds-exporter-in-india'),
    faqs: [
      q('Why is green fennel more expensive?', 'Green colour shows careful harvesting and drying, and buyers of mouth fresheners and retail packs pay more for it.'),
      q('Do you also supply fenugreek, ajwain and mustard?', 'Yes, all the main Indian seed spices, so you can combine them in one container.'),
      ...commonFaqs('fennel seeds'),
    ],
  },

  {
    slug: 'indian-masala-exporter',
    category: 'indian-spices',
    crumb: 'Indian masala exporter',
    metaTitle: 'Indian Masala Manufacturer & Exporter: Garam Masala & Blends',
    description: 'Indian masala exporter: garam masala, curry powder, biryani, chaat, chole, pav bhaji and custom blends, bulk or your brand. Steam sterilised, FOB/CIF Mumbai.',
    keywords: ['Indian masala exporter', 'garam masala exporter India', 'curry powder exporter India', 'spice blends manufacturer exporter', 'private label masala India', 'biryani masala supplier', 'chaat masala exporter', 'masala supplier in India'],
    eyebrow: 'Masalas · spice blends',
    h1: 'Indian masala exporter — standard and custom blends',
    lead: 'Garam masala, curry powder and regional blends made to standard recipes or your own formula, in bulk or retail packs under your brand.',
    image: '/images/catalog/garam-masala.webp',
    imageAlt: 'Indian garam masala',
    quote: 'Indian masalas',
    facts: [{ label: 'Blends', value: 'Garam, curry, biryani, chaat & more' }, { label: 'Recipes', value: 'Standard or your formula' }, { label: 'HS code', value: '0910.91' }, { label: 'Packing', value: 'Bulk bags or retail packs' }, FACTS.moq('From one mixed container'), FACTS.terms],
    sections: [
      {
        title: 'Masalas made the Indian way',
        paras: [
          'A masala is only as good as its spices. We blend from the same cleaned, tested whole spices we export on their own — cumin, coriander, chilli, turmeric, pepper, cardamom, cloves and cinnamon — and grind them to the mesh your market expects.',
          'Standard recipes cover garam masala, curry powder, biryani, chaat, chole, pav bhaji, kitchen king and tea masala. For brand owners and food manufacturers we also make blends to a buyer’s formula and keep them consistent lot after lot.',
        ],
      },
      {
        title: 'Private label masalas',
        paras: [
          'Masalas are the easiest way to launch a spice brand. We pack them in pouches, jars and cartons with your artwork and labelling, and ship them with your other spices and groceries in one container.',
        ],
      },
      {
        title: 'Safety for ready-to-eat use',
        paras: [
          'Masalas are often eaten without further cooking, so microbiology matters. Blends can be made from steam-sterilised spices and are tested for Salmonella, E. coli, moisture, ash and heavy metals.',
        ],
      },
      whyUs('masalas'),
    ],
    table: { title: 'Masalas and blends', groups: [{ title: 'Blends', category: 'indian-spices', match: (p) => p.hsCode === '0910.91' }] },
    featured: ['garam-masala', 'curry-powder', 'biryani-masala', 'chaat-masala'],
    guides: ['private-label-spices-from-india', 'steam-sterilised-spices-explained', 'how-to-choose-an-indian-spices-exporter'],
    related: others('indian-masala-exporter'),
    faqs: [
      q('Can you make a masala to my recipe?', 'Yes. Send the formula or a sample to match; we make a trial blend and confirm it before production.'),
      q('Do you pack masalas under my brand?', 'Yes, in pouches, jars or cartons with your artwork and your market’s labelling rules.'),
      q('Are your masalas tested for microbiology?', 'Yes, for Salmonella, E. coli and total counts, and they can be made from steam-sterilised spices.'),
      ...commonFaqs('masalas'),
    ],
  },
];
