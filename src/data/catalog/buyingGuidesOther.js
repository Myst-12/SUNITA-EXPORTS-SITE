// "How it compares" guides for feed, seeds, coconut, coffee, raisins, jaggery, gums and herbs. Facts repeat the product pages.
// Harvest months for soybean, groundnut, niger, safflower, sunflower and bajra: Agriculture Ministry crop calendar. No `season`
// means no source was found: do not add months from memory.
// Mustard oil: FDA Import Alert 26-04.
import { g } from './buyingGuidesMore';

// Harvest and drying months of onion and garlic, shared by every cut.
const ONION_SEASON = [['Drying season', 'February–June around Mahuva, Gujarat; the rest of the year from stored flakes.'], ['Best time to book', 'March–June, when the new season has its lightest colour.']];
const RED_SEASON = [['Raw onion', 'Comes in most of the year; the largest harvest is March–May.'], ['Best time to book', 'April–June, for fresh colour and the widest choice.']];
const GARLIC_SEASON = [['Drying season', 'March–July, after the February–April garlic harvest; the rest of the year from stored flakes.'], ['Best time to book', 'April–July for new-season colour and smell.']];

export const OTHER_GUIDES = {
  // ── Guar meals and protein feeds ──
  'roasted-guar-korma-meal': g(
    [
      ['Roasted guar korma (this page)', 'Guar protein meal, roasted; at least 55% protein.', 'Rations that need the most protein.'],
      ['Toasted guar korma', 'Heat-treated; at least 50% protein.', 'Cattle and poultry at a lower protein spec.', 'toasted-guar-korma-meal'],
      ['Guar churi', 'Husk and germ; at least 35% protein.', 'Cattle feed.', 'guar-churi-meal'],
      ['Soybean meal', '46–48% protein.', 'The usual benchmark to compare against.', 'soybean-meal'],
    ],
    null,
    ['Tested protein.', 'Even roasting, with no burnt lots.', 'Fibre, up to 12%.', 'Guar seed prices.'],
  ),
  'toasted-guar-korma-meal': g(
    [
      ['Toasted guar korma (this page)', 'Heat-treated guar meal; at least 50% protein.', 'Livestock and poultry rations.'],
      ['Roasted guar korma', 'At least 55% protein.', 'Higher-protein rations.', 'roasted-guar-korma-meal'],
      ['Microfine guar meal', 'Finely ground; at least 50% protein.', 'Aqua feed and fine mash.', 'microfine-guar-meal'],
    ],
    null,
    ['Tested protein.', 'Moisture and fibre.', 'Bulk or 50 kg bags.'],
  ),
  'microfine-guar-meal': g(
    [
      ['Microfine guar meal (this page)', 'Fine powder; at least 50% protein.', 'Pelleted, aqua and calf feed.'],
      ['Toasted guar korma', 'Coarser meal, same protein minimum.', 'Cattle and poultry mash.', 'toasted-guar-korma-meal'],
      ['Guar churi', 'At least 35% protein.', 'Low-cost cattle feed.', 'guar-churi-meal'],
    ],
    null,
    ['Fineness.', 'Tested protein.', 'Dust control and bag type.'],
  ),
  'guar-churi-meal': g(
    [
      ['Guar churi (this page)', 'Husk and germ of guar seed; at least 35% protein.', 'Cattle feed on a budget.'],
      ['Guar korma', 'At least 50–55% protein.', 'Poultry and dairy.', 'roasted-guar-korma-meal'],
      ['De-oiled rice bran', 'At least 14% protein.', 'Filler and energy.', 'de-oiled-rice-bran'],
    ],
    null,
    ['Protein and fibre.', 'Moisture.', 'Share of korma mixed in, if any.'],
  ),
  'soybean-meal': g(
    [
      ['Indian soybean meal (this page)', 'De-oiled, non-GM; 46–48% protein.', 'Poultry, aqua and cattle feed.'],
      ['Corn gluten meal', 'At least 60% protein.', 'Raising protein in small doses.', 'corn-gluten-meal'],
      ['Groundnut cake', 'At least 45% protein.', 'Cattle and poultry; watch aflatoxin.', 'groundnut-cake'],
      ['Guar korma', 'At least 50–55% protein.', 'Part replacement for soy.', 'roasted-guar-korma-meal'],
    ],
    [['Soybean harvest', 'Late September to October.'], ['Meal supply', 'From oil mills after crushing.']],
    ['Protein, 46% or 48%.', 'Urease activity, which shows correct toasting.', 'Non-GM paperwork.', 'Meal or pellets; bulk or bags.'],
  ),
  'corn-gluten-meal': g(
    [
      ['Corn gluten meal (this page)', 'From maize wet milling; at least 60% protein.', 'Poultry, aqua and pet food.'],
      ['Soybean meal', '46–48% protein.', 'The main protein of a ration.', 'soybean-meal'],
      ['Feed maize', 'Whole grain; energy, not protein.', 'The base of poultry feed.', 'feed-maize'],
    ],
    null,
    ['Protein.', 'Colour, for egg and broiler buyers.', 'Moisture.'],
  ),
  'groundnut-cake': g(
    [
      ['Groundnut cake (this page)', 'Expeller cake or meal; at least 45% protein.', 'Cattle and poultry feed.'],
      ['Cottonseed meal', 'At least 38% protein.', 'Dairy cattle.', 'cottonseed-meal'],
      ['Soybean meal', '46–48% protein.', 'Poultry.', 'soybean-meal'],
    ],
    null,
    ['Aflatoxin limit in your country.', 'Oil left in the cake.', 'Protein and fibre.'],
  ),
  'cassia-tora-meal': g(
    [
      ['Cassia tora meal (this page)', 'Meal, splits or powder; at least 18% protein.', 'Feed and industrial use.'],
      ['Guar churi', 'At least 35% protein.', 'Higher-protein cattle feed.', 'guar-churi-meal'],
      ['Guar gum', 'Food and industrial thickener.', 'Buyers who need viscosity.', 'guar-gum'],
    ],
    null,
    ['Meal, split or powder.', 'Protein and fibre.', 'Moisture and cleanliness.'],
  ),
  'de-oiled-rice-bran': g(
    [
      ['De-oiled rice bran (this page)', 'Meal or pellets; at least 14% protein.', 'Cattle and poultry feed.'],
      ['Rice bran', 'Raw, with 14–18% oil.', 'Oil mills.', 'rice-bran'],
      ['Wheat bran', '14–16% protein.', 'Dairy feed and food.', 'wheat-bran'],
    ],
    null,
    ['Protein and fibre.', 'Sand and silica.', 'Pellets load heavier than loose meal.'],
  ),
  // ── Feed grains and bird seed ──
  'feed-maize': g(
    [
      ['Feed maize (this page)', 'Whole grain; at least 7.5% protein.', 'Poultry and cattle feed mills.'],
      ['Feed sorghum', 'Lower-cost energy grain.', 'Part replacement for maize.', 'feed-sorghum'],
      ['Feed millet', 'Bajra grain.', 'Poultry feed.', 'feed-millet'],
      ['Feed barley', 'Whole grain.', 'Cattle feed and malting.', 'feed-barley'],
    ],
    [['Harvest', 'September–October for the monsoon crop; India also grows a winter crop.']],
    ['Moisture at loading.', 'Aflatoxin limit.', 'Broken and damaged grain.', 'Bulk vessel, container or bags.'],
  ),
  'feed-sorghum': g(
    [
      ['Feed sorghum (this page)', 'Jowar from Maharashtra, Karnataka and Telangana.', 'Low-cost energy for livestock.'],
      ['Feed maize', 'Higher demand and price.', 'Poultry feed base.', 'feed-maize'],
      ['Jowar flour', 'Food grade, milled.', 'Bhakri.', 'jowar-flour'],
    ],
    null,
    ['Tannin, for poultry buyers.', 'Moisture.', 'Damaged and mouldy grain.'],
  ),
  'feed-millet': g(
    [
      ['Feed millet (this page)', 'Bajra from Rajasthan, Gujarat and Uttar Pradesh.', 'Poultry and cattle feed.'],
      ['Bird feed millet', 'Cleaned to a higher purity.', 'Bird-food packers.', 'bird-feed-millet'],
      ['Feed maize', 'The usual energy grain.', 'Poultry feed.', 'feed-maize'],
    ],
    [['Harvest', 'September–November for the main monsoon crop.']],
    ['Moisture.', 'Damaged and discoloured grain.', 'Cleaning level.'],
  ),
  'feed-barley': g(
    [
      ['Barley (this page)', 'From Rajasthan, Uttar Pradesh and Madhya Pradesh.', 'Livestock feed and malting.'],
      ['Feed maize', 'More energy.', 'Poultry.', 'feed-maize'],
      ['Indian wheat', 'Milling grain.', 'Flour mills.', 'indian-wheat'],
    ],
    null,
    ['Feed or malting grade.', 'Test weight.', 'Germination, for maltsters.'],
  ),
  'maize-grits': g(
    [
      ['Maize grits (this page)', 'Cracked, degermed maize: coarse, medium or fine.', 'Brewing and extruded snacks.'],
      ['Corn flour', 'Milled fine.', 'Roti and baking.', 'corn-flour'],
      ['100% broken rice', 'Rice pieces.', 'Another brewing starch.', '100-broken-rice'],
    ],
    null,
    ['Particle size range.', 'Fat content: brewers want it low.', 'Moisture.'],
  ),
  'canary-seed': g(
    [
      ['Canary seed (this page)', 'Slim, shiny whole seed.', 'Canary and finch mixes.'],
      ['Red millet', 'Small, red.', 'Colour in a mix.', 'red-millet'],
      ['Niger seed', 'Small, black and oily.', 'Finch feeders.', 'niger-seeds'],
      ['Bird feed mix', 'Blended to your recipe.', 'Buyers who want one ready bag.', 'bird-feed-mix'],
    ],
    null,
    ['Purity and dust.', 'Moisture.', 'Origin: confirm where the lot was grown.', 'Bulk bags or retail packs.'],
  ),
  'bird-feed-millet': g(
    [
      ['Bird feed millet (this page)', 'Millet cleaned to a high purity.', 'Wild-bird and pet-bird mixes.'],
      ['Red millet', 'Red-skinned.', 'Colour in mixes.', 'red-millet'],
      ['Grey millet', 'Grey whole grain.', 'Low-cost base.', 'grey-millet'],
      ['Canary seed', 'Slim seed.', 'Canaries and finches.', 'canary-seed'],
    ],
    null,
    ['Purity and dust.', 'Seed colour.', 'Weed-seed limits in your country.'],
  ),
  'red-millet': g(
    [
      ['Red millet (this page)', 'Small, red-skinned.', 'Pet-bird and wild-bird mixes.'],
      ['Grey millet', 'Paler and plainer.', 'Mix base.', 'grey-millet'],
      ['Canary seed', 'Slim seed.', 'Canary mixes.', 'canary-seed'],
    ],
    null,
    ['Purity.', 'Dust.', 'Evenness of the red colour.'],
  ),
  'grey-millet': g(
    [
      ['Grey millet (this page)', 'Cleaned whole grain.', 'Bird feed and some food uses.'],
      ['Red millet', 'Red skin.', 'Coloured mixes.', 'red-millet'],
      ['Bajra flour', 'The food form of pearl millet.', 'Rotla.', 'bajra-flour'],
    ],
    null,
    ['Food or bird-feed cleaning.', 'Colour.', 'Moisture.'],
  ),
  'bird-feed-mix': g(
    [
      ['Bird feed mix (this page)', 'Millets, canary seed, sunflower, niger and others.', 'Brands without a mixing line.'],
      ['Canary seed', 'Single seed.', 'Packers who blend.', 'canary-seed'],
      ['Sunflower seeds', 'Black or striped.', 'Large-bird mixes.', 'sunflower-seeds'],
      ['Niger seeds', 'Small, black.', 'Finches.', 'niger-seeds'],
    ],
    null,
    ['The recipe you choose.', 'Retail bag printing.', 'Plant-health rules in your country.'],
  ),
  buckwheat: g(
    [
      ['Buckwheat (this page)', 'Kuttu: whole grain or groats.', 'Fasting food, noodles and health food.'],
      ['Amaranth', 'Tiny grain.', 'Popped or milled.', 'amaranth-seeds'],
      ['White quinoa', 'Washed grain.', 'Salads and bowls.', 'white-quinoa'],
    ],
    null,
    ['Whole or hulled groats.', 'Purity and stones.', 'Gluten test, for gluten-free labels.'],
  ),
  // ── Oilseeds ──
  'raw-groundnuts': g(
    [
      ['Groundnuts (this page)', 'Bold or Java kernels by count, or in shell.', 'Snacks, peanut butter and confectionery.'],
      ['Groundnut cake', 'What is left after oil pressing.', 'Feed mills.', 'groundnut-cake'],
      ['Hulled sesame', 'A seed, also a listed allergen.', 'Bakery and bars.', 'hulled-white-sesame'],
      ['Java peanuts', 'Small, round, pink kernels.', 'Coated nuts, sweets and peanut butter.', 'java-peanuts'],
      ['Bold peanuts', 'Large, long, reddish kernels.', 'Salted whole nuts.', 'bold-peanuts'],
      ['Blanched peanuts', 'Red skin removed, whole or split.', 'Peanut butter, sauces and coated nuts.', 'blanched-peanuts'],
    ],
    [['Harvest', 'September–November for the monsoon crop.']],
    ['Bold or Java type, and count per ounce.', 'Aflatoxin limit: the EU is strict.', 'Moisture.', 'Blanched or with skin.'],
  ),
  soybeans: g(
    [
      ['Soybeans (this page)', 'Non-GM; at least 35% protein and 18% oil.', 'Food makers and crushers.'],
      ['Soybean meal', 'De-oiled; 46–48% protein.', 'Feed mills.', 'soybean-meal'],
      ['Kabuli chickpeas', 'A pulse, lower in oil.', 'Hummus and cans.', 'kabuli-chickpeas'],
    ],
    [['Harvest', 'Late September to October.']],
    ['Food grade or crushing grade.', 'Protein and oil.', 'Non-GM certificate.', 'Moisture and split beans.'],
  ),
  'sunflower-seeds': g(
    [
      ['Sunflower seeds (this page)', 'Black or striped in shell, or kernels.', 'Snacks, bakery and bird food.'],
      ['Safflower seeds', 'White, at least 30% oil.', 'Oil and bird food.', 'safflower-seeds'],
      ['Flax seeds', 'Brown, at least 38% oil.', 'Bakery and cereals.', 'flax-seeds'],
    ],
    [['Harvest', 'September–November for the monsoon crop and January for the winter crop.']],
    ['Kernel or in shell.', 'Seed size, for snack buyers.', 'Oil content, for crushers.'],
  ),
  'safflower-seeds': g(
    [
      ['Safflower seeds (this page)', 'From Maharashtra and Karnataka; at least 30% oil.', 'Oil pressing and bird food.'],
      ['Sunflower seeds', 'Larger.', 'Snacks and mixes.', 'sunflower-seeds'],
      ['Niger seeds', 'Small and black.', 'Finch feed.', 'niger-seeds'],
    ],
    [['Harvest', 'February–March.']],
    ['Oil content.', 'Purity, for bird-food buyers.', 'Whiteness.'],
  ),
  'niger-seeds': g(
    [
      ['Niger seeds (this page)', 'Small black oilseed from Madhya Pradesh, Odisha and Maharashtra.', 'Finch feeders in Europe and North America.'],
      ['Canary seed', 'Slim, pale seed.', 'Canary mixes.', 'canary-seed'],
      ['Black sesame', 'Food seed, not bird food.', 'Toppings and paste.', 'black-sesame'],
    ],
    [['Harvest', 'October–December, by sowing date.']],
    ['Purity, often 99% or more for feeders.', 'Heat treatment against weed seeds, if your country asks for it.', 'Moisture.'],
  ),
  'flax-seeds': g(
    [
      ['Flax seeds (this page)', 'Alsi: whole, roasted or milled; at least 38% oil.', 'Bakery, cereals and oil.'],
      ['Chia seeds', 'Smaller; used whole, no milling needed.', 'Puddings, bars and drinks.', 'chia-seeds'],
      ['Garden cress seeds', 'Small, red; swell in water.', 'Drinks and sweets.', 'garden-cress-seeds'],
      ['Basil seeds', 'Swell in water.', 'Falooda and drinks.', 'basil-seeds'],
      ['Flaxseed powder', 'Whole seed, milled.', 'Baking mixes and smoothies.', 'flaxseed-powder'],
    ],
    [['Sowing', 'October–November.'], ['Harvest', 'February–March.']],
    ['Whole, roasted or milled: milled flax has a shorter shelf life.', 'Purity.', 'Oil content, for pressers.', 'Hydrogen cyanide test, for the EU.'],
  ),
  'cottonseed-meal': g(
    [
      ['Cottonseed meal (this page)', 'Meal or cake; at least 38% protein.', 'Dairy and beef cattle.'],
      ['Mustard meal', 'De-oiled meal or cake.', 'Cattle feed and fertiliser.', 'mustard-meal'],
      ['Soybean meal', '46–48% protein.', 'Poultry too.', 'soybean-meal'],
    ],
    [['Crushing season', 'About November–April, after the cotton harvest.']],
    ['Protein and fibre: hulls lower the protein.', 'Free gossypol limit, for non-cattle feed.', 'Oil left in the cake.', 'Aflatoxin limit of your market.'],
  ),
  'mustard-meal': g(
    [
      ['Mustard meal (this page)', 'De-oiled meal or oil cake.', 'Feed and organic fertiliser.'],
      ['Cottonseed meal', 'At least 38% protein.', 'Dairy cattle.', 'cottonseed-meal'],
      ['Mustard powder', 'Food grade.', 'Sauces and pickles.', 'mustard-powder'],
    ],
    [['Seed harvest', 'February–March; crushing is busiest from March.']],
    ['De-oiled meal or expeller cake.', 'Protein.', 'Feed or fertiliser use.', 'Oil (about 1%) and sand and silica (2.5% or less).', 'Glucosinolates, which limit the share in poultry and pig feed.'],
  ),
  'other-oilseed-meals': g(
    [
      ['Other oilseed meals (this page)', 'Groundnut, sesame, sunflower and more.', 'Mills that blend by price.'],
      ['Soybean meal', 'The benchmark protein meal.', 'Fixed poultry rations.', 'soybean-meal'],
      ['Groundnut cake', 'At least 45% protein.', 'Cattle and poultry.', 'groundnut-cake'],
    ],
    [['After the monsoon crop', 'Groundnut, sesame and niger are crushed from about November.'], ['After the winter crop', 'Safflower and linseed are crushed from about March.']],
    ['Protein of the meal you name.', 'Oil and fibre.', 'Lot size: some meals come in part loads.', 'Aflatoxin, above all in groundnut meal.'],
  ),
  // ── Seeds and nuts added in the batch 5 audit ──
  'java-peanuts': g(
    [
      ['Java peanuts (this page)', 'Small, round, light-pink kernels.', 'Coated nuts, sweets and peanut butter.'],
      ['Bold peanuts', 'Larger, longer, reddish.', 'Whole salted nuts.', 'bold-peanuts'],
      ['Blanched peanuts', 'Skin removed.', 'Peanut butter and sauces.', 'blanched-peanuts'],
      ['Roasted peanuts', 'Ready to eat.', 'Snack packs.', 'roasted-peanuts'],
    ],
    [['Main crop', 'Dug September–November, about three-quarters of the year’s supply.'], ['Summer crop', 'April–June.'], ['Best time to book', 'November–January, when new-crop kernels are dry and plentiful.']],
    ['Count per ounce, on the lot and not only on the offer.', 'Aflatoxin limit of your market.', 'Moisture of 7% or less.', 'Splits, shrivelled and sprouted kernels.'],
  ),
  'bold-peanuts': g(
    [
      ['Bold peanuts (this page)', 'Large, long, red-skinned kernels.', 'Salted whole nuts, mixes and chocolate.'],
      ['Java peanuts', 'Small, round, pink.', 'Coated nuts and sweets.', 'java-peanuts'],
      ['Blanched peanuts', 'Skin removed.', 'Peanut butter and sauces.', 'blanched-peanuts'],
      ['Raw groundnuts', 'Both types, and in shell.', 'Buyers comparing types.', 'raw-groundnuts'],
    ],
    [['Main crop', 'Dug September–November, about three-quarters of the year’s supply.'], ['Summer crop', 'April–June.'], ['Best time to book', 'November–January, when new-crop kernels are dry and plentiful.']],
    ['Count per ounce: a lower number is a larger nut.', 'Aflatoxin limit of your market.', 'Share of splits and broken kernels.', 'Taste: roast a sample before a large order.'],
  ),
  'blanched-peanuts': g(
    [
      ['Blanched peanuts (this page)', 'Raw, skinless, whole or split.', 'Peanut butter, coated nuts and sauces.'],
      ['Java peanuts', 'Raw, with skin.', 'Buyers who blanch themselves.', 'java-peanuts'],
      ['Roasted peanuts', 'Cooked, ready to eat.', 'Snacks.', 'roasted-peanuts'],
      ['Cashew kernels', 'A tree nut; creamy.', 'Premium mixes and pastes.', 'cashew-kernels'],
    ],
    [['Main crop', 'Dug September–November, about three-quarters of the year’s supply.'], ['Summer crop', 'April–June.'], ['Best time to book', 'November–January, when new-crop kernels are dry and plentiful.']],
    ['Whole or split.', 'Skins and hearts left in the lot.', 'Aflatoxin limit of your market.', 'Vacuum packing, because the bare kernel turns stale faster.'],
  ),
  'roasted-peanuts': g(
    [
      ['Roasted peanuts (this page)', 'Dry- or oil-roasted, plain or flavoured.', 'Retail snacks and catering.'],
      ['Blanched peanuts', 'Raw, skinless.', 'Factories that roast.', 'blanched-peanuts'],
      ['Roasted chana', 'A pulse; lower in fat.', 'Nut-free style snacks.', 'roasted-chana'],
      ['Makhana', 'Light, popped seeds.', 'Low-weight snack packs.', 'makhana'],
    ],
    [['Raw nuts', 'New crop from October; roasting runs all year.'], ['Best time to order', 'Close to your sales date: roasted nuts lose freshness first.']],
    ['Roast shade, against a sealed sample.', 'Dry-roasted or fried, and the oil used.', 'Salt and flavour, with allergen wording.', 'Vacuum or nitrogen packing.', 'Shelf life left on arrival.'],
  ),
  'flaxseed-powder': g(
    [
      ['Flaxseed powder (this page)', 'Whole seed, milled with its oil.', 'Baking mixes, smoothies and cereals.'],
      ['Flax seeds', 'Whole; keep longer.', 'Seeded bread, pressing and own milling.', 'flax-seeds'],
      ['Psyllium husk powder', 'Thickens far more.', 'Gluten-free dough and fibre mixes.', 'psyllium-husk-powder'],
      ['Chia seeds', 'Used whole; no milling needed.', 'Puddings and drinks.', 'chia-seeds'],
    ],
    [['Seed harvest', 'February–March. Powder is milled to order, close to shipment.']],
    ['Milling date.', 'Smell and taste: fresh flax is nutty, not bitter or fishy.', 'Fineness.', 'Sealed, dark packing.', 'Hydrogen cyanide test, for the EU.'],
  ),
  'roasted-sesame-seeds': g(
    [
      ['Roasted hulled white', 'Light, golden and even.', 'Buns, sushi and salads.'],
      ['Roasted natural', 'Skin on; stronger taste.', 'Seasoning blends and snacks.'],
      ['Roasted black', 'Dark and nutty.', 'Japanese and Korean seasoning.'],
      ['Hulled white sesame', 'Raw.', 'Baking and tahini.', 'hulled-white-sesame'],
      ['Black sesame', 'Raw, unhulled.', 'Pastes and own roasting.', 'black-sesame'],
    ],
    [['Raw seed', 'New crop from October and again from May; roasting runs all year.']],
    ['Roast shade, against a sealed sample.', 'Moisture of 5% or less.', 'Salmonella test after roasting.', 'Sesame allergen statement on the label.'],
  ),
  'chia-seeds': g(
    [
      ['Chia seeds (this page)', 'Grey-black mix, or white.', 'Cereal, bars, puddings and bakery.'],
      ['Basil seeds (sabja)', 'Jet black; swell in minutes; always soaked.', 'Falooda and drinks.', 'basil-seeds'],
      ['Flax seeds', 'Larger, flat; best milled.', 'Bread and cereals.', 'flax-seeds'],
      ['Garden cress seeds', 'Small, reddish, peppery.', 'Laddoo and drinks.', 'garden-cress-seeds'],
    ],
    [['Sowing', 'October.'], ['Harvest', 'February–March.'], ['Best time to book', 'March–May, straight after arrivals.']],
    ['Purity, and brown unripe seed.', 'Swelling: soak a sample for 20 minutes.', 'Moisture of 11.5% or less, the Indian limit.', 'Country of origin, in writing.', 'Novel-food labelling, for the EU.'],
  ),
  'pumpkin-seeds': g(
    [
      ['Pumpkin seeds (this page)', 'Green kernels or in shell.', 'Bakery, granola and snacks.'],
      ['Sunflower seeds', 'Smaller, pale kernels; lower cost.', 'Bread and bird food.', 'sunflower-seeds'],
      ['Watermelon seeds', 'White kernels.', 'Gravies and Indian sweets.', 'watermelon-seeds'],
      ['Cashew kernels', 'A tree nut.', 'Premium mixes.', 'cashew-kernels'],
    ],
    null,
    ['Country of origin, in writing.', 'Shine-skin or GWS (grown without shell).', 'Share of broken kernels.', 'Fresh smell; oily or bitter kernels are old.', 'Aflatoxin and pesticide tests for your market.'],
  ),
  'watermelon-seeds': g(
    [
      ['Shelled kernels (magaz)', 'White and flat, 99% purity.', 'Gravies, sweets and thandai.'],
      ['Seeds in shell', 'Black or brown.', 'Roasted and salted snack.'],
      ['Pumpkin seeds', 'Green kernels.', 'Bakery and granola.', 'pumpkin-seeds'],
      ['Cashew kernels', 'Richer and dearer.', 'Premium gravies.', 'cashew-kernels'],
    ],
    null,
    ['Kernel or in shell.', 'White colour, with few brown or broken kernels.', 'Bitter taste, which shows old stock.', 'Moisture of 7% or less.'],
  ),
  'cashew-kernels': g(
    [
      ['W180 and W210', '170–180 and 200–210 kernels a pound.', 'Gift boxes and premium snacks.'],
      ['W240', '220–240 a pound.', 'Premium retail packs.'],
      ['W320', '300–320 a pound; the most traded grade.', 'Everyday retail and roasting.'],
      ['W450 and W500', '400–500 a pound.', 'Value packs, cooking and mixes.'],
      ['Splits, LWP, SWP and BB', 'Halves and pieces.', 'Sweets, gravies, bakery and ice cream.'],
      ['Blanched peanuts', 'A legume; much lower cost.', 'Pastes and coated nuts.', 'blanched-peanuts'],
    ],
    [['Indian raw-nut harvest', 'February–May. Shelling runs all year, also on imported raw nuts.']],
    ['Grade by count, with the share of broken kernels.', 'Country where the nut was grown.', 'Moisture of 5% or less.', 'Scorched, spotted or insect-damaged kernels.', 'Tin or vacuum pouch, and gas flushing.'],
  ),
  // ── Seeds and superfoods ──
  'basil-seeds': g(
    [
      ['Basil seeds (this page)', 'Sabja or tukmaria; 99% purity, Sortex-cleaned.', 'Falooda, drinks and desserts.'],
      ['Garden cress seeds', 'Reddish-brown; also form a gel.', 'Gulf and Indian traditional food.', 'garden-cress-seeds'],
      ['Psyllium husk', 'Swells far more, no crunch.', 'Fibre products and baking.', 'psyllium-husk'],
      ['Flax seeds', 'Larger; need milling.', 'Bakery.', 'flax-seeds'],
      ['Chia seeds', 'Grey, white and brown; also eaten dry.', 'Cereal, bars and puddings.', 'chia-seeds'],
    ],
    [['Harvest', 'About October–January.']],
    ['Swelling: soak a sample in water.', 'Black colour and purity.', 'Microbiology, for ready-to-drink makers.', 'Novel-food rules, for the EU.'],
  ),
  'garden-cress-seeds': g(
    [
      ['Garden cress seeds (this page)', 'Halim, aliv or asaliya: small, reddish-brown.', 'Laddoo, drinks and Gulf home cooking.'],
      ['Basil seeds', 'Black; milder taste.', 'Falooda.', 'basil-seeds'],
      ['Flax seeds', 'Brown, larger.', 'Bakery.', 'flax-seeds'],
    ],
    [['Harvest', 'February–March, from the winter crop.']],
    ['Purity.', 'Moisture.', 'Even colour.', 'Sand and dust.', 'Germination, for sprouting.'],
  ),
  'amaranth-seeds': g(
    [
      ['Amaranth (this page)', 'Rajgira: tiny, pale, gluten-free.', 'Popped grain, flour and fasting food.'],
      ['White quinoa', 'Larger; cooks like rice.', 'Salads and bowls.', 'white-quinoa'],
      ['Buckwheat', 'Three-sided grain.', 'Flour and noodles.', 'buckwheat'],
      ['Amaranth flour', 'Milled rajgira.', 'Fasting food and gluten-free baking.', 'rajgira-flour'],
    ],
    [['Winter crop', 'Sown October–November and harvested March–April in Gujarat and Rajasthan.'], ['Hill crop', 'Harvested in autumn in the Himalayan states.']],
    ['Purity: sand is hard to remove from tiny seed.', 'Popping quality.', 'Colour.', 'Moisture of 12% or less, the Indian limit.'],
  ),
  'white-quinoa': g(
    [
      ['White quinoa (this page)', 'Grown in India; washed to remove saponin.', 'Retail and food service.'],
      ['Red quinoa', 'Firmer and nuttier.', 'Salads.', 'red-quinoa'],
      ['Amaranth', 'Much smaller.', 'Popping and porridge.', 'amaranth-seeds'],
    ],
    [['Sowing', 'October–November.'], ['Harvest', 'February–March.'], ['Best time to book', 'March–May, straight after arrivals.']],
    ['Saponin left after washing.', 'Purity and stones.', 'Organic or conventional.', 'Moisture of 12% or less, the Indian limit.'],
  ),
  'red-quinoa': g(
    [
      ['Red quinoa (this page)', 'Firm, nutty; keeps its shape.', 'Salads and mixed-grain packs.'],
      ['White quinoa', 'Softer and milder.', 'Everyday use.', 'white-quinoa'],
      ['Brown rice', 'Lower-cost whole grain.', 'Bowls.', 'brown-rice'],
    ],
    [['Sowing', 'October–November.'], ['Harvest', 'February–March.'], ['Best time to book', 'March–May, straight after arrivals.']],
    ['Colour purity.', 'Saponin left after washing.', 'Smaller supply than white.', 'Gluten test, if your label says gluten-free.'],
  ),
  makhana: g(
    [
      ['Makhana (this page)', 'Popped fox nuts from north Bihar; 4, 5 or 6 suta and above.', 'Snacks, sweets and curries.'],
      ['Snacks and namkeen', 'Flavoured, ready-packed snacks.', 'Retail shelves.', 'snacks-namkeen'],
      ['Roasted chana', 'Denser and lower cost.', 'Protein snacks.', 'roasted-chana'],
    ],
    [['Harvest', 'About August–October, from the ponds of north Bihar.'], ['Best time to book', 'October–January, when fresh puffs are plentiful.']],
    ['Suta size.', 'White colour and few hard shells.', 'Raw or roasted.', 'Freight: puffs are light and fill the container first.', 'Moisture: soft puffs have taken up damp.'],
  ),
  'moringa-seeds': g(
    [
      ['Moringa seeds (this page)', 'In shell or as kernels.', 'Oil, planting and supplements.'],
      ['Moringa leaf powder', 'Milled dried leaf.', 'Food and supplements.', 'moringa-leaf-powder'],
      ['Mucuna seeds', 'A different medicinal seed.', 'Extraction.', 'mucuna-seeds'],
    ],
    [['Main pod season', 'About March–August in South India.']],
    ['In shell or kernel.', 'Germination, for planting.', 'Oil content, for pressing.', 'Age of the seed: germination falls within a year.'],
  ),
  'wheatgrass-powder': g(
    [
      ['Wheatgrass powder (this page)', 'Whole young shoots, dried and milled.', 'Capsules, tablets and green blends.'],
      ['Moringa leaf powder', 'From tree leaves; 20–28% protein.', 'Smoothies and food.', 'moringa-leaf-powder'],
      ['Spirulina', 'A blue-green alga, not a grass.', 'Tablets.'],
    ],
    [['Field crop', 'Cut in winter, about December–February. Indoor trays are cut all year.']],
    ['Green colour, which shows gentle drying.', 'Mesh.', 'Organic certificate, if your label claims it.', 'Microbiology and heavy-metal tests.'],
  ),
  // ── Coconut ──
  'desiccated-coconut': g(
    [
      ['Desiccated coconut (this page)', 'Dried, shredded; fine or medium; at least 60% fat for high-fat.', 'Bakery, sweets and chocolate.'],
      ['Dry copra', 'Whole dried kernel; at least 65% oil.', 'Oil mills and home cooking.', 'dry-copra'],
      ['Coconut jaggery', 'Sweetener from the flower sap.', 'Natural sweetener ranges.', 'coconut-jaggery'],
    ],
    [['Harvest', 'All year, so supply is steady in every month.']],
    ['High fat or low fat.', 'Fine or medium cut.', 'Whiteness and free fatty acid.', 'Salmonella and other microbiology tests.'],
  ),
  'dry-copra': g(
    [
      ['Dry copra (this page)', 'Edible ball copra or milling copra; at least 65% oil.', 'Cooking, sweets and oil mills.'],
      ['Desiccated coconut', 'Shredded and ready to use.', 'Bakeries.', 'desiccated-coconut'],
      ['Black sesame', 'Another oil-rich sweet ingredient.', 'Chikki and laddoo.', 'black-sesame'],
    ],
    [['Harvest', 'All year, so supply is steady in every month.']],
    ['Edible or milling grade.', 'Moisture: wet copra turns mouldy.', 'Colour and oil content.'],
  ),
  cocopeat: g(
    [
      ['Cocopeat (this page)', 'Pressed 5 kg blocks or grow bags.', 'Greenhouses and nurseries.'],
      ['Dry copra', 'From the kernel, not the husk.', 'Food and oil.', 'dry-copra'],
      ['Desiccated coconut', 'Food product.', 'Bakery.', 'desiccated-coconut'],
    ],
    null,
    ['EC: unwashed, washed or buffered.', 'Expansion per block.', 'Moisture and block weight.', 'Pallets or loose loading.'],
  ),
  // ── Coffee ──
  buckwheat: g(
    [
      ['Buckwheat (this page)', 'Triangular seed, 99% purity; whole, groats or flour.', 'Parakeet and wild-bird mixes, and gluten-free food.'],
      ['Canary seed', 'The base seed of canary and finch mixes.', 'Cage-bird packers.', 'canary-seed'],
      ['White bird millet', 'Proso millet, the bulk of most mixes.', 'Budgerigars and finches.', 'bird-feed-millet'],
      ['Bird feed mix', 'Blended to your recipe.', 'Packers who buy ready-mixed.', 'bird-feed-mix'],
    ],
    [['Harvest', 'September\u2013November in the Himalayan states; the Madhya Pradesh crop follows.'], ['Best time to book', 'October\u2013January, when the new crop is cleanest.']],
    ['Whole seed, groats or flour.', 'Purity and dust, if it goes into a bird mix.', 'A dedicated line, if you sell it as gluten free.', 'Moisture, for a long voyage.'],
  ),
  'instant-coffee': g(
    [
      ['Instant coffee (this page)', 'Spray-dried, agglomerated or freeze-dried; min 2.8% caffeine.', 'Retail jars, sachets and vending.'],
      ['Ground coffee', 'Roasted and milled; brewed by the cup.', 'Filter and espresso.', 'ground-coffee'],
      ['Roasted beans', 'Whole bean, ground by the buyer.', 'Cafés and retail.', 'roasted-coffee-beans'],
      ['Green coffee', 'Unroasted; the feedstock for extraction.', 'Roasters and soluble plants.', 'green-coffee-beans'],
    ],
    null,
    ['Spray-dried or freeze-dried.', 'Solubility, bulk density and colour.', 'The Arabica-to-Robusta ratio of the feed.', 'Pack barrier: the powder takes up moisture.'],
  ),
  'monsooned-malabar-coffee': g(
    [
      ['Monsooned Malabar (this page)', 'Monsooned 12–16 weeks; AAA 7.50 mm, AA 7.10 mm, A 6.70 mm.', 'Espresso blends and single origin.'],
      ['Indian Arabica', 'Unmonsooned Plantation and Cherry grades.', 'Filter and single origin.', 'indian-arabica-coffee'],
      ['Indian Robusta', 'Parchment and Cherry; body and crema.', 'Espresso blends.', 'indian-robusta-coffee'],
      ['Green coffee beans', 'The whole Indian green range by grade.', 'Roasters.', 'green-coffee-beans'],
    ],
    [['Monsooning', 'June–September on the Malabar coast, during the south-west monsoon.'], ['Shipment', 'From about October, once the season\u2019s lots are graded.']],
    ['Grade and screen retention.', 'How recently the lot was monsooned.', 'Moisture, and that it has levelled off.', 'Mould checks after the humid process.'],
  ),
  'green-coffee-beans': g(
    [
      ['Indian green coffee (this page)', 'Shade-grown; AA, A, AB and PB; washed or natural.', 'Roasters.'],
      ['Indian Arabica', 'Mild acidity and good body.', 'Filter and single origin.', 'indian-arabica-coffee'],
      ['Indian Robusta', 'Body and crema.', 'Espresso blends.', 'indian-robusta-coffee'],
      ['Monsooned Malabar', 'Monsooned on the coast; mellow and heavy-bodied.', 'Espresso blends and speciality.', 'monsooned-malabar-coffee'],
    ],
    [['Harvest', 'November–March.']],
    ['The world coffee price on the day.', 'Arabica or Robusta, washed or natural.', 'Screen size and defects.', 'Cup score of the sample.'],
  ),
  'indian-arabica-coffee': g(
    [
      ['Indian Arabica (this page)', 'Plantation (washed), Cherry (natural) and Monsooned Malabar.', 'Filter, blends and single origin.'],
      ['Indian Robusta', 'Heavier body.', 'Espresso crema.', 'indian-robusta-coffee'],
      ['Green coffee, all types', 'Both species and all grades.', 'Buyers comparing lots.', 'green-coffee-beans'],
    ],
    [['Harvest', 'November–March.']],
    ['Plantation, Cherry or Monsooned.', 'Grade: AA, A, AB or PB.', 'Cup result and defects.'],
  ),
  'indian-robusta-coffee': g(
    [
      ['Indian Robusta (this page)', 'Parchment (washed), Cherry (natural) and Kaapi Royale.', 'Espresso blends.'],
      ['Indian Arabica', 'Milder and brighter.', 'Filter coffee.', 'indian-arabica-coffee'],
      ['Ground coffee', 'Roasted and ground.', 'Retail packs.', 'ground-coffee'],
    ],
    [['Harvest', 'November–March.']],
    ['Washed Parchment or natural Cherry.', 'Screen size.', 'Defects and moisture.'],
  ),
  'roasted-coffee-beans': g(
    [
      ['Roasted beans (this page)', 'Light to dark; single origin or blend.', 'Cafés and retail brands.'],
      ['Ground coffee', 'Ready to brew.', 'Homes and offices.', 'ground-coffee'],
      ['Green coffee', 'Unroasted; keeps far longer.', 'Roasters.', 'green-coffee-beans'],
    ],
    null,
    ['Blend and roast level.', 'Valve bags and retail printing.', 'Roast date against transit time.'],
  ),
  'ground-coffee': g(
    [
      ['Ground coffee (this page)', 'Filter or espresso grind; with or without chicory.', 'Retail and food service.'],
      ['Roasted beans', 'Ground fresh by the user.', 'Cafés.', 'roasted-coffee-beans'],
      ['Tea masala', 'Spice blend for tea.', 'A partner line for Indian grocers.', 'tea-masala'],
    ],
    null,
    ['Chicory share, which must be on the label.', 'Grind size.', 'Pack type: valve bag, tin or sachet.'],
  ),
  // ── Raisins ──
  'golden-raisins': g(
    [
      ['Golden raisins (this page)', 'Thompson seedless, treated to stay golden.', 'Bakery and dry-fruit packs.'],
      ['Green raisins', 'Green; 250–450 count per 100 g.', 'Snack and gift packs.', 'green-raisins'],
      ['Black raisins', 'Sun-dried; seedless or seeded.', 'Sweets and retail.', 'black-raisins'],
    ],
    [['Grape harvest and drying', 'January–April in Maharashtra and Karnataka.'], ['Best time to book', 'March–June, when colour is freshest. Later lots come from cold storage.']],
    ['Colour and size.', 'Sulphur dioxide limit and label rule in your country.', 'Moisture and stems.', 'Carton size.', 'Moisture of 15% or less, the Indian limit.'],
  ),
  'green-raisins': g(
    [
      ['Green raisins (this page)', 'From Sangli, Nashik and Vijayapura; AAA grade.', 'Gulf and Indian retail.'],
      ['Golden raisins', 'Bright golden.', 'Bakery.', 'golden-raisins'],
      ['Other raisin grades', 'Mixed and value grades.', 'Manufacturing.', 'other-raisin-grades'],
    ],
    [['Grape harvest and drying', 'January–April in Maharashtra and Karnataka.'], ['Best time to book', 'March–June, when colour is freshest. Later lots come from cold storage.']],
    ['Count per 100 g: 250–320 or 320–450.', 'Even green colour.', 'Moisture and stems.', 'Sulphur dioxide figure, if your market sets a limit.'],
  ),
  'black-raisins': g(
    [
      ['Black raisins (this page)', 'Sun-dried dark grapes.', 'Retail, sweets and bakery.'],
      ['Golden raisins', 'Treated to stay golden.', 'Light-coloured baking.', 'golden-raisins'],
      ['Green raisins', 'Green and sweet.', 'Snack packs.', 'green-raisins'],
      ['Munakka', 'Large dried grape with seeds.', 'Indian sweets and Ayurvedic products.'],
    ],
    [['Grape harvest and drying', 'January–April in Maharashtra and Karnataka.'], ['Best time to book', 'March–June, when colour is freshest. Later lots come from cold storage.']],
    ['Seedless or with seeds.', 'Size and moisture.', 'Stems and sand.', 'Moisture of 15% or less, the Indian limit.'],
  ),
  'other-raisin-grades': g(
    [
      ['Other raisin grades (this page)', 'Mixed colours, small sizes and value grades.', 'Bakeries and food factories.'],
      ['Green raisins', 'Graded by count.', 'Retail.', 'green-raisins'],
      ['Golden raisins', 'Graded by colour.', 'Visible fruit in baking.', 'golden-raisins'],
      ['Black raisins', 'Dark, no sulphur added.', 'Fruit cake and clean labels.', 'black-raisins'],
    ],
    [['Grape harvest and drying', 'January–April in Maharashtra and Karnataka.'], ['Best time to book', 'March–June, when colour is freshest. Later lots come from cold storage.']],
    ['Colour mix and size range you accept.', 'Moisture.', 'Cleaning: hand-sorted or machine.', 'Sulphur dioxide and ochratoxin A tests.'],
  ),
  // ── Jaggery ──
  'jaggery-blocks': g(
    [
      ['Jaggery blocks (this page)', 'Cane jaggery in 500 g to multi-kilo moulds.', 'Traditional buyers and sweet makers.'],
      ['Jaggery powder', 'Free-flowing.', 'Baking and factories.', 'jaggery-powder'],
      ['Jaggery cubes', '5–20 g pieces.', 'Tea and retail.', 'jaggery-cubes'],
    ],
    [['Crushing season', 'November–March; lots made in these months travel best.']],
    ['Colour, from golden to dark.', 'Moisture: soft blocks sweat in transit.', 'Chemical-free process.', 'Block size and wrapping.'],
  ),
  'jaggery-powder': g(
    [
      ['Jaggery powder (this page)', 'Cane jaggery dried to granules or fine powder.', 'Baking, drinks and health food.'],
      ['Jaggery blocks', 'Solid; needs breaking.', 'Traditional use.', 'jaggery-blocks'],
      ['Coconut jaggery', 'From coconut flower sap.', 'Coconut sugar ranges.', 'coconut-jaggery'],
      ['Organic jaggery', 'Certified cane and unit.', 'Organic labels.', 'organic-jaggery'],
    ],
    [['Crushing season', 'November–March; lots made in these months travel best.']],
    ['Moisture and flow: damp powder cakes.', 'Colour.', 'Granule size.', 'Lined or barrier bags.'],
  ),
  'jaggery-cubes': g(
    [
      ['Jaggery cubes (this page)', '5–20 g pieces.', 'Tea, snacking and retail jars.'],
      ['Flavoured jaggery', 'With ginger, cardamom or tulsi.', 'Tea shops.', 'flavoured-jaggery'],
      ['Jaggery powder', 'Spoons easily.', 'Baking.', 'jaggery-powder'],
    ],
    [['Crushing season', 'November–March; lots made in these months travel best.']],
    ['Piece weight.', 'Loose or individually wrapped.', 'Retail box printing.'],
  ),
  'liquid-jaggery': g(
    [
      ['Liquid jaggery (this page)', 'Kakvi: thick cane syrup.', 'Sweets, drinks and pancakes.'],
      ['Jaggery blocks', 'Solid form.', 'Longer storage.', 'jaggery-blocks'],
      ['Date palm jaggery', 'Also sold liquid.', 'Bengali sweets.', 'date-palm-jaggery'],
    ],
    [['Crushing season', 'November–March; lots made in these months travel best.']],
    ['Brix (thickness).', 'Food-grade drum, can or bottle.', 'Leak-proof loading.'],
  ),
  'organic-jaggery': g(
    [
      ['Organic jaggery (this page)', 'Certified cane, certified unit.', 'Organic retail.'],
      ['Jaggery powder', 'Conventional, same forms.', 'Lower-cost ranges.', 'jaggery-powder'],
      ['Coconut jaggery', 'From coconut sap.', 'Natural sweetener ranges.', 'coconut-jaggery'],
    ],
    [['Crushing season', 'November–March; lots made in these months travel best.']],
    ['The organic certificate your country accepts.', 'Block, cube or powder.', 'Residue test.'],
  ),
  'palm-jaggery': g(
    [
      ['Palm jaggery (this page)', 'Karupatti from palmyra sap, Tamil Nadu; dark and rich.', 'South Indian sweets and coffee.'],
      ['Date palm jaggery', 'Nolen gur from West Bengal.', 'Bengali sweets.', 'date-palm-jaggery'],
      ['Jaggery blocks', 'From sugarcane; milder.', 'Everyday use.', 'jaggery-blocks'],
    ],
    null,
    ['Pure palm, with no added cane sugar.', 'Colour and hardness.', 'Block or powder.'],
  ),
  'date-palm-jaggery': g(
    [
      ['Date palm jaggery (this page)', 'Nolen or khejur gur; blocks or liquid.', 'Sandesh, rasgulla and payesh.'],
      ['Palm jaggery', 'From palmyra palm.', 'South Indian sweets.', 'palm-jaggery'],
      ['Liquid jaggery', 'From sugarcane.', 'A lower-cost syrup.', 'liquid-jaggery'],
    ],
    [['Season', 'Winter only: the sap is tapped in the winter months in West Bengal.'], ['Best time to book', 'Before winter, as supply is limited to the season.']],
    ['Fresh winter lot or stored.', 'Purity: ask whether cane sugar was added.', 'Aroma.', 'Block or liquid packing.'],
  ),
  'coconut-jaggery': g(
    [
      ['Coconut jaggery (this page)', 'From coconut flower sap; blocks or granules.', 'Coconut sugar and natural sweetener brands.'],
      ['Jaggery powder', 'From sugarcane; lower cost.', 'Baking.', 'jaggery-powder'],
      ['Palm jaggery', 'From palmyra palm.', 'Traditional sweets.', 'palm-jaggery'],
    ],
    null,
    ['Pure coconut sap, with a test if your label claims it.', 'Granule size.', 'Organic certificate.'],
  ),
  'flavoured-jaggery': g(
    [
      ['Flavoured jaggery (this page)', 'Cane jaggery with ginger, cardamom or tulsi.', 'Tea and snacking.'],
      ['Jaggery cubes', 'Plain.', 'Everyday tea.', 'jaggery-cubes'],
      ['Jaggery chikki', 'With nuts or sesame.', 'Ready sweets.', 'jaggery-chikki'],
    ],
    null,
    ['Flavour and dose.', 'Cube or powder.', 'Private-label printing.'],
  ),
  'jaggery-chikki': g(
    [
      ['Jaggery chikki (this page)', 'Brittle with peanut, sesame or mixed nuts.', 'Indian sweet and snack shelves.'],
      ['Flavoured jaggery', 'No nuts.', 'Buyers avoiding nut allergens.', 'flavoured-jaggery'],
      ['Raw groundnuts', 'Ingredient for makers.', 'Local chikki factories.', 'raw-groundnuts'],
    ],
    null,
    ['Nut type and share.', 'Allergen labelling: peanut, sesame and tree nuts.', 'Shelf life and crisp packing.'],
  ),
  // ── Gums ──
  'guar-gum': g(
    [
      ['Guar gum powder (this page)', 'Milled guar endosperm; 3,500–5,500 cps, 200 mesh.', 'Sauces, dairy, bakery, textiles and drilling.'],
      ['Guar splits', 'The raw endosperm halves, also supplied here.', 'Buyers who mill their own powder.'],
      ['Psyllium husk', 'Plant fibre that forms a gel.', 'Gluten-free baking.', 'psyllium-husk'],
      ['Tamarind kernel powder', 'Lower-cost seed gum.', 'Textile printing and sizing.', 'tamarind-kernel-powder'],
    ],
    null,
    ['Viscosity at 2 and 24 hours: name the test method.', 'Food or industrial grade.', 'Mesh and hydration speed.', 'EU food and feed lots: a SHEFEXIL health certificate and an original pentachlorophenol report, max 0.01 mg/kg.', 'Guar seed prices in Rajasthan.'],
  ),
  'karaya-gum': g(
    [
      ['Karaya gum (this page)', 'Sterculia gum from central India; lumps, kibbled or powder.', 'Food, pharma and denture adhesive.'],
      ['Tragacanth', 'Flakes that swell in water.', 'Cooling drinks and thickening.', 'tragacanth-gum'],
      ['Gum ghatti', 'An emulsifier.', 'Beverages and syrups.', 'gum-ghatti'],
      ['Guar gum', 'General thickener.', 'Sauces, dairy and textiles.', 'guar-gum'],
    ],
    null,
    ['Hand-picked colour grade.', 'Bark and foreign matter.', 'Viscosity, and volatile acidity of at least 14%.', 'Lump, kibbled or powder; loss on drying up to 20%.'],
  ),
  'tragacanth-gum': g(
    [
      ['Gond katira (this page)', 'Flakes or crystals that swell in water.', 'Cooling drinks, sweets and thickening.'],
      ['Karaya gum', 'Lumps and powder.', 'Pharma and denture use.', 'karaya-gum'],
      ['Gum arabic', 'Dissolves without swelling.', 'Beverages and confectionery.', 'gum-arabic'],
    ],
    null,
    ['Colour, from white to yellow.', 'Swelling in water; loss on drying up to 16%.', 'Botanical identity: ask for it on the certificate.'],
  ),
  'gum-arabic': g(
    [
      ['Gum arabic (this page)', 'Kibbled or powder; dissolves to a thin solution.', 'Emulsions, sweets and coatings.'],
      ['Gum arabic powder', 'Spray-dried; dissolves cold.', 'Beverages and encapsulation.', 'gum-arabic-powder'],
      ['Gum ghatti', 'Emulsifier from an Indian tree.', 'A second option for emulsions.', 'gum-ghatti'],
      ['Guar gum', 'Thickens at a low dose.', 'Sauces and dairy.', 'guar-gum'],
    ],
    null,
    ['Grade and origin.', 'Solubility and colour; moisture up to 15% granular, 10% spray-dried.', 'Kibbled or spray-dried powder; lead up to 2 mg/kg and Salmonella negative.'],
  ),
  'gum-ghatti': g(
    [
      ['Gum ghatti (this page)', 'Tears or powder from Anogeissus latifolia.', 'Food and beverage emulsions.'],
      ['Gum arabic', 'The better-known emulsifier.', 'Labels that name acacia gum.', 'gum-arabic'],
      ['Karaya gum', 'Swells rather than dissolves.', 'Pharma use.', 'karaya-gum'],
    ],
    null,
    ['Colour grade of the tears.', 'Solubility.', 'Food approval in your country: JECFA allocated no ADI, and loss on drying runs up to 14%.'],
  ),
  // ── Fruits, leaves, roots and seeds ──
  kokum: g(
    [
      ['Kokum (this page)', 'Dried rind from the Konkan coast; dark purple and sour.', 'Goan and Konkani curries, sol kadhi and syrup.'],
      ['Tamarind', 'Sweeter and fruitier.', 'Sauces and sambar.', 'tamarind'],
      ['Garcinia cambogia', 'A related rind from Kerala and Karnataka.', 'Fish curry and HCA extraction.', 'garcinia-cambogia'],
    ],
    null,
    ['Colour and softness of the rind.', 'Salted or unsalted.', 'Moisture.', 'Seeds left in the lot.'],
  ),
  'garcinia-cambogia': g(
    [
      ['Garcinia rind (this page)', 'Kodampuli from Kerala and Karnataka.', 'Kerala fish curry and extraction.'],
      ['Garcinia extract', 'Powder with a stated HCA content.', 'Supplement makers.', 'garcinia-extract'],
      ['Kokum', 'Purple rind.', 'Konkani cooking.', 'kokum'],
    ],
    null,
    ['HCA content, for extractors.', 'Moisture and smoke-drying.', 'Cleanliness.', 'France bans it in food supplements until 18 April 2027.'],
  ),
  amla: g(
    [
      ['Amla (this page)', 'Indian gooseberry; dried pieces or powder.', 'Ayurvedic, hair-care and food products.'],
      ['Amla powder', 'Milled seedless fruit, 80–100 mesh.', 'Drink mixes, churna and hair packs.', 'amla-powder'],
      ['Haritaki', 'Another triphala fruit.', 'Tannin-rich blends.', 'haritaki'],
      ['Triphala', 'Amla, haritaki and bibhitaki in equal parts.', 'Ready blend.', 'triphala'],
    ],
    null,
    ['With or without seed.', 'Colour, from light brown to black.', 'Moisture and tannins.', 'Vitamin C test, on request.'],
  ),
  haritaki: g(
    [
      ['Haritaki (this page)', 'Himej: whole dried fruit or powder.', 'Triphala, tanning and herbal products.'],
      ['Haritaki powder', 'Milled rind without the stone.', 'Capsules, triphala and dye baths.', 'haritaki-powder'],
      ['Amla', 'Milder, sour fruit.', 'Food and hair care.', 'amla'],
      ['Bibhitaki', 'Round brown fruit.', 'Triphala.', 'bibhitaki'],
    ],
    null,
    ['Fruit size and seed share.', 'Tannins.', 'Insect damage.'],
  ),
  bibhitaki: g(
    [
      ['Bibhitaki (this page)', 'Baheda: whole dried fruit or powder.', 'Triphala and Ayurvedic makers.'],
      ['Bibhitaki powder', 'Milled rind without the stone.', 'Your own triphala blend.', 'bibhitaki-powder'],
      ['Haritaki', 'Longer, ribbed fruit.', 'Triphala.', 'haritaki'],
      ['Triphala', 'The finished blend.', 'Buyers without a mill.', 'triphala'],
    ],
    null,
    ['Rind only or with seed.', 'Moisture.', 'Foreign matter.'],
  ),
  triphala: g(
    [
      ['Triphala (this page)', 'Three fruit powders in equal parts.', 'Ayurvedic and supplement brands.'],
      ['Amla', 'Single fruit.', 'Your own blend.', 'amla'],
      ['Haritaki', 'Single fruit.', 'Changing the ratio.', 'haritaki'],
    ],
    null,
    ['The ratio on your specification.', 'Rind only, with the stones removed.', 'Heavy-metal and microbiology tests.'],
  ),
  'gudmar-leaves': g(
    [
      ['Gurmar leaves (this page)', 'Gymnema sylvestre, also spelled gudmar; whole leaf or powder.', 'Herbal tea, supplements and extraction.'],
      ['Gurmar powder', 'Milled gymnema leaf, 60–100 mesh.', 'Capsules and blends.', 'gurmar-powder'],
      ['Moringa leaf powder', 'A food leaf.', 'Green blends.', 'moringa-leaf-powder'],
      ['Mucuna seeds', 'Another standardised herb.', 'Extraction.', 'mucuna-seeds'],
    ],
    null,
    ['Gymnemic acid content.', 'Green colour and stalk share.', 'Whole leaf, tea cut or powder.', 'Residue tests for your market.'],
  ),
  'mucuna-seeds': g(
    [
      ['Mucuna seeds (this page)', 'Kaunch: whole seed or powder.', 'Supplements and L-DOPA extraction.'],
      ['Kaunch beej powder', 'Milled seed, 60–100 mesh.', 'Churna and capsules.', 'mucuna-seed-powder'],
      ['Ashwagandha root', 'Sold on withanolides.', 'Supplement ranges.', 'ashwagandha-root'],
      ['Moringa seeds', 'For oil and planting.', 'Pressing.', 'moringa-seeds'],
    ],
    null,
    ['L-DOPA content.', 'White or black seed.', 'Whole seed or powder.', 'Import rules for L-DOPA products: Malaysia told makers to remove Mucuna pruriens from supplements by 30 June 2026.'],
  ),
  'red-gunja-seeds': g(
    [
      ['Red gunja (this page)', 'Rati: bright red seed with a black spot. Toxic if eaten.', 'Jewellery and craft only.'],
      ['Adzuki beans', 'A red bean that is safe to eat.', 'Food use. Never mix the two.', 'adzuki-beans'],
    ],
    null,
    ['Unbroken seeds with even colour.', 'Drilled or undrilled, for beads.', 'Import rules for this seed in your country.', 'Clear “not for food” marking on every bag.'],
  ),
  'vetiver-root': g(
    [
      ['Vetiver root (this page)', 'Khus: aromatic dried root, whole or cut.', 'Mats, perfumery, syrup and oil.'],
      ['Bala root', 'A medicinal root with no perfume use.', 'Ayurvedic oils.', 'bala-root'],
      ['Kokum', 'Another base for Indian cooling drinks.', 'Syrups.', 'kokum'],
    ],
    null,
    ['Aroma and age of the root.', 'Length, for mats.', 'Soil left on the root.', 'Freight: loose root is bulky unless pressed.'],
  ),
  'bala-root': g(
    [
      ['Bala root (this page)', 'Sida cordifolia; whole, cut or powder.', 'Ayurvedic formulas and oils.'],
      ['Ashwagandha root', 'Better known abroad.', 'Supplements.', 'ashwagandha-root'],
      ['Vetiver root', 'Aromatic root.', 'Perfumery.', 'vetiver-root'],
    ],
    null,
    ['Identity test: Sida species look alike.', 'Root only, or whole plant.', 'Whole, cut or powder.'],
  ),
  'mahua-seeds': g(
    [
      ['Mahua seeds (this page)', 'Whole seed or kernel.', 'Mahua butter for soap and cosmetics.'],
      ['Moringa seeds', 'Pressed for a light oil.', 'Cosmetics.', 'moringa-seeds'],
      ['Dry copra', 'At least 65% oil.', 'Soap and food oil.', 'dry-copra'],
    ],
    null,
    ['Kernel or whole seed.', 'Oil content.', 'Moisture and mould.'],
  ),
  // ── Spices, dehydrated onion and garlic, and grocery lines ──
  'ajwain-seeds': g(
    [
      ['Whole ajwain (this page)', 'At least 2.5% v/w volatile oil, mostly thymol.', 'Snacks, breads, pickles and oil distilling.'],
      ['Ajwain powder', 'Ground seed.', 'Seasoning blends.', 'ajwain-powder'],
      ['Celery seeds', 'Smaller; grassy flavour.', 'Western pickling spice.', 'celery-seeds'],
      ['Cumin seeds', 'Earthy, no thymol.', 'Curry bases.', 'cumin-seeds'],
    ],
    [['New crop', 'February to April, mostly Rajasthan and Gujarat.']],
    ['Volatile oil.', '99% machine clean or 99.5% Sortex.', 'Boldness, for distillers.'],
  ),
  'ajwain-powder': g(
    [
      ['Ajwain powder (this page)', 'Ground carom, 40–80 mesh.', 'Namkeen seasoning and dough.'],
      ['Whole ajwain', 'Keeps its oil longer.', 'Tempering and retail.', 'ajwain-seeds'],
      ['Cumin powder', 'Milder and earthy.', 'Curry blends.', 'cumin-powder'],
    ],
    null,
    ['Milling date: ground seed loses aroma faster.', 'Mesh.', 'Volatile oil and moisture.'],
  ),
  'bay-leaves': g(
    [
      ['Indian bay leaf (this page)', 'Tejpatta; large leaf, at least 1.0% v/w oil.', 'Biryani, pulao and garam masala.'],
      ['Cassia', 'Bark with a stronger, sweeter flavour.', 'Ground spice.', 'cassia'],
      ['Cinnamon', 'Thin quills or chips.', 'Baking and tea.', 'cinnamon'],
      ['Bay leaf powder', 'The same leaf, ground.', 'Masalas and soup mixes.', 'bay-leaf-powder'],
    ],
    null,
    ['Green colour.', 'Whole leaves or crushed.', 'Stems and broken leaf.', 'Freight: leaves are light and fill the container by volume.'],
  ),
  'black-pepper-powder': g(
    [
      ['Black pepper powder (this page)', 'Fine, or coarse cracked.', 'Seasoning, sauces and table packs.'],
      ['Whole black pepper', 'Keeps its aroma longer.', 'Grinders and retail.', 'black-pepper'],
      ['White pepper powder', 'Pale; no dark specks.', 'White sauces and soups.', 'white-pepper-powder'],
      ['Red chilli powder', 'Heat with red colour.', 'Curries and snacks.', 'red-chilli-powder'],
    ],
    null,
    ['Fine or cracked mesh.', 'Piperine and moisture.', 'Steam sterilisation.', 'The whole-pepper market on the day.'],
  ),
  'cassia': g(
    [
      ['Cassia (this page)', 'Thick bark, at least 2.0% v/w oil.', 'Curry blends, bakery and drinks.'],
      ['Cinnamon', 'The milder product; see its page for grades.', 'Desserts and tea.', 'cinnamon'],
      ['Cassia powder', 'The same bark, ground.', 'Bakery and curry blends.', 'cassia-powder'],
      ['Star anise', 'Sweet, anise flavour.', 'Biryani and tea blends.', 'star-anise'],
    ],
    null,
    ['Whole bark, sticks or broken.', 'Oil content.', 'Coumarin limit, for buyers in the EU.', 'Label name: some countries want “cassia” stated.'],
  ),
  'celery-seeds': g(
    [
      ['Celery seed (this page)', 'Tiny brown seed from Punjab and Haryana.', 'Pickling spice, celery salt and oil.'],
      ['Ajwain', 'Larger; sharp thymol taste.', 'Indian snacks.', 'ajwain-seeds'],
      ['Dill seeds', 'Flat, light seed.', 'Pickles.', 'dill-seeds'],
    ],
    null,
    ['Purity: tiny seed is harder to clean.', 'Volatile oil.', 'Moisture.'],
  ),
  'dill-seeds': g(
    [
      ['Indian dill (suva) (this page)', 'Flat, light brown seed from Gujarat and Rajasthan.', 'Pickles, blends and dill oil.'],
      ['Fennel', 'Greener and sweeter.', 'Mukhwas and tea.', 'fennel-seeds'],
      ['Celery seeds', 'Smaller and stronger.', 'Pickling spice.', 'celery-seeds'],
    ],
    [['Harvest', 'Spring.']],
    ['Purity and colour.', 'Volatile oil.', 'Split seed.'],
  ),
  'fennel-powder': g(
    [
      ['Fennel powder (this page)', 'Ground saunf, 40–80 mesh.', 'Curry powder, bakery and sausage blends.'],
      ['Whole fennel', 'Graded by colour and size.', 'Mukhwas and retail.', 'fennel-seeds'],
      ['Coriander powder', 'Citrus note, larger share in a masala.', 'Curry base.', 'coriander-powder'],
    ],
    null,
    ['Seed grade used: green or brown.', 'Mesh.', 'Volatile oil.'],
  ),
  'fenugreek-seeds': g(
    [
      ['Fenugreek seed (methi) (this page)', 'Golden seed; 99% machine clean or 99.5% Sortex.', 'Curry powder, pickles and extraction.'],
      ['Fenugreek powder', 'Ground seed.', 'Blends and feed.', 'fenugreek-powder'],
      ['Kasuri methi', 'The dried leaf, not the seed.', 'Curries and breads.', 'kasuri-methi'],
      ['Mustard seeds', 'Pungent, not bitter.', 'Tempering.', 'mustard-seeds'],
    ],
    [['Harvest', 'February to April in Rajasthan, Madhya Pradesh and Gujarat.']],
    ['Colour: bright golden is preferred.', 'Purity.', 'Moisture.'],
  ),
  'fenugreek-powder': g(
    [
      ['Fenugreek powder (this page)', 'Ground methi, 40–80 mesh.', 'Curry powder, pickles and feed.'],
      ['Fenugreek seed', 'Whole; keeps longer.', 'Grinders.', 'fenugreek-seeds'],
      ['Mustard powder', 'Pungent.', 'Sauces.', 'mustard-powder'],
    ],
    [['Seed harvest', 'February to April.']],
    ['Mesh.', 'Colour and bitterness.', 'Food or feed grade.'],
  ),
  'mustard-seeds': g(
    [
      ['Mustard seed (this page)', 'Small brown (rai), bold brown and yellow.', 'Tempering, pickles, sauces and oil.'],
      ['Mustard powder', 'Ground seed.', 'Prepared mustard.', 'mustard-powder'],
      ['Mustard meal', 'After oil pressing.', 'Feed and fertiliser.', 'mustard-meal'],
    ],
    [['Harvest', 'February to April.']],
    ['Brown or yellow.', 'Small or bold.', 'Purity.', 'Oil content, for crushers.'],
  ),
  'mustard-powder': g(
    [
      ['Mustard powder (this page)', 'From brown or yellow seed, 40–80 mesh.', 'Table mustard, pickles and dressings.'],
      ['Mustard seed', 'Whole.', 'Tempering and retail.', 'mustard-seeds'],
      ['Turmeric powder', 'Often blended in for yellow colour.', 'Mustard sauce.', 'turmeric-powder'],
    ],
    null,
    ['Yellow is milder, brown is hotter.', 'Mesh.', 'Allergen label: mustard is a listed allergen in the EU and Canada.'],
  ),
  'nigella-seeds': g(
    [
      ['Nigella (kalonji) (this page)', 'Matt black, three-sided seed; at least 1% v/w oil.', 'Bread, pickles and black seed oil.'],
      ['Black sesame', 'Flat and nutty.', 'Toppings and paste.', 'black-sesame'],
      ['Black cumin (shahi jeera)', 'Thin and curved; a different plant.', 'Biryani.', 'shahi-jeera'],
    ],
    null,
    ['Purity of 99% or more.', 'Oil content, for pressers.', 'Name on the order: “black cumin” is used for both seeds.'],
  ),
  'star-anise': g(
    [
      ['Star anise (this page)', 'Whole stars or broken; at least 8% v/w oil.', 'Biryani masala, tea and extraction.'],
      ['Cassia', 'Sweet bark.', 'Blends with star anise.', 'cassia'],
      ['Fennel seeds', 'A gentler anise taste.', 'Mukhwas and bakery.', 'fennel-seeds'],
    ],
    null,
    ['Whole or broken.', 'Colour and size of the stars.', 'Stalk share.', 'Origin of the lot: ask for it on the offer.'],
  ),
  'biryani-masala': g(
    [
      ['Biryani masala (this page)', 'Aromatic blend; 40–80 mesh.', 'Rice dishes, retail and restaurants.'],
      ['Garam masala', 'Warm all-purpose blend.', 'Curries.', 'garam-masala'],
      ['Kitchen king', 'Milder, with turmeric.', 'Vegetable dishes.', 'kitchen-king-masala'],
      ['Stone flower', 'Smoky lichen used in many biryani recipes.', 'Your own blend.', 'stone-flower'],
    ],
    null,
    ['Share of costly spices such as cardamom and mace.', 'Your recipe or ours.', 'Salt or no salt.', 'Pack size and printing.'],
  ),
  'chaat-masala': g(
    [
      ['Chaat masala (this page)', 'Tangy; dry mango, black salt, cumin and mint.', 'Fruit, snacks and street food.'],
      ['Pav bhaji masala', 'Cooked-in, spicy blend.', 'Mashed vegetable dish.', 'pav-bhaji-masala'],
      ['Chole masala', 'Dark and sour.', 'Chickpea curry.', 'chole-masala'],
      ['Jaljeera powder', 'Cumin and mint; mixed with water.', 'Drinks.', 'jaljeera-powder'],
      ['Amchur powder', 'The dry mango on its own.', 'Your own blend.', 'amchur-powder'],
    ],
    null,
    ['Share of dry mango and black salt.', 'Caking: sour, salty blends draw moisture.', 'Mesh.', 'Pack type.'],
  ),
  'chole-masala': g(
    [
      ['Chole masala (this page)', 'Dark blend with pomegranate seed and dry mango.', 'Chickpea curry.'],
      ['Chaat masala', 'Sprinkled on, not cooked.', 'Snacks.', 'chaat-masala'],
      ['Garam masala', 'No sourness.', 'Finishing curries.', 'garam-masala'],
      ['Anardana powder', 'The pomegranate seed on its own.', 'Your own blend.', 'anardana-powder'],
      ['Kabuli chickpeas', 'The main ingredient.', 'A matching line.', 'kabuli-chickpeas'],
    ],
    null,
    ['Dark colour.', 'Sourness.', 'Private-label recipe and pack.'],
  ),
  'curry-powder': g(
    [
      ['Curry powder (this page)', 'Mild, medium or hot Madras; European standard.', 'Sauces, ready meals and retail.'],
      ['Garam masala', 'No turmeric base; stronger.', 'Finishing.', 'garam-masala'],
      ['Chicken masala', 'An Indian blend for chicken gravies.', 'Curries.', 'chicken-masala'],
      ['Sambar masala', 'South Indian, with roasted dal.', 'Lentil stew.', 'sambar-masala'],
      ['Turmeric powder', 'Single spice.', 'Colour.', 'turmeric-powder'],
    ],
    null,
    ['Heat and colour you need.', 'Share of turmeric and coriander.', 'Steam treatment.', 'Allergens such as mustard, if in the recipe.'],
  ),
  'kitchen-king-masala': g(
    [
      ['Kitchen king (this page)', 'All-purpose blend with fenugreek leaf.', 'Vegetables and paneer.'],
      ['Garam masala', 'Stronger, used at the end.', 'Curries.', 'garam-masala'],
      ['Curry powder', 'The Western-style blend.', 'Sauces.', 'curry-powder'],
      ['Kasuri methi', 'The dried leaf in the blend.', 'Finishing.', 'kasuri-methi'],
    ],
    null,
    ['Recipe.', 'Colour and heat.', 'Bulk bag or retail box.'],
  ),
  'pav-bhaji-masala': g(
    [
      ['Pav bhaji masala (this page)', 'Bright, spicy Mumbai blend.', 'Pav bhaji, for homes and restaurants.'],
      ['Chaat masala', 'Tangy, sprinkled on top.', 'Finishing.', 'chaat-masala'],
      ['Kashmiri chilli powder', 'Red colour, mild heat.', 'Deeper red.', 'kashmiri-chilli-powder'],
    ],
    null,
    ['Red colour.', 'Heat level.', 'Food-service bag or retail box.'],
  ),
  'tea-masala': g(
    [
      ['Tea masala (this page)', 'Ginger, cardamom, cinnamon, clove and pepper.', 'Masala chai.'],
      ['Dry ginger powder', 'Single spice.', 'Your own blend.', 'dry-ginger-powder'],
      ['Green cardamom powder', 'Single spice; costlier.', 'Premium chai.', 'green-cardamom-powder'],
    ],
    null,
    ['Share of cardamom, the costliest part.', 'Ginger-led or cardamom-led.', 'Fine mesh, for tea bags.', 'Jar, sachet or bulk.'],
  ),
  'dehydrated-garlic-granules': g(
    [
      ['Garlic granules (this page)', 'Free-flowing particles; creamy white.', 'Rubs and shaker packs.'],
      ['Garlic powder', 'Fine.', 'Coatings and sauces.', 'dehydrated-garlic-powder'],
      ['Minced garlic', 'Larger pieces.', 'Visible garlic.', 'dehydrated-garlic-minced'],
    ],
    GARLIC_SEASON,
    ['Particle size range.', 'Moisture.', 'Microbiology.', 'Colour.', 'Dust that falls through the bottom sieve.'],
  ),
  'dehydrated-garlic-minced': g(
    [
      ['Minced garlic (this page)', 'Small cut pieces.', 'Sauces, dressings and ready meals.'],
      ['Garlic flakes', 'Whole slices.', 'Grinding and visible garlic.', 'dehydrated-garlic-flakes'],
      ['Garlic granules', 'Finer.', 'Dry rubs.', 'dehydrated-garlic-granules'],
    ],
    GARLIC_SEASON,
    ['Particle size.', 'Colour.', 'Moisture and microbiology.', 'Root ends and green shoots.'],
  ),
  'dehydrated-onion-granules': g(
    [
      ['Onion granules (this page)', 'About 0.2–1 mm.', 'Rubs, burgers and seasoning.'],
      ['Onion powder', 'Finer; cakes sooner.', 'Coatings and soups.', 'dehydrated-onion-powder'],
      ['Minced onion', 'About 1–3 mm.', 'Toppings.', 'dehydrated-onion-minced'],
    ],
    ONION_SEASON,
    ['Particle size range.', 'Moisture, which causes lumps.', 'Microbiology.', 'Anti-caking agent: added or not.', 'Sieve report for the lot.'],
  ),
  'dehydrated-onion-kibbled': g(
    [
      ['Kibbled onion (this page)', 'The large cut, from around Mahuva in Gujarat.', 'Soups, ready meals and re-milling.'],
      ['White onion flakes', 'Slices.', 'Frying and visible onion.', 'dehydrated-white-onion-flakes'],
      ['Minced onion', 'About 1–3 mm.', 'Seasonings.', 'dehydrated-onion-minced'],
      ['Chopped onion', '3–5 mm.', 'Soups, pickles and toppings.', 'dehydrated-onion-chopped'],
    ],
    ONION_SEASON,
    ['Cut size.', 'White colour.', 'Burnt pieces and skin.', 'Moisture.', 'Acid-insoluble ash (sand): 0.5% or less.'],
  ),
  'dehydrated-onion-minced': g(
    [
      ['Minced onion (this page)', 'About 1–3 mm.', 'Burgers, dips and bagel toppings.'],
      ['Onion granules', 'About 0.2–1 mm.', 'Dry rubs.', 'dehydrated-onion-granules'],
      ['Kibbled onion', 'Larger pieces.', 'Soups.', 'dehydrated-onion-kibbled'],
      ['Chopped onion', '3–5 mm.', 'Soups, pickles and toppings.', 'dehydrated-onion-chopped'],
    ],
    ONION_SEASON,
    ['Particle size.', 'Toasted or plain.', 'Moisture and colour.', 'Dust below 1 mm.'],
  ),
  // Dehydrated vegetables, chopped and fried onion
  'dehydrated-onion-chopped': g(
    [
      ['Chopped onion (this page)', '3–5 mm.', 'Soups, pickles and toppings.'],
      ['Kibbled onion', '8–20 mm.', 'Slow-cooked food and re-milling.', 'dehydrated-onion-kibbled'],
      ['Minced onion', '1–3 mm.', 'Dips, burgers and bread.', 'dehydrated-onion-minced'],
      ['Onion granules', '0.2–1 mm.', 'Dry rubs.', 'dehydrated-onion-granules'],
    ],
    ONION_SEASON,
    ['Sieve range, with a limit for dust.', 'White colour; skins and burnt pieces.', 'Moisture of 6% or less.', 'Plain or steam-sterilised.'],
  ),
  'fried-onion': g(
    [
      ['Plain birista (this page)', 'Onion and oil only; deep golden.', 'Biryani, korma and Indian ready meals.'],
      ['Flour-coated crispy onion', 'Wheat or rice flour coat; stays crisp longer.', 'Burgers, hot dogs and salads.'],
      ['Toasted onion flakes', 'Dried flakes, browned without frying oil.', 'Seasoning and rubs.'],
      ['Red onion flakes', 'Dried, not fried.', 'Gravy bases.', 'dehydrated-red-onion-flakes'],
    ],
    [['Raw onion', 'All year; the largest harvest is March–May.'], ['Best time to book', 'April–June, when onion is plentiful.']],
    ['Oil: palm, sunflower or other, and its share.', 'Moisture of 5% or less and peroxide value.', 'Burnt pieces and broken bits at the bottom of the pack.', 'Wheat in the coating: an allergen that must be labelled.', 'Barrier packing, with nitrogen for long routes.'],
  ),
  'tomato-powder': g(
    [
      ['Milled tomato powder (this page)', 'Whole dried tomato, ground; has fibre.', 'Sauces, rubs and bakery.'],
      ['Spray-dried tomato powder', 'From paste; fine and soluble; may contain a carrier.', 'Instant soup and snack dusting.'],
      ['Tomato flakes', 'Dried pieces before grinding.', 'Noodle cups and pasta mixes.'],
      ['Beetroot powder', 'Red colour without acidity.', 'Colouring.', 'beetroot-powder'],
    ],
    [['Raw material', 'Tomato is picked nearly all year; the main winter crop comes in December–March.'], ['Best time to book', 'January–April, after the main crop.']],
    ['Carrier and its percentage.', 'Colour of the powder and of a 1:4 mix in water.', 'Moisture of 5% or less: it cakes fast.', 'Salt, starch or colour: added or not.', 'Sealed foil or double liner.'],
  ),
  'beetroot-powder': g(
    [
      ['Beetroot powder (this page)', 'Whole dried root, ground.', 'Natural colour and health mixes.'],
      ['Dried beetroot flakes', 'Before grinding.', 'Tea, soup and pet food.'],
      ['Beet juice powder', 'Dried juice on a carrier; soluble and sweeter.', 'Drinks.'],
      ['Carrot powder', 'Orange, milder.', 'Soups and baby food.', 'carrot-powder'],
    ],
    [['Raw material', 'Winter crop, mostly November–March.'], ['Best time to book', 'January–April.']],
    ['Colour of a solution next to your present powder.', 'Mesh and dark specks from peel.', 'Moisture of 5% or less.', 'Sand: acid-insoluble ash of 0.5% or less.', 'Plate count, because it is a root crop.'],
  ),
  'spinach-powder': g(
    [
      ['Spinach powder (this page)', '60–100 mesh, green.', 'Pasta, snacks and colour.'],
      ['Spinach flakes', 'Dried leaf pieces.', 'Soup and seasoning.'],
      ['Moringa powder', 'Different leaf, stronger taste.', 'Supplements and tea.', 'moringa-leaf-powder'],
      ['Coriander leaves', 'Herb flakes.', 'Garnish and dips.', 'dehydrated-coriander-leaves'],
    ],
    [['Raw material', 'Winter leaf, mostly November–March.'], ['Best time to book', 'January–April for the greenest colour.']],
    ['Green colour, not olive or brown.', 'Sand and stems.', 'Pesticide residues for your market.', 'Microbiology; steam-treated if eaten without cooking.', 'Botanical name on the certificate.'],
  ),
  'dehydrated-carrot': g(
    [
      ['Carrot flakes and cubes (this page)', '3–10 mm pieces.', 'Noodles, soup and ready rice.'],
      ['Carrot powder', '60–100 mesh.', 'Colour and baby food.', 'carrot-powder'],
      ['Dried cabbage', '5–10 mm flakes.', 'Soup mixes.', 'dehydrated-cabbage'],
    ],
    [['Raw material', 'Winter crop, mostly December–March.'], ['Best time to book', 'January–April.']],
    ['Cut size in millimetres.', 'Orange or red carrot.', 'Rehydration: weight and texture after 10 minutes in hot water.', 'Sulphite-free or declared.', 'Peroxidase test negative, which proves the blanching.'],
  ),
  'carrot-powder': g(
    [
      ['Carrot powder (this page)', '60–100 mesh; has fibre.', 'Soups, bakery and baby food.'],
      ['Dehydrated carrot', 'Pieces.', 'Visible vegetable.', 'dehydrated-carrot'],
      ['Beetroot powder', 'Red.', 'Red shades.', 'beetroot-powder'],
      ['Tomato powder', 'Red and sour.', 'Sauces.', 'tomato-powder'],
    ],
    [['Raw material', 'Winter crop, mostly December–March.'], ['Best time to book', 'January–April.']],
    ['Colour: pale or brown powder is old or overheated.', 'Mesh.', 'Moisture of 5% or less.', 'Residues, if it is for baby food.'],
  ),
  'dehydrated-cabbage': g(
    [
      ['Cabbage flakes 5 × 5 mm (this page)', 'Soften in minutes.', 'Cup noodles and sachets.'],
      ['Flakes 10 × 10 mm', 'Larger leaf pieces.', 'Soups and fillings.'],
      ['Dehydrated carrot', 'Orange pieces.', 'The usual partner in a mix.', 'dehydrated-carrot'],
      ['Chopped onion', '3–5 mm.', 'Soup base.', 'dehydrated-onion-chopped'],
    ],
    [['Raw material', 'Winter crop, mostly November–March.'], ['Best time to book', 'January–April.']],
    ['Green leaf against white stem pieces.', 'Brown edges.', 'Cut size and dust.', 'Sulphite-free or declared.', 'Moisture of 6% or less.'],
  ),
  'potato-flakes': g(
    [
      ['Potato flakes (this page)', 'Drum-dried cooked mash.', 'Mash, snacks and bakery.'],
      ['Potato granules', 'Finer and denser; less sticky.', 'Catering mash and moulded snacks.'],
      ['Potato powder', 'Ground fine.', 'Soups, batters and doughs.', 'potato-powder'],
      ['Potato starch', 'Only the starch; not a potato ingredient by taste.', 'Thickening.'],
    ],
    [['Raw material', 'Harvest January–March; processing runs from cold-stored potato for the rest of the year.'], ['Best time to book', 'February–May.']],
    ['Reducing sugar, for fried snacks.', 'Bulk density and particle size.', 'Black specks per 100 g.', 'Emulsifier and antioxidant: added or not.', 'Free starch, which makes a sticky dough.'],
  ),
  'potato-powder': g(
    [
      ['Potato powder (this page)', '60–100 mesh.', 'Snack doughs, soups and batters.'],
      ['Potato flakes', '0.5–4 mm.', 'Mash and pellets.', 'potato-flakes'],
      ['Corn starch', 'Pure starch, no taste.', 'Clear thickening.', 'corn-starch'],
      ['Gram flour', 'Pulse flour, higher protein.', 'Bhujia and pakora.', 'besan'],
    ],
    [['Raw material', 'Harvest January–March, then cold-stored potato.'], ['Best time to book', 'February–May.']],
    ['Cooked or raw potato base.', 'Mesh and dark specks.', 'Colour after frying.', 'Moisture and microbiology.'],
  ),
  'green-chilli-powder': g(
    [
      ['Green chilli powder (this page)', 'Unripe chilli; fresh, sharp heat.', 'Namkeen, dips and green masala.'],
      ['Green chilli flakes', '2–5 mm.', 'Toppings.', 'green-chilli-flakes'],
      ['Red chilli powder', 'Ripe chilli; red colour.', 'Curry and general use.', 'red-chilli-powder'],
    ],
    [['Raw material', 'Green chilli is picked most of the year, with most in the cooler months.'], ['Best time to book', 'November–March.']],
    ['Colour under daylight; vivid green suggests a dye.', 'Heat in SHU, tested on the lot.', 'Pesticide residues for your market.', 'Seed and stalk share.', 'Mesh and moisture.'],
  ),
  'green-chilli-flakes': g(
    [
      ['Green chilli flakes (this page)', '2–5 mm, with seeds.', 'Pizza, noodles and dips.'],
      ['Green chilli powder', '40–60 mesh.', 'Seasoning and sauces.', 'green-chilli-powder'],
      ['Red chilli flakes', 'Ripe and red.', 'Pizza sachets.', 'red-chilli-flakes'],
    ],
    [['Raw material', 'Green chilli is picked most of the year, with most in the cooler months.'], ['Best time to book', 'November–March.']],
    ['Even green colour.', 'Loose seeds and stalks.', 'Cut size.', 'Heat in SHU.', 'Residue and microbiology reports.'],
  ),
  'dehydrated-coriander-leaves': g(
    [
      ['Coriander leaf flakes (this page)', '2–5 mm, green.', 'Soups, noodles and rice mixes.'],
      ['Coriander seeds', 'The spice, not the leaf.', 'Curry powder.', 'coriander-seeds'],
      ['Kasuri methi', 'Dried fenugreek leaf; stronger smell.', 'Curries and breads.', 'kasuri-methi'],
      ['Curry leaves', 'Whole dried leaf.', 'South Indian tempering.', 'curry-leaves'],
    ],
    [['Raw material', 'Winter leaf, mostly November–March.'], ['Best time to book', 'December–March.']],
    ['Leaf against stem.', 'Green colour in daylight.', 'Sand: acid-insoluble ash of 0.5% or less.', 'Pesticide residues.', 'Steam-treated or not.'],
  ),
  'dehydrated-okra': g(
    [
      ['Okra rings (this page)', '7–10 mm, air-dried.', 'Stews, curries and mixes.'],
      ['Whole dried okra', 'Small tender pods.', 'Middle Eastern stews.'],
      ['Okra powder', 'Ground.', 'Thickening.'],
      ['Dehydrated cabbage', '5–10 mm flakes.', 'Vegetable mixes.', 'dehydrated-cabbage'],
    ],
    [['Raw material', 'Summer and monsoon crop, mostly April–October.'], ['Best time to book', 'May–September.']],
    ['Tender pods: no woody fibre after soaking.', 'Green colour.', 'Ring size.', 'Air-dried, not fried.', 'Pesticide residues for your market.'],
  ),
  'bitter-gourd-powder': g(
    [
      ['Bitter gourd powder (this page)', 'Whole dried fruit, 60–100 mesh.', 'Capsules, teas and blends.'],
      ['Dried karela slices', 'Before grinding.', 'Herbal tea.'],
      ['Moringa powder', 'Leaf powder.', 'Green blends.', 'moringa-leaf-powder'],
    ],
    [['Raw material', 'Mostly April–October.'], ['Best time to book', 'May–September.']],
    ['Bitterness and greenish-brown colour.', 'Seed share.', 'Heavy metals and pesticide residues.', 'Microbiology for direct use.', 'Organic certificate, if you claim it.'],
  ),
  'dehydrated-pink-onion-flakes': g(
    [
      ['Pink onion flakes (this page)', 'Milder and sweeter than red.', 'Gentle onion flavour.'],
      ['Red onion flakes', 'Stronger, red-purple.', 'Colour and bite.', 'dehydrated-red-onion-flakes'],
      ['White onion flakes', 'The standard export type.', 'Pale sauces and soups.', 'dehydrated-white-onion-flakes'],
    ],
    RED_SEASON,
    ['Colour.', 'Cut: flakes to granules.', 'Moisture.', 'Month of shipment: volumes are smaller than white.', 'No added colour.'],
  ),
  'dehydrated-red-onion-flakes': g(
    [
      ['Red onion flakes (this page)', 'Red-purple and pungent.', 'Gravies, pickles and seasoning.'],
      ['Pink onion flakes', 'Milder.', 'Light seasoning.', 'dehydrated-pink-onion-flakes'],
      ['White onion flakes', 'Pale.', 'Products that must stay white.', 'dehydrated-white-onion-flakes'],
    ],
    RED_SEASON,
    ['Colour.', 'Cut size.', 'Pungency.', 'Moisture.', 'No added colour.', 'Burnt pieces and skins.'],
  ),
  'pink-onion-powder': g(
    [
      ['Pink onion powder (this page)', 'Light pink, 80–100 mesh.', 'Snack seasoning and soups.'],
      ['Red onion powder', 'Stronger, pink-brown.', 'Gravy mixes.', 'red-onion-powder'],
      ['White onion powder', 'Pale; the standard type.', 'General use.', 'dehydrated-onion-powder'],
    ],
    RED_SEASON,
    ['Mesh.', 'Moisture and caking.', 'Microbiology.', 'Moisture of 5% or less, the Indian limit for powder.'],
  ),
  'red-onion-powder': g(
    [
      ['Red onion powder (this page)', 'Pink-brown, 80–100 mesh.', 'Snacks, gravies and ready meals.'],
      ['Pink onion powder', 'Milder.', 'Light seasoning.', 'pink-onion-powder'],
      ['White onion powder', 'Pale.', 'White sauces.', 'dehydrated-onion-powder'],
    ],
    RED_SEASON,
    ['Colour tolerance.', 'Mesh.', 'Moisture and microbiology.', 'Moisture of 5% or less, the Indian limit for powder.'],
  ),
  'spray-dried-garlic-powder': g(
    [
      ['Spray-dried garlic (this page)', 'About 100 mesh; disperses fast.', 'Instant soups and coatings.'],
      ['Garlic powder', 'Milled from dried garlic.', 'General seasoning.', 'dehydrated-garlic-powder'],
      ['Garlic granules', 'Coarser.', 'Rubs.', 'dehydrated-garlic-granules'],
    ],
    GARLIC_SEASON,
    ['Carrier, such as maltodextrin, and its share.', 'Solubility.', 'Barrier packing: it draws moisture.', 'Moisture of 5% or less.'],
  ),
  'spray-dried-onion-powder': g(
    [
      ['Spray-dried onion (this page)', 'Made from onion juice; about 100 mesh.', 'Instant soups and sauces.'],
      ['White onion powder', 'Milled from dried onion.', 'General seasoning.', 'dehydrated-onion-powder'],
      ['Red onion powder', 'Coloured and stronger.', 'Gravy mixes.', 'red-onion-powder'],
    ],
    ONION_SEASON,
    ['Carrier, such as maltodextrin, and its share.', 'Solubility.', 'Barrier packing: it draws moisture.', 'Moisture of 5% or less.'],
  ),
  'snacks-namkeen': g(
    [
      ['Snacks and namkeen (this page)', 'Bhujia, sev, mixtures and chips in retail packs.', 'Indian grocers and supermarkets.'],
      ['Makhana and healthy snacks', 'Roasted, lighter snacks.', 'Health shelves.', 'makhana-healthy-snacks'],
      ['Papad and traditional foods', 'Dry, long-lasting.', 'Filling the container.', 'papad-traditional-foods'],
      ['Biscuits and bakery', 'Sweet and plain biscuits.', 'Everyday sale.', 'biscuits-bakery'],
    ],
    null,
    ['Shelf life left on arrival: name the minimum you accept.', 'Carton volume: snacks are light and bulky.', 'Label language and allergen rules.', 'Brand and pack-size mix.'],
  ),
  'ready-to-eat-instant-food': g(
    [
      ['Ready-to-eat and instant food (this page)', 'Curry pouches, instant mixes and noodles.', 'Students, families and offices.'],
      ['Sauces and condiments', 'Bottles and pouches.', 'The same shelf.', 'sauces-condiments'],
      ['Packaged spices and masalas', 'For home cooking.', 'Grocery core range.', 'packaged-spices-masalas'],
      ['Snacks and namkeen', 'Ready to serve.', 'Impulse sale.', 'snacks-namkeen'],
    ],
    null,
    ['Vegetarian or not, and meat or dairy import rules.', 'Shelf life on arrival.', 'Label language.', 'Brand mix and cartons per item.'],
  ),
  'sauces-condiments': g(
    [
      ['Sauces and condiments (this page)', 'Ketchup, Indian-Chinese sauces, pastes and chutneys.', 'Retail and food service.'],
      ['Pickles and chutneys', 'Oil-based, stronger.', 'Indian meals.', 'pickles-chutneys'],
      ['Ready-to-eat food', 'Complete dishes.', 'Quick meals.', 'ready-to-eat-instant-food'],
    ],
    null,
    ['Glass or plastic: weight and breakage.', 'Preservatives and colours allowed in your country.', 'Shelf life on arrival.', 'Retail or food-service size.'],
  ),
  'pooja-items-agarbatti': g(
    [
      ['Pooja items (this page)', 'Agarbatti, dhoop, camphor, wicks and puja goods.', 'Indian stores, temples and festivals.'],
      ['Household and home care', 'Cleaners and fresheners.', 'The non-food aisle.', 'household-home-care'],
      ['Kitchenware', 'Steel ware and tools.', 'Gift and home shelves.', 'kitchenware-utensils'],
    ],
    null,
    ['Camphor and matches may count as dangerous goods: list them early.', 'Fragrance and stick count.', 'Festival dates against transit time.', 'Packing away from food, because of the smell.'],
  ),
  'kitchenware-utensils': g(
    [
      ['Kitchenware (this page)', 'Tawas, pressure cookers, steel ware and tools.', 'Indian stores and restaurants.'],
      ['Pooja items', 'Agarbatti, dhoop and lamps.', 'Gift and festival shelves.', 'pooja-items-agarbatti'],
      ['Household and home care', 'Cleaners.', 'Repeat sale.', 'household-home-care'],
    ],
    null,
    ['Food-contact and pressure-cooker safety rules in your country.', 'Steel grade and thickness.', 'Induction base or not.', 'Weight and carton size.'],
  ),
  'packaged-atta-flours': g(
    [
      ['Packaged flours (this page)', 'Atta, besan, maida, sooji and millet flours in 1–20 kg packs.', 'Indian grocers and supermarkets.'],
      ['Chakki atta', 'Stone-ground whole wheat in bulk.', 'Repackers and bakeries.', 'chakki-atta'],
      ['Besan', 'Gram flour in bulk.', 'Snack makers.', 'besan'],
      ['Packaged rice and staples', 'Rice, poha and sabudana.', 'The same grocery order.', 'packaged-rice-staples'],
    ],
    null,
    ['Milling date and shelf life left on arrival.', 'Gluten and allergen wording on the label.', 'Pack size: 1 kg for shelves, 10–20 kg for families and restaurants.', 'Indian brand or your own label.', 'Insect-proof, moisture-proof packing.'],
  ),
  'packaged-rice-staples': g(
    [
      ['Packaged rice and staples (this page)', 'Basmati, non-basmati, poha and sabudana in retail bags.', 'Indian grocers and supermarkets.'],
      ['1121 basmati', 'Extra-long grain in bulk.', 'Basmati importers and repackers.', '1121-basmati-rice'],
      ['Sona masuri', 'Everyday rice in bulk.', 'Importers with their own brand.', 'sona-masuri-rice'],
      ['Packaged pulses and dals', 'Dal in 500 g–5 kg packs.', 'The same shelf.', 'packaged-pulses-dals'],
    ],
    null,
    ['Rice variety printed on the bag.', 'Pesticide residue limits for rice in your market.', 'Bag type and pack size.', 'Weight: rice is dense, so plan the load by weight.', 'Export rules on rice at the time of order.'],
  ),
  'packaged-pulses-dals': g(
    [
      ['Packaged dals (this page)', 'Toor, moong, urad, chana and masoor in 500 g–5 kg packs.', 'Grocery shelves.'],
      ['Toor dal', 'Split pigeon peas in bulk.', 'Repackers.', 'split-toor-dal'],
      ['Chana dal', 'Split chickpeas in bulk.', 'Repackers and snack makers.', 'chana-dal'],
      ['Packaged flours', 'Atta and besan.', 'The same grocery order.', 'packaged-atta-flours'],
    ],
    null,
    ['Which dals, and how many cartons of each.', 'Polished or unpolished.', 'Label language.', 'Clean, insect-free packs and the packing date.'],
  ),
  'packaged-spices-masalas': g(
    [
      ['Packaged spices and masalas (this page)', 'Ground spices, whole spices and ready masalas in retail packs.', 'Indian and ethnic grocery stores.'],
      ['Garam masala', 'Bulk blend.', 'Food makers and own-label packers.', 'garam-masala'],
      ['Turmeric powder', 'Bulk ground spice.', 'Own-label packers.', 'turmeric-powder'],
      ['Ready-to-eat and instant food', 'Pouches and mixes.', 'Quick meals.', 'ready-to-eat-instant-food'],
    ],
    null,
    ['Residue and ethylene oxide rules in your market: ask for the test report.', 'Label language and allergen wording, such as mustard.', 'Shelf life left on arrival.', 'Brand and pack-size mix.'],
  ),
  'biscuits-bakery': g(
    [
      ['Biscuits and bakery (this page)', 'Biscuits, cookies, rusk and toast in master cartons.', 'Everyday grocery sale.'],
      ['Sweets and confectionery', 'Mithai in tins, candies and toffees.', 'Festivals and gifts.', 'sweets-confectionery'],
      ['Snacks and namkeen', 'Bhujia, sev and chips.', 'Savoury shelf.', 'snacks-namkeen'],
      ['Tea and instant drinks', 'Leaf, CTC and tea bags.', 'Hot-drinks shelf.', 'tea-instant-beverages'],
    ],
    null,
    ['Production date on every carton.', 'Breakage: carton strength and stacking height.', 'Wheat, milk and nut allergen wording.', 'Carton volume, because biscuits are light.', 'Melting, for cream and chocolate lines.'],
  ),
  'sweets-confectionery': g(
    [
      ['Sweets and confectionery (this page)', 'Mithai in tins, candies and toffees.', 'Indian stores and festivals.'],
      ['Mukhwas and candies', 'Saunf, goli and mouth fresheners.', 'Counter sale.', 'mukhwas-confectionery'],
      ['Biscuits and bakery', 'Cookies and rusk.', 'Everyday sale.', 'biscuits-bakery'],
      ['Jaggery chikki', 'Nut and jaggery bar.', 'Snack shelf.', 'jaggery-chikki'],
    ],
    null,
    ['Shelf life in days: short-life sweets are ordered close to dispatch.', 'Milk content: dairy import rules may apply.', 'Festival date, counted back from arrival.', 'Food colours allowed in your country.'],
  ),
  'pickles-chutneys': g(
    [
      ['Pickles and chutneys (this page)', 'Mango, lime, mixed and regional; jars and pouches.', 'Indian meals.'],
      ['Sauces and condiments', 'Ketchup, pastes and Indian-Chinese sauces.', 'Retail and food service.', 'sauces-condiments'],
      ['Papad and traditional foods', 'Papad, fryums and khakhra.', 'The same meal and shelf.', 'papad-traditional-foods'],
      ['Mango ginger', 'Dried rhizome with a raw-mango aroma.', 'Pickle makers.', 'mango-ginger'],
    ],
    null,
    ['Glass jar or pouch: breakage against shelf look.', 'Oil leakage: ask for sealed caps and lined cartons.', 'Type of oil on the label, as some countries have rules on mustard oil.', 'Salt, acidity and preservative rules.', 'Shelf life on arrival.'],
  ),
  'papad-traditional-foods': g(
    [
      ['Papad and traditional foods (this page)', 'Papad, appalam, fryums and khakhra.', 'Indian grocers and restaurants.'],
      ['Snacks and namkeen', 'Ready to eat.', 'Impulse sale.', 'snacks-namkeen'],
      ['Pickles and chutneys', 'Jars and pouches.', 'The same meal.', 'pickles-chutneys'],
      ['Makhana and healthy snacks', 'Roasted and flavoured.', 'Lighter snack shelf.', 'makhana-healthy-snacks'],
    ],
    null,
    ['Ready to cook or ready to eat.', 'Breakage in thin papad.', 'Size and count per pack.', 'Moisture-proof packing.'],
  ),
  'tea-instant-beverages': g(
    [
      ['Loose leaf and CTC tea', 'Popular Indian brands in retail packs.', 'Homes and Indian grocers.'],
      ['Tea bags and instant mixes', 'Single cups.', 'Offices, hotels and supermarkets.'],
      ['Green tea leaves', 'Loose leaf or tea-bag cut in bulk.', 'Tea brands.', 'green-tea-leaves'],
      ['Tea masala', 'Spice mix for chai.', 'Sold with tea.', 'tea-masala'],
      ['Packaged coffee', 'Filter and instant.', 'The same shelf.', 'packaged-coffee'],
    ],
    null,
    ['Pesticide residue limits for tea in your market.', 'Milk or sugar in instant mixes: check the import rules.', 'Packing date and airtight inner bags.', 'Brand and pack-size mix.'],
  ),
  'packaged-coffee': g(
    [
      ['Filter coffee powder', 'Ground coffee, pure or blended with chicory.', 'Homes and restaurants.'],
      ['Instant coffee', 'Jars and pouches.', 'Grocers, offices and hotels.'],
      ['Ground coffee', 'Bulk ground coffee.', 'Own-label packers.', 'ground-coffee'],
      ['Roasted coffee beans', 'Bulk beans.', 'Cafés and roasters.', 'roasted-coffee-beans'],
    ],
    null,
    ['Chicory percentage on the label.', 'Roast and packing date.', 'Jar or pouch: weight and breakage.', 'Barrier packing that keeps the aroma.'],
  ),
  beverages: g(
    [
      ['Beverages (this page)', 'Soft drinks, juices, syrups and sharbats.', 'Indian grocers and restaurants.'],
      ['Tea and instant drinks', 'Dry packs, much lighter to ship.', 'Hot drinks shelf.', 'tea-instant-beverages'],
      ['Basil seeds (sabja)', 'Swell in water.', 'Falooda and sharbat.', 'basil-seeds'],
      ['Ready-to-eat food', 'Pouches and mixes.', 'The same order.', 'ready-to-eat-instant-food'],
    ],
    null,
    ['Weight: liquids are heavy, so plan the load by weight.', 'Ready drink or concentrate.', 'Colours, sweeteners and caffeine rules in your country.', 'Deposit or recycling marks on cans and bottles.', 'Frost and heat on the route.'],
  ),
  'dairy-products': g(
    [
      ['Shelf-stable dairy (this page)', 'Ghee, milk powder and condensed milk.', 'Countries that allow Indian dairy.'],
      ['Cooking oils and ghee', 'Vegetable oils, plus ghee.', 'Buyers who cannot import dairy can take the oils.', 'cooking-oils-ghee'],
      ['Sweets and confectionery', 'Mithai in tins; may contain milk.', 'Festival sale.', 'sweets-confectionery'],
      ['Tea and instant drinks', 'Leaf, CTC and tea bags.', 'Sold with milk powder.', 'tea-instant-beverages'],
    ],
    null,
    ['Import permission for Indian dairy: check this first.', 'Veterinary health certificate, where your country asks for one.', 'Cow or buffalo ghee on the label.', 'Shelf life on arrival, and tin or jar.'],
  ),
  jaggery: g(
    [
      ['Jaggery balls and powder (this page)', 'Unrefined cane jaggery in retail packs or bulk.', 'Grocery stores and sweet makers.'],
      ['Jaggery blocks', 'Solid blocks in bulk.', 'Sweet makers and repackers.', 'jaggery-blocks'],
      ['Jaggery powder', 'Free-flowing, easy to dose.', 'Bakery, tea and food makers.', 'jaggery-powder'],
      ['Jaggery cubes', 'Portion pieces.', 'Tea and table use.', 'jaggery-cubes'],
      ['Palm jaggery', 'Made from palm sap, not cane.', 'South Indian sweets.', 'palm-jaggery'],
    ],
    null,
    ['Balls, blocks or powder: powder is easier to weigh and mix.', 'Colour, and any clarifying agents used.', 'Moisture, and airtight packing.', 'Retail label or bulk carton.'],
  ),
  'makhana-healthy-snacks': g(
    [
      ['Packaged makhana and snacks (this page)', 'Raw or roasted and flavoured, in retail packs.', 'Grocers and health-food shelves.'],
      ['Bulk makhana', 'Fox nuts by size grade.', 'Snack makers and repackers.', 'makhana'],
      ['Snacks and namkeen', 'Bhujia, sev and chips.', 'Classic savoury shelf.', 'snacks-namkeen'],
      ['Roasted chana', 'Roasted chickpeas in bulk.', 'Snack packers.', 'roasted-chana'],
    ],
    null,
    ['Raw, or roasted and flavoured.', 'Volume: makhana is light, so it fills the space before the weight.', 'Crispness, and moisture-proof packs.', 'Oil and seasoning on the ingredient list.'],
  ),
  'personal-care': g(
    [
      ['Personal care (this page)', 'Hair oils, soaps and herbal cosmetics.', 'Indian stores and beauty shelves.'],
      ['Herbal hair colour', 'Henna-based shades.', 'Retail and own label.', 'herbal-henna-hair-colour'],
      ['Hair-care herb powders', 'Amla, reetha and shikakai.', 'Natural hair-wash buyers.', 'hair-care-herb-powders'],
      ['Household and home care', 'Detergents and cleaners.', 'The non-food aisle.', 'household-home-care'],
    ],
    null,
    ['Cosmetic registration or notification in your country, before you order.', 'Full ingredient list on the pack.', 'No medicine-type claims on the label.', 'Leak-proof caps on oils.', 'Stowage away from food, because of the scent.'],
  ),
  'household-home-care': g(
    [
      ['Household and home care (this page)', 'Detergents, dishwash, floor cleaners, fresheners and repellents.', 'Indian stores and distributors.'],
      ['Personal care', 'Hair oils and soaps.', 'The next shelf.', 'personal-care'],
      ['Pooja items', 'Agarbatti, dhoop and camphor.', 'Home and temple use.', 'pooja-items-agarbatti'],
      ['Kitchenware', 'Steel ware and tools.', 'Home shelves.', 'kitchenware-utensils'],
    ],
    null,
    ['Safety data sheets: aerosols and some liquids may ship as dangerous goods.', 'Pesticide registration for mosquito repellents in your country.', 'Hazard symbols and label language.', 'Leakage: keep liquids apart from food.'],
  ),
  'cooking-oils-ghee': g(
    [
      ['Groundnut and sunflower oil', 'Bottles, jars and tins.', 'Homes and restaurants.'],
      ['Mustard oil', 'Check the food rules of your country first.', 'Indian home cooking.'],
      ['Sesame and coconut oil', 'Bottles, jars and tins.', 'Regional Indian cooking.'],
      ['Ghee', 'Cow or buffalo; a dairy product.', 'Countries that allow Indian dairy.', 'dairy-products'],
    ],
    null,
    ['USA: expressed mustard oil can be held at the border because of its erucic acid (FDA Import Alert 26-04).', 'Dairy import permission, for ghee.', 'Bottle, jar or tin: weight and leakage.', 'Allergen wording for groundnut, sesame and mustard.', 'Refined, filtered or cold-pressed: name it on the order.'],
  ),
  'dry-fruits-nuts-seeds': g(
    [
      ['Dry fruits, nuts and seeds (this page)', 'Cashews, almonds, raisins, dates, figs and seeds.', 'Grocers, festivals and gift packs.'],
      ['Golden raisins', 'Bulk raisins.', 'Bakeries and repackers.', 'golden-raisins'],
      ['Chironji', 'Charoli kernels.', 'Indian sweets.', 'chironji-seeds'],
      ['Makhana', 'Fox nuts in bulk.', 'Snack makers.', 'makhana'],
    ],
    null,
    ['Country of origin of each item, printed on the pack.', 'Aflatoxin limits for nuts and figs in your market.', 'Grade and size, such as the cashew count.', 'Crop year, and rancidity in a sample.', 'Retail pack or bulk carton.'],
  ),
  'mukhwas-confectionery': g(
    [
      ['Mukhwas and candies (this page)', 'Sweet saunf, goli, candies and toffees.', 'Indian grocers and restaurants.'],
      ['Fennel seeds', 'Plain saunf in bulk.', 'Mukhwas makers.', 'fennel-seeds'],
      ['Sweets and confectionery', 'Mithai in tins.', 'Festival sale.', 'sweets-confectionery'],
      ['Green cardamom', 'Aromatic pods.', 'Mouth-freshener blends.', 'green-cardamom'],
    ],
    null,
    ['Full ingredient list, including any betel nut (supari).', 'Colours and silver leaf allowed in your country.', 'Safety rules for small candies in your country.', 'Jar, tin or sachet.'],
  ),
  'dehydrated-vegetables': g(
    [
      ['Packaged dehydrated vegetables (this page)', 'Onion, garlic, fenugreek leaves and mixes for retail.', 'Grocery shelves and kitchens.'],
      ['White onion flakes', 'Bulk flakes.', 'Food makers.', 'dehydrated-white-onion-flakes'],
      ['Garlic powder', 'Bulk powder.', 'Seasoning makers.', 'dehydrated-garlic-powder'],
      ['Fried onion (birista)', 'Crisp slices, catering and bulk packs.', 'Biryani and toppings.', 'fried-onion'],
      ['Tomato powder', 'Bulk powder.', 'Soups and seasoning.', 'tomato-powder'],
      ['Curry leaves', 'Dried whole leaf or powder.', 'South Indian cooking.', 'curry-leaves'],
    ],
    null,
    ['Flakes or powder.', 'Airtight, moisture-proof pouch.', 'Colour and rehydration of a sample.', 'Sulphite and allergen wording.', 'Microbiology report.'],
  ),
  'ayurveda-health-products': g(
    [
      ['Packaged Ayurvedic products (this page)', 'Tonics, churnas, chyawanprash and herbal juices.', 'Indian stores, where the rules allow.'],
      ['Triphala', 'Bulk three-fruit powder.', 'Makers with their own label.', 'triphala'],
      ['Botanical extracts', 'Standardised or ratio extracts.', 'Supplement brands.', 'botanical-extracts'],
      ['Personal care', 'Hair oils and herbal soaps.', 'Beauty and hair shelves.', 'personal-care'],
    ],
    null,
    ['Class in your country: food, supplement or medicine.', 'Heavy-metal test report for each lot.', 'Label claims: health wording is restricted in most markets.', 'Honey, ghee or other animal ingredients.', 'Shelf life left on arrival.'],
  ),
};
