// Named comparison of real Indian food exporters, for the "top / best exporter" pages.
//
// Rules this file follows, because the pages are published by one of the companies in the table:
//  - Alphabetical order. No ranking, no score, no "number one", nothing negative about anyone.
//  - Every cell is a fact the company states on its OWN website, read on the date in VERIFIED below.
//    Where a company does not publish something, the cell says so; it never guesses or fills a gap
//    from a directory, a rumour or a competitor's page.
//  - `source` is the page the facts were read from, linked from the table so a buyer can check them.
//  - `read` is only for a row read on a different day from VERIFIED; the table shows that row's own date,
//    so no row is ever presented as checked earlier or later than it actually was.
// To refresh: re-read each `source`, update the cells that changed, and move VERIFIED on.

export const VERIFIED = '25 December 2026';
export const NP = 'Not published';

export const EXPORTERS = [
  {
    name: 'Amira',
    tags: ['rice', 'food'],
    based: NP,
    range: 'Premium and value basmati, other specialty rice, snacks, oils, dairy and organic lines; states over 200 food products',
    credentials: 'States FIEO and APEDA export awards, and shows BRC and FDA marks; states it was founded in 1915',
    markets: 'States sales across five continents',
    mixed: NP,
    moq: NP,
    read: '28 December 2026',
    source: 'https://www.amira.net/about/',
  },
  {
    name: 'Dhaval Agri Exports Ltd',
    tags: ['spices', 'sesame', 'cumin', 'chilli', 'food'],
    based: 'Rajkot, Gujarat',
    range: 'Sesame seeds, cumin, coriander, red chilli, tahini, quinoa',
    credentials: 'Government Recognized Trading House; BRCGS Grade A',
    markets: 'Worldwide; states an award as India’s largest sesame exporter',
    mixed: NP,
    moq: NP,
    source: 'https://www.dhavalagri.com/company.html',
  },
  {
    name: 'Jabs International Pvt. Ltd.',
    tags: ['spices', 'herbs', 'sesame', 'pulses', 'food'],
    based: 'Mumbai, Maharashtra',
    range: 'Spices, oilseeds, herbs, raisins, pulses',
    credentials: 'IOPEPC export excellence award 2016–17; states steam sterilisation',
    markets: NP,
    mixed: NP,
    moq: NP,
    source: 'https://www.jabsinternational.com/',
  },
  {
    name: 'Kore International Pvt. Ltd.',
    tags: ['spices', 'herbs', 'pulses', 'cumin', 'turmeric', 'chilli', 'food'],
    based: 'Ahmedabad, Gujarat, with an office in Dubai',
    range: 'Spices, herbs and leaves, seeds, millets and grains, dried fruit and nuts, dehydrated products, coconut, coffee, pulses',
    credentials: 'Publishes a certificates page',
    markets: NP,
    mixed: NP,
    moq: NP,
    source: 'https://koreagro.com/',
  },
  {
    name: 'KRBL Ltd',
    tags: ['rice', 'food'],
    based: 'Noida, Uttar Pradesh, with a mill in Punjab',
    range: 'Basmati rice, including the India Gate brand',
    credentials: 'States 130 years in the industry and the largest rice milling plant in India',
    markets: '90+ nations',
    mixed: NP,
    moq: NP,
    source: 'https://krblrice.com/',
  },
  {
    name: 'MDH (Mahashian Di Hatti Pvt. Ltd.)',
    tags: ['spices', 'masala', 'food'],
    based: 'New Delhi',
    range: 'Ground spices, masala blends, atta and beverage mixes, in consumer packs',
    credentials: 'Consumer brand sold in retail packs',
    markets: NP,
    mixed: NP,
    moq: NP,
    source: 'https://mdhspices.com/',
  },
  {
    name: 'Nedspice',
    tags: ['spices', 'herbs', 'cumin', 'turmeric', 'food'],
    based: 'Netherlands group, sourcing and processing in India',
    range: 'Spices, herbs and dehydrated vegetables; lists pepper, cumin, turmeric, nutmeg, cassia and onion',
    credentials: 'Publishes a sustainable sourcing programme',
    markets: 'Worldwide',
    mixed: NP,
    moq: NP,
    source: 'https://www.nedspice.com/',
  },
  {
    name: 'NRG Foods',
    tags: ['grocery', 'fmcg', 'food'],
    based: 'Hyderabad, Telangana, with warehouses in India, Ireland and the Netherlands',
    range: 'Indian groceries and branded FMCG: rice, atta, lentils, masalas, beverages, snacks; states 4,000+ products in 37 categories',
    credentials: NP,
    markets: 'States worldwide',
    mixed: 'Yes — states it consolidates mixed containers of different FMCG brands',
    moq: NP,
    source: 'https://nrgfoods.in/',
  },
  {
    name: 'Shyam Industries',
    tags: ['sesame', 'spices', 'food'],
    based: NP,
    range: 'Conventional and organic certified oilseeds, grains and spices; names hulled, natural and black sesame seeds',
    credentials: 'States it is a Government of India recognised Star Export House, and BRC Food, Organic (NOP and NPOP), Kosher and Halal certified; states it was established in 1992',
    markets: 'States customers in Australia, the USA, Canada, the UK, Europe, South America and Asia Pacific',
    mixed: NP,
    moq: NP,
    read: '28 December 2026',
    source: 'https://www.shyamind.com/about-us',
  },
  {
    name: 'Sunita Agri Exports Pvt. Ltd.',
    us: true,
    tags: ['spices', 'herbs', 'cumin', 'turmeric', 'chilli', 'sesame', 'rice', 'pulses', 'masala', 'grocery', 'fmcg', 'food'],
    based: 'Mumbai, Maharashtra; units at Unjha, Guntur and Nizamabad',
    range: '517 export products: spices, herbs and botanicals, rice, pulses, flours, oilseeds, dehydrated vegetables and jaggery, plus branded FMCG groceries as a consolidator, not an authorised distributor',
    credentials: 'Govt. recognised Star Export House; Spices Board, APEDA and FSSAI registered; ISO 22000, ISO 9001; Kosher',
    markets: '40+ countries',
    mixed: 'Yes — one mixed 20 ft container',
    moq: '1 MT per product',
    source: '/company-facts/',
  },
  {
    name: 'Swani Spice Mills Pvt. Ltd.',
    tags: ['spices', 'masala', 'food'],
    based: 'Mumbai, Maharashtra',
    range: 'Whole spices, spice powders and spice blends',
    credentials: 'States a family business with group history from 1864',
    markets: '30+ countries',
    mixed: NP,
    moq: NP,
    source: 'https://swanispice.com/',
  },
  {
    name: 'Synthite Industries Ltd',
    tags: ['spices', 'extracts', 'food'],
    based: 'Kolenchery, Kerala',
    range: 'Spice oleoresins, extracts, flavours and pigments; states 8 manufacturing facilities',
    credentials: 'States five decades in the industry',
    markets: '90+ countries',
    mixed: NP,
    moq: NP,
    source: 'https://www.synthite.com/about-us',
  },
];

/** Rows for one page: every exporter that publishes the relevant range, alphabetically. */
export const exportersFor = (tag) => EXPORTERS.filter((e) => e.tags.includes(tag));
