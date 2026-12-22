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
      q('Is Byadagi chilli the same as Byadgi?', 'Yes. Byadgi, Byadagi and Bedgi are spellings of the same Karnataka chilli, named after the town of Byadgi in Haveri district.'),
      q('Is Byadgi chilli spicy?', 'Only mildly. Byadgi is bought for colour, with pungency typically around 8,000–15,000 SHU, far milder than hot chillies such as Guntur Teja.'),
      q('What is the difference between Byadgi Dabbi and Kaddi?', 'Dabbi is short, plump and wrinkled with the deepest red colour and lowest heat. Kaddi is longer and thinner, a little hotter and lower in colour. Tell us your colour and heat targets and we offer the right type.'),
    ],
  },

  // ── Rice: answers to "what does BPT / RNR / MTU / HMT / IR mean" searches ──
  'bpt-rice': {
    faqs: [q('What is the full form of BPT in BPT rice?', 'BPT stands for Bapatla, the Agricultural Research Station in Andhra Pradesh where BPT 5204 was bred and released in 1986. The rice is also sold as Samba Mahsuri.')],
  },
  'rnr-rice': {
    faqs: [q('What is the full form of RNR in RNR rice?', 'RNR stands for Rajendranagar in Hyderabad, home of the rice research centre of Professor Jayashankar Telangana State Agricultural University, which released RNR 15048 in 2015. It is also called Telangana Sona.')],
  },
  'mtu-1010-rice': {
    faqs: [q('What is the full form of MTU in MTU 1010 rice?', 'MTU stands for Maruteru, the Andhra Pradesh Rice Research Institute in West Godavari district where the variety was bred. Farmers also call MTU 1010 Cotton Dora Sannalu.')],
  },
  'swarna-rice': {
    faqs: [q('Is Swarna rice the same as MTU 7029?', 'Yes. Swarna is the popular name of MTU 7029, bred at the Andhra Pradesh Rice Research Institute, Maruteru.')],
  },
  'hmt-rice': {
    faqs: [q('What is the full form of HMT in HMT rice?', 'HMT stands for Hindustan Machine Tools, the maker of a popular wristwatch. Dadaji Ramaji Khobragade, a farmer in Nagbhid, Maharashtra, selected the variety in the 1980s and named it after the watch.')],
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
    overview: ["Cut turmeric is dried turmeric sliced or cut into small pieces, which saves a crushing step for extractors, grinders and tea blenders. It is sold as slices, as cut and sifted (C&S) and as tea-bag cut (TBC)."],
    faqs: [q("Why buy cut turmeric instead of fingers?", "It is ready for tea bags, extraction or grinding, and pieces are easier to dose."), q("What should I specify?", "Curcumin level, cut size, moisture and whether you need sorting or sterilisation."), q("Do you supply turmeric slices in bulk for wholesale?", "Yes. Turmeric slices are packed in 25 kg PP or multi-wall paper bags with an inner liner, or 10–20 kg cartons, from 1 MT or as part of a mixed container."), q("Do you supply C&S and TBC turmeric?", "Yes, both. Cut and sifted (C&S, also written C/S) is turmeric cut to a size range with the dust sieved out. Tea-bag cut (TBC) is cut finer, to flow into tea bags. Send the sieve range you need and we quote on it."), q("Is organic turmeric C&S or TBC available?", "Yes. Slices, C&S and TBC can be supplied from conventional, IPM or certified organic lots. Organic lots ship with their organic certificates.")],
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
    faqs: [q("What is black cardamom called in Hindi?", "Badi elaichi or moti elaichi. In English it is also called large cardamom."), q("What should importers specify?", "Pod size, moisture, foreign matter and the drying style, since smoke level varies."), q("Do you supply black cardamom powder?", "Yes. The Indian food standard defines it as ground seeds with nothing added, with at most 11% moisture and at least 1% volatile oil. The HS code for ground cardamom is 0908.32.")],
  },
  // ── Forms and varieties of the ten priority products (batch 1) ──
  'guntur-chilli': {
    faqs: [
      q('Is Guntur Sannam the same as S4 chilli?', 'Yes. Sannam, also spelled Sanam, and S4 are two names for the same Guntur chilli. 334 and S10 are close to it and are sold as separate items, so name the type on your order.'),
    ],
  },
  '334-chilli': {
    faqs: [
      q('How hot is 334 chilli?', 'Medium-hot. Indian exporters usually quote about 18,000–40,000 SHU, with a colour of about 40–80 ASTA. Both change with the season, so we test the lot before shipment.'),
      q('Is 334 the same as Sannam S4 chilli?', 'They are close, and some sellers treat them as one. We list them separately: order 334 if your recipe or label was set on 334, and Sannam S4 if it was set on S4. A sample of the lot settles it.'),
      q('Is 334 chilli good for chilli powder?', 'Yes. It is commonly ground for everyday red chilli powder. For powder, choose stemless and state your colour, heat and mesh.'),
    ],
  },
  's10-chilli': {
    faqs: [
      q('How hot is S10 chilli?', 'Medium-hot. Indian exporters usually quote about 18,000–40,000 SHU, with a colour of about 40–80 ASTA. That is close to Sannam S4. We test the lot before shipment.'),
      q('What is S10 chilli?', 'S10, or Super 10, is a red chilli traded at Guntur beside Sannam S4. It is ground, crushed or packed whole.'),
      q('S10 or S4: which should I buy?', 'They are used in the same way, so compare the two lots on offer: colour value, heat, pod length and price. We can send samples of both.'),
    ],
  },
  'wonder-hot-chilli': {
    faqs: [
      q('What is the colour value of Wonder Hot chilli?', 'Indian exporters usually quote about 80–110 ASTA. We test the colour of the lot and send the result before shipment.'),
      q('Is Wonder Hot chilli very hot?', 'Do not rely on the name. Sellers publish very different figures. We test the heat (SHU) of the lot and agree a range with you before shipment.'),
      q('What is Wonder Hot chilli used for?', 'Whole-chilli packs, because the pods are long and deep red, and powders that need more colour.'),
    ],
  },
  'dd-chilli': {
    faqs: [
      q('How hot is DD chilli?', 'Hot, with strong colour: usually about 30,000–40,000 SHU and 100–140 ASTA. We test both on the lot you buy.'),
      q('What does DD chilli mean?', 'DD stands for Devanur Deluxe, a dark red, slightly wrinkled Indian chilli used by masala makers.'),
      q('DD or Byadgi: which has less heat?', 'Byadgi. It is a mild chilli bought for colour, at about 8,000–15,000 SHU. DD has more bite, at about 30,000–40,000 SHU. The two can be blended for one powder.'),
    ],
  },
  'mundu-chilli': {
    faqs: [
      q('How hot is Mundu chilli?', 'Medium. Indian sellers quote about 10,000–35,000 SHU. The range is wide because Ramnad and Anantapur lots differ, so agree a tested range for your lot.'),
      q('What is Mundu chilli called in English?', 'Round chilli. In Tamil it is called gundu milagai, and Ramnad Mundu is the type from Ramanathapuram.'),
      q('Why is Mundu chilli sold whole?', 'South Indian cooks fry the round pods whole in oil. For this use, ask for a low share of broken pods.'),
    ],
  },
  'birds-eye-chilli': {
    faqs: [
      q('How hot is Indian bird’s eye chilli?', 'Very hot. The Spices Board of India lists it at 0.589% capsaicin, which is about 94,000 SHU, with a colour value of about 42 ASTA. It is bought for heat, not colour.'),
      q('What is dhani chilli?', 'Dhani is the Indian name for bird’s eye chilli: a tiny, very hot chilli of the species Capsicum frutescens.'),
      q('Is Indian bird’s eye chilli the same as Teja?', 'No. Teja (S17) is a larger, slim chilli of the species Capsicum annuum, grown in Telangana and Andhra Pradesh. Bird’s eye pods are much smaller and come from the north-east.'),
    ],
  },
  'kashmiri-chilli-powder': {
    faqs: [
      q('Is Kashmiri chilli powder hot?', 'No. It is ground from mild pods of about 1,000–2,000 SHU. Teja pods, by comparison, run at about 75,000–100,000 SHU.'),
      q('What is the difference between Kashmiri and Byadgi chilli powder?', 'Both are bought for red colour. Byadgi is deeper in colour (pods about 150–200 ASTA) with more bite (about 8,000–15,000 SHU). Kashmiri is brighter and milder. The two can be blended.'),
      q('How do I know no colour is added?', 'Ask for the Sudan dye report with the certificate of analysis. Our chilli powder specification is strictly negative for Sudan dyes 1 to 4.'),
      q('Is Kashmiri chilli powder made from chillies grown in Kashmir?', 'Usually not. Most export supply is a Kashmiri-type chilli grown in other states. If your label will name Kashmir as the origin, tell us before you order.'),
    ],
  },
  'byadgi-chilli-powder': {
    faqs: [
      q('Which Byadgi is better for powder, Dabbi or Kaddi?', 'Dabbi gives the deepest colour and the least heat. Kaddi is a little hotter and lower in colour. Send your ASTA and SHU targets and we choose the pods to suit.'),
      q('Can Byadgi chilli powder replace paprika?', 'For colour, often yes. It has more heat than sweet paprika, so test it in your recipe with a sample first.'),
      q('How do I keep the red colour in storage?', 'Colour fades with light, heat and air. Keep the lined bags closed in a cool, dark store and order what you will use within the shelf life.'),
    ],
  },
  'guntur-chilli-powder': {
    faqs: [
      q('Is Guntur chilli powder the same as red chilli powder?', 'It is one type of it. Red chilli powder can be a blend of several chillies. Guntur chilli powder is ground from Guntur Sannam (S4), so write the variety on your order if your label names it.'),
      q('How hot is Guntur chilli powder?', 'Medium-hot. The pods are typically about 25,000–40,000 SHU, and the powder also depends on how much seed is ground in. Agree a range and we test the lot against it.'),
      q('Can I get Guntur powder with more colour?', 'Yes. It can be blended with Byadgi or Kashmiri powder to raise the ASTA. The product is then a blended red chilli powder, not single-variety Guntur.'),
    ],
  },
  'teja-chilli-powder': {
    faqs: [
      q('What is the SHU of Teja chilli powder?', 'The pods are typically 75,000–100,000 SHU. The powder depends on the lot and on the seed content, so agree a range and ask for the test result.'),
      q('Teja or Guntur chilli powder: which should I buy?', 'Buy Teja to add heat in small amounts. Buy Guntur for an all-round chilli powder with more colour and about half the heat or less.'),
      q('How should very hot chilli powder be handled?', 'Use gloves, a dust mask and eye protection when opening and mixing bags, and keep the dust down.'),
    ],
  },
  'green-cardamom-powder': {
    faqs: [
      q('Is cardamom powder ground from the seeds or the whole pod?', 'The Indian food standard (FSSAI 2.9.2) defines it as ground seeds with nothing added. Powder ground with the husk is weaker, so write “seeds only” on your order.'),
      q('Why is cardamom powder not bright green?', 'The green part is the husk. The seeds inside are dark brown, so pure seed powder is greyish brown.'),
      q('How long does cardamom powder keep its aroma?', 'It fades faster than whole pods. Buy smaller lots, keep the packs sealed, cool and dark, and check the volatile oil on the lot report.'),
    ],
  },
  'green-cardamom-husk': {
    faqs: [
      q('What is green cardamom husk used for?', 'Tea masala, flavoured tea, masala blends and oil extraction. It gives a lighter aroma than whole pods or seeds.'),
      q('Can cardamom husk be sold as cardamom powder?', 'No. The Indian food standard (FSSAI 2.9.2) defines cardamom powder as ground seeds with nothing added. If you grind the husk, name it as husk on your label.'),
      q('What is the HS code of cardamom husk?', 'India’s customs tariff lists cardamom husk at 0908.32.30, under crushed or ground cardamom (0908.32). Confirm the code for your country with your customs broker.'),
      q('What is elaichi chilka?', 'It is the Hindi name for cardamom husk. Chilka means skin or peel.'),
    ],
  },
  'mace-powder': {
    faqs: [
      q('Is mace powder the same as nutmeg powder?', 'No. Both come from the same fruit: nutmeg is the seed and mace is the red covering around it. Mace is lighter in taste and colour.'),
      q('What should I specify for mace powder?', 'Volatile oil, moisture, ash, mesh and your aflatoxin limit. The Indian food standard asks for at least 5% volatile oil and not more than 10% moisture.'),
      q('Is javitri powder mace powder?', 'Yes. Javitri is the Hindi name for mace. The spelling jaipatri is also used.'),
    ],
  },
  'lakadong-turmeric-powder': {
    faqs: [
      q('How can I check that Lakadong powder is genuine?', 'Ask for a curcumin test by HPLC on the powder you will receive, and for the origin on the documents. A result well below the 6.8–7.8% GI range suggests blending with other turmeric.'),
      q('How is Lakadong powder different from normal turmeric powder?', 'It has more curcumin: about 6.8–7.8%, against about 2–5% for most Indian turmeric. The colour is deeper, so you use less.'),
      q('Can I print the curcumin level on my pack?', 'Print a figure that every lot can meet, and check your market’s label rules. We send the test report for each lot.'),
    ],
  },
  'erode-turmeric': {
    faqs: [
      q('How much curcumin does Erode turmeric have?', 'The geographical indication (GI) range is 2.5–4.5%. Tell us your minimum and we test the lot against it.'),
      q('What is the difference between Erode and Salem turmeric?', 'Both come from Tamil Nadu. Erode fingers are shorter and slightly bent. Salem has bigger rhizomes and longer fingers.'),
    ],
  },
  'salem-turmeric': {
    faqs: [
      q('Does Salem turmeric have more curcumin than Erode turmeric?', 'Often, yes. Tamil Nadu Agricultural University lists Salem local at about 4.75% and Erode local at 3.9%. The lot result decides, so ask for the report.'),
      q('Who should buy Salem turmeric?', 'Packers who sell whole fingers, because the fingers are long and even, and grinders who want strong colour.'),
    ],
  },
  'nizamabad-turmeric': {
    faqs: [
      q('How much curcumin does Nizamabad turmeric have?', 'Usually about 2–4%, depending on the crop and the lot. If you need a minimum, state it with the test method and we select lots to match.'),
      q('What is Nizamabad turmeric best for?', 'Turmeric powder and wholesale trade. It is a volume origin, bought on price as well as colour.'),
      q('Does Sunita Agri Exports process turmeric at Nizamabad?', 'Yes. Our turmeric unit is at Nizamabad, where lots are cleaned, graded, ground where needed and packed.'),
    ],
  },
  'rajapuri-turmeric': {
    faqs: [
      q('Is Rajapuri turmeric the same as Sangli turmeric?', 'Rajapuri is a type of turmeric and Sangli is the market in Maharashtra where it is traded, so buyers often use both names for the same goods.'),
      q('How much curcumin does Sangli turmeric have?', 'The geographical indication (GI) range for Sangli turmeric is 2.8–4.3%. We confirm the figure on the lot you buy.'),
    ],
  },
  'alleppey-turmeric': {
    faqs: [
      q('How much curcumin does Alleppey turmeric have?', 'Usually about 4–7%, against about 2–5% for most Indian turmeric. Lakadong from Meghalaya is higher still, at 6.8–7.8%.'),
      q('Why do extractors buy Alleppey turmeric?', 'For its curcumin and deep colour. State the minimum curcumin and the test method (HPLC or spectrophotometric) when you ask for a quote.'),
      q('Is Alleppey turmeric grown in Alleppey?', 'The name comes from the port of Alleppey (Alappuzha) in Kerala, where it was traded. It is a Kerala turmeric.'),
    ],
  },
  'lakadong-turmeric': {
    faqs: [
      q('Why does Lakadong turmeric cost more?', 'The crop is small, comes from one hilly area of Meghalaya and carries about 6.8–7.8% curcumin, well above most Indian turmeric.'),
      q('Can I get Lakadong turmeric as powder?', 'Yes. Ask for a curcumin test on the powder itself, because it is the figure your label or recipe depends on.'),
    ],
  },
  'teja-chilli': {
    faqs: [
      q('Is Teja chilli spicy?', 'Yes, very. Teja (S17) is one of the hottest Indian chillies, typically about 75,000–100,000 SHU. It is bought for heat rather than colour, which is usually about 60–90 ASTA.'),
      q('What is the difference between Teja and Guntur Sannam chilli?', 'Teja is smaller and much hotter. Sannam (S4) is medium-hot with good red colour and suits general chilli powder and whole-chilli packs. Teja is added when a blend needs more heat.'),
    ],
  },
  'kashmiri-chilli': {
    faqs: [
      q('Is Kashmiri chilli hot?', 'No, it is mild: typically about 1,000–2,000 SHU. It is bought for its bright red colour, usually about 120–180 ASTA.'),
      q('Is all Kashmiri chilli grown in Kashmir?', 'No. Most export supply is Kashmiri-type chilli grown outside Kashmir in similar varieties. If the growing area matters for your label, ask for it when you request a quote.'),
    ],
  },
  'wrinkled-273-chilli': {
    faqs: [
      q('How hot is 273 chilli?', 'Medium: typically about 15,000–25,000 SHU, with colour of about 80–120 ASTA.'),
      q('Wrinkled 273 or Byadgi: which should I buy?', 'Both are wrinkled red chillies. Byadgi is milder with deeper colour (about 150–200 ASTA), so it suits colour-led blends. Wrinkled 273 has more heat, so it suits powders that need both.'),
    ],
  },
  'resham-patti-chilli': {
    faqs: [
      q('How hot is Resham Patti chilli?', 'Medium-hot: typically about 20,000–30,000 SHU, with colour of about 80–120 ASTA.'),
      q('Is Resham Patta the same as Resham Patti?', 'Yes. Resham Patti, Resham Patta and Rasam Patti are spellings buyers use for the same Gujarat chilli.'),
    ],
  },
  'endo-5-chilli': {
    faqs: [
      q('How hot is Endo 5 chilli?', 'Medium-hot to hot: typically about 30,000–50,000 SHU, with colour of about 80–110 ASTA.'),
      q('Is Endo 5 hotter than Teja?', 'No. Teja is much hotter, at about 75,000–100,000 SHU. Endo 5 is chosen for a bright red colour with moderate heat.'),
    ],
  },
  'chilli-seeds': {
    faqs: [
      q('Are these chilli seeds for planting?', 'No. They are separated from dried chillies during destemming and crushing, and are sold for oil extraction, seasoning blends and feed, not for sowing.'),
      q('What oil content do chilli seeds have?', 'Typically about 18–22%. Oil extractors should state the minimum they need, with moisture and purity, when asking for a quote.'),
    ],
  },
  'coriander-powder': {
    faqs: [
      q('Is coriander powder the same as dhania powder?', 'Yes. Dhania is the Hindi name for coriander, and dhania powder is ground coriander seed.'),
      q('Why does coriander powder vary in colour?', 'The seed decides it. Greener seed gives a brighter powder and browner seed a darker one. Send a reference sample or colour target with your enquiry.'),
    ],
  },
  'cumin-powder': {
    faqs: [
      q('Is cumin powder the same as jeera powder?', 'Yes. Jeera is the Hindi name for cumin, and jeera powder is ground cumin seed.'),
      q('Should I import cumin seed or cumin powder?', 'Seed keeps its aroma longer and suits buyers who grind locally. Powder saves the grinding step but loses aroma faster, so it is best ordered in fresh lots.'),
    ],
  },
  'shahi-jeera': {
    faqs: [
      q('Do you supply shahi jeera powder?', 'Yes, whole or ground. The aroma fades faster after grinding, so order powder in smaller, fresher lots.'),
      q('Is shahi jeera the same as kalonji?', 'No. Shahi jeera (Bunium persicum) is a slender, cumin-like seed. Kalonji is nigella (Nigella sativa), a small, black, angular seed. Both are sometimes sold as black cumin, so put the botanical name on your order.'),
      q('How is shahi jeera different from regular cumin?', 'It is thinner, darker and sweeter-smelling than regular cumin (Cuminum cyminum), and is used in biryani, korma and other Mughlai dishes.'),
    ],
  },
  'black-sesame': {
    faqs: [
      q('What is black sesame called in Hindi?', 'Kala til. Til is the Hindi name for sesame.'),
      q('Is black sesame hulled?', 'No, it is normally sold unhulled. The black colour is in the seed coat, so hulling would remove it.'),
    ],
  },
  'psyllium-husk-powder': {
    faqs: [
      q('Should I buy psyllium husk or husk powder?', 'Whole husk is used as it is or milled by the buyer. Powder is ready to mix, so it suits fibre supplements, drink mixes and baking.'),
      q('What mesh is psyllium husk powder?', 'Commonly 40, 60 or 100 mesh. State the mesh with the purity and swell volume you need, because finer powder thickens faster.'),
    ],
  },
  'psyllium-seeds': {
    faqs: [
      q('Are psyllium seeds the same as isabgol?', 'Isabgol is the Indian name for Plantago ovata and is used for both the seed and its husk. Write whole seed or husk on your order to avoid a mix-up.'),
      q('Should I buy psyllium seed or husk?', 'Buy whole seed if you mill the husk yourself. Buy husk or husk powder if you need a product that is ready to pack or blend.'),
    ],
  },
  'nutmeg': {
    faqs: [
      q('What does the nutmeg count mean?', 'It is the number of kernels in one pound. A lower count means larger nutmegs, so 80/90 count is bigger than 110/120.'),
      q('Is jaiphal the same as nutmeg?', 'Yes. Jaiphal is the Hindi name for nutmeg. Javitri is mace, the red covering around the same seed.'),
    ],
  },
  'nutmeg-powder': {
    faqs: [
      q('What mesh is nutmeg powder?', 'Usually 40–80 mesh, or ground to your specification.'),
      q('How should nutmeg powder be stored?', 'Sealed, cool and dry, away from light. Its aroma comes from volatile oil, which fades faster after grinding than in whole kernels.'),
    ],
  },
  'mace': {
    faqs: [
      q('Is javitri the same as mace?', 'Yes. Javitri is the Hindi name for mace. Its HS code is 0908.21 for whole or broken blades that are not ground, and 0908.22 when crushed or ground.'),
      q('Should I buy whole or broken mace?', 'Whole blades suit retail packs and premium masalas, where appearance matters. Broken mace suits grinding and oleoresin.'),
    ],
  },
  'tamarind': {
    faqs: [
      q('How much seed and fibre is left in seedless tamarind?', 'Typically no more than 2% in seedless pulp, with moisture up to about 20%. State your own limit when you ask for a quote.'),
      q('Is imli the same as tamarind?', 'Yes. Imli is the Hindi name for tamarind.'),
    ],
  },
  'tamarind-pulp-powder': {
    faqs: [
      q('Is tamarind pulp powder the same as tamarind kernel powder?', 'No. Pulp powder is dried from the fruit and tastes sour, so it is used for flavour. Kernel powder (TKP) is ground from the seed kernel and is used as a thickener.'),
      q('Does tamarind pulp powder contain a carrier?', 'Dried fruit powders often do, because the pulp is sticky; maltodextrin is a common one. Ask for the carrier and its percentage, as it affects sourness and your ingredient label.'),
    ],
  },
  'tamarind-kernel-powder': {
    faqs: [
      q('What is TKP?', 'TKP is tamarind kernel powder, ground from the inner kernel of the tamarind seed. It is a natural thickener used in textile printing, paper and jute, with food grade on request.'),
      q('What should a TKP purchase specification include?', 'Food or industrial grade, viscosity with the test method, protein (typically 15% or more), moisture (typically 8% or less), mesh and packing.'),
    ],
  },
  'tamarind-seed': {
    faqs: [
      q('Should I buy whole tamarind seed or decorticated kernel?', 'Whole seed still has its brown coat and suits processors who remove it themselves. Decorticated kernel has the coat removed and is ready to mill into kernel powder.'),
      q('Who buys tamarind seed?', 'Mainly makers of tamarind kernel powder, gum and feed.'),
    ],
  },
  'dry-ginger': {
    faqs: [
      q('Is saunth the same as dry ginger?', 'Yes. Sonth, saunth and sunth are Indian names for dried ginger.'),
      q('What is unbleached dry ginger?', 'Ginger dried without lime or bleaching, so it keeps its natural buff colour. If your market needs unbleached ginger, state it on your order.'),
    ],
  },
  'cut-ginger': {
    faqs: [
      q('What size are the ginger slices?', 'Typically 3–5 mm pieces, or tea-bag cut (TBC). Send the cut range you need with your enquiry.'),
      q('Are ginger slices dried or fresh?', 'Dried, with moisture of typically 10% or less. They are not fresh, pickled or candied ginger.'),
    ],
  },
  'curcumin-extract': {
    faqs: [
      q('Is turmeric extract the same as turmeric powder?', 'No. Turmeric powder is the whole ground rhizome, with about 2–5% curcumin. The extract is concentrated to at least 95% curcuminoids, measured by HPLC.'),
      q('What should I specify for 95% curcumin?', 'Curcuminoid content by HPLC, solvent residues, heavy metals, mesh and microbiology, with the limits for your market.'),
    ],
  },
  'black-turmeric': {
    faqs: [
      q('Is black turmeric the same as ordinary turmeric?', 'No. Black turmeric (Curcuma caesia) is a different plant with bluish-black flesh. It is sold for herbal and cosmetic use, not as a cooking spice.'),
      q('Can I buy black turmeric by the tonne?', 'Supply is seasonal and limited, so large quantities are checked before we quote. Send the quantity, form (dried rhizome or powder) and destination.'),
    ],
  },
  'wild-turmeric': {
    faqs: [
      q('Is wild turmeric used in food?', 'Not usually. Kasturi haldi (Curcuma aromatica) is used in face packs, soaps and other cosmetics. For cooking, choose turmeric fingers or powder.'),
      q('How is kasturi haldi different from regular turmeric?', 'It is more fragrant and is known for not staining the skin the way cooking turmeric does.'),
    ],
  },
  'mango-ginger': {
    faqs: [
      q('Is mango ginger a ginger or a turmeric?', 'It looks like ginger and smells of raw mango, but it is Curcuma amada, a relative of turmeric.'),
      q('Is amba haldi the same as mango ginger?', 'Yes. Amba haldi is the Hindi name for mango ginger.'),
    ],
  },
};
