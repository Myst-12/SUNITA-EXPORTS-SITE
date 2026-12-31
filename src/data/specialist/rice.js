// "Exporter in India" pages for rice: the main rice page and one page per top-searched variety or form.
// Specifications are typical trade values, confirmed per contract and lot (see each product page's sheet).
import { COMPANY } from '@/config/site';
import { RICE_EXPORT_RULES } from '@/lib/productDetails';
import { FACTS, q, commonFaqs, whyUs } from './common.js';

const RICE_RELATED = ['indian-rice-exporter', 'basmati-rice-exporter-in-india', '1121-basmati-rice-exporter', 'non-basmati-rice-exporter-in-india', 'parboiled-rice-exporter-in-india', 'sona-masoori-rice-exporter', 'rice-export-from-india-to-usa'];
const others = (slug) => [...RICE_RELATED.filter((s) => s !== slug), 'indian-spices-exporter', 'pulses-exporter-in-india'];

const riceFaqs = (what) => [
  q(`How much ${what} fits in a container?`, 'Roughly 24–25 MT in a 20 ft container and about 26 MT in a 40 ft container, where the load is limited by weight rather than space. The exact figure depends on bag size and the shipping line.'),
  q(`Which packing do you offer for ${what}?`, '5, 10, 20 and 25 kg BOPP or non-woven bags for retail and wholesale, 50 kg PP bags for bulk, and private-label packs with your artwork. Jute bags on request.'),
  q('Is rice export banned in India?', `No. As of December 2026, basmati, non-basmati and broken rice can all be exported. ${RICE_EXPORT_RULES}`),
  q('What is the HS code for Indian rice?', '1006.30 for milled rice, 1006.20 for brown rice and 1006.40 for broken rice. The Indian 8-digit codes since May 2025 are 1006 30 92 for raw basmati, 1006 30 12 for parboiled basmati, 1006 30 99 for other raw rice and 1006 30 19 for other parboiled rice. Rices with a geographical indication have their own lines, 1006 30 91 and 1006 30 11.'),
  ...commonFaqs(what, { steam: false }),
];

