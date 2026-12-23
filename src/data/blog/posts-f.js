// Buyer guides, part F: coffee, superfoods, feed, FMCG, jaggery and raisins.
// Same shape as src/data/blog.js; merged there. Each guide links to the matching "exporter in India" page.
import { getProduct } from '../products';

const team = 'Sunita Agri Exports Export Team';
const img = (slug, fallback = '/images/scenes/market-packs.webp') => getProduct(slug)?.image || fallback;

export const postsF = [
  {
    slug: 'indian-coffee-grades-plantation-cherry-robusta',
    image: img('indian-arabica-coffee'),
    title: 'Indian Coffee Grades Explained: Plantation, Cherry, Parchment and AB',
    excerpt: 'How Indian green coffee is named and graded — Arabica Plantation and Cherry, Robusta Parchment and Cherry, PB, A, AB and AA — and what roasters should specify.',
    date: '2026-11-25',
    author: team,
    readTime: '5 min',
    tags: ['Coffee', 'Quality Grades'],
    content: `
      <p>Indian coffee grade names look confusing at first, but they follow a simple pattern: the species, the processing method, then the bean size.</p>
      <h2>Species and processing</h2>
      <ul>
        <li><strong>Arabica Plantation:</strong> washed (wet-processed) Arabica — clean, bright cups.</li>
        <li><strong>Arabica Cherry:</strong> natural (dry-processed) Arabica — fuller body.</li>
        <li><strong>Robusta Parchment:</strong> washed Robusta — cleaner than most Robusta.</li>
        <li><strong>Robusta Cherry:</strong> natural Robusta — heavy body for espresso and instant coffee.</li>
      </ul>
      <h2>Bean size grades</h2>
      <p>Beans are screened by size. AA is the largest screen, A and AB are large to medium beans, PB (peaberry) is the single round bean from a cherry that holds one seed instead of two, and C and smaller grades are used in blends. Each grade allows a set level of defects.</p>
      <h2>Monsooned Malabar</h2>
      <p>India’s speciality: natural Arabica exposed to monsoon winds on the west coast. The beans swell and turn pale gold, and the cup becomes low in acidity with heavy body — popular in espresso blends.</p>
      <h2>What roasters should specify</h2>
      <p>Species, processing, grade, crop year, moisture (usually max about 12.5%), defects and a cupping sample. Our earlier guide covers <a href="/blog/indian-coffee-arabica-robusta-monsooned/">Arabica, Robusta and Monsooned Malabar</a> in more depth.</p>
      <p>See our <a href="/indian-coffee-exporter/">Indian coffee exporter page</a> for the range.</p>
    `,
  },
  {
    slug: 'importing-green-coffee-beans-from-india',
    image: img('green-coffee-beans'),
    title: 'Importing Green Coffee Beans from India: A Roaster’s Checklist',
    excerpt: 'From cupping samples to jute bags and container loads: what roasters and importers need to agree when buying green coffee from India.',
    date: '2026-11-23',
    author: team,
    readTime: '4 min',
    tags: ['Coffee', 'Importing Guide'],
    content: `
      <p>Indian green coffee is shade-grown in the hills of Karnataka, Kerala and Tamil Nadu. It offers clean washed Arabicas, heavy Robustas and the unique Monsooned Malabar. Here is what to agree before you buy.</p>
      <h2>1. Cup first</h2>
      <p>Ask for a pre-shipment sample from the actual lot and cup it. Agree that the shipment must match the approved sample.</p>
      <h2>2. Name the grade</h2>
      <p>State species, processing and size, for example Arabica Plantation A or Robusta Cherry AB. See our <a href="/blog/indian-coffee-grades-plantation-cherry-robusta/">guide to Indian coffee grades</a>.</p>
      <h2>3. Moisture and defects</h2>
      <p>Moisture is usually kept to about 12.5% or lower, and each grade allows a set number of defects. Both should be in the contract.</p>
      <h2>4. Packing</h2>
      <p>Green coffee ships in 60 kg jute bags. Hermetic liners help keep freshness on long voyages.</p>
      <h2>5. Container load</h2>
      <p>A 20 ft container typically carries about 320 bags of 60 kg — roughly 19.2 MT.</p>
      <h2>6. Documents</h2>
      <p>Invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate and any certificates your market requires.</p>
      <p>See <a href="/products/indian-coffee/green-coffee-beans/">green coffee beans</a> and our <a href="/indian-coffee-exporter/">Indian coffee exporter page</a>.</p>
    `,
  },
  {
    slug: 'moringa-leaf-powder-export-guide',
    image: img('moringa-leaf-powder', '/images/scenes/spoons-herbs.webp'),
    title: 'Moringa Leaf Powder from India: Colour, Quality and Testing',
    excerpt: 'What separates good moringa leaf powder from poor: drying, colour, mesh, moisture, microbiology and heavy-metal testing for supplement and food brands.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Superfoods', 'Moringa'],
    content: `
      <p>India is one of the largest growers of moringa (Moringa oleifera), mainly in Tamil Nadu and Andhra Pradesh. Moringa leaf powder is sold as a supplement, a tea and an ingredient in smoothies and health foods.</p>
      <h2>Drying makes the difference</h2>
      <p>Leaves dried quickly in the shade or at low temperature keep a bright green colour and a fresh, grassy taste. Leaves dried slowly in the sun turn brown and lose quality. Colour is the first thing buyers look at.</p>
      <h2>What buyers check</h2>
      <ul>
        <li>Colour: bright green, not olive or brown.</li>
        <li>Mesh size: fine powder for capsules and drinks.</li>
        <li>Moisture and ash.</li>
        <li>Microbiology: total plate count, yeast and mould, E. coli and Salmonella.</li>
        <li>Heavy metals and pesticide residues for your market.</li>
      </ul>
      <h2>Forms</h2>
      <p>Powder, cut leaves for tea, and moringa seeds. Powder ships in lined bags or cartons, and in private-label retail packs.</p>
      <p>See <a href="/products/superfoods-functional-seeds/moringa-leaf-powder/">moringa leaf powder</a> and our <a href="/psyllium-husk-exporter-in-india/">psyllium and superfoods exporter page</a>.</p>
    `,
  },
  {
    slug: 'makhana-fox-nut-export-guide',
    image: img('makhana', '/images/scenes/market-packs.webp'),
    title: 'Makhana (Fox Nuts) from India: Sizes, Grades and Packing',
    excerpt: 'Where makhana comes from, how popped fox nuts are graded by size and colour, and how to pack this light, bulky snack for export.',
    date: '2026-11-22',
    author: team,
    readTime: '4 min',
    tags: ['Superfoods', 'Makhana'],
    content: `
      <p>Makhana — fox nuts or lotus seeds — are the popped seeds of the Euryale ferox water plant. Almost all of India’s makhana comes from the Mithila region of Bihar. Light, crunchy and high in protein for a snack, it has become a popular health food worldwide.</p>
      <h2>How it is graded</h2>
      <p>Popped makhana is graded mainly by size and colour: bigger, whiter, evenly popped pieces fetch the highest price and go into premium snack packs; smaller pieces are used in cooking and flavoured snacks. Broken pieces and dark spots lower the grade.</p>
      <h2>What buyers check</h2>
      <ul>
        <li>Size and colour uniformity.</li>
        <li>Moisture: makhana must stay crisp, so moisture is kept low.</li>
        <li>Broken and unpopped pieces.</li>
        <li>Microbiology and pesticide residues.</li>
      </ul>
      <h2>Packing</h2>
      <p>Makhana is very light and bulky, so a container fills by volume long before weight. It is packed in moisture-proof bags or cartons, and is a good line to add to a <a href="/mixed-container/">mixed container</a> with heavier goods.</p>
      <p>See <a href="/products/superfoods-functional-seeds/makhana/">makhana</a> and our <a href="/psyllium-husk-exporter-in-india/">superfoods exporter page</a>.</p>
    `,
  },
  {
    slug: 'bird-seed-from-india-millet-canary-mixes',
    image: img('bird-feed-millet', '/images/scenes/grain-scoop.webp'),
    title: 'Bird Seed from India: Millets, Canary Seed and Seed Mixes',
    excerpt: 'The millets and seeds used in bird food, how they are cleaned for retail packs, and what bird-food packers check before buying from India.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Animal Feed', 'Bird Seed'],
    content: `
      <p>Bird food is sold in clear packs where every seed is visible, so it has to be cleaner than most feed. India grows many of the millets bird-food packers use.</p>
      <h2>The main seeds</h2>
      <ul>
        <li><strong>Millets:</strong> white, red and grey millet and bajra (pearl millet) — the base of most seed mixes.</li>
        <li><strong>Canary seed:</strong> for canaries and finches.</li>
        <li><strong>Sorghum (milo), buckwheat and maize grits:</strong> for larger birds and wild-bird mixes.</li>
        <li><strong>Ready mixes:</strong> blended to the buyer’s recipe.</li>
      </ul>
      <h2>Cleaning</h2>
      <p>Seeds are machine-cleaned and graded to remove dust, stones, stems and broken seed. Dust-free seed matters to bird keepers and to how the pack looks on the shelf.</p>
      <h2>What packers check</h2>
      <p>Purity, dust, moisture, germination where relevant, insect damage and, for some markets, aflatoxin and pesticide residues. Seed ships in 25–50 kg bags or as retail packs.</p>
      <p>See <a href="/products/animal-bird-feed/bird-feed-millet/">bird feed millet</a> and our <a href="/animal-feed-exporter-in-india/">animal and bird feed exporter page</a>.</p>
    `,
  },
  {
    slug: 'guar-meal-korma-churi-for-feed',
    image: img('roasted-guar-korma-meal', '/images/scenes/grain-scoop.webp'),
    title: 'Guar Meal for Animal Feed: Korma, Churi and Protein Levels',
    excerpt: 'What guar korma and churi are, how their protein levels differ, why roasting matters and how feed mills use guar meal from India.',
    date: '2026-11-22',
    author: team,
    readTime: '4 min',
    tags: ['Animal Feed', 'Guar Meal'],
    content: `
      <p>India grows most of the world’s guar, mainly in Rajasthan, Haryana and Gujarat. The seed is processed for <a href="/products/herbs-botanicals/guar-gum/">guar gum</a>, and the by-products — korma and churi — are protein-rich feed ingredients.</p>
      <h2>Korma and churi</h2>
      <ul>
        <li><strong>Guar korma:</strong> mainly the germ of the seed, with high protein — often roughly in the 50% range.</li>
        <li><strong>Guar churi:</strong> husk and germ together, with lower protein — often in the 30–40% range.</li>
        <li><strong>Guar meal:</strong> blends of the two, traded on protein content.</li>
      </ul>
      <h2>Why roasting matters</h2>
      <p>Raw guar meal contains compounds that can reduce feed intake and digestibility. Roasted or toasted korma is heat-treated to reduce them, which makes it more suitable for poultry and cattle feed.</p>
      <h2>What feed mills check</h2>
      <p>Protein, fat, fibre, moisture, sand and silica, and aflatoxin. Guar meal ships in 50 kg bags and loads by weight.</p>
      <p>See <a href="/products/animal-bird-feed/roasted-guar-korma-meal/">roasted guar korma</a> and our <a href="/animal-feed-exporter-in-india/">animal feed exporter page</a>.</p>
    `,
  },
  {
    slug: 'indian-snacks-namkeen-export-guide',
    image: img('snacks-namkeen', '/images/scenes/grocery-shelf.webp'),
    title: 'Exporting Indian Snacks and Namkeen: Shelf Life, Labels and Loads',
    excerpt: 'How to stock Indian snacks and namkeen abroad: shelf life and best-before dates, labelling rules, carton planning and shipping them in mixed containers.',
    date: '2026-11-25',
    author: team,
    readTime: '5 min',
    tags: ['FMCG', 'Snacks'],
    content: `
      <p>Namkeen — bhujia, mixtures, chips, mathri and the rest — is one of the fastest-selling categories in any Indian grocery store abroad. It is also the category where shelf life and labelling cause the most problems. Here is how to get it right.</p>
      <h2>Shelf life and dates</h2>
      <p>Fried snacks usually have a shelf life of several months, and some much less. Transit and customs clearance use part of it. Ask for the manufacturing date of each line before stuffing, and plan quantities you can sell well before the best-before date. We check dates before cartons go into the container.</p>
      <h2>Labelling</h2>
      <p>Most markets require labels in their language with ingredients, allergens, net weight, best-before date and importer details. Some brands print export packs; others need a sticker. Check your country’s rules before you order.</p>
      <h2>Light, bulky cartons</h2>
      <p>Snacks are light and fill a container by volume. That makes them ideal to combine with heavy lines such as rice, atta and pulses in one <a href="/mixed-container/">mixed container</a>: the heavy goods use the weight allowance and the snacks use the space.</p>
      <h2>Handle with care</h2>
      <p>Packs crush easily, so snack cartons go on top in the load plan and are not stacked under heavy bags.</p>
      <p>See <a href="/products/foodstuff-fmcg/snacks-namkeen/">snacks and namkeen</a> and our <a href="/indian-grocery-exporter/">Indian grocery exporter page</a>.</p>
    `,
  },
  {
    slug: 'planning-an-indian-fmcg-mixed-container',
    image: '/images/scenes/pack-cartons.webp',
    title: 'Planning an Indian FMCG Mixed Container: Cartons, Expiry and Weight',
    excerpt: 'A practical way to plan a mixed container of Indian FMCG brands: building the list, balancing weight and volume, checking expiry dates and labelling.',
    date: '2026-11-23',
    author: team,
    readTime: '5 min',
    tags: ['FMCG', 'Mixed Container'],
    content: `
      <p>A mixed container lets an Indian grocery store or distributor bring in dozens or hundreds of products at once from one supplier. Planning it well is the difference between a full, profitable container and one that is half air or overweight.</p>
      <h2>1. Build the list by velocity</h2>
      <p>Start with your fastest sellers — atta, rice, dals, spices, snacks, biscuits, tea — and add new lines in small quantities to test them.</p>
      <h2>2. Balance weight and volume</h2>
      <p>Heavy goods (rice, atta, pulses, oil, ghee) reach the weight limit quickly; light goods (snacks, papad, puffed products) fill space. Mixing both uses the container fully. As a rough guide, a 20 ft container holds about 25–28 m³ of cartons in practice, and a 40 ft high cube about 60–68 m³, within the weight limits of each.</p>
      <h2>3. Check expiry dates</h2>
      <p>Ask for manufacturing dates before stuffing, and plan quantities you can sell well before best-before. Short-life items like some sweets and snacks need the most care.</p>
      <h2>4. Labelling and import rules</h2>
      <p>Confirm language, ingredient and allergen labels for your market, and whether any product (for example some dairy or meat-containing items) is restricted.</p>
      <h2>5. One set of documents</h2>
      <p>A mixed container ships with one invoice, one packing list and one bill of lading, which keeps customs and accounting simple.</p>
      <p>Our <a href="/blog/mixed-container-checklist-for-importers/">first mixed container checklist</a> and <a href="/mixed-container/">mixed container planner</a> help you start. See the range on our <a href="/indian-grocery-exporter/">Indian grocery exporter page</a>.</p>
    `,
  },
  {
    slug: 'jaggery-powder-vs-blocks',
    image: img('jaggery-blocks', '/images/scenes/market-packs.webp'),
    title: 'Jaggery Powder vs Jaggery Blocks: Which Is Right for Your Market?',
    excerpt: 'Blocks, cubes, powder or liquid: how each form of Indian jaggery is used, how it keeps in transit and which buyers prefer which.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Jaggery'],
    content: `
      <p>Jaggery is the same product in every form — unrefined cane sugar — but the form changes who buys it and how well it travels.</p>
      <h2>Blocks</h2>
      <p>The traditional form, sold by weight in Indian grocery stores and used in home cooking and sweets. Blocks are cheapest to make but can be hard to break and can sweat in humid conditions.</p>
      <h2>Cubes</h2>
      <p>Small, even pieces that are easy to use with tea or as a sweet. Popular in retail packs.</p>
      <h2>Powder (granules)</h2>
      <p>Free-flowing and easy to measure, so it is the choice for bakery, beverages, health-food brands and buyers replacing sugar. It needs low moisture and good packing to stop it caking.</p>
      <h2>Liquid jaggery</h2>
      <p>Used by food manufacturers and sweet makers who want jaggery in syrup form.</p>
      <h2>How it travels</h2>
      <p>Jaggery absorbs moisture. Whatever the form, pack it in moisture-proof bags or lined cartons, and keep it away from heat in the load plan.</p>
      <p>Our <a href="/blog/jaggery-export-guide/">jaggery import guide</a> covers specifications. See the range on our <a href="/jaggery-exporter-in-india/">jaggery exporter page</a>.</p>
    `,
  },
  {
    slug: 'organic-jaggery-from-india',
    image: img('organic-jaggery', '/images/scenes/market-packs.webp'),
    title: 'Organic and Chemical-Free Jaggery from India: What to Ask For',
    excerpt: 'The difference between organic and chemical-free jaggery, the certificates organic buyers need, and the specifications to put in the contract.',
    date: '2026-11-22',
    author: team,
    readTime: '4 min',
    tags: ['Jaggery', 'Organic'],
    content: `
      <p>Health-food buyers often ask for “organic” or “chemical-free” jaggery. The two are not the same, and the difference matters for your label.</p>
      <h2>Chemical-free</h2>
      <p>Some jaggery makers use clarifiers and sulphur compounds to lighten the colour. Chemical-free jaggery is made without them, using only natural clarifiers. It is usually darker — a darker colour is often a good sign.</p>
      <h2>Organic</h2>
      <p>Organic jaggery is made from sugarcane grown without synthetic pesticides and fertilisers, under an organic certification. To sell it as organic you need certification recognised in your market — for example under India’s NPOP, the EU or the USDA organic programme — and the transaction certificates that go with each shipment.</p>
      <h2>What to specify</h2>
      <ul>
        <li>Organic certification and the standard, or “chemical-free” with no sulphur.</li>
        <li>Form: blocks, cubes or powder.</li>
        <li>Moisture, sucrose and reducing sugars, insoluble matter.</li>
        <li>Packing and labelling for your market.</li>
      </ul>
      <p>See <a href="/products/jaggery-natural-sweeteners/organic-jaggery/">organic jaggery</a> and our <a href="/jaggery-exporter-in-india/">jaggery exporter page</a>.</p>
    `,
  },
  {
    slug: 'indian-raisins-green-golden-black',
    image: img('green-raisins', '/images/scenes/market-packs.webp'),
    title: 'Indian Raisins Explained: Green, Golden and Black',
    excerpt: 'How Indian green, golden and black raisins are made, how they differ in taste and colour, and which one suits retail, bakery and sweets.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Raisins'],
    content: `
      <p>India is a major producer of raisins, mainly from Thompson seedless grapes grown around Nashik and Sangli in Maharashtra and Vijayapura in Karnataka. The way the grapes are dried decides the colour.</p>
      <h2>Green raisins</h2>
      <p>The classic Indian raisin. Grapes are dipped in a drying solution and dried in the shade, which keeps a green to golden-green colour and a sweet, slightly tangy taste. Popular in Indian sweets, rice dishes and retail packs.</p>
      <h2>Golden raisins</h2>
      <p>Treated so they keep a bright yellow colour, then dried. They look premium and are used in bakery, cereals and gift packs.</p>
      <h2>Black raisins</h2>
      <p>Sun-dried without treatment, so they turn dark and taste very sweet. Often sold as a natural, untreated option.</p>
      <h2>Which to choose</h2>
      <ul>
        <li>Indian grocery and sweets: green raisins.</li>
        <li>Bakery and premium packs: golden raisins.</li>
        <li>Natural and health-food lines: black raisins.</li>
      </ul>
      <p>See <a href="/products/raisins/green-raisins/">green raisins</a> and our <a href="/raisins-exporter-in-india/">raisins exporter page</a>.</p>
    `,
  },
  {
    slug: 'raisin-quality-specs-size-moisture',
    image: img('golden-raisins', '/images/scenes/market-packs.webp'),
    title: 'Raisin Quality Specs: Size, Moisture, SO2 and Packing',
    excerpt: 'The specifications importers use for Indian raisins — count per 100 g, colour, moisture, sulphur dioxide, damaged berries and capstems — and how to ship them.',
    date: '2026-11-22',
    author: team,
    readTime: '4 min',
    tags: ['Raisins', 'Quality'],
    content: `
      <p>Raisins are a natural product, so two lots of the same type can look and taste different. A clear specification keeps your shipments consistent.</p>
      <h2>Size</h2>
      <p>Raisins are graded by count per 100 g: fewer berries per 100 g means bigger raisins and a higher price. State the count range you need.</p>
      <h2>Colour</h2>
      <p>Uniform colour within the type — green, golden or black — matters for retail packs. Agree a reference sample.</p>
      <h2>Moisture</h2>
      <p>Usually around 13–15%; Indian food rules allow 15% at most. Too dry and raisins are hard; too moist and they can ferment or grow mould.</p>
      <h2>Sulphur dioxide</h2>
      <p>Golden raisins and some green raisins are treated with sulphur dioxide to hold colour. Many markets limit SO2 (the EU allows 2,000 mg/kg in dried grapes, and sulphites above 10 mg/kg must be on the label), and some buyers want low-SO2 raisins. State the limit you need.</p>
      <h2>Defects</h2>
      <p>Damaged, mouldy and sugared berries, capstems and foreign matter, each with its own limit.</p>
      <h2>Packing and shipping</h2>
      <p>Raisins ship in 10 kg cartons with food-grade liners, or in retail packs. On long voyages in hot months a refrigerated container helps keep quality.</p>
      <p>See our <a href="/raisins-exporter-in-india/">raisins exporter page</a> for green, golden and black raisins.</p>
    `,
  },
  {
    slug: 'rnr-bpt-mtu-hmt-rice-full-forms',
    image: img('rnr-rice'),
    title: 'RNR, BPT, MTU 1010 and HMT Rice: Full Forms and Meaning',
    excerpt: 'What the letters in RNR, BPT, MTU 1010, HMT and IR64 rice stand for, where each variety is grown and how buyers specify it.',
    date: '2026-12-16',
    author: team,
    readTime: '4 min',
    tags: ['Rice', 'Varieties'],
    content: `
      <p>Indian non-basmati rice is sold by variety code, not by brand. Most codes are the initials of the research station that bred the variety, which is why buyers ask what RNR, BPT or MTU "stands for". This guide answers that and shows how each variety is used.</p>
      <h2>What the codes mean</h2>
      <ul>
        <li><strong>RNR (RNR 15048, Telangana Sona):</strong> RNR stands for Rajendranagar in Hyderabad, home of the rice research centre of Professor Jayashankar Telangana State Agricultural University. RNR 15048 was released in 2015. It is a fine, medium-grain rice with a low glycaemic profile, sold raw and steam. See <a href="/products/rice/rnr-rice/">RNR rice</a>.</li>
        <li><strong>BPT (BPT 5204, Samba Mahsuri):</strong> BPT refers to Bapatla in Andhra Pradesh. It is a fine, medium-grain rice from Andhra Pradesh and Telangana, close to Sona Masoori in use. See <a href="/products/rice/bpt-rice/">BPT rice</a>.</li>
        <li><strong>MTU (MTU 1010):</strong> MTU stands for Maruteru, the Andhra Pradesh Rice Research Institute in West Godavari district where the variety was bred. Farmers also call MTU 1010 Cotton Dora Sannalu. It is a long-grain rice traded raw and parboiled. See <a href="/products/rice/mtu-1010-rice/">MTU 1010 rice</a>.</li>
        <li><strong>HMT:</strong> not a research-station code. The variety was selected in the 1980s by Dadaji Ramaji Khobragade, a farmer in Nagbhid, Maharashtra, and named after the HMT (Hindustan Machine Tools) wristwatch. It is a small, slender aromatic rice. See <a href="/products/rice/hmt-rice/">HMT rice</a>.</li>
        <li><strong>IR (IR64):</strong> IR refers to the International Rice Research Institute (IRRI) in the Philippines, which released IR64 in 1985.</li>
      </ul>
      <h2>Where each is grown and who buys it</h2>
      <ul>
        <li>RNR and BPT: Telangana and Andhra Pradesh, mainly for Indian grocers and South Indian restaurants abroad.</li>
        <li>MTU 1010: Andhra Pradesh, exported in volume to Africa and Asia.</li>
        <li>HMT: Madhya Pradesh and Maharashtra, usually in 25 kg bags to Indian grocers abroad.</li>
      </ul>
      <h2>How to specify it when you buy</h2>
      <p>For any of these varieties, state the crop year, raw or parboiled, broken percentage, moisture, whether you need Sortex cleaning, and the bag size. Ask for a sample before the first order.</p>
      <p>See all <a href="/non-basmati-rice-exporter-in-india/">non-basmati rice varieties we export</a> or <a href="/contact/">send an enquiry</a>.</p>
    `,
  },
];
