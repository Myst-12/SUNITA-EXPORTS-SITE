// Overviews and buyer questions for the animal and bird feed pages (full-site audit, batch 10,
// 24 December 2026). Aflatoxin figures are the European Union limits for feed: Directive 2002/32/EC,
// Annex I, as amended by Commission Directive 2003/100/EC — 0.02 mg/kg of aflatoxin B1 in a feed
// material and 0.005 mg/kg in complete feed for dairy animals. The de-oiled rice bran export position
// is DGFT Notification No. 37/2025-26 of 3 October 2025. Guar meal analyses are the published
// Feedipedia averages and the trade ranges. Typical values and trade practice only: no capacity,
// price or health claims.
const q = (question, answer) => ({ question, answer });

export const FEED_EXTRAS = {
  'feed-maize': {
    overview: [
      'Feed maize, or feed-grade corn, is yellow dent maize bought by feed mills for energy rather than for food use. India grows it mainly in Karnataka, Madhya Pradesh, Bihar and Maharashtra, and ships it to poultry and cattle-feed mills across South and South-East Asia and the Gulf.',
      'Buyers specify moisture, broken and damaged grains, foreign matter and aflatoxin. Maize carries aflatoxin risk when it is harvested wet or stored badly, so drying before storage, and the aflatoxin figure on the certificate, matter more than any other number on the contract.',
    ],
    faqs: [
      q('What aflatoxin level do you ship feed maize at?', 'To the limit of your market. The European Union allows a maximum of 0.02 mg/kg of aflatoxin B1 in a feed material, and 0.005 mg/kg in complete feed for dairy animals (Directive 2002/32/EC, Annex I, as amended by Commission Directive 2003/100/EC). Tell us the figure in your contract and the lot is tested against it before loading.'),
      q('Is Indian feed maize GM?', 'No. India has not approved any genetically modified maize for commercial cultivation, so Indian maize is non-GM. A non-GM declaration can be issued with the shipment.'),
      q('What moisture should feed maize be shipped at?', 'Not more than 14%. Above that it heats and moulds in a container, which is where aflatoxin is made; buyers who store for long periods often ask for 13%.'),
      q('What is the difference between feed maize and food maize?', 'The grain is the same crop. Feed grade allows more broken and discoloured grains and is sold on protein and energy; food grade is cleaned harder, sorted by colour and sized.'),
      q('Can you ship maize in bulk?', 'Yes, in 50 kg PP bags or loose in a container with a liner for larger orders.'),
    ],
  },
  'feed-sorghum': {
    overview: [
      'Feed sorghum, called jowar in India, is a drought-hardy cereal used in poultry and cattle feed as a maize substitute. White and pale-grained varieties are preferred for feed because they are low in tannin; red and brown grains carry more tannin, which binds protein and lowers how much of the feed an animal can use.',
      'It is grown in Maharashtra, Karnataka, Telangana and Madhya Pradesh in both the kharif and rabi seasons. Feed mills buy it on grain colour, moisture, broken grains and foreign matter, and ask for the tannin figure where the ration is for young birds.',
    ],
    faqs: [
      q('Why does sorghum colour matter in feed?', 'Colour tracks tannin. Pale and white grains are low in tannin, so the protein in the ration stays available; dark red and brown grains can carry enough tannin to slow growth in poultry. Say which colour your ration is built on.'),
      q('Can sorghum replace maize in a poultry ration?', 'Largely, yes; low-tannin sorghum has similar energy to maize. Nutritionists usually balance the ration for the small difference in amino acids and xanthophyll, which affects yolk colour.'),
      q('What moisture and foreign matter do you ship at?', 'Moisture not more than 14% and foreign matter not more than 2%, tightened on request.'),
      q('Is Indian sorghum GM?', 'No. No genetically modified sorghum is approved for cultivation in India.'),
    ],
  },
  'feed-millet': {
    overview: [
      'Feed-grade millet is pearl millet (bajra) and other small millets bought as an energy grain for poultry, cattle and bird feed. India is the world\u2019s largest grower of pearl millet, mostly in Rajasthan, Gujarat, Haryana and Uttar Pradesh.',
      'Pearl millet carries more protein than maize, usually around 10% to 12%, and more oil, which gives energy but also shortens how long a ground ration keeps. Mills buy it on moisture, foreign matter, broken grains and ergot, and grind it close to the time of use.',
    ],
    faqs: [
      q('How does pearl millet compare with maize in a ration?', 'It has similar energy and more protein, usually about 10% to 12%, but a softer grain and more oil. Because of the oil, ground millet should be used within a few weeks rather than stored.'),
      q('What is ergot and do you check for it?', 'Ergot is a dark fungal body that replaces the grain and is toxic in quantity. Lots are cleaned on gravity and colour separators and checked for ergot before loading.'),
      q('Can millet be supplied whole and ground?', 'Whole grain as standard. Ground or kibbled to your mesh on request, in which case it should be used soon after arrival.'),
      q('Which season is the crop?', 'Kharif, harvested from September to November in the main belt, with a smaller summer crop in Gujarat.'),
    ],
  },
  'bird-feed-millet': {
    overview: [
      'Bird-feed millet is white proso and foxtail millet cleaned to pet-bird standard: bright, uniform seed with the dust and light grains taken out. It is the base of budgerigar, canary and finch mixes, and of the wild-bird mixes sold in Europe and North America.',
      'Pet-bird buyers work to a tighter standard than feed mills: purity of 99% or better, dust under half a percent, and no treated or insect-damaged seed. Many also ask for the seed to be heat treated so it cannot germinate in the garden where a feeder spills it.',
    ],
    faqs: [
      q('What purity do you supply bird millet at?', 'Standard is 99% minimum with dust under 0.5%. Pet-food packers often specify 99.5% or 99.9%; we clean to the figure you name.'),
      q('Can the seed be supplied non-germinating?', 'Yes. Heat treatment that stops germination is available for markets that require it, and the treatment is stated on the certificate.'),
      q('Which millets are used in bird mixes?', 'White proso (the bulk of most mixes), foxtail or Italian millet, and red and grey panicum. Each is sold separately so you can blend to your own recipe.'),
      q('How is it packed for pet-food lines?', '25 or 50 kg PP bags as standard, and retail packs or private-label bags for packers who want them filled in India.'),
    ],
  },
  'canary-seed': {
    overview: [
      'Canary seed is the shiny, straw-coloured seed of Phalaris canariensis and the single most important ingredient of canary and finch mixes. India supplies it cleaned and polished to pet-bird standard, alongside Canada and Argentina.',
      'Buyers judge it on purity, brightness, moisture and dust. European pet-food packers usually buy at 99.9% purity: the seed goes over gravity tables and indented cylinders until other seeds, hulls and dust are gone, because a dusty mix irritates a caged bird\u2019s airway.',
    ],
    faqs: [
      q('What purity is export canary seed?', 'Pet-bird grade is 99% minimum, and European packers commonly ask for 99.9%. Tell us the figure and the dust limit; both are cleaned to order and stated on the certificate.'),
      q('Is it hairless or glabrous seed?', 'Indian canary seed is the ordinary commercial type. Glabrous (hairless) varieties bred for food use in Canada are a different seed and we do not substitute one for the other.'),
      q('Can it be treated so it does not sprout?', 'Yes, heat treatment is available where the destination requires non-germinating seed.'),
      q('What moisture should it arrive at?', 'Not more than 12%. Drier seed keeps its shine and resists insects in a long voyage.'),
    ],
  },
  'bird-feed-mix': {
    overview: [
      'Bird feed mixes are blends of cleaned seeds made up to a recipe: canary seed, white and red millet, grey panicum, niger, sunflower, safflower, buckwheat, oats and rape. India supplies them for cage birds (canaries, budgerigars, finches, parakeets) and for garden and wild-bird feeders.',
      'The mix is defined by its recipe and by the cleanliness of the seeds in it, so each ingredient is cleaned to pet-bird standard before blending. We blend to your percentages, or supply the seeds separately for packers who blend at their own plant.',
    ],
    faqs: [
      q('Which customs line does a bird feed mix ship under?', 'A blended preparation for animal feeding usually goes under heading 2309 90, while a single seed ships under its own heading \u2014 canary seed 1008 30, millet 1008 29. The exact 8-digit line is confirmed with your customs broker, since it depends on the blend.'),
      q('Can you blend to my recipe?', 'Yes. Give the percentages and we blend and bag to them, with the mix declared on the label and the certificate.'),
      q('What are the common cage-bird recipes?', 'Canary mixes lean on canary seed with white millet and a little niger and rape; budgerigar mixes lean on white and red millet with canary seed; parakeet mixes add sunflower, safflower and buckwheat.'),
      q('Do you supply retail packs?', 'Yes, pouches or printed bags under your brand, alongside 25 and 50 kg bulk bags.'),
    ],
  },
  'feed-barley': {
    overview: [
      'Feed barley is bought for cattle, sheep and horse rations and for poultry in markets where it is cheaper than maize. India grows it in Rajasthan, Uttar Pradesh, Madhya Pradesh and Haryana as a rabi crop, harvested from March.',
      'It carries more protein and far more fibre than maize, which suits ruminants and horses and limits how much goes into a broiler ration. Mills buy it on test weight, moisture, broken grains and foreign matter; malting barley is a separate, stricter grade and is not what feed buyers pay for.',
    ],
    faqs: [
      q('What is the difference between feed and malting barley?', 'Malting barley is bought on germination, protein within a narrow band and grain size, at a premium. Feed barley is sold on energy and cleanliness, and may be any variety.'),
      q('How much barley can go into a ration?', 'Ruminant and horse rations take it freely; in poultry it is usually capped because of the fibre and beta-glucans, often with an enzyme added. Your nutritionist sets the figure.'),
      q('What moisture do you ship at?', 'Not more than 14%, and 12% on request for long storage.'),
      q('When is the crop available?', 'From March, after the rabi harvest, and from stock through the year.'),
    ],
  },
  'maize-grits': {
    overview: [
      'Maize grits are degermed maize milled into coarse, medium or fine particles. Feed and pet-food mills buy them as a clean, uniform energy source, and brewers and snack makers buy the same grades for food use.',
      'Because the germ is taken out, grits keep far better than whole-grain meal: the oil that goes rancid leaves with the germ. Buyers specify particle size, fat, moisture and aflatoxin.',
    ],
    faqs: [
      q('What particle sizes are available?', 'Coarse, medium and fine, milled and sieved to the mesh range in your contract.'),
      q('Why is the fat content low?', 'The germ, which holds most of the oil, is separated during dry milling. Fat of not more than 1% is what keeps grits stable in storage.'),
      q('Are these food grade or feed grade?', 'Both grades are milled from the same crop. Say which you need: food-grade lots are run on food lines with the matching certification, feed-grade lots are labelled for animal feed use only.'),
      q('How long do maize grits keep?', 'About 9 months in a cool, dry store in a sealed bag. Whole-grain maize meal keeps less, because of the germ.'),
    ],
  },
  buckwheat: {
    overview: [
      'Buckwheat, kuttu in India, is not a cereal at all but the seed of a flowering plant related to rhubarb. India grows it in the Himalayan states and in Madhya Pradesh, and it is used two ways: as a bird-feed and pet-food ingredient, and as gluten-free human food milled into kuttu ka atta for fasting days.',
      'Bird-feed buyers take the whole triangular seed; food buyers take hulled groats or flour. Both are sold on purity, moisture and foreign matter, and the food grade is cleaned to a tighter standard.',
    ],
    faqs: [
      q('Is buckwheat gluten free?', 'Yes. It is not a wheat and carries no gluten, which is why kuttu flour is eaten during Indian fasts and sold as a gluten-free flour abroad. Lots for coeliac markets must be handled on dedicated lines; say so when you order.'),
      q('What forms do you supply?', 'Whole seed for bird feed and pet food, hulled groats for food use, and flour on request.'),
      q('Which birds eat buckwheat?', 'It is used in parakeet, pigeon and wild-bird mixes, usually as a small part of the blend.'),
      q('What moisture should it be at?', 'Not more than 12%, and lower where the seed is stored long or shipped to a humid port.'),
    ],
  },
  'grey-millet': {
    overview: [
      'Grey millet, sold in the bird trade as grey panicum or grey striped millet, is a proso millet with a dull grey seed coat. It is a standard ingredient of canary, finch and wild-bird mixes and is bought almost entirely by pet-food packers.',
      'As with the other bird seeds, the grade is in the cleaning: purity, dust, insect damage and moisture. The seed is cleaned on gravity tables and indented cylinders until other seeds and light grains are out.',
    ],
    faqs: [
      q('What is the difference between grey, white and red millet?', 'They are proso millet seeds of different colours. Mixes use them together for texture and appearance; birds take them equally well. Grey and red are usually a smaller part of a mix than white.'),
      q('What purity do you clean to?', '99% minimum as standard, and 99.5% or more where your pack calls for it.'),
      q('Can it be supplied non-germinating?', 'Yes, heat treated where the destination requires it.'),
      q('How is it packed?', '25 or 50 kg PP bags, or retail packs under your brand.'),
    ],
  },
  'red-millet': {
    overview: [
      'Red millet is the red-brown seeded proso millet used in cage-bird and wild-bird mixes. It gives a mix colour and texture, and in India it comes from the same growing belt as the white and grey types.',
      'It is sold to pet-bird standard: cleaned for purity and dust, dried to 12% moisture or less, and free of insect damage and treated seed.',
    ],
    faqs: [
      q('Do birds prefer red or white millet?', 'Most cage birds take white proso first, so red millet is usually a supporting part of a mix rather than its base. Wild-bird mixes use it more freely.'),
      q('What purity and dust limits apply?', 'Purity 99% minimum, dust under 0.5%, tightened to your specification.'),
      q('Can it be shipped on the ear?', 'Spray or ear millet is a separate item sold by the bunch; this page is the loose, cleaned seed.'),
      q('What moisture do you ship at?', 'Not more than 12%.'),
    ],
  },
  'soybean-meal': {
    overview: [
      'Soybean meal is what is left when oil is taken out of the bean, and it is the protein backbone of poultry, dairy and aquaculture rations worldwide. Indian meal is de-oiled in solvent plants in Madhya Pradesh, Maharashtra and Rajasthan and sold as meal or pellets.',
      'Indian soybean meal sells on one thing other origins cannot match: India has approved no genetically modified soybean for cultivation, so the meal is non-GM, which is why European, Iranian and Far Eastern buyers pay a premium for it. Beyond protein and fibre, mills check urease activity, which shows whether the meal was toasted enough to destroy the trypsin inhibitors in raw soya.',
    ],
    faqs: [
      q('Is Indian soybean meal non-GM?', 'Yes. No genetically modified soybean is approved for commercial cultivation in India, so Indian-origin meal is non-GM, and a declaration and identity-preserved paperwork can be issued with the shipment.'),
      q('What protein do you supply?', 'Usually 46% to 48% minimum on an as-is basis. High-protein, low-fibre meal is available where your ration needs it; name the figure and the fibre limit together, since the two move against each other.'),
      q('What is urease activity and why is it on the certificate?', 'It measures whether the meal was heated enough. Raw soya holds trypsin inhibitors that stop an animal digesting protein; correct toasting destroys them. A rise of about 0.05 to 0.30 pH units shows meal that is neither raw nor over-toasted \u2014 over-toasting burns the lysine.'),
      q('Meal or pellets?', 'Both. Pellets flow and ship better and raise the weight a container holds; meal is easier to blend in a small mill.'),
      q('Do you supply organic soybean meal?', 'Yes, against an organic certificate for the lot, subject to availability; organic meal is a separate and much smaller crop.'),
    ],
  },
  'de-oiled-rice-bran': {
    overview: [
      'De-oiled rice bran, DORB, is the bran left after rice-bran oil is extracted. It is a mid-protein, high-fibre energy ingredient used in cattle, poultry and fish feed and in compound feed blends across Asia.',
      'India was closed to this trade for two years: exports were prohibited from July 2023 and the prohibition ran to 30 September 2025. DGFT Notification No. 37/2025-26 of 3 October 2025 moved de-oiled rice bran back to free export, which is why it is offered here again. Buyers specify protein, fibre, moisture and silica \u2014 silica from the husk is the figure that separates good bran from poor.',
    ],
    faqs: [
      q('Can de-oiled rice bran be exported from India now?', 'Yes. The prohibition that ran from July 2023 to 30 September 2025 was lifted by DGFT Notification No. 37/2025-26 of 3 October 2025, which changed the policy for de-oiled rice bran from prohibited to free. Raw and boiled rice bran are a separate line and are still restricted.'),
      q('What silica or sand level should I expect?', 'Not more than 3% as standard. Silica comes from husk carried into the bran at the mill; a high figure means poor separation and less feeding value.'),
      q('Meal or pellets?', 'Both. Pellets cut dust and freight cost; meal suits mills that blend it straight into a ration.'),
      q('What protein does DORB carry?', 'Usually 14% to 16% minimum, with 12% to 14% crude fibre. It is bought as an energy and fibre source, not as a protein concentrate.'),
      q('How long does it keep?', 'About 6 months. Even de-oiled bran holds a little oil and goes rancid in a warm store, so it should be used in the season it ships.'),
    ],
  },
  'groundnut-cake': {
    overview: [
      'Groundnut cake, also called peanut meal, is what remains after oil is pressed or extracted from groundnut kernels. It is a high-protein ingredient for cattle, poultry and aquaculture rations, and India \u2014 one of the world\u2019s largest groundnut growers \u2014 ships it from Gujarat, Andhra Pradesh and Tamil Nadu.',
      'Two grades move under this name and they are not the same thing. Expeller cake still holds 6% to 8% oil and about 40% to 45% protein; solvent-extracted meal holds almost no oil and 45% or more protein. Aflatoxin is the governing test on both, because groundnut is the crop most prone to it.',
    ],
    faqs: [
      q('Is this expeller cake or solvent-extracted meal?', 'Either, to your order. Expeller cake carries 6% to 8% residual oil and about 40% to 45% protein; solvent-extracted meal carries up to 2% oil and 45% or more protein. The oil figure changes the energy and the shelf life, so state which you are buying.'),
      q('What aflatoxin limit do you work to?', 'The limit in your market. The European Union allows a maximum of 0.02 mg/kg aflatoxin B1 in a feed material, and 0.005 mg/kg in complete feed for dairy animals. Groundnut is the crop most at risk, so every lot is sampled and tested before loading.'),
      q('Is it suitable for dairy cattle?', 'Yes, it is a traditional dairy protein in India, but dairy feed carries the tightest aflatoxin limit because the toxin passes into milk as aflatoxin M1. Buy it tested against the dairy figure.'),
      q('How long does groundnut cake keep?', 'Expeller cake about 4 months, because of the oil in it; solvent-extracted meal about 6 months in a dry store.'),
    ],
  },
  'corn-gluten-meal': {
    overview: [
      'Corn gluten meal is the protein fraction from maize wet milling, the process that also makes starch, germ and corn gluten feed. At around 60% protein it is one of the highest-protein plant ingredients in a feed mill, and its deep yellow colour comes from the xanthophyll pigments that give egg yolks and broiler skin their colour.',
      'It is bought by poultry and aquaculture feed mills, and by pet-food makers, on protein, fat, fibre and moisture. Corn gluten feed, a different product at around 20% protein, is often confused with it.',
    ],
    faqs: [
      q('What is the difference between corn gluten meal and corn gluten feed?', 'Meal is the concentrated protein fraction at about 60% protein and low fibre. Feed is the bran and steep-water fraction at about 18% to 22% protein and much higher fibre. They are priced and used quite differently.'),
      q('Why is corn gluten meal yellow?', 'Because the maize xanthophylls concentrate in it. Poultry mills use it to colour yolks and skin as well as for protein, and the colour is sometimes specified as a pigment figure.'),
      q('What protein do you supply?', '60% minimum as standard, with fat and fibre kept low. Tell us if your ration is built on a different figure.'),
      q('Is it used in pet food?', 'Yes, as a protein source in dry dog and cat food, and in aquaculture feed where the binding helps the pellet hold together.'),
    ],
  },
  'microfine-guar-meal': {
    overview: [
      'Microfine guar meal is guar meal ground to a fine, even powder for aquaculture and pet-food lines. It comes from the guar seed left over when guar gum is made from the endosperm: the germ and hull that remain are milled into feed meals.',
      'The fine grind matters in a shrimp or fish pellet, where a coarse particle weakens the binding and settles out of the water. Buyers specify protein, fibre, moisture and mesh.',
    ],
    faqs: [
      q('What is guar meal made from?', 'The guar seed\u2019s germ and hull, left after the endosperm is taken for guar gum. Nothing is added; it is a by-product of the gum industry, not a separate crop.'),
      q('Why buy a microfine grind?', 'Because aquaculture and pet-food pellets need an even particle. A fine, uniform mesh binds better in the pellet and does not separate in the mixer.'),
      q('What protein does it carry?', 'About 50% minimum. Guar meals run from roughly 35% to 58% protein depending on how much germ is in them, so always buy against a stated figure.'),
      q('Does it contain residual gum?', 'A little galactomannan always remains and gives the meal some viscosity. Where your process cannot tolerate it, ask for a toasted grade, which lowers it.'),
    ],
  },
  'roasted-guar-korma-meal': {
    overview: [
      'Guar korma is the germ fraction of the guar seed, the high-protein part left after guar gum is made. Roasting it raises the protein in the mix, darkens the colour and takes away the raw, beany note, which is why roasted korma is the grade aquaculture and poultry mills prefer.',
      'Published analyses put high-protein guar meal at about 55% to 56% crude protein and 7% crude fibre on a dry basis; trade specifications for roasted korma usually run from 50% to 58% protein with 4% to 8% fibre. Buy it against the figure on the contract, and check whether the number is as-is or on a dry basis.',
    ],
    faqs: [
      q('What is the difference between korma and churi?', 'Korma is the germ: high protein, low fibre. Churi is the hull: lower protein, much higher fibre. Korma is the aquaculture and poultry grade; churi goes into cattle rations.'),
      q('Why is it roasted?', 'Roasting lowers the residual gum and the anti-nutritional factors in the raw germ, and concentrates the protein. It also gives the meal a darker colour and a nuttier smell, which is how buyers tell it from the raw grade.'),
      q('What protein should I specify?', '50% to 58% is the working range. Name one figure and a fibre maximum together; protein rises as fibre falls, so the pair defines the grade.'),
      q('Is guar korma used in shrimp feed?', 'Yes, it is a standard protein ingredient in Indian and South-East Asian shrimp and fish feed, where its binding is useful as well as its protein.'),
    ],
  },
  'toasted-guar-korma-meal': {
    overview: [
      'Toasted guar korma is the same germ fraction of the guar seed, heat treated rather than roasted hard. Toasting takes the raw edge off the germ and lowers the residual gum while keeping the colour lighter than a roasted meal.',
      'It is bought by poultry and cattle-feed mills, and by aquaculture mills that want the viscosity down but the colour pale. Protein is usually specified at 50% minimum with fibre held low.',
    ],
    faqs: [
      q('How is toasted korma different from roasted korma?', 'Only in how far the heat is taken. Toasting is lighter: the colour stays pale and a little more gum remains. Roasting goes further, darkens the meal and concentrates the protein.'),
      q('What protein and fibre do you supply?', '50% protein minimum with fibre usually 4% to 8%. Both go on the contract, since the grade is defined by the pair.'),
      q('Can it be ground to a fine mesh?', 'Yes, microfine grinding is available for aquaculture pellets.'),
      q('Where does the guar come from?', 'Rajasthan, Haryana and Gujarat, which together grow most of the world\u2019s guar. The meal is a by-product of gum splitting in the same belt.'),
    ],
  },
  'guar-churi-meal': {
    overview: [
      'Guar churi is the hull, or husk, fraction of the guar seed left when guar gum is made. It carries less protein than korma and a great deal more fibre, which is exactly what a cattle or buffalo ration wants: fibre with some protein and the residual gum that helps a feed hold water.',
      'Published analyses put ordinary guar meal at about 42% crude protein and 12.7% crude fibre on a dry basis, and trade churi at roughly 35% to 40% protein with 13% to 16% fibre. It is bought mainly by dairy and cattle-feed mills in India, the Gulf and South-East Asia.',
    ],
    faqs: [
      q('Is churi the same as guar meal?', 'Churi is one of the two fractions sold as guar meal. It is the hull: around 35% to 40% protein and 13% to 16% fibre. Korma, the germ fraction, is the high-protein one.'),
      q('Which animals is churi fed to?', 'Mainly cattle and buffalo, where the fibre and the residual gum suit the rumen. It is used sparingly in poultry because of the fibre.'),
      q('Does churi swell in water?', 'Yes, the gum left in the hull takes up water, which is why it binds a wet ration. Mills allow for that when they mix.'),
      q('What moisture and protein do you ship at?', 'Moisture not more than 12%, protein 35% minimum as standard; both can be tightened against your contract.'),
    ],
  },
  'cassia-tora-meal': {
    overview: [
      'Cassia tora meal is the by-product of cassia gum: when cassia tora seed is split and the endosperm taken for the gum, the germ and husk that remain are milled into a feed meal. India is the main source, from the forest belts of Madhya Pradesh, Chhattisgarh and Odisha where the plant grows wild.',
      'It is a mid-protein, high-fibre meal used in cattle feed and, in some markets, in poultry rations at low inclusion. Because the seed is collected wild rather than farmed, lots vary more than a crop meal does, so the analysis is agreed lot by lot.',
    ],
    faqs: [
      q('What is cassia tora meal made from?', 'The germ and husk of cassia tora seed, left after the endosperm is separated for cassia gum. It is a by-product of the gum industry.'),
      q('What protein does it carry?', 'Usually 18% minimum, with high fibre. Lots vary because the seed is wild-collected, so the certificate of analysis for the actual lot is what you buy against.'),
      q('How much can go into a ration?', 'It is normally a small part of a cattle ration; nutritionists cap it because of the fibre and the anthraquinones natural to the plant. Your nutritionist sets the figure for your market.'),
      q('Is the seed farmed or collected?', 'Collected from wild and forest growth, which is why availability follows the monsoon and supply is seasonal.'),
    ],
  },
};
