// Buyer guides, part E: herbs, dehydrated onion & garlic, coconut, pulses, flours and oilseeds.
// Same shape as src/data/blog.js; merged there. Each guide links to the matching "exporter in India" page.
import { getProduct } from '../products';

const team = 'Sunita Agri Exports Export Team';
const img = (slug, fallback = '/images/scenes/sacks-spices.webp') => getProduct(slug)?.image || fallback;

export const postsE = [
  {
    slug: 'ashwagandha-root-export-guide',
    image: img('ashwagandha-root', '/images/scenes/spoons-herbs.webp'),
    title: 'Ashwagandha Root from India: Grades, Withanolides and Testing',
    excerpt: 'Where Indian ashwagandha comes from, how roots and powder are graded, what withanolide content means, and the tests supplement makers ask for.',
    date: '2026-11-25',
    author: team,
    readTime: '5 min',
    tags: ['Herbs', 'Ashwagandha'],
    content: `
      <p>Ashwagandha (Withania somnifera) is one of the best-known Ayurvedic herbs and one of India’s largest herbal exports. Supplement, tea and cosmetic makers buy it as whole or cut root, as powder, or as a standardised extract.</p>
      <h2>Where it grows</h2>
      <p>Most Indian ashwagandha root comes from Madhya Pradesh and Rajasthan, where it is grown as a dryland crop and harvested in winter. The roots are washed, dried and graded by thickness and colour: thick, pale, unbranched roots are the top grade; thinner and branched roots are cheaper and often go to powder or extraction.</p>
      <h2>Root only, not leaf</h2>
      <p>In April 2026 India’s Ministry of Ayush and the food authority FSSAI told makers to use ashwagandha root and not the leaf. A court has paused the order for a group of companies, and the case is not finished. Root is the traditional part and the safer choice for every market, so state “root only, no leaf or stem” on the order.</p>
      <h2>Country limits to check</h2>
      <ul>
        <li><strong>Denmark:</strong> banned in food since 2023.</li>
        <li><strong>Poland:</strong> at most 3 g of root powder and 10 mg of withanolides a day.</li>
        <li><strong>Hungary:</strong> at most 250 mg of dried root a day.</li>
      </ul>
      <p>These were the rules in December 2026. They change, so ask your food authority before you print a label.</p>
      <h2>Withanolides</h2>
      <p>Withanolides are the active compounds most buyers measure. In dried root they are typically in the range of about 0.3% to 1.5%, depending on grade and crop. If your product makes a claim on withanolides, buy a standardised extract to a stated percentage, or specify a minimum for the root and test each lot.</p>
      <h2>What to test</h2>
      <ul>
        <li><strong>Identity:</strong> that it is Withania somnifera root, not leaves or another plant.</li>
        <li><strong>Moisture, ash and foreign matter:</strong> the Ayurvedic Pharmacopoeia of India allows at most 7% total ash, 1% acid-insoluble ash and 2% foreign matter.</li>
        <li><strong>Heavy metals:</strong> lead, cadmium, arsenic and mercury.</li>
        <li><strong>Pesticide residues and microbiology</strong> against your market’s limits.</li>
      </ul>
      <h2>Forms and packing</h2>
      <p>Whole and cut roots ship in 20–25 kg PP or jute bags; powder ships in lined bags or cartons. Private-label retail packs are available.</p>
      <h2>Powder or extract?</h2>
      <p>Powder is the whole milled root, with withanolides at their natural level. Extract is concentrated to a stated percentage. For capsules, 80–100 mesh powder flows best; for milk and drink mixes, 40–60 mesh clumps less.</p>
      <p>See <a href="/products/herbs-botanicals/ashwagandha-root/">ashwagandha root</a>, <a href="/products/herbs-botanicals/ashwagandha-root-powder/">ashwagandha root powder</a>, <a href="/products/herbs-botanicals/ashwagandha-extract/">ashwagandha extract</a> and our <a href="/herbs-exporter-in-india/">herbs exporter page</a> for the full range.</p>
    `,
  },
  {
    slug: 'senna-leaves-and-pods-guide',
    image: img('senna-leaves', '/images/scenes/spoons-herbs.webp'),
    title: 'Senna Leaves and Pods from India: Grades, Sennosides and Uses',
    excerpt: 'Tinnevelly senna leaves, pods and powder: how they are graded, what sennoside content means and what herbal tea and pharmaceutical buyers check.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Herbs', 'Senna'],
    content: `
      <p>India is the world’s main source of senna (Cassia angustifolia), grown mainly around Tirunelveli in Tamil Nadu — which is why it is traded as Tinnevelly senna. Leaves and pods are used in herbal teas and in laxative medicines.</p>
      <h2>Leaves, pods and powder</h2>
      <ul>
        <li><strong>Leaves:</strong> whole or cut (tea-bag cut), graded by colour, leaf size and the share of stems.</li>
        <li><strong>Pods:</strong> hand-picked or machine-cleaned, graded by size and colour.</li>
        <li><strong>Powder and extract:</strong> for pharmaceutical use, and for supplements where the law allows them.</li>
      </ul>
      <h2>New rule in the European Union from January 2027</h2>
      <p>Commission Regulation (EU) 2026/2761 bans preparations from the leaf or fruit of senna that contain hydroxyanthracene derivatives, the group sennosides belong to, in food and food supplements. It applies from 6 January 2027. Products that were lawfully on sale before that date may be sold until 3 January 2028. Medicines follow their own law. If you sell senna tea or supplements in the EU, ask your authority before you order. Buyers elsewhere should check whether senna is treated as a food, a supplement or a medicine.</p>
      <h2>Sennosides</h2>
      <p>Sennosides are the active compounds. Pharmaceutical buyers specify a minimum sennoside content and test each lot; tea buyers focus more on colour, cut and cleanliness. Indian leaf usually holds 1.5–3.0%. The US Pharmacopeia asks for at least 2.2% in Tinnevelly pods and 3.4% in Alexandrian pods.</p>
      <h2>What buyers check</h2>
      <p>Colour (green leaves sell higher than yellow or brown), foreign matter and stems, moisture, ash, microbiology, pesticide residues and, for pharma, sennosides. The Ayurvedic Pharmacopoeia of India allows at most 1% foreign matter, 14% total ash and 2% acid-insoluble ash in the leaf. Leaves are usually shipped in pressed bales or bags.</p>
      <p>See <a href="/products/herbs-botanicals/senna-leaves/">senna leaves</a>, <a href="/products/herbs-botanicals/senna-pods/">senna pods</a>, <a href="/products/herbs-botanicals/senna-leaf-powder/">senna leaf powder</a> and our <a href="/herbs-exporter-in-india/">herbs exporter page</a>.</p>
    `,
  },
  {
    slug: 'dehydrated-garlic-flakes-granules-powder',
    image: img('dehydrated-garlic-flakes', '/images/scenes/spoons-light.webp'),
    title: 'Dehydrated Garlic from India: Flakes, Granules and Powder Specs',
    excerpt: 'How Indian dehydrated garlic is made and cut, the specifications seasoning and food makers check, and how to choose between flakes, granules and powder.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Dehydrated Garlic'],
    content: `
      <p>Dehydrated garlic gives food makers garlic flavour without peeling, storage loss or variable quality. Indian garlic is known for its strong pungency, and most of it is dried in Gujarat alongside dehydrated onion.</p>
      <h2>Cuts</h2>
      <ul>
        <li><strong>Flakes (slices):</strong> for soups, sauces and ready meals, and for further milling.</li>
        <li><strong>Chopped and minced:</strong> visible pieces for seasonings and toppings.</li>
        <li><strong>Granules:</strong> free-flowing, for blends, snacks and rubs.</li>
        <li><strong>Powder:</strong> for seasonings, sauces and processed foods.</li>
      </ul>
      <h2>Specifications</h2>
      <p>Moisture (usually max 6% for flakes and granules, and 5% for powder, which is the Indian limit), colour (white to cream), particle size, acid-insoluble ash (max 0.5%), total plate count, coliforms and E. coli, and pesticide residues for your market. Sterilised garlic with low microbial counts is available for ready-to-eat use.</p>
      <h2>Storage</h2>
      <p>Dehydrated garlic absorbs moisture and can cake, so it ships in multi-wall paper bags or cartons with inner liners and should be stored cool and dry.</p>
      <p>See <a href="/products/dehydrated-onion-garlic/dehydrated-garlic-powder/">dehydrated garlic powder</a> and our <a href="/dehydrated-onion-exporter-in-india/">dehydrated onion and garlic exporter page</a>.</p>
    `,
  },
  {
    slug: 'red-white-pink-dehydrated-onion',
    image: img('dehydrated-red-onion-flakes', '/images/scenes/spoons-light.webp'),
    title: 'White, Red or Pink Dehydrated Onion: Which Should You Buy?',
    excerpt: 'How white, red and pink dehydrated onion differ in colour, taste and use, and which cut and colour suits soups, seasonings, salads and snacks.',
    date: '2026-11-23',
    author: team,
    readTime: '4 min',
    tags: ['Dehydrated Onion'],
    content: `
      <p>Most dehydrated onion traded worldwide is white, but red and pink onion have their own buyers. The choice comes down to colour in the finished product and flavour.</p>
      <h2>White onion</h2>
      <p>The standard for powders, soups, sauces and seasonings: a neutral colour that does not change the look of the food, and a clean onion taste. India’s white onion dehydration is centred on Mahuva in Gujarat.</p>
      <h2>Red onion</h2>
      <p>Red onion gives purple-red flakes and a stronger, sweeter taste. It is used where colour shows — salad toppings, snack seasonings, ready meals and Indian dishes.</p>
      <h2>Pink onion</h2>
      <p>Pink onion flakes and powder sit between the two in colour and are popular in some Asian and Middle Eastern markets.</p>
      <h2>Matching cut to use</h2>
      <ul>
        <li>Large flakes (kibbled): soups and slow-cooked dishes.</li>
        <li>Chopped and minced: toppings and visible pieces.</li>
        <li>Granules: dry blends and rubs.</li>
        <li>Powder: seasonings, sauces and snack coatings.</li>
      </ul>
      <p>Our earlier guide covers <a href="/blog/dehydrated-onion-grades-and-uses/">every cut of dehydrated onion</a>. See the full range on our <a href="/dehydrated-onion-exporter-in-india/">dehydrated onion exporter page</a>.</p>
    `,
  },
  {
    slug: 'copra-export-guide-milling-edible',
    image: img('dry-copra', '/images/scenes/market-sorting.webp'),
    title: 'Copra from India: Milling Copra vs Edible Copra',
    excerpt: 'The two kinds of Indian copra, ball and cup edible copra and milling copra for oil, how each is graded and what buyers check.',
    date: '2026-11-23',
    author: team,
    readTime: '4 min',
    tags: ['Coconut', 'Copra'],
    content: `
      <p>Copra is dried coconut kernel. India produces it in Kerala, Tamil Nadu and Karnataka, and buyers want it for one of two reasons: to press for coconut oil, or to eat.</p>
      <h2>What is the difference between milling copra and ball copra?</h2>
      <p>Milling copra is dried coconut kernel sold to oil mills and pressed for coconut oil. Ball copra is a whole kernel dried inside the unbroken nut until it comes loose as one ball, and it is eaten. Milling copra is bought on oil content and ball copra on size, colour and taste, so the two are graded and priced separately.</p>
      <table class="spec-table">
        <thead><tr><th scope="col">Point</th><th scope="col">Milling copra</th><th scope="col">Ball copra</th></tr></thead>
        <tbody>
          <tr><th scope="row">Used for</th><td>Pressing coconut oil; the cake left over goes to animal feed</td><td>Eating, Indian sweets, cooking and temple offerings</td></tr>
          <tr><th scope="row">How it is made</th><td>Nuts are split and the kernel is dried in the sun or a drier</td><td>Whole mature nuts are stored for months until the kernel dries inside the shell</td></tr>
          <tr><th scope="row">Shape</th><td>Cups and broken pieces</td><td>One whole round ball</td></tr>
          <tr><th scope="row">Usual moisture limit</th><td>6%</td><td>7%</td></tr>
          <tr><th scope="row">Bought on</th><td>Oil content, free fatty acid and moisture</td><td>Size, white colour, sweet taste and freedom from mould</td></tr>
        </tbody>
      </table>
      <h2>Milling copra</h2>
      <p>Bought by oil mills for its oil content. What matters is oil percentage, moisture (lower moisture means less mould and better oil) and free fatty acid. Appearance matters less.</p>
      <h2>Edible copra</h2>
      <p>Bought by food makers, sweet shops and Indian grocery stores. It comes in two shapes:</p>
      <ul>
        <li><strong>Ball copra:</strong> whole kernels dried slowly in the shell, sweet and white inside; Karnataka’s Tiptur region is known for it.</li>
        <li><strong>Cup copra:</strong> kernel halves, dried faster.</li>
      </ul>
      <p>Edible copra is graded by size, colour, taste and freedom from mould and rancidity.</p>
      <h2>What buyers check</h2>
      <p>Moisture, oil content, free fatty acid, colour, aflatoxin and damage. Copra ships in bags and should be kept dry to avoid mould.</p>
      <p>See <a href="/products/coconut-products/dry-copra/">dry copra</a> and our <a href="/desiccated-coconut-exporter-in-india/">coconut products exporter page</a>.</p>
    `,
  },
  {
    slug: 'cocopeat-blocks-export-guide',
    image: img('cocopeat', '/images/scenes/warehouse-aisle.webp'),
    title: 'Cocopeat from India: Blocks, Grow Bags and EC Explained',
    excerpt: 'How cocopeat is made from coconut husk, the forms it ships in, and why washed or buffered low-EC cocopeat matters to growers.',
    date: '2026-11-22',
    author: team,
    readTime: '4 min',
    tags: ['Coconut', 'Cocopeat'],
    content: `
      <p>Cocopeat (coir pith) is the spongy material left when coconut husk is processed for fibre. It holds water well, drains freely and is used by greenhouses, nurseries and home gardeners as a growing medium and a peat substitute.</p>
      <h2>Forms</h2>
      <ul>
        <li><strong>Blocks:</strong> compressed, usually around 5 kg, that expand many times when soaked.</li>
        <li><strong>Briquettes and discs:</strong> smaller compressed units for retail.</li>
        <li><strong>Grow bags:</strong> ready-to-plant bags for greenhouse crops.</li>
      </ul>
      <h2>Why EC matters</h2>
      <p>Raw coir pith can be salty. Electrical conductivity (EC) measures that salt. Washed cocopeat has lower EC; buffered cocopeat has also been treated so it does not lock up nutrients. Greenhouse growers usually want low-EC, buffered material.</p>
      <h2>What buyers check</h2>
      <p>EC, pH, moisture, expansion volume, fibre and sand content, and block weight. Compressed cocopeat is dense, so containers are usually loaded to weight.</p>
      <p>See <a href="/products/coconut-products/cocopeat/">cocopeat</a> and our <a href="/desiccated-coconut-exporter-in-india/">coconut products exporter page</a>.</p>
    `,
  },
  {
    slug: 'kabuli-chickpea-sizes-explained',
    image: img('kabuli-chickpeas'),
    title: 'Kabuli Chickpea Sizes Explained: 7 mm to 12 mm and Counts',
    excerpt: 'How Indian kabuli chickpeas are sized by millimetre and count, which sizes suit retail, canning and hummus, and what else to specify.',
    date: '2026-11-25',
    author: team,
    readTime: '4 min',
    tags: ['Pulses', 'Chickpeas'],
    content: `
      <p>Kabuli (white) chickpeas are sold by size, and size sets the price. Bigger chickpeas look better in a retail pack and command a premium; smaller ones are fine for hummus, flour and canning.</p>
      <h2>Millimetre sizes and counts</h2>
      <p>Chickpeas are screened by size — commonly 7 mm, 8 mm, 9 mm and up to 12 mm — and traded by count, the number of seeds in an ounce. A lower count means bigger seeds. As a guide, 42/44 is sold as about 11–12 mm, 44/46 as 10–11 mm, 58/60 as 8–9 mm and 75/80 as 7–8 mm. Sellers round the millimetres differently, so order by count and approve a sample.</p>
      <h2>Which size for which use</h2>
      <ul>
        <li><strong>Large (10–12 mm):</strong> premium retail packs and salads.</li>
        <li><strong>Medium (8–9 mm):</strong> everyday retail and food service.</li>
        <li><strong>Small (7–8 mm):</strong> hummus, canning, flour and price-sensitive markets.</li>
      </ul>
      <h2>Other specifications</h2>
      <p>Moisture (usually max 12%), purity, foreign matter, split and damaged seeds, weevilled seeds and colour. Lots are Sortex-cleaned and fumigated where the destination requires it.</p>
      <p>See <a href="/products/pulses-legumes/kabuli-chickpeas/">kabuli chickpeas</a> and our <a href="/pulses-exporter-in-india/">pulses exporter page</a>.</p>
    `,
  },
  {
    slug: 'toor-chana-moong-dal-specs-for-importers',
    image: img('split-toor-dal'),
    title: 'Toor, Chana, Moong and Urad Dal: Specifications for Importers',
    excerpt: 'The specifications that matter when importing Indian dals: moisture, purity, polish, broken and damaged grains, and how to choose polished or unpolished.',
    date: '2026-11-24',
    author: team,
    readTime: '5 min',
    tags: ['Pulses', 'Dal'],
    content: `
      <p>Dal is split, dehusked pulse, and it is the everyday protein of Indian cooking. Indian grocery stores abroad sell a dozen kinds. These are the four biggest and what to specify for each.</p>
      <h2>Toor (arhar) dal</h2>
      <p>Split pigeon peas, the base of sambar and everyday dal. Sold plain, water-polished or oily (lightly coated with oil to protect it in storage). Specify moisture, broken pieces, foreign matter and polish.</p>
      <h2>Chana dal</h2>
      <p>Split desi chickpeas, used in dals, snacks and ground into besan. Check uniform colour and size, moisture and damaged grains.</p>
      <h2>Moong dal</h2>
      <p>Yellow moong dal (split and washed) cooks quickly; moong chilka (split with skin) has more texture. Check colour, moisture and broken pieces.</p>
      <h2>Urad dal</h2>
      <p>Dhuli (washed) urad dal and urad gota (whole washed) are used for idli, dosa and dal makhani. Check whiteness, moisture and broken pieces.</p>
      <h2>Common specifications</h2>
      <ul>
        <li>Moisture: usually max 12–13%.</li>
        <li>Purity and foreign matter.</li>
        <li>Broken, damaged and weevilled grains.</li>
        <li>Polish: polished, unpolished, water-polished or oily.</li>
      </ul>
      <p>Our <a href="/blog/indian-pulses-guide-for-importers/">guide to Indian pulses</a> covers whole pulses too. See the full range on our <a href="/pulses-exporter-in-india/">pulses exporter page</a>.</p>
    `,
  },
  {
    slug: 'chakki-atta-explained-for-importers',
    image: img('chakki-atta'),
    title: 'Chakki Atta Explained: What Makes Indian Whole Wheat Flour Different',
    excerpt: 'What chakki atta is, how it differs from western whole wheat flour, the specifications that give soft rotis, and how to plan shelf life when importing.',
    date: '2026-11-25',
    author: team,
    readTime: '4 min',
    tags: ['Flours', 'Atta'],
    content: `
      <p>Chakki atta is the whole wheat flour used across India for rotis, chapatis and parathas. It is one of the first things Indian families look for in a grocery store abroad, and they notice quickly when it is not right.</p>
      <h2>What does chakki atta mean in English?</h2>
      <p>Chakki atta means stone-ground whole wheat flour. <strong>Chakki</strong> is the Hindi word for a flour mill, traditionally a pair of millstones, and <strong>atta</strong> is the flour used for rotis and chapatis. So yes, chakki atta is whole wheat flour: the bran, germ and starch of the grain are ground together. Some packs blend in refined flour (maida), so read the ingredient list if your customers want 100% whole wheat.</p>
      <h2>How chakki milling changes the flour</h2>
      <p>A chakki is a stone mill. Grinding whole wheat between stones produces a fine flour that keeps the bran and germ and has a slightly higher level of damaged starch than roller-milled flour. That helps the dough absorb more water, which is what gives soft rotis that stay soft.</p>
      <h2>Specifications</h2>
      <ul>
        <li>Moisture (usually max 13%).</li>
        <li>Total and acid-insoluble ash.</li>
        <li>Water absorption and gluten, which affect dough handling.</li>
        <li>Particle size (mesh).</li>
        <li>Microbiology: total plate count, E. coli and Salmonella.</li>
      </ul>
      <h2>Shelf life and planning</h2>
      <p>Whole wheat flour contains the germ, which has oil, so atta has a shorter shelf life than refined flour. Order quantities you can sell through, pack in good bags, and keep it cool and dry. We mill and pack close to shipment.</p>
      <p>See <a href="/products/flours-milling/chakki-atta/">chakki atta</a> and our <a href="/flour-exporter-in-india/">atta and flour exporter page</a>.</p>
    `,
  },
  {
    slug: 'besan-gram-flour-export-guide',
    image: img('besan'),
    title: 'Besan (Gram Flour) from India: Specs, Shelf Life and Packing',
    excerpt: 'How besan is made from chana dal, the fine and coarse grades, the specifications importers check and how to keep it fresh.',
    date: '2026-11-24',
    author: team,
    readTime: '4 min',
    tags: ['Flours', 'Besan'],
    content: `
      <p>Besan is flour made from chana dal (split desi chickpeas). It is used for pakoras and bhajis, sweets such as laddoo, snacks like sev, and as a gluten-free flour in many kitchens.</p>
      <h2>Fine and coarse</h2>
      <p>Fine besan suits batters, sweets and everyday cooking; coarse besan (sometimes sold for laddoo and magaz) gives texture. State the mesh size you need.</p>
      <h2>What importers check</h2>
      <ul>
        <li>Pure chana dal: besan should not be mixed with cheaper pea or other pulse flours.</li>
        <li>Moisture and acid-insoluble ash.</li>
        <li>Colour and smell: fresh besan is pale yellow and smells nutty, not bitter.</li>
        <li>Microbiology and insect damage.</li>
      </ul>
      <h2>Shelf life and packing</h2>
      <p>Besan keeps for months when dry, but it can pick up moisture and insects. It ships in 1, 5 and 10 kg retail packs or 25–50 kg bags with liners, ideally milled close to shipment.</p>
      <p>See <a href="/products/flours-milling/besan/">besan</a> and our <a href="/flour-exporter-in-india/">atta and flour exporter page</a>.</p>
    `,
  },
  {
    slug: 'indian-groundnut-export-guide-counts-aflatoxin',
    image: img('raw-groundnuts'),
    title: 'Indian Groundnuts (Peanuts): Java vs Bold, Counts and Aflatoxin',
    excerpt: 'How Indian peanuts are traded: Java and Bold types, counts per ounce, blanched and in-shell forms, and the aflatoxin tests that decide if a lot is accepted.',
    date: '2026-11-25',
    author: team,
    readTime: '5 min',
    tags: ['Oilseeds', 'Groundnuts'],
    content: `
      <p>India is one of the world’s largest groundnut (peanut) producers, with Gujarat the biggest growing state. Indian peanuts go to snack makers, confectioners, oil mills and bird-food packers.</p>
      <h2>Java and Bold</h2>
      <ul>
        <li><strong><a href="/products/oilseeds/java-peanuts/">Java</a> (Spanish type):</strong> small, round kernels with a pink-red skin and higher oil; popular for snacks and confectionery.</li>
        <li><strong><a href="/products/oilseeds/bold-peanuts/">Bold</a> (runner type):</strong> larger, longer kernels for roasting and salted snacks.</li>
      </ul>
      <h2>Counts</h2>
      <p>Kernels are graded by count — the number of kernels per ounce — such as 38/42, 40/50, 50/60, 60/70 and 70/80. Lower counts mean bigger kernels and higher prices.</p>
      <h2>Aflatoxin</h2>
      <p>Aflatoxin is the deciding test for peanuts. The EU allows 2 µg/kg of aflatoxin B1 and 4 µg/kg in total in ready-to-eat peanuts, and 8 and 15 µg/kg in peanuts that will still be sorted or treated. The USA allows 20 ppb in total. Lots are sorted to remove damaged kernels and tested before shipment against your market’s limits.</p>
      <h2>Other specifications</h2>
      <p>Moisture (7% or less, the Indian limit), admixture, damaged and broken kernels, and for <a href="/products/oilseeds/blanched-peanuts/">blanched peanuts</a>, the share of skin left. <a href="/products/oilseeds/roasted-peanuts/">Roasted peanuts</a> are drier, usually 4% or less. Peanuts ship in PP or jute bags, and in hot seasons ventilated or controlled containers help keep quality.</p>
      <p>See <a href="/products/oilseeds/raw-groundnuts/">raw groundnuts</a> and our <a href="/groundnut-exporter-in-india/">groundnut exporter page</a>.</p>
    `,
  },
  {
    slug: 'black-sesame-seeds-from-india',
    image: img('black-sesame'),
    title: 'Black Sesame Seeds from India: Grades, Cleaning and Uses',
    excerpt: 'Where Indian black sesame goes, how it is cleaned and graded, and the purity, moisture and microbiology checks buyers in Asia and Europe ask for.',
    date: '2026-11-23',
    author: team,
    readTime: '4 min',
    tags: ['Oilseeds', 'Sesame'],
    content: `
      <p>Black sesame is the unhulled seed of black-seeded sesame varieties. It has a stronger, nuttier taste than white sesame and is prized in East Asian cooking, desserts and health foods, and increasingly in bakery and toppings in Europe.</p>
      <h2>Cleaning and grading</h2>
      <p>Black sesame is machine-cleaned and often Sortex-sorted to remove brown and white seeds, stones and dust. Buyers specify purity (often 99% or higher), the share of off-colour seeds and moisture.</p>
      <h2>What buyers check</h2>
      <ul>
        <li>Purity and admixture of other colours.</li>
        <li>Moisture, usually around max 6%.</li>
        <li>Oil content and free fatty acid.</li>
        <li>Salmonella and E. coli, which are tested closely for sesame; steam sterilisation on request.</li>
        <li>Pesticide residues for your market.</li>
      </ul>
      <p>For the EU, Indian sesame of every colour is on the border-check list for Salmonella and ethylene oxide, and needs an official certificate. The <a href="/blog/hulled-vs-natural-sesame-seeds/">sesame guide</a> has the details.</p>
      <h2>Uses</h2>
      <p>Black sesame paste and desserts, rice dishes, bakery toppings, cold-pressed oil and health-food mixes.</p>
      <p>Our <a href="/blog/hulled-vs-natural-sesame-seeds/">guide to hulled and natural sesame</a> covers white sesame. See <a href="/products/oilseeds/black-sesame/">black sesame</a> and our <a href="/sesame-seeds-exporter-in-india/">sesame seeds exporter page</a>.</p>
    `,
  },
];
