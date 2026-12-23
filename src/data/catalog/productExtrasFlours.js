// Extra write-up and buyer questions for the flour, millet and staple pages (full-site audit, batch 3, 23 Dec 2026).
// Sources: FSSAI Food Products Standards ch. 2.4 (May 2025) for legal limits; DGFT notifications 34 and 35/2026-27 (wheat) and
// 37/2025-26 (de-oiled rice bran) for export rules;
// ICAR-IIMR/FAO millet manual for sowing, harvest and hulling yield; WDRA table for grain storage; published specifications of
// Indian exporters. Trade facts and typical values only: no capacity, price or health claims.
const q = (question, answer) => ({ question, answer });

export const FLOUR_EXTRAS = {
  // ── Wheat ──
  'chakki-atta': {
    overview: [
      'A chakki grinds the whole grain between stones. The heat and pressure break more of the starch, so the dough drinks more water and the roti stays soft for longer. A roller mill can make whole wheat flour too, but the dough behaves differently, which is why Indian shoppers look for the word chakki on the bag.',
      'Three questions decide the order: which wheat, how fine, and how much bran. Sharbati and other Madhya Pradesh wheats give a sweeter, golden atta and cost more than general blends. Because the germ oil stays in the flour, atta ages faster than maida. Buy for three months of sale, not a year.',
    ],
    faqs: [
      q('Is chakki atta the same as whole wheat flour?', 'It is a whole wheat flour ground on stones. Many Western whole wheat flours are roller-milled from harder wheat and coarser, so rotis made from them can turn out stiff.'),
      q('What is the difference between Sharbati atta and normal chakki atta?', 'The wheat. Sharbati is a premium type from Madhya Pradesh, known for golden grain and a sweeter taste. Normal chakki atta uses a blend of milling wheats.'),
      q('What specification does atta have to meet in India?', 'Moisture up to 14%, total ash up to 2.0%, acid-insoluble ash up to 0.15%, dry gluten at least 6% and 98% of it through a 500 micron sieve. Those are the FSSAI limits for atta.'),
      q('Can you supply multigrain atta?', 'Yes, to a recipe you approve. Under Indian rules multigrain atta must hold 50–90% whole wheat, with the other grains named on the label.'),
    ],
  },
  'wheat-flour': {
    overview: [
      'This page is for bakers, food factories and traders who buy by numbers. Protein and gluten set the use: around 8–9% for biscuits and cakes, 10–11% for everyday bread and noodles, higher for pizza and burger buns. Ash tells you how white the flour is. Send the numbers from your present flour and we match them.',
      'India reopened exports of wheat flour, maida, semolina and wholemeal atta on 24 August 2026, after a long ban. Buyers who moved to other origins in those years are testing Indian flour again, so ask for a baking sample along with the certificate of analysis.',
    ],
    faqs: [
      q('What is the difference between wheat flour, atta and maida?', 'Wheat flour is the general name. Atta is ground from the whole grain, bran included. Maida is refined white flour from the inner part of the grain only.'),
      q('Which protein level suits bread, biscuits and noodles?', 'About 8–9% for biscuits and cakes, 10–11% for ordinary bread and noodles, and more for buns and pizza. Indian wheats are mostly medium in protein, so strong bread flour may need added gluten.'),
      q('Can wheat flour be fortified?', 'Yes, on order. Send the vitamin and mineral levels your country requires, because they differ, and the flour is dosed and labelled to that standard.'),
      q('Does wheat flour contain gluten?', 'Yes. Atta, maida, sooji and all other wheat products contain gluten.'),
    ],
  },
  maida: {
    overview: [
      'Maida is refined wheat flour milled from the endosperm, with the bran and germ removed. Bakeries and snack makers usually specify protein, ash and mesh to suit the product. Typical Indian maida has 9–11% protein and ash near 0.5–0.6%, and it feels finer than most Western plain flour.',
      'Some markets do not accept flour bleached with benzoyl peroxide or treated with bromate. Say so when you ask for a price: unbleached, untreated maida is a normal order, slightly creamier in colour. Exports of maida from India have been free again since 24 August 2026.',
    ],
    faqs: [
      q('Is maida the same as all-purpose flour?', 'They are close. Maida is a finely milled white wheat flour used much like all-purpose flour, though protein and ash vary by mill, so compare specifications.'),
      q('Is maida the same as corn flour?', 'No. Maida is wheat and contains gluten. Corn flour, as the name is used in India, is maize starch and contains none.'),
      q('What protein level should I ask for?', 'Soft products such as biscuits use lower protein, and breads and naan use higher protein. Tell us the end use.'),
      q('What limits does maida have to meet in India?', 'Moisture up to 14%, total ash up to 1.0%, acid-insoluble ash up to 0.1%, dry gluten at least 7.5%, and 98% through a 212 micron sieve.'),
    ],
  },
  'sooji-rava': {
    overview: [
      'Sooji and rava are one product with two names, North and South. What changes is the grain size. Fine sooji (often sold as chiroti rava) goes into halwa and pastry, medium or Bombay rava into upma, and coarse into some breads and batters. Put the size on the order, or the wrong one arrives.',
      'Ordinary sooji comes from common wheat. Pasta makers want durum semolina, which is yellower and higher in protein; ask for it by name. Idli rava is different again: it is made of rice, and has its own page here.',
    ],
    faqs: [
      q('Are sooji, rava and semolina the same?', 'Yes. Sooji (suji) is the Hindi name, rava the South and West Indian name and semolina the English one.'),
      q('Is sooji the same as cream of wheat?', 'Very nearly. Cream of wheat is a brand of farina: wheat middlings of about the same size as fine sooji.'),
      q('Is sooji gluten-free?', 'No. It is wheat and contains gluten. For a gluten-free rava, look at idli rava, which is made from rice.'),
      q('What is the difference between Bombay rava, chiroti rava and bansi rava?', 'Bombay rava is medium and used for upma. Chiroti rava is very fine, for sweets and pastry. Bansi rava is made from durum-type wheat and is yellower and coarser.'),
    ],
  },
  'indian-wheat': {
    overview: [
      'India is the world’s second-largest wheat grower after China. Exports were stopped in May 2022 and opened again on 24 August 2026, when the government moved milling wheat and durum from “prohibited” to “free”. That makes Indian wheat a fresh option for mills in South Asia, the Gulf and East Africa.',
      'Name the type, not only the origin. Lokwan is the usual milling wheat of the west, Sharbati a premium roti wheat, and durum the hard amber grain for semolina and pasta. Protein, test weight and moisture settle the grade. Sowing is in October and November and the harvest in March and April, so April to June has the widest choice.',
    ],
    faqs: [
      q('What types of Indian wheat can be ordered?', 'Milling wheat such as Lokwan, premium Sharbati, and durum on request. Tell us the protein and the use, and we suggest the type.'),
      q('What are the usual limits for Indian milling wheat?', 'For food use Indian rules allow up to 14% moisture and 1% foreign matter. Export contracts normally ask for 12% moisture, test weight, protein and limits for shrivelled and weevilled grain.'),
      q('Is Indian wheat hard or soft?', 'Mostly medium-hard bread wheat, with some durum from Madhya Pradesh, Rajasthan and Gujarat.'),
      q('Can wheat be shipped in containers?', 'Yes, in 50 kg bags, or loose with a container liner for mills that can tip it. A fumigation and phytosanitary certificate goes with the lot.'),
    ],
  },
  // ── Pulse flours ──
  besan: {
    overview: [
      'By law, besan in India is milled only from skinless chana dal. It must hold at least 20% protein and no more than 12% moisture. The flour that breaks this rule most often is the one blended with yellow pea, which is cheaper and looks the same. A protein figure will not catch it, since peas are rich in protein too. Ask for a species test if the price seems too good.',
      'Grind decides the use. Fine besan (80 mesh and above) goes to batters, sev and cosmetics; a coarser ladoo besan gives grain to sweets. Fried-snack makers also ask for low moisture and steady colour, because both show in the fryer.',
    ],
    faqs: [
      q('Is besan the same as chickpea flour or gram flour?', 'Gram flour is besan. Chickpea flour sold in Western shops is often made from kabuli chickpeas; it is paler and absorbs more water. Besan is made from desi chana dal.'),
      q('Is besan gluten-free?', 'Chickpeas contain no gluten. If the label will say gluten-free, ask for a gluten test on the lot, because mills often handle wheat as well.'),
      q('What is the difference between besan and sattu?', 'Besan is ground from raw chana dal and has to be cooked. Sattu is ground from roasted chana and can be stirred into water and drunk.'),
      q('Can besan replace maida or corn flour?', 'In batters and as a thickener, yes, with a nutty taste and yellow colour. It has no gluten, so it cannot replace maida in bread.'),
      q('Which besan is used for ladoo?', 'A coarse grind, sold as ladoo besan or mota besan. Fine besan makes the sweet sticky.'),
    ],
  },
  sattu: {
    overview: [
      'Bihar, Jharkhand and eastern Uttar Pradesh drink sattu in summer and stuff it into litti and paratha through the year. Workers from those states carried the habit to the Gulf, Mauritius, Fiji and the Caribbean, and Indian grocers there stock it all year.',
      'Because it is eaten without cooking, sattu needs stricter hygiene than besan. Ask for a microbiology report and a fresh grind date. Indian rules for chana sattu set moisture at 8% or less, protein at 20% or more, and require all of it to pass a 35 mesh sieve.',
    ],
    faqs: [
      q('What is sattu made of?', 'Usually roasted Bengal gram, ground with or without some skin. Jau sattu is made from roasted barley, and mixed sattu holds both.'),
      q('What is the difference between sattu and besan?', 'Sattu is roasted before grinding and ready to eat. Besan is raw and must be cooked. Sattu is browner and smells of roasted gram.'),
      q('Is sattu the same as protein powder?', 'No. It is a whole roasted pulse flour with at least 20% protein. Protein powders are isolates with far more.'),
      q('How is sattu packed?', '500 g and 1 kg pouches with a good moisture barrier for shops, or 25 kg lined bags for repacking.'),
    ],
  },
  'moong-flour': {
    overview: [
      'Moong flour saves the soaking and grinding behind cheela, moong dal halwa, ladoo and many fried snacks. Two kinds are traded. Yellow flour comes from skinless moong dal; green flour is ground with the skin and is darker and coarser. Tell us which one, and the mesh.',
      'Noodle and vermicelli makers in East Asia usually want mung bean starch, not flour. The two are not interchangeable: the starch has had its protein washed out. If you need clear glass noodles, say so before you order.',
    ],
    faqs: [
      q('Is moong flour the same as mung bean starch?', 'No. The flour is the whole ground kernel, with its protein. The starch is a separated white powder used for glass noodles and jellies.'),
      q('What is moong flour used for?', 'Cheela, halwa, ladoo, papad, namkeen and gluten-free batters.'),
      q('Is moong flour gluten-free?', 'Moong contains no gluten. For a gluten-free label, ask for a test on the lot.'),
      q('Is roasted moong flour available?', 'It can be milled to order from roasted dal for ladoo and instant mixes. Send the colour you want and the quantity.'),
    ],
  },
  'urad-flour': {
    overview: [
      'Papad factories are the main buyers. The dough has to stretch thin without tearing, and that comes from the sticky gum in fresh, white urad. Vada and dosa mix makers want the same property for a different reason: it holds air. Old flour loses it, so ask for the milling date.',
      'Black specks show at once on a pale papad. We suggest writing a speck limit into the contract, with moisture, mesh and protein. Mills use dhuli urad or gota as raw material, and the flour from gota is usually the whiter of the two.',
    ],
    faqs: [
      q('What is urad flour used for?', 'Papad, medu vada, instant dosa and idli mixes, murukku and jalebi batters.'),
      q('Can urad flour be used for dosa instead of soaking urad dal?', 'Yes. Mix it with rice flour and water and let it ferment. The batter is quicker to make, and usually a little less airy than one ground from soaked gota.'),
      q('Which mesh is right for papad?', 'Most papad makers use a fine flour of about 80 mesh or finer. Send your present specification and we match it on the sample.'),
      q('Is urad flour gluten-free?', 'Black gram contains no gluten. Ask for a test if your label makes the claim.'),
    ],
  },
  // ── Rice, maize ──
  'rice-flour': {
    overview: [
      'Decide between dry-milled and wet-milled flour first. Dry-milled is the common, lower-cost type for batters, coatings, papad and bakery. Wet-milled flour, from soaked rice, is finer and softer and suits idiyappam, modak and some noodles. Raw rice gives a crisp fry, parboiled rice a harder bite.',
      'Mesh matters as much as method. Indian rules ask for 90% through 60 mesh, while baby-food and cosmetic makers order 100 mesh or finer. The flour can be milled from white, brown or broken rice, and the choice changes colour and cost.',
    ],
    faqs: [
      q('Is rice flour gluten-free?', 'Rice contains no gluten. If you print the claim, ask for a gluten test on the lot, because many mills also grind wheat.'),
      q('What is the difference between rice flour and glutinous rice flour?', 'Ordinary rice flour cooks up firm and is used for dosa and coatings. Glutinous (sweet) rice flour comes from sticky rice and turns chewy, as in mochi. We list the ordinary type.'),
      q('Is rice flour the same as rice starch?', 'No. Rice flour is the whole ground kernel with 6–8% protein. Rice starch has had the protein removed.'),
      q('Can rice flour replace maida or tapioca flour?', 'For crisp batters and thickening, yes. It gives no stretch, so bread and pasta need a binder as well.'),
    ],
  },
  'idli-rava': {
    overview: [
      'Idli rava is parboiled rice cracked to the size of coarse semolina. Soaked for a short time and folded into ground urad, it gives a soft idli without a wet grinder for the rice. Restaurants abroad like it because the batter comes out the same on every shift.',
      'The usual mix is one part urad to two parts idli rava. Buyers check three things: even grain, little dust, and a clean white or cream colour. Do not order it as “rava” alone. In most of India that word means wheat semolina, which contains gluten.',
    ],
    faqs: [
      q('What is the difference between idli rava and sooji?', 'Idli rava is cracked parboiled rice. Sooji, or Bombay rava, is wheat semolina and is used for upma and rava idli.'),
      q('Is idli rava the same as cream of rice or rice grits?', 'Close. Cream of rice is finer and usually from raw rice. Idli rava is coarser and from parboiled rice.'),
      q('Is idli rava gluten-free?', 'It is only rice, which has no gluten. Ask for a test if the pack makes the claim.'),
      q('How much urad goes with idli rava?', 'One cup of urad dal or gota to two cups of idli rava is the common home recipe.'),
    ],
  },
  'corn-flour': {
    overview: [
      'The name causes more wrong orders than any other flour. In India and Britain, “corn flour” usually means white maize starch, used to thicken soup. In the United States it means finely ground whole maize. This page is the ground maize: yellow makki atta for makki roti, tortillas, coatings and extruded snacks. For the white thickener, see corn starch.',
      'Whole maize flour has a germ, so it carries oil and ages faster. Degermed flour is paler, keeps longer and suits breweries and snack lines. Ask for an aflatoxin report in either case; maize is the grain where it matters most.',
    ],
    faqs: [
      q('What is the difference between corn flour and corn starch?', 'Corn flour here is ground maize: yellow, with protein, fibre and a corn taste. Corn starch (cornstarch in American recipes) is the white, tasteless starch separated from the grain. Cornmeal is maize ground coarser than flour.'),
      q('Is corn flour the same as makki ka atta?', 'Yes, this one is. Makki ka atta is yellow maize flour for makki roti.'),
      q('Is corn flour the same as maida?', 'No. Maida is refined wheat flour with gluten. Maize has none.'),
      q('Can this flour be used for tortillas?', 'For fresh maize rotis and coatings, yes. Mexican corn tortillas use masa harina, which is maize treated with lime before grinding.'),
    ],
  },
  'corn-starch': {
    overview: [
      'One powder, many buyers. Food plants thicken sauces and dust sweets with it. Paper and corrugation plants use it as glue, textile mills for sizing, and tablet makers as a binder. Each wants a different set of tests, so begin with the use. The food standard in India is at least 98% starch, up to 12% moisture, pH 4.5–7.0 and sulphur dioxide up to 70 ppm.',
      'This is native starch. It thins out in acid sauces, long boiling and freezing. If your process does any of those, ask for modified starch and say which E-number your market permits.',
    ],
    faqs: [
      q('Is corn starch the same as corn flour?', 'In India and Britain the white thickening powder called corn flour is corn starch. In the USA corn flour is ground whole maize. American recipes write it as one word, cornstarch. Ask for “maize starch” to avoid doubt.'),
      q('Which grades of corn starch are there?', 'Food, pharmaceutical (IP, BP or USP) and industrial. The powder looks alike; the tests, documents and price differ.'),
      q('Is corn starch gluten-free?', 'Maize contains no gluten. A test report can be added for gluten-free products.'),
      q('Is Indian corn starch non-GMO?', 'India has not approved any GM maize for growing. A non-GMO statement or PCR test can be arranged for the lot if your buyer needs it.'),
    ],
  },
  'tapioca-starch': {
    overview: [
      'Tapioca starch is washed out of cassava roots, grown in India mostly around Salem and Namakkal in Tamil Nadu. It cooks to a clear, stretchy paste with no taste of its own. That is why bakers use it in gluten-free bread, cheese puffs and chewy snacks, and why sauce makers choose it over corn starch for a glossy finish.',
      'Food buyers should look at whiteness, viscosity, pH and sulphur dioxide. Cassava contains natural cyanide compounds that processing removes, so ask for a residue test if your market sets a limit. The same starch, rolled and roasted, becomes sabudana.',
    ],
    faqs: [
      q('Is tapioca starch the same as tapioca flour?', 'In shops, usually yes: both names are used for the white starch. True cassava flour is different; it is the whole dried root, ground, with fibre in it.'),
      q('What is the difference between tapioca starch and cornstarch?', 'Tapioca sets clear, soft and stretchy. Corn starch sets cloudy and firm and stands up better to long boiling.'),
      q('Is sabudana made from tapioca starch?', 'Yes. The moist starch is shaped into pearls, roasted or steamed, and dried.'),
      q('Is tapioca starch gluten-free?', 'Cassava contains no gluten. Ask for a test on the lot if the pack makes the claim.'),
    ],
  },
  // ── Millet and other flours ──
  'bajra-flour': {
    overview: [
      'Bajra is pearl millet, grown mainly in Rajasthan, Gujarat, Haryana and Maharashtra. The flour has a high natural oil content and turns rancid sooner than wheat flour, so buyers order close to the shipment date and specify moisture-barrier packing.',
      'A bitter smell is the sign of old flour, and no packing can reverse it. For long routes, some buyers import the whole grain and mill it at the other end. We list whole bajra for that reason. If you need flour, ask about a heat-treated lot, which slows the change.',
    ],
    faqs: [
      q('Is bajra flour gluten-free?', 'Pearl millet contains no gluten. If your label claims gluten-free, ask for testing, because milling on shared equipment can introduce traces.'),
      q('How should bajra flour be shipped?', 'In lined bags, kept cool and dry. Order freshly milled lots, as the flour has a shorter shelf life than wheat flour.'),
      q('What is the difference between bajra, jowar and ragi flour?', 'Bajra is grey-green and strong in taste, jowar is pale and mild, ragi is red-brown and earthy. All three are millets without gluten.'),
      q('What is bajra flour used for?', 'Rotla and bhakri, khichdi, laddoo, gluten-free bread blends and health snacks.'),
    ],
  },
  'jowar-flour': {
    overview: [
      'Of the millet flours, jowar is the one bakers find easiest to work with. It is pale, mild and close to wheat in colour, so it slips into bread, cookie and pancake mixes without a strong taste. In Maharashtra and Karnataka it makes bhakri, the everyday flatbread.',
      'White jowar gives the lightest flour. Rabi (winter) grain from the Solapur belt, known as Maldandi, is prized for bhakri, while monsoon grain can carry grey marks from rain. Ask for the season as well as the colour, and for a fine mesh if it is going into baking mixes.',
    ],
    faqs: [
      q('Is jowar flour the same as sorghum flour?', 'Yes. Jowar is the Indian name for sorghum, also called milo in the feed trade.'),
      q('Is jowar flour gluten-free?', 'Sorghum contains no gluten. If the pack makes the claim, ask for a gluten test on the lot.'),
      q('Can jowar flour replace wheat flour in baking?', 'In part. Blends of 20–30% work in most recipes. For a full replacement add a binder such as psyllium husk or xanthan gum.'),
      q('Jowar flour or bajra flour: which keeps better?', 'Jowar. It has less oil, so it turns stale more slowly than bajra.'),
    ],
  },
  'ragi-flour': {
    overview: [
      'Ragi is finger millet, grown largely in Karnataka and Tamil Nadu. Food makers buy it plain or ask for sprouted or roasted versions. Plain flour suits mudde, roti and porridge. Sprouted ragi flour is sweeter and lighter and goes to infant-cereal makers; it costs more, because the grain is malted and dried first.',
      'Indian rules hold ragi flour to 10% moisture, drier than wheat flour, with at least 7% protein. The tiny seed hides sand easily, so acid-insoluble ash (limit 0.15%) is the test that tells you how well the grain was cleaned.',
    ],
    faqs: [
      q('Is ragi the same as finger millet?', 'Yes. Ragi, nachni and finger millet are the same grain.'),
      q('Is ragi flour gluten-free?', 'Finger millet contains no gluten. Ask for testing if your label makes the claim.'),
      q('What is the difference between ragi flour, sprouted ragi flour and ragi malt?', 'Ragi flour is the plain ground grain. Sprouted flour is ground after germinating and drying. Ragi malt is a drink mix made from the sprouted flour, often with sugar, milk powder or cardamom.'),
      q('Why does ragi flour feel gritty?', 'Either the grind is coarse or the grain was not destoned. Ask for a finer mesh and check the acid-insoluble ash.'),
    ],
  },
  'rajgira-flour': {
    overview: [
      'Rajgira means “royal grain”, and most of it is eaten on fasting days, when wheat and rice are set aside. Demand jumps before Navratri, Shravan and Ekadashi. Shops abroad should have it on the shelf two weeks before each festival, which means ordering two to three months ahead.',
      'The seed is a pseudocereal, not a grass, and has a malty, slightly peppery taste. Indian packs for fasting must stay clear of wheat, so ask how the mill is cleaned between runs. We also list whole amaranth seeds for popping, granola and laddoo makers.',
    ],
    faqs: [
      q('What is rajgira flour in English?', 'Amaranth flour, ground from the seeds of Amaranthus species. It is also sold as rajgira atta or ramdana atta.'),
      q('Is rajgira flour gluten-free?', 'Amaranth contains no gluten. For gluten-free or fasting packs, ask for a test and for milling away from wheat.'),
      q('What is the difference between rajgira, kuttu and singhara flour?', 'Rajgira is amaranth seed, kuttu is buckwheat and singhara is dried water chestnut. All three are used on fasting days; rajgira makes the softest puri.'),
      q('Is rajgira the same as quinoa?', 'No, but they are close relatives. Amaranth seed is much smaller and cooks to a porridge, while quinoa stays separate.'),
    ],
  },
  'singhara-flour': {
    overview: [
      'Singhara is the horned water chestnut that grows in ponds across Uttar Pradesh, Madhya Pradesh and Bihar. The nuts are gathered in autumn, shelled, sun-dried and ground into an off-white, starchy flour. It is a fasting flour first, used for puri, halwa and pakora, and a thickener second.',
      'Pond crops carry mud, so clean drying and sieving count for more than anything else. Look at acid-insoluble ash and colour. Grey flour usually means poor peeling or slow drying. The nuts come once a year; book festival stock early.',
    ],
    faqs: [
      q('What is singhara flour in English?', 'Water chestnut flour. The plant is Trapa natans, the horned water chestnut, not the crisp Chinese water chestnut used in stir-fries.'),
      q('Is singhara flour gluten-free?', 'Yes, by nature: it is a dried aquatic nut. Ask for a test when the pack makes the claim.'),
      q('What is the difference between singhara and kuttu flour?', 'Singhara is off-white, mild and starchy. Kuttu is buckwheat: greyish brown, nutty and stickier.'),
      q('Can singhara flour be used as a thickener?', 'Yes. It thickens gravies and sweets much as corn starch does, and also crisps up fried coatings.'),
    ],
  },
  'kuttu-flour': {
    overview: [
      'Kuttu ka atta is buckwheat flour. Indian households use it for puri and pakora in Navratri; elsewhere it goes into soba, blini, galettes and gluten-free bread. The two markets want different flour. Fasting packs are fine and grey-brown, while bakers may ask for light flour from hulled groats.',
      'Freshness is a safety point here. Old or damp kuttu flour has caused food-poisoning cases in India during festival weeks, so buy recently milled lots, keep the bags dry and print a short best-before date. India’s crop comes from the Himalayan hills and is small; order ahead.',
    ],
    faqs: [
      q('Is buckwheat a type of wheat?', 'No. Buckwheat is the seed of a plant related to rhubarb, and it contains no gluten.'),
      q('Is kuttu flour gluten-free?', 'Yes, by nature. Many mills also grind wheat, so ask for a gluten test if you print the claim.'),
      q('Does buckwheat need an allergen label?', 'In Japan and South Korea, yes: buckwheat is a listed allergen there. Check the rule for your country before printing packs.'),
      q('Do you supply whole buckwheat as well?', 'Yes. Whole grain and hulled groats are listed separately, so mills can grind their own.'),
    ],
  },
  // ── Bran ──
  'wheat-bran': {
    overview: [
      'Most wheat bran leaves the mill as feed for dairy cattle. A smaller share is cleaned and heat-treated for breakfast cereals, high-fibre bread and biscuits. The two should not be mixed up: food bran needs a microbiology report and food-grade bags, feed bran is bought on protein, fibre and moisture.',
      'Bran is light and takes up space, so a container fills by volume long before it reaches its weight limit. Pellets carry several times more per container than loose flakes. If freight is your worry, ask for pellets.',
    ],
    faqs: [
      q('Is wheat bran the same as dalia?', 'No. Bran is the outer skin of the grain. Dalia is the whole grain broken into pieces.'),
      q('What is the difference between wheat bran and wheat germ?', 'Bran is the fibrous outer layer. Germ is the small oily embryo, richer in fat and vitamins, and sold separately.'),
      q('Is wheat bran for people or for animals?', 'Both, in different grades. Tell us which one you need, because the cleaning, papers and packing differ.'),
      q('Does wheat bran contain gluten?', 'Yes. It always carries some flour, so it is not suitable for gluten-free food.'),
    ],
  },
  'rice-bran': {
    overview: [
      'Fresh rice bran holds roughly 15–20% oil, and an enzyme in it starts to spoil that oil within hours of milling. That fact shapes the whole trade. Raw bran is sold close to the mill for oil extraction. What travels well is de-oiled rice bran (DORB), with the oil taken out, or stabilised bran that has been heat-treated.',
      'Cattle, poultry and fish feed makers buy DORB as a cheap source of protein and energy. The usual protein is around 14–16%. Check silica and fibre too, because rice husk is sometimes mixed in to add weight.',
    ],
    faqs: [
      q('What is de-oiled rice bran?', 'The powder left after rice bran oil has been extracted, also called DORB, defatted rice bran or rice bran extraction. It stores far better than raw bran.'),
      q('Why does raw rice bran spoil so quickly?', 'Milling releases an enzyme that breaks down the oil, and free fatty acids rise within a day. Heat treatment or oil extraction stops it.'),
      q('Can DORB be exported from India?', 'Yes. India lifted its export ban on 3 October 2025 (DGFT notification 37/2025-26), after two years of prohibition. We check the rule again when you order.'),
      q('How can adulteration of rice bran be detected?', 'Compare silica (sand and husk), crude fibre and protein with your limits. High silica and fibre with low protein point to added husk.'),
    ],
  },
  // ── Whole millets ──
  'finger-millet': {
    overview: [
      'Finger millet is the small round seed Karnataka calls ragi and Maharashtra nachni. It is the only common millet eaten with its seed coat on, so there is no hulling step and nothing is lost before milling. Red-brown grain is standard; a cream-white type is grown too and makes paler baby foods.',
      'The rain-fed crop is cut around November. Buyers are flour mills, malt and infant-cereal makers and Indian grocers in the Gulf, Britain and North America. The seed is barely 1–2 mm across, so stones of the same size are hard to remove. Ask for destoned, Sortex-cleaned grain.',
    ],
    faqs: [
      q('Is finger millet the same as ragi?', 'Yes. Ragi (Kannada, Telugu, Hindi), nachni (Marathi) and kelvaragu (Tamil) all mean finger millet, Eleusine coracana.'),
      q('What limits apply to ragi grain?', 'India’s warehouse grade 1 allows up to 12% moisture, 0.1% foreign matter and 2% weevilled grain. Food rules set the outer limit at 13% moisture.'),
      q('Can finger millet be sprouted or malted?', 'Yes, if the lot is recent and untreated. Tell us it is for malting so that germination is checked.'),
      q('Do you also supply ragi flour?', 'Yes, plain, and sprouted or roasted on request. See the ragi flour page.'),
    ],
  },
  'sorghum-jowar': {
    overview: [
      'Sorghum is the fifth most grown cereal in the world, and India grows it for people as much as for animals. Food jowar is white or cream, hard and round, and is milled for bhakri, popped, puffed or cooked whole like couscous. Feed sorghum is a separate grade on our list, with looser limits.',
      'India has two crops. The monsoon one is sown in June and July, the winter one in September and October, and the winter grain is usually brighter. Gluten-free millers in Europe and the United States ask for low-tannin white types; most Indian white jowar is one.',
    ],
    faqs: [
      q('Is jowar the same as sorghum or milo?', 'Yes. Jowar is the Indian name, sorghum the English one, and milo is used for the feed grain in the American trade.'),
      q('What is the difference between jowar and bajra?', 'Jowar is sorghum: larger, round and pale. Bajra is pearl millet: smaller, grey and stronger in taste.'),
      q('Is this food-grade or feed-grade sorghum?', 'Food grade, cleaned for milling and cooking. Feed sorghum has its own page under animal and bird feed.'),
      q('Can jowar be popped?', 'Yes, though the pops are much smaller than maize popcorn. Small, hard, white grain at about 13–14% moisture pops best.'),
    ],
  },
  'pearl-millet-bajra': {
    overview: [
      'Bajra grows on sand and little rain, which is why Rajasthan leads and Haryana, Gujarat, Maharashtra and Uttar Pradesh follow. The grain is teardrop-shaped, 3–4 mm long, and grey, yellow-grey or greenish. It has more oil than most cereals, so whole grain travels better than flour.',
      'It is sown with the first monsoon rain and arrives from September to November. West African buyers know it as mil or gero and use it for porridge, couscous and fura. Say if you want it for food or for birds; food lots are cleaned harder and tested for ergot, a fungus that can affect this crop.',
    ],
    faqs: [
      q('Is bajra the same as pearl millet?', 'Yes. Bajra (Hindi), bajri (Gujarati, Marathi), kambu (Tamil) and sajjalu (Telugu) are names for pearl millet.'),
      q('What is the difference between bajra and ragi?', 'Bajra is a larger grey-green grain with a strong taste. Ragi is a tiny red-brown seed with a mild, earthy one.'),
      q('Should I import bajra grain or bajra flour?', 'Grain, if you can mill it. The flour turns bitter within weeks to months, while dry whole grain keeps for about a year.'),
      q('Why is ergot tested in bajra?', 'Wet weather at flowering can bring the fungus. Cleaning removes affected grains, and a test on the lot confirms it.'),
    ],
  },
  'foxtail-millet': {
    overview: [
      'Foxtail is usually the first small millet a new customer tries. The hulled grain is pale yellow, cooks in about 15 minutes and stays fluffy, so it replaces rice in upma, pongal and salads. Andhra Pradesh, Telangana, Karnataka and Tamil Nadu grow most of it.',
      'Ask whether an offer is for hulled “rice” or for grain in the husk. About three-quarters of the weight is left after hulling, so prices cannot be compared until both are the same thing. New crop comes in September and October, with a smaller one in January and February.',
    ],
    faqs: [
      q('What is foxtail millet called in Indian languages?', 'Kangni or kakum in Hindi, thinai in Tamil, korra in Telugu, navane in Kannada and rala in Marathi.'),
      q('What is the difference between foxtail millet and quinoa?', 'Foxtail is a true grass grain, smaller and milder. Quinoa is a seed from South America that needs washing to remove its bitter coat.'),
      q('Is foxtail millet sold hulled or unhulled?', 'Both. Hulled is ready to cook. Unhulled goes to millers, seed buyers and bird feed.'),
      q('What is the difference between foxtail millet and little millet?', 'Foxtail is yellow and slightly larger. Little millet is creamy white and cooks softer.'),
    ],
  },
  'little-millet': {
    overview: [
      'Little millet is the everyday grain of tribal districts in Madhya Pradesh, Chhattisgarh and Odisha, and of the hills of Tamil Nadu. Hulled, it looks like tiny broken rice and cooks almost as fast. That makes it the easiest swap for people who like soft rice.',
      'The crop is sown in June and early July and ripens in about three months. Lots are small and come from many farms, so ask for a composite sample, not a hand-picked one. Browntop millet (korale) is sometimes offered next to it. It is a different grain, and we can quote it on request.',
    ],
    faqs: [
      q('What is little millet called in India?', 'Kutki in Hindi, samai in Tamil, sama or samalu in Telugu, and same or saame in Kannada.'),
      q('Is little millet the same as barnyard millet or samak rice?', 'No. Samak rice is barnyard millet. The names sound alike, so put Panicum sumatrense on the order for little millet.'),
      q('Is bhagar or varai little millet?', 'It can be. In Maharashtra the names bhagar and varai are used for little millet and also for barnyard millet. Check the botanical name on the bag.'),
      q('How does little millet cook?', 'Like rice, with about two to two and a half cups of water to one cup of hulled grain, in 12–15 minutes.'),
    ],
  },
  'kodo-millet': {
    overview: [
      'Kodo has the toughest husk of the small millets, in several layers, so mills lose more grain getting to it: about two-thirds of the weight is left. That is the reason it usually costs more than foxtail. The hulled grain is light brown to cream, a little larger than the others and pleasantly chewy.',
      'Madhya Pradesh and Chhattisgarh are the main growers. Rain at harvest can let a fungus grow on the grain, which is known as kodo poisoning. Dry, clean, well-stored lots avoid it, and it is a fair reason to ask for a mycotoxin report. Most Indian exports go to the United States, the Gulf and Canada.',
    ],
    faqs: [
      q('What is kodo millet called in other languages?', 'Kodo or kodra in Hindi, varagu in Tamil, arikelu in Telugu, harka in Kannada, and kodri in Gujarati.'),
      q('What is kodo poisoning?', 'Illness from grain that got wet at harvest and grew a fungus. Buy well-dried, cleaned grain, and ask for a mycotoxin test on the lot.'),
      q('What is the difference between kodo and foxtail millet?', 'Kodo is browner, larger and chewier. Foxtail is yellow, quicker to cook and usually cheaper.'),
      q('Is kodo millet available polished and unpolished?', 'Yes. Unpolished keeps some bran and is darker; polished is paler and cooks faster. State which one goes on your label.'),
    ],
  },
  'barnyard-millet': {
    overview: [
      'In India this grain has two lives. As samak or vrat ke chawal it is the “rice” of fasting days. As kuthiraivali or udalu it is a health-store millet eaten all year. Shops that serve Indian families sell most of it just before Navratri, so book stock two to three months ahead.',
      'The Uttarakhand hills and Tamil Nadu are the best-known growing areas. The hulled grain is white, round and small, and cooks soft in 10 to 12 minutes. For fasting packs, ask for a line kept clear of wheat and other cereals. Hulling leaves about two-thirds of the original weight.',
    ],
    faqs: [
      q('Is barnyard millet the same as samak rice?', 'Yes. Samak, sama ke chawal, sanwa and vrat ke chawal are names for hulled barnyard millet.'),
      q('Is samak rice really rice?', 'No. It is a millet, Echinochloa frumentacea. It is called rice because it is cooked the same way.'),
      q('Is barnyard millet the same as bhagar or varai?', 'Often, yes, in Maharashtra and Gujarat (moraiyo). The same names are sometimes used for little millet, so check the botanical name.'),
      q('Which pack sizes sell for fasting?', '500 g and 1 kg pouches. We can pack in your brand, or supply 25 kg bags.'),
    ],
  },
  'proso-millet': {
    overview: [
      'Proso is the millet the rest of the world means by “millet”. The hulled yellow grain in European and American health shops, and in Russian and Ukrainian kasha (psheno), is this species. India grows it as a short summer or monsoon crop of 60 to 100 days, under the names chena and panivaragu.',
      'The outer husk may be white, red or brown, but the kernel inside is always yellow. We list food-grade grain here, hulled or in the husk. The coloured, in-husk grades for cage birds are on our red millet and bird-feed millet pages.',
    ],
    faqs: [
      q('What is proso millet called in India?', 'Chena or barri in Hindi, panivaragu in Tamil, variga in Telugu and baragu in Kannada.'),
      q('Is proso the same as common millet or yellow millet?', 'Yes. Common millet, broomcorn millet, hog millet, white millet and hulled yellow millet are all Panicum miliaceum.'),
      q('What is the difference between proso and foxtail millet?', 'Proso kernels are rounder, larger and brighter yellow. Foxtail is smaller and paler.'),
      q('Can I buy it for bird seed?', 'Yes. White, red and yellow in-husk grades are listed under animal and bird feed, with different limits.'),
    ],
  },
  // ── Flakes, grits and other staples ──
  'poha-flattened-rice': {
    overview: [
      'Poha is paddy that has been soaked, roasted and pressed flat, so it is already partly cooked. Rinse it and it is ready for the pan in minutes. Thickness is the grade. Thick (jada) poha holds its shape in kanda poha, medium suits most shops, thin goes into chivda, and paper-thin nylon poha is only for frying or roasting.',
      'Flakes break. Between the mill and a shelf overseas, rough handling turns good poha into crumbs, so agree a limit on broken flakes and dust, and ask how the bags are stacked. White poha is standard; red poha, from red rice, is sold to South Indian and Sri Lankan shoppers.',
    ],
    faqs: [
      q('What is poha called in English?', 'Flattened rice, beaten rice or rice flakes. Regional names include aval (Tamil, Malayalam), atukulu (Telugu), avalakki (Kannada) and chira (Bengali).'),
      q('What is the difference between thick and thin poha?', 'Thick poha is soaked and cooked for breakfast. Thin poha would turn to mush; it is roasted or fried for chivda.'),
      q('Is poha the same as puffed rice?', 'No. Poha is pressed flat and needs a short soak. Murmura is puffed with heat and eaten dry.'),
      q('Is poha the same as rice flakes for breakfast cereal?', 'No. Breakfast flakes are cooked with malt or sugar and toasted crisp. Poha is plain rice with nothing added, so it contains no gluten. Rolled oats are a different grain.'),
    ],
  },
  'puffed-rice-murmura': {
    overview: [
      'Murmura is parboiled rice puffed on hot sand or in hot air. Bhel puri vendors, chikki makers and snack mixers buy it, along with temples and Indian grocers. Names change by state: murmura, kurmura, mamra, muri, pori, laiya. The grain changes too, from small round Bengali muri to the long, thin Gujarati basmati mamra.',
      'You are shipping air. A 40 ft high-cube container fills with bags while still far below its weight limit, so freight per kilo is high. Importers therefore mix it on top of heavier goods such as rice or pulses. Tell us your list and we plan the load that way.',
    ],
    faqs: [
      q('Is murmura the same as kurmura, mamra or muri?', 'Yes. They are regional names for puffed rice, though the grain size and salt differ by region. Plain murmura is only rice, so it contains no gluten.'),
      q('What is the difference between murmura and Rice Krispies?', 'Murmura is plain puffed rice, sometimes with salt. Breakfast crisped rice is cooked with sugar and malt, then oven-puffed.'),
      q('How much puffed rice fits in a container?', 'It fills by volume, not by weight, so we quote by the number of bags. The figure depends on the variety and bag size; send your pack and we calculate it.'),
      q('How do you keep puffed rice crisp in transit?', 'With low moisture at packing, sealed liners and a dry container. Once a bag is open, it softens within days in humid weather.'),
    ],
  },
  'sabudana-tapioca-pearls': {
    overview: [
      'India’s sabudana comes almost entirely from the Salem area of Tamil Nadu, where cassava is crushed, the starch settled, rolled into pearls and dried. “Salem Sago” holds a geographical indication tag. Two families are sold: roasted, opaque white pearls for khichdi and vada, and steamed or nylon pearls, which are glassier and used for kheer and papad.',
      'Test the sample in the kitchen. Good pearls soak through in a few hours, stay separate and turn clear. Poor ones break into paste or keep a hard white centre. On paper, look for starch of 96% or more, moisture up to 12%, ash up to 0.4% and low sulphur dioxide.',
    ],
    faqs: [
      q('Is sabudana the same as tapioca pearls or sago?', 'Yes, in Indian trade. It is made from cassava (tapioca) starch. True sago comes from the pith of a palm and is a different product.'),
      q('What is the difference between sabudana and boba?', 'Both are tapioca pearls. Boba is larger, usually has brown sugar in it and is boiled until chewy for drinks. Sabudana is small, plain and white.'),
      q('Which size of sabudana should I order?', 'Large pearls for khichdi and vada, small ones for kheer and papad. Send a photo or sample of the size your shops sell.'),
      q('Is sabudana gluten-free and used for fasting?', 'It is pure cassava starch without gluten, and one of the main foods of Hindu fasting days, so demand rises before Navratri and Shravan.'),
    ],
  },
  'broken-wheat-dalia': {
    overview: [
      'Dalia is wheat, cleaned and cracked, with the bran left on. Fine dalia makes a milky porridge, medium goes into upma and khichdi, and the coarse grade, called lapsi or fada in Gujarat, is cooked with jaggery. The sizes are not standard between mills, so agree them by sieve or by sample.',
      'It is often confused with bulgur. Bulgur is boiled and dried before cracking, which is why it only needs soaking. Dalia is raw and has to be cooked. Middle Eastern buyers who ask for jareesh want something close to our coarse dalia.',
    ],
    faqs: [
      q('Is dalia the same as bulgur?', 'No. Bulgur is parboiled before it is cracked and cooks by soaking. Dalia is raw cracked wheat and needs 15–20 minutes of cooking.'),
      q('Is dalia the same as rava or sooji?', 'No. Rava is the refined inner part of the grain. Dalia is the whole grain in larger pieces.'),
      q('What is dalia called in English?', 'Broken wheat or cracked wheat. Note that “dalia dal” in Gujarat and Maharashtra is roasted split chana, a different food.'),
      q('Does dalia contain gluten?', 'Yes, it is whole wheat.'),
    ],
  },
  'pearl-barley': {
    overview: [
      'Pearling rubs the husk and most of the bran off barley and leaves a round, cream-white kernel. It thickens soup, stands in for rice in risotto and is boiled for barley water. Breweries need malting barley, and animal farms need feed barley; neither is this product.',
      'Rajasthan and Uttar Pradesh grow most of India’s barley as a winter crop, cut in March and April. Buyers choose by size and by how white the kernel is. A light pearling keeps more bran and a tan colour, and is sold as pot barley. If you need barley flour or flakes, tell us; both can be milled to order.',
    ],
    faqs: [
      q('What is the difference between pearl barley and hulled barley?', 'Hulled barley loses only the husk and keeps its bran. Pearl barley is polished further, so it is whiter and cooks faster.'),
      q('What is pearl barley called in Hindi?', 'Jau is the Hindi word for barley. Pearl barley is sold as jau or simply “barley” in most shops, and as barley arisi in Tamil.'),
      q('Is pearl barley gluten-free?', 'No. Barley contains gluten.'),
      q('What limits apply to pearl barley?', 'Indian food rules want a whitish grain with no more than 1% of other food grains. Export lots are usually set at 12–13% moisture and 0.5% foreign matter.'),
    ],
  },
};