export const RICE_PAGES = [
  {
    slug: 'indian-rice-exporter',
    categoryPage: true,
    category: 'rice',
    crumb: 'Indian rice exporter',
    metaTitle: 'Rice Exporter, Supplier & Manufacturer in India',
    description: `Indian rice exporter since ${COMPANY.foundingYear}: 1121, 1509, 1718 and traditional basmati, Sona Masoori, IR64, Ponni, parboiled and sella rice. Private label, FOB Mumbai.`,
    keywords: ['rice exporter in India', 'Indian rice exporter', 'rice supplier in India', 'basmati and non-basmati rice exporter', 'Indian rice exporters list', 'rice exporter Mumbai', 'private label rice India', 'bulk rice supplier India'],
    eyebrow: 'Indian rice export · Mumbai',
    h1: 'Indian rice exporter — basmati and non-basmati',
    lead: 'Aged basmati, Sona Masoori, IR64, Ponni and regional varieties, raw, steam, parboiled and sella — Sortex-cleaned, packed under your brand or ours, and shipped from Mumbai.',
    image: '/images/scenes/rice-farmer.webp',
    imageAlt: 'Rice paddy field in India',
    quote: 'Indian rice',
    facts: [{ label: 'Varieties', value: '40+ basmati and non-basmati' }, { label: 'Forms', value: 'Raw, steam, parboiled, sella, brown' }, { label: 'Container', value: 'About 24–26 MT per load' }, FACTS.terms, FACTS.port, FACTS.since],
    sections: [
      {
        title: 'Rice exporter in India for importers, wholesalers and brands',
        paras: [
          `India is the world’s largest rice exporter, and Sunita Agri Exports has shipped Indian rice from Mumbai since ${COMPANY.foundingYear}. We supply basmati from the foothills of the Himalaya and non-basmati varieties from the rice belts of the south and east, milled and Sortex-cleaned to the broken percentage your market expects.`,
          'Rice is often the heaviest line in a mixed container, so many of our buyers combine a few tonnes of basmati with spices, pulses, atta and Indian groceries. Others take full containers of one variety, packed under their own brand.',
        ],
      },
      {
        title: 'Basmati and non-basmati, explained',
        link: { href: '/parboiled-rice-exporter-in-india/', text: 'See our parboiled and sella rice range →' },
        list: [
          'Basmati: long, aromatic grains that grow longer when cooked. 1121 is the longest and most traded; 1509 and 1718 are lower-cost long grains; 1401 is softer and mid-length; traditional basmati has the strongest aroma.',
          'Non-basmati: everyday medium and long grains such as Sona Masoori, IR64, Ponni, Kolam, Swarna, Sharbati and PR11, sold by price, grain type and broken percentage.',
          'Regional and whole-grain rice: Matta, Jeera Samba, Gobindobhog, Kalanamak, black rice and red rice, usually in smaller lots or mixed containers.',
          'Forms: raw (white), steam (lightly steamed for firmer grains), parboiled and sella (soaked, steamed and dried — harder grains that stay separate), and brown or unpolished rice.',
        ],
      },
      {
        title: 'Quality and specifications',
        paras: [
          'Rice is bought on average grain length, broken percentage, moisture, purity (the share of other varieties), chalky and damaged grains and, for basmati, ageing and cooking elongation. Every lot is Sortex-cleaned and checked against your specification, and we send a sample of the actual lot before you confirm.',
          'For the EU, the UK and the USA, pesticide residues matter as much as the grain itself. We arrange residue testing against your market’s limits, so you know before the container sails.',
        ],
      },
      {
        title: 'What to send us for a rice quote',
        list: [
          'Variety and form: for example 1121 golden sella, or IR64 parboiled.',
          'Average grain length, broken percentage and moisture limit. If you have a specification sheet, send that.',
          'Crop year or months of ageing.',
          'Bag size and material, plain or in your brand.',
          'Quantity and destination port, and whether you want CFR or CIF as well as FOB.',
          'Tests or certificates your authority or customer asks for.',
        ],
      },
      {
        title: 'Country rules to settle before you order',
        paras: ['These are the main extra requirements that India’s export authority, APEDA, lists for rice. They change, so we check your port again when we quote.'],
        list: [
          'EU, UK, Switzerland, Norway, Iceland and Liechtenstein: certificate of inspection from the Export Inspection Council or its agencies.',
          'USA and China: rice from mills registered with India’s plant quarantine service.',
          'Saudi Arabia: a certificate linked to an establishment accredited by the Saudi Food and Drug Authority.',
          'Indonesia: a pre-shipment test from an approved laboratory, and the buyer’s import quota.',
          'Russia: a certificate from an APEDA-authorised laboratory. Iran: pre-shipment inspection.',
        ],
      },
      {
        title: 'Packing, private label and containers',
        paras: [
          'Retail and wholesale bags run from 1 kg to 25 kg in BOPP or non-woven fabric, bulk rice goes in 50 kg PP bags, and we print your brand on any of them. A 20 ft container takes roughly 24–25 MT and a 40 ft about 26 MT, because rice is limited by weight. Quotes are FOB Nhava Sheva, in US dollars; CFR or CIF to your port is available on request.',
        ],
      },
      whyUs('Indian rice'),
    ],
    table: {
      title: 'Indian rice varieties and specifications',
      lead: 'Each variety links to its own page with the full specification sheet.',
      groups: [
        { title: 'Basmati rice', category: 'rice', subcategory: 'basmati-rice' },
        { title: 'Non-basmati rice', category: 'rice', subcategory: 'non-basmati-rice' },
        { title: 'Processing forms', category: 'rice', subcategory: 'processing-forms' },
      ],
    },
    featured: ['1121-basmati-rice', '1509-basmati-rice', 'golden-sella-rice', 'sona-masuri-rice', 'ir64-rice', 'ponni-rice', 'parboiled-rice', 'traditional-basmati-rice'],
    featuredTitle: 'Most-ordered rice',
    guides: ['how-to-choose-a-rice-exporter-in-india', 'how-to-import-basmati-rice-from-india', 'parboiled-sella-raw-rice-difference', '1121-vs-1509-vs-1718-basmati-rice', 'non-basmati-rice-varieties-from-india', 'basmati-rice-quality-specs-length-broken-moisture'],
    related: others('indian-rice-exporter'),
    faqTitle: 'Buying Indian rice',
    faqs: [
      q('Which basmati forms do you supply?', 'Basmati 1121, 1509, 1718, 1401, Pusa and traditional varieties, in golden sella, white sella, creamy sella, lemon sella, steam, raw and brown forms. Tell us the variety and form and we confirm availability.'),
      q('How much rice can you supply in a month?', '500 to 2,000 metric tons a month across basmati and non-basmati rice, depending on variety and season.'),
      q('Which markets do you ship rice to most?', 'The Middle East, Africa, the UK and Europe, and the USA and Canada. Non-basmati includes IR64, Swarna, Sona Masoori, Ponni, Parmal, PR11, PR14 and broken rice.'),
      q('Which rice varieties do you export?', '1121, 1509, 1718, 1401, traditional and other basmati varieties; Sona Masoori, IR64, IR36, Ponni, Kolam, Swarna, HMT, Sharbati, Sugandha, PR11, PR14, Parmal, Matta, Jeera Samba, Gobindobhog, Kalanamak, idli, black and red rice; in raw, steam, parboiled, sella, brown and broken forms.'),
      q('Can you pack rice under my brand?', 'Yes, in 1 kg to 25 kg bags with your artwork, or 50 kg bulk bags, with labelling for your market.'),
      q('Can rice ship with spices and groceries in one container?', 'Yes. Rice is often the base of a mixed container, with spices, pulses, atta and packaged foods on top, under one invoice and bill of lading.'),
      ...riceFaqs('rice'),
    ],
  },

  {
    slug: 'basmati-rice-exporter-in-india',
    category: 'rice',
    crumb: 'Basmati rice exporter',
    metaTitle: 'Basmati Rice Exporter, Supplier & Manufacturer in India',
    description: 'Basmati rice exporter in India: 1121, 1509, 1718 and traditional basmati, raw, steam and sella, aged and Sortex-cleaned. Private label, samples, FOB Mumbai.',
    keywords: ['basmati rice exporter in India', 'basmati rice supplier in India', 'Indian basmati rice exporters', '1121 basmati exporter', 'sella basmati supplier', 'aged basmati rice India', 'basmati rice private label', 'basmati rice wholesale India'],
    eyebrow: 'Basmati rice',
    h1: 'Basmati rice exporter in India',
    lead: 'Aged 1121, 1509, 1718 and traditional basmati — raw, steam, golden sella and creamy sella — Sortex-cleaned and packed under your brand or ours.',
    image: '/images/catalog/1121-basmati-rice.webp',
    imageAlt: 'Long-grain Indian basmati rice',
    quote: 'Basmati rice',
    facts: [{ label: 'Varieties', value: '1121, 1509, 1718, 1401, traditional' }, { label: 'Forms', value: 'Raw, steam, golden & creamy sella' }, { label: 'HS code', value: '1006.30' }, { label: 'Shelf life', value: 'Up to 24 months (aged)' }, FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'What makes basmati basmati',
        paras: [
          'Basmati is a long-grain aromatic rice grown in the Indo-Gangetic plains below the Himalaya — in Punjab, Haryana, western Uttar Pradesh, Uttarakhand, Himachal Pradesh, Delhi and parts of Jammu and Kashmir — and protected in India as a geographical indication. Its grains are slender, smell of popcorn and pandan, and grow much longer, not wider, when cooked.',
          'Basmati is aged after harvest, often for 6 to 12 months or more. Ageing dries the grain, so it cooks fluffier, separates better and elongates more. Tell us how aged you need the rice and we confirm it in the contract.',
        ],
      },
      {
        title: 'The main basmati varieties',
        list: [
          '1121: the longest cooked grain (8.35–8.40 mm raw on average) and the most exported basmati, especially as golden sella for the Gulf.',
          '1509: a long grain with good aroma at a lower price than 1121; popular in raw and steam form.',
          '1718: a newer variety close to 1121 in length, used where buyers want long grain at a sharper price.',
          '1401 (Pusa Basmati 6): about 7.7 mm, soft and even, for everyday basmati packs.',
          'Traditional basmati: shorter grains, about 7.3 mm, with the strongest aroma, preferred by many buyers in the UK and Europe.',
        ],
      },
      {
        title: 'Raw, steam or sella?',
        link: { href: '/parboiled-rice-exporter-in-india/', text: 'Parboiled and sella rice exporter: specifications and range →' },
        paras: [
          'Raw (white) basmati is milled straight after ageing and has the most aroma. Steam basmati is lightly steamed before milling, so it cooks firmer. Sella (parboiled) basmati is soaked, steamed and dried before milling: golden sella has a yellow tint and stays very separate, which Gulf restaurants and caterers prefer; creamy (white) sella is lighter in colour.',
        ],
      },
      {
        title: 'Specifications we confirm',
        paras: [
          'Average grain length, broken grains (often max 1–2% for premium packs), moisture, purity (the share of non-basmati or other varieties), chalky and damaged grains, ageing and cooking elongation. For the EU and the UK we also test pesticide residues against their limits.',
          'India’s export rules set a floor for all basmati: at least 6.61 mm long, 3.5 times as long as it is wide, and 1.7 times its raw length after cooking (1.5 for sella). The European millers’ code allows no more than 7% of other rice in a basmati pack, and 3% when the pack names one variety.',
        ],
      },
      whyUs('basmati rice'),
    ],
    table: { title: 'Basmati rice varieties', groups: [{ title: 'Basmati', category: 'rice', subcategory: 'basmati-rice' }, { title: 'Sella and steam', slugs: ['golden-sella-rice', 'cream-sella-rice', 'white-sella-rice', 'steam-rice'] }] },
    featured: ['1121-basmati-rice', '1509-basmati-rice', '1718-basmati-rice', 'traditional-basmati-rice', 'golden-sella-rice', 'cream-sella-rice', 'tibar-basmati', 'dubar-basmati'],
    guides: ['how-to-import-basmati-rice-from-india', 'basmati-rice-quality-specs-length-broken-moisture', '1121-vs-1509-vs-1718-basmati-rice', 'parboiled-sella-raw-rice-difference'],
    related: [...others('basmati-rice-exporter-in-india'), 'top-basmati-rice-exporters-in-india'],
    faqs: [
      q('Which basmati is best for the Gulf?', '1121 golden sella is the most popular choice in Saudi Arabia, the UAE and the rest of the Gulf, because its long grains stay separate in biryani and kabsa.'),
      q('How long is basmati aged?', 'Usually 6 to 12 months or more after harvest. Aged rice cooks fluffier and elongates more; we state the ageing in the contract.'),
      q('What are Tibar, Dubar and Mogra?', 'Broken basmati grades: Tibar is about three-quarter grains, Dubar about half grains and Mogra small broken pieces. They are cheaper and used in catering and processing.'),
      ...riceFaqs('basmati rice'),
    ],
  },

  {
    slug: '1121-basmati-rice-exporter',
    category: 'rice',
    crumb: '1121 basmati rice exporter',
    metaTitle: '1121 Basmati Rice Exporter & Manufacturer in India',
    description: '1121 basmati rice exporter in India: raw, steam, golden sella and creamy sella, about 8.35 mm average grain length, aged and Sortex-cleaned. Private label.',
    keywords: ['1121 basmati rice exporter', '1121 basmati rice supplier India', '1121 golden sella rice', '1121 sella basmati exporter', '1121 steam basmati', '1121 creamy sella', 'extra long grain basmati India', '1121 rice price'],
    eyebrow: '1121 basmati',
    h1: '1121 basmati rice exporter in India',
    lead: 'The longest-grain basmati, in raw, steam, golden sella and creamy sella — aged, Sortex-cleaned and packed in 5 to 50 kg bags under your brand.',
    image: '/images/catalog/1121-basmati-rice.webp',
    imageAlt: '1121 basmati rice grains',
    quote: '1121 basmati rice',
    facts: [{ label: 'Grain length', value: 'About 8.35–8.40 mm (raw)' }, { label: 'Forms', value: 'Raw, steam, golden & creamy sella' }, { label: 'HS code', value: '1006.30' }, { label: 'Container', value: 'About 24–25 MT in a 20 ft' }, FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'Why 1121 is the most exported basmati',
        paras: [
          '1121 (Pusa Basmati 1121) changed the basmati trade when it was released: its raw grains average 8.35–8.40 mm and they grow to roughly twice that length when cooked, while staying slender and separate. That makes it the first choice for biryani, kabsa and pilau in the Middle East, and for restaurants and caterers everywhere.',
        ],
      },
      {
        title: '1121 in four forms',
        link: { href: '/parboiled-rice-exporter-in-india/', text: 'Parboiled and sella rice: the full range →' },
        list: [
          '1121 raw (white): the most aroma; for home cooking and retail.',
          '1121 steam: lightly steamed for firmer grains that hold up in restaurants.',
          '1121 golden sella: parboiled for a golden colour and the most separate grains; the Gulf favourite.',
          '1121 creamy sella: parboiled but whiter, for buyers who want sella texture with a lighter colour.',
        ],
      },
      {
        title: 'Specifications',
        paras: [
          'Average grain length (about 8.35–8.40 mm before cooking), broken grains, moisture, purity, chalky and damaged grains, and ageing. Each lot is Sortex-cleaned, and a sample from the lot is sent before you confirm.',
        ],
      },
      whyUs('1121 basmati rice'),
    ],
    table: { title: '1121 and related basmati', groups: [{ title: '1121 and long-grain basmati', slugs: ['1121-basmati-rice', '1718-basmati-rice', '1509-basmati-rice', 'golden-sella-rice', 'cream-sella-rice', 'white-sella-rice', 'steam-rice'] }] },
    featured: ['1121-basmati-rice', 'golden-sella-rice', 'cream-sella-rice', '1718-basmati-rice'],
    guides: ['1121-vs-1509-vs-1718-basmati-rice', 'basmati-rice-quality-specs-length-broken-moisture', 'how-to-import-basmati-rice-from-india'],
    related: [...others('1121-basmati-rice-exporter'), 'top-basmati-rice-exporters-in-india'],
    faqs: [
      q('What is the grain length of 1121 basmati?', 'About 8.35–8.40 mm on average before cooking, and roughly double after cooking.'),
      q('What is the difference between 1121 golden sella and creamy sella?', 'Both are parboiled. Golden sella is steamed longer and has a golden tint and very separate grains; creamy sella is whiter.'),
      q('Is 1121 better than 1509?', '1121 has longer grains and costs more; 1509 has good aroma at a lower price. The right choice depends on your customers and price point.'),
      ...riceFaqs('1121 basmati rice'),
    ],
  },

  {
    slug: 'non-basmati-rice-exporter-in-india',
    category: 'rice',
    crumb: 'Non-basmati rice exporter',
    metaTitle: 'Non-Basmati Rice Exporter & Manufacturer in India',
    description: 'Non-basmati rice exporter in India: IR64, Sona Masoori, Ponni, Swarna, Sharbati, PR11 and Matta, raw and parboiled, 5% to 100% broken. Bulk or private label.',
    keywords: ['non basmati rice exporter in India', 'non basmati rice supplier India', 'IR64 rice exporter', 'IR64 parboiled rice', 'Ponni rice exporter', 'Swarna rice supplier', '5% broken rice India', 'long grain white rice India'],
    eyebrow: 'Non-basmati rice',
    h1: 'Non-basmati rice exporter in India',
    lead: 'Everyday long and medium grains — IR64, IR36, Sona Masoori, Ponni, Swarna, Kolam, Matta and more — raw or parboiled, from 5% broken to 100% broken.',
    image: '/images/catalog/ir64-rice.webp',
    imageAlt: 'Indian non-basmati rice',
    quote: 'Non-basmati rice',
    facts: [{ label: 'Varieties', value: 'IR64, IR36, Sona Masoori, Ponni +' }, { label: 'Broken', value: '5%, 25%, 100% and more' }, { label: 'Forms', value: 'Raw, parboiled, steam' }, { label: 'Container', value: 'About 24–26 MT per load' }, FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'Non-basmati rice for every market',
        link: { href: '/parboiled-rice-exporter-in-india/', text: 'Parboiled IR64 and other parboiled non-basmati rice →' },
        paras: [
          'Non-basmati rice is the bulk of India’s rice exports, sold to Africa, the Middle East, Asia and Indian communities worldwide. It is traded mainly on variety, grain type, broken percentage and whether it is raw or parboiled.',
        ],
        list: [
          'IR64 and IR36: long-grain staples, raw or parboiled, the most traded Indian non-basmati.',
          'Sona Masoori: a light, medium grain from Andhra Pradesh, Telangana and Karnataka, loved in South Indian cooking.',
          'PR11, PR14, Sharbati and Sugandha: north Indian long grains of about 6.8 to 7.9 mm, raw, steam or sella, for catering and value packs.',
          'Ponni: a Tamil Nadu medium grain for everyday meals.',
          'Swarna, Kolam, HMT, Jeera Samba and Matta: regional favourites for specific communities and dishes.',
          'Gobindobhog, Kalanamak, black rice and red rice: specialty rices for festival cooking and health-food shelves.',
        ],
      },
      {
        title: 'Broken percentage and grading',
        paras: [
          'The broken percentage sets the price: 5% broken for retail and premium wholesale, 25% for price-sensitive markets, and 100% broken for food processing, brewing and feed. Every lot is Sortex-cleaned and checked for moisture, purity, chalky, damaged and discoloured grains.',
        ],
      },
      whyUs('non-basmati rice'),
    ],
    table: { title: 'Non-basmati varieties', groups: [{ title: 'Non-basmati', category: 'rice', subcategory: 'non-basmati-rice' }, { title: 'Broken rice', slugs: ['broken-rice', '100-broken-rice'] }] },
    featured: ['ir64-rice', 'sona-masuri-rice', 'ponni-rice', 'swarna-rice', 'ir36-rice', 'kolam-rice', 'matta-rice', 'broken-rice'],
    guides: ['non-basmati-rice-varieties-from-india', 'parboiled-sella-raw-rice-difference', 'how-to-choose-a-rice-exporter-in-india'],
    related: others('non-basmati-rice-exporter-in-india'),
    faqs: [
      q('What is the most exported Indian non-basmati rice?', 'IR64, in both raw and parboiled form, is one of the most traded, along with other long-grain varieties.'),
      q('What does 5% broken mean?', 'That broken grains make up no more than 5% of the rice by weight. Lower broken percentages cost more.'),
      q('Do you supply 100% broken rice?', 'Yes, for food processing, brewing, snacks and feed.'),
      ...riceFaqs('non-basmati rice'),
    ],
  },

  {
    slug: 'parboiled-rice-exporter-in-india',
    category: 'rice',
    crumb: 'Parboiled rice exporter',
    metaTitle: 'Parboiled Rice Exporter, Supplier & Manufacturer in India',
    description: 'Parboiled rice exporter in India: IR64 parboiled, golden, white and creamy sella basmati, 5% to 25% broken, Sortex-cleaned. For Africa and the Gulf. FOB.',
    keywords: ['parboiled rice exporter in India', 'parboiled rice supplier India', 'IR64 parboiled rice exporter', 'sella rice exporter', 'golden sella rice supplier', 'parboiled rice 5% broken', 'Indian parboiled rice for Africa', 'white sella rice'],
    eyebrow: 'Parboiled & sella rice',
    h1: 'Parboiled rice exporter in India',
    lead: 'Non-basmati parboiled rice and basmati sella — golden, creamy and white — soaked, steamed and dried for firm, separate grains.',
    image: '/images/catalog/parboiled-rice.webp',
    imageAlt: 'Indian parboiled rice',
    quote: 'Parboiled rice',
    facts: [{ label: 'Types', value: 'IR64 parboiled, golden/white/creamy sella' }, { label: 'Broken', value: '5% to 25% and more' }, { label: 'HS code', value: '1006.30' }, { label: 'Container', value: 'About 24–26 MT per load' }, FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'What parboiling does',
        paras: [
          'Parboiled rice is soaked, steamed and dried in its husk before milling. The process drives nutrients from the bran into the grain, hardens it so fewer grains break in milling, and gives cooked rice that stays firm and separate. That is why parboiled rice is the everyday rice in much of West Africa and the preferred rice for catering in the Gulf.',
        ],
      },
      {
        title: 'Parboiled and sella, explained',
        list: [
          'Non-basmati parboiled (such as IR64 parboiled): the bulk staple for Africa and price-sensitive markets.',
          'Golden sella basmati: steamed longer, with a golden tint and very separate long grains.',
          'White and creamy sella basmati: parboiled basmati with a lighter colour.',
        ],
      },
      {
        title: 'Specifications',
        paras: [
          'These are usual trade values. The final specification is confirmed per contract and lot with a certificate of analysis, and a sample of the lot is sent before you confirm.',
        ],
        list: [
          'Non-basmati parboiled (IR64 and similar): moisture max 14.0%, broken max 5% (other grades on request), purity min 95%, damaged or discoloured grains max 1.0%, chalky grains max 3.0%, Sortex cleaned.',
          'Sella basmati (golden, creamy, white): average grain length min 7.0 mm (varies by variety), moisture max 13.0%, broken max 1% or 2%, purity min 95% basmati, damaged or discoloured grains max 1.0%, Sortex cleaned.',
        ],
      },
      {
        title: 'Packing and loading',
        paras: [
          'Parboiled rice is packed in 5, 10, 20 and 25 kg BOPP or non-woven bags for retail and wholesale, 50 kg PP bags for bulk, and private-label packs with your artwork. A 20 ft container takes roughly 24–25 MT and a 40 ft container about 26 MT, depending on bag size and the shipping line. We quote FOB Mumbai; CFR or CIF is available on request.',
        ],
      },
      whyUs('parboiled rice'),
    ],
    table: { title: 'Parboiled and sella rice', groups: [{ title: 'Parboiled', slugs: ['parboiled-rice', 'golden-sella-rice', 'cream-sella-rice', 'white-sella-rice', 'ir64-rice', 'steam-rice'] }] },
    featured: ['parboiled-rice', 'golden-sella-rice', 'cream-sella-rice', 'white-sella-rice'],
    guides: ['parboiled-sella-raw-rice-difference', '1121-vs-1509-vs-1718-basmati-rice', 'how-to-choose-a-rice-exporter-in-india'],
    related: others('parboiled-rice-exporter-in-india'),
    faqs: [
      q('Is sella rice the same as parboiled rice?', 'Sella is the name used for parboiled basmati. Golden sella is steamed longer and is yellower; white and creamy sella are lighter.'),
      q('What broken percentage can I order in parboiled rice?', 'Non-basmati parboiled rice is usually ordered at 5% broken, with other grades up to 25% and more on request. Sella basmati is typically 1% or 2% broken. The final grade is confirmed per contract and lot with a certificate of analysis.'),
      q('Can I get parboiled rice under my own brand?', 'Yes. Private-label packs with your artwork and custom packing are available for parboiled and sella rice. Pack sizes and order quantity are confirmed in the quote.'),
      q('Why is parboiled rice popular in Africa?', 'It cooks firm and separate, keeps well in heat and humidity, and holds more nutrients than raw white rice.'),
      ...riceFaqs('parboiled rice'),
    ],
  },

  {
    slug: 'rice-export-from-india-to-usa',
    category: 'rice',
    crumb: 'Rice export to the USA',
    metaTitle: 'Rice Export from India to USA: Basmati & Non-Basmati',
    description: 'Rice export from India to the USA: 1121, 1509 and traditional basmati, sella, steam and non-basmati rice. FDA paperwork help, FOB Mumbai.',
    keywords: ['rice export from India to USA', 'basmati rice exporter to USA', 'Indian rice supplier USA', 'import basmati rice from India to USA', 'bulk basmati rice USA importers', 'private label basmati rice USA', 'Indian rice FDA prior notice'],
    eyebrow: 'Rice for US importers',
    h1: 'Rice export from India to the USA',
    lead: 'Basmati and non-basmati rice for US importers, distributors and brands, cleaned, packed under your label and shipped from Mumbai to the East Coast, Gulf and West Coast ports.',
    image: '/images/scenes/ship-aerial.webp',
    imageAlt: 'Container ship carrying Indian rice to the USA',
    quote: 'Rice for the USA',
    facts: [{ label: 'Varieties', value: '1121, 1509, 1718, traditional basmati; sella, steam; non-basmati' }, { label: 'Packing', value: '1 kg to 50 kg, private label' }, { label: 'Container', value: 'About 24–26 MT per load' }, { label: 'Sea transit', value: 'Roughly 25–35 days to the US East Coast' }, FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'Buying rice from India for the US market',
        paras: [
          `US buyers import Indian basmati for restaurants, South Asian and Middle Eastern grocery chains, distributors and packers who sell under their own brand. Sunita Agri Exports has shipped Indian rice from Mumbai since ${COMPANY.foundingYear}, and we ship rice alone or inside a mixed container with spices, pulses, atta and groceries.`,
          'The US market asks for long, clean, aged grain, low breakage, consistent colour and reliable paperwork. We match the grade to how you sell: 1121 for premium and restaurant use, 1509 or 1718 for value long grain, and non-basmati for everyday and catering lines.',
        ],
        link: { href: '/exports/usa/', text: 'See all our products for the USA →' },
      },
      {
        title: 'Which rice sells in the USA',
        list: [
          '1121 basmati (white, steam, golden sella, creamy sella): the longest grain and the most popular for restaurants and premium retail packs.',
          '1509 and 1718 basmati: long grain at a lower cost, used in value and catering packs.',
          'Traditional and Pusa basmati: stronger aroma, preferred by some specialist grocers.',
          'Non-basmati (such as Sona Masoori, IR64, Ponni, long grain parboiled): everyday rice for Indian, Caribbean and African communities, and for catering.',
        ],
      },
      {
        title: 'Specifications and testing',
        paras: [
          'Typical trade values: basmati average grain length from 7.0 mm (1121 is longest), moisture max 13.0%, broken max 1% or 2%, Sortex cleaned. The final specification is confirmed per contract and lot with a certificate of analysis, and we send a sample before you confirm.',
          'We arrange pesticide-residue testing against the limits your buyers ask for, so you know the result before the container sails. Tell us your retailer or customer specification when you enquire.',
        ],
      },
      {
        title: 'US import paperwork, in plain words',
        paras: [
          'Food shipments to the USA are regulated by the FDA. The importer or its customs broker normally files Prior Notice of the shipment before it arrives, and the US importer carries responsibilities under the Foreign Supplier Verification Program. The exporter prepares the commercial invoice, packing list, bill of lading and certificate of origin, plus phytosanitary and analysis certificates where needed.',
          'Rules and fees change, so check the current requirements with your customs broker before you order. We give your broker the product, packing and shipping details they need.',
        ],
        link: { href: '/blog/how-to-import-basmati-rice-from-india/', text: 'Read the step-by-step guide to importing basmati from India →' },
      },
      {
        title: 'Packing, private label and shipping',
        paras: [
          'Retail packs of 1, 2, 5 and 10 kg, wholesale bags of 20 and 25 kg, and 50 kg PP bags for bulk, with your artwork on BOPP or non-woven bags. A 20 ft container takes roughly 24–25 MT and a 40 ft about 26 MT. We quote FOB Mumbai, with CFR or CIF to your US port on request, and sea transit to the East Coast is roughly 25–35 days after sailing.',
        ],
      },
      whyUs('rice for the USA'),
    ],
    table: { title: 'Rice for US importers', groups: [{ title: 'Basmati', slugs: ['1121-basmati-rice', '1509-basmati-rice', '1718-basmati-rice', 'traditional-basmati-rice', 'golden-sella-rice', 'steam-rice'] }, { title: 'Non-basmati', slugs: ['sona-masuri-rice', 'ir64-rice', 'parboiled-rice', 'ponni-rice'] }] },
    featured: ['1121-basmati-rice', '1509-basmati-rice', 'golden-sella-rice', 'sona-masuri-rice'],
    guides: ['how-to-import-basmati-rice-from-india', 'basmati-rice-quality-specs-length-broken-moisture', 'export-documents-for-indian-food-imports'],
    related: others('rice-export-from-india-to-usa'),
    faqs: [
      q('Do you ship basmati rice to the USA?', 'Yes. We ship basmati and non-basmati rice from Mumbai to US ports, as full containers or as part of a mixed container with other Indian foods.'),
      q('What paperwork do US rice imports need?', 'The importer or its customs broker files FDA Prior Notice, and the US importer has Foreign Supplier Verification Program duties. We supply the invoice, packing list, bill of lading, certificate of origin and the phytosanitary and analysis certificates your shipment needs. Confirm current rules with your broker.'),
      q('Can you test the rice for pesticide residues before shipping?', 'Yes. We arrange residue testing against the limits you or your buyer specify, and the report goes with the shipment documents.'),
      q('Can I sell the rice under my own US brand?', 'Yes. Private-label packs with your artwork, in sizes from 1 kg to 25 kg, are available. Pack sizes and quantity are confirmed in the quote.'),
      q('Can I mix rice with other Indian foods in one container?', 'Yes. Many US importers combine rice with spices, pulses, atta and groceries in one 20 ft mixed container.'),
      ...riceFaqs('rice for the USA'),
    ],
  },

  {
    slug: 'sona-masoori-rice-exporter',
    category: 'rice',
    crumb: 'Sona Masoori rice exporter',
    metaTitle: 'Sona Masoori Rice Exporter & Manufacturer in India',
    description: 'Sona Masoori rice exporter in India: raw and steam, aged, Sortex-cleaned, 2% and 5% broken, in 5–25 kg bags or your private label. FOB Mumbai.',
    keywords: ['Sona Masoori rice exporter', 'Sona Masoori rice supplier India', 'Sona Masuri exporter', 'Sona Masoori steam rice', 'aged Sona Masoori', 'Sona Masoori private label', 'South Indian rice exporter', 'Sona Masoori USA'],
    eyebrow: 'Sona Masoori rice',
    h1: 'Sona Masoori rice exporter in India',
    lead: 'Light, medium-grain Sona Masoori from Andhra Pradesh, Telangana and Karnataka, raw or steam, aged and Sortex-cleaned for retail packs.',
    image: '/images/catalog/sona-masuri-rice.webp',
    imageAlt: 'Sona Masoori rice',
    quote: 'Sona Masoori rice',
    facts: [{ label: 'Grain length', value: 'About 5.0–5.4 mm' }, { label: 'Broken', value: 'Max 2% or 5%' }, { label: 'Forms', value: 'Raw and steam' }, { label: 'Packing', value: '5–25 kg bags, private label' }, FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'South India’s everyday rice',
        paras: [
          'Sona Masoori is a medium-grain rice from Andhra Pradesh, Telangana and Karnataka. It is light, low in starch stickiness and quick to cook, which makes it the daily rice of South Indian homes and of Indian grocery stores in the USA, Canada, the UK, the Gulf and Australia.',
          'We supply it raw (white) or steam, aged for better cooking, in 5, 10, 20 and 25 kg bags under your brand or ours.',
        ],
      },
      {
        title: 'Specifications',
        paras: [
          'Average grain length of about 5.0–5.4 mm, broken max 2% or 5%, moisture max 14%, purity min 95% and damaged or discoloured grains max 1%, Sortex cleaned. A sample of the lot is sent before you confirm.',
        ],
      },
      whyUs('Sona Masoori rice'),
    ],
    table: { title: 'Sona Masoori and South Indian rice', groups: [{ title: 'South Indian rice', slugs: ['sona-masuri-rice', 'ponni-rice', 'hmt-rice', 'rnr-rice', 'bpt-rice', 'jeera-samba-rice', 'idli-rice', 'matta-rice'] }] },
    featured: ['sona-masuri-rice', 'ponni-rice', 'idli-rice', 'matta-rice'],
    guides: ['non-basmati-rice-varieties-from-india', 'how-to-choose-a-rice-exporter-in-india'],
    related: others('sona-masoori-rice-exporter'),
    faqs: [
      q('Is Sona Masoori the same as Sona Masuri?', 'Yes, they are two spellings of the same rice.'),
      q('Raw or steam Sona Masoori?', 'Raw is softer and is the usual home rice; steam is firmer and keeps its shape longer, which some restaurants prefer.'),
      ...riceFaqs('Sona Masoori rice'),
    ],
  },
];
