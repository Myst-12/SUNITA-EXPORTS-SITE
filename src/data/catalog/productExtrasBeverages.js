// Overviews and buyer questions for the jaggery, coffee, coconut and tea pages (full-site audit,
// batch 9, 24 December 2026). Limits are quoted from the standard that governs each product:
// FSSAI clause 2.8.4 for gur and jaggery, 2.10.1 for tea, 2.10.2 for coffee and 2.3.45 for
// desiccated coconut, with IS 966 for desiccated coconut and IS 6220 for copra. Trade facts and
// typical values only: no capacity, price or health claims.
const q = (question, answer) => ({ question, answer });

export const BEVERAGE_EXTRAS = {
  // ── Jaggery and natural sweeteners (full-site audit, batch 9) ──
  'jaggery-blocks': {
    overview: [
      'Jaggery blocks are the oldest form of Indian gur: strained cane juice boiled in open pans until it thickens, then poured into moulds and left to set. Blocks and slabs of 250 g to 5 kg, and round balls, are all made from the same batch; the shape is chosen for the market. Kolhapur in Maharashtra is the best-known cane-jaggery market in the country, and Muzaffarnagar in Uttar Pradesh, Mandya in Karnataka and the Tamil Nadu belts supply the rest. The crushing season runs from November to March, and lots made in those months travel best.',
      'India sets the limits in the Food Safety and Standards (Food Products Standards and Food Additives) Regulations, clause 2.8.4(2) for cane jaggery or cane gur: moisture not more than 7.0%, sucrose not less than 70.0%, total sugars not less than 90.0%, reducing sugars between 5.5% and 20.0%, sulphated ash not more than 4.0%, ash insoluble in dilute hydrochloric acid not more than 0.5%, and extraneous plus water-insoluble matter not more than 2.0%, all on dry weight. Added colour is not permitted, and sodium bicarbonate, where it is used to clarify the juice, must be food grade. Buyers choose by colour, hardness, moisture and the clarifier used.',
    ],
    faqs: [
      q('What is the difference between jaggery blocks, slabs and balls?', 'Only the mould. The same boiled juice is poured into rectangular moulds for blocks and slabs, or rolled into balls while still warm. Blocks of 500 g and 1 kg suit retail, 5 kg slabs suit bakeries and sweet makers, and balls are usual in parts of South India.'),
      q('How hard should jaggery blocks be?', 'Hard enough to hold shape at 35 °C without sticking to the wrapper, soft enough to cut with a knife. Hardness follows the moisture and the reducing sugars: a drier, higher-sucrose batch sets harder. Tell us the climate the lot is going to and we match the batch to it.'),
      q('Is sulphur used in making jaggery blocks?', 'Not in the lots we offer as chemical-free. Some makers bleach jaggery with sulphur to lighten the colour; the limits in FSSAI clause 2.8.4(2) allow food-grade sodium bicarbonate as a clarifier but no added colour. Say in your enquiry whether you want chemical-free or standard, and the certificate of analysis will show it.'),
      q('What colour will the blocks be?', 'Golden to dark brown. Colour follows the cane variety, the season and how long the juice is boiled, so it shifts a little between batches. Send a sample of the shade you sell and we match batches to it as closely as cane allows.'),
      q('Does jaggery attract ants and insects in shipping?', 'Only if it picks up moisture. Each block is wrapped, packed in a lined carton or bag and shipped in a dry container; we do not use fumigants inside the food packing. Keep it below 25 °C and away from damp on arrival.'),
    ],
  },
  'jaggery-cubes': {
    overview: [
      'Jaggery cubes are cut or moulded pieces of 5 to 20 g, sized for one cup of tea or coffee. They are made from the same boiled cane juice as blocks, poured into cube trays or cut from a set slab, dried a little further so the faces stay clean, and packed in jars, pouches or single-serve sachets. Cafés, hotels and retail brands buy them as a natural replacement for sugar cubes and sachets.',
      'The product has to meet the same legal limits as any cane jaggery: FSSAI clause 2.8.4(2) sets moisture at not more than 7.0%, sucrose at not less than 70.0%, total sugars at not less than 90.0% and reducing sugars between 5.5% and 20.0%, on dry weight, with no added colour. For cubes the extra things buyers specify are the piece weight and its tolerance, how square the edges are, and the barrier of the pack, because small pieces take up moisture faster than a 1 kg block.',
    ],
    faqs: [
      q('What piece weights can you make?', 'Commonly 5 g, 8 g, 10 g, 15 g and 20 g. Tell us the weight and the tolerance you need and we set the mould or the cutting line to it; single-serve sachets are usually 5 g or 8 g.'),
      q('Do jaggery cubes dissolve as fast as sugar cubes?', 'Almost. In hot tea or coffee a 5 g cube dissolves in about half a minute with stirring. A drier, harder cube takes slightly longer than a soft one.'),
      q('Will the cubes stick together in the pack?', 'Not if the pack keeps moisture out. We dry the cubes before filling and pack them in laminate pouches, jars or sachets with a moisture barrier. In humid markets ask for individually wrapped cubes.'),
      q('Can you print our brand on single-serve sachets?', 'Yes. Sachets, pouches and jars can be printed with your artwork and the declarations your market needs, from 500 g retail packs upward.'),
    ],
  },
  'organic-jaggery': {
    overview: [
      'Organic jaggery is made from sugarcane grown on certified organic farms and boiled in a unit that is itself certified, so the organic chain is unbroken from field to pack. The grower holds a scope certificate, the processor holds one, and each shipment carries a transaction certificate naming the lot; without that document a lot cannot be sold as organic in the EU, the UK or the USA. India\u2019s own organic rules for export run through NPOP, and NOP applies for the USA.',
      'Apart from the certificate the product is ordinary cane jaggery, and the limits in FSSAI clause 2.8.4(2) apply in full: moisture not more than 7.0%, sucrose not less than 70.0%, total sugars not less than 90.0%, reducing sugars 5.5% to 20.0%, sulphated ash not more than 4.0% and no added colour. Organic lots are usually a shade darker, because no bleaching agent is used at any stage.',
    ],
    faqs: [
      q('Which organic certificates do you supply?', 'NPOP for India and the EU, and NOP for the USA, as your market needs. You get the scope certificate of the farm and the processing unit, and a transaction certificate for your shipment that names the lot number.'),
      q('Is organic jaggery chemical-free?', 'No bleaching agent, synthetic clarifier or added colour is used. Food-grade sodium bicarbonate, which FSSAI allows for clarifying juice, is the only processing aid, and the certificate of analysis states what was used on your lot.'),
      q('Why is organic jaggery darker than ordinary jaggery?', 'Because nothing is added to lighten it. Colour comes only from the cane and the boiling, so organic batches run from golden brown to dark brown and shift a little between lots.'),
      q('Can you supply organic jaggery powder and cubes as well?', 'Yes. Blocks, cubes and powder can all be made from certified organic cane; the transaction certificate covers the form you order.'),
    ],
  },
  'liquid-jaggery': {
    overview: [
      'Liquid jaggery, kakvi in Maharashtra and sirup gur in parts of the north, is cane juice boiled to a thick pouring syrup instead of a solid. It is taken off the fire before the sugar crystallises, so it stays liquid at room temperature. Bakeries, breakfast-cereal makers, drink and syrup plants and Ayurvedic preparations buy it because it blends straight into a batch with no melting step.',
      'Liquid and semi-liquid gur is the one form that FSSAI clause 2.8.4 exempts from the moisture limit; the rest of the clause still applies, including total sugars not less than 90.0% and sucrose not less than 60.0% on dry weight for palm gur, or the cane-jaggery figures where the syrup is made from cane. Buyers specify Brix, colour and viscosity, and the pack: food-grade HDPE jars and carboys for small orders, lined drums for bulk. It is shipped away from heat, because a hot hold can darken the syrup and start fermentation if the Brix is low.',
    ],
    faqs: [
      q('What Brix is liquid jaggery supplied at?', 'Usually 75 to 80 °Bx. Below about 70 °Bx the syrup can ferment in a warm hold, so we hold it higher unless your process needs it thinner and you can keep it cold.'),
      q('Does liquid jaggery crystallise in the drum?', 'It can if the Brix is high and the drum gets cold, and it clears again with gentle warming. Tell us your destination climate and we set the Brix and the invert-sugar level so the syrup stays pourable.'),
      q('How is liquid jaggery packed for export?', 'Food-grade HDPE jars of 1 kg and 5 kg for retail and trial orders, 30 kg jerrycans, and 200 to 250 kg lined drums for bulk. Every pack is filled hot and sealed.'),
      q('How long does liquid jaggery keep?', 'Nine to twelve months in a sealed pack, kept cool and dry and out of direct sun. Each lot ships with its own best-before date on the certificate of analysis.'),
    ],
  },
  'palm-jaggery': {
    overview: [
      'Palm jaggery, karupatti in Tamil and taal gur in the east, is boiled from the sap of the palmyra palm (Borassus flabellifer), not from cane. A tapper climbs the tree, cuts the flower stalk and collects the sweet sap, which is boiled the same day into dark, slightly smoky blocks or ground into powder. Tamil Nadu, coastal Andhra Pradesh and parts of West Bengal are the producing belts, and the tapping season runs from roughly February to June.',
      'FSSAI covers it in clause 2.8.4(1), which defines gur or jaggery made from palmyra palm, date palm or coconut palm sap: on dry weight, total sugars expressed as invert sugar not less than 90% with sucrose not less than 60%, extraneous matter insoluble in water not more than 2%, total ash not more than 6% and ash insoluble in hydrochloric acid not more than 0.5%, and, for anything other than the liquid or semi-liquid variety, moisture not more than 10%. Palm jaggery is darker, softer and more mineral-tasting than cane gur, and its 8-digit Indian customs line, 1702 90 10, is the palmyra-sugar line rather than a cane-sugar one.',
    ],
    faqs: [
      q('Is palm jaggery the same as cane jaggery?', 'No. Palm jaggery comes from palmyra palm sap and cane jaggery from sugarcane juice. Palm jaggery is darker, softer, lower in sucrose and higher in minerals, and FSSAI gives the two different clauses, 2.8.4(1) and 2.8.4(2).'),
      q('Why is palm jaggery more expensive than cane jaggery?', 'A palmyra palm is tapped by hand, one tree at a time, and yields far less than an acre of cane. The season is short, and the whole batch is boiled the same day the sap is collected.'),
      q('Does palm jaggery contain cane sugar?', 'Not in the lots we supply as pure palm jaggery. Some sellers blend cane sugar into palm gur to cut the cost; we state the composition on the specification and the certificate of analysis, and sucrose is tested on request.'),
      q('What forms is palm jaggery available in?', 'Blocks and balls from the mould, and powder ground from set blocks. Powder is easier to dose in bakery and drink recipes; blocks keep longer in humid markets.'),
    ],
  },
  'coconut-jaggery': {
    overview: [
      'Coconut jaggery and coconut sugar both come from the sap of the coconut palm (Cocos nucifera), tapped from the unopened flower stalk. Boiled down and set in moulds it is coconut jaggery; boiled further, crystallised and sieved it is coconut sugar, the light-brown granule sold in health-food ranges. Kerala, coastal Karnataka and parts of Tamil Nadu are the Indian sources, and the trade is small compared with Indonesia and the Philippines, so lots are made to order.',
      'The legal limits are the palm-sap figures in FSSAI clause 2.8.4(1): total sugars as invert sugar not less than 90% with sucrose not less than 60%, water-insoluble extraneous matter not more than 2%, total ash not more than 6%, acid-insoluble ash not more than 0.5%, and moisture not more than 10% for anything that is not liquid or semi-liquid. Buyers of coconut sugar also specify granule size, colour and moisture, because a finer, drier granule flows better in sachets and dry mixes.',
    ],
    faqs: [
      q('Is coconut sugar the same as coconut jaggery?', 'They start the same. Coconut jaggery is the sap boiled and set into blocks; coconut sugar is the sap boiled further, crystallised and sieved into free-flowing granules. Both sit under the palm-sap clause, FSSAI 2.8.4(1).'),
      q('Does coconut sugar taste of coconut?', 'No. It tastes of caramel and light molasses. The coconut flesh is not involved at all \u2014 only the sap from the flower stalk.'),
      q('What granule size is coconut sugar supplied in?', 'Commonly 30 to 60 mesh for retail packs and sachets, coarser for bakery. Tell us the mesh and we sieve to it.'),
      q('Can you supply coconut sugar as certified organic?', 'Yes, where the tapping and the boiling unit are both certified. The shipment then carries a transaction certificate naming the lot, under NPOP for the EU or NOP for the USA.'),
    ],
  },
  'flavoured-jaggery': {
    overview: [
      'Flavoured jaggery mixes cane jaggery with a spice or a dry ingredient while the batch is still warm, so the flavour sets into the piece instead of dusting the surface. Ginger, cardamom, dry ginger (sonth), ajwain, black pepper, fennel, sesame, peanut and dry fruit are the usual additions, and the product is sold as cubes, small blocks or powder for tea, winter sweets and digestive bites.',
      'The jaggery base still has to meet FSSAI clause 2.8.4(2) \u2014 moisture not more than 7.0%, sucrose not less than 70.0%, total sugars not less than 90.0%, no added colour \u2014 and every added ingredient must be a permitted food and must appear on the label in descending order of weight. Buyers specify the dose of each flavour, the piece size, and whether the spice is to be visible in the piece or fully blended.',
    ],
    faqs: [
      q('Which flavours can you make?', 'Ginger, dry ginger, cardamom, ajwain, black pepper, fennel, sesame, peanut and dry-fruit mixes are made routinely. Send a recipe or a sample and we match the dose and the look before production.'),
      q('How much spice goes into flavoured jaggery?', 'Usually 2% to 8% by weight, depending on the spice and how strong you want it. The exact dose is written into your specification so every batch repeats.'),
      q('Does the added spice change how long it keeps?', 'Seeds and nuts carry their own oil, so peanut and sesame versions have a shorter life than plain jaggery. We set the best-before date to the shortest-lived ingredient in the recipe.'),
      q('Can flavoured jaggery be packed under our brand?', 'Yes. Pouches, jars and cartons can be printed with your artwork and the ingredient declaration your market needs.'),
    ],
  },
  'jaggery-chikki': {
    overview: [
      'Chikki is a brittle: jaggery cooked to the hard-crack stage, mixed with roasted peanut, sesame, puffed rice, dry fruit or coconut, rolled thin while hot and cut into bars or squares. Lonavala in Maharashtra is the town the Indian trade is named after, and the product travels well, which is why it goes into ethnic-food ranges, snack bars and festival packs abroad.',
      'Because it is made with nuts and seeds, chikki is checked for things plain jaggery never is: aflatoxin and peanut-grade quality on groundnut versions, free fatty acid on the roasted seed, and an allergen declaration \u2014 peanuts, sesame and tree nuts are all declarable allergens in the EU, the UK and the USA. The sweetener itself is jaggery under FSSAI clause 2.8.4(2), and the finished sweet is sugar confectionery under customs heading 1704 90. Moisture and the barrier of the pack decide whether it stays crisp.',
    ],
    faqs: [
      q('Which chikki varieties do you make?', 'Groundnut, sesame (til), puffed rice (murmura), coconut, cashew, almond and mixed dry fruit. Bars, squares and bite-size pieces are all cut from the same sheet.'),
      q('How do you keep chikki crisp until it reaches us?', 'It is cooled to room temperature before wrapping, packed in laminate with a moisture barrier, and boxed so the pieces do not rub. Shipped dry and kept below 25 °C it stays crisp for its full shelf life.'),
      q('Do you declare allergens on chikki?', 'Yes. Peanut, sesame, tree nuts and milk where used are declared on the pack and on the specification, in the wording your market requires.'),
      q('Is chikki tested for aflatoxin?', 'Groundnut and nut versions are, by an accredited third-party laboratory, to the limit of your market. The result is on the certificate of analysis for the lot.'),
      q('What shelf life does chikki have?', 'Six to nine months in a sealed laminate pack kept cool and dry. Nut-rich recipes sit at the lower end because the oil in the nut ages first.'),
    ],
  },
  // ── Indian coffee (full-site audit, batch 9) ──
  'indian-arabica-coffee': {
    overview: [
      'Indian Arabica grows in the shade, under two tiers of trees, at 1,000 to 1,600 metres in Chikmagalur, Kodagu (Coorg), Hassan, Wayanad and the Shevaroys and Nilgiris. The Coffee Board sorts it into two families: washed Arabica, sold as Plantation grades, and natural or dry-processed Arabica, sold as Cherry grades. Within each family the grade is a screen size \u2014 AA, A, B, C \u2014 with PB for peaberry, the single round bean from a cherry that grew one seed instead of two. Harvest runs from November to March, and the crop is cupped before it is sold.',
      'Washed lots are pulped the day they are picked, fermented, washed and dried on patios or raised beds; naturals are dried whole and hulled later. For export, grade, screen retention, defect count and the cup are what a roaster buys on, and a pre-shipment sample is cupped before the lot moves. Green coffee is not covered by a composition standard in India \u2014 FSSAI clause 2.10.2 defines green coffee as the dried seed with the husk removed and sets limits only once it is roasted \u2014 so the contract specification does the work: moisture around 10% to 12.5%, the screen and the defect count by grade, and a clean cup.',
    ],
    faqs: [
      q('What is the difference between Plantation and Cherry Arabica?', 'The processing. Plantation is washed Arabica: pulped wet, fermented and washed, which gives a cleaner, brighter cup. Cherry is natural Arabica, dried whole in the fruit, which gives a heavier body and more fruit. Both are then graded on screens as AA, A, B, C or PB.'),
      q('What screen size is Plantation AA?', 'Plantation AA is the largest flat bean grade, retained on a 7.10 mm (screen 18) sieve, with about 90% retention in the trade norm. A is the next size down, then B and C. Tell us the screen and defect count your roastery works to and we quote the matching grade.'),
      q('What does PB mean on an Indian coffee grade?', 'Peaberry. When only one of the two seeds in a cherry develops, it grows round instead of flat. Peaberries are screened out and sold separately; roasters like them for an even roast.'),
      q('Which districts does your Arabica come from?', 'Chikmagalur, Kodagu (Coorg) and Hassan in Karnataka, Wayanad in Kerala, and the Nilgiris and Shevaroys in Tamil Nadu. Karnataka alone grows about 70% of India\u2019s coffee.'),
      q('Do I need a Coffee Board permit to buy Indian coffee?', 'You do not; your Indian supplier does. Exporters register with the Coffee Board of India, which issues the registration-cum-membership certificate covering the types and grades of coffee they may ship.'),
    ],
  },
  'indian-robusta-coffee': {
    overview: [
      'India is one of the world\u2019s larger Robusta origins, and Robusta is the bigger half of the Indian crop. It grows lower than Arabica, from about 500 to 1,000 metres, mostly in Kodagu, Chikmagalur, Hassan and Wayanad, again under shade. The Coffee Board splits it the same way as Arabica: Robusta Parchment is the washed coffee, Robusta Cherry the natural, and each is graded on screens as AAA, AA, AB, PB, C or BBB. Robusta Kaapi Royale is the name used for the finest washed Robusta from the traditional estates.',
      'Roasters buy Indian Robusta for body, crema and a low-acid cup, which is why it goes into espresso blends and into instant-coffee extraction. The grade decides the price: AA and AB are the sizes most espresso blenders ask for, while C and BBB go to soluble-coffee plants. Moisture is held around 10% to 12.5%, and the lot is cupped before shipment. Green coffee has no composition standard in India; the specification in your contract \u2014 screen, defect count, moisture and cup \u2014 is what the lot is checked against.',
    ],
    faqs: [
      q('Is Indian Robusta better than Vietnamese or Brazilian Robusta?', 'It is different, not better. Indian Robusta is shade-grown and usually sold as washed Parchment or as Cherry with a heavier, softer body and less of the harshness of sun-grown lots. Cup a sample against what you buy now; we send pre-shipment samples for exactly that.'),
      q('What is Robusta Kaapi Royale?', 'The trade name for the top washed Robusta from India\u2019s traditional estates \u2014 Robusta Parchment of the best grades, cleaned and sorted to an export standard that espresso blenders buy by name.'),
      q('Which Robusta grade should I buy for espresso?', 'AA or AB Parchment for crema and body in a blend; Cherry grades where you want more chocolate and less brightness. C and BBB are usually bought by soluble-coffee makers rather than roasters.'),
      q('What is the difference between Parchment and Cherry Robusta?', 'Parchment is washed: the fruit is pulped off within hours and the bean dries in its parchment skin. Cherry is dried whole in the fruit. Washed lots cup cleaner; naturals carry more body and fruit.'),
      q('When is Indian Robusta harvested?', 'Robusta picking runs from about December to March, a little after Arabica. Fresh-crop lots ship from February onwards.'),
    ],
  },
  'monsooned-malabar-coffee': {
    overview: [
      'Monsooned Malabar is the one Indian coffee the world knows by name. Natural (Cherry) coffee is spread in open-sided warehouses on the Malabar coast through the south-west monsoon, from about June to September, and raked and restacked for roughly 12 to 16 weeks. The beans take up moisture from the sea air, swell, turn pale gold and lose most of their acidity, giving a mellow, heavy-bodied, almost savoury cup that roasters use as the backbone of a blend or as a single origin for espresso.',
      'The grades follow the Indian standard, which was aligned with the geographical-indication registration for Monsooned Malabar Arabica and Monsooned Malabar Robusta. Six grades are defined; the main export ones are Monsooned Malabar AAA at a 7.50 mm screen, AA at 7.10 mm and A at 6.70 mm for Arabica, and Monsooned Malabar Robusta AA at 7.10 mm, each with 90% retention on the stated screen. Because the process is deliberate moisture uptake, lots are shipped soon after monsooning and checked for mould and for moisture that has levelled off.',
    ],
    faqs: [
      q('What is monsooned coffee?', 'Green coffee held in open warehouses on the west coast during the monsoon so that it absorbs moisture from the humid wind. Over 12 to 16 weeks the beans swell and pale, and the cup loses acidity and gains body. It began when coffee shipped to Europe in wooden sailing ships arrived changed in the same way.'),
      q('What grades of Monsooned Malabar are there?', 'The Indian standard defines six. In export the main ones are Monsooned Malabar AAA (7.50 mm screen), AA (7.10 mm) and A (6.70 mm) from Arabica, and Monsooned Malabar Robusta AA (7.10 mm), each with 90% retention on that screen.'),
      q('Is Monsooned Malabar a geographical indication?', 'Yes. Monsooned Malabar Arabica and Monsooned Malabar Robusta are registered geographical indications, and the grade designations in the Indian standard were aligned with that registration.'),
      q('How does Monsooned Malabar taste?', 'Low acidity, heavy body, and notes roasters describe as nutty, spicy or savoury rather than fruity. It is often blended for espresso where a thick, syrupy cup is wanted.'),
      q('When can Monsooned Malabar be shipped?', 'From about October, once the monsooning season that ends in September is over and the lots have been graded. Earlier shipments are from the previous year\u2019s monsooning.'),
    ],
  },
  'roasted-coffee-beans': {
    overview: [
      'Roasted Indian coffee is green coffee \u2014 Arabica, Robusta or a blend \u2014 roasted to an agreed colour, cooled fast and degassed before packing. Buyers specify the roast by an Agtron or a colour-disc number rather than by words, and the bean stays whole so the customer grinds it; whole bean also keeps its aroma far longer than ground coffee.',
      'Once coffee is roasted, India sets composition limits. FSSAI clause 2.10.2 requires roasted coffee, on dry basis, to hold moisture at not more than 5.0%, total ash between 3.0% and 6.0%, acid-insoluble ash at not more than 0.1%, water-soluble ash at not less than 65% of total ash, aqueous extract between 26.0% and 35.0%, and caffeine (anhydrous) at not less than 1.0%. Artificial colouring, flavouring, facing and glazing substances are not permitted, and the coffee must be sound, dry and free from rancid flavour. Packing is what decides shelf life: one-way degassing valves let the carbon dioxide out without letting oxygen in.',
    ],
    faqs: [
      q('How is the roast level specified?', 'By a measured colour \u2014 an Agtron number or a colour-disc value \u2014 agreed with your sample, not by words like "medium". We roast to your number and keep the roast profile on file so repeat orders match.'),
      q('Why do roasted coffee bags need a valve?', 'Fresh roast gives off carbon dioxide for days. A one-way degassing valve lets it escape without letting oxygen in, so the bag does not swell and the coffee does not go stale. We fit valves on retail and 1 kg packs as standard.'),
      q('How long does whole-bean roasted coffee keep?', 'Nine to twelve months in a valved, sealed pack away from heat and light. It is at its best in the first two months; ground coffee ages much faster.'),
      q('Can you roast and pack under our brand?', 'Yes. Whole-bean packs from 250 g upward can carry your artwork, roast date, origin and the declarations your market needs.'),
      q('Is chicory added to roasted beans?', 'No. Whole roasted beans are pure coffee. Chicory is blended only into ground coffee, and then only when you ask for it, with the percentage declared.'),
    ],
  },
  'ground-coffee': {
    overview: [
      'Ground coffee is roasted coffee milled to a set particle size: coarse for filter and French press, fine for espresso, and the very fine, chicory-blended grind that South India brews in a metal filter. FSSAI clause 2.10.2 defines ground coffee as the powder obtained from roasted coffee only, and requires it to be free from husk; the roasted-coffee limits apply to it in full \u2014 moisture not more than 5.0% on dry basis, total ash 3.0% to 6.0%, acid-insoluble ash not more than 0.1%, water-soluble ash not less than 65% of total ash, aqueous extract 26.0% to 35.0% and caffeine not less than 1.0%, with no artificial colour or flavour.',
      'Where chicory is blended in \u2014 the usual South Indian filter ratios are 80:20 and 70:30 coffee to chicory \u2014 the product is a coffee-chicory mixture and the percentage must be declared on the pack. Ground coffee loses aroma quickly once the cell structure is broken, so it is packed in laminate with a valve, or gas-flushed, and dated from the day it is ground.',
    ],
    faqs: [
      q('What grind sizes can you supply?', 'Coarse for French press, medium for filter and drip, fine for espresso, and the extra-fine South Indian filter grind. Tell us the brewing method or the micron range and we set the mill to it.'),
      q('What coffee-to-chicory ratios do you blend?', 'Commonly 80:20 and 70:30, and 90:10 or 60:40 to order. The percentage is printed on the pack, as the law requires for a coffee-chicory mixture.'),
      q('Why is chicory added to Indian filter coffee?', 'It is a tradition of South Indian filter coffee: roasted chicory root adds body, a darker brew and a slight bitterness, and it extracts quickly in a metal filter. It is a declared ingredient, not an adulterant.'),
      q('How long does ground coffee stay fresh?', 'Six to nine months in a sealed, gas-flushed or valved pack, and only days once opened. If you are repacking, buy whole bean and grind to order.'),
      q('Can you supply ground coffee in single-serve sachets?', 'Yes. Sachets from 2 g upwards, and retail pouches, jars and cans, printed under your brand with the grind, roast and blend declared.'),
    ],
  },
  'instant-coffee': {
    overview: [
      'Instant, or soluble, coffee is brewed coffee with the water taken out. Roasted and ground beans are extracted with hot water under pressure, the extract is concentrated, and it is then either spray-dried into a fine powder or freeze-dried into glassy granules. Agglomerated powder \u2014 fine powder steam-fused back into larger grains \u2014 dissolves faster and is the common retail form. India is a significant exporter, and Robusta from Karnataka and Kerala is the usual feedstock because it gives a higher yield of solids.',
      'FSSAI clause 2.10.2(2) sets the limits: soluble coffee powder must be made from freshly roasted and ground pure coffee beans, must contain no chicory or any other added substance, and must hold, on dry basis, moisture at not more than 4.0%, total ash at not more than 12.0% and caffeine at not less than 2.8%. It must dissolve readily in boiling water within 30 seconds with moderate stirring, and in cold water at 16 ± 2 °C within 3 minutes. Buyers also specify solubility, bulk density, colour, particle size and the Arabica-to-Robusta ratio of the feed.',
    ],
    faqs: [
      q('What is the difference between spray-dried and freeze-dried instant coffee?', 'Spray-dried coffee is dried as a mist in hot air, giving a fine, light-brown powder. Freeze-dried coffee is frozen, broken and dried under vacuum, giving darker, glassy granules that keep more aroma and cost more. Agglomerated powder sits between the two.'),
      q('How much caffeine is in instant coffee?', 'Indian law requires not less than 2.8% caffeine (anhydrous) on dry basis in soluble coffee powder, so it is more concentrated per gram than roasted coffee, which must hold at least 1.0%. A 2 g serving is roughly a cup.'),
      q('Can instant coffee contain chicory?', 'Not if it is sold as soluble coffee powder: FSSAI clause 2.10.2(2) requires it to be free from chicory and any other added substance. Instant coffee-chicory mixtures are a separate product and must be declared as such.'),
      q('What pack sizes do you supply?', 'Bulk in 25 kg lined fibre drums or bags for repackers, and retail jars, sachets and pouches from 25 g upwards under your brand, with a moisture barrier because the powder is hygroscopic.'),
      q('How long does instant coffee keep?', 'Two years in a sealed, dry pack. It takes up moisture quickly once opened, so single-serve sachets suit humid markets better than large jars.'),
    ],
  },
  // ── Coconut products and Indian tea (full-site audit, batch 9) ──
  'desiccated-coconut': {
    overview: [
      'Desiccated coconut is the white kernel of a mature coconut, pared free of the brown testa, grated and dried without extracting the oil. The cuts are fine, medium, coarse, chips and shreds, and the fine and medium grades carry most of the export trade, going into bakery, confectionery, chocolate, breakfast cereal and curry mixes. Tamil Nadu (Pollachi, Coimbatore, Tiruppur), Kerala and coastal Karnataka are the producing belts, and the trade runs all year because coconut is harvested all year.',
      'India revised the standard in 2023. FSSAI clause 2.3.45, in force from 1 September 2023, requires desiccated coconut to be white to light creamy white, free from foreign matter, living insects, mould, dead insects, insect fragments and rodent contamination, and to hold moisture at not more than 3.0%, oil content at not less than 60.0%, total acidity of the extracted oil measured as lauric acid at not more than 0.3%, total ash at not more than 2.5% and extraneous vegetable material at not more than 15 fragments per 100 g, with foreign matter absent. A lot with 35% to 60% oil must be labelled Reduced Fat Desiccated Coconut. The Indian specification IS 966 is stricter still on fat, at not less than 65%, and on free fatty acids, at not more than 0.2%.',
    ],
    faqs: [
      q('What is the difference between fine, medium and coarse desiccated coconut?', 'Particle size only. Fine is a flour-like grate used in bakery fillings and chocolate, medium is the general-purpose cut for sweets and curries, and coarse, chips and shreds are the long cuts used on top of cakes and in cereal. All are made from the same pared kernel.'),
      q('What moisture should desiccated coconut have?', 'Not more than 3.0%, the limit in FSSAI clause 2.3.45. Above that the fat starts to go rancid and mould becomes a risk, so moisture is checked on every lot and the pack carries a moisture barrier.'),
      q('Is sulphur dioxide used in desiccated coconut?', 'Not in lots supplied as sulphur-free. Some producers use it as a preservative; tell us if your market requires none, or a limit, and the certificate of analysis for the lot will state the figure.'),
      q('What is reduced-fat desiccated coconut?', 'Desiccated coconut from which part of the oil has been physically pressed out, leaving 35% to 60% oil. Indian law requires it to be labelled Reduced Fat Desiccated Coconut rather than plain desiccated coconut.'),
      q('How long does desiccated coconut keep?', 'Twelve months in a sealed, lined pack kept cool and dry. It is high in fat, so heat and moisture shorten it; shipments are checked for free fatty acid before they leave.'),
    ],
  },
  'dry-copra': {
    overview: [
      'Copra is the dried kernel of the coconut, the raw material for coconut oil and a food in its own right. The Indian standard IS 6220 divides it into three kinds: ball copra, where the whole kernel dries inside an unopened nut into a single round ball for table and religious use; cup copra, the two half-shell cups dried in the sun or in a drier, graded for edible use; and milling copra, which goes to the oil mills. Tamil Nadu and Karnataka dominate ball copra, with Kerala and Andhra Pradesh supplying cup and milling grades.',
      'What a buyer checks is moisture, oil content, mould and the colour. Moisture is normally held at not more than 6% for milling copra, and trade specifications for ball copra run a little higher; a drier kernel resists mould and gives a lower free fatty acid in the oil. Oil content is typically 60% to 70% on the dry kernel, with the better milling grades at 68% and above. Because copra is an oilseed, aflatoxin matters: lots for food use are tested by an accredited laboratory to the limit of the destination market.',
    ],
    faqs: [
      q('What is the difference between ball copra and cup copra?', 'Ball copra is a whole kernel dried slowly inside an unbroken nut over several months until it shrinks free of the shell as one ball, and it is eaten and used in temples. Cup copra is the kernel of a split nut, dried as two cups in the sun or a drier, and graded for edible or milling use.'),
      q('Is copra cake the same as copra?', 'No. Copra is the dried coconut kernel. Copra cake, also called coconut oil cake, is what is left after the oil is pressed out of it. It is a cattle and poultry feed ingredient bought on protein, oil, fibre, moisture and aflatoxin, and it has its own customs heading, HS 2306.50. This page is for copra, HS 1203.00. If you need the cake, send us the specification and we will tell you whether we can source it.'),
      q('What moisture and oil content should copra have?', 'Milling copra is usually held at not more than 6% moisture, with oil content of 65% or more on the dried kernel; edible grades are specified on size, colour and freedom from mould as well. Your contract figures are what the lot is tested against.'),
      q('Is copra tested for aflatoxin?', 'For food use, yes, by an accredited third-party laboratory to your market\u2019s limit. Mould in badly dried copra is the main cause, which is why moisture is held low and the lot is kept dry in transit.'),
      q('Can you supply copra for oil milling in bulk?', 'Yes, in 50 kg bags or in bulk in containers. Tell us the moisture, oil content and free fatty acid your mill works to and we match the grade.'),
      q('Does copra need a fumigation or phytosanitary certificate?', 'A phytosanitary certificate is issued where the importing country asks for one, and a fumigation certificate where it requires treated wood packing or treated cargo. Tell us the destination and we arrange the documents it needs.'),
    ],
  },
  cocopeat: {
    overview: [
      'Cocopeat, also called coir pith or coco coir, is the spongy dust left when coir fibre is separated from the coconut husk. Washed free of salts and compressed, it is one of the world\u2019s main soil-free growing media: it holds many times its weight in water, drains freely and resists compaction, and it is used for greenhouse tomato, cucumber and berry crops, nursery plugs, mushroom casing and hydroponics. Tamil Nadu is the centre of the Indian trade, with Pollachi and the Coimbatore belt supplying most export blocks.',
      'What a grower buys on is the electrical conductivity, the pH, the particle mix and the sand content. Low-EC washed pith is rinsed until the conductivity is at or below about 0.5 mS/cm in a 1:1.5 volume extract; standard or high-EC pith sits at 1.0 mS/cm and above and needs rinsing before use. Buffered pith goes a step further: it is treated with a calcium solution so that sodium and potassium held on the fibre are exchanged out before the crop goes in. pH normally falls between 5.5 and 6.8, measured to a method such as EN 13037, and sand is held below about 3%. A 5 kg block expands to roughly 70 to 80 litres of medium with water.',
    ],
    faqs: [
      q('What is the difference between low-EC and high-EC cocopeat?', 'How much of the natural salt has been washed out. Low-EC washed pith is rinsed to about 0.5 mS/cm or below and can be planted into directly; high-EC pith, at 1.0 mS/cm and above, is cheaper and is meant for crops or users who will rinse it themselves. Tell us the conductivity and the test method you work to.'),
      q('What does buffered cocopeat mean?', 'Pith treated with a calcium solution, usually calcium nitrate, so that the sodium and potassium held on the coir are exchanged for calcium before planting. It stops the medium releasing those salts into the root zone during the first weeks of a crop.'),
      q('How much does a 5 kg cocopeat block expand to?', 'About 70 to 80 litres of loose medium with 20 to 25 litres of water, depending on the compression and the particle mix. Grow bags, 650 g discs and loose bales are also made to order.'),
      q('What particle mix should I order?', 'Fine pith holds the most water and suits nursery plugs and seed trays. A pith-and-fibre mix, often 70:30 or 60:40, drains better and suits long-season greenhouse crops in slabs and bags. We sieve and blend to your ratio.'),
      q('Does cocopeat need a phytosanitary certificate?', 'Growing media are usually controlled goods, so importers normally ask for a phytosanitary certificate, and some markets require a treatment or a declaration of freedom from soil. Tell us the destination and we arrange the documents it needs.'),
      q('Is cocopeat reusable?', 'For one or two more crops if it is sterilised and its conductivity is checked between them. It breaks down slowly, so growers who want consistency replace it each season.'),
    ],
  },
  'assam-ctc-tea': {
    overview: [
      'Assam CTC is the tea that most of the world drinks in a teabag. Leaf from the Brahmaputra valley \u2014 the largest tea-growing region in the world by area under one crop \u2014 is withered, then passed through cutting, tearing and curling rollers, fermented and dried, which gives small, hard granules that brew strong and fast and take milk well. Grades are sold by particle size: BP (broken pekoe), BOP, PF (pekoe fannings), PD (pekoe dust) and Dust, from largest to smallest. The first flush is plucked from March, the second, the most prized, in May and June.',
      'India sets the composition limits for tea in FSSAI clause 2.10.1. On material oven-dried at 103 ± 2 °C, total ash must be between 4.0% and 8.0%, water-soluble ash not less than 45% of total ash, alkalinity of water-soluble ash (as KOH) between 1.0% and 3.0%, acid-insoluble ash not more than 1.0%, water extract not less than 32.0% and crude fibre not more than 16.5%, with iron filings not more than 125 mg/kg. Added colouring matter is not permitted. Residues are the other half of the job: the Tea Board publishes a Plant Protection Code for the Indian tea industry, now at version 19 of April 2026, and tea for export is tested against the importing market\u2019s residue limits.',
    ],
    faqs: [
      q('What does CTC mean in tea?', 'Cut, tear and curl. Withered leaf is passed between toothed rollers that cut and curl it into small hard granules instead of being rolled whole. CTC brews quickly and strongly, which is why it fills teabags and goes into masala chai.'),
      q('What are BP, PF and Dust grades?', 'Particle sizes of CTC tea, from largest to smallest: BP (broken pekoe), BOP, PF (pekoe fannings), PD (pekoe dust) and Dust. Larger grades give a slower, rounder brew; dust grades give colour and strength in seconds and are used in vending and chai.'),
      q('Which flush is best in Assam?', 'The second flush, plucked in May and June, is the one buyers pay most for: malty, full-bodied and bright. The first flush from March is lighter, and the rains and autumn flushes that follow are used mainly for blending.'),
      q('How is tea tested for pesticide residues?', 'By an accredited third-party laboratory against the residue limits of your market. The Tea Board\u2019s Plant Protection Code, version 19 of April 2026, governs what may be used in Indian gardens, and the test report travels with the lot.'),
      q('How should CTC tea be packed for export?', 'Multi-wall paper sacks with a foil or poly liner, usually 20 to 50 kg, or tea chests and corrugated cartons. Tea picks up smells, so it ships away from spices, coffee and anything aromatic.'),
    ],
  },
  'assam-orthodox-tea': {
    overview: [
      'Orthodox tea is made the old way: withered leaf is rolled whole in a roller table, fermented and dried, so the leaf stays long and twisted instead of being cut into granules. Assam orthodox is prized for a bright, malty liquor and is bought by blenders in Iran, Iraq, Russia, Kazakhstan and Europe, where loose-leaf tea is still brewed in a pot. The grades are the leaf names \u2014 FTGFOP, TGFOP, GFOP, OP and the broken grades BOP, BPS, Fannings and Dust \u2014 and the price follows the amount of golden tip in the leaf.',
      'The legal limits are the same as for any Indian tea, in FSSAI clause 2.10.1: total ash 4.0% to 8.0%, water-soluble ash not less than 45% of total ash, alkalinity of water-soluble ash (as KOH) 1.0% to 3.0%, acid-insoluble ash not more than 1.0%, water extract not less than 32.0%, crude fibre not more than 16.5% and iron filings not more than 125 mg/kg, with no added colouring matter. Exports of Indian tea are controlled by the Tea Board under the Tea (Marketing) Control Order, 2003 and the Tea (Distribution and Export) Control Order, 2005, and residues are tested against the Plant Protection Code and the buyer\u2019s market limits.',
    ],
    faqs: [
      q('What is the difference between orthodox and CTC tea?', 'How the leaf is broken. Orthodox tea is rolled whole, so it stays long and twisted and brews a lighter, more aromatic cup over several minutes. CTC tea is cut, torn and curled into granules that brew fast and strong. The same garden can make both.'),
      q('What do FTGFOP and TGFOP mean?', 'They are orthodox leaf grades. FTGFOP is Finest Tippy Golden Flowery Orange Pekoe, TGFOP is Tippy Golden Flowery Orange Pekoe: the more golden tip in the leaf, the higher the grade. OP is Orange Pekoe, a long leaf with less tip.'),
      q('Which markets buy Assam orthodox tea?', 'Iran, Iraq, Russia, Kazakhstan, the Gulf states and parts of Europe, where loose-leaf tea is brewed in a pot rather than a bag. Orthodox is also the base for many premium blends.'),
      q('Can you supply orthodox tea in retail packs?', 'Yes. Loose leaf in 100 g to 1 kg pouches, tins and cartons under your brand, as well as 20 to 50 kg bulk sacks for blenders.'),
      q('Is orthodox tea graded by the garden or by the buyer?', 'By the garden, at manufacture, and then confirmed at tasting. We send a pre-shipment sample of the exact invoice so your taster can approve the grade before the lot moves.'),
    ],
  },
  'darjeeling-tea': {
    overview: [
      'Darjeeling tea comes from gardens between roughly 600 and 2,000 metres in the Darjeeling hills of West Bengal, where thin mountain air, mist and cold nights slow the bush and concentrate the flavour. It is made orthodox, as whole rolled leaf, and sold by flush: the first flush of March and April is pale, green-edged and floral; the second flush of May and June carries the muscatel character the tea is famous for; the monsoon and autumn flushes are darker and rounder. Yields are small and the season is short, so Darjeeling is bought by the garden and the invoice number.',
      'Darjeeling is a registered geographical indication, and the Tea Board of India runs its protection, so the name may be used only for tea actually grown and made in the defined area. Lots are bought with the garden\u2019s invoice and lot number, which is what lets a buyer trace the claim. The composition limits in FSSAI clause 2.10.1 apply as to any Indian tea \u2014 total ash 4.0% to 8.0%, water extract not less than 32.0%, crude fibre not more than 16.5%, acid-insoluble ash not more than 1.0%, no added colour \u2014 and residues are tested to the importing market\u2019s limits under the Tea Board\u2019s Plant Protection Code.',
    ],
    faqs: [
      q('What is first flush and second flush Darjeeling?', 'The first flush is plucked in March and April after the winter dormancy: light, brisk and floral, with greenish leaf. The second flush, in May and June, gives the amber liquor and muscatel note Darjeeling is known for. Later flushes are used for blending and for everyday packs.'),
      q('Is Darjeeling tea protected by a geographical indication?', 'Yes. Darjeeling is a registered geographical indication whose protection the Tea Board of India administers, so only tea grown and manufactured in the defined Darjeeling area may be sold under the name.'),
      q('How do I know a lot is genuine Darjeeling?', 'By the paperwork. Each lot is bought against a garden invoice with a lot number, and that reference travels on the shipping documents, so the chain from garden to container can be checked.'),
      q('Why is Darjeeling tea more expensive than Assam?', 'The gardens are small, high and steep, the bushes yield a fraction of a plains garden, and the picking is fine \u2014 two leaves and a bud by hand. A whole season produces a small quantity against world demand.'),
      q('Do you supply Darjeeling in teabag cut?', 'Mainly whole leaf, which is how the tea is made and sold. A broken or fannings grade can be supplied where your packing line needs it, and the grade is stated on the invoice.'),
    ],
  },
  'nilgiri-tea': {
    overview: [
      'Nilgiri tea is grown on the Blue Mountains of Tamil Nadu, between about 1,000 and 2,500 metres, where the bushes crop through most of the year. The liquor is bright, brisk and fragrant with little astringency, which makes it the blender\u2019s tea of choice for iced tea: it stays clear when it is chilled, where many black teas go cloudy. Both orthodox and CTC are made, and the frost teas picked in December, January and February are the region\u2019s speciality, with an intense aroma that buyers pay a premium for.',
      'Indian composition limits apply as everywhere: FSSAI clause 2.10.1 sets total ash at 4.0% to 8.0%, water-soluble ash at not less than 45% of total ash, alkalinity of water-soluble ash (as KOH) at 1.0% to 3.0%, acid-insoluble ash at not more than 1.0%, water extract at not less than 32.0% and crude fibre at not more than 16.5%, with iron filings not more than 125 mg/kg and no added colouring matter. Exports go through the Tea Board\u2019s control orders, and residues are tested against the Plant Protection Code and the limits of the importing market.',
    ],
    faqs: [
      q('Why is Nilgiri tea used for iced tea?', 'Because it does not cloud. Many black teas form a haze when they are chilled; a bright, low-astringency Nilgiri stays clear, so bottlers and foodservice blenders build iced-tea bases on it.'),
      q('What is Nilgiri frost tea?', 'Tea plucked in the cold, dry months of December to February, when night frost slows the bush. The leaf is sweeter and far more aromatic, and the quantity is small, so frost lots are sold separately at a premium.'),
      q('Does Nilgiri make orthodox or CTC tea?', 'Both. Orthodox whole leaf for loose-tea markets and speciality blends, and CTC granules for teabags and chai. Tell us the grade and we quote to it.'),
      q('When is Nilgiri tea available?', 'Almost all year. The Nilgiris crop through most months, with the frost teas in December to February and the main flushes around April to May and September to October.'),
      q('Which markets buy Nilgiri tea?', 'Russia and the CIS, the Middle East, the UK, the USA and Japan, mostly for blending and iced-tea bases rather than as a single origin.'),
    ],
  },
};
