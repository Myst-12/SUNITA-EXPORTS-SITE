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
  'bajra-flour': {
    overview: ["Bajra is pearl millet, grown mainly in Rajasthan, Gujarat, Haryana and Maharashtra. The flour has a high natural oil content and turns rancid sooner than wheat flour, so buyers order close to the shipment date and specify moisture-barrier packing."],
    faqs: [q("Is bajra flour gluten-free?", "Pearl millet contains no gluten. If your label claims gluten-free, ask for testing, because milling on shared equipment can introduce traces."), q("How should bajra flour be shipped?", "In lined bags, kept cool and dry. Order freshly milled lots, as the flour has a shorter shelf life than wheat flour.")],
  },
  'maida': {
    overview: ["Maida is refined wheat flour milled from the endosperm, with the bran and germ removed. Bakeries and snack makers usually specify protein, ash and mesh to suit the product."],
    faqs: [q("Is maida the same as all-purpose flour?", "They are close. Maida is a finely milled white wheat flour used much like all-purpose flour, though protein and ash vary by mill, so compare specifications."), q("What protein level should I ask for?", "Soft products such as biscuits use lower protein, and breads and naan use higher protein. Tell us the end use.")],
  },
  'kala-chana': {
    overview: ["Kala chana is the desi type of chickpea, smaller and darker than kabuli, with a thicker seed coat. It is grown widely in Madhya Pradesh, Rajasthan and Maharashtra."],
    faqs: [q("What is the difference between kala chana and kabuli chana?", "Kala chana is small and dark with a thick skin; kabuli chana is larger and cream coloured. Kala chana is also split to make chana dal and milled into besan."), q("What should I specify when ordering?", "Size, moisture, foreign matter, damaged grains and the cleaning standard, plus the pack size.")],
  },
  'dry-ginger-powder': {
    overview: ["Dry ginger powder is milled from dried ginger rhizomes, known as sonth in India. Kerala and the north-eastern states are important growing areas."],
    faqs: [q("Is dry ginger powder the same as sonth?", "Yes. Sonth or saunth is the Hindi name for dried ginger."), q("What do importers check?", "Volatile oil, moisture, total ash, mesh size and microbiology. Steam sterilisation can be requested where low counts are needed.")],
  },
  'red-kidney-beans': {
    overview: ["Red kidney beans, or rajma, are sold by type, including Chitra, Jammu and dark red. Size and colour differ between types, so name the type in your enquiry."],
    faqs: [q("What is rajma called in English?", "Rajma is the Hindi name for kidney beans."), q("Which type should I choose?", "Dark red types suit canning and retail where colour matters; speckled Chitra is popular in North Indian cooking. Ask for a sample of each.")],
  },
  'urad-gota': {
    overview: ["Urad gota is black gram with the black skin removed and the kernel left whole. Batter and papad makers buy it for its white colour and binding quality."],
    faqs: [q("What is urad gota?", "Whole urad dal without its skin, also called white whole urad."), q("How is it different from split urad dal?", "Gota is the whole kernel; dhuli urad dal is split into two halves. Both are skinless.")],
  },
  'dhuli-urad-dal': {
    overview: ["Dhuli urad dal is split black gram with the skin washed off. It is the base of idli and dosa batter, medu vada and many papads."],
    faqs: [q("What does dhuli urad dal mean?", "Dhuli means washed: the split dal has had its black skin removed."), q("What matters for batter makers?", "Clean white colour, even splits, low foreign matter and recent crop, which affects fermentation and yield.")],
  },
  'black-pepper': {
    overview: ["Indian black pepper is grown mainly in Kerala and Karnataka. Bulk lots are traded by density in grams per litre, and by berry size for Tellicherry grades."],
    faqs: [q("What is the difference between Malabar and Tellicherry pepper?", "Malabar is the general grade of pepper from the Malabar coast; Tellicherry is the selection of larger berries."), q("What does 550 g/l mean?", "It is the bulk density: one litre of the pepper weighs 550 grams. Higher density generally means fuller, heavier berries.")],
  },
  'garden-cress-seeds': {
    overview: ["Garden cress seeds are small reddish-brown seeds, called halim or aliv in India. They swell and form a gel in water."],
    faqs: [q("Are garden cress seeds the same as halim or aliv?", "Yes. Halim, aliv and asaliya are Indian names for garden cress (Lepidium sativum) seed."), q("What should the specification cover?", "Purity, moisture, foreign matter and microbiology.")],
  },
  'ragi-flour': {
    overview: ["Ragi is finger millet, grown largely in Karnataka and Tamil Nadu. Food makers buy it plain or ask for sprouted or roasted versions."],
    faqs: [q("Is ragi the same as finger millet?", "Yes. Ragi, nachni and finger millet are the same grain."), q("Is ragi flour gluten-free?", "Finger millet contains no gluten. Ask for testing if your label makes the claim.")],
  },
  'reetha-soapnut': {
    overview: ["Soapnut shells contain saponins that lather in water, which is why they are used in shampoos and laundry products."],
    faqs: [q("Is reetha the same as soapnut?", "Yes. Reetha or aritha is the Indian name for soapnut (Sapindus)."), q("Should I buy whole, deseeded or powder?", "Processors usually prefer deseeded shells or powder, as the saponins are in the shell; whole fruit suits retail packing.")],
  },
  'ponni-rice': {
    overview: ["Ponni is a South Indian medium-grain rice named after the Kaveri river. It is sold raw or boiled, and aged lots cook less sticky."],
    faqs: [q("Is Ponni rice basmati?", "No. Ponni is a non-basmati medium-grain rice without the basmati aroma."), q("Should I order raw or boiled Ponni?", "Boiled Ponni keeps separate grains and is popular for daily meals; raw Ponni cooks softer. State which you want.")],
  },
  'psyllium-husk': {
    overview: ["Psyllium husk, or isabgol, is the outer coat of Plantago ovata seed. India is the leading supplier, with processing centred in north Gujarat."],
    faqs: [q("Is psyllium husk the same as isabgol?", "Yes. Isabgol is the Indian name for psyllium husk."), q("How do I choose a purity grade?", "Higher purity has more swell and less extraneous matter and is used in pharmaceuticals and supplements; 85% grades are common in food and feed. Ask for swell volume with the quote."), q("Is ispaghula husk the same as psyllium husk?", "Yes. Ispaghula, isabgol and psyllium husk are names for the husk of Plantago ovata seed."), q("Do you export psyllium seeds as well as husk?", "Yes. Whole psyllium seeds are listed separately, for processors who mill their own husk.")],
  },
  'red-chilli-flakes': {
    faqs: [q("Is crushed red pepper the same as red chilli flakes?", "Yes. Crushed red pepper is the name used mainly in the USA for dried red chillies crushed into flakes. Tell us the heat (SHU), colour and particle size you need, and whether you want seeds in or out.")],
  },
  'cut-turmeric': {
    overview: ["Cut turmeric is dried turmeric sliced or cut into small pieces, which saves a crushing step for extractors, grinders and tea blenders."],
    faqs: [q("Why buy cut turmeric instead of fingers?", "It is ready for tea bags, extraction or grinding, and pieces are easier to dose."), q("What should I specify?", "Curcumin level, cut size, moisture and whether you need sorting or sterilisation."), q("Do you supply turmeric slices in bulk for wholesale?", "Yes. Turmeric slices are packed in 25 kg PP or multi-wall paper bags with an inner liner, or 10–20 kg cartons, from 1 MT or as part of a mixed container."), q("Can you supply cut and sifted or tea-bag cut turmeric?", "Slice size is agreed per order, typically 3–5 mm. If you need a cut and sifted (C/S) or tea-bag cut range, send the size you need and we confirm whether we can meet it before quoting.")],
  },
  'jaggery-powder': {
    overview: ["Jaggery powder is made from sugarcane juice boiled down without separating the molasses, then granulated and sieved."],
    faqs: [q("How is jaggery powder different from brown sugar?", "Jaggery is unrefined cane juice solids; most brown sugar is refined sugar with molasses added back."), q("How should it be packed for export?", "In moisture-proof liners, because jaggery absorbs moisture and can cake in humid conditions.")],
  },
  'ashwagandha-root': {
    overview: ["Ashwagandha is a dryland crop, with Madhya Pradesh and Rajasthan the main trading belt. Roots are sorted by thickness and texture, and extractors pay attention to withanolide content."],
    faqs: [q("Which part of ashwagandha do you supply?", "The dried root, whole, cut or powdered."), q("Can withanolide content be tested?", "Yes, ask for a laboratory test on the lot. State the method your buyer uses.")],
  },
  'parboiled-rice': {
    overview: ["Parboiling moves some nutrients from the bran into the grain and hardens it, so it breaks less in milling and stays separate when cooked."],
    faqs: [q("Is parboiled rice the same as sella rice?", "Sella is the Indian trade name for parboiled rice, used especially for basmati."), q("What is the difference from white raw rice?", "Raw rice is milled without soaking and steaming; it is whiter and cooks softer.")],
  },
  '1509-basmati-rice': {
    overview: ["1509 is a Pusa basmati variety that matures earlier than 1121, so new crop reaches the market sooner."],
    faqs: [q("What is the difference between 1509 and 1121 basmati?", "Both are long-grain basmati. 1121 is known for longer cooked grain; 1509 is usually the lower-cost choice."), q("Is 1509 available as sella?", "Ask us for steam, sella or raw processing and we confirm what is available for your shipment.")],
  },
  'date-palm-jaggery': {
    overview: ["Date-palm jaggery, called nolen gur or khejur gur in Bengali, is made from date-palm sap tapped in the winter months."],
    faqs: [q("Is date palm jaggery the same as cane jaggery?", "No. It comes from date-palm sap and has its own aroma."), q("When is it available?", "The sap is tapped in winter, so fresh supply is seasonal. Enquire ahead.")],
  },
  'fennel-powder': {
    overview: ["Fennel powder is ground saunf. Green, evenly sized seed gives the best colour and aroma."],
    faqs: [q("Is fennel powder the same as saunf powder?", "Yes. Saunf is the Hindi name for fennel."), q("Can fennel powder be confused with aniseed?", "They taste similar but are different plants. State fennel (Foeniculum vulgare) on your order.")],
  },
  'black-cardamom': {
    overview: ["Black cardamom comes mainly from Sikkim and the eastern Himalaya. Its smoky flavour comes from drying over fire, so it does not replace green cardamom in sweets."],
    faqs: [q("What is black cardamom called in Hindi?", "Badi elaichi."), q("What should importers specify?", "Pod size, moisture, foreign matter and the drying style, since smoke level varies.")],
  },
};
