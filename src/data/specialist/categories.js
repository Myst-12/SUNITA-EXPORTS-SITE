// "Exporter in India" pages for the other product categories (spices and rice have their own files).
// Specifications are typical trade values, confirmed per contract and lot (see each product page's sheet).
import { FACTS, q, commonFaqs, whyUs } from './common.js';

const CORE = ['indian-spices-exporter', 'indian-rice-exporter'];

export const CATEGORY_PAGES = [
  {
    slug: 'herbs-exporter-in-india',
    categoryPage: true,
    category: 'herbs-botanicals',
    crumb: 'Herbs exporter',
    metaTitle: 'Herbs and Botanicals Exporter & Manufacturer in India',
    description: 'Indian herbs exporter: ashwagandha, senna, moringa, tulsi, triphala, shatavari, henna and 200+ Ayurvedic roots, leaves, seeds and extracts. Identity-tested, FOB/CIF.',
    keywords: ['herbs exporter in India', 'Ayurvedic herbs supplier India', 'botanicals exporter India', 'ashwagandha root exporter', 'senna leaves exporter India', 'herbal raw material supplier', 'Indian medicinal herbs exporter', 'henna powder exporter'],
    eyebrow: 'Herbs · botanicals · Ayurveda',
    h1: 'Herbs and botanicals exporter in India',
    lead: 'Ayurvedic roots, barks, leaves, seeds, gums and standardised extracts — identity-checked, cleaned and packed for herbal, nutraceutical and cosmetic makers.',
    image: '/images/scenes/spoons-herbs.webp',
    imageAlt: 'Indian herbs and powders on spoons',
    quote: 'Indian herbs',
    facts: [{ label: 'Range', value: '200+ herbs and extracts' }, { label: 'Forms', value: 'Whole, cut, powder, extract' }, { label: 'HS code', value: 'Mostly 1211.90' }, FACTS.moq('From one mixed container'), FACTS.terms, FACTS.port],
    sections: [
      {
        title: 'Indian herbs for manufacturers and brands',
        paras: [
          'India is the home of Ayurveda and one of the largest suppliers of herbal raw materials to the world. We source roots, barks, leaves, flowers, seeds, resins and gums from the regions and collectors that know them, and supply them whole, cut, powdered or as standardised extracts.',
        ],
        list: [
          'Roots: ashwagandha, shatavari, licorice, safed musli, vetiver, manjistha and more.',
          'Leaves and herbs: senna, moringa, tulsi, neem, brahmi, gymnema, giloy, curry leaves.',
          'Fruits and seeds: amla, haritaki, bibhitaki, triphala, mucuna, gokhru.',
          'Gums and resins: guggul, boswellia, gum arabic, guar gum, karaya.',
          'Hair care: henna, indigo and herbal hair powders.',
        ],
      },
      {
        title: 'Identity, purity and paperwork',
        paras: [
          'With herbs the first question is whether you got the right plant. Lots can be checked for identity and tested for moisture, ash, foreign matter, heavy metals, pesticide residues, microbiology and marker compounds (for example withanolides in ashwagandha or sennosides in senna). Some herbs are restricted under CITES or national rules; we confirm what can be exported and arrange the certificates.',
        ],
      },
      whyUs('Indian herbs'),
    ],
    table: { title: 'Popular herbs and specifications', groups: [{ title: 'Herbs', slugs: ['ashwagandha-root', 'senna-leaves', 'senna-pods', 'moringa-leaves', 'tulsi-leaves', 'shatavari-root', 'licorice-root', 'triphala', 'amla', 'neem-leaves', 'henna-powder', 'guar-gum'] }] },
    featured: ['ashwagandha-root', 'senna-leaves', 'moringa-leaves', 'henna-powder'],
    guides: ['ashwagandha-root-export-guide', 'senna-leaves-and-pods-guide', 'sourcing-ayurvedic-herbs-from-india'],
    related: [...CORE, 'psyllium-husk-exporter-in-india'],
    faqs: [
      q('Can you supply herbs as powder or extract?', 'Yes. Most herbs are available whole, cut, powdered or as standardised extracts to a stated marker level.'),
      q('Do you test herbs for heavy metals?', 'Yes, along with moisture, ash, pesticide residues, microbiology and, on request, identity and marker compounds.'),
      q('Can every Indian herb be exported?', 'No. A few are restricted under CITES or Indian rules. We confirm the status of each herb before quoting.'),
      ...commonFaqs('herbs'),
    ],
  },

  {
    slug: 'dehydrated-onion-exporter-in-india',
    categoryPage: true,
    category: 'dehydrated-onion-garlic',
    crumb: 'Dehydrated onion exporter',
    metaTitle: 'Dehydrated Onion and Garlic Manufacturer & Exporter in India',
    description: 'Dehydrated onion and garlic exporter in India: white, red and pink onion flakes, kibbled, minced, granules and powder from Mahuva, Gujarat. Sterilised on request, FOB/CIF.',
    keywords: ['dehydrated onion exporter in India', 'dehydrated onion flakes supplier', 'onion powder exporter India', 'dehydrated garlic exporter India', 'garlic powder supplier India', 'Mahuva dehydrated onion', 'kibbled onion exporter', 'red onion flakes India'],
    eyebrow: 'Dehydrated onion & garlic · Mahuva',
    h1: 'Dehydrated onion and garlic exporter in India',
    lead: 'White, red and pink onion and garlic as flakes, kibbled, chopped, minced, granules and powder, from India’s dehydration hub in Gujarat.',
    image: '/images/catalog/dehydrated-white-onion-flakes.webp',
    imageAlt: 'Dehydrated white onion flakes',
    quote: 'Dehydrated onion',
    facts: [{ label: 'Cuts', value: 'Flakes, kibbled, minced, granules, powder' }, { label: 'Colours', value: 'White, red, pink' }, { label: 'HS code', value: '0712.20 / 0712.90' }, { label: 'Moisture', value: 'Max 6% (typical)' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Made in India’s dehydration hub',
        paras: [
          'Most Indian dehydrated onion is made around Mahuva in Gujarat, where white onion is grown for drying. It is peeled, sliced, dried and then cut to size, from large flakes for soups to fine powder for seasonings. Red and pink onion and garlic are dried the same way.',
        ],
        list: [
          'Flakes (kibbled): large pieces for soups, sauces and ready meals.',
          'Chopped and minced: smaller pieces for seasonings and toppings.',
          'Granules: free-flowing for blends and snacks.',
          'Powder: for seasonings, sauces and processed foods; spray-dried powder on request.',
        ],
      },
      {
        title: 'What buyers check',
        paras: [
          'Moisture (usually max 6%), colour, hot-water-insoluble ash, total plate count and coliforms, sulphite where relevant, and pesticide residues for your market. Sterilised grades with lower microbial counts are available for ready-to-eat use.',
        ],
      },
      whyUs('dehydrated onion and garlic'),
    ],
    table: { title: 'Dehydrated onion and garlic', groups: [{ title: 'Onion and garlic', category: 'dehydrated-onion-garlic' }] },
    featured: ['dehydrated-white-onion-flakes', 'dehydrated-onion-powder', 'dehydrated-garlic-flakes', 'dehydrated-garlic-powder'],
    guides: ['dehydrated-onion-grades-and-uses', 'dehydrated-garlic-flakes-granules-powder', 'red-white-pink-dehydrated-onion'],
    related: [...CORE, 'indian-masala-exporter'],
    faqs: [
      q('Where is Indian dehydrated onion made?', 'Mostly around Mahuva in Gujarat, India’s main onion dehydration centre.'),
      q('Do you supply red and pink onion too?', 'Yes, as flakes and powder, along with white onion.'),
      q('Can you supply sterilised onion powder?', 'Yes, with lower microbial counts for ready-to-eat use.'),
      ...commonFaqs('dehydrated onion', { steam: false }),
    ],
  },

  {
    slug: 'desiccated-coconut-exporter-in-india',
    categoryPage: true,
    category: 'coconut-products',
    crumb: 'Desiccated coconut exporter',
    metaTitle: 'Desiccated Coconut and Copra Exporter & Manufacturer in India',
    description: 'Desiccated coconut exporter in India: fine and medium grade, high fat, plus milling and edible copra and cocopeat blocks. From Kerala, Tamil Nadu and Karnataka. FOB/CIF.',
    keywords: ['desiccated coconut exporter in India', 'desiccated coconut supplier India', 'coconut powder exporter', 'copra exporter India', 'edible copra supplier', 'cocopeat exporter India', 'fine grade desiccated coconut', 'Indian coconut products exporter'],
    eyebrow: 'Coconut products',
    h1: 'Desiccated coconut and copra exporter in India',
    lead: 'Fine and medium desiccated coconut for bakeries and confectioners, milling and edible copra, and cocopeat blocks for growers.',
    image: '/images/catalog/desiccated-coconut.webp',
    imageAlt: 'Indian desiccated coconut',
    quote: 'Desiccated coconut',
    facts: [{ label: 'Products', value: 'Desiccated coconut, copra, cocopeat' }, { label: 'DC grades', value: 'Fine, medium; high fat' }, { label: 'HS code', value: '0801.11 / 1203.00' }, { label: 'Origin', value: 'Kerala, Tamil Nadu, Karnataka' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Coconut from South India',
        paras: [
          'India is one of the world’s largest coconut producers, with most of the crop in Kerala, Tamil Nadu and Karnataka. We supply desiccated coconut for bakeries, confectioners and food makers, dry copra for oil milling and eating, and cocopeat made from coconut husk for horticulture.',
        ],
      },
      {
        title: 'Desiccated coconut specifications',
        paras: [
          'Desiccated coconut is graded by cut (fine or medium) and fat content, and checked for moisture (usually max 3%), free fatty acid, colour, total plate count, E. coli and Salmonella. It ships in lined multi-wall paper or PP bags to keep it dry and fresh.',
        ],
      },
      {
        title: 'Copra and cocopeat',
        paras: [
          'Milling copra is bought for its oil content; edible (ball or cup) copra is bought for taste and appearance. Cocopeat comes as compressed blocks, briquettes or grow bags, washed or buffered to the EC level your growers need.',
        ],
      },
      whyUs('coconut products'),
    ],
    table: { title: 'Coconut products', groups: [{ title: 'Coconut', category: 'coconut-products' }] },
    featured: ['desiccated-coconut', 'dry-copra', 'cocopeat'],
    guides: ['desiccated-coconut-grades-for-bakeries', 'copra-export-guide-milling-edible', 'cocopeat-blocks-export-guide'],
    related: [...CORE, 'jaggery-exporter-in-india'],
    faqs: [
      q('What is the difference between fine and medium desiccated coconut?', 'The cut size. Fine is used in fillings, biscuits and confectionery; medium in toppings, cakes and coatings.'),
      q('Do you supply cocopeat?', 'Yes, as compressed blocks, briquettes or grow bags, washed or buffered to your EC level.'),
      ...commonFaqs('desiccated coconut', { steam: false }),
    ],
  },

  {
    slug: 'pulses-exporter-in-india',
    categoryPage: true,
    category: 'pulses-legumes',
    crumb: 'Pulses exporter',
    metaTitle: 'Pulses and Lentils Exporter & Manufacturer in India',
    description: 'Pulses exporter in India: kabuli and desi chickpeas, toor, moong, urad, masoor, chana dal, rajma and more, whole and split, Sortex-cleaned. Bulk or private label, FOB/CIF.',
    keywords: ['pulses exporter in India', 'lentils exporter India', 'dal exporter India', 'kabuli chana exporter', 'chickpeas exporter India', 'toor dal supplier', 'moong dal exporter', 'Indian pulses supplier'],
    eyebrow: 'Pulses · dals · beans',
    h1: 'Pulses and lentils exporter in India',
    lead: 'Chickpeas, pigeon peas, mung, urad, lentils, peas and beans — whole, split and polished — for wholesalers, packers and Indian grocery stores.',
    image: '/images/catalog/kabuli-chickpeas.webp',
    imageAlt: 'Indian kabuli chickpeas',
    quote: 'Indian pulses',
    facts: [{ label: 'Range', value: '30+ pulses and dals' }, { label: 'Forms', value: 'Whole, split, polished, unpolished' }, { label: 'HS code', value: '0713' }, { label: 'Container', value: 'About 24–26 MT per load' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Every dal on an Indian shelf',
        paras: [
          'India grows more pulses than any other country, and its dals are the base of Indian cooking. We supply them whole for sprouting and cooking, split and dehusked as dal, and polished or unpolished as your market prefers.',
        ],
        list: [
          'Chickpeas: kabuli (white) chickpeas by size, desi chickpeas, kala chana, chana dal and roasted chana.',
          'Pigeon peas: whole toor and toor (arhar) dal, plain or oily.',
          'Mung and urad: whole, split, with skin and washed (dhuli), plus urad gota and mogar.',
          'Lentils: whole masoor and red lentils, whole and split.',
          'Beans and peas: rajma, black-eyed beans, moth, horse gram, green and white peas.',
        ],
      },
      {
        title: 'Grading and specifications',
        paras: [
          'Pulses are bought on size or count (for chickpeas), moisture, purity, foreign matter, damaged and weevilled grains, and polish. Lots are Sortex-cleaned and fumigated where the market requires it, with phytosanitary certificates for the destination.',
        ],
      },
      whyUs('Indian pulses'),
    ],
    table: { title: 'Pulses and specifications', groups: [{ title: 'Pulses', category: 'pulses-legumes' }] },
    featured: ['kabuli-chickpeas', 'split-toor-dal', 'chana-dal', 'yellow-moong-dal', 'dhuli-urad-dal', 'red-lentils', 'red-kidney-beans', 'desi-chickpeas'],
    guides: ['indian-pulses-guide-for-importers', 'kabuli-chickpea-sizes-explained', 'toor-chana-moong-dal-specs-for-importers'],
    related: [...CORE, 'flour-exporter-in-india'],
    faqs: [
      q('How many tonnes of pulses can you supply in a month?', '200 to 1,000 metric tons a month across chickpeas, toor and chana dal, moong, urad, masoor, rajma and other pulses, depending on the pulse and the season.'),
      q('Which packing can you supply for pulses?', '25 or 50 kg bags, 500 g to 5 kg retail pouches, 1 MT jumbo bags, and private label packs with your brand.'),
      q('What processing and testing can a pulses order include?', 'Sortex colour sorting, polished or unpolished finish, oil or water polish on dals such as toor, and a third-party lab report for the lot.'),
      q('Which kabuli chickpea sizes do you supply?', 'Common sizes are 7 mm, 8 mm and 9 mm and above; each is sold by count. Tell us the size or count you need.'),
      q('Polished or unpolished dal?', 'Both. Polished dal looks brighter; unpolished dal is preferred by buyers who want a more natural product.'),
      q('Are pulses fumigated?', 'Where the destination requires it, yes, with a fumigation certificate.'),
      ...commonFaqs('pulses', { steam: false }),
    ],
  },

  {
    slug: 'flour-exporter-in-india',
    categoryPage: true,
    category: 'flours-milling',
    crumb: 'Atta and flour exporter',
    metaTitle: 'Atta and Flour Manufacturer & Exporter in India',
    description: 'Atta and flour exporter in India: chakki atta, maida, sooji, besan, rice, bajra, jowar and ragi flour, in retail packs or 25–50 kg bags, private label. FOB/CIF Mumbai.',
    keywords: ['atta exporter in India', 'chakki atta exporter', 'flour exporter India', 'besan exporter India', 'whole wheat flour supplier India', 'sooji rava exporter', 'millet flour exporter India', 'private label atta'],
    eyebrow: 'Atta · flours · milling',
    h1: 'Atta and flour exporter in India',
    lead: 'Stone-ground chakki atta, maida, sooji, besan and millet flours for Indian grocery stores, bakeries and food makers, in your brand or ours.',
    image: '/images/catalog/chakki-atta.webp',
    imageAlt: 'Indian chakki atta flour',
    quote: 'Atta and flours',
    facts: [{ label: 'Range', value: 'Atta, maida, sooji, besan, millets' }, { label: 'Packing', value: '1–10 kg packs, 25–50 kg bags' }, { label: 'HS code', value: '1101 / 1106' }, { label: 'Container', value: 'About 24–26 MT per load' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Indian flours for Indian kitchens abroad',
        paras: [
          'Chakki atta, the stone-ground whole wheat flour used for rotis and parathas, is one of the most asked-for lines in Indian grocery stores worldwide. We supply it with the other flours Indian cooking needs, in retail packs that sit on the shelf or bulk bags for repacking and bakeries.',
        ],
        list: [
          'Chakki atta and whole wheat flour.',
          'Maida (refined wheat flour) and sooji / rava (semolina).',
          'Besan (gram flour) for pakoras, sweets and snacks.',
          'Rice flour, corn flour and millet flours: bajra, jowar and ragi.',
          'Wheat bran and rice bran.',
        ],
      },
      {
        title: 'Shelf life and specifications',
        paras: [
          'Flours are tested for moisture, ash, acid-insoluble ash, gluten where relevant and microbiology. Whole-grain flours have a shorter shelf life than refined ones, so we pack them fresh and plan the shipment around your sell-through.',
        ],
      },
      whyUs('atta and flours'),
    ],
    table: { title: 'Flours and specifications', groups: [{ title: 'Flours', category: 'flours-milling' }] },
    featured: ['chakki-atta', 'besan', 'sooji-rava', 'maida'],
    guides: ['chakki-atta-explained-for-importers', 'besan-gram-flour-export-guide', 'mixed-container-checklist-for-importers'],
    related: [...CORE, 'pulses-exporter-in-india'],
    faqs: [
      q('How much flour can you supply in a month?', '200 to 1,000 metric tons a month across chakki atta, maida, sooji, besan, rice flour and millet flours, depending on the flour and the season.'),
      q('Can you export wheat atta, maida and sooji from India now?', 'Yes, we currently ship all three. India has changed wheat flour export rules several times, so we confirm the position for your order when we quote.'),
      q('Which flour packing can you supply?', '1 to 10 kg retail packs, 25 or 50 kg bags, private label packs with your brand, and packs of Indian brands that we source.'),
      q('What is chakki atta?', 'Whole wheat flour ground between stones, which keeps the bran and gives soft rotis. It is the standard flour for Indian flatbreads.'),
      q('Can you pack atta under my brand?', 'Yes, in 1, 5 and 10 kg packs with your artwork, or 25–50 kg bags.'),
      ...commonFaqs('atta and flours', { steam: false }),
    ],
  },

  {
    slug: 'sesame-seeds-exporter-in-india',
    units: 'unjha',
    categoryPage: true,
    category: 'oilseeds',
    crumb: 'Sesame seeds exporter',
    metaTitle: 'Sesame Seeds Exporter, Supplier & Manufacturer in India',
    description: 'Sesame seeds exporter in India: hulled white 99.95%, natural white and black sesame from Gujarat, plus groundnuts, niger, flax and oilseed meals. Sortex, FOB/CIF.',
    keywords: ['sesame seeds exporter in India', 'hulled sesame seeds supplier', 'natural sesame seeds exporter', 'black sesame seeds India', 'groundnut exporter India', 'peanut exporter India', 'oilseeds exporter India', 'Gujarat sesame exporter'],
    eyebrow: 'Sesame · groundnuts · oilseeds',
    h1: 'Sesame seeds and oilseeds exporter in India',
    lead: 'Hulled and natural sesame, black sesame, groundnuts, niger, flax and sunflower seeds, plus oilseed meals for feed.',
    image: '/images/catalog/hulled-white-sesame.webp',
    imageAlt: 'Hulled white sesame seeds',
    quote: 'Sesame seeds',
    facts: [{ label: 'Sesame', value: 'Hulled, natural, black' }, { label: 'Purity', value: 'Up to 99.95% Sortex' }, { label: 'HS code', value: '1207.40 / 1202' }, { label: 'Origin', value: 'Gujarat, Rajasthan, MP' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Indian sesame, hulled and natural',
        paras: [
          'India is one of the largest sesame exporters, with much of the crop grown and processed in Gujarat. Hulled sesame has its seed coat removed for bakery, tahini and confectionery; natural sesame keeps its coat for oil, snacks and sprinkling; black sesame goes to East Asian and health-food markets.',
        ],
      },
      {
        title: 'What buyers check',
        list: [
          'Purity (99.9–99.95% Sortex for hulled), moisture (usually max 6%) and oil content.',
          'Free fatty acid, dark seeds and foreign matter.',
          'Salmonella and E. coli, which EU and US buyers test closely for sesame; steam-sterilised sesame on request.',
          'For groundnuts: count per ounce, variety (Java or Bold) and aflatoxin.',
        ],
      },
      whyUs('sesame and oilseeds'),
    ],
    table: { title: 'Oilseeds and specifications', groups: [{ title: 'Oilseeds', category: 'oilseeds' }] },
    featured: ['hulled-white-sesame', 'natural-white-sesame', 'black-sesame', 'raw-groundnuts'],
    guides: ['hulled-vs-natural-sesame-seeds', 'black-sesame-seeds-from-india', 'indian-groundnut-export-guide-counts-aflatoxin'],
    related: [...CORE, 'animal-feed-exporter-in-india'],
    faqs: [
      q('How much sesame and oil seeds can you supply in a month?', 'Over 1,000 metric tons a month across natural and hulled sesame, groundnuts, mustard and other oil seeds, depending on the seed and the crop season.'),
      q('What processing can a sesame or oil seed order include?', 'Sortex cleaning to 99% purity or higher, mechanical hulling for sesame, steam sterilisation on request, and a third-party lab report, including salmonella testing.'),
      q('Which markets do you ship sesame and oil seeds to?', 'Mainly the Middle East including Turkey, Europe, East Asia including Korea, Japan, China and Vietnam, and the USA and Canada.'),
      q('What is the difference between hulled and natural sesame?', 'Hulled sesame has the seed coat removed and is whiter and softer, for bakery and tahini. Natural sesame keeps the coat, for oil, snacks and toppings.'),
      q('Do you test sesame for Salmonella?', 'Yes, every lot, and steam-sterilised sesame is available for strict markets.'),
      ...commonFaqs('sesame seeds'),
    ],
  },

  {
    slug: 'indian-coffee-exporter',
    categoryPage: true,
    category: 'indian-coffee',
    crumb: 'Indian coffee exporter',
    metaTitle: 'Indian Coffee Exporter: Arabica & Robusta',
    description: 'Indian coffee exporter: green Arabica and Robusta, washed and natural, Monsooned Malabar, plus roasted and ground coffee from Karnataka and Kerala. Cupped samples, FOB/CIF.',
    keywords: ['Indian coffee exporter', 'coffee exporter in India', 'green coffee beans supplier India', 'Indian Arabica exporter', 'Indian Robusta exporter', 'Monsooned Malabar coffee', 'Karnataka coffee exporter', 'roasted coffee exporter India'],
    eyebrow: 'Indian coffee',
    h1: 'Indian coffee exporter — Arabica and Robusta',
    lead: 'Shade-grown Indian Arabica and Robusta, washed and natural, plus Monsooned Malabar and roasted coffee, cupped before shipment.',
    image: '/images/catalog/green-coffee-beans.webp',
    imageAlt: 'Indian green coffee beans',
    quote: 'Indian coffee',
    facts: [{ label: 'Types', value: 'Arabica, Robusta, Monsooned' }, { label: 'Processing', value: 'Washed (plantation) and natural (cherry)' }, { label: 'HS code', value: '0901.11 / 0901.21' }, { label: 'Packing', value: '60 kg jute bags' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Shade-grown coffee from South India',
        paras: [
          'Indian coffee grows under shade trees in the hills of Karnataka, Kerala and Tamil Nadu, often alongside pepper and cardamom. Both Arabica and Robusta are grown, and both are sold washed (plantation or parchment) or natural (cherry).',
          'Monsooned Malabar is India’s own speciality: natural Arabica exposed to monsoon winds on the coast, which swells the beans and gives a low-acid, heavy-bodied cup used in espresso blends.',
        ],
      },
      {
        title: 'Grades and cupping',
        paras: [
          'Indian green coffee is graded by bean size (screen), defects and processing, for example Plantation A, Arabica Cherry AB or Robusta Parchment AB. Every lot is sampled and cupped before shipment, and ships in 60 kg jute bags, with hermetic liners on request.',
        ],
      },
      whyUs('Indian coffee'),
    ],
    table: { title: 'Indian coffee products', groups: [{ title: 'Coffee', category: 'indian-coffee' }] },
    featured: ['green-coffee-beans', 'indian-arabica-coffee', 'indian-robusta-coffee', 'roasted-coffee-beans'],
    guides: ['indian-coffee-arabica-robusta-monsooned', 'indian-coffee-grades-plantation-cherry-robusta', 'importing-green-coffee-beans-from-india'],
    related: [...CORE, 'black-pepper-exporter-in-india', 'cardamom-exporter-in-india'],
    faqs: [
      q('What is Monsooned Malabar coffee?', 'Natural Arabica exposed to monsoon winds on India’s west coast, which gives large pale beans and a low-acid, full-bodied cup.'),
      q('Do you send cupping samples?', 'Yes, every lot is sampled and cupped before shipment.'),
      ...commonFaqs('coffee', { steam: false }),
    ],
  },

  {
    slug: 'psyllium-husk-exporter-in-india',
    categoryPage: true,
    category: 'superfoods-functional-seeds',
    crumb: 'Psyllium husk exporter',
    metaTitle: 'Psyllium Husk Exporter, Supplier & Manufacturer in India',
    description: 'Psyllium husk exporter in India: 85% to 99% purity husk and powder, seeds, plus moringa powder, basil seeds, makhana and quinoa. Tested, FOB/CIF Mumbai.',
    keywords: ['psyllium husk exporter in India', 'psyllium husk supplier India', 'isabgol exporter', 'psyllium husk powder 99%', 'moringa powder exporter India', 'basil seeds exporter', 'makhana exporter India', 'superfoods exporter India'],
    eyebrow: 'Psyllium · moringa · superfoods',
    h1: 'Psyllium husk and superfoods exporter in India',
    lead: 'Psyllium husk and powder from 85% to 99% purity, psyllium seeds, moringa leaf powder, basil seeds, makhana, quinoa and amaranth.',
    image: '/images/catalog/psyllium-husk.webp',
    imageAlt: 'Psyllium husk',
    quote: 'Psyllium husk',
    facts: [{ label: 'Psyllium purity', value: '85%, 95%, 98%, 99%' }, { label: 'Forms', value: 'Husk, powder, seeds' }, { label: 'HS code', value: '1211.90' }, { label: 'Origin', value: 'Gujarat and Rajasthan' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Psyllium from its home in India',
        paras: [
          'India supplies most of the world’s psyllium (isabgol), grown in north Gujarat and Rajasthan and processed around Unjha. The husk is separated from the seed and graded by purity: 99% and 98% for pharmaceutical and supplement makers, 95% and 85% for food and feed.',
        ],
      },
      {
        title: 'What buyers check',
        list: [
          'Purity and light extraneous matter.',
          'Swell volume (ml per gram), which shows how well the husk absorbs water.',
          'Moisture, ash, mesh size for powder, and microbiology including Salmonella.',
        ],
      },
      {
        title: 'Other superfoods',
        paras: [
          'Moringa leaf powder, moringa seeds, basil (sabja) seeds, garden cress seeds, makhana (fox nuts), quinoa, amaranth and wheatgrass powder can ship with psyllium in one container.',
        ],
      },
      whyUs('psyllium and superfoods'),
    ],
    table: { title: 'Psyllium and superfoods', groups: [{ title: 'Superfoods', category: 'superfoods-functional-seeds' }] },
    featured: ['psyllium-husk', 'psyllium-husk-powder', 'moringa-leaf-powder', 'makhana'],
    guides: ['psyllium-husk-purity-grades', 'moringa-leaf-powder-export-guide', 'makhana-fox-nut-export-guide'],
    related: [...CORE, 'herbs-exporter-in-india'],
    faqs: [
      q('Which psyllium purity should I buy?', '99% or 98% for pharmaceuticals and supplements, 95% for food use, and 85% for feed and economy uses.'),
      q('What is swell volume?', 'How much the husk swells in water, in ml per gram. Higher purity husk swells more.'),
      ...commonFaqs('psyllium husk', { steam: false }),
    ],
  },

  {
    slug: 'animal-feed-exporter-in-india',
    categoryPage: true,
    category: 'animal-bird-feed',
    crumb: 'Animal feed exporter',
    metaTitle: 'Animal and Bird Feed Exporter & Manufacturer in India',
    description: 'Animal and bird feed exporter in India: feed maize, sorghum, millets, canary seed, bird seed mixes, soybean meal, rice bran, groundnut cake and guar meal. FOB/CIF Mumbai.',
    keywords: ['animal feed exporter in India', 'bird feed exporter India', 'feed maize exporter India', 'millet for bird feed', 'guar meal exporter', 'soybean meal exporter India', 'de-oiled rice bran exporter', 'canary seed supplier'],
    eyebrow: 'Feed grains · meals · bird seed',
    h1: 'Animal and bird feed exporter in India',
    lead: 'Feed grains, oilseed meals and bird seed — maize, sorghum, millets, canary seed, soybean meal, rice bran, groundnut cake and guar meal.',
    image: '/images/catalog/feed-maize.webp',
    imageAlt: 'Feed maize',
    quote: 'Animal feed',
    facts: [{ label: 'Range', value: 'Grains, meals, bird seed' }, { label: 'Packing', value: '50 kg PP bags or loose bulk' }, { label: 'Container', value: 'About 24–26 MT per load' }, { label: 'Tests', value: 'Moisture, protein, aflatoxin' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Feed ingredients from India',
        paras: [
          'We supply feed grains and protein meals to feed mills and traders, and clean bird seed to packers of bird food.',
        ],
        list: [
          'Grains: feed maize, sorghum, barley, millets and maize grits.',
          'Protein meals: soybean meal, groundnut cake, de-oiled rice bran, corn gluten meal and guar meal (korma and churi).',
          'Bird seed: bajra, red, white and grey millet, canary seed, buckwheat and ready seed mixes.',
        ],
      },
      {
        title: 'What buyers check',
        paras: [
          'Moisture, protein, fat and fibre for meals; foreign matter, damaged and broken grains for grains; and aflatoxin for both, against your market’s limits. Bird seed is cleaned to a high purity because it is sold in clear retail packs.',
        ],
      },
      whyUs('feed ingredients'),
    ],
    table: { title: 'Feed ingredients', groups: [{ title: 'Feed', category: 'animal-bird-feed' }] },
    featured: ['feed-maize', 'bird-feed-millet', 'canary-seed', 'soybean-meal'],
    guides: ['bird-seed-from-india-millet-canary-mixes', 'guar-meal-korma-churi-for-feed', 'container-loading-weights-20ft-40ft'],
    related: [...CORE, 'sesame-seeds-exporter-in-india'],
    faqs: [
      q('Do you supply bird seed mixes?', 'Yes, ready mixes or single seeds such as millets and canary seed, cleaned for retail packing.'),
      q('Is feed tested for aflatoxin?', 'Yes, against your market’s limits, with the report shared before shipment.'),
      ...commonFaqs('feed ingredients', { steam: false }),
    ],
  },

  {
    slug: 'jaggery-exporter-in-india',
    categoryPage: true,
    category: 'jaggery-natural-sweeteners',
    crumb: 'Jaggery exporter',
    metaTitle: 'Jaggery Exporter, Supplier & Manufacturer in India',
    description: 'Jaggery exporter in India: blocks, cubes, powder, liquid, organic, palm and coconut jaggery, chemical-free on request, in retail packs or bulk. Private label, FOB/CIF.',
    keywords: ['jaggery exporter in India', 'jaggery supplier India', 'jaggery powder exporter', 'organic jaggery exporter', 'gur exporter India', 'jaggery cubes supplier', 'palm jaggery exporter', 'Kolhapur jaggery'],
    eyebrow: 'Jaggery · gur',
    h1: 'Jaggery exporter in India',
    lead: 'Sugarcane jaggery as blocks, cubes, powder and liquid, plus organic, palm, date-palm and coconut jaggery, chemical-free on request.',
    image: '/images/catalog/jaggery-powder.webp',
    imageAlt: 'Indian jaggery powder',
    quote: 'Jaggery',
    facts: [{ label: 'Forms', value: 'Blocks, cubes, powder, liquid' }, { label: 'Types', value: 'Cane, organic, palm, coconut' }, { label: 'HS code', value: '1701.13' }, { label: 'Packing', value: 'Retail packs or 25 kg bags' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'India’s traditional sweetener',
        paras: [
          'Jaggery (gur) is unrefined sugar made by boiling sugarcane juice until it sets. It keeps the molasses that refined sugar loses, so it has a caramel taste and a golden to dark brown colour. India makes most of the world’s jaggery, with well-known centres in Maharashtra (Kolhapur) and Uttar Pradesh.',
        ],
      },
      {
        title: 'Forms and what buyers check',
        list: [
          'Blocks and cubes: for retail and Indian grocery stores.',
          'Powder (granules): for bakery, beverages and easy home use.',
          'Liquid jaggery: for food manufacturing and sweets.',
          'Checks: colour, moisture (low for powder), sucrose and reducing sugars, insoluble matter, and whether chemical clarifiers were used.',
        ],
      },
      whyUs('jaggery'),
    ],
    table: { title: 'Jaggery products', groups: [{ title: 'Jaggery', category: 'jaggery-natural-sweeteners' }] },
    featured: ['jaggery-powder', 'jaggery-blocks', 'jaggery-cubes', 'organic-jaggery'],
    guides: ['jaggery-export-guide', 'jaggery-powder-vs-blocks', 'organic-jaggery-from-india'],
    related: [...CORE, 'desiccated-coconut-exporter-in-india'],
    faqs: [
      q('Is your jaggery chemical-free?', 'Chemical-free jaggery made without sulphur or synthetic clarifiers is available on request, and organic jaggery with certification.'),
      q('How should jaggery be packed for export?', 'In moisture-proof packs or lined bags, because jaggery absorbs moisture in humid conditions.'),
      ...commonFaqs('jaggery', { steam: false }),
    ],
  },

  {
    slug: 'raisins-exporter-in-india',
    categoryPage: true,
    category: 'raisins',
    crumb: 'Raisins exporter',
    metaTitle: 'Raisins Exporter, Supplier & Manufacturer in India',
    description: 'Raisins exporter in India: green, golden and black seedless raisins from Nashik and Sangli, graded by size, low-SO2 on request, in 10 kg cartons or retail packs. FOB/CIF.',
    keywords: ['raisins exporter in India', 'raisins supplier India', 'Indian green raisins exporter', 'golden raisins exporter', 'black raisins India', 'Nashik raisins', 'Sangli raisins exporter', 'kishmish exporter'],
    eyebrow: 'Raisins · kishmish',
    h1: 'Raisins exporter in India',
    lead: 'Green, golden and black seedless raisins from Maharashtra and Karnataka, graded by size and colour, in cartons or retail packs.',
    image: '/images/catalog/green-raisins.webp',
    imageAlt: 'Indian green raisins',
    quote: 'Raisins',
    facts: [{ label: 'Types', value: 'Green, golden, black' }, { label: 'Origin', value: 'Nashik, Sangli, Karnataka' }, { label: 'HS code', value: '0806.20' }, { label: 'Packing', value: '10 kg cartons, retail packs' }, FACTS.moq(), FACTS.terms],
    sections: [
      {
        title: 'Indian raisins, by colour',
        paras: [
          'Most Indian raisins are made from Thompson seedless grapes grown around Nashik and Sangli in Maharashtra and Vijayapura in Karnataka. The drying method decides the colour.',
        ],
        list: [
          'Green raisins: shade-dried with a light treatment that keeps a green-gold colour; the classic Indian raisin.',
          'Golden raisins: treated to keep a bright yellow colour, for bakery and premium packs.',
          'Black raisins: sun-dried, naturally dark and sweet.',
        ],
      },
      {
        title: 'What buyers check',
        paras: [
          'Size (count per 100 g), colour uniformity, moisture, sulphur dioxide where used (low-SO2 on request), damaged or mouldy berries and capstems. Raisins ship in lined 10 kg cartons, and refrigerated containers are advised for long voyages in hot months.',
        ],
      },
      whyUs('raisins'),
    ],
    table: { title: 'Raisins', groups: [{ title: 'Raisins', category: 'raisins' }] },
    featured: ['green-raisins', 'golden-raisins', 'black-raisins'],
    guides: ['indian-raisins-green-golden-black', 'raisin-quality-specs-size-moisture'],
    related: [...CORE, 'jaggery-exporter-in-india'],
    faqs: [
      q('What is the difference between green and golden raisins?', 'Both come from seedless grapes. Green raisins are shade-dried and keep a green-gold colour; golden raisins are treated to stay bright yellow.'),
      q('Do you supply low-sulphur raisins?', 'Yes, low-SO2 raisins are available on request.'),
      ...commonFaqs('raisins', { steam: false }),
    ],
  },
];
