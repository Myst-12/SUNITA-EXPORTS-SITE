// Extra write-up for dehydrated onion, garlic and vegetables (full-site audit, batch 4, December 2026): two paragraphs and
// the questions buyers type into Google. Limits: FSSAI Food Products Standards 2.9.26 (dried garlic), 2.9.28 (dehydrated onion)
// and 2.3.36 (dehydrated vegetables), 2025 versions. Codes: DGFT ITC-HS list. Cuts, loads and shelf life: figures published by
// Indian packers. Toasted onion and tomato powder codes: US Customs rulings. Typical values only: no price, stock or health claims.
const q = (question, answer) => ({ question, answer });

export const VEGETABLE_EXTRAS = {
  // ── Onion ──
  'dehydrated-white-onion-flakes': {
    overview: [
      'About 8–10 kg of fresh white onion gives 1 kg of flakes, so one 20 ft container of flakes stands in for two or three containers of fresh onion and needs no cold storage. Indian food rules allow up to 8% moisture in dried onion pieces; exporters normally sell at 6% or less, with acid-insoluble ash (sand) of 0.5% or less and no added colour.',
    ],
    faqs: [
      q('What is the difference between onion flakes and minced onion?', 'Size. Flakes are pieces of about 8–20 mm that stay visible in soup or a ready meal. Minced onion is cut to about 1–3 mm and spreads evenly through dips, burgers and seasoning. Both are the same dried onion.'),
      q('How do you rehydrate dried onion flakes?', 'Soak one part flakes in four to five parts warm water for 15–20 minutes and drain. In soups, gravies and noodles, add them dry: they soften in the cooking liquid.'),
      q('Is the export of dried onion banned in India?', 'India’s bans and duties of 2023–25 were on fresh onion (HS 0703). Dried onion has its own code (0712) and kept shipping. Rules can change with the crop, so we check the position when we quote.'),
      q('Are dehydrated onion flakes gluten-free?', 'Yes, onion has no gluten. If your label makes the claim, ask for a gluten test on the lot. Onion is not low FODMAP, dried or fresh, because its fructans stay in the flakes.'),
    ],
  },
  'dehydrated-onion-kibbled': {
    overview: [
      'Kibbled is the trade word for roughly broken pieces, so kibbled onion and large onion flakes overlap. Most Mahuva packers sell 8–20 mm or 8–25 mm as kibbled, in white, pink or red. Because the pieces are light, a 20 ft container holds only about 7–8 MT and a 40 ft about 17–18 MT.',
      'Processors buy kibbled onion as a raw material: it can be minced, granulated or ground at the destination, close to the date of use. For that purpose, colour, burnt pieces, skins and root plate matter more than an exact size.',
    ],
    faqs: [
      q('What is kibbled onion?', 'Onion that has been peeled, sliced, dried and broken into coarse pieces, usually 8–20 mm. The name describes the cut, not a variety.'),
      q('Is kibbled onion the same as onion flakes?', 'Nearly. Flakes are slices and kibbled onion is broken more roughly, but many packers use both names for the same 8–20 mm cut. Agree the size range in millimetres, not the name.'),
      q('How much kibbled onion fits in a container?', 'About 7–8 MT in a 20 ft and 17–18 MT in a 40 ft container, in 12–14 kg bags. The load is limited by volume, not weight.'),
      q('Can kibbled onion be ground into powder?', 'Yes. Grind it cool and dry, and pack the powder at once: powder takes up moisture much faster than large pieces.'),
    ],
  },
  'dehydrated-onion-minced': {
    overview: [
      'Minced onion of 1–3 mm is the cut for burgers, bagel toppings, dips, stuffing and noodle sachets. It softens in a few minutes, faster than flakes, and still shows as onion, which powder does not.',
      'Sieving decides the grade. Ask for the share of dust below 1 mm and of pieces above 3 mm: fines make a topping look dirty and cake in the bag. Minced onion packs closer than flakes, so a 20 ft container takes about 12 MT and a 40 ft about 24 MT.',
    ],
    faqs: [
      q('How much dried minced onion equals one fresh onion?', 'About three tablespoons of dried minced onion replace one medium onion, and one tablespoon replaces about a quarter cup of fresh chopped onion. For a factory recipe, work by weight: 1 part dried for about 8 parts fresh.'),
      q('What is the difference between minced and chopped dried onion?', 'Minced is 1–3 mm and chopped is 3–5 mm. Chopped onion keeps more bite in soups and pickles; minced spreads better in dips and dry blends.'),
      q('Can minced onion be supplied toasted?', 'Yes, on request. Toasted onion is heated again after drying until it browns and falls below about 5% moisture. Customs may class it as prepared onion (2005.99) and not as dried onion.'),
      q('Does dried minced onion need soaking?', 'Not when the food has liquid. For bread toppings use it dry; for burgers or salads soak it in warm water for about 10 minutes.'),
    ],
  },
  'dehydrated-onion-granules': {
    overview: [
      'Granules sit between minced onion and powder. The two usual ranges are 0.2–0.5 mm and 0.5–1 mm. They pour freely, do not blow about as dust in the blending room, and match the grain size of salt, sugar and cracked pepper, so a rub or shaker blend does not separate.',
      'Granules are heavier by volume than flakes: about 14 MT fits in a 20 ft container and 25–26 MT in a 40 ft. The same product is called granulated onion in the United States.',
    ],
    faqs: [
      q('What is the difference between granulated onion and onion powder?', 'Grain size. Granulated onion is like fine sand (0.2–1 mm) and pours well. Powder passes 80–100 mesh, disappears into sauces and sticks to crisps, but cakes sooner. By spoon, powder tastes stronger because it packs tighter.'),
      q('Which granule size is best for dry rubs?', '0.5–1 mm for meat rubs and shaker jars, 0.2–0.5 mm for snack seasoning and soup sachets. Send your sieve specification and we match it.'),
      q('Why do onion granules form lumps?', 'They have taken up moisture. Keep them at 6% moisture or less, in a sealed liner, and close the bag after each use. An anti-caking agent can be added if your label allows it.'),
      q('Can onion granules replace powder in a recipe?', 'In rubs and slow-cooked food, yes, with a little more by volume. In instant soup, dips or snack dusting, use powder.'),
    ],
  },
  'dehydrated-onion-powder': {
    overview: [
      'Indian food rules set a lower moisture limit for onion powder than for pieces: 5% against 8%. The powder must also flow freely, show a negative peroxidase test and contain no added colour. Check these four points first on a certificate of analysis, before mesh and plate count.',
    ],
    faqs: [
      q('How much onion powder replaces a fresh onion?', 'About one tablespoon of powder for one medium onion. In production, start at 1 part powder for 8–10 parts fresh onion and adjust by taste.'),
      q('What is the moisture limit for onion powder?', 'The Indian standard (FSSAI 2.9.28) allows 5% in powder and 8% in other forms. Above 5% the powder starts to cake in the bag.'),
      q('What is the difference between white and red onion powder?', 'White onion powder is pale and suits white sauces, soups and seasoning. Red onion powder is pink-brown and more pungent, and suits gravies and masala snacks.'),
      q('Is onion powder gluten-free?', 'Pure onion powder is. Ask whether an anti-caking agent or flour was added, and for a gluten test if you make the claim on your pack.'),
    ],
  },
  'dehydrated-red-onion-flakes': {
    overview: [
      'Red onion keeps part of its purple colour after drying, mostly in the outer rings, so a lot always shows a mix of pink, purple and cream pieces. It has less natural solids than white drying onion and a sharper taste, which Indian, Gulf and South-East Asian cooks prefer in gravies.',
      'Red flakes load like white flakes, about 7–8 MT in a 20 ft container. Nashik in Maharashtra and Bhavnagar district in Gujarat grow most of the raw onion.',
    ],
    faqs: [
      q('Why are red onion flakes not evenly red?', 'The colour sits in the skin side of each ring; the inner flesh is nearly white. Drying browns it slightly. Agree the colour from a sample, because no colour may be added.'),
      q('What is the difference between red and white onion flakes?', 'Red flakes are more pungent and show purple edges. White flakes are paler and milder, and are the standard for soups, sauces and powder.'),
      q('Can red onion flakes be used for birista?', 'No. Birista is fresh onion sliced and deep-fried. For a ready product see our fried onion.'),
      q('Which cuts of red onion can be supplied?', 'Kibbled flakes of 8–20 mm, chopped 3–5 mm, minced 1–3 mm, granules and powder.'),
    ],
  },
  'dehydrated-pink-onion-flakes': {
    overview: [
      'Pink onion is a light-red type dried mainly in Gujarat. After drying it looks cream with a pink edge, so it works where red onion would darken the food and plain white looks too pale. The taste is between the two.',
      'It is sold in the same cuts and to the same limits as white onion: moisture of 6% or less, acid-insoluble ash of 0.5% or less and no added colour. Volumes are smaller than white, so give your month of shipment early.',
    ],
    faqs: [
      q('What is pink onion?', 'A trade name for light-red onion with pale flesh. It is not a separate species: white, pink and red onions are all Allium cepa.'),
      q('Is pink onion milder than red onion?', 'Yes, usually. Growing season and storage also change pungency, so taste a sample from the lot.'),
      q('Where are pink onion flakes used?', 'In curry bases, pickles, instant noodles and seasoning for markets that expect onion to have some colour, including the Gulf and South-East Asia.'),
      q('Does the pink colour stay after cooking?', 'It fades. The pigment turns pinker in sour food and duller in neutral or alkaline food.'),
    ],
  },
  'red-onion-powder': {
    overview: [
      'Red onion powder is ground from dried red onion, so its colour runs from light pink to pink-brown and changes with the crop. It gives a stronger onion taste than white powder and suits masala snacks, gravy premixes, marinades and nut coatings, where a pale powder has no advantage.',
      'The Indian limit for onion powder is 5% moisture. Fine red powder is packed in double liners and loads about 14 MT in a 20 ft container.',
    ],
    faqs: [
      q('Is red onion powder stronger than white onion powder?', 'Usually, yes. Pungency still differs between crops, so compare samples at the same dose before you change a recipe.'),
      q('Is colour added to red onion powder?', 'No. Indian rules do not allow added colour in dried onion, and natural red onion powder is pink-brown, not bright red.'),
      q('What is red onion powder used for?', 'Masala crisps and nuts, curry and gravy premixes, meat marinades and spice blends.'),
      q('How should red onion powder be stored?', 'Sealed, below about 25 °C and away from light. Light and damp turn the colour brown.'),
    ],
  },
  'pink-onion-powder': {
    overview: [
      'Pink onion powder is a middle choice: more colour and bite than white onion powder, less than red. It is milled to 80–100 mesh from dried pink onion, with a moisture limit of 5% and nothing added.',
      'Seasoning houses use it in snack dusting, soup bases and batters for Asian and Middle Eastern markets. If your recipe names plain “onion powder”, white powder is the safer match.',
    ],
    faqs: [
      q('What colour is pink onion powder?', 'Cream to light pink. The shade depends on the crop and fades slowly in storage.'),
      q('Can pink onion powder replace white onion powder?', 'In curries, snacks and marinades, yes. In white sauces, mayonnaise or cheese powder it can leave a faint tint.'),
      q('What mesh size is pink onion powder?', '80–100 mesh is standard. Coarser granules can be supplied for rubs and shaker packs.'),
      q('Does pink onion powder contain an anti-caking agent?', 'Not unless you order it. When it is added, it is written in the specification and must be on your label.'),
    ],
  },
  'spray-dried-onion-powder': {
    overview: [
      'Two different products are sold as onion powder. Milled powder is whole dried onion, ground. Spray-dried powder is onion juice sprayed into hot air with a carrier, usually maltodextrin. It is finer and paler, dissolves without bits and costs more flavour per kilo, because part of the weight is carrier.',
      'So compare offers on the onion share, not on the word “powder”. Ask for the percentage of onion solids and carrier, and whether the maltodextrin is from maize or tapioca, for your allergen and GMO wording.',
    ],
    faqs: [
      q('What is the difference between spray-dried and milled onion powder?', 'Spray-dried powder is made from juice with a carrier and dissolves almost fully. Milled powder is whole ground onion: stronger by weight, with fibre that thickens and leaves fine particles.'),
      q('Does spray-dried onion powder contain maltodextrin?', 'Normally yes, because pure onion juice is too sticky to spray-dry. The share is part of the specification and has to appear on the ingredient list.'),
      q('Which HS code applies to spray-dried onion powder?', 'Plain dried onion powder is 0712.20. With a carrier, some customs offices class it as a food preparation (2106.90). Check with your broker before the first shipment.'),
      q('Which foods need spray-dried onion powder?', 'Clear soups, instant noodle sachets, beverages, injection brines and snack dusting: anything where fibre or specks would show.'),
    ],
  },
  // ── Garlic ──
  'dehydrated-garlic-flakes': {
    overview: [
      'Indian rules for dried garlic (FSSAI 2.9.26) allow up to 8% moisture in flakes, require at least 0.3% volatile organic sulphur, the compounds that give garlic its smell, and forbid bleaching, pre-cooking and added colour. A natural lot is white to pale cream. A very white lot deserves a sulphite test.',
    ],
    faqs: [
      q('What is the difference between garlic flakes and dehydrated garlic cloves?', 'Flakes are cloves sliced about 1.5–2 mm thick before drying. Whole dried cloves take far longer to dry and to soften, so most buyers take flakes. Ask us if you need whole cloves.'),
      q('How much fresh garlic makes 1 kg of flakes?', 'About 3–4 kg of peeled garlic, because garlic holds much less water than onion.'),
      q('Can you supply roasted garlic flakes?', 'On request. Roasted garlic is darker, sweeter and less sharp, and is priced as a separate product. Send a sample or colour reference.'),
      q('How much do garlic flakes load in a container?', 'Exporters publish anything from 7 to 16 MT for a 20 ft container, because slice thickness and carton size differ. We confirm the load with your packing.'),
    ],
  },
  'dehydrated-garlic-minced': {
    overview: [
      'Minced garlic of 1–3 mm gives visible garlic in sauces, garlic bread, pasta and marinades without peeling or chopping. Chopped garlic of 3–5 mm is the next size up and is supplied from the same flakes.',
      'About 13–15 MT loads in a 20 ft container and 25–26 MT in a 40 ft. Root ends, green shoots and brown pieces are the usual complaints with this cut, so set a limit for each in the contract.',
    ],
    faqs: [
      q('How much dried minced garlic equals one clove?', 'About half a teaspoon of dried minced garlic replaces one clove. In production, 1 part dried replaces about 3 parts of peeled fresh garlic.'),
      q('Is minced garlic the same as chopped garlic?', 'No. Minced is 1–3 mm and chopped is 3–5 mm. Chopped garlic stays more visible in pickles and soups.'),
      q('Does dried minced garlic burn easily?', 'Yes, dry pieces brown in seconds in hot oil. Soak them first, or add them with the liquid.'),
      q('Is dried minced garlic the same as garlic in a jar?', 'No. Jarred garlic is wet, usually with acid and salt, and has a different customs code. Dried garlic is only garlic.'),
    ],
  },
  'dehydrated-garlic-granules': {
    overview: [
      'Granules of about 0.5–1 mm, or 40–60 mesh, are the garlic of steak rubs, pizza shakers and sausage blends. In the United States this product is called granulated garlic. It pours cleanly, burns less easily than powder on a grill and does not cake as fast.',
      'About 13–15 MT loads in a 20 ft container. Ask for a sieve report with two numbers, the share held on the top sieve and the share that falls through the bottom one, because dust is what makes granules cake.',
    ],
    faqs: [
      q('Is granulated garlic the same as garlic powder?', 'It is the same garlic in a coarser grain. Granulated garlic feels like fine sand; powder feels like flour. Powder packs tighter, so use nearly twice the volume of granules to replace it, or the same weight.'),
      q('How much granulated garlic equals one clove?', 'About a quarter of a teaspoon. For garlic powder it is an eighth, because powder packs tighter.'),
      q('What mesh are garlic granules?', 'Usually 40–60 mesh, or 0.5–1 mm. Finer (0.2–0.5 mm) and coarser grades can be sieved to order.'),
      q('Which is better for dry rubs, garlic granules or powder?', 'Granules. They stay evenly mixed with coarse salt and pepper and scorch later than powder.'),
      q('Is granulated garlic gluten-free?', 'Garlic has no gluten. Ask for a test on the lot if your label makes the claim.'),
    ],
  },
  'dehydrated-garlic-powder': {
    overview: [
      'For garlic powder the Indian limit is 5% moisture, against 8% for flakes, with acid-insoluble ash of 0.5% or less and at least 0.3% volatile organic sulphur. India grows garlic mainly in Madhya Pradesh, Rajasthan and Gujarat. Buyers often compare Indian powder with Chinese powder: judge both on pungency at the same dose, not on whiteness.',
    ],
    faqs: [
      q('How much garlic powder equals one clove?', 'About one eighth of a teaspoon. In production, 1 part powder replaces about 3 parts of peeled fresh garlic by weight.'),
      q('What is the difference between garlic powder and garlic granules?', 'Powder is ground to 80–100 mesh and dissolves into sauces and coatings. Granules are 0.5–1 mm, pour better and suit rubs and shakers.'),
      q('Why does garlic powder turn hard?', 'It has taken up moisture. Above about 5% moisture the natural sugars become sticky. Keep the liner sealed and the store dry, or order an anti-caking agent.'),
      q('Does garlic powder have an Indian export code of its own?', 'Yes. India lists dehydrated garlic powder as 0712 90 20 and garlic flakes as 0712 90 30. Abroad both fall under 0712.90.'),
    ],
  },
  'spray-dried-garlic-powder': {
    overview: [
      'Spray-dried garlic powder is made from garlic extract or purée and a carrier such as maltodextrin. It dissolves in cold water and leaves no fibre, so it suits dressings, marinades for injection, clear soups and seasoning that has to stick to a crisp.',
      'The carrier lowers the garlic content per kilo. Ask for the garlic share, the type of maltodextrin and the solubility, and compare the dose needed for the same taste before comparing two offers.',
    ],
    faqs: [
      q('What is the difference between spray-dried garlic and normal garlic powder?', 'Normal garlic powder is dried garlic, ground whole. Spray-dried garlic is made from liquid garlic with a carrier: finer, lighter in colour, fully soluble and milder by weight.'),
      q('Can spray-dried garlic powder be labelled 100% garlic?', 'Not when it contains a carrier. Maltodextrin has to be listed as an ingredient. For a one-word label choose milled garlic powder.'),
      q('Why does spray-dried garlic powder need barrier bags?', 'It draws water from the air within minutes. Use sealed foil or double liners, and open a bag only when it goes into the mixer.'),
      q('Which HS code applies to spray-dried garlic powder?', 'Dried garlic powder is 0712.90 (0712 90 20 in India). A blend with maltodextrin may be classed as a food preparation, 2106.90. Confirm with your broker.'),
    ],
  },
  // ── New: onion ──
  'dehydrated-onion-chopped': {
    overview: [
      'Chopped onion is the 3–5 mm cut: smaller than kibbled flakes, larger than minced. A large chopped grade of 5–8 mm is also traded. It gives visible onion with a little bite in soups, pickles, sausages, pizza toppings and ready meals, and softens in about 10–15 minutes.',
      'White onion from the Mahuva area is standard; red and pink can be cut to the same size. Ask for a sieve range and a limit for dust, skins and burnt pieces. The load is about 10 MT in a 20 ft container and 20 MT in a 40 ft.',
    ],
    faqs: [
      q('What size is chopped dehydrated onion?', '3–5 mm for the standard cut and 5–8 mm for large chopped. Kibbled flakes are 8–20 mm and minced onion is 1–3 mm.'),
      q('How do you use dehydrated chopped onion?', 'Add it dry to soups, sauces and stews. For salads, stuffing or burgers, soak it in four to five times its weight of warm water for 10–15 minutes and drain.'),
      q('Is chopped onion better than onion flakes for soup?', 'For instant soup and noodles, yes: it softens faster and passes filling machines more easily. For slow-cooked soup, large flakes keep their shape longer.'),
      q('Can chopped onion be supplied in red or pink?', 'Yes, the same 3–5 mm cut can be made from white, red or pink onion. Tell us the colour, quantity and month.'),
    ],
  },
  'fried-onion': {
    overview: [
      'Fried onion, or birista, is fresh onion sliced thin, fried in vegetable oil until golden brown and drained. It is the crisp topping on biryani, haleem and korma, and is used the same way on burgers, hot dogs, salads and casseroles. The plain Indian type is onion and oil; the European type is usually coated with wheat flour to stay crisp longer.',
      'Four points decide the quality: moisture of 5% or less, oil content, the kind of oil (palm or sunflower), and freshness of the oil, shown by a low peroxide value. Tell us whether you need a coated or uncoated product, because the coated one contains gluten.',
    ],
    faqs: [
      q('What is the fried onion on biryani called?', 'Birista, the Urdu and Hindi word for crisp fried onion slices used on biryani and in korma. It is also sold as barista onion, fried onion or crispy onion.'),
      q('What is the HS code for fried onion?', 'Fried onion is a prepared vegetable, 2005.99. US Customs classes toasted onion the same way (2005.99.20). Some Indian exporters declare 0712.20, the code for plain dried onion, so agree the code with your broker first.'),
      q('Is fried onion gluten-free?', 'Only the uncoated type made from onion and oil. Crispy onions coated with wheat flour contain gluten. Say which one you need when you ask for a quote.'),
      q('How long does fried onion stay crisp?', '6–12 months in sealed, nitrogen-flushed or foil packs away from heat. Once opened, reseal and use it within a few weeks, because the oil turns stale.'),
    ],
  },
  // ── New: vegetables ──
  'tomato-powder': {
    overview: [
      'Two products share this name. Dried tomato powder is ripe tomato, sliced, dried and ground, with skin and fibre. Spray-dried tomato powder is made from tomato paste, often with maltodextrin or starch, and dissolves smoothly. Tomato flakes, the dried pieces before grinding, are supplied too.',
      'Compare moisture (5% or less), colour, acidity (pH about 4.0–4.6) and the share of tomato. Tomato powder is rich in sugar and draws damp quickly, so it ships in sealed foil or double poly liners and should not travel next to wet cargo.',
    ],
    faqs: [
      q('What is the difference between tomato powder and spray-dried tomato powder?', 'Tomato powder is ground dried tomato with its fibre: thicker and more rustic. Spray-dried powder comes from paste: finer, brighter and more soluble, but it may contain a carrier.'),
      q('What is the HS code for tomato powder?', 'It depends on how it is made. US Customs puts powder ground from dried tomatoes under 0712.90 and powder dried from tomato paste under 2002.90. Tell your broker which one you are buying.'),
      q('Is tomato powder the same as tomato bouillon?', 'No. Tomato bouillon is a seasoning mix of salt, tomato, starch and flavourings. Tomato powder is dried tomato only, unless a carrier is stated.'),
      q('How do you turn tomato powder into paste?', 'Mix equal parts of powder and water for a paste, or one part powder with three to four parts water for a sauce base, and rest it for a few minutes.'),
      q('How long does tomato powder keep?', '12 months sealed, cool and dark; some sellers print 18 months. Heat and light brown the colour, and an open bag cakes within days in humid weather.'),
    ],
  },
  'beetroot-powder': {
    overview: [
      'Beetroot powder is washed, peeled and sliced beetroot, dried and milled to a fine powder. Food makers use it for its colour: the natural red pigment betanin tints icing, pasta, sauces, vegetarian burgers and drinks without a synthetic dye. About 12 kg of raw beetroot gives 1 kg of dried product.',
      'Betanin fades with heat, light and high pH, so drying temperature decides the grade. Judge a sample dissolved in water next to your present powder. The Indian limit is 5% moisture for vegetable powders. Juice powder and betanin extract (E162) are different, stronger products.',
    ],
    faqs: [
      q('What is the difference between beetroot powder and beet juice powder?', 'Beetroot powder is the whole root, dried and ground, with its fibre. Juice powder is dried juice, usually on a carrier: it dissolves fully, is sweeter and costs more.'),
      q('Can beetroot powder be used as food colour?', 'Yes, for pink to red shades in foods that are not heated for long. In bread or cake the colour turns brownish. For a declared colour additive buyers use beetroot red, E162.'),
      q('What is the HS code for beetroot powder?', 'Dried beetroot, whole or in powder, falls under 0712.90. The Indian line is 0712 90 90.'),
      q('Does beetroot powder have an earthy taste?', 'Yes. The taste comes from geosmin, which is natural in beet. Peeling well lowers it, and lemon, berry or cocoa covers it in drinks.'),
    ],
  },
  'spinach-powder': {
    overview: [
      'Spinach (palak) powder is made from leaves that are washed, stripped of thick stems, dried and milled to 60–100 mesh. It gives green colour and a mild leaf taste to pasta, noodles, wraps, soups, baby food and snack pellets. The same dried leaf is sold as flakes for soup and seasoning.',
      'Sand is the first thing to test, because leaves grow close to the soil: the Indian limit is 0.5% acid-insoluble ash. The second is colour, which turns olive with heat, light and age. Ask also for a pesticide screen, since leaves carry more residue than roots.',
    ],
    faqs: [
      q('Is palak the same as spinach?', 'In cooking, yes. Botanically, Indian palak may be true spinach (Spinacia oleracea) or spinach beet (Beta vulgaris). Ask for the botanical name if your label needs it.'),
      q('What is spinach powder used for?', 'Green pasta and noodles, wraps, crackers, soups, dips, smoothie blends and natural green colour.'),
      q('How much spinach powder replaces fresh spinach?', 'Start at 1 part powder for about 10–15 parts fresh leaf by weight, then adjust for colour.'),
      q('How do I keep spinach powder green?', 'Keep it sealed, cool and dark. Chlorophyll fades in light and turns olive in acid food.'),
    ],
  },
  'dehydrated-carrot': {
    overview: [
      'Dehydrated carrot is peeled, blanched and cut into flakes, cubes, granules or shreds, then dried until crisp. It gives orange colour and sweetness to instant noodles, soup mixes, ready rice, stuffing and pet food. Blanching stops the enzymes that would bleach the colour, and the peroxidase test shows whether it was done well.',
      'India dries both orange carrot and the deep red winter carrot of the north, which is available roughly from December to March. Say which colour you need. Pieces lose about nine tenths of their weight in drying and swell again in hot water in 10–20 minutes.',
    ],
    faqs: [
      q('How do you rehydrate dried carrot?', 'Simmer it in the soup or pour on hot water: small flakes need about 10 minutes and cubes 15–20. In instant cups choose thin flakes of 3–5 mm.'),
      q('What is the HS code for dehydrated carrot?', '0712.90 for dried carrot in pieces or powder, 0712 90 90 in the Indian list. Carrot in oil, sugar or salt is classed elsewhere.'),
      q('Can dehydrated carrot be used in dog treats?', 'Pet-food makers buy it as pieces and powder. Tell us that the use is pet food, because the documents and limits differ by country.'),
      q('Is sulphite used in dehydrated carrot?', 'Some packers dip carrot in sulphite to hold the colour. Sulphite above 10 mg/kg must be declared as an allergen in the EU and the USA, so order sulphite-free if your label needs it.'),
    ],
  },
  'carrot-powder': {
    overview: [
      'Carrot powder is dried carrot milled to about 60–100 mesh. It adds orange colour, natural sweetness and fibre to soups, baby cereal, noodles, crackers, sauces and pet food, and thickens lightly as it takes up water.',
      'It is ground whole carrot, not juice, so it gives a cloudy, slightly grainy drink. Colour is the main quality sign: pale or brown powder means old stock or too much heat. The Indian moisture limit is 5%.',
    ],
    faqs: [
      q('What is carrot powder used for?', 'Colour and sweetness in soups, pasta, baby food, bakery fillings, seasoning and pet treats.'),
      q('What is the difference between orange, red and black carrot powder?', 'Orange and red carrot powders are used for taste and orange-red colour. Black carrot powder is purple and is bought as a natural colour. This page covers orange and red carrot.'),
      q('How much fresh carrot makes 1 kg of powder?', 'About 10–12 kg of peeled carrot, depending on the variety and season.'),
      q('Does carrot powder dissolve in water?', 'It disperses but does not fully dissolve, because it contains the fibre. For clear drinks you need a juice powder.'),
    ],
  },
  'dehydrated-cabbage': {
    overview: [
      'Dehydrated cabbage is cored, cut into small squares or shreds, blanched and dried to a pale green flake. It is one of the standard vegetables in instant noodle cups, soup sachets, dumpling and spring-roll fillings and army or camping meals. About 12 kg of prepared cabbage gives 1 kg dried.',
      'Usual cuts are about 5 × 5 mm and 10 × 10 mm. Buyers look for green pieces, few white stem pieces and no brown edges. Cabbage has natural sulphur compounds, so an open carton smells strong; that is normal.',
    ],
    faqs: [
      q('What is dehydrated cabbage used for?', 'Instant noodles and soups, vegetable mixes, dumpling and samosa fillings, coleslaw kits and long-life meals.'),
      q('How long does dehydrated cabbage last?', '12 months sealed, cool and dry. Once opened, keep it airtight, because it softens and browns when damp.'),
      q('How fast does dried cabbage soften?', 'A 5 mm flake softens in 3–5 minutes in boiling water, which is why cup-noodle makers use it. Larger pieces take about 10 minutes.'),
      q('Can you supply cabbage in a mixed vegetable blend?', 'Yes. Tell us the share of cabbage, carrot, onion, tomato or other vegetables, the cut of each and the pack size.'),
    ],
  },
  'potato-flakes': {
    overview: [
      'Potato flakes are cooked, mashed potato dried in a thin sheet on a hot drum and broken into flakes of about 0.5–4 mm. They become mash again in a minute with hot water or milk. Snack makers use them for pellets, extruded snacks and moulded crisps; bakers use them to keep bread soft.',
      'Most Indian potato for flakes comes from Gujarat, Uttar Pradesh and Punjab, harvested from January to March. For snacks, ask for reducing sugar (3% or less, because sugar browns in frying) and bulk density. About 8 MT loads in a 20 ft container and 22–23 MT in a 40 ft.',
    ],
    faqs: [
      q('Are potato flakes the same as potato flour or starch?', 'No. Flakes are cooked mash, dried. Potato flour or powder is ground dried potato. Starch is only the white starch washed out of the raw potato, and it does not taste of potato.'),
      q('What is the HS code for potato flakes?', '1105.20 covers potato flakes, granules and pellets; the Indian line is 1105 20 00. Potato flour, meal and powder is 1105.10.'),
      q('Are potato flakes real potatoes?', 'Yes. They are potatoes that were cooked, mashed and dried. Shops sell them as instant mashed potatoes or dehydrated potatoes. Dried potato slices, cubes and shreds for hash browns are a different cut: tell us if you need them.'),
      q('Are potato flakes gluten-free?', 'Potato has no gluten. Ask for a gluten test if the plant also handles wheat snacks.'),
      q('How do you make mash from potato flakes?', 'Stir 1 part flakes into about 5 parts hot water or milk by weight, rest for a minute and do not whip hard, or it turns gluey.'),
    ],
  },
  'potato-powder': {
    overview: [
      'Potato powder is dried potato ground fine, mostly from flakes or dried slices. It thickens and adds potato taste to soups, gravies, batters, snack doughs, aloo bhujia, gluten-free baking and meat fillings. Made from cooked potato it swells in cold water; made from raw dried slices it needs cooking, so ask which one is offered.',
      'Buyers check mesh (usually 60–100), creamy white colour, moisture, reducing sugar and microbiology. Dark specks come from peel, so a clean powder starts with well-peeled potato.',
    ],
    faqs: [
      q('What is the difference between potato powder and potato starch?', 'Potato powder is the whole potato, with starch, fibre, protein and taste. Starch is a pure white thickener without taste. They cannot replace each other one to one.'),
      q('Can potato powder replace potato flakes?', 'In doughs, batters and soups, usually yes, at a slightly lower dose because it is finer. For mashed potato, use flakes.'),
      q('What is the HS code for potato powder?', '1105.10, flour, meal and powder of potatoes. India uses 1105 10 00.'),
      q('What is potato powder used for in snacks?', 'It binds and flavours doughs for bhujia, pellets, stackable crisps and tikki mixes, and browns less than fresh potato when the sugar is low.'),
    ],
  },
  'green-chilli-powder': {
    overview: [
      'Green chilli powder is made from fresh unripe chillies that are washed, destalked, cut and dried quickly to hold the green colour, then milled. It tastes fresh and grassy with a sharp heat, and is used in green masala, namkeen, instant noodles, dips and Thai or Mexican style blends where red chilli would change the colour.',
      'Expect olive to light green, not bright green: a vivid shade suggests added colour. Ask for heat (SHU) on the lot, a dye test, pesticide residues and moisture.',
    ],
    faqs: [
      q('What is the difference between green and red chilli powder?', 'Ripeness. Green chilli powder comes from unripe fresh chillies: sharper, grassy and green. Red chilli powder comes from ripe dried pods: warmer, darker and rich in colour.'),
      q('What is the HS code for green chilli powder?', 'Ground dried chilli of any colour falls under 0904.22, with 0904 22 11 as the Indian line for chilli powder. Dried green chilli flakes, being crushed, are 0904.22 as well.'),
      q('Is green chilli powder hotter than red?', 'It depends on the variety, not the colour. The same chilli is usually a little hotter when ripe, but green powder can taste sharper. Buy by SHU.'),
      q('Why is some green chilli powder brown?', 'It was dried too slowly or too hot, or stored in light. Ask for a sample from the current lot and keep powder sealed and dark.'),
    ],
  },
  'green-chilli-flakes': {
    overview: [
      'Green chilli flakes are cut rings and pieces of dried green chilli, usually 2–5 mm, with seeds. They give visible green heat in pizza toppings, instant noodles, pasta, cheese, dips, oils and namkeen, and soften quickly in warm food.',
      'Colour and heat change with the variety and the season, so lots are matched to a sample. Ask for the share of loose seeds and stalks. Loose seeds collect at the bottom of a jar and make the pack look poor.',
    ],
    faqs: [
      q('How are green chilli flakes made?', 'Fresh green chillies are washed, destalked, sliced and dried in warm air to 8% moisture or less, then sieved to size. No colour is added.'),
      q('What are green chilli flakes used for?', 'Pizza and pasta toppings, noodle cups, seasoning blends, cheese, chilli oil, dips and snack coatings.'),
      q('Are green chilli flakes the same as jalapeño flakes?', 'No. Jalapeño is one Mexican variety with thick flesh. Indian green chilli flakes come from thinner, usually hotter chillies.'),
      q('How should green chilli flakes be packed?', 'In light-proof bags or cartons with a sealed inner liner. In clear jars the green fades on the shelf.'),
    ],
  },
  'dehydrated-coriander-leaves': {
    overview: [
      'Dehydrated coriander leaves (dhania patta, or dried cilantro) are the green tops of the coriander plant, washed, dried and rubbed or cut into small flakes. They bring green specks and a mild herb taste to soups, noodles, rice mixes, namkeen, dips and chutney powders.',
      'Drying removes much of the fresh aroma, so the dried leaf is bought for colour and a gentle note. It is not a substitute for coriander seed. Ask for stem content, sand, and a microbiology report, and choose steam-treated leaf for food that is not cooked again.',
    ],
    faqs: [
      q('Is dried cilantro the same as dried coriander leaves?', 'Yes. Americans call the leaf cilantro and the seed coriander. In India and Britain both are coriander.'),
      q('Can dried coriander leaves replace fresh?', 'In cooked food, about 1 teaspoon dried for 1 tablespoon fresh. As a garnish or in fresh chutney, no: most of the aroma is lost in drying.'),
      q('What is the HS code for dehydrated coriander leaves?', 'Dried coriander leaf is usually entered as a dried vegetable, 0712.90. Coriander seed has its own code, 0909.21, so name the leaf clearly on the invoice.'),
      q('Can you supply coriander leaf powder?', 'Yes, the leaf can be milled to 40–80 mesh for green chutney premix and seasoning. The colour of the powder fades faster than that of the flakes.'),
    ],
  },
  'dehydrated-okra': {
    overview: [
      'Dehydrated okra (bhindi, or lady’s finger) is young okra, trimmed, cut into rings of about 7–10 mm and dried to a light, crisp piece. It goes into gumbo and stew mixes, sambar and bhindi masala kits, African and Middle Eastern dishes, and camping food. Okra powder is used as a natural thickener.',
      'About 12 kg of prepared okra gives 1 kg dried. Choose tender pods: old okra dries fibrous and stays tough after soaking. This is air-dried okra. Vacuum-fried okra chips, sold as a snack, are a different product with oil.',
    ],
    faqs: [
      q('What is dehydrated okra used for?', 'Stews, gumbo, curries, soup mixes and ready meals. Ground to powder, it thickens sauces and soups.'),
      q('How do you rehydrate dried okra?', 'Soak it in warm water for 20–30 minutes, or add it straight to a stew for the last 20 minutes. A little lemon or tomato in the pot cuts the sliminess.'),
      q('Are okra chips and dehydrated okra the same?', 'No. Okra chips are vacuum-fried in oil and salted. Dehydrated okra is dried in air with nothing added, and is meant for cooking.'),
      q('What is the HS code for dried okra?', '0712.90, dried vegetables, with 0712 90 90 as the Indian line.'),
    ],
  },
  'bitter-gourd-powder': {
    overview: [
      'Bitter gourd powder, known as karela or bitter melon powder, is made from Momordica charantia: the green fruit is washed, sliced, dried and milled to 60–100 mesh. Buyers are supplement and herbal-tea packers, Ayurvedic brands and makers of karela-jamun blends.',
      'It should be greenish brown and very bitter; a pale, mild powder often has too much seed or mature fruit. The Indian limit for vegetable powder is 5% moisture. We sell it as a food ingredient and make no health claims: supplement labels follow the rules of the country of sale.',
    ],
    faqs: [
      q('Is karela powder the same as bitter melon powder?', 'Yes. Karela, bitter gourd and bitter melon are names for the fruit of Momordica charantia. The seed and leaf powders are separate products.'),
      q('What is the HS code for bitter gourd powder?', 'As a dried vegetable powder, 0712.90. Packed as a remedy or supplement it may be classed elsewhere (1211 or 2106), so tell your broker the use.'),
      q('Is bitter gourd powder an extract?', 'No. It is the whole dried fruit, ground. Extracts are concentrated and sold by bitter content, for example as a percentage of bitters.'),
      q('Can you supply karela jamun powder?', 'Yes, as a blend to your ratio, or as separate powders. Send the recipe, mesh and pack size.'),
    ],
  },
};
