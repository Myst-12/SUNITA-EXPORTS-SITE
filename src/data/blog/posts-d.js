// Buyer guides, part D: spices and rice (the two biggest lines). Same shape as src/data/blog.js; merged there.
// Each guide links to the matching "exporter in India" page and product pages.
import { getProduct } from '../products';

const team = 'Sunita Agri Exports Export Team';
const img = (slug, fallback = '/images/scenes/sacks-spices.webp') => getProduct(slug)?.image || fallback;

export const postsD = [
  {
    slug: 'how-to-choose-an-indian-spices-exporter',
    image: '/images/scenes/sacks-spices.webp',
    title: 'How to Choose a Spices Exporter in India: 10 Checks Before You Order',
    excerpt: 'Registrations, samples, lab reports, grades, packing and terms: the ten things to check before you send a purchase order to an Indian spice exporter.',
    date: '2026-11-29',
    author: team,
    readTime: '6 min',
    tags: ['Spices', 'Importing Guide'],
    content: `
      <p>There are thousands of spice exporters in India, from farmers’ groups to large processors and traders. Most first problems — a container that fails testing, a grade that is not what was promised, documents that arrive late — can be avoided by checking a few things before the first order. Here are the ten we would check ourselves.</p>
      <h2>1. Spices Board registration</h2>
      <p>Every Indian spice exporter must hold a Certificate of Registration as Exporter of Spices (CRES) from the Spices Board of India. Ask for it and check that the company name matches the one on the quote and the invoice.</p>
      <h2>2. Food safety and trade registrations</h2>
      <p>An FSSAI licence, an Importer-Exporter Code (IEC) and, ideally, a food-safety certificate such as ISO 22000 show that the business is set up for food exports. Government status such as Star Export House shows a track record of exports.</p>
      <h2>3. A sample from the real lot</h2>
      <p>Ask for a sample of the grade you will receive, not a showroom sample. Evaluate it for colour, aroma, purity and moisture (our guide on <a href="/blog/how-to-evaluate-a-spice-sample/">evaluating a spice sample</a> explains how), and keep part of it to compare with the shipment.</p>
      <h2>4. A written specification</h2>
      <p>The contract should name the grade and the numbers: purity, moisture, volatile oil, ash, colour (ASTA) or curcumin where relevant, and the pesticide and microbiology limits of your market. “Best quality” is not a specification.</p>
      <h2>5. Testing against your market’s limits</h2>
      <p>The EU, the UK and the USA set strict limits for pesticide residues, aflatoxin and microbiology. A good exporter tests the lot against your limits before it ships and shares the report. See <a href="/blog/pesticide-residues-and-eu-mrls-for-spices/">pesticide residues and EU MRLs</a>.</p>
      <h2>6. Steam sterilisation when you need it</h2>
      <p>If the spice goes into seasonings or ready-to-eat food, ask whether the exporter can supply <a href="/blog/steam-sterilised-spices-explained/">steam-sterilised spices</a>.</p>
      <h2>7. Sourcing from the right origins</h2>
      <p>Each spice has its belt: cumin from Unjha, turmeric from Erode, Sangli and Nizamabad, chilli from Guntur and Byadgi, pepper and cardamom from Kerala. Ask where the spice comes from and how it is cleaned and graded.</p>
      <h2>8. Packing and labelling</h2>
      <p>Check the bag type and liner, the marks on each bag (product, lot, dates) and, for retail packs, whether the labels meet your country’s rules.</p>
      <h2>9. Clear price terms</h2>
      <p>Get the price in writing as FOB, CFR or CIF, with the validity, payment terms and shipment window stated. Our guide to <a href="/blog/fob-cfr-cif-explained-for-food-buyers/">FOB, CFR and CIF</a> explains the difference.</p>
      <h2>10. One accountable contact</h2>
      <p>When something needs fixing, you want one person who answers for quality, timing and documents. Ask who that is before you order.</p>
      <h2>How we work</h2>
      <p>Sunita Agri Exports is a Spices Board registered <a href="/indian-spices-exporter/">spices exporter in India</a>, exporting from Mumbai since 2010. We send a sample from the lot, a specification sheet for every product and a certificate of analysis with every container.</p>
    `,
  },
  {
    slug: 'red-chilli-powder-asta-shu-sudan-dye',
    image: img('red-chilli-powder'),
    title: 'Red Chilli Powder Specifications: ASTA Colour, SHU Heat and Sudan Dye Testing',
    excerpt: 'How Indian red chilli powder is specified and tested: colour value, pungency, moisture, mesh, aflatoxin and illegal dyes, and how to keep lots consistent.',
    date: '2026-11-28',
    author: team,
    readTime: '5 min',
    tags: ['Chilli', 'Quality'],
    content: `
      <p>Red chilli powder looks simple, but two powders of the same colour can taste and test very differently. If you buy chilli powder from India for retail, catering or food manufacturing, these are the numbers that matter.</p>
      <h2>Colour: ASTA units</h2>
      <p>Colour is measured as extractable colour in ASTA units. Higher ASTA means a deeper red. Byadgi and Kashmiri-type chillies give high colour with little heat; Guntur and Teja give more heat. Many powders are blended from two or more varieties to hit a colour and heat target.</p>
      <h2>Heat: Scoville heat units (SHU)</h2>
      <p>Pungency comes from capsaicin and is stated in SHU. Specify a range rather than a single number, because heat varies naturally from lot to lot. Teja is among the hottest Indian trade chillies; Byadgi is mild. Our <a href="/blog/indian-chilli-varieties-guide/">guide to Indian chilli varieties</a> compares them.</p>
      <h2>Physical specifications</h2>
      <ul>
        <li><strong>Moisture:</strong> usually max 10–11%, lower for long shelf life.</li>
        <li><strong>Mesh size:</strong> the fineness of the grind, for example 40, 60 or 80 mesh.</li>
        <li><strong>Total and acid-insoluble ash:</strong> limit sand and soil.</li>
        <li><strong>Seed content:</strong> more seed means less colour; state whether you want it limited.</li>
      </ul>
      <h2>Safety tests</h2>
      <p>Chilli has had problems with illegal Sudan dyes and with aflatoxin, so EU and UK buyers test it closely. Ask for each lot to be tested for Sudan I–IV and other illegal dyes, total aflatoxin and aflatoxin B1, pesticide residues against your market’s limits, and microbiology. Chilli powder used in ready-to-eat food is often <a href="/blog/steam-sterilised-spices-explained/">steam sterilised</a>.</p>
      <p>The EU also checks 20% of dried chilli consignments from India, whole or ground, for ethylene oxide. The <a href="/blog/indian-chilli-varieties-guide/">chilli varieties guide</a> explains the rule and links to it.</p>
      <h2>Keeping lots consistent</h2>
      <p>The best way to get the same powder every time is to agree a reference sample and a range for ASTA, SHU, moisture and mesh, and to ask for a certificate of analysis with each shipment.</p>
      <p>We supply <a href="/products/indian-spices/red-chilli-powder/">red chilli powder</a>, whole Guntur, Teja, Byadgi and Kashmiri chillies and <a href="/products/indian-spices/red-chilli-flakes/">chilli flakes</a> — see our <a href="/red-chilli-exporter-in-india/">red chilli exporter page</a> for grades and testing.</p>
      <p>If your label names one variety, order it that way: <a href="/products/indian-spices/kashmiri-chilli-powder/">Kashmiri</a>, <a href="/products/indian-spices/byadgi-chilli-powder/">Byadgi</a>, <a href="/products/indian-spices/guntur-chilli-powder/">Guntur</a> and <a href="/products/indian-spices/teja-chilli-powder/">Teja</a> chilli powder are each ground on their own.</p>
    `,
  },
  {
    slug: 'turmeric-powder-vs-fingers-for-importers',
    image: img('turmeric-fingers'),
    title: 'Turmeric Powder or Turmeric Fingers: What Should Importers Buy?',
    excerpt: 'Fingers or powder, polished or unpolished, which origin and how much curcumin: a guide to buying Indian turmeric for grinding, retail and manufacturing.',
    date: '2026-11-27',
    author: team,
    readTime: '5 min',
    tags: ['Turmeric', 'Importing Guide'],
    content: `
      <p>India supplies most of the world’s turmeric, and buyers choose between whole fingers, which they grind themselves, and ready powder. Both have their place. Here is how to decide.</p>
      <h2>Buy fingers if you grind</h2>
      <p>Whole <a href="/products/indian-spices/turmeric-fingers/">turmeric fingers</a> keep longer than powder, are easier to inspect, and let you control the mill, the mesh and any blending. Spice mills, curcumin extractors and whole-spice packers usually buy fingers. Polished fingers are brighter and the usual trade form; unpolished fingers suit clean-label and organic lines.</p>
      <h2>Buy powder if you pack or manufacture</h2>
      <p><a href="/products/indian-spices/turmeric-powder/">Turmeric powder</a> is ready to pack or use, and it is tested as the finished product: curcumin, moisture, mesh, lead, aflatoxin and microbiology. Retail packers and food manufacturers without their own mill usually buy powder, often steam sterilised.</p>
      <h2>Choose the origin for the curcumin you need</h2>
      <p>Curcumin, the colour compound, usually ranges from about 2% to 5% depending on origin and crop. Erode and Salem turmeric is prized for colour and finish, Sangli and Rajapuri for bold fingers, and Nizamabad for volume. If curcumin matters to you, state a minimum and ask for a test report from the lot.</p>
      <h2>Always ask about lead</h2>
      <p>Turmeric has been adulterated with lead chromate in some supply chains to brighten its colour. Lead testing per lot, and buying from an exporter who sources from known processors, protects your brand. Our guide on <a href="/blog/turmeric-curcumin-what-buyers-check/">what buyers check in turmeric</a> goes deeper.</p>
      <h2>Shipping to the EU</h2>
      <p>The EU checks 20% of turmeric consignments from India for ethylene oxide, and each one needs an official certificate and laboratory results. This applies to fingers and powder. Our <a href="/blog/turmeric-curcumin-what-buyers-check/">turmeric buying guide</a> links to the rule.</p>
      <h2>Or buy both</h2>
      <p>Many importers take fingers for their own mill and powder for a retail range in the same container. Cut turmeric is a third option for tea blends and extraction.</p>
      <p>See our <a href="/turmeric-exporter-in-india/">turmeric exporter page</a> for origins, forms and specifications.</p>
    `,
  },
  {
    slug: 'cumin-prices-what-moves-them',
    image: img('cumin-seeds'),
    title: 'What Moves Indian Cumin Prices, and How Importers Plan Their Buying',
    excerpt: 'Crop size, harvest weather, the Unjha market and export demand all move cumin prices. How importers time their buying and what to put in the contract.',
    date: '2026-11-26',
    author: team,
    readTime: '5 min',
    tags: ['Cumin', 'Market'],
    content: `
      <p>Cumin is one of the most price-volatile spices in the world, and India grows most of it. Importers who understand what moves the price can plan their buying instead of reacting to it.</p>
      <h2>One crop a year</h2>
      <p>Cumin is sown in the Indian winter, mainly in north Gujarat and western Rajasthan, and harvested from about February to April. Almost the whole year’s supply arrives in those few months, so the size and quality of a single crop sets the tone for the next twelve months.</p>
      <h2>What moves the price</h2>
      <ul>
        <li><strong>Area sown:</strong> farmers switch between cumin and other winter crops depending on last year’s prices.</li>
        <li><strong>Weather:</strong> unseasonal rain or frost near harvest can cut yields and darken the seed.</li>
        <li><strong>Carry-over stock:</strong> how much old crop is left when the new crop arrives.</li>
        <li><strong>Export demand:</strong> large buying from a few countries can lift prices quickly.</li>
        <li><strong>The Unjha market:</strong> the world’s largest seed-spice market, where daily arrivals and trading set the reference price.</li>
      </ul>
      <h2>How importers plan</h2>
      <p>Many buyers book part of their yearly need soon after harvest, when choice and colour are best, and the rest through the season. Others agree shipments spread over several months. Either way, it helps to agree the grade — <a href="/blog/cumin-seed-grades-singapore-europe-sortex/">Singapore, Europe or Sortex</a> — and the specification early, so you can compare offers like for like.</p>
      <h2>What to put in the contract</h2>
      <p>Grade and purity, moisture, volatile oil, the pesticide and microbiology limits of your market, packing, shipment month and price terms. A written quote should state how long the price is valid, because cumin prices can move within days. For the EU, allow time for the <a href="/blog/cumin-seed-grades-singapore-europe-sortex/">border checks on Indian cumin</a>.</p>
      <p>We supply <a href="/products/indian-spices/cumin-seeds/">cumin seeds</a> and cumin powder from Unjha in all grades — see our <a href="/cumin-seeds-exporter-in-india/">cumin seeds exporter page</a>.</p>
    `,
  },
  {
    slug: 'how-to-import-basmati-rice-from-india',
    image: img('1121-basmati-rice', '/images/scenes/rice-farmer.webp'),
    title: 'How to Import Basmati Rice from India: Specs, Documents and Packing',
    excerpt: 'A guide to importing Indian basmati step by step: choosing the variety and form, writing the specification, packing, labelling, documents and container loads.',
    date: '2026-11-29',
    author: team,
    readTime: '6 min',
    tags: ['Rice', 'Basmati', 'Importing Guide'],
    content: `
      <p>India supplies most of the basmati rice traded in the world. Importing it is straightforward once you have settled five things: the variety, the form, the specification, the packing and the documents.</p>
      <h2>1. Choose the variety</h2>
      <p><a href="/products/rice/1121-basmati-rice/">1121</a> has the longest grain and is the most exported basmati. 1509 gives good aroma at a lower price; 1718 is a long grain at a sharper price; traditional basmati has the strongest aroma. Our comparison of <a href="/blog/1121-vs-1509-vs-1718-basmati-rice/">1121, 1509 and 1718</a> helps you choose.</p>
      <h2>2. Choose the form</h2>
      <p>Raw (white) basmati has the most aroma; steam basmati cooks firmer; sella (parboiled) — golden, creamy or white — gives the most separate grains and is the favourite of Gulf caterers. See <a href="/blog/parboiled-sella-raw-rice-difference/">raw, steam and sella explained</a>.</p>
      <h2>3. Write the specification</h2>
      <ul>
        <li>Average grain length before cooking.</li>
        <li>Broken grains (often max 1–2% for premium packs).</li>
        <li>Moisture, purity (share of other varieties), chalky and damaged grains.</li>
        <li>Ageing and cooking elongation.</li>
        <li>Pesticide residue limits of your market, especially for the EU and the UK.</li>
      </ul>
      <p>Our guide to <a href="/blog/basmati-rice-quality-specs-length-broken-moisture/">basmati quality specs</a> explains each one.</p>
      <h2>4. Packing and labelling</h2>
      <p>Retail and wholesale bags run from 1 kg to 25 kg in BOPP or non-woven fabric, and bulk rice ships in 50 kg PP bags. Private-label bags need your artwork and your market’s labelling rules (language, ingredients, net weight, importer details). Allow time for printing.</p>
      <h2>5. Documents</h2>
      <p>Expect a commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate and, where required, a fumigation certificate and certificate of analysis. Some markets ask for more; we confirm what yours needs when we quote. Indian rice export rules have also changed several times in recent years, so check the current rules for your variety at the time of order.</p>
      <h2>6. Plan the container</h2>
      <p>Rice is heavy: a 20 ft container takes roughly 24–25 MT and a 40 ft about 26 MT, limited by weight. If you need smaller quantities, basmati can be the base of a <a href="/mixed-container/">mixed container</a> with spices, pulses and groceries.</p>
      <p>We are a <a href="/basmati-rice-exporter-in-india/">basmati rice exporter in India</a>, shipping from Mumbai. Send us your variety, form, packing and port for a written quote.</p>
    `,
  },
  {
    slug: 'parboiled-sella-raw-rice-difference',
    image: img('golden-sella-rice', '/images/scenes/rice-farmer.webp'),
    title: 'Raw, Steam, Parboiled and Sella Rice: What Is the Difference?',
    excerpt: 'How raw, steam, parboiled and sella rice are made, how they cook, and which markets prefer each — so you order the right form of Indian rice.',
    date: '2026-11-28',
    author: team,
    readTime: '4 min',
    tags: ['Rice', 'Parboiled'],
    content: `
      <p>The same paddy can become four very different rices depending on what happens before milling. The form you choose changes how the rice cooks, how many grains break, how long it keeps and who will buy it. Looking to buy? See our <a href="/parboiled-rice-exporter-in-india/">parboiled and sella rice exporter page</a>.</p>
      <h2>What is sella rice?</h2>
      <p>Sella rice is parboiled basmati: the paddy is soaked, steamed and dried before the husk comes off. So sella is always parboiled, but the word is used mainly for basmati.</p>
      <h2>Are parboiled rice and steam rice the same?</h2>
      <p>No. Parboiled rice is soaked first and then steamed, which hardens the grain and gives it a yellow tint. Steam rice is steamed without the long soak, so it stays whiter and cooks closer to raw rice.</p>
      <h2>Is Sortex rice different from steam rice?</h2>
      <p>They describe different things. Steam is how the paddy is treated before milling. Sortex is a cleaning step after milling, when an optical sorter removes discoloured grains. One lot can be both: “steam, Sortex cleaned”.</p>
      <h2>Raw (white) rice</h2>
      <p>Paddy is dried and milled straight away. Raw rice has the most aroma and the softest texture, which is why raw basmati and raw Sona Masoori are favourites for home cooking.</p>
      <h2>Steam rice</h2>
      <p>Paddy is lightly steamed before milling. The grains are slightly firmer and stay separate, which restaurants like, while keeping much of the colour and aroma of raw rice.</p>
      <h2>Parboiled rice</h2>
      <p>Paddy is soaked, steamed and dried in its husk before milling. This drives nutrients from the bran into the grain, hardens it so fewer grains break in milling, and gives a cooked rice that is firm and separate. <a href="/products/rice/parboiled-rice/">Parboiled rice</a> is the staple in much of West Africa and is popular for catering everywhere.</p>
      <h2>Sella rice</h2>
      <p>Sella is the trade name for parboiled basmati. <a href="/products/rice/golden-sella-rice/">Golden sella</a> is steamed longer and has a golden tint and very separate long grains — the first choice for biryani and kabsa in the Gulf. Creamy and white sella are lighter in colour.</p>
      <h2>Which should you buy?</h2>
      <ul>
        <li>Retail and home cooking: raw basmati or raw Sona Masoori.</li>
        <li>Restaurants: steam or sella basmati.</li>
        <li>Gulf caterers and hotels: 1121 golden sella.</li>
        <li>Price-sensitive and African markets: non-basmati parboiled such as IR64.</li>
      </ul>
      <p>See our <a href="/parboiled-rice-exporter-in-india/">parboiled rice exporter page</a> and <a href="/indian-rice-exporter/">Indian rice exporter page</a> for the full range.</p>
    `,
  },
  {
    slug: 'basmati-rice-quality-specs-length-broken-moisture',
    image: img('traditional-basmati-rice', '/images/scenes/rice-farmer.webp'),
    title: 'Basmati Rice Quality Specs: Grain Length, Broken, Moisture and Ageing',
    excerpt: 'What each line of a basmati rice specification means — average grain length, broken grains, purity, moisture, chalk, ageing and elongation, with typical values.',
    date: '2026-11-27',
    author: team,
    readTime: '5 min',
    tags: ['Rice', 'Basmati', 'Quality'],
    content: `
      <p>A basmati specification turns “good rice” into numbers you can check. These are the lines that appear in most contracts, with typical values for premium export basmati. Exact figures are agreed per contract and lot.</p>
      <h2>Average grain length</h2>
      <p>Measured on raw (uncooked) grains. 1121, 1509 and 1718 average about 8.35 to 8.4 mm, 1401 about 7.7 mm and traditional basmati about 7.3 mm. Ask for the average length, not the length of the longest grains.</p>
      <h2>Broken grains</h2>
      <p>The share of grains that are less than three-quarters of a full grain. Premium retail packs often ask for max 1–2%; catering grades allow more. Broken basmati is also sold on its own as Tibar, Dubar and Mogra.</p>
      <h2>Purity</h2>
      <p>The share of the stated variety in the bag. Mixing in cheaper long grains is the most common quality complaint in basmati, so state a minimum purity and keep a reference sample.</p>
      <h2>Moisture</h2>
      <p>Usually max 12–13% for raw basmati. Lower moisture keeps better and weighs less per grain of rice you pay for.</p>
      <h2>Chalky, damaged and discoloured grains</h2>
      <p>Chalky grains look white and opaque and cook poorly; damaged and discoloured grains show poor storage. Each has its own limit, often around 1–3%.</p>
      <h2>Ageing and elongation</h2>
      <p>Basmati is aged after harvest, often 6 to 12 months or more. Aged rice cooks fluffier, stays separate and elongates more. Elongation — how much longer the grain gets when cooked — is one of basmati’s defining features.</p>
      <h2>Residues</h2>
      <p>For the EU and the UK, pesticide residues such as tricyclazole are tested against very low limits. Ask for residue testing against your market before shipment.</p>
      <p>Specification sheets for every variety are on our <a href="/basmati-rice-exporter-in-india/">basmati rice exporter page</a>.</p>
    `,
  },
  {
    slug: 'how-to-choose-a-rice-exporter-in-india',
    image: '/images/scenes/rice-farmer.webp',
    title: 'How to Choose a Rice Exporter in India: What to Check Before You Order',
    excerpt: 'Registrations, samples, specifications, Sortex cleaning, packing, residue testing and current export rules: how to pick a reliable Indian rice exporter.',
    date: '2026-11-26',
    author: team,
    readTime: '5 min',
    tags: ['Rice', 'Importing Guide'],
    content: `
      <p>India is the world’s largest rice exporter, with exporters ranging from large millers to small traders. These checks help you find one that delivers what was agreed.</p>
      <h2>Registrations</h2>
      <p>An Indian rice exporter needs an Importer-Exporter Code and, for many shipments, APEDA registration; basmati contracts are also registered with APEDA. Ask for the registrations and check the company name matches the quote.</p>
      <h2>Samples and specifications</h2>
      <p>Ask for a sample from the lot you will receive and a written specification: variety, form, grain length, broken, moisture, purity, chalky and damaged grains, and for basmati, ageing. See our <a href="/blog/basmati-rice-quality-specs-length-broken-moisture/">guide to basmati specs</a>.</p>
      <h2>Cleaning and grading</h2>
      <p>Sortex (optical colour sorting) removes discoloured grains and foreign matter and is standard for export rice. Ask how the rice is milled and sorted.</p>
      <h2>Residue testing</h2>
      <p>If you sell in the EU, the UK or the USA, ask for pesticide residue testing against your limits before the container sails.</p>
      <h2>Packing</h2>
      <p>Check the bag type (BOPP, non-woven, PP, jute), bag sizes, private-label printing and labelling rules for your market.</p>
      <h2>Current export rules</h2>
      <p>India has changed rice export rules several times in recent years. A good exporter confirms what applies to your variety and destination at the time of the quote.</p>
      <h2>Terms and logistics</h2>
      <p>Get a written FOB, CFR or CIF price with the validity and shipment window. Rice loads by weight: roughly 24–25 MT in a 20 ft container.</p>
      <p>Sunita Agri Exports is an APEDA-registered <a href="/indian-rice-exporter/">rice exporter in India</a>, shipping <a href="/basmati-rice-exporter-in-india/">basmati</a> and <a href="/non-basmati-rice-exporter-in-india/">non-basmati rice</a> from Mumbai.</p>
    `,
  },
  {
    slug: 'nutmeg-and-mace-buying-guide',
    image: img('nutmeg'),
    title: 'Nutmeg and Mace from India: Grades, Aflatoxin and EU Checks',
    excerpt: 'How Indian nutmeg is graded by count, what to check in mace, the EU aflatoxin and lead limits, and the border checks to plan for.',
    date: '2026-12-22',
    author: team,
    readTime: '5 min',
    tags: ['Nutmeg', 'Quality Grades'],
    content: `
      <p>Nutmeg and mace come from the same fruit. Nutmeg (jaiphal) is the dried kernel of the seed of <em>Myristica fragrans</em>. Mace (javitri) is the lacy red covering around that seed. In India both come mainly from Kerala.</p>
      <h2>Which form should you buy?</h2>
      <ul>
        <li><strong>Shelled nutmeg:</strong> ready to grind or pack. This is what most buyers order.</li>
        <li><strong>Nutmeg in shell:</strong> the shell protects the kernel, so it keeps longer, but you pay freight on the shell.</li>
        <li><strong><a href="/products/indian-spices/nutmeg-powder/">Nutmeg powder</a>:</strong> ready to use. Its oil escapes faster than from whole nutmeg, so buy smaller, fresher lots.</li>
        <li><strong>Whole mace blades:</strong> for retail packs and premium masalas, where looks matter.</li>
        <li><strong>Broken mace:</strong> for grinding and oleoresin.</li>
      </ul>
      <h2>How nutmeg is graded</h2>
      <p>Whole <a href="/products/indian-spices/nutmeg/">nutmeg</a> is graded by count, which is the number of kernels in one pound. A lower count means bigger nutmegs, so 80/90 is bigger than 110/120. Shrivelled kernels cost less and are used for grinding or oil. If an offer looks cheap, ask what share of the lot is shrivelled, broken, mouldy or insect-damaged.</p>
      <h2>How to check mace</h2>
      <p>Good <a href="/products/indian-spices/mace/">mace</a> is orange-red, dry and mostly whole. Also check that it is true mace. Indian food standards do not allow Bombay mace (<em>Myristica malabarica</em>) or wild mace (<em>Myristica argentea</em>) to be sold as mace.</p>
      <h2>What to write in the specification</h2>
      <ul>
        <li>Count for nutmeg, or whole and broken share for mace.</li>
        <li>Moisture. Indian food standards allow up to 10% for whole nutmeg and whole mace.</li>
        <li>Volatile oil, with the test method, because this is the flavour you pay for.</li>
        <li>Mouldy, shrivelled and insect-damaged kernels, each with its own limit.</li>
      </ul>
      <h2>Aflatoxin, ochratoxin and lead limits in the EU</h2>
      <p>Mould is the main risk with nutmeg. EU <a href="https://eur-lex.europa.eu/eli/reg/2023/915" target="_blank" rel="noopener noreferrer">Regulation 2023/915</a> limits aflatoxin in nutmeg to 5.0 µg/kg for B1 and 10.0 µg/kg in total. Dried spices may contain up to 15 µg/kg of ochratoxin A, and seed spices up to 0.90 mg/kg of lead. Ask for test results from the lot you are buying.</p>
      <h2>EU border checks on Indian nutmeg and mace</h2>
      <p>The EU lists nutmeg and mace from India for extra checks on ethylene oxide residues. Under the list published in <a href="https://eur-lex.europa.eu/eli/reg_impl/2026/1206/oj/eng" target="_blank" rel="noopener noreferrer">June 2026</a>, 30% of consignments are checked, and each consignment needs an official certificate and laboratory results. The list is reviewed regularly, so confirm the current rule before shipment and allow time for sampling.</p>
      <h2>HS codes</h2>
      <p>Whole nutmeg is 0908.11 and ground nutmeg is 0908.12. Whole mace is 0908.21 and ground mace is 0908.22.</p>
      <p>See our <a href="/nutmeg-exporter-in-india/">nutmeg exporter page</a> for forms, packing and quotes.</p>
    `,
  },
  {
    slug: 'tamarind-from-india-buying-guide',
    image: img('tamarind'),
    title: 'Tamarind from India: Pulp, Pods, Powder and Kernel Powder',
    excerpt: 'Seedless pulp, whole pods, pulp powder or kernel powder: what each tamarind product is for, and the seed, moisture and acidity limits to agree.',
    date: '2026-12-22',
    author: team,
    readTime: '4 min',
    tags: ['Tamarind', 'Importing Guide'],
    content: `
      <p>Tamarind (imli) is sold in several forms that do very different jobs. Two of them, pulp powder and kernel powder, are often mixed up. This guide explains which one to order and what to put in the contract.</p>
      <h2>The forms and what they are for</h2>
      <ul>
        <li><strong><a href="/products/indian-spices/tamarind/">Seedless tamarind</a>:</strong> pulp with the seeds and most of the fibre removed, usually packed in blocks. Used in sauces, chutneys, curries and drinks.</li>
        <li><strong>Whole pods:</strong> for fresh and ethnic retail, or for buyers who clean the pulp themselves.</li>
        <li><strong><a href="/products/herbs-botanicals/tamarind-pulp-powder/">Tamarind pulp powder</a>:</strong> dried pulp for seasonings and instant mixes. It is sour.</li>
        <li><strong><a href="/products/herbs-botanicals/tamarind-seed/">Tamarind seed</a>:</strong> whole seed or kernel with the coat removed, for gum and powder makers.</li>
        <li><strong><a href="/products/herbs-botanicals/tamarind-kernel-powder/">Tamarind kernel powder (TKP)</a>:</strong> ground from the seed kernel. It thickens and is not sour. Used in textiles and paper, with food grade on request.</li>
      </ul>
      <h2>Pulp powder or kernel powder?</h2>
      <p>If you want a sour taste, order pulp powder. If you want a thickener or sizing agent, order kernel powder. Write the full name on the order, because “tamarind powder” can mean either.</p>
      <h2>What to agree for seedless tamarind</h2>
      <ul>
        <li><strong>Seeds and fibre:</strong> typically no more than 2% in seedless pulp.</li>
        <li><strong>Moisture:</strong> typically up to 20%. More moisture means more weight and a shorter life.</li>
        <li><strong>Acidity:</strong> typically 12–16%, measured as tartaric acid.</li>
        <li><strong>Colour:</strong> India’s Agmark rules grade light red to brown tamarind separately from black or mixed colour. Pulp darkens as it ages, so state the colour you want.</li>
      </ul>
      <h2>What to agree for the powders</h2>
      <p>For pulp powder, ask which carrier is used and how much, because it lowers the sourness and must appear on your ingredient label. For kernel powder, agree food or industrial grade, viscosity with the test method, protein, moisture and mesh.</p>
      <h2>Season and storage</h2>
      <p>Indian tamarind comes mainly from Karnataka, Tamil Nadu, Andhra Pradesh and Telangana, and is harvested from about January to April. New-crop pulp has the lightest colour. Keep blocks cool and dry, in sealed liners, because the pulp takes up moisture.</p>
      <h2>HS code</h2>
      <p>Dried tamarind fruit is usually declared under 0813.40. Pulp powder, seed and kernel powder can fall under other headings, so confirm the code with your customs broker before shipment.</p>
      <p>See our <a href="/tamarind-exporter-in-india/">tamarind exporter page</a> for all forms and packing.</p>
    `,
  },
  {
    slug: 'dry-ginger-from-india-buying-guide',
    image: img('dry-ginger'),
    title: 'Dry Ginger from India: Unbleached, Bleached, Slices, Powder',
    excerpt: 'How to tell bleached from unbleached dry ginger, choose between whole, slices, powder and oleoresin, and meet EU limits and border checks.',
    date: '2026-12-22',
    author: team,
    readTime: '5 min',
    tags: ['Ginger', 'Quality Grades'],
    content: `
      <p>Dry ginger (sonth or saunth) is the dried rhizome of <em>Zingiber officinale</em>. India sells it whole, sliced, ground and as an extract. The first thing to settle is whether you want it bleached or unbleached.</p>
      <h2>Bleached or unbleached?</h2>
      <p>Some dry ginger is treated with lime, which makes it whiter. Unbleached ginger keeps its natural pale brown colour. You can check which one you have from the lab report. Indian food standards allow unbleached ginger up to 8% total ash and 1.1% calcium oxide, and bleached ginger up to 12% total ash and 2.5% calcium oxide. If your market wants unbleached ginger, write those limits into the order.</p>
      <h2>Which form should you buy?</h2>
      <ul>
        <li><strong><a href="/products/indian-spices/dry-ginger/">Whole dry ginger</a>:</strong> for grinders and extractors. It keeps its flavour longest. Cochin and Calicut are the best-known trade types; ask for samples of both.</li>
        <li><strong><a href="/products/indian-spices/cut-ginger/">Ginger slices</a>:</strong> typically 3–5 mm pieces or tea-bag cut, for herbal teas and easier grinding.</li>
        <li><strong><a href="/products/indian-spices/dry-ginger-powder/">Ginger powder</a>:</strong> for bakery, drinks and spice blends. Agree the mesh size and microbiology.</li>
        <li><strong><a href="/products/herbs-botanicals/ginger-extract/">Ginger extract and oleoresin</a>:</strong> concentrated flavour for drinks, seasonings and supplements.</li>
      </ul>
      <p><a href="/products/herbs-botanicals/mango-ginger/">Mango ginger</a> (amba haldi) looks similar but is a relative of turmeric, so it cannot replace ginger.</p>
      <h2>What to write in the specification</h2>
      <ul>
        <li><strong>Moisture:</strong> Indian food standards allow up to 12%.</li>
        <li><strong>Volatile oil:</strong> at least 1.5% for whole dry ginger. This carries the aroma.</li>
        <li><strong>Total ash and calcium oxide:</strong> as above, to confirm unbleached ginger.</li>
        <li><strong>Insect damage, mould and foreign matter:</strong> each with its own limit.</li>
      </ul>
      <h2>EU limits for dried ginger</h2>
      <p>EU <a href="https://eur-lex.europa.eu/eli/reg/2023/915" target="_blank" rel="noopener noreferrer">Regulation 2023/915</a> limits aflatoxin in dried ginger to 5.0 µg/kg for B1 and 10.0 µg/kg in total. Ochratoxin A is limited to 15 µg/kg in dried spices, and lead to 1.50 mg/kg in root and rhizome spices.</p>
      <h2>EU border checks on Indian ginger</h2>
      <p>The EU lists dried ginger from India for extra checks on ethylene oxide residues. Under the list published in <a href="https://eur-lex.europa.eu/eli/reg_impl/2026/1206/oj/eng" target="_blank" rel="noopener noreferrer">June 2026</a>, 20% of consignments are checked, and each consignment needs an official certificate and laboratory results. If you need low microbiology, ask for <a href="/blog/steam-sterilised-spices-explained/">steam sterilisation</a>. Ethylene oxide is not permitted for food in the EU.</p>
      <h2>HS codes</h2>
      <p>Whole and sliced dry ginger is 0910.11. Crushed or ground ginger is 0910.12.</p>
      <p>See our <a href="/dry-ginger-exporter-in-india/">dry ginger exporter page</a> for types and packing.</p>
    `,
  },
  {
    slug: 'black-cardamom-buying-guide',
    image: img('black-cardamom'),
    title: 'Black Cardamom from India: Grades, Smoke and EU Checks',
    excerpt: 'What badadana and chotadana mean, how fire-curing changes black cardamom, and the moisture, pod and residue checks to agree before you buy.',
    date: '2026-12-22',
    author: team,
    readTime: '4 min',
    tags: ['Cardamom', 'Quality Grades'],
    content: `
      <p>Black cardamom, also called large cardamom or badi elaichi, is the dried pod of <em>Amomum subulatum</em>. It grows in Sikkim and the Darjeeling hills of West Bengal. It is dried over fire, so it tastes smoky, and it does not replace <a href="/products/indian-spices/green-cardamom/">green cardamom</a> in sweets or coffee.</p>
      <h2>Trade grades: badadana and chotadana</h2>
      <p>The Spices Board of India publishes auction prices for two grades, from Singtam and Gangtok in Sikkim and Siliguri in West Bengal. <strong>Badadana</strong> means large pods and <strong>chotadana</strong> means small pods. Large, whole pods suit retail packs and biryani masala. Smaller pods and seeds suit grinding.</p>
      <h2>Why curing matters</h2>
      <p>Fresh pods hold about 80% moisture and are dried in a wood-fired kiln called a bhatti. Too much heat chars the pods and drives off the oil. Too little heat dries them slowly and lets mould grow. Ask for a sample and check that the pods are dry, evenly dark brown and not burnt. Smoke level varies from lot to lot, so keep an approved sample to compare with the shipment.</p>
      <h2>What to write in the specification</h2>
      <p>These are the limits in Indian food standards for whole large cardamom. You can ask for tighter ones.</p>
      <ul>
        <li><strong>Moisture:</strong> up to 12%.</li>
        <li><strong>Foreign matter:</strong> up to 1%.</li>
        <li><strong>Empty and malformed pods:</strong> up to 2% by count.</li>
        <li><strong>Immature and shrivelled pods:</strong> up to 2% by weight.</li>
        <li><strong>Insect-damaged pods:</strong> up to 1% by weight.</li>
      </ul>
      <p>Also agree the pod size, the share of split pods and the volatile oil in the seeds.</p>
      <h2>EU border checks on Indian cardamom</h2>
      <p>The EU lists cardamom from India for extra checks on ethylene oxide residues. Under the list published in <a href="https://eur-lex.europa.eu/eli/reg_impl/2026/1206/oj/eng" target="_blank" rel="noopener noreferrer">June 2026</a>, 30% of consignments are checked, and each consignment needs an official certificate and laboratory results. The list is reviewed regularly, so confirm the current rule before shipment.</p>
      <h2>Smoke residues</h2>
      <p>Fire-drying leaves traces of smoke compounds called PAHs. The EU limit for PAHs in dried spices does not apply to cardamom under <a href="https://eur-lex.europa.eu/eli/reg/2023/915" target="_blank" rel="noopener noreferrer">Regulation 2023/915</a>, but some food makers set their own. If yours does, send the limit with your enquiry.</p>
      <h2>HS codes and price</h2>
      <p>Whole cardamom, black or green, is 0908.31. Crushed or ground cardamom is 0908.32. Prices move with the auctions, so agree how long a quote stays valid.</p>
      <p>See <a href="/products/indian-spices/black-cardamom/">black cardamom</a> and our <a href="/cardamom-exporter-in-india/">cardamom exporter page</a>. For green cardamom, read our <a href="/blog/green-cardamom-sizes-and-colour/">guide to sizes and colour</a>.</p>
    `,
  },
];
