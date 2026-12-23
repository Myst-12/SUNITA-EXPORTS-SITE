// Extra write-up for oilseeds, superfood seeds, nuts and raisins (full-site audit, batch 5, December 2026): paragraphs and the
// questions buyers type into Google. Limits: FSSAI Food Products Standards chapters 2.3 and 2.4; AGMARK cashew grades; EU
// Regulations 2023/915 and 2019/1793 (June 2026 version). Codes: DGFT ITC-HS list. Loads, counts and shelf life: figures
// published by Indian exporters. Typical values only: no price, stock or health claims.
const q = (question, answer) => ({ question, answer });

export const SEED_EXTRAS = {
  // ── Sesame ──
  'hulled-white-sesame': {
    faqs: [
      q('How are sesame seeds hulled?', 'The cleaned seed is soaked or washed to loosen the skin, the skin is rubbed off by machine, and the white seed is washed, dried and colour-sorted. No bleach is needed for the white colour.'),
      q('Are hulled sesame seeds raw or roasted?', 'Raw, unless you order them roasted. Hulling removes the skin only; roasting is a separate step and has its own product page.'),
      q('What extra checks does the EU make on Indian sesame?', 'Indian sesame is on the EU list for extra Salmonella checks at the border (Regulation 2019/1793). In the June 2026 version, 30% of consignments are sampled for Salmonella and 20% for ethylene oxide. Clean processing, steam treatment and a test on the lot lower the risk of a rejection.'),
      q('Is sesame an allergen on food labels?', 'Yes. The EU, the UK, the USA and many other markets list sesame as an allergen that must be declared. It is a seed, not a tree nut.'),
    ],
  },
  'natural-white-sesame': {
    faqs: [
      q('What do 99/1 and 98/2 mean for sesame?', 'They are purity and admixture: 99/1 is at least 99% sesame and at most 1% other matter. Sortex-cleaned lots go to 99.95%.'),
      q('Is til the same as sesame?', 'Yes. Til is the Hindi and Gujarati name. Safed til is white sesame and kala til is black sesame.'),
      q('Is brown sesame the same as natural white sesame?', 'Both have the skin on, but brown sesame is a darker seed that is mostly pressed for oil. State the colour you accept: white, mixed or brown.'),
      q('How long does natural sesame keep?', 'About 12 months in a cool, dry store. The skin protects the oil, so natural seed keeps better than hulled or roasted seed.'),
    ],
  },
  'black-sesame': {
    overview: [
      'Lots are sold by purity (usually 99% or 99.5%) and by the share of brown seed, because a few pale seeds show at once in a black topping or paste. Moisture is normally 6% or less and oil 46% or more. Japan, Korea and China buy it for paste, desserts and seasoning; the EU and the USA mainly for bakery and retail jars.',
    ],
    faqs: [
      q('What is black sesame called in Hindi?', 'Kala til. Til is the Hindi name for sesame.'),
      q('Is black sesame the same as kalonji?', 'No. Kalonji is nigella (Nigella sativa), a dull, three-cornered seed with an onion-like taste. Black sesame is flat, oval and nutty.'),
      q('How do I know that black sesame is not dyed?', 'Natural black seed can tint water slightly, but the inside of the seed is pale and the colour does not come off on a dry white cloth. Write “no added colour” in the contract and ask for a dye test if your market needs it.'),
      q('Is black sesame hulled?', 'No, it is normally sold unhulled. The black colour is in the seed coat, so hulling would remove it.'),
    ],
  },
  'roasted-sesame-seeds': {
    overview: [
      'Roasting, also called toasting, turns sesame from a mild seed into a nutty topping that needs no further cooking. Hulled seed gives an even golden colour for buns, sushi, salads and spice mixes; natural seed gives a stronger taste; black seed is roasted for Korean and Japanese seasoning.',
      'The shade is agreed on a sample: light, medium or dark. Makers of tahini and sesame oil usually roast at their own plant, so they buy raw seed. Roasted seed is for buyers who want a ready-to-use ingredient.',
    ],
    faqs: [
      q('Are roasted sesame seeds hulled?', 'They can be either. Hulled seed gives a light, even colour; natural seed keeps its skin and tastes stronger. Say which you want on the order.'),
      q('Do roasted sesame seeds expire?', 'They stay safe while dry, but the oil slowly turns stale. Indian sellers give up to 12 months in sealed bags. After opening, use them within a few weeks.'),
      q('What is the HS code for roasted sesame seeds?', 'Roasted seeds move from 1207.40 (raw sesame) to 2008.19. The Indian 8-digit code is 2008 19 91, a new line since 1 May 2025.'),
      q('Should I buy raw or roasted sesame?', 'Buy raw if you bake, grind or press the seed. Buy roasted for toppings, seasoning and snack mixes that get no more heat.'),
    ],
  },
  // ── Groundnuts ──
  'raw-groundnuts': {
    overview: [
      'Kernels are sold by type and count. The count is the number of kernels in one ounce (28.35 g), so 38/42 is a large kernel and 80/90 a small one. Indian food rules allow at most 7% moisture and 5% damaged kernels, and most export contracts use the same 7%.',
      'Aflatoxin decides which markets a lot can enter. The EU allows 2 µg/kg of aflatoxin B1 and 4 µg/kg in total in peanuts that are ready to eat, and 8 and 15 µg/kg in peanuts that will still be sorted or treated. The USA allows 20 ppb in total. Tell us your market first, because the lot is chosen and tested against that limit.',
    ],
    faqs: [
      q('What is the difference between Java and Bold peanuts?', 'Java is a small, round, light-pink Spanish-type kernel. Bold is a larger, longer, reddish kernel of the runner and Virginia type. Java suits coated snacks, sweets and peanut butter; Bold suits salted whole peanuts and nut mixes.'),
      q('What does HPS groundnut mean?', 'Hand-picked selected: kernels sorted for size and appearance after shelling. HPS kernels have their own Indian code, 1202 42 10.'),
      q('What papers does India need for peanut exports?', 'Peanuts are handled under the APEDA export procedure: a registered processing unit, a sample drawn and tested by an approved laboratory, and a certificate for the lot. We arrange this before shipment.'),
      q('How many tonnes of peanuts fit in a container?', 'About 19 MT of kernels in a 20 ft container and about 26 MT in a 40 ft. In-shell peanuts are bulky and load far less.'),
    ],
  },
  'java-peanuts': {
    overview: [
      'Java kernels are small, round and light pink, with a thin skin that sticks close to the nut. They come from the bunch-type (Spanish) crop of Gujarat, and are the type most asked for in South-East Asia. Usual counts are 50/60, 60/70, 70/80 and 80/90 per ounce, with smaller sizes for crushing and paste.',
      'The round shape takes a coating evenly, which is why makers of coated peanuts, chikki and peanut sweets choose Java. The smaller counts cost less per tonne to grind, so they also go into peanut butter.',
    ],
    faqs: [
      q('What are Java peanuts?', 'An Indian trade name for small, round, pink-skinned Spanish-type peanut kernels. The name describes the type; the peanuts are grown in India, not on the island of Java.'),
      q('Which is better, Java or Bold peanuts?', 'It depends on the use. Java is smaller, rounder and suits coating, sweets and butter. Bold is larger and suits whole roasted and salted nuts. Compare lots of the same count.'),
      q('What is a TJ peanut?', 'A smaller kernel traded beside Java, often in counts of 80/90 and above. Sellers use the name loosely, so order by count and ask for a sample.'),
      q('Which count of Java peanuts should I order?', '50/60 and 60/70 for coated and roasted snacks, 70/80 and 80/90 for sweets, bars and peanut butter.'),
    ],
  },
  'bold-peanuts': {
    overview: [
      'Bold is India’s large, long peanut kernel, with a light-red to dark-red skin, grown mainly in the Saurashtra region of Gujarat and in Rajasthan. The common export counts are 38/42, 40/50, 50/60 and 60/70 per ounce.',
      'Buyers choose Bold where the whole nut is seen: roasted and salted peanuts, nut mixes, in-shell retail bags and chocolate. Ask for a limit on split and broken kernels, because splits lower the look of a snack pack.',
    ],
    faqs: [
      q('What count of Bold peanuts is best for salted snacks?', '38/42 or 40/50. The lower the count, the larger the kernel. 50/60 and 60/70 are used for smaller packs and nut mixes.'),
      q('Are Bold peanuts the same as runner peanuts?', 'They are the closest Indian match. Bold covers large runner- and Virginia-type kernels, so compare shape, count and taste on a sample if you replace US or Argentine runners.'),
      q('When is the new crop of Bold peanuts?', 'The main (kharif) crop is dug from September to November. A smaller summer crop comes in around April to June.'),
      q('Can Bold peanuts be supplied without skin?', 'Yes, as blanched kernels, whole or split. See the blanched peanuts page.'),
    ],
  },
  'blanched-peanuts': {
    overview: [
      'Blanched peanuts are raw kernels with the red skin taken off. The kernels are warmed until the skin loosens, the skin is rubbed away, and an optical sorter removes dark and damaged nuts. That last sort also lowers the aflatoxin risk, because the toxin sits mostly in discoloured kernels.',
      'They are sold whole or as splits, from Java or Bold kernels, for peanut butter, coated nuts, sauces, bakery and confectionery. Without its skin the kernel is exposed to air, so vacuum packing is normal for long voyages.',
    ],
    faqs: [
      q('Are blanched peanuts roasted?', 'No. They are warmed only enough to loosen the skin, so they still taste raw and need roasting or cooking.'),
      q('What is the HS code for blanched peanuts?', 'Most Indian sellers ship raw blanched kernels under 1202.42, and US Customs places them there too. Some customs offices use 2008.11. Ask your broker before the first shipment.'),
      q('Should I buy whole or split blanched peanuts?', 'Whole for coated and visible nuts. Splits cost less and work just as well in peanut butter, sauces and chopped toppings.'),
      q('How are blanched peanuts packed for export?', 'Usually in 25 kg vacuum bags, or two 12.5 kg vacuum bags in a carton. About 19 MT fits in a 20 ft container.'),
    ],
  },
  'roasted-peanuts': {
    overview: [
      'Roasted peanuts are ready to eat or to grind. They are ordered with skin, without skin, as splits or in shell, and as plain, salted or spiced nuts. The roast is fixed on a sample, because a darker roast gives more flavour and a shorter life.',
      'Moisture after roasting is usually 4% or less. Oxygen is the main enemy from then on: vacuum bags, or bags flushed with nitrogen, keep the nuts crisp on a long voyage. Order roasted peanuts close to the time of sale.',
    ],
    faqs: [
      q('What is the HS code for roasted peanuts?', '2008.11. The Indian 8-digit code is 2008 11 00. Raw peanuts are under 1202, so the duty in your country can differ.'),
      q('What is the difference between dry-roasted and oil-roasted peanuts?', 'Dry-roasted nuts are heated in hot air or hot sand with no added oil. Oil-roasted nuts are fried briefly, hold salt better and need oil on the ingredient list.'),
      q('How long do roasted peanuts keep?', 'About 6 months in sealed bags, and longer in vacuum or nitrogen packs kept cool. Raw kernels keep longer, so some buyers roast at destination.'),
      q('Can roasted peanuts be packed under my brand?', 'Yes, in pouches, jars or catering bags. Send the flavour, pack size and label rules of your country, including the peanut allergen statement.'),
    ],
  },
  // ── Other oilseeds ──
  soybeans: {
    overview: [
      'India has not approved any genetically modified soybean for planting, so Indian beans are non-GM by origin. Food makers and organic feed mills in Asia, Europe and the USA buy them for that reason. A non-GM (PCR) test can be added to the lot if your buyer asks for proof.',
      'The crop is sown in June and July and reaches the mandis from late September. Food-grade lots are cleaned and sized for soy milk, tofu and tempeh; crushing lots are bought on oil and moisture.',
    ],
    faqs: [
      q('Are Indian soybeans non-GMO?', 'Yes by origin: no GM soybean is approved for planting in India. For a non-GM label, ask for a PCR test and keep the lot separate through shipping.'),
      q('Are soybeans and soya chunks the same?', 'No. Soya chunks are made from defatted soy flour, after the oil has been removed from the bean.'),
      q('Which soybeans are used for tofu and soy milk?', 'Clean, food-grade beans with high protein, few splits and an even size. Splits and dark beans spoil colour and taste.'),
      q('Do soybeans contain gluten?', 'No, not by nature. Soy is a listed allergen in most markets, and a lot can pick up wheat in transport, so test it if your label says gluten-free.'),
    ],
  },
  'flax-seeds': {
    overview: [
      'Flax and linseed are the same seed. In the food trade it is called flax; in the oil, paint and feed trade it is called linseed. Indian seed is mostly brown, with a glossy skin and typically 35–45% oil, more than half of which is alpha-linolenic acid (omega-3).',
      'The EU limits hydrogen cyanide, which forms naturally in flax: 150 mg/kg in seed sold to consumers and 250 mg/kg in other lots. Ask for this test if you sell in Europe.',
    ],
    faqs: [
      q('Is linseed the same as flaxseed?', 'Yes, both are Linum usitatissimum, called alsi in India. “Flaxseed” is used for food and “linseed” for oil, paint and feed.'),
      q('Do you supply golden flaxseed?', 'Most Indian flax is brown. Golden seed is grown here in small amounts, so ask us before you plan a programme around it. The two have a similar composition.'),
      q('Should I buy whole or ground flaxseed?', 'Whole seed keeps about 12 months, because the skin protects the oil. Ground flax is easier to use but goes stale faster. See the flaxseed powder page.'),
      q('Which Indian states grow flaxseed?', 'Madhya Pradesh, Uttar Pradesh, Maharashtra, Chhattisgarh and Rajasthan. The winter crop is harvested in February and March.'),
    ],
  },
  'flaxseed-powder': {
    overview: [
      'Flaxseed powder, also sold as ground flax or flaxseed meal, is the whole seed milled with its oil. Bakers use it for fibre and as an egg replacer, because it forms a gel in water; cereal, bar and smoothie makers use it where whole seed would be too coarse.',
      'Milling opens the seed, so the oil meets the air. Freshly milled powder in vacuum or nitrogen-flushed bags, kept cool and dark, lasts longest. Lightly roasted powder has a nuttier taste and is common in India as a chutney and mukhwas base.',
    ],
    faqs: [
      q('Is flaxseed powder the same as flaxseed meal?', 'In food recipes, yes: both mean ground whole flax. In the feed trade, linseed meal is what remains after the oil is pressed out, and it has much less fat.'),
      q('How long does flaxseed powder keep?', 'Sellers give anything from 4 to 12 months. The packing decides it: vacuum or nitrogen-flushed bags in a cool store last longest. After opening, keep it cold.'),
      q('What is the HS code for flaxseed powder?', '1208.90, flour and meal of oil seeds; in India 1208 90 00. Whole flax is 1204.00 and pressed linseed cake is 2306.20.'),
      q('How do I use flaxseed powder as an egg replacer?', 'Mix one tablespoon of powder with three tablespoons of water and leave it for 5–10 minutes. The gel binds about as much as one egg in cakes and biscuits.'),
    ],
  },
  'sunflower-seeds': {
    overview: [
      'Three trades buy sunflower seed and each wants something different. Snack packers want long, striped, in-shell seed; bakeries want hulled kernels with few broken pieces; oil mills and bird-food packers want small black seed with a thin hull and more oil.',
      'In-shell seed is light and fills a container by volume, so ask for the loading weight with your quote. Kernels are denser but turn stale sooner and are better in vacuum or lined bags.',
    ],
    faqs: [
      q('What is the difference between black and striped sunflower seeds?', 'Black seed has a thin hull and more oil, for bird food and pressing. Striped seed is larger, with a thicker hull, for snacks and parrot mixes.'),
      q('Are sunflower seeds a nut?', 'No. They are the seeds of a daisy-family plant and are not a tree nut or a peanut. If your label says nut-free, ask for lots packed away from nuts.'),
      q('Do you supply hulled sunflower kernels?', 'Yes, kernels as well as in-shell seed. State the share of broken kernels you accept; bakery buyers often ask for 5% or less.'),
      q('How long do sunflower seeds keep?', 'About 9–12 months in a cool, dry store. In-shell seed keeps longer than kernels.'),
    ],
  },
  'safflower-seeds': {
    overview: [
      'Safflower, called kardi or kusum in India, is a winter oilseed of the dry districts of Maharashtra, Karnataka and Telangana. The plant is thorny and needs little water. Its white, thick-hulled seed is pressed for a light cooking oil and packed as bird food.',
      'Bird-food buyers pay for clean, bright white seed, because dust and dark seed show in a clear bag. Oil mills look at oil content and moisture instead.',
    ],
    faqs: [
      q('Why is safflower used in bird food?', 'Cardinals, grosbeaks and parrots eat it, while many squirrels avoid its bitter hull. Packers sell it alone or in premium mixes.'),
      q('Is safflower the same as saffron?', 'No. Saffron is the red thread of a crocus. Dried safflower petals are sometimes sold as cheap “saffron”, but they come from this oilseed plant.'),
      q('What is safflower called in India?', 'Kardi in Marathi, kusum or kusumbha in Hindi, and kusube in Kannada.'),
      q('What should a safflower contract state?', 'Purity (99% or more for bird food), moisture of 8% or less, colour, and oil content if you press it. About 18 MT fits in a 20 ft container.'),
    ],
  },
  'niger-seeds': {
    overview: [
      'Niger is a thin, shiny black seed about 5 mm long from the hill farms of Madhya Pradesh, Chhattisgarh, Odisha and Maharashtra. In India it is pressed for oil and ground into dry chutney; in Europe and North America it fills finch feeders under the name nyjer.',
      'Bird-food packers check purity first, because dust blocks the small holes of a finch feeder. Lots dry out and lose oil with age, and birds leave old seed, so ask for the crop year.',
    ],
    faqs: [
      q('Is niger seed the same as nyjer or thistle seed?', 'Yes, in the bird-food trade. Nyjer is a trade name for niger seed. It is often called thistle seed, but the plant (Guizotia abyssinica) is not a thistle.'),
      q('Does niger seed need heat treatment for the USA?', 'Yes. US rules let niger seed in only after an approved heat treatment, because it can carry dodder and other weed seeds. Tell us the destination first, so that the treatment and papers can be planned.'),
      q('Is niger seed the same as kalonji?', 'No. Kalonji is nigella (Nigella sativa), a kitchen spice. Niger is a long, shiny oilseed called ramtil in Hindi and karale in Marathi.'),
      q('Can people eat niger seed?', 'Yes. In Maharashtra, Karnataka and Andhra Pradesh it is roasted and ground into chutney, and the oil is used for cooking. Tell us if the order is for food, as the cleaning differs from bird food.'),
    ],
  },
  // ── Meals ──
  'cottonseed-meal': {
    overview: [
      'Two things set the value of cottonseed meal: whether the hull was removed before pressing, and how the oil was taken out. Meal from hulled (decorticated) seed has about 38–41% protein. Undecorticated cake has much less protein and more fibre and is a cattle feed.',
      'Cotton seed contains gossypol, which cattle with a working rumen tolerate and poultry, pigs and young calves do not. Feed mills ask for the free-gossypol figure and set the share in the ration with their nutritionist.',
    ],
    faqs: [
      q('What is the difference between cottonseed cake and cottonseed meal?', 'Cake comes from a mechanical press and keeps some oil. Meal is what remains after solvent extraction, with little oil and slightly more protein.'),
      q('Can cottonseed meal be fed to poultry?', 'Only in small amounts and with a known free-gossypol level, because gossypol harms poultry and can discolour egg yolks. Most of it goes to dairy and beef cattle.'),
      q('Can cottonseed meal be used as a fertiliser?', 'Yes, it is sold as a slow, organic source of nitrogen for gardens and acid-loving plants. Say so on the enquiry, as papers for fertiliser differ from papers for feed.'),
      q('What should a cottonseed meal contract state?', 'Protein, fibre, oil, moisture, sand and silica, free gossypol and aflatoxin, and whether the seed was decorticated.'),
    ],
  },
  'mustard-meal': {
    overview: [
      'Rapeseed-mustard is India’s largest winter oilseed, crushed mainly in Rajasthan, Haryana, Madhya Pradesh and Uttar Pradesh from March. The solvent-extracted meal is usually sold at 36–38% protein, with oil of about 1%, moisture of 10% or less and sand and silica of 2.5% or less.',
      'Indian seed is mostly a high-glucosinolate type, not canola. The meal tastes sharp and is fed at a limited share of the ration, mostly to cattle, buffalo, ducks and fish. South Korea, Bangladesh, Thailand and Vietnam are regular buyers.',
    ],
    faqs: [
      q('What is the difference between mustard cake and mustard meal?', 'Mustard cake (sarson khali) comes from the oil press and keeps some oil and its sharp smell. Meal is solvent-extracted, with about 1% oil and more protein.'),
      q('Is Indian mustard meal the same as canola meal?', 'No. Canola is bred for low erucic acid and low glucosinolates. Most Indian meal comes from ordinary rapeseed-mustard, so feed mills use a smaller share.'),
      q('Is mustard meal a good fertiliser?', 'Mustard cake is a common organic manure in India, with about 5% nitrogen. It is broken up or soaked before use.'),
      q('How much mustard meal fits in a container?', 'About 20 MT in a 20 ft container and 25 MT in a 40 ft, in 50 kg bags. The larger container is limited by weight, not space.'),
    ],
  },
  'other-oilseed-meals': {
    overview: [
      'This page covers meals that trade in smaller lots than soybean and mustard: groundnut, sesame, sunflower, safflower, niger and linseed (flaxseed). Protein runs from under 30% in undecorticated sunflower to about 45% in groundnut meal, so name the meal and the protein, not only “oil cake”.',
      'Expeller cake keeps 5–8% oil and gives more energy; solvent-extracted meal has about 1% oil and keeps better. Groundnut and cotton meals need an aflatoxin test: the EU allows 20 µg/kg of aflatoxin B1 in feed materials.',
    ],
    faqs: [
      q('Which oilseed meals can you source from India?', 'Groundnut, sesame, sunflower, safflower, niger and linseed meal or cake. Soybean, mustard, cottonseed and guar meals have their own pages. Volumes follow the crushing season.'),
      q('What is the difference between oil cake and de-oiled cake?', 'Oil cake comes from a press and keeps some oil. De-oiled cake has been through solvent extraction as well, so it has about 1% oil and a little more protein.'),
      q('Which HS codes apply to oilseed meals?', 'Groundnut meal is 2305.00, sunflower 2306.30, linseed 2306.20 and sesame 2306.90. In India sesame meal is 2306 90 14 (expeller) or 2306 90 24 (solvent-extracted).'),
      q('Can you mix several meals in one container?', 'Yes, in marked bags with a test report for each meal. It helps feed mills that want to try a new ingredient before a full container.'),
    ],
  },
  // ── Raisins ──
  'green-raisins': {
    overview: [
      'Growers dip ripe Thompson Seedless bunches in an alkaline oil emulsion and dry them on wire racks in the shade for two to three weeks. The dip opens the skin so the berry dries quickly and stays green. Tasgaon and Sangli in Maharashtra are the main auction markets.',
      'Indian food rules allow at most 15% moisture and 2% damaged berries in raisins. The EU allows up to 2,000 mg/kg of sulphur dioxide in dried grapes, and most countries want sulphites on the label above 10 mg/kg.',
    ],
    faqs: [
      q('Is kishmish the same as raisins?', 'Yes. Kishmish is the Hindi and Persian name for small seedless raisins, usually the green or golden type.'),
      q('How do green raisins stay green?', 'Fast drying in the shade, out of direct sun, after a dip that opens the skin. Some lots also get sulphur to hold the colour. Ask for the SO2 figure if you need a low-sulphur lot.'),
      q('What does the raisin count mean?', 'The number of berries in 100 g. A 250–320 count is a large raisin and 320–450 a smaller one.'),
      q('How much green raisin fits in a container?', 'About 18–20 MT in a 20 ft container in 10 kg or 15 kg cartons. Many buyers use a reefer in summer to stop sticking and sugaring.'),
    ],
  },
  'golden-raisins': {
    overview: [
      'Golden and green raisins come from the same grape. The difference is the treatment: golden raisins are exposed to sulphur dioxide before drying, which stops browning and leaves a bright yellow, plump fruit. The new crop is dried from February to April.',
      'Bakeries choose golden raisins where a dark fruit would spoil the look: light cakes, buns, cereal and rice dishes. The EU limit for sulphur dioxide in dried grapes is 2,000 mg/kg, and the label must name sulphites above 10 mg/kg.',
    ],
    faqs: [
      q('Are golden raisins and sultanas the same?', 'Nearly. In the UK and Australia, sultanas are dipped, light-brown seedless raisins. In the USA, “golden” raisins are treated with sulphur dioxide and are brighter yellow. Both are made from Thompson Seedless (Sultana) grapes.'),
      q('Are golden raisins made from green grapes?', 'Yes, from pale-green Thompson Seedless grapes and close relatives. The gold colour comes from the treatment and drying.'),
      q('Can I buy golden raisins without sulphur?', 'Raisins dried without sulphur turn light brown. If your label must say “no sulphites”, choose sun-dried black or untreated brown raisins and ask for a test under 10 mg/kg.'),
      q('How long do golden raisins keep?', '6–12 months in a cool, dry store at about 65% relative humidity. Heat darkens the colour and damp makes them stick, so refrigerated storage is best for long programmes.'),
    ],
  },
  'black-raisins': {
    overview: [
      'Black raisins are dried from dark grapes such as Sharad Seedless and Black Jumbo, without sulphur, so the colour is natural. The larger type with seeds is sold as munakka or black manuka, for retail dry-fruit shops, sweets and Ayurvedic products.',
      'State seedless or seeded, the count and the moisture. Indian food rules allow at most 15% moisture and 2% damaged berries. A little sugar on the skin is normal in dry storage and is not mould.',
    ],
    faqs: [
      q('Is munakka the same as black raisins?', 'Not always. Munakka is a large dried grape with seeds, brown or black. Black raisins are small and usually seedless. Write “with seeds” if you want munakka.'),
      q('Are black raisins treated with sulphur?', 'Normally not. They are sun-dried and dark by nature, which suits buyers who need raisins without sulphites. Ask for a test if the label makes that claim.'),
      q('What is the difference between black raisins and currants?', 'Currants are tiny raisins from the Black Corinth grape, mostly from Greece. Indian black raisins are larger and come from table-grape varieties.'),
      q('Why do black raisins get white spots?', 'It is usually fruit sugar that has come to the surface in dry or cold storage. It melts in warm water. Mould is fuzzy and smells musty: reject that lot.'),
    ],
  },
  'other-raisin-grades': {
    overview: [
      'Bakeries, chutney makers and cereal plants do not always need a first-grade raisin. Mixed colours, smaller counts, brown sun-dried raisins and seeded munakka do the same job in a filling, a sauce or a chopped mix, at a lower cost than retail fruit.',
      'The food-safety limits stay the same for every grade. Indian rules allow at most 15% moisture, 2% damaged and 15% sugared berries. What changes is colour, size and the number of stems you accept.',
    ],
    faqs: [
      q('What raisin grades are there besides green, golden and black?', 'Brown sun-dried raisins, mixed-colour lots, small counts for manufacturing, seeded munakka and long “sundekhani” raisins. Names differ by market, so send a photo or sample.'),
      q('Can raisins be supplied chopped or oiled?', 'Yes, on order. A light coat of vegetable oil stops raisins from sticking in a mixer or a cereal line. Tell us the oil you allow, as it goes on the label.'),
      q('What is the difference between raisins and sultanas?', 'Sultanas are a type of raisin: seedless, dipped before drying and lighter in colour. “Raisin” is the wider name for any dried grape.'),
      q('Which test should I ask for with a value grade?', 'Moisture, stems and cap-stems, sand, sulphur dioxide, ochratoxin A and live insects. A low price does not change the legal limits.'),
    ],
  },
  'cashew-kernels': {
    overview: [
      'Cashew grades are read in two parts: colour and count. W means white and the number is the kernels per pound, so W240 has 220–240 kernels in a pound (485–530 per kg) and W320 has 300–320 (660–705 per kg). W320 is the most traded grade; W180 and W210 are the largest. SW means scorched, and pieces are sold as butts, splits, LWP, SWP and BB.',
      'India shells its own crop from the west coast, Andhra Pradesh, Odisha and Tamil Nadu, and also raw nuts imported from Africa. If your label or duty rate depends on Indian-grown nuts, write the origin into the contract. Indian food rules allow at most 5% moisture.',
    ],
    faqs: [
      q('What is the difference between W240 and W320 cashews?', 'Size only. W240 has 220–240 kernels per pound and W320 has 300–320, so W240 kernels are about a third heavier. Taste and colour are the same.'),
      q('What is the HS code for cashew kernels?', '0801.32 for shelled cashews. In India whole kernels are 0801 32 20 and broken kernels 0801 32 10. Roasted or salted cashews are 2008 19 10.'),
      q('How are cashew kernels packed for export?', 'In 22.68 kg (50 lb) cartons, each with two 25 lb tins or vacuum pouches, flushed with carbon dioxide or nitrogen. A 20 ft container takes about 700 cartons, or 15.9 MT.'),
      q('Which cashew grade is best for cooking and sweets?', 'Splits and large white pieces (LWP) for sweets, gravies and bakery, and baby bits (BB) for toppings and ice cream. They taste the same as whole kernels and cost less.'),
    ],
  },
  // ── Superfood seeds ──
  'white-quinoa': {
    overview: [
      'Quinoa is a winter crop in India, sown in October and November and harvested in February and March, mainly in Rajasthan, Madhya Pradesh, Andhra Pradesh and Telangana. The raw seed has a bitter coat of saponin, which is removed by polishing, washing and drying.',
      'India has its own quinoa standard: moisture of 12% or less, saponin of 0.1% or less, foreign matter of 1% or less (stones and sand 0.25%) and damaged grain of 3% or less. Ask for a saponin figure and a stone count, because those are the two usual complaints.',
    ],
    faqs: [
      q('Is quinoa grown in India?', 'Yes, mostly in Rajasthan, Madhya Pradesh, Andhra Pradesh and Telangana. Volumes are smaller than in Peru and Bolivia, so book after the February–March harvest.'),
      q('Is quinoa a grain or a millet?', 'Neither. It is the seed of a plant related to spinach, cooked and sold like a grain, and is often called a pseudo-cereal. It contains no gluten by nature.'),
      q('Does quinoa have to be washed before cooking?', 'Export quinoa is already washed or polished to remove saponin. A quick rinse is still useful. Foam in the water shows that saponin is left.'),
      q('How much quinoa fits in a container?', 'About 18 MT in a 20 ft container and 25 MT in a 40 ft, in 25 kg bags.'),
    ],
  },
  'red-quinoa': {
    overview: [
      'Red quinoa is the same species as white, with a darker, thicker skin. It cooks in 15–20 minutes, a little slower than white, and the grains stay separate. That makes it the choice for salads, ready meals and tri-colour packs, where white quinoa would turn soft.',
      'The Indian quinoa standard applies to every colour: moisture of 12% or less, saponin of 0.1% or less and other grains of 0.5% or less. The red crop is smaller than the white, so agree the quantity and month early.',
    ],
    faqs: [
      q('What is the difference between red and white quinoa?', 'Red is firmer, nuttier and keeps its shape; white is softer and milder. The composition is close, so the choice is about texture and colour.'),
      q('What is tri-colour quinoa?', 'White, red and black quinoa in one bag, often about 70:15:15. We can pack the colours apart, or mixed to your ratio.'),
      q('Does red quinoa lose its colour in cooking?', 'A little colour goes into the water, but the grain stays reddish-brown. Cook it apart from white rice if you want a clean contrast.'),
      q('Is red quinoa gluten-free?', 'It contains no gluten by nature. If your label says gluten-free, ask for a gluten test on the lot, as fields and mills may also handle wheat.'),
    ],
  },
  'amaranth-seeds': {
    overview: [
      'Rajgira grows as a winter crop in north Gujarat and Rajasthan and as a summer crop in the Himalayan hills, where it is called ramdana. The Gujarat crop is harvested in March and April. The seed is only about 1 mm wide, so sand and small weed seeds are hard to remove, and cleaning decides the grade.',
      'The Indian standard for amaranth allows at most 12% moisture, 1% foreign matter, 1% other grains, 2% damaged and 3% immature seed. Buyers who pop the grain should also test how much of a sample pops, because old or over-dried seed pops badly.',
    ],
    faqs: [
      q('Are amaranth and quinoa the same?', 'No, but they are related. Amaranth seed is much smaller, cooks to a porridge and can be popped. Quinoa is larger and cooks to separate grains.'),
      q('Is rajgira the same as amaranth or ramdana?', 'Yes. Rajgira and ramdana are the Indian names for amaranth grain. Rajgira flour is the same seed, milled.'),
      q('What is the HS code for amaranth grain?', 'India lists it with the millets: 1008 29 91 for grain and 1008 21 91 for seed. Many other countries use 1008.90, other cereals, so check your own tariff.'),
      q('Can amaranth seed be planted?', 'Food lots are cleaned and may be stored for months, so germination is not guaranteed. Ask for sowing seed with a germination test if you want to plant it.'),
    ],
  },
  'basil-seeds': {
    overview: [
      'A soaked sabja seed swells to many times its size within minutes and forms a clear jelly around a black centre. Drink makers test this first: put a spoon of seed in a glass of water, wait 15 minutes, and check the swelling and the share of seeds that stay dry.',
      'The seed comes from sweet basil grown in Gujarat, Rajasthan, Madhya Pradesh and Uttar Pradesh, with most of the crop in from October to January. Bottled-drink makers ask for a low microbial count, since the seed is not always cooked.',
    ],
    faqs: [
      q('Are basil seeds and chia seeds the same?', 'No. Basil seeds are jet black, swell in minutes and hold a thick gel. Chia seeds are grey, white and brown, take longer to swell and are also eaten dry.'),
      q('Are sabja, tukmaria and falooda seeds the same?', 'Yes, they are all names for sweet basil seed (Ocimum basilicum). It is selasih in Indonesia and Malaysia, and hột é in Vietnam.'),
      q('How do you use sabja seeds?', 'Soak one teaspoon in a glass of water for 15 minutes, then add to falooda, sherbet, milk or lemonade. Do not swallow the seeds dry.'),
      q('Can basil seeds be sold as food in the EU?', 'The EU treats basil seed as a novel food with set uses, such as fruit drinks. Check the current Union list with your authority before you print a label.'),
    ],
  },
  'garden-cress-seeds': {
    overview: [
      'Garden cress seeds are sold as halim or aliv in India and as hab al rashad in Arab countries. They swell and form a gel in water. The plant is a winter crop of Rajasthan, Gujarat, Madhya Pradesh and Uttar Pradesh, harvested in February and March.',
      'Sellers offer 98%, 99% and 99.5% purity, with moisture of about 8–10%. The seed is small and reddish-brown, so check for sand, dark weed seeds and dust.',
    ],
    faqs: [
      q('Are garden cress seeds the same as halim or aliv?', 'Yes. Halim, aliv and asaliya are Indian names for garden cress (Lepidium sativum) seed. In Arabic it is hab al rashad.'),
      q('Are garden cress seeds and flaxseed the same?', 'No. Flax is larger, flat and glossy, with much more oil. Garden cress is a small, reddish seed of the mustard family with a peppery taste.'),
      q('How are halim seeds eaten?', 'Soaked in water or milk until they swell, or cooked into laddoo and kheer. They are not usually eaten dry.'),
      q('What should the specification cover?', 'Purity (99% or more), moisture, sand, microbiology and pesticide residues for your market. Ask for a germination test if you sell it for sprouting.'),
    ],
  },
  'chia-seeds': {
    overview: [
      'Chia is a newer Indian crop, grown in Madhya Pradesh, Rajasthan and Karnataka, with Neemuch as a main market. It is sown in October and harvested in February and March. Black chia is a natural mix of grey, brown and black seed; white chia is sorted out and sold at a premium.',
      'India’s chia standard sets moisture at 11.5% or less, foreign matter at 1% or less and damaged seed at 3% or less. Export lots are usually 99–99.95% pure. Buyers also check for brown, unripe seed, which does not swell well.',
    ],
    faqs: [
      q('What is the difference between chia seeds and sabja seeds?', 'Chia (Salvia hispanica) is grey, white and brown, swells slowly and can be eaten dry in cereal and bars. Sabja is sweet basil seed: jet black, swells within minutes and is always soaked.'),
      q('Is chia grown in India?', 'Yes, mainly in Madhya Pradesh, Rajasthan and Karnataka. Write Indian origin into the contract if your label needs it, because chia from South America is also traded.'),
      q('Can chia seeds be sold in the EU?', 'Yes. Chia is an authorised novel food in the EU, with conditions of use and labelling. Regulation 2021/668 also allows it to be sold loose.'),
      q('How many tonnes of chia seeds fit in a container?', 'About 18 MT in a 20 ft container and 26 MT in a 40 ft, in 25 kg bags. Shelf life is 12–24 months in a cool, dry store.'),
    ],
  },
  'pumpkin-seeds': {
    overview: [
      'Pumpkin seeds are sold in the shell, for roasting and salting, or as green kernels for bakery, bars, granola and snack mixes. Kernels are graded by size, colour and the share of broken pieces: AAA is the largest and cleanest, and A the value grade for food factories.',
      'Much of the kernel sold in India comes from China, so ask for the country of origin in writing. We state it on the quotation and the certificate of origin. Moisture is normally 8% or less, and kernels should smell fresh, not oily.',
    ],
    faqs: [
      q('What is the difference between shine-skin and grown-without-shell kernels?', 'Shine-skin kernels are shelled by machine and are dark green and flat. GWS kernels come from a pumpkin with almost no shell, are rounder and deeper green, and cost more.'),
      q('What is the HS code for pumpkin seeds?', 'Indian exporters usually declare raw seed under 1207.99 (1207 99 90) and roasted seed under 2008.19. Some countries put pumpkin kernels in 1212.99, so ask your broker.'),
      q('Are pumpkin seeds and pepitas the same?', 'Pepita is the Spanish name, used in the USA mostly for the green kernel without its shell.'),
      q('Are pumpkin seeds a nut?', 'No, they are seeds and not a listed tree-nut allergen. If your label says nut-free, ask for lots packed away from peanuts and cashews.'),
    ],
  },
  'watermelon-seeds': {
    overview: [
      'Watermelon kernels, called magaz or magaj in India, are the peeled white insides of the seed. Cooks grind them into a paste that thickens gravies, kormas and sweets with a mild, creamy taste and no colour. They are also used in thandai, namkeen and as a lower-cost swap for cashew paste.',
      'Char magaz means “four kernels”: melon, watermelon, pumpkin and cucumber, mixed. Ask for even white kernels with 99% purity, moisture of 6–8% and few brown or broken pieces. Kernels turn rancid in heat, so buy lined or vacuum bags for long voyages.',
    ],
    faqs: [
      q('Is magaz the same as watermelon seeds?', 'Magaz usually means the shelled kernel of watermelon or melon seed. Char magaz is a mix of four kernels: melon, watermelon, pumpkin and cucumber.'),
      q('What is the HS code for watermelon seeds?', '1207.70, melon seeds, which covers watermelon and other melons. The Indian 8-digit code is 1207 70 90.'),
      q('Can watermelon kernels replace cashews in gravy?', 'Yes. Soak and grind them to a smooth paste. The gravy is white and creamy with a milder taste than cashew, and the cost is lower.'),
      q('Do you supply the seeds in shell too?', 'Yes. Black in-shell seed is roasted and salted as a snack in the Middle East, China and West Africa. State the size and whether you want it raw or roasted.'),
    ],
  },
  makhana: {
    faqs: [
      q('What is the HS code for makhana?', 'India gave makhana its own codes from 1 May 2025: 2008 19 21 for popped makhana, 2008 19 22 for flour and powder, and 2008 19 29 for other prepared makhana. Outside India it is 2008.19.'),
      q('Are makhana and lotus seeds the same?', 'Not exactly. Makhana is the popped seed of the prickly water lily (Euryale ferox). True lotus seeds come from Nelumbo nucifera and are eaten boiled, not popped. English labels often say “popped lotus seeds” or “fox nuts” for makhana.'),
      q('What is Mithila makhana?', 'Makhana from the Mithila region of Bihar, which has a geographical indication (GI) tag since 2022. Use the name only for lots from registered producers.'),
      q('Is makhana a nut?', 'No, it is a seed, although it is sold as fox nut or gorgon nut. If your label says nut-free, ask for lots packed away from peanuts and tree nuts.'),
    ],
  },
  'moringa-leaf-powder': {
    overview: [
      'Good moringa powder is made from leaf stripped off the stalk, washed, dried in shade or at low heat and milled the same week. Stalks make the powder pale and coarse, and sun-drying turns it yellow-brown. Hold a sample against white paper: a bright, even green shows gentle drying.',
      'Leaf powders carry more bacteria than most dry foods, so the EU and the USA look at Salmonella, E. coli and total count, and at pesticide residues and heavy metals. Steam-sterilised lots are available for strict markets.',
    ],
    faqs: [
      q('What is moringa called in India?', 'Drumstick leaf in English, sahjan in Hindi, murungai in Tamil, munagaku in Telugu and saragva in Gujarati. The botanical name is Moringa oleifera.'),
      q('How should moringa leaf powder be packed?', 'In sealed, light-proof liners inside 25 kg bags, drums or cartons. Light fades the green and damp cakes the powder. Shelf life is usually 18–24 months.'),
      q('How much moringa powder fits in a container?', 'The powder is light and sellers report very different loads, often about 9–10 MT in a 20 ft container. We confirm the figure for your pack size.'),
      q('What mesh is moringa powder?', '80 mesh is common for capsules and smoothies. Finer 100 mesh suits tablets and drinks, and tea cut is a coarse leaf for tea bags.'),
    ],
  },
  'moringa-seeds': {
    overview: [
      'Moringa seeds are sold in three forms: with wings, for planting; wings removed, for oil and general use; and as white kernels with the shell off, for cold pressing. PKM-1 and PKM-2, bred at Periyakulam in Tamil Nadu, are the usual planting types.',
      'Oil buyers look at kernel oil content, which sellers give as about 35–40%. Growers look at germination, which falls as the seed ages, so ask for a fresh lot with a germination report.',
    ],
    faqs: [
      q('What is PKM-1 moringa seed?', 'An annual moringa variety released by the horticultural college at Periyakulam, Tamil Nadu. It gives pods in the first year and is the usual choice for leaf and pod farms.'),
      q('Is the HS code different for moringa planting seed?', 'Yes. Seed for oil or food is usually declared under 1207.99, and seed for sowing under 1209.99. Sowing seed also needs its own plant-health papers.'),
      q('What is moringa oil used for?', 'Cold-pressed moringa oil, or ben oil, goes into skin and hair care and perfume. It resists going stale better than most seed oils.'),
      q('How long do moringa seeds stay good for planting?', 'Germination is best in the first months and drops within a year. For planting, order from the newest harvest and store the seed cool and dry.'),
    ],
  },
  'wheatgrass-powder': {
    overview: [
      'The shoots are cut before the stem forms, dried at low temperature to keep the colour, and milled to a fine green powder. Supplement, smoothie and health-food brands buy it for capsules, tablets, drink mixes and green blends. Buyers judge it by colour, moisture, mesh and microbiology, and many ask for pesticide-residue and heavy-metal reports for their market. If your label says gluten-free, ask for a gluten test with the lot.',
    ],
    faqs: [
      q('What is the difference between wheatgrass powder and wheatgrass juice powder?', 'Wheatgrass powder is the whole dried leaf, milled, so it keeps the fibre. Juice powder is made by drying the pressed juice, so it is more concentrated and has little fibre.'),
      q('Can wheatgrass powder be packed under my brand?', 'Yes, in pouches or jars, alongside bulk packs in lined bags or fibre drums.'),
      q('Does wheatgrass powder contain gluten?', 'Gluten is in the wheat grain, not in the young leaf. A lot can still pick up seed or grain dust, so a gluten-free label needs a test on the lot.'),
      q('How long does wheatgrass powder keep?', 'Sellers give 12–24 months in sealed, light-proof packs. The green fades first, so keep it dark, cool and dry.'),
    ],
  },
  // ── Psyllium ──
  'psyllium-husk': {
    overview: [
      'In a mill, the cleaned seed is passed between grinding stones or plates that crack off the outer coat, and air separates the light husk from the heavier seed. About a quarter of the seed weight comes off as husk. The new crop reaches the mandis from late February.',
    ],
    faqs: [
      q('Is psyllium husk the same as isabgol?', 'Yes. Isabgol, ispaghula and psyllium husk are names for the husk of Plantago ovata seed.'),
      q('How do I choose a purity grade?', 'Higher purity has more swell and less extraneous matter and is used in pharmaceuticals and supplements; 85% grades are common in food and feed. Ask for swell volume with the quote.'),
      q('Is psyllium husk gluten-free?', 'Yes by nature, and bakers use it to bind gluten-free dough. If your label makes the claim, ask for a gluten test on the lot.'),
      q('How much psyllium husk fits in a container?', 'About 9 MT in a 20 ft container and 20 MT in a 40 ft. Husk is light, so powder ships more weight in the same space.'),
      q('Do you export psyllium seeds as well as husk?', 'Yes. Whole psyllium seeds are listed separately, for processors who mill their own husk.'),
    ],
  },
  'psyllium-husk-powder': {
    overview: [
      'Powder is husk milled and sieved to a set mesh. Finer powder thickens faster and feels smoother; coarser powder disperses with fewer lumps. Because it is denser than husk, a 20 ft container holds about 16–18 MT of powder against 9 MT of husk.',
      'The purity of the husk before milling sets the quality, and it cannot be judged by eye once it is ground. Ask for the purity grade, swell volume, ash and a microbiology report on the same lot.',
    ],
    faqs: [
      q('Should I buy psyllium husk or husk powder?', 'Whole husk is used as it is or milled by the buyer. Powder is ready to mix, so it suits fibre supplements, drink mixes and baking.'),
      q('What mesh is psyllium husk powder?', 'Commonly 40, 60 or 100 mesh. State the mesh with the purity and swell volume you need, because finer powder thickens faster.'),
      q('How do you stop psyllium powder from clumping?', 'Mix it with sugar, flour or another dry ingredient first, then add water while stirring. Coarser 40 mesh powder clumps less than 100 mesh.'),
      q('Why does psyllium turn bread purple?', 'Some lots tint gluten-free dough purple or grey during baking. It is harmless and varies by lot and by the acidity of the dough, so bake a sample before a large order.'),
    ],
  },
  'psyllium-seeds': {
    overview: [
      'Indian psyllium is the blond type, Plantago ovata: a pinkish-grey, boat-shaped seed about 2–3 mm long. Mills buy it to make husk; the rest goes to cereal, bread and retail isabgol packs. The dehusked seed left after milling is sold as cattle and bird feed.',
      'Mills test the husk yield and the swell of a sample before they buy, since rain near harvest washes away part of the husk. Export lots are usually 98% or 99% pure.',
    ],
    faqs: [
      q('Are psyllium seeds the same as isabgol?', 'Isabgol is the Indian name for Plantago ovata and is used for both the seed and its husk. Write whole seed or husk on your order to avoid a mix-up.'),
      q('Should I buy psyllium seed or husk?', 'Buy whole seed if you mill the husk yourself. Buy husk or husk powder if you need a product that is ready to pack or blend.'),
      q('What is the difference between blond and black psyllium?', 'Blond psyllium is Plantago ovata, grown in India. Black psyllium is Plantago psyllium or indica, a darker seed from the Mediterranean that swells less.'),
      q('How are whole psyllium seeds used in food?', 'Soaked in water or milk, or baked into bread and cereals. They need plenty of liquid because they swell.'),
    ],
  },
};
