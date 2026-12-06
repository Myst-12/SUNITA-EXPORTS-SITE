// Extra write-up for products that Google already shows for many searches but ranks low (Search Console,
// Sep–Dec 2026), and short answers to the questions people search about a product ("what does BPT mean in BPT
// rice", "is byadgi chilli spicy"). `overview` paragraphs are added after the product's introduction; `faqs`
// come first in its FAQ list. Trade facts and typical values only: no capacity, price or health claims.
const q = (question, answer) => ({ question, answer });

export const PRODUCT_EXTRAS = {
  // ── Highest-impression product page on the site (about 1,000 impressions in 3 months) ──
  'guar-gum': {
    overview: [
      'Guar gum is the milled endosperm of the guar bean (Cyamopsis tetragonoloba), a drought-hardy crop grown mainly in western Rajasthan, with smaller areas in Gujarat and Haryana. India grows about four-fifths of the world’s guar, so most guar gum traded internationally starts here. The seed is dehusked and split, the germ is removed, and the refined splits are hydrated, flaked and ground into powder.',
      'Grades follow the use. Food-grade guar gum (E412) thickens and stabilises dairy, ice cream, sauces, bakery and pet food, and is bought by viscosity, mesh, protein and microbiology. Pharmaceutical buyers add tighter limits on heavy metals and microbes. Industrial grades go to textile printing, paper, mining and oil-well fracturing, where hydration speed and final viscosity matter most. We supply splits and powder to the grade, mesh and viscosity you specify, with a certificate of analysis for each lot.',
    ],
    faqs: [
      q('What viscosity of guar gum should I buy?', 'It depends on the use. Food grades are commonly 3,500–5,500 cps (1% solution, Brookfield viscometer); higher-viscosity grades are used where less gum must do the same thickening. Tell us your application and test method and we quote the matching grade.'),
      q('What is the difference between guar splits and guar gum powder?', 'Splits are the refined endosperm halves left after dehusking and removing the germ. They are the raw material for powder: processors buy splits to mill themselves, while food and industrial users buy ready-milled powder.'),
      q('Is guar gum the same as E412?', 'Yes. Food-grade guar gum carries the additive number E412 in the EU and is a permitted thickener in the USA and most other markets. We send the specification and documents your importer needs.'),
    ],
  },
  'green-tea-extract': {
    overview: [
      'The extract is made from green tea leaves by water or ethanol extraction, then concentrated and spray-dried into a powder standardised to its active compounds: total polyphenols, catechins, EGCG (epigallocatechin gallate) and caffeine. India is the world’s second-largest tea producer, which gives extract makers a steady supply of leaf.',
      'Buyers choose by marker and level: total polyphenols from about 50% up to 98%, EGCG grades such as 40%, 50% and 90%+, and regular or low-caffeine versions. Supplement and functional-beverage makers also specify solvent residues, heavy metals, pesticide residues and microbiology. We source to your specification and send the certificate of analysis for the lot before shipment.',
    ],
    faqs: [
      q('Which green tea extract grade should I buy?', 'Food and beverage makers often use about 50% polyphenols; supplement makers usually specify 95–98% polyphenols or a named EGCG level. Tell us the claim on your label and we suggest the grade.'),
      q('Can you supply low-caffeine green tea extract?', 'Yes, we can source low-caffeine (decaffeinated) grades. State the maximum caffeine your product allows when you ask for a quote.'),
      q('How is the marker content tested?', 'Each lot comes with a certificate of analysis showing the polyphenol or EGCG assay (by UV or HPLC, as specified), plus moisture, heavy metals and microbiology. Third-party testing can be arranged on request.'),
    ],
  },
  'fenugreek-powder': {
    overview: [
      'India is the world’s largest fenugreek producer, with most of the crop from Rajasthan, Madhya Pradesh and Gujarat, harvested from February to April. For powder, the seed is cleaned, dried and ground to the mesh you specify; steam sterilisation is available where low microbial counts are needed. Bulk powder ships in lined 25 kg bags, with retail and private-label packs on request.',
    ],
    faqs: [
      q('Is fenugreek powder the same as methi powder?', 'Yes. Methi is the Hindi name for fenugreek, and methi powder is ground fenugreek seed. Kasuri methi is different: it is the dried leaf, not the seed.'),
      q('What mesh fenugreek powder do you supply?', 'Usually 40–80 mesh for curry powder and seasoning makers, and finer or coarser grinds to your specification.'),
      q('When is new-crop fenugreek available?', 'The Indian crop is harvested from February to April, so new-crop seed and powder are usually available from March.'),
    ],
  },
  'wheatgrass-powder': {
    overview: [
      'The shoots are cut before the stem forms, dried at low temperature to keep the colour, and milled to a fine green powder. Supplement, smoothie and health-food brands buy it for capsules, tablets, drink mixes and green blends. Buyers judge it by colour, moisture, mesh and microbiology, and many ask for pesticide-residue and heavy-metal reports for their market. If your label says gluten-free, ask for a gluten test with the lot.',
    ],
    faqs: [
      q('What is the difference between wheatgrass powder and wheatgrass juice powder?', 'Wheatgrass powder is the whole dried leaf, milled, so it keeps the fibre. Juice powder is made by drying the pressed juice, so it is more concentrated and has little fibre.'),
      q('Can wheatgrass powder be packed under my brand?', 'Yes, in pouches or jars, alongside bulk packs in lined bags or fibre drums.'),
    ],
  },
  'green-coffee-beans': {
    overview: [
      'Karnataka grows about 70% of India’s coffee, mostly in Chikmagalur, Kodagu (Coorg) and Hassan, and Kerala’s Wayanad is the main Robusta belt. Washed Arabica is sold as Plantation grades and natural Arabica as Cherry grades; Robusta comes as Parchment (washed) and Cherry (natural). Monsooned Malabar, a speciality with a heavy body and low acidity, is made by exposing natural coffee to monsoon winds on the west coast. The main harvest runs from November to March.',
    ],
    faqs: [
      q('What do AA, A, AB and PB mean in Indian coffee?', 'They are size grades, sorted on screens. AA is the largest flat bean and A the next size; B and C are smaller. AB is a mix of A and B sizes, and PB is peaberry, a single round bean from a cherry that grew one seed instead of two.'),
      q('What is Monsooned Malabar coffee?', 'Natural Arabica or Robusta stored in open coastal warehouses during the monsoon for about 12–16 weeks. The beans swell, turn pale gold and lose acidity, giving a mellow, heavy-bodied cup.'),
      q('Do you send coffee samples before shipment?', 'Yes. We send pre-shipment samples for cupping, and the lot ships once you approve it.'),
    ],
  },
  'tea-masala': {
    overview: [
      'Each spice is cleaned and ground before blending, so the proportions stay the same from batch to batch. Buyers specify the recipe or flavour profile, mesh, moisture and microbiology; steam sterilisation is available where low microbial counts are needed. It goes into masala chai premixes, tea bags, café syrups and retail spice packs, in lined bulk bags or cartons, or retail jars and pouches under your brand.',
    ],
    faqs: [
      q('What is tea masala made of?', 'Usually ginger, green cardamom, cinnamon, cloves and black pepper. Some recipes add nutmeg, fennel or star anise.'),
      q('Can you make tea masala to my recipe?', 'Yes. Send your recipe or a sample; we match it and send a trial batch for approval before production.'),
    ],
  },
  'ginger-extract': {
    overview: [
      'Ginger oleoresin is the concentrated flavour of dried ginger: a dark, viscous extract that carries both the aroma (volatile oil) and the pungency (gingerols and shogaols). Ginger extract powder is standardised to gingerols on a carrier for supplements and functional drinks. India’s dry ginger comes mainly from Kerala and the North-East, and Kerala is a centre of the world’s spice oleoresin industry.',
      'Flavour houses, beverage makers and meat and bakery processors specify volatile-oil content, pungent principles and residual solvents within their market’s limits. Supplement makers usually specify gingerols, commonly 5%, on a powder carrier. We quote to your specification, with a certificate of analysis for each lot.',
    ],
    faqs: [
      q('What is the difference between ginger oleoresin and ginger oil?', 'Ginger oil is steam-distilled and carries the aroma without the bite. Oleoresin contains both the volatile oil and the pungent gingerols, so it gives the taste as well as the smell of ginger.'),
      q('What gingerol level is available?', 'Powder extracts are commonly standardised to 5% gingerols. Other levels, and oleoresin to your volatile-oil and pungency specification, are quoted on request.'),
    ],
  },
  'byadgi-chilli': {
    overview: [
      'There are two main types. Dabbi is short, plump and heavily wrinkled, with the deepest colour and the least heat; Kaddi is longer and thinner. Byadgi is also sold crushed and as powder, and is a common lower-cost alternative to Kashmiri chilli where a masala needs colour without heat.',
    ],
    faqs: [
      q('Is Byadgi chilli spicy?', 'Only mildly. Byadgi is bought for colour, with pungency typically around 8,000–15,000 SHU, far milder than hot chillies such as Guntur Teja.'),
      q('What is the difference between Byadgi Dabbi and Kaddi?', 'Dabbi is short, plump and wrinkled with the deepest red colour and lowest heat. Kaddi is longer and thinner, a little hotter and lower in colour. Tell us your colour and heat targets and we offer the right type.'),
    ],
  },

  // ── Rice: answers to "what does BPT / RNR / MTU / HMT / IR mean" searches ──
  'bpt-rice': {
    faqs: [q('What does BPT mean in BPT rice?', 'BPT stands for Bapatla, the Agricultural Research Station in Andhra Pradesh where BPT 5204 was bred and released in 1986. The rice is also sold as Samba Mahsuri.')],
  },
  'rnr-rice': {
    faqs: [q('What does RNR mean in RNR rice?', 'RNR stands for Rajendranagar in Hyderabad, home of the rice research centre of Professor Jayashankar Telangana State Agricultural University, which released RNR 15048 in 2015. It is also called Telangana Sona.')],
  },
  'mtu-1010-rice': {
    faqs: [q('What does MTU mean in MTU 1010 rice?', 'MTU stands for Maruteru, the Andhra Pradesh Rice Research Institute in West Godavari district where the variety was bred. Farmers also call MTU 1010 Cotton Dora Sannalu.')],
  },
  'swarna-rice': {
    faqs: [q('Is Swarna rice the same as MTU 7029?', 'Yes. Swarna is the popular name of MTU 7029, bred at the Andhra Pradesh Rice Research Institute, Maruteru.')],
  },
  'hmt-rice': {
    faqs: [q('Why is it called HMT rice?', 'The variety was selected in the 1980s by Dadaji Ramaji Khobragade, a farmer in Nagbhid, Maharashtra, and named after the HMT (Hindustan Machine Tools) wristwatch, a popular brand at the time.')],
  },
  'ir64-rice': {
    faqs: [q('What does IR mean in IR64 rice?', 'IR refers to the International Rice Research Institute (IRRI) in the Philippines, which released IR64 in 1985. It became one of the most widely grown rice varieties in Asia.')],
  },
  'ir36-rice': {
    faqs: [q('What does IR mean in IR36 rice?', 'IR refers to the International Rice Research Institute (IRRI) in the Philippines, which released IR36 in 1976.')],
  },
  'tibar-basmati': {
    faqs: [q('What is tibar basmati rice?', 'Tibar is the largest broken grade of basmati, about three-quarters of a full grain. It keeps the basmati aroma at a lower price than whole grain.')],
  },
  'dubar-basmati': {
    faqs: [q('What is dubar basmati rice?', 'Dubar is a broken grade of basmati of about half a grain, smaller than tibar and larger than mogra.')],
  },
  'mogra-basmati': {
    faqs: [q('What is mogra rice?', 'Mogra is a small broken grade of basmati, smaller than tibar and dubar and larger than mini mogra. It costs less than whole basmati and keeps the aroma.')],
  },
  'mini-mogra-basmati': {
    faqs: [q('What is mini mogra rice?', 'Mini mogra is the smallest broken grade of basmati. It keeps the basmati aroma and suits rice flour, kheer and food manufacturing.')],
  },
};
