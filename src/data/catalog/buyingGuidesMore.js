// Buying guides for varieties, powders and by-products: how each compares with its closest alternatives, when the crop
// arrives and what moves the price. Same shape as buyingGuides.js; `compare` titles the table "How it compares".
// Heat, colour and curcumin ranges repeat typicalSpecs.js. Crop months are the site's own spice guides or: Vikaspedia (chilli
// varieties, Lakadong, black turmeric, nutmeg), TNAU (Mundu, samba rice), Kerala Agricultural University (kasturi), Spices Board
// (ginger), arowest.com (shahi jeera). No `season` means no source was found: do not add months from memory.
export const g = (grades, season, price) => ({ compare: true, grades, ...(season && { season }), price });

export const MORE_GUIDES = {
  'black-salt': g(
    [
      ['Lumps', 'Fired salt as it leaves the kiln, broken into pieces.', 'Buyers who grind their own; keeps the aroma longest.'],
      ['Granules', 'Crushed and sieved to a table or blending grain.', 'Masala plants, table packs.'],
      ['Powder', 'Ground fine, pink-grey in colour.', 'Chaat masala, instant mixes, vegan recipes.'],
    ],
    null,
    [
      'The rock salt it is fired from, plus the fuel and the harad used in the kiln.',
      'Fineness: powder costs more than lumps, and cakes faster in a humid market.',
      'Pack: moisture-proof liners and retail printing add to a bulk bag price.',
    ],
  ),
  'rock-salt': g(
    [
      ['Crystal lumps', 'Mined crystal, clear to pink, washed and dried.', 'Grinders, salt blocks and tiles, retail crystal packs.'],
      ['Granules', 'Crushed to a table grain.', 'Table packs and fasting-food shelves.'],
      ['Powder', 'Ground fine.', 'Blending, masala plants, retail shakers.'],
    ],
    null,
    [
      'The mine, the crystal size and how far the colour is sorted — not the sodium chloride, which varies little.',
      'Freight weighs more here than in most food lines, because salt is dense and cheap by weight.',
      'Blocks and tiles are cut to size and cost far more per kilo than crushed salt.',
    ],
  ),
  // ── Whole chillies ──
  's10-chilli': g(
    [
      ['S10 (this page)', 'Guntur type; 18,000–40,000 SHU, 40–80 ASTA.', 'Powder, flakes and whole packs where price matters.'],
      ['Guntur Sannam S4', 'The benchmark Guntur chilli; 25,000–40,000 SHU, 60–100 ASTA.', 'Labels and recipes that name Sannam.', 'guntur-chilli'],
      ['334', 'Sold by number at Guntur; the same published ranges as S10.', 'Buyers whose recipe was set on 334.', '334-chilli'],
      ['Teja S17', 'Smaller and far hotter; 75,000–100,000 SHU.', 'Adding heat to an S10 powder.', 'teja-chilli'],
    ],
    [['Harvest', 'December–April in the Guntur belt of Andhra Pradesh.'], ['Best time to book', 'February–April, when S10 and S4 lots can be compared side by side.']],
    ['The gap between S10 and Sannam S4 on the day.', 'Stem removal, which adds labour but cuts grinding waste.', 'Pale or white-patched pods in the lot.'],
  ),
  '334-chilli': g(
    [
      ['334 (this page)', 'Sold by number; 18,000–40,000 SHU, 40–80 ASTA.', 'Everyday chilli powder and whole packs.'],
      ['Guntur Sannam S4', 'Close to 334, with a higher published colour of 60–100 ASTA.', 'Buyers who need the Sannam name.', 'guntur-chilli'],
      ['S10 (Super 10)', 'Same heat and colour range as 334.', 'A second offer to compare on price.', 's10-chilli'],
      ['Byadgi', 'Mild and much redder; 150–200 ASTA.', 'Blending with 334 to deepen the colour.', 'byadgi-chilli'],
    ],
    [['Harvest', 'December–April, traded at the Guntur market yard.'], ['After the season', 'Lots come from cold storage, so ask when the lot was stored.']],
    ['How strictly the seller separates 334 from Sannam.', 'Colour and gloss of the pods.', 'Share of broken pods and loose seed.', 'Cold-storage time for off-season orders.'],
  ),
  'teja-chilli': g(
    [
      ['Teja S17 (this page)', 'Small and slim; 75,000–100,000 SHU, 60–90 ASTA.', 'Hot sauce, hot powders and capsaicin extraction.'],
      ['Bird’s eye (dhani)', 'Tiny pods; about 94,000 SHU, a small crop.', 'Speciality hot sauces and pickles.', 'birds-eye-chilli'],
      ['Endo 5', '30,000–50,000 SHU with brighter colour.', 'Heat and colour from one chilli.', 'endo-5-chilli'],
      ['Guntur Sannam S4', '25,000–40,000 SHU.', 'General chilli powder.', 'guntur-chilli'],
    ],
    [['Harvest', 'December–April in Telangana and Andhra Pradesh.'], ['Main markets', 'Khammam and Warangal, with Guntur.'], ['Best time to book', 'February–April, soon after the new crop arrives.']],
    ['Tested heat: extractors pay for capsaicin, not for looks.', 'Demand from extraction plants.', 'Stemless or with stem.'],
  ),
  'byadgi-chilli': g(
    [
      ['Byadgi Dabbi', 'Short, plump and deeply wrinkled; the most colour and least heat.', 'Colour-led masalas and paprika oleoresin.'],
      ['Byadgi Kaddi', 'Longer and thinner; a little hotter, less colour.', 'Sambar and curry powders.'],
      ['Kashmiri', 'Milder still, at 1,000–2,000 SHU; 120–180 ASTA.', 'Bright red gravies with almost no heat.', 'kashmiri-chilli'],
      ['Wrinkled 273', '15,000–25,000 SHU, 80–120 ASTA.', 'Wrinkled pods with more bite.', 'wrinkled-273-chilli'],
    ],
    [['Harvest', 'January–May in Karnataka, traded at Byadgi market in Haveri.'], ['Best time to book', 'February–April, for the deepest colour. Colour fades in storage.']],
    ['ASTA colour value: each step up costs more.', 'Dabbi or Kaddi.', 'Buying by oleoresin plants.', 'Aflatoxin limit of your market.'],
  ),
  'wrinkled-273-chilli': g(
    [
      ['Wrinkled 273 (this page)', 'Long, wrinkled pods; 15,000–25,000 SHU, 80–120 ASTA.', 'Powders that need colour and some heat.'],
      ['Byadgi', 'Deeper colour at 150–200 ASTA; 8,000–15,000 SHU.', 'Colour-led blends.', 'byadgi-chilli'],
      ['Resham Patti', 'Thin skin; 20,000–30,000 SHU, 80–120 ASTA.', 'Gujarati cooking and blended powders.', 'resham-patti-chilli'],
      ['DD', 'Slightly wrinkled; 30,000–40,000 SHU, 100–140 ASTA.', 'Masalas that need a stronger bite.', 'dd-chilli'],
    ],
    [['Harvest', 'December–April in Andhra Pradesh and Karnataka.'], ['Best time to book', 'February–April, when the new crop is in the market.']],
    ['Pod length and an even, wrinkled look.', 'Colour and heat on the lot report.', 'Share of broken pods.'],
  ),
  'resham-patti-chilli': g(
    [
      ['Resham Patti (this page)', 'Thin skin, bright red; 20,000–30,000 SHU, 80–120 ASTA.', 'Gujarati food and balanced chilli powders.'],
      ['Wrinkled 273', '15,000–25,000 SHU with the same colour range.', 'A slightly milder choice with wrinkled pods.', 'wrinkled-273-chilli'],
      ['Kashmiri', 'Very mild; 120–180 ASTA.', 'More red, almost no heat.', 'kashmiri-chilli'],
      ['Guntur Sannam S4', '25,000–40,000 SHU, 60–100 ASTA.', 'More heat and larger volumes.', 'guntur-chilli'],
    ],
    null,
    ['Colour and thin, clean skin.', 'Stemless or with stem.', 'Colour and heat on the lot report.'],
  ),
  'endo-5-chilli': g(
    [
      ['Endo 5 (this page)', 'Bright red; 30,000–50,000 SHU, 80–110 ASTA.', 'Whole packs, flakes and medium-hot powder.'],
      ['DD', 'Darker red; 30,000–40,000 SHU, 100–140 ASTA.', 'Masalas that need a deeper colour.', 'dd-chilli'],
      ['Teja S17', '75,000–100,000 SHU, 60–90 ASTA.', 'Maximum heat.', 'teja-chilli'],
      ['Wonder Hot', 'Longer pods; 80–110 ASTA.', 'Whole-chilli packs with a large pod.', 'wonder-hot-chilli'],
    ],
    [['Harvest', 'December–April in Andhra Pradesh and Telangana.'], ['Best time to book', 'February–April, when the new crop is in the market.']],
    ['Brightness of the red, the main reason to buy it.', 'Tested heat, as sellers publish different ranges.', 'Colour sorting for whole-chilli packs.'],
  ),
  'wonder-hot-chilli': g(
    [
      ['Wonder Hot (this page)', 'Long, deep red pods; 80–110 ASTA, heat tested per lot.', 'Whole-chilli packs and colour in powders.'],
      ['Endo 5', '30,000–50,000 SHU with the same colour range.', 'A known heat range with bright colour.', 'endo-5-chilli'],
      ['DD', '100–140 ASTA, 30,000–40,000 SHU.', 'Deeper colour for masala grinding.', 'dd-chilli'],
    ],
    [['Harvest', 'December–April around Warangal and Khammam, Telangana.'], ['Best time to book', 'February–April, when the new crop is in the market.']],
    ['Length and wholeness of the pods.', 'Depth of colour.', 'Hand sorting for retail packs.'],
  ),
  'dd-chilli': g(
    [
      ['DD (this page)', 'Dark red; 30,000–40,000 SHU, 100–140 ASTA.', 'Masalas that need colour and bite from one chilli.'],
      ['Byadgi', '8,000–15,000 SHU, 150–200 ASTA.', 'More colour, less heat.', 'byadgi-chilli'],
      ['Endo 5', '30,000–50,000 SHU, 80–110 ASTA.', 'Similar heat, brighter and less deep.', 'endo-5-chilli'],
      ['Guntur Sannam S4', '25,000–40,000 SHU, 60–100 ASTA.', 'Everyday powder at volume.', 'guntur-chilli'],
    ],
    null,
    ['Colour above 100 ASTA, which is more than the usual Guntur range.', 'Tested heat.', 'Discoloured or broken pods in the lot.'],
  ),
  'mundu-chilli': g(
    [
      ['Ramnad Mundu', 'Round pods from Ramanathapuram, Tamil Nadu.', 'Tempering, sambar and chutneys.'],
      ['Anantapur Mundu', 'Round pods from Anantapur, Andhra Pradesh.', 'Whole-chilli packs and wholesale.'],
      ['Guntur Sannam S4', 'Long pods; 25,000–40,000 SHU.', 'Grinding, where the pod shape does not matter.', 'guntur-chilli'],
    ],
    [['Ramnad crop', 'Sown about October and harvested February–March.'], ['Market arrivals', 'About March–May in Tamil Nadu.'], ['Order early', 'Most of the Ramnad crop is eaten in and around Chennai, so export lots are limited.']],
    ['Whole pods: broken ones cannot be fried whole.', 'Which of the two areas the lot comes from.', 'Even size and colour.'],
  ),
  'birds-eye-chilli': g(
    [
      ['Bird’s eye (this page)', 'Tiny pods of Capsicum frutescens; about 94,000 SHU, 42 ASTA.', 'Hot sauce, pickles and extracts.'],
      ['Teja S17', 'Larger pods; 75,000–100,000 SHU, sold at volume.', 'The same heat class in container loads.', 'teja-chilli'],
      ['Teja chilli powder', 'Ground Teja.', 'Heat without grinding.', 'teja-chilli-powder'],
    ],
    [['Harvest', 'October–December in Mizoram and parts of Manipur.'], ['Order early', 'The crop is small, so agree the quantity before you plan a container.']],
    ['Tested capsaicin.', 'Transport from the north-east to the port.', 'Size of the crop that year.'],
  ),
  // ── Chilli powders, flakes and seeds ──
  'kashmiri-chilli-powder': g(
    [
      ['Kashmiri powder (this page)', 'Pods of 1,000–2,000 SHU and 120–180 ASTA.', 'Tandoori, gravies and sauces that must stay mild.'],
      ['Byadgi powder', 'Pods of 8,000–15,000 SHU and 150–200 ASTA.', 'Darker red with a little bite.', 'byadgi-chilli-powder'],
      ['Red chilli powder (blend)', 'Blended to your colour and heat.', 'One powder for everything.', 'red-chilli-powder'],
    ],
    [['New-crop pods', 'February–April. Powder ground then has the freshest colour.'], ['Rest of the year', 'Ground from cold-stored pods, to order.']],
    ['ASTA colour of the pods used.', 'Whether it is one variety or a blend.', 'Sudan dye, aflatoxin and residue tests.', 'Retail packing with your label.'],
  ),
  'byadgi-chilli-powder': g(
    [
      ['Byadgi powder (this page)', 'Pods of 150–200 ASTA and 8,000–15,000 SHU.', 'Sambar, curry masala and dark red sauces.'],
      ['Kashmiri powder', 'Milder and brighter; 120–180 ASTA.', 'Colour with almost no heat.', 'kashmiri-chilli-powder'],
      ['Guntur powder', 'Hotter; 60–100 ASTA.', 'Heat first, colour second.', 'guntur-chilli-powder'],
    ],
    [['New-crop pods', 'From January at Byadgi market in Karnataka.'], ['Best time to book', 'February–April, before colour starts to fade in storage.']],
    ['Dabbi pods, which carry more colour than Kaddi.', 'Your ASTA target.', 'Demand for the same pods from oleoresin makers.'],
  ),
  'guntur-chilli-powder': g(
    [
      ['Guntur powder (this page)', 'Sannam S4 pods of 25,000–40,000 SHU and 60–100 ASTA.', 'Everyday hot powder for retail and food service.'],
      ['Teja powder', 'Pods of 75,000–100,000 SHU.', 'Adding heat in small amounts.', 'teja-chilli-powder'],
      ['Byadgi powder', 'Mild with deep colour.', 'Blending with Guntur for a redder powder.', 'byadgi-chilli-powder'],
    ],
    [['New-crop pods', 'February–April, close to our own unit in Guntur.'], ['Rest of the year', 'Ground from cold-stored Sannam pods.']],
    ['Sannam prices at the Guntur market yard.', 'How much seed is ground in: more seed gives a paler powder.', 'Mesh and steam sterilisation.'],
  ),
  'teja-chilli-powder': g(
    [
      ['Teja powder (this page)', 'Teja S17 pods of 75,000–100,000 SHU.', 'Hot sauce, noodles and snack seasoning.'],
      ['Guntur powder', 'Pods of 25,000–40,000 SHU.', 'A hot powder that can be used by the spoon.', 'guntur-chilli-powder'],
      ['Red chilli powder (blend)', 'Heat set to your target.', 'A finished blend, ready to pack.', 'red-chilli-powder'],
    ],
    [['New-crop pods', 'February–April from Khammam, Warangal and Guntur.'], ['Rest of the year', 'Ground to order from cold storage.']],
    ['Tested SHU of the powder, not the pods.', 'Export demand for whole Teja.', 'Dust control in grinding and packing.'],
  ),
  'red-chilli-flakes': g(
    [
      ['Flakes with seeds', 'Pods crushed with the seed left in; speckled look.', 'Pizza sachets, table shakers and pasta.'],
      ['Flakes without seeds', 'Seed sieved out; redder and more even.', 'Sauces, sausages and seasonings.'],
      ['Coarse crush', 'Larger pieces, up to 5 mm.', 'Marinades, pastes and rubs.'],
      ['Red chilli powder', 'Ground fine, 40–80 mesh.', 'Even colour with no visible pieces.', 'red-chilli-powder'],
    ],
    [['New-crop pods', 'February–April. Crushing runs all year from cold-stored pods.'], ['Best time to book', 'February–April, soon after the new crop arrives.']],
    ['Seed content: seedless flakes need more chilli per kilo.', 'Particle size and how tightly it is sieved.', 'Steam sterilisation for ready-to-eat food.', 'Chilli variety chosen for heat or colour.'],
  ),
  'chilli-seeds': g(
    [
      ['Chilli seeds (this page)', 'Seed separated in destemming and crushing; 18–22% oil.', 'Seed oil, seasoning blends and feed.'],
      ['Red chilli flakes', 'Crushed pods, with or without seed.', 'Visible chilli in food.', 'red-chilli-flakes'],
      ['Red chilli powder', 'Ground pods.', 'Colour and heat.', 'red-chilli-powder'],
    ],
    [['Supply', 'Follows the chilli harvest, December–April. Mills also crush cold-stored pods later in the year.']],
    ['Oil content, for extractors.', 'Pieces of pod and stalk left in the seed.', 'How much chilli is being crushed: it is a by-product.'],
  ),
  // ── Turmeric ──
  'erode-turmeric': g(
    [
      ['Erode (this page)', 'Short, slightly bent fingers; GI range 2.5–4.5% curcumin.', 'All-round grinding and polished whole packs.'],
      ['Salem', 'Longer fingers; about 4.75% curcumin for the local type.', 'Whole-finger packs.', 'salem-turmeric'],
      ['Nizamabad', 'Volume origin; about 2–4%.', 'Powder bought on price.', 'nizamabad-turmeric'],
      ['Alleppey', 'About 4–7%.', 'Extraction and food colour.', 'alleppey-turmeric'],
    ],
    [['Harvest', 'January–March in western Tamil Nadu.'], ['Arrivals', 'New crop from about February at Erode, one of India’s largest turmeric markets.']],
    ['Turmeric prices at Erode market.', 'Fingers or bulbs: bulbs usually cost less.', 'Single or double polish.', 'Your minimum curcumin.'],
  ),
  'salem-turmeric': g(
    [
      ['Salem (this page)', 'Large rhizomes, long fingers; about 4.75% curcumin for the local type.', 'Whole-finger packs, cutting and slicing.'],
      ['Erode', 'Shorter, slightly bent fingers; 2.5–4.5%.', 'Grinding, with a GI origin name.', 'erode-turmeric'],
      ['Rajapuri', 'Thick, plump fingers; 2.8–4.3%.', 'Buyers who sell on bold size.', 'rajapuri-turmeric'],
      ['Turmeric slices', 'Dried cut pieces, 3–5 mm.', 'Tea and extraction, already cut.', 'cut-turmeric'],
    ],
    [['Harvest', 'January–March in Tamil Nadu.'], ['Best time to book', 'February–April, once the new crop is dried and polished.']],
    ['Finger length and how few are broken.', 'Polish and evenness of colour.', 'Curcumin on the lot report.'],
  ),
  'nizamabad-turmeric': g(
    [
      ['Nizamabad fingers', 'Side shoots, boiled, dried and polished; about 2–4% curcumin.', 'Turmeric powder and wholesale.'],
      ['Nizamabad bulbs', 'The round mother rhizome.', 'Lower-cost grinding.'],
      ['Erode', 'GI range 2.5–4.5%.', 'Buyers who want a named GI origin.', 'erode-turmeric'],
      ['Turmeric powder', 'Ground at our Nizamabad unit.', 'Buyers without a mill.', 'turmeric-powder'],
    ],
    [['Harvest', 'January–March in Telangana.'], ['Arrivals', 'New-crop fingers reach Nizamabad market from about February.']],
    ['Size of the Telangana and Maharashtra crop.', 'Finger to bulb ratio in the lot.', 'Lead and residue testing for strict markets.'],
  ),
  'rajapuri-turmeric': g(
    [
      ['Rajapuri (this page)', 'Bold, plump fingers from Sangli; GI range 2.8–4.3% curcumin.', 'Whole turmeric sold on size and looks.'],
      ['Salem', 'Longer, slimmer fingers; about 4.75% for the local type.', 'Even whole-finger packs.', 'salem-turmeric'],
      ['Nizamabad', 'About 2–4%.', 'Large powder contracts.', 'nizamabad-turmeric'],
    ],
    [['Harvest', 'January–March in Maharashtra.'], ['Arrivals', 'New-crop fingers reach Sangli from about February.']],
    ['Thickness of the finger.', 'Polish and colour.', 'Curcumin on the lot report.'],
  ),
  'alleppey-turmeric': g(
    [
      ['Alleppey (this page)', 'Kerala fingers; about 4–7% curcumin.', 'Oleoresin, curcumin extraction and food colour.'],
      ['Lakadong', 'GI range 6.8–7.8%; a small crop.', 'Premium retail and high-curcumin powder.', 'lakadong-turmeric'],
      ['Erode', '2.5–4.5%.', 'Cooking turmeric at a lower price.', 'erode-turmeric'],
      ['Turmeric extract 95%', 'Concentrated curcuminoids.', 'Supplements that need a fixed dose.', 'curcumin-extract'],
    ],
    [['Harvest', 'January–March in Kerala.'], ['Best time to book', 'February–April, soon after harvest.']],
    ['Curcumin per kilo: compare offers on this, not only on price per tonne.', 'Buying by extractors.', 'Test method: HPLC and spectrophotometric results differ.'],
  ),
  'lakadong-turmeric': g(
    [
      ['Lakadong (this page)', 'Meghalaya; GI range 6.8–7.8% curcumin.', 'Premium whole or dried rhizome, supplements and extraction.'],
      ['Lakadong powder', 'The same turmeric, ground.', 'Retail tins and drink mixes.', 'lakadong-turmeric-powder'],
      ['Alleppey', 'About 4–7%.', 'Colour and extraction in larger lots.', 'alleppey-turmeric'],
    ],
    [['Harvest', 'December–February in the Jaintia Hills, about nine months after sowing.'], ['Order early', 'The crop is small, so book before the harvest ends.']],
    ['Small crop from one area.', 'Tested curcumin on the lot.', 'Road transport from Meghalaya to the port.', 'Proof of origin.'],
  ),
  'lakadong-turmeric-powder': g(
    [
      ['Lakadong powder (this page)', 'GI range 6.8–7.8% curcumin.', 'Premium retail packs, golden-milk mixes and drinks.'],
      ['Turmeric powder', 'Standard powder with your minimum curcumin.', 'Cooking, curry powder and food service.', 'turmeric-powder'],
      ['Turmeric extract 95%', 'At least 95% curcuminoids.', 'Capsules and tablets.', 'curcumin-extract'],
    ],
    [['Fresh grinding', 'After the December–February harvest is dried.'], ['Order early', 'Reserve a year’s need in one booking if your label promises a curcumin figure.']],
    ['Curcumin tested on the powder itself.', 'Share of the small Meghalaya crop still free.', 'Heavy-metal and residue tests.', 'Tins, pouches or bulk bags.'],
  ),
  'cut-turmeric': g(
    [
      ['Slices, 3–5 mm', 'Dried cut rhizome; mixed shapes.', 'Extraction, grinding and decoctions.'],
      ['Cut and sifted (C&S)', 'Cut to a size range with dust sieved out.', 'Loose herbal tea and infusions.'],
      ['Tea-bag cut (TBC)', 'Finer and free-flowing.', 'Tea-bag machines.'],
      ['Turmeric fingers', 'Whole and polished.', 'Buyers who cut or grind themselves.', 'turmeric-fingers'],
    ],
    [['New crop', 'Follows the turmeric harvest, January–March.'], ['Ordering', 'C&S and TBC are cut to your sieve range.']],
    ['How narrow your sieve range is: tighter cuts lose more material.', 'Organic or conventional.', 'Steam sterilisation for tea.', 'Curcumin minimum.'],
  ),
  'curcumin-extract': g(
    [
      ['Turmeric extract 95% (this page)', 'At least 95% curcuminoids by HPLC.', 'Capsules, tablets and food colour.'],
      ['Lakadong turmeric powder', '6.8–7.8% curcumin, ground whole.', 'Foods that want “just turmeric” on the label.', 'lakadong-turmeric-powder'],
      ['Alleppey turmeric', 'About 4–7%, whole fingers.', 'Making your own extract.', 'alleppey-turmeric'],
    ],
    null,
    ['Curcuminoid content and the solvent used.', 'Price and curcumin of the turmeric crop.', 'Residual-solvent and heavy-metal limits.', 'Mesh and flow, for capsule filling.'],
  ),
  'black-turmeric': g(
    [
      ['Black turmeric (this page)', 'Curcuma caesia; bluish-black flesh.', 'Herbal and cosmetic makers.'],
      ['Wild turmeric', 'Curcuma aromatica; fragrant.', 'Face packs and soaps.', 'wild-turmeric'],
      ['Turmeric fingers', 'Curcuma longa; orange flesh.', 'Cooking and food colour.', 'turmeric-fingers'],
    ],
    [['Harvest', 'Once a year, about mid-January, some nine months after planting.'], ['Order early', 'Supply is limited, so ask about quantity before you fix a shipping date.']],
    ['How dark the cut surface is.', 'Whether the lot is dried rhizome or powder.', 'Very small supply.'],
  ),
  'wild-turmeric': g(
    [
      ['Wild turmeric (this page)', 'Curcuma aromatica (kasturi haldi); fragrant.', 'Face packs, soaps and ubtan.'],
      ['Black turmeric', 'Curcuma caesia; bluish-black.', 'Herbal products.', 'black-turmeric'],
      ['Turmeric powder', 'Curcuma longa; stains skin and cloth.', 'Food only.', 'turmeric-powder'],
    ],
    [['Harvest', 'About seven months after planting, when the leaves dry up.']],
    ['Aroma of the lot.', 'Correct species: write Curcuma aromatica on the order.', 'Fine mesh for cosmetics.'],
  ),
  // ── Ginger ──
  'dry-ginger': g(
    [
      ['Unbleached', 'Natural buff-brown; total ash up to 8%, calcium oxide up to 1.1%.', 'Buyers who do not accept lime-treated ginger; tea and extraction.'],
      ['Bleached (limed)', 'Whiter; total ash up to 12%, calcium oxide up to 2.5%.', 'Markets that buy on a white look.'],
      ['Ginger slices', '3–5 mm or tea-bag cut.', 'Tea packers and easier grinding.', 'cut-ginger'],
      ['Dry ginger powder', 'Ground to your mesh.', 'Bakery, drinks and blends.', 'dry-ginger-powder'],
    ],
    [['Harvest', 'About December–January. Ginger for drying is left until fully mature, 210–240 days after planting.'], ['Best time to book', 'From about February, once new lots are fully dried.']],
    ['Price of fresh ginger, the raw material.', 'Size and how well it is peeled.', 'Volatile oil and fibre.', 'Ethylene-oxide certificate for the EU.'],
  ),
  'dry-ginger-powder': g(
    [
      ['Dry ginger powder (this page)', 'Milled dried ginger; at least 1.5% volatile oil.', 'Bakery, tea masala, drinks and blends.'],
      ['Dry ginger, whole', 'Keeps its oil longest.', 'Buyers who grind fresh.', 'dry-ginger'],
      ['Ginger extract and oleoresin', 'Concentrated flavour.', 'Soft drinks and seasonings with a fixed strength.', 'ginger-extract'],
    ],
    [['New-crop ginger', 'Harvested about December–January, then dried and ground.'], ['Best time to book', 'From about February, for powder ground from new ginger.']],
    ['Price of whole dry ginger.', 'Mesh size.', 'Steam sterilisation for food that is not cooked again.', 'Unbleached raw material.'],
  ),
  'cut-ginger': g(
    [
      ['Slices, 3–5 mm', 'Dried cut rhizome.', 'Extraction, grinding and decoctions.'],
      ['Tea-bag cut (TBC)', 'Fine and even.', 'Tea-bag machines and infusions.'],
      ['Dry ginger, whole', 'Uncut rhizomes.', 'Buyers who want their own cut.', 'dry-ginger'],
      ['Dry ginger powder', 'Fully ground.', 'Mixes that dissolve or bake in.', 'dry-ginger-powder'],
    ],
    [['New crop', 'Follows the ginger harvest, about December–January.'], ['Best time to book', 'From about February, once new lots are fully dried.']],
    ['Cut size and dust allowed.', 'Volatile oil left after drying.', 'Microbiology and steam treatment for tea.'],
  ),
  'ginger-extract': g(
    [
      ['Ginger oleoresin', 'Dark, thick liquid with aroma and bite.', 'Drinks, sauces, meat and bakery.'],
      ['Extract powder, 5% gingerols', 'Standardised on a carrier.', 'Capsules and functional drinks.'],
      ['Dry ginger powder', 'Whole ground ginger.', 'Foods that want plain ginger on the label.', 'dry-ginger-powder'],
    ],
    null,
    ['Volatile oil and pungency you specify.', 'Price of dry ginger.', 'Residual-solvent limits.', 'Carrier and its share in the powder.'],
  ),
  'mango-ginger': g(
    [
      ['Mango ginger (this page)', 'Curcuma amada; smells of raw mango.', 'Pickles, chutneys and herbal products.'],
      ['Dry ginger', 'Zingiber officinale; hot and sharp.', 'Baking, tea and spice blends.', 'dry-ginger'],
      ['Turmeric fingers', 'Curcuma longa; for colour.', 'Curry powder and cooking.', 'turmeric-fingers'],
    ],
    null,
    ['Aroma left after drying.', 'Dried rhizome, slices or powder.', 'Size of the order.'],
  ),
  // ── Seed spices ──
  'cumin-powder': g(
    [
      ['Cumin powder (this page)', 'Ground cumin, 40–80 mesh.', 'Seasonings, sauces and retail jars.'],
      ['Cumin seeds', 'Whole; aroma keeps longer.', 'Tempering, and buyers with a mill.', 'cumin-seeds'],
      ['Coriander powder', 'Milder and sweeter.', 'The usual partner in curry and taco blends.', 'coriander-powder'],
    ],
    [['New-crop seed', 'February–April; arrivals peak at Unjha in March and April.'], ['Best time to book', 'From March, for powder ground from new seed.']],
    ['Cumin seed price at Unjha.', 'Purity of the seed ground: 99% or Sortex-cleaned.', 'Steam sterilisation.', 'Residue limits, strictest for the EU.'],
  ),
  'coriander-powder': g(
    [
      ['Coriander powder (this page)', 'Ground seed, 40–80 mesh.', 'Curry powder, sauces and retail packs.'],
      ['Coriander seeds', 'Whole Eagle, Scooter or Parrot grades.', 'Buyers who grind or split.', 'coriander-seeds'],
      ['Cumin powder', 'Stronger and earthier.', 'Blending, in smaller amounts.', 'cumin-powder'],
    ],
    [['New-crop seed', 'February–April, mainly Rajasthan and Madhya Pradesh.'], ['Best time to book', 'Soon after harvest, when new seed has its best colour.']],
    ['Greenness of the seed.', 'Coriander prices after harvest.', 'Mesh and husk content.'],
  ),
  'shahi-jeera': g(
    [
      ['Shahi jeera (this page)', 'Bunium persicum; thin, dark and sweet-smelling.', 'Biryani, korma and premium blends.'],
      ['Cumin seeds', 'Cuminum cyminum; larger, brown and earthy.', 'Everyday cooking and curry powder.', 'cumin-seeds'],
      ['Nigella (kalonji)', 'Nigella sativa; black and angular.', 'Breads and pickles.', 'nigella-seeds'],
    ],
    [['Region', 'Jammu and Kashmir, Himachal Pradesh and Uttarakhand, at about 1,800–3,300 m.'], ['Harvest', 'End of June to mid-July.'], ['Order early', 'It is sold in smaller lots than cumin.']],
    ['Size of the Himalayan crop.', 'Purity of the lot.', 'Aroma and volatile oil.'],
  ),
  // ── Nutmeg and mace ──
  nutmeg: g(
    [
      ['80/90 count', '80–90 kernels to the pound; larger.', 'Retail packs and grating.'],
      ['110/120 count', '110–120 kernels to the pound; smaller.', 'Grinding and wholesale.'],
      ['In shell', 'Kernel still in its shell; keeps longer.', 'Long storage. You pay freight on the shell.'],
      ['Shrivelled or broken', 'Lower cost.', 'Oil and oleoresin.'],
    ],
    [['Harvest', 'Peaks June–August in Kerala. This is the monsoon, so lots need careful drying.'], ['Best time to book', 'After the rains, when lots are fully dried and tested.']],
    ['Count per pound.', 'Aflatoxin result, which decides if a lot can go to the EU.', 'Shell on or off.', 'Kerala crop and drying weather.'],
  ),
  'nutmeg-powder': g(
    [
      ['Nutmeg powder (this page)', 'Ground kernels, 40–80 mesh.', 'Bakery, desserts and sausage mixes.'],
      ['Nutmeg, whole', 'Oil stays inside until grated.', 'Longer storage.', 'nutmeg'],
      ['Mace powder', 'Lighter colour, softer taste.', 'Pale sauces and light cakes.', 'mace-powder'],
    ],
    [['Raw material', 'Kerala nutmeg, harvested mainly June–August.'], ['Ordering', 'Ground to order. Take smaller lots more often for the best aroma.']],
    ['Quality of the kernels ground: whole or shrivelled.', 'Aflatoxin limit.', 'Mesh size.'],
  ),
  mace: g(
    [
      ['Whole blades', 'Lace-like pieces, orange-red.', 'Retail jars and premium masala.'],
      ['Broken mace', 'Pieces of the same blades.', 'Grinding and oleoresin.'],
      ['Mace powder', 'Ground, at least 5% volatile oil.', 'Sausages, sauces and bakery.', 'mace-powder'],
      ['Nutmeg', 'The seed inside the mace.', 'A stronger, darker spice.', 'nutmeg'],
    ],
    [['Harvest', 'With nutmeg, mainly June–August in Kerala.'], ['Colour', 'Scarlet when fresh. It fades towards yellowish brown in drying, and hot-air drying keeps the colour better than sun drying.']],
    ['Colour and whole blades.', 'Yield: about 1.3 kg of mace for 9 kg of dry nutmeg in one research-institute variety.', 'Freedom from Bombay mace, which Indian food standards do not allow to be sold as mace.'],
  ),
  'mace-powder': g(
    [
      ['Mace powder (this page)', 'Ground javitri; at least 5% volatile oil.', 'Sausages, cream sauces and biryani masala.'],
      ['Mace, whole', 'Blades or broken pieces.', 'Buyers who grind fresh.', 'mace'],
      ['Nutmeg powder', 'Darker and heavier in taste.', 'Baking and desserts.', 'nutmeg-powder'],
    ],
    [['Raw material', 'Kerala mace, collected with the nutmeg harvest.'], ['Ordering', 'Ground to order in small lots, because the aroma is lost quickly.']],
    ['Price of whole mace.', 'Volatile oil on the lot report.', 'Test for Bombay mace.'],
  ),
  // ── Cardamom ──
  'green-cardamom-powder': g(
    [
      ['Cardamom powder (this page)', 'Ground seeds only; at least 3% volatile oil.', 'Sweets, bakery, ice cream and coffee blends.'],
      ['Green cardamom pods', 'Whole, by size and colour.', 'Gulf coffee, retail and longer storage.', 'green-cardamom'],
      ['Green cardamom husk', 'The outer skin; mild aroma.', 'Tea and masala makers who want a mild cardamom aroma.', 'green-cardamom-husk'],
    ],
    [['New-crop pods', 'August–February in Kerala, in several pickings.'], ['Best time to book', 'During the harvest, while new pods are arriving.']],
    ['Cardamom auction prices.', 'Seeds only, or husk ground in.', 'Volatile oil you ask for.'],
  ),
  'green-cardamom-husk': g(
    [
      ['Green cardamom husk (this page)', 'The dry outer skin, left when pods are opened for seed.', 'Tea masala, flavoured tea, masala blends and oil extraction.'],
      ['Green cardamom pods', 'Whole pods with the seeds inside.', 'Full cardamom flavour and retail packs.', 'green-cardamom'],
      ['Green cardamom powder', 'Ground seeds only.', 'Sweets and bakery.', 'green-cardamom-powder'],
    ],
    [['New crop', 'Follows the pod harvest, August–February in Kerala.'], ['Supply', 'A by-product of seed and powder making, so the quantity depends on how many pods are being opened.']],
    ['Green colour and clean, dry skin.', 'Seeds and seed dust left in the husk.', 'Aroma of the lot.', 'Freight: husk is light for its volume, so ask for the container load before you compare prices.'],
  ),
  'black-cardamom': g(
    [
      ['Badadana', 'Large pods.', 'Retail packs and biryani masala.'],
      ['Chotadana', 'Small pods.', 'Grinding and garam masala.'],
      ['Seeds', 'Taken out of the pod.', 'Blenders who do not want the husk.'],
      ['Green cardamom', 'A different spice: sweet, not smoky.', 'Sweets, coffee and tea.', 'green-cardamom'],
    ],
    [['Harvest', 'From about August–September in Sikkim, with timing that differs by altitude. In Nepal it peaks in October–November.'], ['Auctions', 'Spices Board prices are published for Singtam and Gangtok in Sikkim and Siliguri in West Bengal.']],
    ['Pod size.', 'Even drying without burnt pods.', 'The crop in Nepal, the largest producer, which is also sold through Siliguri.', 'Ethylene-oxide certificate for the EU.'],
  ),
  // ── Tamarind ──
  tamarind: g(
    [
      ['Seedless pulp', 'Seeds and most fibre removed; usually in blocks.', 'Sauces, chutneys, drinks and retail blocks.'],
      ['Whole pods', 'In the shell, as picked.', 'Ethnic retail and snacking.'],
      ['Tamarind pulp powder', 'Dried and free-flowing; sour.', 'Dry seasonings and instant mixes.', 'tamarind-pulp-powder'],
      ['Tamarind seed', 'What is left after the pulp is removed.', 'Gum and kernel powder makers.', 'tamarind-seed'],
    ],
    [['Harvest', 'About January–April in Karnataka, Tamil Nadu, Andhra Pradesh and Telangana.'], ['Best time to book', 'March–May, for the lightest colour. Pulp darkens with age.']],
    ['Colour: light red to brown is graded apart from black.', 'Seed and fibre left in the pulp.', 'Moisture, because you pay for the weight.', 'Storage after the season.'],
  ),
  'tamarind-pulp-powder': g(
    [
      ['Pulp powder (this page)', 'Dried tamarind fruit, often with a carrier; sour.', 'Seasonings, rasam and sambar mixes, drinks.'],
      ['Tamarind pulp', 'Seedless blocks.', 'Sauces and kitchens that soak and strain.', 'tamarind'],
      ['Tamarind kernel powder', 'From the seed; thick, not sour.', 'Textiles, paper and food thickening.', 'tamarind-kernel-powder'],
    ],
    [['Raw material', 'New-crop pulp from about January to April.'], ['Ordering', 'Dried to order. Keep it sealed, because it cakes in damp air.']],
    ['Share of tamarind against carrier.', 'Acidity you need.', 'Price of new-crop pulp.', 'Moisture-proof packing.'],
  ),
  'tamarind-kernel-powder': g(
    [
      ['Industrial grade', 'Set by viscosity and mesh.', 'Textile printing, paper, jute and board.'],
      ['Food grade', 'Cleaner, with microbiology tested.', 'Jellies, sauces and confectionery.'],
      ['Guar gum', 'From the guar bean; the conventional thickener in textile printing.', 'Buyers comparing the two on viscosity and price.', 'guar-gum'],
      ['Tamarind seed', 'Whole or decorticated kernel.', 'Millers who make their own powder.', 'tamarind-seed'],
    ],
    [['Seed supply', 'Follows the tamarind harvest, about January–April.']],
    ['Viscosity, with the test method named.', 'Protein, at least 15%.', 'Price of guar gum, which it can replace in some uses.', 'Food or industrial grade.'],
  ),
  'tamarind-seed': g(
    [
      ['Whole seed', 'Brown coat still on.', 'Processors who remove the coat themselves.'],
      ['Decorticated kernel', 'Coat removed.', 'Direct milling to kernel powder.'],
      ['Tamarind kernel powder', 'Already milled.', 'Users of the thickener.', 'tamarind-kernel-powder'],
    ],
    [['Main supply', 'Follows the tamarind harvest, about January–April.']],
    ['Whole seed or kernel.', 'Insect damage in storage.', 'Demand from kernel-powder mills.'],
  ),
  // ── Oilseeds, psyllium, rice ──
  'black-sesame': g(
    [
      ['Black sesame, natural', 'Unhulled, at least 46% oil.', 'Asian desserts, pastes and oil.'],
      ['Black sesame, colour-sorted', 'Sorted to lower the share of brown seed.', 'Toppings, where every seed is seen.'],
      ['Natural white sesame', 'Unhulled white.', 'Tahini, oil and bakery.', 'natural-white-sesame'],
      ['Hulled white sesame', 'Skin removed.', 'Buns, tahini and sweets.', 'hulled-white-sesame'],
    ],
    [['Kharif crop', 'Sown June–July in Gujarat and ready in 75–100 days, so about September–October.'], ['Summer crop', 'Sown January–February in Gujarat, with arrivals to about late May.']],
    ['Share of brown or faded seed.', 'Rain at sowing and at harvest.', 'Salmonella and ethylene-oxide testing for the EU.'],
  ),
  'psyllium-seeds': g(
    [
      ['Psyllium seeds (this page)', 'Whole Plantago ovata seed.', 'Mills that make their own husk.'],
      ['Psyllium husk', 'The outer layer, removed by milling.', 'Fibre products, ready to pack.', 'psyllium-husk'],
      ['Psyllium husk powder', 'Milled husk, 40–100 mesh.', 'Drink mixes and gluten-free baking.', 'psyllium-husk-powder'],
    ],
    [['Sowing', 'November, in north Gujarat and Rajasthan.'], ['Harvest', 'February–March. Rain at this stage can ruin the crop.'], ['Best time to book', 'March–May, straight after arrivals.']],
    ['Weather in the last weeks before harvest.', 'Purity after Sortex cleaning.', 'Demand for husk.'],
  ),
  'psyllium-husk-powder': g(
    [
      ['40 mesh', 'Coarser; thickens more slowly.', 'Mixes that need time to stir.'],
      ['60 mesh', 'Medium.', 'A middle choice for blends.'],
      ['100 mesh', 'Fine; thickens fastest.', 'Smooth mixes and fine baking.'],
      ['Psyllium husk', 'Whole flakes, not milled.', 'Retail packs and buyers who mill.', 'psyllium-husk'],
    ],
    [['Raw material', 'Husk from the February–March seed harvest.']],
    ['Purity of the husk that is milled.', 'Mesh size.', 'Swell volume, at least 40 ml/g.', 'Microbiology and steam or heat treatment.'],
  ),
  'jeera-samba-rice': g(
    [
      ['Jeera samba (this page)', 'Tiny aromatic grain, 3.5–4.5 mm.', 'Tamil and Kerala biryani, ghee rice.'],
      ['1121 basmati', 'Extra-long grain.', 'North Indian and Gulf biryani.', '1121-basmati-rice'],
      ['Gobindobhog', 'Short, bold, buttery aroma.', 'Kheer and Bengali cooking.', 'gobindobhog-rice'],
      ['Ponni rice', 'Medium grain, not aromatic.', 'Daily meals in Tamil homes.', 'ponni-rice'],
    ],
    [['Season', 'Sown from about August for the samba season in Tamil Nadu. The crop takes 125–130 days, so it is ready from about December.']],
    ['Aroma of the lot.', 'The paddy crop in Tamil Nadu.', 'Broken grains.', 'Small retail packs for Indian grocers.'],
  ),
  // ── New spice pages (23 Dec 2026) ──
  'white-pepper': g(
    [
      ['White pepper (this page)', 'Ripe berries without skin; pale, sharp, no dark specks.', 'Sauces, soups and pepper mixes.'],
      ['White pepper powder', 'The same berries, ground.', 'Seasoning and meat products.', 'white-pepper-powder'],
      ['Black pepper', 'Dried with the skin on; more aroma.', 'Table pepper and masalas.', 'black-pepper'],
      ['Long pepper', 'A related spike, hot and slightly sweet.', 'Specialty jars and Ayurvedic mixes.', 'long-pepper'],
    ],
    null,
    ['Price of black pepper, the raw material.', 'Weight lost with the skin.', 'Bulk density and colour.', 'Share of black berries.', 'Clean smell and low microbial count.'],
  ),
  'long-pepper': g(
    [
      ['Long pepper (this page)', 'Dried spikes of Piper longum.', 'Ayurvedic mixes, pickles and specialty spice.'],
      ['Black pepper', 'Round berries; more pungent aroma.', 'Everyday pepper.', 'black-pepper'],
      ['White pepper', 'Skinned berries; pale and sharp.', 'Light sauces.', 'white-pepper'],
      ['Dry ginger', 'The third part of trikatu.', 'Ayurvedic and tea mixes.', 'dry-ginger'],
    ],
    null,
    ['Spike size and unbroken spikes.', 'Dryness and freedom from mould.', 'Stalk and dust.', 'Farmed or hill-collected lots.'],
  ),
  asafoetida: g(
    [
      ['Compounded lumps (bandhani hing)', 'Resin, gum arabic and flour pressed into lumps.', 'Traders and kitchens that like to break or grind fresh.'],
      ['Granules', 'Small free-flowing pieces that melt in hot oil.', 'Food factories and catering.'],
      ['Asafoetida powder', 'The easiest form to measure.', 'Retail jars and masala makers.', 'asafoetida-powder'],
      ['Pure resin (hing or hingra)', 'Very strong and sticky; imported.', 'Hing blenders, by enquiry only.'],
    ],
    null,
    ['Share and origin of the resin.', 'Exchange rate, because the resin is imported.', 'Wheat or rice flour base.', 'Pack: sealed tins, jars or lined cartons.'],
  ),
  'asafoetida-powder': g(
    [
      ['Asafoetida powder (this page)', 'Compounded, free flowing; white or yellow.', 'Retail jars, namkeen, papad and masalas.'],
      ['Lumps and granules', 'Same compound in larger pieces.', 'Catering and traders.', 'asafoetida'],
      ['Dehydrated garlic powder', 'A different savoury note; not for no-garlic recipes.', 'Seasonings.', 'dehydrated-garlic-powder'],
    ],
    null,
    ['Alcoholic extract: the measure of strength.', 'Wheat or rice flour base.', 'Yellow or white.', 'Jar, tin or bulk pack.'],
  ),
  'kasuri-methi': g(
    [
      ['Whole dried leaves', 'Green leaf with little stalk.', 'Retail pouches and restaurants.'],
      ['Crushed leaves', 'Smaller pieces; packs more weight per carton.', 'Food factories and bakeries.'],
      ['Fenugreek seeds', 'The seed: bitter, nutty and hard.', 'Pickles, masalas and extraction.', 'fenugreek-seeds'],
      ['Fenugreek powder', 'Ground seed, not leaf.', 'Curry powders.', 'fenugreek-powder'],
    ],
    [['Crop', 'Sown in the second half of October around Nagaur, Rajasthan.'], ['Cuttings', 'First cut 30–35 days after sowing, then every 10–15 days, until about the first half of April.']],
    ['Green colour and aroma.', 'Which cutting the leaf comes from.', 'Stalk, sand and dust.', 'Freight: a 20 ft container holds only about 5–7 MT.'],
  ),
  'dried-raw-mango-slices': g(
    [
      ['Dried raw mango slices (this page)', 'Whole or broken sour slices.', 'Grinding, pickles and dals.'],
      ['Amchur powder', 'The slices, ground.', 'Seasoning and masalas.', 'amchur-powder'],
      ['Tamarind', 'Dark, sticky and fruitier.', 'Sauces and sambar.', 'tamarind'],
      ['Anardana', 'Dried pomegranate seed; dark and fruity.', 'Chole and chutneys.', 'anardana'],
    ],
    null,
    ['The raw mango crop of the year.', 'Pale or dark slices.', 'Moisture and insect damage.', 'Age of the lot: fresh slices are more sour and cleaner.'],
  ),
  'amchur-powder': g(
    [
      ['Amchur powder (this page)', 'Pale, dry sourness of green mango.', 'Chaat masala, snacks and samosa filling.'],
      ['Dried raw mango slices', 'Whole amchur, to grind yourself.', 'Millers and pickle makers.', 'dried-raw-mango-slices'],
      ['Tamarind pulp powder', 'Fruitier and browner; often with a carrier.', 'Rasam, sauces and drinks.', 'tamarind-pulp-powder'],
      ['Anardana powder', 'Dark, coarse and fruity.', 'Chole masala and chutneys.', 'anardana-powder'],
    ],
    null,
    ['Acidity.', 'Pale colour.', 'Salted or unsalted.', 'Mesh and flow: damp powder cakes.'],
  ),
  anardana: g(
    [
      ['Anardana (this page)', 'Whole dried seeds with pulp.', 'Chutneys, chole and breads.'],
      ['Anardana powder', 'The same seeds, ground coarse.', 'Masalas and marinades.', 'anardana-powder'],
      ['Dried raw mango slices', 'Paler and sharper.', 'Amchur and pickles.', 'dried-raw-mango-slices'],
      ['Chole masala', 'A ready blend that uses anardana.', 'Chickpea curry.', 'chole-masala'],
    ],
    [['Collection', 'Wild sour pomegranate ripens from August to October in the Himalayan hills; the seeds are then sun-dried.']],
    ['The wild crop of the season.', 'Sourness.', 'Dark red colour and dryness.', 'Cleaning: skin, membrane and grit.'],
  ),
  'anardana-powder': g(
    [
      ['Anardana powder (this page)', 'Dark, coarse and fruity-sour.', 'Chole masala, chutneys and kebabs.'],
      ['Anardana, whole', 'Whole seeds with pulp.', 'Buyers who grind fresh.', 'anardana'],
      ['Amchur powder', 'Pale, dry and sharper.', 'Snack seasoning.', 'amchur-powder'],
    ],
    null,
    ['Price of whole anardana.', 'Sourness and colour.', 'Mesh: coarse flows better.', 'Moisture-proof packing.'],
  ),
  'stone-flower': g(
    [
      ['Whole flakes', 'Large, curled pieces, dark on one side.', 'Retail pouches and restaurants.'],
      ['Cleaned pieces', 'Smaller flakes, sifted free of bark and grit.', 'Masala makers.'],
      ['Biryani masala', 'A ready blend; stone flower can be added.', 'Rice dishes.', 'biryani-masala'],
      ['Meat masala', 'A dark, strong blend.', 'Slow-cooked curries.', 'meat-masala'],
    ],
    null,
    ['Cleaning loss: bark, moss and grit.', 'Flake size and colour.', 'Dryness.', 'Freight: flakes are light and fill the carton by volume.'],
  ),
  'panch-phoron': g(
    [
      ['Panch phoron (this page)', 'Five whole seeds, mixed.', 'Dals, vegetables and pickles.'],
      ['Nigella seeds', 'One of the five, on its own.', 'Breads and pickles.', 'nigella-seeds'],
      ['Fennel seeds', 'The sweet part of the mix.', 'Tea, sweets and spice.', 'fennel-seeds'],
      ['Garam masala', 'A ground blend, added late.', 'Curries.', 'garam-masala'],
    ],
    null,
    ['Prices of cumin, fennel, fenugreek, nigella and mustard.', 'Your ratio.', 'Purity of each seed.', 'Retail pouch or bulk bag.'],
  ),
  'white-pepper-powder': g(
    [
      ['White pepper powder (this page)', 'Pale; no dark specks.', 'White sauces, soups and noodles.'],
      ['White pepper, whole', 'Keeps its flavour longer.', 'Grinders and pepper mixes.', 'white-pepper'],
      ['Black pepper powder', 'Darker, with more aroma.', 'Seasoning and masalas.', 'black-pepper-powder'],
    ],
    null,
    ['Price of whole white pepper.', 'Mesh.', 'Colour and clean smell.', 'Steam sterilisation and microbiology.'],
  ),
  'clove-powder': g(
    [
      ['Clove powder (this page)', 'Ground buds; at least 16% volatile oil.', 'Masalas, bakery and meat products.'],
      ['Cloves, whole', 'Whole buds, graded.', 'Retail and grinding.', 'cloves'],
      ['Cinnamon powder', 'Milder and sweeter.', 'Bakery.', 'cinnamon-powder'],
      ['Nutmeg powder', 'Warm and nutty.', 'Bakery and sausages.', 'nutmeg-powder'],
    ],
    null,
    ['World clove market.', 'Volatile oil.', 'Freedom from ground stems (crude fibre).', 'Mesh and lined packing.'],
  ),
  'cinnamon-powder': g(
    [
      ['Cinnamon powder (this page)', 'True cinnamon, Cinnamomum verum; mild and light brown.', 'Desserts, cereals and tea.'],
      ['Cassia powder', 'Stronger, redder and usually cheaper.', 'Buns, biscuits and curry blends.', 'cassia-powder'],
      ['Cinnamon, whole', 'Quills and broken bark.', 'Retail and food service.', 'cinnamon'],
    ],
    null,
    ['True cinnamon or cassia: state the botanical name.', 'Coumarin limit.', 'Volatile oil.', 'Mesh.'],
  ),
  'cassia-powder': g(
    [
      ['Cassia powder (this page)', 'Strong, sweet and reddish brown.', 'Bakery, cinnamon sugar and masalas.'],
      ['Cinnamon powder', 'Milder, with little coumarin.', 'Daily-use and children’s foods.', 'cinnamon-powder'],
      ['Cassia, whole', 'Thick bark, at least 2% v/w oil.', 'Grinding and retail.', 'cassia'],
    ],
    null,
    ['Volatile oil.', 'Coumarin limit in your market.', 'Label name: cassia or cinnamon.', 'Mesh.'],
  ),
  'bay-leaf-powder': g(
    [
      ['Bay leaf powder (this page)', 'Ground tejpatta; cinnamon-clove aroma.', 'Masalas, soups and rice mixes.'],
      ['Bay leaves, whole', 'Whole or crushed leaf.', 'Retail and restaurants.', 'bay-leaves'],
      ['Cassia powder', 'Bark of a related tree; sweeter.', 'Bakery and masalas.', 'cassia-powder'],
    ],
    null,
    ['Green colour of the leaf.', 'Fine mesh: the leaf is fibrous.', 'Stems ground in.', 'Steam sterilisation.'],
  ),
  'sambar-masala': g(
    [
      ['Sambar masala (this page)', 'Coriander, chilli and roasted dal; thickens the stew.', 'Sambar for rice, idli and dosa.'],
      ['Rasam powder', 'Pepper and cumin lead; thin and sharp.', 'Rasam.', 'rasam-powder'],
      ['Curry powder', 'Turmeric base, no dal.', 'Western-style curries.', 'curry-powder'],
      ['Toor dal', 'The dal used in sambar.', 'A matching line.', 'split-toor-dal'],
    ],
    null,
    ['Chilli level and colour.', 'Share of dal in the recipe.', 'Hing on a wheat or rice base.', 'Bulk bag or retail box.'],
  ),
  'rasam-powder': g(
    [
      ['Rasam powder (this page)', 'Black pepper, cumin and coriander.', 'Rasam and soups.'],
      ['Sambar masala', 'Thicker and milder.', 'Lentil stew.', 'sambar-masala'],
      ['Tamarind pulp powder', 'The sour part of rasam.', 'Instant rasam mixes.', 'tamarind-pulp-powder'],
    ],
    null,
    ['Share of black pepper.', 'Coarse or fine grind.', 'With or without salt.', 'Bulk bag or retail box.'],
  ),
  'tandoori-masala': g(
    [
      ['Tandoori masala (this page)', 'Red, smoky-warm marinade blend.', 'Chicken, paneer and fish.'],
      ['Chicken masala', 'Cooked into a gravy.', 'Chicken curry.', 'chicken-masala'],
      ['Kashmiri chilli powder', 'Red colour with mild heat.', 'Extra colour.', 'kashmiri-chilli-powder'],
      ['Kasuri methi', 'The leaf note in many tandoori recipes.', 'Finishing.', 'kasuri-methi'],
    ],
    null,
    ['Colour from chilli alone or with food colour.', 'Heat.', 'Salt level.', 'Catering bag or retail box.'],
  ),
  'chicken-masala': g(
    [
      ['Chicken masala (this page)', 'Full curry blend; cooked in from the start.', 'Chicken gravies.'],
      ['Meat masala', 'Darker and stronger.', 'Mutton, lamb and beef.', 'meat-masala'],
      ['Tandoori masala', 'A marinade for grilling.', 'Tikka and tandoori.', 'tandoori-masala'],
      ['Garam masala', 'Warm spices only; added late.', 'Finishing.', 'garam-masala'],
    ],
    null,
    ['Heat and colour.', 'Share of coriander and turmeric.', 'Salt level.', 'Bulk bag or retail box.'],
  ),
  'meat-masala': g(
    [
      ['Meat masala (this page)', 'Dark, with pepper, clove and black cardamom.', 'Mutton, lamb and beef.'],
      ['Chicken masala', 'Lighter and quicker to cook.', 'Chicken gravies.', 'chicken-masala'],
      ['Biryani masala', 'Aromatic blend for rice.', 'Biryani.', 'biryani-masala'],
      ['Garam masala', 'Warm spices only.', 'Finishing.', 'garam-masala'],
    ],
    null,
    ['Share of pepper, clove and cardamom.', 'Dark colour.', 'Coarse or fine grind.', 'Steam-sterilised spices for processors.'],
  ),
  'jaljeera-powder': g(
    [
      ['Jaljeera powder (this page)', 'Cumin, mint and black salt; stirred into water.', 'Drinks and soda.'],
      ['Pani puri masala', 'Hotter and more sour.', 'Water for pani puri.', 'pani-puri-masala'],
      ['Chaat masala', 'Sprinkled dry on food.', 'Fruit and snacks.', 'chaat-masala'],
      ['Cumin powder', 'Single spice.', 'Your own blend.', 'cumin-powder'],
    ],
    null,
    ['Share of cumin and mint.', 'Salt level.', 'Sachet, jar or bulk pack.', 'Moisture-proof film.'],
  ),
  'pani-puri-masala': g(
    [
      ['Pani puri masala (this page)', 'Hot, sour and minty.', 'Spiced water for golgappa.'],
      ['Jaljeera powder', 'Milder; made to drink.', 'Cumin water.', 'jaljeera-powder'],
      ['Chaat masala', 'Dry finishing blend.', 'Snacks and fruit.', 'chaat-masala'],
      ['Tamarind', 'For the sweet-sour chutney.', 'A matching line.', 'tamarind'],
    ],
    null,
    ['Chilli and black pepper level.', 'Sourness.', 'Salt level.', 'Moisture-proof packing.'],
  ),
};
