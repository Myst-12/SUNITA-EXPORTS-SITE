// Overviews and buyer questions for the packaged grocery and FMCG pages (full-site audit, batch 11,
// 24 December 2026). Trade practice, Indian food law and destination rules only: no brand-authorisation
// claims, no prices, no stock claims. Where a brand has not appointed us in writing, the pages say so.
const q = (question, answer) => ({ question, answer });

export const FMCG_EXTRAS = {
  'packaged-atta-flours': {
    overview: [
      'Packaged atta and flours are the largest line in an Indian grocery container: chakki atta, maida, besan, sooji, rice flour, bajra, jowar and ragi flours, in 1, 5 and 10 kg retail packs and in 25 and 50 kg catering bags.',
      'Importers buy them by brand and pack size, or under their own label. Flour is the shortest-lived grocery line on the shelf, so the date of packing and the life remaining on arrival are what buyers check first.',
    ],
    faqs: [
      q('How much shelf life is left when the goods arrive?', 'Atta and flours are packed close to shipment. Most retail buyers ask for at least 75% of the stated life remaining on arrival; say what your market requires and the packing date is planned around the sailing.'),
      q('Can you mix brands and pack sizes in one order?', 'Yes. Flours are consolidated with rice, pulses, spices and other grocery lines in one mixed container, which is how most first orders ship.'),
      q('Can flours be packed under my own brand?', 'Yes, in printed pouches or bags to your artwork, with the declarations your market requires. Our own brand is also available.'),
      q('Which flour is used for chapati and which for puri?', 'Chakki atta, stoneground whole wheat, for chapati and roti; maida, the refined flour, for puri, naan and bakery; sooji for upma and halwa; besan, gram flour, for pakora and batters.'),
    ],
  },
  'packaged-rice-staples': {
    overview: [
      'Packaged rice and staples cover basmati and non-basmati rice in retail packs, poha, murmura, sabudana, vermicelli and the other dry staples an Indian grocery shelf carries.',
      'Rice is bought on variety, grain length and age as well as on brand: aged basmati cooks longer and separates better, which is why one-year and two-year aged packs sell at a premium. Everything here can be consolidated with bulk rice in the same container.',
    ],
    faqs: [
      q('What is the difference between retail-pack rice and bulk rice?', 'The rice can be the same. Retail packs are 1, 5, 10 and 20 kg bags under a brand or your own label; bulk is 25 and 50 kg bags sold on specification. Many buyers take both in one container.'),
      q('Which basmati brands do you supply?', 'The Indian brands your market asks for, bought through the trade. We are not an authorised distributor for any brand unless that brand says so in writing, and we say which is which before you order.'),
      q('Do you supply aged basmati?', 'Yes, one-year and two-year aged basmati in retail packs, subject to the mill\u2019s stock at the time of order.'),
      q('What else counts as a staple?', 'Poha (flattened rice), murmura (puffed rice), sabudana (sago), vermicelli, idli and dosa rice, and rice flour.'),
    ],
  },
  'packaged-pulses-dals': {
    overview: [
      'Packaged pulses and dals are the retail side of the bulk pulses trade: toor, moong, urad, chana and masoor, whole and split, in 500 g, 1 kg, 2 kg and 5 kg packs under Indian brands or your own.',
      'Buyers look at the polish, the colour and the crop year. Unpolished and lightly polished dal sells into health-conscious markets; heavily polished dal looks brighter on a shelf. Both are available, and the pack must say which it is where the destination requires it.',
    ],
    faqs: [
      q('Which customs code do dals ship under?', 'Each pulse has its own heading in chapter 7 of the tariff: chickpeas 0713 20, toor 0713 60, moong 0713 31, urad 0713 31, masoor 0713 40. Retail packs use the same heading as the bulk grain, and we put the line on the invoice.'),
      q('Polished or unpolished dal?', 'Both. Unpolished and water-polished dal is asked for in Europe and North America; oil-polished dal is still the norm in parts of the Gulf and Africa. Tell us which, and the declaration goes on the pack.'),
      q('Can retail packs and bulk bags ship together?', 'Yes, in one mixed container, which keeps freight cost down on a first order.'),
      q('What is the shelf life of packed dal?', 'Usually 9 to 12 months in a sealed pack. Infestation, not spoilage, ends it, so packs are fumigated or treated before sealing where the destination allows it.'),
      q('Do you supply organic dal in retail packs?', 'Yes, against an organic certificate for the lot, in your pack or ours.'),
    ],
  },
  'packaged-spices-masalas': {
    overview: [
      'Packaged spices and masalas are the ground spices and blends an Indian kitchen buys by the box: turmeric, chilli and coriander powders, garam masala, sambar and rasam powder, chole, pav bhaji and biryani masalas, in 50 g to 1 kg packs.',
      'Blends are where brands matter most, because a recipe is a brand\u2019s own. We supply the Indian brands your market asks for and we also blend and pack to your recipe under your label, from the same bulk spices we export.',
    ],
    faqs: [
      q('Are you an authorised distributor of the spice brands you list?', 'No, unless a brand has appointed us in writing, and we tell you plainly which ones have. Otherwise we buy branded goods through the Indian trade and ship them to you as a wholesale supplier.'),
      q('Can you make a masala to my own recipe?', 'Yes. Give the recipe or a sample and we blend, grind and pack it under your brand, with the ingredient and allergen declarations your market needs.'),
      q('What is the shelf life of a packed masala?', 'Usually 12 to 18 months in a sealed laminate pack. Ground spice loses aroma before it becomes unsafe, so the sooner it ships after grinding the better it tastes on arrival.'),
      q('Do you also supply the whole spices behind these blends?', 'Yes. Whole and ground spices are our main export line and ship in the same container as the retail packs.'),
    ],
  },
  'biscuits-bakery': {
    overview: [
      'Indian biscuits and bakery lines travel well and sell wherever there is an Indian or South Asian community: glucose, marie, cream, digestive and cookie ranges, rusk, khari and toast.',
      'They are bought by brand and by pack size, in shipper cartons. Biscuits are fragile and hygroscopic, so carton strength, pallet height and the moisture barrier of the pack matter as much as the recipe.',
    ],
    faqs: [
      q('How are biscuits packed for export?', 'In the maker\u2019s shipper cartons, stacked to a height that protects the lower layers, and palletised where the destination warehouse needs it.'),
      q('What shelf life do biscuits carry?', 'Usually 6 to 9 months from packing. Buyers commonly ask for at least 75% of that remaining when the container lands.'),
      q('Are you an authorised distributor for these brands?', 'Only where a brand has appointed us in writing. Otherwise we supply branded biscuits as a wholesale buyer through the Indian trade, and we say so before you order.'),
      q('Can biscuits go in a mixed grocery container?', 'Yes, usually loaded last and high, so heavier bags do not crush the cartons.'),
    ],
  },
  'snacks-namkeen': {
    overview: [
      'Namkeen is the salty-snack half of an Indian grocery container: bhujia, sev, mixture, chivda, fried dals, chips and extruded snacks, in retail pouches and family packs.',
      'Most namkeen is fried, so oil quality and nitrogen flushing decide how it tastes on arrival. Buyers specify the pack, the gas flush and the shelf life, and increasingly ask for the frying medium to be named on the label.',
    ],
    faqs: [
      q('How is namkeen kept fresh over a long voyage?', 'In laminate pouches flushed with nitrogen, which keeps the oil from going rancid and the snack from going soft. Packs are shipped in cartons, away from heat.'),
      q('What shelf life does namkeen carry?', 'Usually 4 to 6 months. It is the shortest-lived grocery line in the container, so it is packed close to sailing.'),
      q('Which frying oil is used?', 'Palmolein is the usual Indian frying medium; sunflower, rice-bran and groundnut oil versions are made by some brands. The oil must be named on the label in most markets, so tell us if your buyers require a particular one.'),
      q('Can you pack namkeen under my brand?', 'Yes, from Indian makers who do contract packing, with your artwork and the declarations your market needs.'),
    ],
  },
  'sweets-confectionery': {
    overview: [
      'Indian sweets for export are the ones that keep: soan papdi, besan and mysore pak, dry fruit barfi, laddoo, halwa and tinned or vacuum-packed mithai, plus the gift boxes that sell at Diwali and Eid.',
      'Fresh milk sweets do not travel, so the export range is built on ghee, besan, dry fruit and sugar. Festival orders are placed months ahead, because the whole market ships at once.',
    ],
    faqs: [
      q('Which Indian sweets can be exported?', 'The dry and semi-dry ones: soan papdi, barfi made with dry fruit or besan, mysore pak, laddoo, halwa and mithai packed in tins or vacuum. Fresh chhena and milk sweets such as rasgulla travel only in cans or retort packs.'),
      q('When should festival orders be placed?', 'Two to three months before the festival. Diwali and Eid orders fill Indian production lines and container space at the same time every year.'),
      q('What shelf life do sweets carry?', 'Usually 3 to 6 months for ghee-based sweets, longer for canned mithai. Buyers normally ask for at least three quarters of the life remaining on arrival.'),
      q('Can you supply gift packs under my brand?', 'Yes, in printed boxes and tins to your artwork, with the ingredient and allergen declarations your market requires.'),
    ],
  },
  'ready-to-eat-instant-food': {
    overview: [
      'Ready-to-eat Indian food is retort-processed curry, dal, rice and sabzi in pouches, and instant mixes: dosa, idli, gulab jamun, upma and soup powders that need only water.',
      'Retort pouches are sterilised after sealing, which is why they keep for a year or more without a fridge. For an importer they are the easiest Indian food to sell outside the South Asian aisle, and the easiest to label, because the recipe is fixed.',
    ],
    faqs: [
      q('How long does ready-to-eat food keep without refrigeration?', 'Usually 12 to 18 months. The pouch is sterilised after it is sealed, so nothing needs a cold chain until it is opened.'),
      q('Are vegan and Jain versions available?', 'Yes, many lines are made without onion and garlic, and others without dairy. Tell us the dietary rule and we list the items that meet it.'),
      q('Can you pack ready-to-eat meals under my brand?', 'Yes, with contract packers who run retort lines, subject to their minimum batch.'),
      q('Which instant mixes travel best?', 'Dosa and idli batter mixes, gulab jamun and rasmalai mixes, upma and poha mixes, and soup and gravy bases. All are dry powders, so they are light and keep well.'),
    ],
  },
  'pickles-chutneys': {
    overview: [
      'Indian pickles \u2014 mango, lime, mixed, chilli, garlic and gongura \u2014 are preserved in oil and salt, and chutneys and pastes in jars and pouches. They are a staple of the South Asian grocery aisle everywhere.',
      'Oil pickles keep for a year or more because of the salt and the oil over the surface; low-oil and low-salt versions sell in Europe but keep less well. Glass is the usual retail pack, with pouches and food-service pails for caterers.',
    ],
    faqs: [
      q('How long does Indian pickle keep?', 'Traditional oil-and-salt pickle keeps 12 to 24 months unopened. Low-oil and low-salt recipes keep less, and the label must say so.'),
      q('Glass jars or pouches?', 'Glass for retail, pouches for value packs, and 5 kg food-service pails for caterers and restaurants. Glass is heavier and needs the right carton and pallet pattern.'),
      q('Which oil is used in the pickle?', 'Mustard oil in the north and sesame or groundnut oil in the south. Mustard oil is restricted for food use in some markets, including the United States, so say where the goods are going and we match the recipe to the rule.'),
      q('Can you make a pickle to my recipe?', 'Yes, with makers who do contract packing, under your brand and label.'),
    ],
  },
  'papad-traditional-foods': {
    overview: [
      'Papad, fryums, khakhra and traditional sun-dried foods are a light, high-value grocery line: urad, moong, rice, garlic, masala and jeera papad, and the uncooked fryums that puff when fried.',
      'They are dry and brittle, so packing and carton strength decide how much arrives whole. Papad is one of the few Indian grocery lines still made largely by hand, much of it through women\u2019s cooperatives.',
    ],
    faqs: [
      q('How is papad packed so it does not break?', 'In shrink-wrapped stacks inside printed pouches, then in rigid cartons that are not stacked too high. Breakage is the one thing buyers measure on arrival.'),
      q('What shelf life does papad carry?', 'Usually 9 to 12 months in a sealed pack, kept dry. Damp is what ends it: a papad that takes up moisture will not puff.'),
      q('What are fryums?', 'Uncooked dough pellets, usually of sago or rice, that puff when fried. They ship dry, weigh little and swell to many times their size, which makes them a cheap line to freight.'),
      q('Can you supply papad under my brand?', 'Yes, in your printed pouches, from makers and cooperatives that do contract packing.'),
    ],
  },
  'tea-instant-beverages': {
    overview: [
      'Packed Indian tea and instant beverages: CTC and leaf tea in cartons and pouches, tea bags, masala and cardamom chai, instant tea and coffee mixes, and malted drink powders.',
      'Tea is India\u2019s best-known grocery export and the one most closely regulated: anyone exporting tea from India registers with the Tea Board under the tea control orders, and packeted tea may carry only natural flavours.',
    ],
    faqs: [
      q('Which Indian teas sell best as packed tea?', 'Assam CTC for strength, Nilgiri for brightness and blending, and Darjeeling for the speciality shelf. Masala chai blends sell widely in the Gulf and the West.'),
      q('Is there a licence for exporting tea from India?', 'Yes. Exporters register with the Tea Board of India under the Tea (Distribution and Export) Control Order, 2005, and the marketing control order of 2003 governs the trade inside India.'),
      q('Can tea be packed under my brand?', 'Yes, in pouches, cartons and tea bags to your artwork. Makers of flavoured tea must register with the Tea Board, and only natural flavours are allowed in packeted tea.'),
      q('What shelf life does packed tea carry?', 'Usually 24 months in a sealed, foil-lined pack. Tea does not spoil but it loses aroma, and it takes up smells from whatever sits beside it in a container.'),
    ],
  },
  'packaged-coffee': {
    overview: [
      'Packed Indian coffee covers the South Indian filter coffee that mixes coffee with chicory, roasted and ground coffee in tins and pouches, and instant coffee in jars and sachets.',
      'Indian law is strict about what may be in a coffee pack: soluble coffee powder must be coffee alone, and where chicory is blended in, the pack must declare the proportion. That is why a filter-coffee pack always carries its coffee-to-chicory ratio.',
    ],
    faqs: [
      q('Why does Indian filter coffee contain chicory?', 'Tradition and taste: chicory adds body, colour and a slight bitterness, and South Indian filter coffee is built on it. Blends run from 80:20 to 51:49 coffee to chicory, and the ratio must be declared on the pack.'),
      q('Can you supply pure coffee with no chicory?', 'Yes, roasted and ground coffee and instant coffee without chicory. Indian law does not allow chicory or any other added substance in soluble coffee powder.'),
      q('What roast and grind should I specify?', 'The Agtron or colour-disc number for the roast, and filter, espresso or South Indian filter for the grind. Send a sample if your buyers know a particular cup.'),
      q('How is coffee packed so it stays fresh?', 'In valved or gas-flushed laminate: fresh roast gives off carbon dioxide and must breathe out without letting oxygen in.'),
    ],
  },
  beverages: {
    overview: [
      'Packaged Indian drinks: mango and fruit nectars, aerated drinks, jeera and masala sodas, coconut water, rose and khus syrups, squashes and drink concentrates.',
      'Drinks are heavy and the freight is paid on weight, so they usually travel as part of a mixed grocery container rather than alone. Glass, tetra and can each need their own carton and pallet pattern.',
    ],
    faqs: [
      q('Which Indian drinks sell abroad?', 'Mango nectar is the biggest by far, followed by jeera and masala sodas, rose and khus syrups for kitchens, and coconut water.'),
      q('Glass, can or tetra pack?', 'All three. Tetra is the lightest and safest to ship, cans sit between, and glass is heavy and needs careful packing but still sells best for syrups and sodas.'),
      q('What shelf life do packaged drinks carry?', 'Usually 9 to 12 months for nectars and sodas, and up to 24 months for syrups and concentrates.'),
      q('Can drinks ship with dry grocery?', 'Yes, and they usually do. They are loaded low in the container because of the weight.'),
    ],
  },
  'dairy-products': {
    overview: [
      'Shelf-stable Indian dairy: pure cow and buffalo ghee, skimmed and whole milk powder, paneer in retort or frozen packs, condensed milk, and sweets made with khoya.',
      'Dairy is the most heavily regulated grocery line in any market. Most countries require a health certificate and an approved establishment for dairy from India, so the destination\u2019s rules are settled before the order, not after.',
    ],
    faqs: [
      q('What paperwork does dairy need?', 'Nearly always a veterinary or health certificate from the Indian authority, and in many markets the manufacturing plant must be on the destination\u2019s approved list. Tell us the country first: it decides whether the line can ship at all.'),
      q('What is the difference between cow ghee and buffalo ghee?', 'Cow ghee is pale yellow with a softer aroma; buffalo ghee is white and firmer, with more fat and a sharper note. Both are sold by brand, in tins, jars and pouches.'),
      q('Does ghee need refrigeration?', 'No. It is almost pure fat, with no water for microbes, so it keeps 9 to 12 months at room temperature in a sealed tin.'),
      q('Can paneer be exported?', 'Only frozen, or in a retort pack. Fresh paneer does not travel and does not meet import rules in most markets.'),
    ],
  },
  'sauces-condiments': {
    overview: [
      'Indian sauces and condiments: tomato ketchup, chilli and soy sauces, Indo-Chinese sauces such as schezwan and manchurian, cooking pastes, ginger-garlic paste, vinegar and mayonnaise.',
      'They are bought by brand and by pack: glass bottles and PET for retail, pouches for value packs, and jerricans and pails for restaurants and caterers, who are often the bigger buyer in an export market.',
    ],
    faqs: [
      q('Which Indian sauces sell best abroad?', 'Indo-Chinese sauces \u2014 schezwan, manchurian and chilli-garlic \u2014 sell beyond the South Asian aisle, along with ginger-garlic paste and tamarind concentrate, which every Indian kitchen abroad needs.'),
      q('Do you supply food-service packs?', 'Yes, 5 kg pails and jerricans for restaurants and caterers, alongside retail bottles and pouches.'),
      q('What shelf life do sauces carry?', 'Usually 12 to 18 months unopened. Glass keeps colour better than PET on a bright shelf.'),
      q('Can you pack sauces under my brand?', 'Yes, with contract packers, subject to their minimum batch and your artwork and declarations.'),
    ],
  },
  jaggery: {
    overview: [
      'Retail jaggery for the grocery shelf: cane jaggery in blocks, cubes and powder, palm and coconut jaggery, and flavoured jaggery with ginger, cardamom or dry fruit, in 500 g and 1 kg packs.',
      'It sells as the unrefined sugar of Indian cooking and increasingly as a natural sweetener in its own right. Indian law sets what cane jaggery must be: not less than 70% sucrose and not more than 7% moisture on a dry basis, with no added colour.',
    ],
    faqs: [
      q('What must cane jaggery contain under Indian law?', 'FSSAI clause 2.8.4(2) requires, on dry weight, sucrose of not less than 70.0%, total sugars of not less than 90.0%, moisture of not more than 7.0% and reducing sugars between 5.5% and 20.0%. Added colour is not allowed.'),
      q('Does jaggery go sticky in a humid market?', 'It will if the pack lets moisture in. Retail jaggery is packed in moisture-proof laminate or shrink film, and powder keeps better than blocks in a humid climate.'),
      q('What is the difference between jaggery and palm jaggery?', 'Cane jaggery is boiled from sugarcane juice. Palm, date-palm and coconut jaggery are boiled from palm sap and are darker, softer and more aromatic; a separate clause of Indian law, 2.8.4(1), covers them.'),
      q('Can retail jaggery ship with bulk jaggery?', 'Yes, in the same container, which is how most buyers start.'),
    ],
  },
  'makhana-healthy-snacks': {
    overview: [
      'Makhana \u2014 fox nut or lotus seed, popped from the seed of the prickly water lily \u2014 and the Indian better-for-you snack range built around it: roasted and flavoured makhana, roasted chana, seed mixes, millet puffs and baked snacks.',
      'Almost all the world\u2019s makhana comes from the ponds of Bihar, where the seed is harvested, dried, roasted and popped by hand. It is light, high in protein for a snack and naturally gluten free, which is why it now sells well outside India.',
    ],
    faqs: [
      q('What is makhana?', 'The popped seed of the prickly water lily, Euryale ferox, grown in the ponds of Bihar. The seed is roasted until it bursts into a white puff, then graded by size \u2014 the bigger the pop, the higher the grade.'),
      q('How is makhana graded?', 'By the diameter of the popped seed, with trade grades such as 4 suta, 5 suta and 6 suta; bigger grades cost more. Whiteness and the share of unpopped seed also go on the contract.'),
      q('Is makhana gluten free?', 'Yes, it is a seed, not a cereal. Flavoured and coated lines must be checked ingredient by ingredient, and lots for coeliac markets need a dedicated line.'),
      q('What shelf life does roasted makhana carry?', 'Usually 6 to 9 months in a sealed laminate pack. It takes up moisture quickly and goes soft, so the pack barrier matters more than the recipe.'),
    ],
  },
  'personal-care': {
    overview: [
      'Indian personal care for the grocery shelf: ayurvedic and herbal soaps, shampoos and hair oils, toothpaste and tooth powder, henna and hair colour, face creams, talc and balms.',
      'These are cosmetics, not food, and they are registered separately in most markets. Coconut, amla and bhringraj hair oils, neem and sandal soaps and herbal toothpastes are the lines that sell beyond the South Asian aisle.',
    ],
    faqs: [
      q('Which customs code does personal care ship under?', 'By item: soap 3401, hair oil 3305, toothpaste 3306, creams and lotions 3304. They are cosmetics, not food, and are invoiced line by line.'),
      q('Are personal-care goods regulated differently from food?', 'Yes. Most markets register cosmetics separately, with their own ingredient rules and labelling, and some require a responsible person in the country of sale. Tell us the destination before the order.'),
      q('Are you an authorised distributor for these brands?', 'Only where a brand has appointed us in writing. Otherwise we buy through the Indian trade and supply as a wholesaler, and we say so plainly.'),
      q('Which Indian personal-care lines travel best?', 'Coconut and amla hair oils, neem and sandalwood soaps, herbal toothpaste and tooth powder, henna, and ayurvedic balms.'),
      q('Can personal care ship with food in one container?', 'Yes, if it is packed and stowed apart from food, which is how we load it. Strongly scented goods are kept away from tea, coffee and spices.'),
    ],
  },
  'household-home-care': {
    overview: [
      'Household and home-care lines from India: detergent powders, cakes and bars, dishwash bars and liquids, floor and toilet cleaners, phenyl, mosquito coils and repellents, and brooms and cleaning tools.',
      'They go into the same container as the groceries for shops that serve South Asian households abroad. Being chemicals, a few of them \u2014 repellents and some cleaners \u2014 need checking against the destination\u2019s rules before they ship.',
    ],
    faqs: [
      q('Which customs code do household goods ship under?', 'Detergent powders and cakes 3402, floor and toilet cleaners 3402 or 3808, mosquito coils and repellents 3808, brooms 9603. Each line is invoiced under its own heading.'),
      q('Can cleaning chemicals ship with food?', 'Only when they are packed and stowed apart, and we load them that way. A few lines are classed as dangerous goods or as biocides and need their own paperwork; we check each one against the destination.'),
      q('Which household lines sell abroad?', 'Detergent cakes and powders, dishwash bars, phenyl and floor cleaners, mosquito coils and agarbatti-style repellents, and Indian brooms.'),
      q('Are mosquito repellents restricted anywhere?', 'Often. Repellents are registered as biocides or pesticides in the EU, the UK and several other markets, which takes a registration the importer must hold. Tell us the country first.'),
      q('Can household goods be packed under my brand?', 'Yes, with Indian contract manufacturers, subject to their minimum batch and the destination\u2019s labelling rules.'),
    ],
  },
  'cooking-oils-ghee': {
    overview: [
      'Indian cooking oils and fats for the grocery shelf: mustard, groundnut, sesame, coconut, sunflower and rice-bran oil, vanaspati, and pure cow and buffalo ghee, in pouches, jars, tins and jerricans.',
      'Oil is heavy and the freight is paid on weight, so it ships as part of a mixed container. One rule decides what can go where: mustard oil is restricted for food use in several markets, including the United States, where it may be sold only for external use.',
    ],
    faqs: [
      q('Which customs code do oils and ghee ship under?', 'By oil: mustard 1514, groundnut 1508, sesame 1515 50, coconut 1513 11, sunflower 1512 19, rice bran 1515 90, vanaspati 1516, and ghee 0405 90.'),
      q('Can mustard oil be exported to the United States?', 'Not as a cooking oil. The US Food and Drug Administration restricts mustard oil for food use because of its erucic acid, and it is sold there labelled for external use only. Other markets, including the Gulf and much of Europe and Africa, take it as food.'),
      q('Which oils are cold pressed?', 'Kachi ghani mustard, wood-pressed (lakdi ghani) sesame, groundnut and coconut oil are the usual cold-pressed lines. They keep less well than refined oil, so they are packed close to shipment.'),
      q('What shelf life do oils and ghee carry?', 'Usually 9 to 12 months for refined oil and ghee in a sealed pack, and less for cold-pressed oil, which holds more of the natural compounds that oxidise.'),
      q('What pack sizes are available?', '500 ml and 1 litre pouches and bottles, 5 litre jars and 15 litre jerricans for caterers, and ghee in 500 g and 1 kg tins and jars.'),
    ],
  },
  'dry-fruits-nuts-seeds': {
    overview: [
      'Dry fruits, nuts and seeds for the retail shelf: cashew kernels and almonds, raisins, dates, figs, walnuts, pistachios, apricots and seed mixes, in 100 g to 1 kg packs and in gift boxes.',
      'India grades and packs more dry fruit than it grows: cashews and raisins are Indian crops, while almonds, walnuts, pistachios and dates are largely imported, graded and re-packed here. Gift packing for Diwali and Eid is a season of its own.',
    ],
    faqs: [
      q('Which customs code do nuts and dry fruit ship under?', 'By item: cashew kernels 0801 32, almonds 0802 12, walnuts 0802 32, pistachios 0802 52, raisins 0806 20, dates 0804 10, figs 0804 20.'),
      q('Which of these are Indian grown?', 'Cashew kernels, raisins from Sangli, Nashik and Vijayapura, and some walnuts and apricots from the north. Almonds, pistachios and most dates are imported into India, graded and packed here, and we say which is which on the offer.'),
      q('How are cashew kernels graded?', 'By size and colour, in the standard grades W180 to W500 for whole white kernels, with splits, butts and pieces below them. W180 is the largest and dearest.'),
      q('What shelf life do packed nuts carry?', 'Usually 6 to 12 months in a sealed or vacuum pack. Nuts carry oil and go rancid in heat, so they travel away from the container walls and are best stored cool.'),
      q('Do you supply gift packs?', 'Yes, trays, boxes and tins for Diwali and Eid, under Indian brands or your own, booked two to three months ahead of the festival.'),
    ],
  },
  'mukhwas-confectionery': {
    overview: [
      'Mukhwas is what an Indian meal ends with: sugar-coated and roasted fennel, sesame and melon seeds, mint and paan mixes, dhana dal, supari blends and candied aniseed, sold in jars, pouches and gift tins.',
      'It is a confectionery line rather than a spice line, and it sells to restaurants as much as to households. Recipes vary by region and by brand, and most buyers pick two or three mixes and keep them.',
    ],
    faqs: [
      q('What is mukhwas?', 'A mouth freshener eaten after a meal: fennel, sesame, coriander seed (dhana dal), melon seed and coated sugar pieces, with mint or rose flavouring. Every region has its own mix.'),
      q('Does mukhwas contain betel nut or tobacco?', 'Our mixes are seed and sugar based. Supari (areca nut) mixes are a separate item and are restricted or banned in several markets, so we supply them only where the destination allows and the buyer asks.'),
      q('What shelf life does mukhwas carry?', 'Usually 9 to 12 months in a sealed jar or pouch. It is dry and sugar coated, so damp is the only thing that ends it.'),
      q('Can you pack mukhwas for restaurants?', 'Yes, in bulk jars and 5 kg packs for restaurant counters, as well as retail jars and pouches under your brand.'),
    ],
  },
  'dehydrated-vegetables': {
    overview: [
      'Retail packs of dehydrated Indian vegetables: onion and garlic flakes, granules and powder, tomato, carrot, beetroot, spinach, curry leaf and mint powders, and ready vegetable mixes for soups and instant food.',
      'The same material goes into our bulk dehydrated range: Mahuva in Gujarat for onion and garlic, the Nashik belt for others. In a retail pack the point is convenience and a long life on a shelf \u2014 usually a year or more \u2014 without any cold chain.',
    ],
    faqs: [
      q('How much fresh vegetable does a pack of flakes replace?', 'Roughly ten times its weight: dehydrated onion and garlic are about a tenth of the weight of the fresh vegetable, which is why they freight so cheaply.'),
      q('What shelf life do dehydrated vegetables carry?', 'Usually 12 to 24 months in a sealed, moisture-proof pack. They take up moisture fast once opened, so the pack barrier is what matters.'),
      q('Do you supply the same items in bulk?', 'Yes. Dehydrated onion, garlic and vegetables are one of our main bulk export lines, and retail packs ship in the same container.'),
      q('Are the powders free from additives?', 'Plain dehydrated vegetable powder is the vegetable alone. Anti-caking agents are added only where you ask for them, and are declared on the label.'),
    ],
  },
  'pooja-items-agarbatti': {
    overview: [
      'Pooja goods are a steady grocery line wherever there is an Indian community: agarbatti and dhoop, camphor, cotton wicks, puja thalis and lamps, kumkum and haldi, rudraksha and gift sets for Diwali and weddings.',
      'Agarbatti is the volume line and India makes most of the world\u2019s supply, largely in Karnataka. Incense is a fragranced good rather than a food, so it is stowed away from tea, coffee and spices in a mixed container.',
    ],
    faqs: [
      q('Can incense ship with food?', 'Yes, but never beside it. Agarbatti, dhoop and camphor are strongly scented and tea, coffee and spices take up smells, so they are packed and stowed apart in the container.'),
      q('Is camphor restricted anywhere?', 'It can be. Camphor tablets are flammable and some airlines and markets treat them as dangerous goods; by sea in small retail packs they usually move freely. We check the rule for your destination.'),
      q('Which pooja items sell best abroad?', 'Agarbatti and dhoop by a distance, then camphor, cotton wicks, ghee diyas and ready puja kits, with a rush before Diwali.'),
      q('Can you pack agarbatti under my brand?', 'Yes, in printed boxes and pouches to your artwork, from makers who do contract packing.'),
    ],
  },
  'ayurveda-health-products': {
    overview: [
      'Ayurvedic and herbal consumer goods: chyawanprash, triphala and herbal churnas, ashwagandha and other single-herb capsules and powders, herbal teas, balms and oils, and honey.',
      'How these may be sold changes completely from country to country. In most markets they are food supplements, not medicines, and may carry no medical claim; the label and the claims must be built for the destination before the order is placed.',
    ],
    faqs: [
      q('Which customs code do ayurvedic products ship under?', 'Ayurvedic medicaments under 3004 90, food supplements and herbal powders usually under 2106 90, herbal teas under 2106 or 0902 depending on what is in them, and honey under 0409. The right line depends on how your market registers the product.'),
      q('Are ayurvedic products sold as medicines abroad?', 'Usually not. Most markets treat them as food supplements or as traditional herbal products, each with its own registration, permitted ingredients and claim rules. A claim that is normal on an Indian pack may be illegal on the same pack abroad.'),
      q('Can you supply the herbs in bulk instead?', 'Yes. Ashwagandha, triphala, moringa, brahmi and the rest of our herb and botanical range ship as raw herb, powder or extract, which is what most supplement makers buy.'),
      q('Do these products carry an AYUSH licence?', 'Indian ayurvedic manufacturers hold AYUSH licences and the licence number is on the pack. That licence is Indian; it does not register the product in your market.'),
      q('What about honey?', 'Indian honey is exported widely and is tested for sugar adulteration, antibiotics and pesticide residues against the destination\u2019s limits. Say which market and the tests are run to its rules.'),
    ],
  },
  'kitchenware-utensils': {
    overview: [
      'Indian kitchenware for grocery shops and housewares buyers: stainless steel thalis, tiffin carriers and storage sets, brass and copper vessels, cast-iron tawas and kadhais, idli and dosa pans, masala dabbas and pressure cookers.',
      'It is not food, but it sells in the same shops and loads into the same container, filling the space that light grocery leaves. Metal that touches food must meet the destination\u2019s food-contact rules, which is the one thing to settle before ordering.',
    ],
    faqs: [
      q('Does kitchenware need food-contact approval?', 'Yes in most markets. Stainless steel grade, and the lining of brass and copper vessels, have to meet the destination\u2019s food-contact rules; tinned copper and lined brass are the traditional answer. Tell us the country and the grade is matched to it.'),
      q('Which stainless steel grade is used?', 'Usually 202 for economy lines and 304 for better ware. The grade changes both the price and whether it passes a food-contact test, so it goes on the order.'),
      q('Can kitchenware ship with groceries?', 'Yes, and it is a good way to use the weight a light grocery container leaves spare. It is packed in cartons and loaded low.'),
      q('Do you supply pressure cookers?', 'Yes, from Indian makers. Pressure cookers need a safety standard in most markets, so we confirm the certification before shipping.'),
    ],
  },
};
