// Typical specifications for products without their own list: one set per product group (category/subcategory),
// plus product values that differ from the group (markers, colour, size). These are usual trade values; final
// specifications are confirmed per contract and lot with a certificate of analysis (see SPEC_DISCLAIMER).
// Packaged FMCG is left out on purpose: specifications there belong to each brand.
import { ITEMS, CONTAINERS } from '../containerLoad.js';

const MICRO = { 'Total Plate Count': 'Max 100,000 cfu/g', 'E. coli': 'Absent in 1 g', Salmonella: 'Absent in 25 g' };
const HERB = { Moisture: 'Max 10.0%', 'Total Ash': 'Max 8.0%', 'Acid Insoluble Ash': 'Max 2.0%', 'Foreign Matter': 'Max 2.0%', Identity: 'Macroscopic, microscopic and TLC', 'Heavy metals': 'Within market limits; tested on request' };
// Limits for roots, rhizomes, barks, leaves and fruits: The Ayurvedic Pharmacopoeia of India, Part I, read December 2026 (archive.org). In percent:
// foreign matter, total ash, acid-insoluble ash, alcohol- and water-soluble extractive, volatile oil. Moisture is the trade limit.
const PHARMA = (foreign, ash, acid, alcohol, water, oil) => ({
  ...(foreign && { 'Foreign Matter': `Max ${foreign}%` }), 'Total Ash': `Max ${ash}%`, 'Acid Insoluble Ash': acid ? `Max ${acid}%` : null,
  'Alcohol-soluble extractive': `Min ${alcohol}%`, 'Water-soluble extractive': `Min ${water}%`, ...(oil && { 'Volatile oil': `Min ${oil}%` }),
  'Reference standard': 'Ayurvedic Pharmacopoeia of India, Part I',
});
// Kitchen herbs: Indian limits, FSSAI chapter 2.9 (2.9.35, 2.9.38 to 2.9.42; version of 1 August 2025). Ash and oil on dry basis.
const KITCHEN_HERB = (clause, moisture, foreign, extraneous, ash, acid, oil) => ({
  Moisture: `Max ${moisture}%`, 'Foreign Matter': `Max ${foreign}%`, 'Extraneous vegetable matter': `Max ${extraneous}%`, 'Total Ash': `Max ${ash}%`, 'Acid Insoluble Ash': `Max ${acid}%`,
  'Volatile oil': `Min ${oil} ml/100 g`, 'Reference standard': `FSSAI ${clause} (India)`, ...MICRO,
});
const PULSE = { Moisture: 'Max 12.0%', 'Foreign Matter': 'Max 0.5%', 'Damaged / discoloured': 'Max 2.0%', 'Weevilled grains': 'Max 1.0%', 'Other edible grains': 'Max 1.0%', Cleaning: 'Machine-cleaned / Sortex' };
const SEEDSPICE = { Purity: '99% / 99.5% (Sortex on request)', Moisture: 'Max 10.0%', 'Total Ash': 'Max 9.0%', 'Acid Insoluble Ash': 'Max 1.5%', 'Foreign Matter': 'Max 1.0%' };
const POWDER = { Mesh: '40 – 80 mesh (to specification)', Moisture: 'Max 10.0%', 'Total Ash': 'Max 8.0%', 'Acid Insoluble Ash': 'Max 1.5%', ...MICRO };
const CHILLI = { Purity: null, Moisture: 'Max 11.0%', 'Total Ash': 'Max 8.0%', 'Acid Insoluble Ash': 'Max 1.3%', 'Broken pods': 'Max 5%', 'Loose seeds': 'Max 2%', Aflatoxin: 'Within market limits; tested per lot', 'Foreign Matter': 'Max 1.0%' };
// Ground chilli: FSSAI 2.9.3 limits; colour and heat are quoted for the whole pods, because the powder also depends on seed content.
const CHILLI_POWDER = (asta, shu) => ({ 'Colour (ASTA)': `Set per order; whole pods ${asta}`, 'Pungency (SHU)': `Set per order; whole pods ${shu}`, 'Acid Insoluble Ash': 'Max 1.3%', 'Non-volatile ether extract': 'Min 12.0%', 'Crude fibre': 'Max 30.0%', 'Aflatoxin / Ochratoxin': 'Within market limits; tested per lot', 'Sudan Dye (1,2,3,4)': 'Strictly Negative' });
// Heat and colour: ranges published by Indian chilli exporters (S10, 334, DD, Mundu, Endo 5, Wonder Hot) and the Spices Board
// of India (bird's eye). 'Tested per lot' stays where the published figures disagree or come from one seller only.
// Curcumin by origin: GI ranges (ICRIER turmeric report), TNAU for Salem, exporters' published ranges for Nizamabad and Alleppey.
const TURMERIC = { Purity: null, Moisture: 'Max 10.0%', 'Total Ash': 'Max 7.0%', 'Acid Insoluble Ash': 'Max 1.5%', 'Foreign Matter': 'Max 1.0%', Lead: 'Within market limits; tested per lot' };
// Dried onion, garlic and vegetables stay inside the Indian limits (FSSAI 2.9.26, 2.9.28 and 2.3.36, 2025 versions): moisture 8%
// for cuts and 5% for powders, acid-insoluble ash 0.5%, peroxidase negative. Onion and garlic cuts keep the 6% exporters quote.
const DRIED = { 'Acid Insoluble Ash': 'Max 0.5% (dry basis)', Peroxidase: 'Negative', ...MICRO };
const ONION = { Moisture: 'Max 6.0%', Colour: 'White to creamy', 'Dark specks / skins': 'Max 1%', 'Total Ash': 'Max 5.0% (dry basis)', 'Extraneous matter': 'Max 0.5%', ...DRIED, 'Total Plate Count': 'Max 100,000 cfu/g (max 10,000 steam-sterilised)' };
const GARLIC = { ...ONION, Colour: 'White to pale cream', 'Volatile organic sulphur': 'Min 0.3% (dry basis)' };
const DRIED_POWDER = { Moisture: 'Max 5.0%', 'Stalks, peel and scorched pieces': null, Flow: 'Free-flowing, no lumps' };
const VEGETABLE = { Moisture: 'Max 8.0%', 'Stalks, peel and scorched pieces': 'Free from', ...DRIED };
const RICE = { Moisture: 'Max 14.0%', Broken: 'Max 5% (other grades on request)', Purity: 'Min 95%', 'Damaged / discoloured': 'Max 1.0%', 'Chalky grains': 'Max 3.0%', Cleaning: 'Sortex cleaned' };
// Basmati shape, elongation, amylose, foreign matter: India's basmati export rules (S.O. 67(E) 2016, APEDA eligibility sheet).
const BASMATI = { 'Average grain length': 'Min 7.0 mm', 'Length-to-breadth ratio': 'Min 3.5', 'Elongation on cooking': 'Min 1.7 times (raw), 1.5 times (sella)', Amylose: '20% – 25%', Moisture: 'Max 13.0%', Broken: 'Max 1% / 2%', Purity: 'Min 95% basmati', 'Damaged / discoloured': 'Max 1.0%', 'Chalky grains': 'Max 3.0% (raw)', 'Foreign Matter': 'Max 0.1%', Ageing: '6 – 12 months on request' };
const FLOUR = { Moisture: 'Max 13.0%', 'Total Ash': 'Max 1.5%', 'Acid Insoluble Ash': 'Max 0.1%', Mesh: 'To specification', ...MICRO };
// Whole food millets: inside the FSSAI limits (moisture 13%, extraneous 1%, other grains 2%), at the tighter values sellers publish.
const MILLET = { Purity: '99% (99.5% Sortex on request)', Moisture: 'Max 12.0%', 'Foreign Matter': 'Max 0.5%', 'Other edible grains': 'Max 1.0%', 'Weevilled grains': 'Max 1.0%', Cleaning: 'Machine-cleaned, destoned / Sortex' };
const HULLED = { Form: 'Hulled, ready to cook, or in the husk' };
const STAPLE = { Moisture: 'Max 13.0%', 'Foreign Matter': 'Max 0.5%', ...MICRO };
const OILSEED = { Purity: 'Min 99%', Moisture: 'Max 8.0%', 'Oil content': 'To specification', 'Foreign Matter': 'Max 1.0%', 'Damaged seeds': 'Max 2.0%' };
const PEANUT = { Moisture: 'Max 7.0%', 'Oil content': '44% – 48%', Aflatoxin: 'Max 4 ppb (EU) / 20 ppb' };
const MEAL = { Protein: 'To specification', 'Fat / oil': 'Max 2.0%', Fibre: 'Max 12.0%', Moisture: 'Max 12.0%', 'Sand / silica': 'Max 2.5%', Aflatoxin: 'Max 50 ppb' };
const FEEDGRAIN = { Moisture: 'Max 14.0%', 'Foreign Matter': 'Max 2.0%', 'Damaged grains': 'Max 3.0%', 'Broken grains': 'Max 3.0%', Aflatoxin: 'Max 20 ppb' };
const BIRD = { Purity: 'Min 99%', Moisture: 'Max 12.0%', Dust: 'Max 0.5%', 'Foreign Matter': 'Max 1.0%', Germination: 'Treated / non-germinating on request' };
const GUM = { Moisture: 'Max 14.0%', 'Total Ash': 'Max 4.0%', 'Acid Insoluble Matter': 'Max 1.0%', 'Foreign Matter': 'Max 1.0%', Grade: 'Food / industrial / pharmaceutical' };
const EXTRACT = { Form: 'Fine powder', 'Loss on drying': 'Max 5.0%', Mesh: '80 mesh', 'Extraction solvent': 'Water, ethanol or a water and ethanol mixture; named on the certificate', 'Residual solvents': 'Within pharmacopoeial limits; tested on request', Identity: 'HPTLC or HPLC against a reference standard', 'Pesticide residues': 'Within the limits of your market; tested on request', 'Heavy metals': 'Max 10 ppm (total)', 'Total Plate Count': 'Max 10,000 cfu/g', 'Yeast & Mould': 'Max 100 cfu/g', Salmonella: 'Absent in 25 g' };
// FSSAI clause 2.8.4(2), cane jaggery or cane gur, on dry weight basis (reducing-sugar minimum in force
// since 1 September 2023). Added colour is not permitted; sodium bicarbonate used to clarify juice must be food grade.
const JAGGERY = { Colour: 'Golden to brown', Moisture: 'Max 7.0%', Sucrose: 'Min 70.0%', 'Total sugars': 'Min 90.0%', 'Reducing sugars': '5.5% – 20.0%', 'Sulphated ash': 'Max 4.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Extraneous matter': 'Max 2.0%', 'Added colour': 'None', Additives: 'Chemical-free on request' };
// FSSAI clause 2.8.4(1), gur or jaggery boiled from palmyra, date or coconut palm sap, on dry weight basis.
const PALMJAG = { Colour: 'Dark brown', Moisture: 'Max 10.0%', 'Total sugars (as invert sugar)': 'Min 90.0%', Sucrose: 'Min 60.0%', 'Total Ash': 'Max 6.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Extraneous matter': 'Max 2.0%', 'Sulphated ash': null, 'Total sugars': null, 'Reducing sugars': null, 'Added colour': 'None' };
// FSSAI clause 2.10.2(1.4), roasted and ground coffee, on dry basis. Ground coffee must also be free from husk.
const ROASTCOFFEE = { Moisture: 'Max 5.0%', 'Total Ash': '3.0% – 6.0%', 'Acid Insoluble Ash': 'Max 0.1%', 'Water-soluble ash': 'Min 65% of total ash', 'Aqueous extract': '26.0% – 35.0%', Caffeine: 'Min 1.0%', 'Added colour or flavour': 'None' };
// FSSAI clause 2.10.2(2), soluble (instant) coffee powder: no chicory or any other added substance.
const INSTANT = { Moisture: 'Max 4.0%', 'Total Ash': 'Max 12.0%', Caffeine: 'Min 2.8%', 'Solubility, boiling water': 'Dissolves in 30 seconds', 'Solubility, cold water': 'Dissolves in 3 minutes at 16 ± 2 °C', Chicory: 'None' };
// FSSAI clause 2.10.1(1), tea, on material oven-dried at 103 ± 2 °C. Added colouring matter is not permitted.
const TEA = { 'Total Ash': '4.0% – 8.0%', 'Water-soluble ash': 'Min 45% of total ash', 'Alkalinity of ash (as KOH)': '1.0% – 3.0%', 'Acid Insoluble Ash': 'Max 1.0%', 'Water extract': 'Min 32.0%', 'Crude Fibre': 'Max 16.5%', 'Iron filings': 'Max 125 mg/kg', 'Added colour': 'None', Moisture: 'Max 8.0%', 'Foreign Matter': null, Identity: null, 'Heavy metals': 'Within market limits; tested on request', Stems: null };
const COFFEE = { Moisture: 'Max 12.5%', 'Screen size': 'By grade (e.g. 17/18 for AA)', Defects: 'By grade', 'Foreign Matter': 'Max 0.5%', Cup: 'Clean; sample cupped before shipment' };

export const GROUP_SPECS = {
  'indian-spices/whole-spices': SEEDSPICE,
  'indian-spices/spice-powders': POWDER,
  'herbs-botanicals/roots-root-products': HERB,
  'herbs-botanicals/rhizomes': HERB,
  'herbs-botanicals/barks-woods': { ...HERB, 'Total Ash': 'Max 10.0%' },
  'herbs-botanicals/leaves-leaf-products': { ...HERB, 'Total Ash': 'Max 12.0%', 'Stems': 'Max 3.0%' },
  'herbs-botanicals/fruits-fruit-products': { ...HERB, 'Total Ash': 'Max 7.0%' },
  'herbs-botanicals/seeds-seed-products': { Purity: 'Min 98%', Moisture: 'Max 10.0%', 'Foreign Matter': 'Max 2.0%', 'Damaged seeds': 'Max 3.0%', Identity: 'Macroscopic check' },
  'herbs-botanicals/specialty-functional-botanicals': HERB,
  'herbs-botanicals/gums-botanical-resins': GUM,
  'herbs-botanicals/botanical-extracts': EXTRACT,
  'herbs-botanicals/henna-natural-dyes': { Mesh: '150 – 200 mesh', Moisture: 'Max 8.0%', 'Sand / silica': 'Max 1.0%', Additives: 'None (pure plant powder)' },
  'superfoods-functional-seeds/psyllium-products': { Purity: '85% – 99% (by grade)', Moisture: 'Max 10.0%', 'Total Ash': 'Max 4.0%', ...MICRO },
  'superfoods-functional-seeds/moringa-functional-seeds': { Purity: 'Min 99%', Moisture: 'Max 8.0%', 'Foreign Matter': 'Max 1.0%', ...MICRO },
  // Quinoa and amaranth: inside the FSSAI chapter 2.4 limits
  'superfoods-functional-seeds/quinoa-amaranth': { Purity: 'Min 99.5%', Moisture: 'Max 12.0%', 'Foreign Matter': 'Max 0.5%', 'Damaged grains': 'Max 3.0%', Saponin: 'Max 0.1% (washed)', ...MICRO },
  'dehydrated-onion-garlic/dehydrated-onion': ONION,
  'dehydrated-onion-garlic/dehydrated-garlic': GARLIC,
  'dehydrated-onion-garlic/dehydrated-vegetables': VEGETABLE,
  'coconut-products/dried-coconut-derivatives': { Moisture: 'Max 6.0%', 'Free Fatty Acid': 'Max 0.3%', 'Oil content': 'Min 60%', ...MICRO },
  'pulses-legumes/chickpeas-chana': PULSE,
  'pulses-legumes/pigeon-peas-tur-arhar': PULSE,
  'pulses-legumes/green-gram-moong': PULSE,
  'pulses-legumes/black-gram-urad': PULSE,
  'pulses-legumes/lentils-masoor': PULSE,
  'pulses-legumes/peas-beans-other-pulses': PULSE,
  'rice/basmati-rice': BASMATI,
  'rice/non-basmati-rice': RICE,
  'rice/processing-forms': RICE,
  'flours-milling/wheat-flour': FLOUR,
  'flours-milling/pulse-rice-millet-flours': FLOUR,
  'flours-milling/milling-by-products': MEAL,
  'flours-milling/whole-millets': MILLET,
  'flours-milling/flakes-grits-starches': STAPLE,
  'oilseeds/sesame-seeds': OILSEED,
  'oilseeds/groundnuts-other-oilseeds': OILSEED,
  'oilseeds/oilseed-meals-de-oiled-cakes': MEAL,
  'indian-coffee/coffee-products': COFFEE,
  'animal-bird-feed/feed-grains': FEEDGRAIN,
  'animal-bird-feed/bird-feed-ingredients': BIRD,
  'animal-bird-feed/meals-milling-by-products': MEAL,
  // Raisins: FSSAI chapter 2.3 allows 15% moisture and 2% damaged berries
  'raisins/raisin-products': { Moisture: 'Max 15.0%', 'Size': 'By grade', 'Foreign Matter': 'Max 0.1%', 'Damaged berries': 'Max 2.0%', 'Sulphur dioxide': 'Within market limits; tested per lot', Cleaning: 'Washed, cleaned, oiled on request' },
  // Cashew: AGMARK grade counts, FSSAI chapter 2.3 limits for kernels
  'raisins/cashew-kernels': { Grade: 'W180, W210, W240, W320, W450, W500; splits, butts, LWP, SWP, BB', 'Kernels per pound': 'W180 170–180, W210 200–210, W240 220–240, W320 300–320, W450 400–450, W500 450–500', Moisture: 'Max 5.0%', 'Broken kernels': 'Max 5% (whole grades, at packing)', 'Free fatty acid (in the oil)': 'Max 1.25% whole, 2.0% pieces', 'Peroxide value': 'Max 10 meq/kg', Aflatoxin: 'Within market limits; tested per lot' },
  'jaggery-natural-sweeteners/jaggery-products': JAGGERY,
};

// Values that differ from the group for a particular product.
const SELLA = { 'Grain length': 'By variety; 1121 about 8.35 mm', Moisture: 'Max 13.0%', Broken: 'Max 1% / 2% basmati, 5% non-basmati', 'Chalky grains': 'Max 1.0%' };
export const PRODUCT_SPECS = {
  // Spices: chilli, mace, nutmeg, coriander, black cardamom and ginger follow FSSAI chapter 2.9 (01.08.2025)
  // Purity: null where the group's Sortex seed purity does not fit (pods, bark, blades, slices)
  'black-cardamom': { Purity: null, Size: '15 mm+ / 12–15 mm', Moisture: 'Max 12.0%', 'Total Ash': 'Max 8.0%', 'Volatile Oil': 'Min 1.5% v/w' },
  cassia: { Purity: null, Thickness: '1 – 3 mm bark', 'Volatile Oil': 'Min 2.0% v/w', Moisture: 'Max 12.0%', 'Total Ash': 'Max 5.0%', 'Acid Insoluble Ash': 'Max 1.0%' },
  mace: { Purity: null, Colour: 'Orange-red', 'Volatile Oil': 'Min 7.5% v/w', Moisture: 'Max 10.0%', 'Total Ash': 'Max 4.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Foreign Matter': 'Max 0.5%' },
  'nutmeg-powder': { Moisture: 'Max 8.0%', 'Total Ash': 'Max 3.0%', 'Acid Insoluble Ash': 'Max 0.5%' },
  'mace-powder': { 'Volatile Oil': 'Min 5.0% v/w', 'Total Ash': 'Max 3.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Crude fibre': 'Max 10.0%' },
  'green-cardamom-powder': { 'Volatile Oil': 'Min 3.0% v/w', Moisture: 'Max 11.0%', 'Acid Insoluble Ash': 'Max 3.0%' },
  'green-cardamom-husk': { Purity: null, 'Total Ash': null, 'Acid Insoluble Ash': null, Colour: 'Green to pale green', Moisture: 'Max 8.0%', 'Volatile Oil': 'Tested per lot' },
  'kashmiri-chilli-powder': CHILLI_POWDER('120 – 180', '1,000 – 2,000'),
  'byadgi-chilli-powder': CHILLI_POWDER('150 – 200', '8,000 – 15,000'),
  'guntur-chilli-powder': CHILLI_POWDER('60 – 100', '25,000 – 40,000'),
  'teja-chilli-powder': CHILLI_POWDER('60 – 90', '75,000 – 100,000'),
  'lakadong-turmeric-powder': { Curcumin: '6.8% – 7.8% (GI range); tested per lot', Lead: 'Within market limits; tested per lot' },
  'coriander-powder': { Moisture: 'Max 9.0%', 'Total Ash': 'Max 7.0%' },
  'dry-ginger': { Purity: null, Moisture: 'Max 12.0%', 'Volatile Oil': 'Min 1.5% v/w', 'Total Ash': 'Max 8.0%' },
  'byadgi-chilli': { ...CHILLI, 'Colour (ASTA)': '150 – 200', 'Pungency (SHU)': '8,000 – 15,000' },
  'teja-chilli': { ...CHILLI, 'Colour (ASTA)': '60 – 90', 'Pungency (SHU)': '75,000 – 100,000' },
  'resham-patti-chilli': { ...CHILLI, 'Colour (ASTA)': '80 – 120', 'Pungency (SHU)': '20,000 – 30,000' },
  'kashmiri-chilli': { ...CHILLI, 'Colour (ASTA)': '120 – 180', 'Pungency (SHU)': '1,000 – 2,000' },
  'wrinkled-273-chilli': { ...CHILLI, 'Colour (ASTA)': '80 – 120', 'Pungency (SHU)': '15,000 – 25,000' },
  'endo-5-chilli': { ...CHILLI, 'Colour (ASTA)': '80 – 110', 'Pungency (SHU)': '30,000 – 50,000' },
  'red-chilli-flakes': { Purity: null, 'Particle size': '1 – 5 mm (to specification)', Moisture: 'Max 10.0%', 'Total Ash': 'Max 8.0%', 'Acid Insoluble Ash': 'Max 1.3%', 'Seed content': 'With or without seeds', ...MICRO },
  's10-chilli': { ...CHILLI, 'Colour (ASTA)': '40 – 80', 'Pungency (SHU)': '18,000 – 40,000' },
  '334-chilli': { ...CHILLI, 'Colour (ASTA)': '40 – 80', 'Pungency (SHU)': '18,000 – 40,000' },
  'wonder-hot-chilli': { ...CHILLI, 'Colour (ASTA)': '80 – 110', 'Pungency (SHU)': 'Tested per lot' },
  'dd-chilli': { ...CHILLI, 'Colour (ASTA)': '100 – 140', 'Pungency (SHU)': '30,000 – 40,000' },
  'mundu-chilli': { ...CHILLI, 'Colour (ASTA)': 'Tested per lot', 'Pungency (SHU)': '10,000 – 35,000' },
  'birds-eye-chilli': { ...CHILLI, 'Colour (ASTA)': 'About 42', 'Pungency (SHU)': 'About 94,000 (capsaicin 0.589%)' },
  'erode-turmeric': { ...TURMERIC, Curcumin: '2.5% – 4.5%' },
  'salem-turmeric': { ...TURMERIC, Curcumin: 'About 4.75%; tested per lot' },
  'nizamabad-turmeric': { ...TURMERIC, Curcumin: '2% – 4%' },
  'rajapuri-turmeric': { ...TURMERIC, Curcumin: '2.8% – 4.3%' },
  'alleppey-turmeric': { ...TURMERIC, Curcumin: '4% – 7%' },
  'lakadong-turmeric': { ...TURMERIC, Curcumin: '6.8% – 7.8%' },
  'chilli-seeds': { Purity: 'Min 98%', Moisture: 'Max 10.0%', 'Oil content': '18% – 22%' },
  'cut-turmeric': { Purity: null, Curcumin: '2.0% – 4.0%', Moisture: 'Max 10.0%', 'Cut size': '3 – 5 mm slices; C&S and TBC to your sieve range' },
  'cut-ginger': { Purity: null, 'Volatile Oil': 'Min 1.5% v/w', Moisture: 'Max 10.0%', 'Total Ash': 'Max 8.0%', 'Cut size': '3 – 5 mm or tea-bag cut (TBC)' },
  tamarind: { Purity: null, 'Acid Insoluble Ash': null, Moisture: 'Max 20.0%', 'Seeds & fibre': 'Max 2% (seedless pulp)', Acidity: '12% – 16% (as tartaric acid)' },
  'shahi-jeera': { Purity: 'Min 99%', 'Volatile Oil': 'Min 3.0% v/w', Moisture: 'Max 10.0%' },
  'nigella-seeds': { Purity: '99% / 99.5% Sortex', Moisture: 'Max 8.0%', 'Volatile Oil': 'Min 1.0% v/w' },
  'black-pepper-powder': { 'Piperine Content': 'Min 2.0%', 'Volatile Oil': 'Min 1.0% v/w', 'Total Ash': 'Max 6.0%', 'Acid Insoluble Ash': 'Max 1.2%' },
  'fennel-powder': { 'Volatile Oil': 'Min 1.0% v/w' },
  'fenugreek-powder': { 'Total Ash': 'Max 5.0%' },
  'mustard-powder': { Moisture: 'Max 7.0%', 'Total Ash': 'Max 6.5%', 'Acid Insoluble Ash': 'Max 1.0%', 'Volatile Oil': 'Min 0.3% v/w', 'Argemone oil': 'Negative' },
  'kitchen-king-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  'biryani-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  'chaat-masala': { ...POWDER, Recipe: 'Standard or buyer formula', Salt: 'Contains black salt' },
  'tea-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  'pav-bhaji-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  'chole-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  // Added 23 Dec 2026: FSSAI 2.9 limits where a standard exists (tighter trade values kept); otherwise the group's usual values.
  'white-pepper': { Purity: null, 'Berry size': 'Min 1.8 mm', 'Bulk density': 'Min 550 g/l (600 g/l on request)', Moisture: 'Max 12.0%', 'Piperine Content': 'Min 3.0%', 'Volatile Oil': 'Min 1.0% v/w', 'Total Ash': 'Max 4.0%', 'Acid Insoluble Ash': 'Max 0.3%', 'Black berries': 'Max 10% (tighter on request)', 'Broken berries': 'Max 3.0%', 'Light berries': 'Max 2.0%' },
  'long-pepper': { Purity: null, 'Foreign Matter': 'Max 2.0%', 'Spike size': 'As per approved sample' },
  asafoetida: { Purity: null, Moisture: null, 'Foreign Matter': null, 'Alcoholic extract': 'Min 5.0% (strength set per order)', 'Total Ash': 'Max 10.0%', 'Acid Insoluble Ash': 'Max 1.5%', Base: 'Wheat flour or rice flour, with gum arabic', 'Other resins / coal-tar dyes': 'Not used' },
  'kasuri-methi': { Purity: null, 'Total Ash': null, 'Acid Insoluble Ash': null, Moisture: 'Max 12.0%', Colour: 'Green', Stalk: 'As per approved sample' },
  'dried-raw-mango-slices': { Purity: null, 'Total Ash': null, 'Acid Insoluble Ash': null, 'Foreign Matter': 'Max 1.0%', Moisture: 'Max 12.0%', 'Damaged / discoloured': 'Max 5.0%', 'Seed coat': 'Max 6.0%', Salt: 'Max 5.0%; unsalted on request' },
  anardana: { Purity: null, 'Total Ash': null, 'Acid Insoluble Ash': null, Moisture: 'Agreed per lot', Acidity: 'Tested per lot (published range 7.8% – 15.4%)', Colour: 'Dark red to brown' },
  'stone-flower': { Purity: null, 'Total Ash': null, 'Acid Insoluble Ash': null, Moisture: 'Max 10.0%', 'Bark, moss and grit': 'Max 2.0%', 'Foreign Matter': null },
  'panch-phoron': { Purity: 'Min 99%, each seed machine-cleaned', Recipe: 'Equal parts or buyer ratio' },
  'white-pepper-powder': { 'Piperine Content': 'Min 3.0%', 'Volatile Oil': 'Min 0.7% v/w', 'Total Ash': 'Max 3.5%', 'Acid Insoluble Ash': 'Max 0.3%', 'Crude fibre': 'Max 6.5%' },
  'clove-powder': { 'Volatile Oil': 'Min 16.0% v/w', 'Total Ash': 'Max 7.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Crude fibre': 'Max 13.0%' },
  'cinnamon-powder': { Moisture: 'Max 12.0%', 'Volatile Oil': 'Min 0.5% v/w', Coumarin: 'Max 0.3% (lower on request)', 'Total Ash': 'Max 7.0%' },
  'cassia-powder': { Moisture: 'Max 12.0%', 'Volatile Oil': 'Min 1.5% v/w', Coumarin: 'Tested per lot', 'Total Ash': 'Max 5.0%', 'Acid Insoluble Ash': 'Max 1.0%' },
  'bay-leaf-powder': { 'Volatile Oil': 'Tested per lot', Colour: 'Green to olive green' },
  'amchur-powder': { Moisture: 'Max 12.0%', Acidity: '12% – 26% by grade (as tartaric acid)', 'Total Ash': 'Max 6.0% (salt-free basis)', 'Crude fibre': 'Max 6.0%', Salt: 'Max 5.0%; unsalted on request' },
  'anardana-powder': { Moisture: 'Agreed per lot', Mesh: 'Coarse, 20 – 40 mesh (finer on request)', Acidity: 'Tested per lot' },
  'asafoetida-powder': { Moisture: null, 'Alcoholic extract': 'Min 5.0% (strength set per order)', 'Total Ash': 'Max 10.0%', Base: 'Wheat flour or rice flour, with gum arabic', 'Other resins / coal-tar dyes': 'Not used' },
  'sambar-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  'rasam-powder': { ...POWDER, Mesh: 'Coarse or fine, to specification', Recipe: 'Standard or buyer formula' },
  'tandoori-masala': { ...POWDER, Recipe: 'Standard or buyer formula', Colour: 'From red chilli; no added colour on request' },
  'chicken-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  'meat-masala': { ...POWDER, Recipe: 'Standard or buyer formula' },
  // Salted blends: ash limits do not apply, because the salt itself is ash.
  'jaljeera-powder': { ...POWDER, 'Total Ash': null, 'Acid Insoluble Ash': 'Max 2.0%', Recipe: 'Standard or buyer formula', Salt: 'Contains black salt; level stated on the label' },
  'pani-puri-masala': { ...POWDER, 'Total Ash': null, 'Acid Insoluble Ash': 'Max 2.0%', Recipe: 'Standard or buyer formula', Salt: 'Contains black salt; level stated on the label' },
  // Herbs: markers
  'ashwagandha-root-powder': { ...PHARMA('2.0', '7.0', '1.0', '15.0'), 'Water-soluble extractive': null, Mesh: '40, 60, 80 or 100', Withanolides: 'Natural level, usually 0.3% – 1.5% (tested on request)', 'Plant part': 'Root only', ...MICRO },
  'shatavari-root-powder': { ...PHARMA('1.0', '5.0', '0.5', '10.0', '45.0'), Mesh: '60 – 100', Colour: 'Cream', Saponins: 'Min 3% (tested on request)', ...MICRO },
  'licorice-root-powder': { ...PHARMA(null, '10.0', '2.5', '10.0', '20.0'), Mesh: '40 – 100', Colour: 'Pale to deep yellow (peeled); yellow-brown (unpeeled)', Glycyrrhizin: 'Min 2.5% (tested on request)', 'Ochratoxin A': 'Max 20 µg/kg (EU limit)', ...MICRO },
  'manjistha-root-powder': { ...PHARMA('2.0', '12.0', '0.5', '3.0', '17.0'), Mesh: '80 – 100, or coarse for dyeing', Colour: 'Brick red to red-brown', ...MICRO },
  'wild-turmeric-powder': { Mesh: '80 – 100 or finer', Colour: 'Cream to pale yellow', Aroma: 'Sweet, camphor-like', 'Added colour': 'None', ...MICRO },
  'arjuna-bark-powder': { ...PHARMA('2.0', '25.0', '1.0', '20.0', '20.0'), Mesh: '20 – 100', Colour: 'Pinkish brown', Tannins: 'Min 15% (tested on request)', ...MICRO },
  dashmool: { 'Total Ash': 'By formula; stated on the certificate', Ingredients: 'Ten, each listed by botanical name and part', Proportion: 'Equal parts, or to your formula', Mesh: 'Coarse cut, or 40 – 100 powder', ...MICRO },
  'shatavari-root': { ...PHARMA('1.0', '5.0', '0.5', '10.0', '45.0'), Saponins: 'Min 3% (tested on request)' },
  'safed-musli': { Saponins: 'Min 3% (tested on request)', Colour: 'White, peeled' },
  'licorice-root': { ...PHARMA(null, '10.0', '2.5', '10.0', '20.0'), Glycyrrhizin: 'Min 2.5% (tested on request)' },
  'sarpagandha-root': { ...PHARMA('2.0', '8.0', '1.0', '4.0', '10.0'), 'Total alkaloids': 'Min 0.15% (tested on request)', Documentation: 'Cultivated source, certificate of legal possession, CITES permit' },
  'kuth-root': { ...PHARMA('2.0', '4.0', '1.0', '12.0', '20.0'), Documentation: 'Cultivated source, certificate of legal possession, CITES permit' },
  'jatamansi-root': { ...PHARMA('5.0', '9.0', '5.0', '2.0', '5.0', '0.1'), Documentation: 'Cultivated source, certificate of legal possession, CITES permit' },
  'kutki-root': { ...PHARMA('2.0', '7.0', '1.0', '10.0', '20.0'), Documentation: 'Cultivated source, certificate of legal possession, CITES permit' },
  sariva: PHARMA('2.0', '4.0', '0.5', '15.0', '13.0'),
  'manjistha-root': PHARMA('2.0', '12.0', '0.5', '3.0', '17.0'),
  'akarkara-root': { ...PHARMA('2.0', '10.0', '2.0', '8.0', '22.0'), 'Water-soluble extractive': null },
  pushkarmool: PHARMA('2.0', '5.0', '0.6', '10.0', '20.0'),
  'kutja-root': PHARMA('2.0', '7.0', '1.0', '18.0', '10.0'),
  'nishoth-root': PHARMA('2.0', '10.0', '1.5', '10.0', '8.0'),
  'tagar-root': PHARMA('2.0', '12.0', '10.0', '30.0', '19.0'),
  'pakhanved-root': PHARMA('2.0', '13.0', '0.5', '9.0', '15.0'),
  vacha: { ...PHARMA('1.0', '7.0', '1.0', '9.0', '16.0', '2.0'), 'Beta-asarone': 'Tested on request' },
  zedoary: PHARMA('2.0', '7.0', '2.0', '4.0', '10.0', '2.0'),
  'kapoor-kachri': PHARMA('1.0', '8.0', '2.0', '4.0', '8.0'),
  kulanjan: { ...PHARMA('2.0', '5.0', '2.0', '6.0', '13.0', '0.4'), Starch: 'Min 22%' },
  'musta-nagarmotha': PHARMA('2.0', '8.0', '4.0', '5.0', '11.0', '1.0'),
  'mango-ginger': { ...PHARMA('1.0', '12.0', '2.0', '9.0', '14.0', '1.0'), Starch: 'Min 16%' },
  'coleus-root': { ...PHARMA('2.0', '9.0', '1.5', '16.0', '23.0', '0.1'), Forskolin: 'Min 0.5% (tested on request)' },
  'vetiver-root': { ...PHARMA('2.0', '9.0', '6.0', '4.0', '5.0', '1.0'), 'Root length': '15 – 30 cm', Aroma: 'Earthy, characteristic' },
  'arjuna-bark': { ...PHARMA('2.0', '25.0', '1.0', '20.0', '20.0'), Tannins: 'Min 15% (tested on request)' },
  'ashoka-bark': PHARMA('2.0', '11.0', '1.0', '15.0', '11.0'),
  'daruharidra-stem': { ...PHARMA('2.0', '14.0', '5.0', '6.0', '8.0'), Berberine: 'Min 2% (tested on request)' },
  'lodhra-bark': { ...PHARMA(null, '12.0', '1.0', '9.0', '15.0'), 'Foreign Matter': 'None (pharmacopoeia limit)' },
  'gambhari-bark': PHARMA('1.0', '11.0', '0.3', '8.0', '23.0'),
  'neem-bark': PHARMA('2.0', '7.0', '1.5', '6.0', '5.0'),
  devdaru: PHARMA('1.0', '2.0', '1.0', '7.0', '1.5'),
  'acacia-catechu': { Catechin: 'To specification', Moisture: 'Max 12.0%' },
  'tulsi-leaves': { ...PHARMA('2.0', '19.0', '3.0', '6.0', '13.0'), 'Essential oil': 'Min 0.5% v/w', Cut: 'Whole, TBC or powder' },
  // Leaf and fruit powders, shikakai (batch 7)
  'tulsi-powder': { ...PHARMA('2.0', '19.0', '3.0', '6.0', '13.0'), Mesh: '60 – 100', Colour: 'Green to olive green', 'Essential oil': 'Tested on request', Stems: null, ...MICRO },
  'neem-leaf-powder': { ...PHARMA('2.0', '10.0', '1.0', '13.0', '19.0'), Mesh: '60 – 100 or finer', Colour: 'Green to yellowish green', Stems: null, ...MICRO },
  'bhringraj-powder': { ...PHARMA('2.0', '22.0', '11.0', '5.0', '15.0'), Mesh: '40 – 100 or finer', Colour: 'Dark green to greyish green', Stems: null, ...MICRO },
  'brahmi-powder': { ...PHARMA('2.0', '18.0', '6.0', '6.0', '15.0'), Mesh: '60 – 100', Bacosides: 'Min 2% (tested on request)', Stems: null, ...MICRO },
  'giloy-powder': { ...PHARMA('2.0', '16.0', '3.0', '3.0', '11.0'), Mesh: '20 – 40 or 80 – 100', Colour: 'Cream to light brown', 'Plant part': 'Stem', Stems: null, ...MICRO },
  'gotu-kola-powder': { ...PHARMA('2.0', '17.0', '5.0', '9.0', '20.0'), Mesh: '60 – 100', Asiaticoside: 'Min 0.5% (tested on request)', Stems: null, ...MICRO },
  'curry-leaf-powder': { ...PHARMA('2.0', '12.0', '2.0', '20.0', '34.0'), Mesh: '60 (250 micron)', Colour: 'Green to olive green', Moisture: 'Max 8.0%', Stems: null, ...MICRO },
  'gurmar-powder': { ...PHARMA('2.0', '12.0', '2.0', '7.0', '28.0'), Mesh: '60 – 100', 'Gymnemic acids': 'Min 1% (tested on request)', Stems: null, ...MICRO },
  'amla-powder': { ...PHARMA(null, '7.0', '2.0', '40.0', '50.0'), Mesh: '80 – 100 or finer', Colour: 'Light brown to greyish brown', Tannins: 'Min 10% (tested on request)', 'Vitamin C': 'Tested on request', ...MICRO },
  'haritaki-powder': { ...PHARMA('1.0', '5.0', '5.0', '40.0', '60.0'), Mesh: '80 – 100, or coarse for dyeing', Colour: 'Yellowish brown', Tannins: 'Min 20% (tested on request)', 'Plant part': 'Fruit rind, stone removed', ...MICRO },
  'bibhitaki-powder': { ...PHARMA('2.0', '7.0', '1.0', '8.0', '35.0'), Mesh: '60 – 100', Colour: 'Light brown to yellowish brown', 'Plant part': 'Fruit rind, stone removed', ...MICRO },
  'gokhru-powder': { ...PHARMA('1.0', '15.0', '2.0', '6.0', '10.0'), Mesh: '20 – 40 or 80 – 100', Colour: 'Pale yellowish brown', Saponins: 'Tested on request', ...MICRO },
  'reetha-powder': { Mesh: '80 – 150', Colour: 'Cream to light brown', Saponins: 'Min 10% (tested on request)', 'Plant part': 'Shell, seed removed', Use: 'External use only', ...MICRO },
  'shikakai-pods': { Form: 'Whole, broken or deseeded', Colour: 'Reddish brown to dark brown', Saponins: 'Tested on request', Use: 'External use only' },
  'shikakai-powder': { Mesh: '80 – 150', Colour: 'Brown', Moisture: 'Max 8.0%', Saponins: 'Tested on request', Use: 'External use only', ...MICRO },
  'pomegranate-peel-powder': { Mesh: '60 – 100', Colour: 'Yellowish to light brown', Tannins: 'Tested on request', ...MICRO },
  'jamun-seed-powder': { ...PHARMA('1.0', '5.0', '1.0', '6.0', '15.0'), Mesh: '60 – 100', Colour: 'Pinkish brown to dark brown', ...MICRO },
  'neem-leaves': PHARMA('2.0', '10.0', '1.0', '13.0', '19.0'),
  bhringraj: { ...PHARMA('2.0', '22.0', '11.0', '5.0', '15.0'), Stems: null, 'Plant part': 'Whole herb' },
  'vasa-adusa': { ...PHARMA('2.0', '21.0', '1.0', '3.0', '22.0'), Vasicine: 'Tested on request' },
  nirgundi: PHARMA('2.0', '8.0', '1.0', '10.0', '20.0'),
  chirata: { ...PHARMA('2.0', '6.0', '1.0', '10.0', '10.0'), Stems: null, 'Plant part': 'Whole plant', Documentation: 'Cultivated source, certificate of legal possession' },
  shankhpushpi: { ...PHARMA('2.0', '17.0', '8.0', '6.0', '10.0'), Stems: null, 'Plant part': 'Whole plant' },
  punarnava: { ...PHARMA('2.0', '15.0', '6.0', '1.0', '4.0'), Stems: null, 'Plant part': 'Whole plant', 'Root only, on request': 'Total ash max 10%, acid-insoluble ash max 0.8%' },
  giloy: { ...PHARMA('2.0', '16.0', '3.0', '3.0', '11.0'), Stems: null, 'Plant part': 'Stem' },
  bhumyamalaki: { ...PHARMA('2.0', '16.0', '7.0', '3.0', '13.0'), Stems: null, 'Plant part': 'Whole plant' },
  'eucalyptus-leaves': PHARMA('1.0', '9.0', '1.0', '14.0', '21.0', '2.0'),
  'senna-leaves': PHARMA('1.0', '14.0', '2.0', '3.0', '25.0'),
  'gudmar-leaves': { ...PHARMA('2.0', '12.0', '2.0', '7.0', '28.0'), 'Gymnemic acids': 'Min 1% (tested on request)' },
  brahmi: { ...PHARMA('2.0', '18.0', '6.0', '6.0', '15.0'), Stems: null, 'Plant part': 'Whole herb', Bacosides: 'Min 2% (tested on request)' },
  kalmegh: { Stems: null, 'Leaf share': 'Stated on the offer', Andrographolides: 'Min 1% (tested on request)' },
  'moringa-leaves': { ...PHARMA('2.0', '16.0', '4.0', '8.0', '22.0'), Colour: 'Green', Protein: '20% – 28%' },
  'senna-pods': { Stems: null, 'Acid Insoluble Ash': 'Max 2.0%', 'Foreign Matter': 'Max 1.0%', 'Total Ash': 'Max 9.0%', Sennosides: 'Min 2.5% (tested on request; the USP minimum for Tinnevelly pods is 2.2%)', 'Reference standard': 'USP, Senna Pods' },
  'senna-leaf-powder': { ...PHARMA('1.0', '14.0', '2.0', '3.0', '25.0'), Sennosides: 'Min 1.5% (tested on request)', Mesh: '60 – 80 mesh' },
  'curry-leaves': { ...PHARMA('2.0', '12.0', '2.0', '20.0', '34.0'), Colour: 'Green', Moisture: 'Max 10.0%' },
  lemongrass: { ...PHARMA('2.0', '11.0', '6.0', '5.0', '12.0'), Stems: null, Citral: 'Characteristic aroma', Cut: 'Cut or TBC' },
  'stevia-leaves': { 'Steviol glycosides': 'Min 8% (tested on request)' },
  'gotu-kola': { ...PHARMA('2.0', '17.0', '5.0', '9.0', '20.0'), Stems: null, 'Plant part': 'Leaf only or whole herb', Asiaticoside: 'Min 0.5% (tested on request)' },
  'green-tea-leaves': { 'Leaf grade': 'By grade (loose leaf / TBC)', Moisture: 'Max 7.0%', Stems: null, 'Total Ash': '4.0% – 8.0%', 'Acid Insoluble Ash': 'Max 1.0%', 'Water extract': 'Min 32.0%', 'Total catechins': '9.0% – 19.0%', 'Crude fibre': 'Max 16.5%', 'Reference standard': 'FSSAI 2.10.1, green tea (India)' },
  'basil-leaves': { ...KITCHEN_HERB('2.9.42', '12.0', '1.0', '3.0', '16.0', '2.0', '0.3'), Stems: null, 'Yellow or brown leaves': 'Max 5.0%', Colour: 'Green' },
  rosemary: { ...KITCHEN_HERB('2.9.39', '11.0', '1.0', '3.0', '8.0', '1.0', '0.8'), Stems: null, 'Brown leaves': 'Max 10.0%' },
  oregano: { ...KITCHEN_HERB('2.9.35', '12.0', '0.2', '3.0', '10.0', '2.0', '1.8'), Stems: null, 'Total Ash': null, 'Pyrrolizidine alkaloids': 'Max 1,000 µg/kg (EU limit)' },
  thyme: { ...KITCHEN_HERB('2.9.40', '12.0', '0.5', '0.5', '12.0', '3.5', '1.0'), Stems: 'Max 5.0% (over 10 mm)' },
  sage: { ...KITCHEN_HERB('2.9.41', '12.0', '1.0', '1.0', '12.0', '2.0', '1.5'), 'Foreign Matter': null, 'Brown leaves': 'Max 5.0%' },
  amla: { ...PHARMA(null, '7.0', '2.0', '40.0', '50.0'), 'Foreign Matter': 'Max 3.0%, including seed and seed coat', Tannins: 'Min 10% (tested on request)', 'Vitamin C': 'Tested on request' },
  bibhitaki: PHARMA('2.0', '7.0', '1.0', '8.0', '35.0'),
  bael: PHARMA(null, '4.0', '1.0', '6.0', '50.0'),
  vidanga: { ...PHARMA('2.0', '6.0', '1.5', '10.0', '9.0'), Embelin: 'Min 2.0%' },
  gokhru: PHARMA('1.0', '15.0', '2.0', '6.0', '10.0'),
  'aloe-vera-leaf': { Stems: null, Aloin: 'Tested on request; limit to your market' },
  'pomegranate-peel': { Tannins: 'Tested on request', Colour: 'Reddish to yellow-brown outside, pale yellow inside' },
  'tamarind-seed': { Colour: 'Glossy dark brown (whole); white to cream (kernel)', 'Total Ash': null, 'Acid Insoluble Ash': null, 'Damaged seeds': 'Max 3.0%' },
  indrayan: { 'Total Ash': 'Max 14.0%', 'Acid Insoluble Ash': 'Max 7.0%', 'Reference standard': 'Ayurvedic Pharmacopoeia of India, Part I', Use: 'Not for food' },
  'juniper-berry': PHARMA('1.0', '5.0', '0.5', '12.0', '9.0'),
  'jamun-seed': PHARMA('1.0', '5.0', '1.0', '6.0', '15.0'),
  haritaki: { ...PHARMA('1.0', '5.0', '5.0', '40.0', '60.0'), Tannins: 'Min 20% (tested on request)' },
  'garcinia-cambogia': { Moisture: 'By grade (smoked or dry); agreed per order', HCA: '10% – 16% in rind (tested on request)' },
  'reetha-soapnut': { Saponins: 'Min 10% in shells', 'Shell share': 'Deseeded on request' },
  kokum: { Moisture: 'By grade (soft or dry); agreed per order', Colour: 'Dark purple', Acidity: 'Characteristic' },
  'tamarind-kernel-powder': { Viscosity: 'To specification; state concentration, temperature and spindle', Mesh: '100, 200 or 300', Fat: 'Max 6% (natural), max 1.5% (de-oiled)', Protein: 'Min 15%', Moisture: 'Max 8.0%' },
  'tamarind-pulp-powder': { Acidity: 'Min 10% (as tartaric acid)', Moisture: 'Max 5.0%' },
  // Seeds and kernels (batch 8): limits from The Ayurvedic Pharmacopoeia of India, Part I, where the plant has a monograph.
  // Oil contents are the ranges Indian oil millers and seed exporters publish; they are typical, not guaranteed.
  'mucuna-seeds': { ...PHARMA('1.0', '5.0', '1.0', '3.0', '23.0'), 'Fixed oil': 'Min 3.0%', 'L-DOPA': 'Min 4% (tested on request)' },
  'mucuna-seed-powder': { ...PHARMA('1.0', '5.0', '1.0', '3.0', '23.0'), 'Fixed oil': 'Min 3.0%', 'L-DOPA': 'Min 4% (tested on request)', Mesh: '60 – 100 mesh', Moisture: 'Max 10.0%', ...MICRO },
  'cassia-gum-powder': { Galactomannan: 'Min 75%', 'Mannose : galactose': 'About 5 : 1', Anthraquinones: 'Max 0.5 mg/kg', 'Senna occidentalis seed': 'Max 0.05%', 'Loss on drying': 'Max 12.0%', 'Total Ash': 'Max 1.2%', 'Acid Insoluble Matter': 'Max 2.0%', Protein: 'Max 7.0%', Fat: 'Max 1.0%', pH: '5.5 – 8.0', Lead: 'Max 1 mg/kg', 'Reference standard': 'JECFA monograph, INS 427' },
  'boswellia-powder': { ...PHARMA('5.0', '10.0', '8.0', '45.0', '28.0'), Mesh: '60 – 100 mesh', 'Boswellic acids': 'Tested on request; a stated figure needs the extract', Caking: 'Mill-cold and sieved; keep drums below 25 °C', Carrier: 'Free-flow agent only when agreed, and declared' },
  'gum-arabic-powder': { 'Botanical source': 'Senegalia (Acacia) senegal or Vachellia (Acacia) seyal', Form: 'Spray-dried; dissolves cold', 'Loss on drying': 'Max 10.0%', 'Total Ash': 'Max 4.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Acid Insoluble Matter': 'Max 1.0%', Lead: 'Max 2 mg/kg', Salmonella: 'Negative in 25 g', 'E. coli': 'Negative in 1 g', 'Reference standard': 'JECFA monograph, INS 414' },
  'indigo-leaves': { ...PHARMA('2.0', '10.0', '2.0', '7.5', '25.0'), Form: 'Whole shade-dried leaf', Colour: 'Dark green-blue, not brown', Stalk: 'Max 5.0%', 'Extraneous dyes': 'None added; to pass the test' },
  'malkangni-seeds': { ...PHARMA('2.0', '6.0', '1.5', '20.0', '9.0'), 'Fixed oil': 'Min 45.0%', Colour: 'Reddish brown', Use: 'Oil and Ayurvedic use; not a food seed' },
  'nirmali-seeds': { ...PHARMA('2.0', '2.0', '0.5', '1.0', '5.0'), Use: 'Water clearing and Ayurvedic use' },
  'neem-seeds': { 'Oil content': '35% – 45% (kernel)', Azadirachtin: 'Tested on request', Moisture: 'Max 8.0%', 'Kernel content': 'Min 50% of the seed', Use: 'Oil milling, cake and farm inputs; not a food seed' },
  'karanj-seeds': { ...PHARMA('1.0', '3.0', '0.1', '23.0', '13.0'), 'Oil content': '27% – 35%', Use: 'Oil milling and cake; not a food seed' },
  'mahua-seeds': { 'Oil content': '35% – 45% (kernel)', Moisture: 'Max 9.0%', 'Kernel content': 'Min 70%', Use: 'Oil milling and cake' },
  'sal-seeds': { 'Fat content': '15% – 20%', Moisture: 'Max 10.0%', Use: 'Sal fat and de-oiled cake' },
  'kusum-seeds': { 'Oil content': '30% – 40% (kernel)', Moisture: 'Max 9.0%', Use: 'Oil milling and cake' },
  'undi-seeds': { 'Oil content': '50% – 65% (kernel)', Moisture: 'Max 9.0%', Use: 'Oil milling; not for food' },
  'chironji-seeds': { ...PHARMA('2.0', '4.0', '0.5', '10.0', '7.0'), Moisture: 'Max 6.0%', Purity: 'Min 99%', 'Broken kernels': 'Max 5%' },
  'ambrette-seeds': { Moisture: 'Max 10.0%', 'Foreign Matter': 'Max 2.0%', 'Volatile oil': 'Min 0.2% (tested on request)', Use: 'Perfumery and Ayurvedic use' },
  'gymnema-seeds': { Purity: 'Min 98%', Moisture: 'Max 10.0%', Germination: 'Tested on request, for seed sold for sowing' },
  'cassia-tora-seeds': { Purity: 'Min 98%', Moisture: 'Max 10.0%', 'Senna occidentalis seed': 'Max 0.05%, the JECFA limit for cassia-gum raw material', 'Split and immature seeds': 'Max 2.0%', Use: 'Cassia gum, roasted coffee substitute and Ayurvedic use' },
  'red-gunja-seeds': { Use: 'Non-food only (toxic if eaten); crafts, jewellery and purified Ayurvedic use', Colour: 'Bright red with a black eye', Moisture: 'Max 10.0%' },
  // Saffron: Indian limits, FSSAI clause 2.9.17 (version of 1 August 2025). Colour, picrocrocin and safranal are absorbance
  // readings at 440, 257 and 330 nm, not percentages. ISO 3632-1 (third edition, July 2025) adds an extra class above category I.
  saffron: { Grade: 'ISO 3632 categories, extra class to category IV', 'Colouring strength (crocin, 440 nm)': 'Min 80 in the Indian standard; we supply min 190, which is category I', 'Picrocrocin (257 nm)': 'Min 30', 'Safranal (330 nm)': '20 – 50', Moisture: 'Max 12.0%', 'Total Ash': 'Max 8.0%', 'Acid Insoluble Ash': 'Max 1.5%', 'Extraneous matter': 'Max 1.0%', 'Floral waste': 'Max 10.0% in the Indian standard; we supply max 0.5%', 'Cold water solubility': 'Max 65.0%', 'Crude fibre': 'Max 6.0%', 'Added colour': 'None', 'Reference standard': 'FSSAI 2.9.17 (India) and ISO 3632' },
  'shilajit-resin': { 'Fulvic acid': 'Min 20% (tested on request)', 'Heavy metals': 'Within market limits; lead, arsenic, cadmium and mercury tested per lot', Form: 'Purified resin or spray-dried powder', Identity: 'Source and purification method written on the certificate' },
  triphala: { Blend: '1 : 1 : 1 amla, haritaki, bibhitaki', Tannins: 'Min 15% (tested on request)', Mesh: '80 – 100', 'Plant part': 'Fruit rind only, stones removed', 'Total Ash': 'Max 7.0%', 'Acid Insoluble Ash': 'Max 3.0%', ...MICRO },
  'botanical-extracts': { Marker: 'Herb-specific, to specification' },
  // Gums and resins (batch 8). Food-additive gums follow the JECFA monographs in the Combined Compendium of Food Additive
  // Specifications; the oleo-gum-resins follow The Ayurvedic Pharmacopoeia of India, Part I; lac follows the Indian standards
  // IS 15 and IS 16 (Part 2). All read in December 2026.
  'gum-arabic': { 'Botanical source': 'Senegalia (Acacia) senegal or Vachellia (Acacia) seyal', 'Loss on drying': 'Max 15% granular, max 10% spray-dried', 'Total Ash': 'Max 4.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Acid Insoluble Matter': 'Max 1.0%', Lead: 'Max 2 mg/kg', Solubility: 'Fully water soluble', Viscosity: 'To specification; state concentration, temperature and spindle', Salmonella: 'Negative in 25 g', 'E. coli': 'Negative in 1 g', 'Reference standard': 'JECFA monograph, INS 414' },
  'guar-gum': { 'Loss on drying': 'Max 15.0%', 'Total Ash': 'Max 1.5%', 'Acid Insoluble Matter': 'Max 7.0%', Protein: 'Max 10.0% in the JECFA monograph; we supply max 5%', Viscosity: '3,500 – 5,500 cps (1%, 24 h)', Mesh: '200 mesh', 'Ethanol and isopropanol': 'Max 1.0%', Borate: 'Not detectable', 'Total Plate Count': 'Max 5,000 cfu/g', 'Yeast & Mould': 'Max 500 cfu/g', 'Reference standard': 'JECFA monograph, INS 412', Documentation: 'Lots for food or feed use in the EU need a SHEFEXIL health certificate and an original pentachlorophenol report, max 0.01 mg/kg, from an approved Indian laboratory' },
  'karaya-gum': { 'Botanical source': 'Sterculia urens', 'Loss on drying': 'Max 20% (105 °C, 5 h)', 'Total Ash': 'Max 8.0%', 'Acid Insoluble Ash': 'Max 1.0%', 'Acid Insoluble Matter': 'Max 3.0%', 'Volatile acid': 'Min 14% as acetic acid', Viscosity: 'To specification', 'Reference standard': 'JECFA monograph, INS 416', Documentation: 'Registration with SHEFEXIL or TRIFED before export (Indian export policy, ITC-HS 1301 90 16)' },
  'tragacanth-gum': { 'Botanical source': 'Astragalus species', 'Loss on drying': 'Max 16.0%', 'Sulphated ash': 'Max 4.0%', 'Acid Insoluble Ash': 'Max 0.5%', 'Acid Insoluble Matter': 'Max 2.0%', Form: 'Ribbons, flakes or powder', 'Reference standard': 'JECFA monograph, INS 413' },
  'gum-ghatti': { 'Botanical source': 'Anogeissus latifolia', 'Loss on drying': 'Max 14.0%', 'Total Ash': 'Max 6.0%', 'Acid Insoluble Ash': 'Max 1.75%', Form: 'Tears or powder', Viscosity: 'To specification', 'Reference standard': 'JECFA monograph, INS 220' },
  'guggul-resin': { ...PHARMA('4.0', '5.0', '1.0', '27.0', '53.0'), 'Volatile oil': 'Min 1.0% v/w', Form: 'Nodules or powder', Documentation: 'Commiphora wightii has been in CITES Appendix II since 5 March 2026. The resin, its extracts and the powder need a CITES export permit and proof of a legal source; finished retail products are outside the listing' },
  'boswellia-resin': { ...PHARMA('5.0', '10.0', '8.0', '45.0', '28.0'), 'Boswellic acids': 'Tested on request', Form: 'Tears graded by size and colour, or powder' },
  'myrrh-resin': { 'Botanical source': 'Commiphora myrrha', 'Foreign Matter': 'Max 2.0%', 'Total Ash': 'Max 10.0%', 'Volatile oil': 'Min 2.0% v/w (tested on request)', Form: 'Tears or powder' },
  'dammar-resin': { 'Botanical source': 'Shorea and other Dipterocarpaceae', 'Foreign Matter': 'Max 1.0%', Colour: 'Water-white to pale yellow by grade', 'Matter insoluble in toluene': 'Max 2.0%', Form: 'Lumps, chips or powder' },
  'benzoin-resin': { 'Botanical source': 'Styrax benzoin (Sumatra) or Styrax tonkinensis (Siam)', 'Foreign Matter': 'Max 2.0%', 'Benzoic and cinnamic acids': 'Tested on request', Form: 'Tears, blocks or powder' },
  'seedlac-shellac': { Grades: 'Seedlac: Special (Golden Kusmi), A, B, C, D. Machine-made shellac: heat process, hot solvent, de-waxed, decolourised and de-waxed', 'Matter insoluble in hot alcohol': 'Seedlac max 2.0% (Special) to 5.0% (D); shellac max 0.2% to 0.6% by type', 'Colour index': 'Max 8 to 30 by grade', 'Volatile matter': 'Max 2.5% seedlac, max 2.0% shellac', 'Wax content': 'Max 5.5%, or max 0.2% in de-waxed grades', Ash: 'Max 0.3%', 'Water-soluble matter': 'Max 0.5% to 1.0%', Rosin: 'None', Orpiment: 'None', 'Reference standard': 'IS 15 (seedlac) and IS 16 Part 2 (machine-made shellac), India', Documentation: 'Registration with SHEFEXIL or TRIFED and a SHEFEXIL quality certificate before export' },
  // Extracts: marker, plant part and the market rule that applies to that herb (read December 2026).
  'boswellia-extract': { ...EXTRACT, 'Total boswellic acids': 'Min 65% or min 85% (HPLC); the acids counted are named on the certificate', AKBA: '10% – 30% grades, quoted separately', 'Plant part': 'Resin (oleo-gum-resin)', Species: 'Boswellia serrata' },
  'mucuna-extract': { ...EXTRACT, 'L-DOPA': '15%, 20% or 98%; method named on the specification', 'Plant part': 'Seed', 'Market rule': 'Malaysia told makers to remove Mucuna pruriens from natural products and health supplements by 30 June 2026; check your own market' },
  'tribulus-extract': { ...EXTRACT, Saponins: 'Min 40%, 60% or 90% (gravimetric)', Protodioscin: '20% – 40% grades, by HPLC, quoted separately', 'Plant part': 'Fruit, or whole plant when ordered; stated on the certificate' },
  'amla-extract': { ...EXTRACT, Tannins: 'Min 30%, 40% or 60%', 'Vitamin C': 'Tested as found; any added ascorbic acid is declared', 'Plant part': 'Seedless fruit', Ratio: '4 : 1 and 10 : 1 ratio extracts on request' },
  'black-pepper-extract': { ...EXTRACT, Piperine: 'Min 95% (HPLC)', 'Plant part': 'Dried berry', Oleoresin: 'Volatile oil and piperine to specification, quoted separately' },
  'curcumin-extract': { Curcuminoids: 'Min 95% (HPLC)', 'Plant part': 'Rhizome', Colour: 'Orange-yellow', Use: 'Supplements and food colour; curcumin is additive E 100 in the EU' },
  'ashwagandha-extract': { Withanolides: '1.5% / 2.5% / 5% (HPLC)', 'Plant part': 'Root only. India allows only root and root extract in health supplements and nutraceuticals (FSSAI advisory, 16 April 2026), and Denmark does not allow ashwagandha in food supplements', 'Extraction solvent': 'Water or a water and ethanol mixture' },
  'gymnema-extract': { 'Gymnemic acids': '25% / 75% (gravimetric)', 'Plant part': 'Leaf', Identity: 'Gymnema sylvestre, named on the certificate' },
  'bacopa-extract': { Bacosides: '20% / 50% (HPLC)', 'Plant part': 'Whole herb', Identity: 'Bacopa monnieri, named on the certificate; it is not the same plant as gotu kola' },
  'andrographis-extract': { Andrographolides: '10% / 30% (HPLC)', 'Plant part': 'Aerial parts', 'Extraction solvent': 'Ethanol' },
  'ginger-extract': { Gingerols: '5% (powder) / oleoresin to specification', 'Plant part': 'Rhizome', Form: 'Powder on a carrier, or oleoresin', Pungency: 'Stated per grade' },
  'fenugreek-extract': { Saponins: '50% (to specification)', 'Plant part': 'Seed', '4-hydroxyisoleucine': 'Tested on request' },
  'garcinia-extract': { HCA: '50% – 60%', 'Plant part': 'Fruit rind', Salt: 'Potassium or calcium salt, named on the certificate', Use: 'France does not allow Garcinia cambogia in food supplements until 18 April 2027, and the EU is reviewing it' },
  'forskolin-extract': { Forskolin: '10% / 20% (HPLC)', 'Plant part': 'Root', Identity: 'Coleus forskohlii (Plectranthus barbatus), named on the certificate' },
  'senna-extract': { Sennosides: '20% (HPLC)', 'Plant part': 'Leaf or pod', Use: 'From 6 January 2027 the EU does not allow senna preparations with hydroxyanthracene derivatives in food or food supplements (Regulation (EU) 2026/2761); lots lawfully on sale before then may be sold until 3 January 2028. Medicines follow their own law' },
  'moringa-extract': { Ratio: '10 : 1 (to specification)', 'Plant part': 'Leaf', 'Extraction solvent': 'Water' },
  'green-tea-extract': { Polyphenols: '50% – 98%', EGCG: 'To specification', 'Plant part': 'Leaf', Use: 'EU food supplements that give 800 mg or more EGCG a day must carry a warning and are not for pregnant or breastfeeding women or under-18s (Regulation (EU) 2022/2340)' },
  'aloe-vera-extract': { Ratio: '200 : 1', Aloin: 'Max 0.1 ppm (decolourised)', 'Plant part': 'Leaf, inner gel', Use: 'The EU does not allow aloe leaf preparations with hydroxyanthracene derivatives in food; decolourised inner-gel extract is a different product' },
  papain: { 'Enzyme activity': '100 – 1,200 TU/mg (by grade)', Source: 'Dried latex of Carica papaya', Form: 'Crude dried latex, or spray-dried powder on a carrier', 'Reference standard': 'Food Chemicals Codex, papain', Use: 'Meat tenderising, brewing, leather and pharmaceuticals' },
  // Henna and natural dyes (batch 8): Indian standard IS 11142 for henna powder, the US colour-additive rule 21 CFR 73.2190,
  // and The Ayurvedic Pharmacopoeia of India, Part I, for henna and indigo leaf. All read in December 2026.
  'baq-henna-powder': { Lawsone: 'Min 2.5%', Mesh: '200+ mesh, triple sifted', Moisture: 'Max 8.0%', 'Extraneous sand and silica': 'Max 1.0%', 'Extraneous dyes': 'None added', 'PPD (p-phenylenediamine)': 'Not added; declared nil', 'Crop year': 'Stated per lot', Use: 'Body art. The US colour-additive rule allows henna on hair only, and an FDA import alert covers henna meant for the skin' },
  'henna-powder': { Lawsone: 'Min 1.0% in IS 11142; we supply min 1.5%', Mesh: '150 – 200 mesh; IS 11142 asks for min 95% through a 250 micron sieve', Moisture: 'Max 10.0%', 'Cold water extract': '25% – 32%', 'Crude fibre': '10% – 15%', 'Mineral matter (total ash)': '8% – 12%', 'Acid Insoluble Ash': '3% – 6%', 'Extraneous sand and silica': 'Max 1.0%; IS 11142 allows up to 5%', 'Extraneous dyes': 'None added; to pass the test', Lead: 'Max 20 ppm', Arsenic: 'Max 3 ppm', 'Reference standard': 'IS 11142 (India) and 21 CFR 73.2190 (USA)', Use: 'Hair colouring. The US rule does not allow henna on the skin or near the eyes, and the pack must carry its two warnings' },
  'henna-leaves': { ...PHARMA('2.0', '11.0', '3.0', '18.0', '25.0'), Lawsone: 'Min 1.5%', Moisture: 'Max 10.0%', 'Other plant material of the same species': 'Max 10% (US colour-additive rule)' },
  'neutral-henna': { 'Botanical source': 'Senna italica (Cassia obovata)', Lawsone: 'None; it does not change hair colour', Mesh: '150 – 200 mesh', Moisture: 'Max 8.0%', 'Extraneous dyes': 'None added' },
  'indigo-powder': { ...PHARMA('2.0', '10.0', '2.0', '7.5', '25.0'), 'Botanical source': 'Indigofera tinctoria leaf', Mesh: '150 – 200 mesh', Indigotin: 'Tested on request', 'Extraneous dyes': 'None added; no PPD', Use: 'Hair colour used after henna, and textile dyeing' },
  'herbal-henna-hair-colour': { Shades: 'Black, brown, burgundy, natural', Ingredients: 'To formula; every plant named on the label', 'PPD (p-phenylenediamine)': 'Not added; declared nil', 'Heavy metals': 'Within the cosmetic limits of your market', Mesh: '150 – 200 mesh', Use: 'Hair only. The EU and the USA do not allow PPD in products put on the skin' },
  'henna-cones': { Paste: 'Natural or instant', 'Cone size': 'To specification', 'PPD (p-phenylenediamine)': 'Not added; declared nil. Black henna with PPD is not supplied', Storage: 'Natural cones are kept frozen; instant cones are shelf stable' },
  'hair-care-herb-powders': { Mesh: '80 – 150 mesh', Moisture: 'Max 10.0%', Blend: 'Single herbs, or blended to your ratio', 'Sand and silica': 'Max 1.0%', ...MICRO, Use: 'External use only' },
  // Superfoods
  'psyllium-husk-powder': { Mesh: '40 / 60 / 100 mesh', 'Swell volume': 'Min 40 ml/g' },
  'moringa-leaf-powder': { Colour: 'Green', Protein: '20% – 28%', Mesh: '80 mesh' },
  'basil-seeds': { 'Swell ratio': 'Min 1 : 30' },
  'garden-cress-seeds': { Purity: '99% / 99.5%', Moisture: 'Max 10.0%' },
  'chia-seeds': { Purity: '99% – 99.95%', Moisture: 'Max 10.0%', 'Damaged seeds': 'Max 3.0%', Colour: 'Black mix, or white' },
  'pumpkin-seeds': { Grade: 'Kernels AAA / AA / A by size and broken share', 'Aflatoxin': 'Within market limits; tested per lot' },
  'watermelon-seeds': { Moisture: 'Max 7.0%', Colour: 'White kernels; black or brown in shell' },
  'moringa-seeds': { Germination: 'Min 80% for sowing lots, on request', 'Oil content': '35% – 40% (kernel)' },
  'amaranth-seeds': { Purity: 'Min 99%', Saponin: null, 'Damaged grains': 'Max 2.0%', 'Immature seed': 'Max 3.0%' },
  // Dehydrated onion and garlic: particle sizes
  'dehydrated-white-onion-flakes': { 'Particle size': '8 – 20 mm', 'Sulphur dioxide': 'Max 50 ppm; sulphite-free on request' },
  'dehydrated-onion-kibbled': { 'Particle size': '8 – 20 mm' },
  'dehydrated-onion-minced': { 'Particle size': '1 – 3 mm' },
  'dehydrated-onion-granules': { 'Particle size': '0.2 – 0.5 mm or 0.5 – 1 mm' },
  'dehydrated-onion-powder': { Mesh: '80 – 100 mesh (100 – 120 on request)', Moisture: 'Max 5.0%' },
  'dehydrated-garlic-flakes': { 'Particle size': 'Slices about 1.5 – 2 mm thick, 8 – 15 mm across' },
  'dehydrated-garlic-powder': { Mesh: '80 – 100 mesh (100 – 120 on request)', Moisture: 'Max 5.0%' },
  'dehydrated-red-onion-flakes': { Colour: 'Red-purple', 'Particle size': 'Flakes 8 – 20 mm; other cuts on request' },
  'dehydrated-pink-onion-flakes': { Colour: 'Pink', 'Particle size': 'Flakes 8 – 20 mm; other cuts on request' },
  'red-onion-powder': { Mesh: '80 – 100 mesh', Moisture: 'Max 5.0%', Colour: 'Pink-brown' },
  'pink-onion-powder': { Mesh: '80 – 100 mesh', Moisture: 'Max 5.0%', Colour: 'Light pink' },
  'spray-dried-onion-powder': { Mesh: '100 mesh', Moisture: 'Max 5.0%', Carrier: 'Maltodextrin (to specification)' },
  'dehydrated-garlic-minced': { 'Particle size': '1 – 3 mm' },
  'dehydrated-onion-chopped': { 'Particle size': '3 – 5 mm (5 – 8 mm large)' },
  'fried-onion': { Moisture: 'Max 5.0%', Colour: 'Golden brown', 'Dark specks / skins': null, 'Burnt pieces': 'Max 2%', 'Total Ash': null, 'Extraneous matter': null, 'Acid Insoluble Ash': null, Peroxidase: null, 'Oil content': 'Per order; low-oil on request', 'Peroxide value': 'Max 5 meq/kg', 'Total Plate Count': 'Max 10,000 cfu/g' },
  // Dehydrated vegetables: values exporters publish, inside the food-law limits above
  'tomato-powder': { ...DRIED_POWDER, Mesh: '80 – 100 mesh', Colour: 'Orange-red to red', pH: '4.0 – 4.6', Carrier: 'None in milled powder; stated for spray-dried' },
  'beetroot-powder': { ...DRIED_POWDER, Mesh: '80 – 100 mesh', Colour: 'Deep red to purple-red' },
  'spinach-powder': { ...DRIED_POWDER, Mesh: '60 – 100 mesh', Colour: 'Green' },
  'dehydrated-carrot': { Moisture: 'Max 7.0%', 'Particle size': 'Flakes and cubes 3 – 10 mm (to specification)', Colour: 'Orange to orange-red' },
  'carrot-powder': { ...DRIED_POWDER, Mesh: '60 – 100 mesh', Colour: 'Orange' },
  'dehydrated-cabbage': { Moisture: 'Max 6.0%', 'Particle size': '5 × 5 mm or 10 × 10 mm', Colour: 'Pale green to cream' },
  'potato-flakes': { Moisture: 'Max 7.0%', 'Particle size': '0.5 – 4 mm', Colour: 'Creamy white to pale yellow', 'Reducing sugars': 'Max 3.0%', 'Total Ash': 'Max 3.0%' },
  'potato-powder': { ...DRIED_POWDER, Mesh: '60 – 100 mesh', Colour: 'Creamy white', 'Reducing sugars': 'Max 3.0%' },
  'green-chilli-powder': { ...DRIED_POWDER, Mesh: '40 – 60 mesh', Colour: 'Olive to light green', 'Pungency (SHU)': 'Tested per lot', 'Sudan Dye (1,2,3,4)': 'Strictly Negative' },
  'green-chilli-flakes': { 'Particle size': '2 – 5 mm', Colour: 'Olive to light green', 'Pungency (SHU)': 'Tested per lot' },
  'dehydrated-coriander-leaves': { 'Particle size': 'Leaf flakes 2 – 5 mm', Colour: 'Green' },
  'dehydrated-okra': { 'Particle size': 'Rings 7 – 10 mm', Colour: 'Green to olive green' },
  'bitter-gourd-powder': { ...DRIED_POWDER, Mesh: '60 – 100 mesh', Colour: 'Greenish brown', Taste: 'Strongly bitter' },
  'dehydrated-garlic-granules': { 'Particle size': '0.5 – 1 mm (40 – 60 mesh on request)' },
  'spray-dried-garlic-powder': { Mesh: '100 mesh', Moisture: 'Max 5.0%', Carrier: 'Maltodextrin (to specification)' },
  // Coconut
  'desiccated-coconut': { Colour: 'White to light creamy white', Moisture: 'Max 3.0%', 'Oil content': 'Min 60.0%', 'Acidity of oil (as lauric acid)': 'Max 0.3%', 'Total Ash': 'Max 2.5%', 'Extraneous vegetable matter': 'Max 15 fragments/100 g', 'Foreign matter': 'Absent', 'Free Fatty Acid': null, Grade: 'Fine / medium / coarse / chips / shreds' },
  'dry-copra': { Grade: 'Ball, cup (edible) or milling, IS 6220', Moisture: 'Max 6.0%', 'Oil content': 'Min 65%', 'Free Fatty Acid': 'Max 0.3%', 'Mouldy or black kernels': 'Max 2%', Aflatoxin: 'Tested to your market limit' },
  cocopeat: { 'EC (1:1.5 extract)': 'Low-EC washed: max 0.5 mS/cm', pH: '5.5 – 6.8 (EN 13037)', Moisture: 'Max 20%', 'Sand / silt': 'Max 3%', Expansion: '5 kg block: 70 – 80 litres', Compression: '5:1', 'Free Fatty Acid': null, 'Oil content': null, 'Total Plate Count': null, 'E. coli': null, Salmonella: null },
  // Pulses
  'kala-chana': { Colour: 'Dark brown to black' },
  'roasted-chana': { Moisture: 'Max 5.0%', Roast: 'Even, crunchy' },
  'red-kidney-beans': { Size: 'By type (Chitra, Jammu, dark red)' },
  'broad-beans': { Size: 'By grade' },
  // Rice
  // Lengths: averages published by Indian exporters (Dec 2026). Grain class only where no reliable figure was found.
  'traditional-basmati-rice': { 'Average grain length': 'About 7.3 mm (min 6.8 mm)', Aroma: 'Strong' },
  '1509-basmati-rice': { 'Average grain length': 'About 8.4 mm (min 8.0 mm)' },
  '1718-basmati-rice': { 'Average grain length': 'About 8.4 mm (min 8.2 mm)' },
  '1401-basmati-rice': { 'Average grain length': 'About 7.7 mm' },
  'other-basmati-varieties': { 'Average grain length': 'By variety, about 7.4 – 8.5 mm' },
  'ponni-rice': { 'Grain length': '5.0 – 5.5 mm' },
  'ir36-rice': { 'Grain length': 'About 6.0 mm' },
  'swarna-rice': { 'Grain length': '5.2 – 5.5 mm, medium slender' },
  'pr11-rice': { 'Grain length': '6.8 – 6.9 mm' },
  'pr14-rice': { 'Grain length': 'About 6.9 mm' },
  'parmal-rice': { 'Grain length': '6.4 – 6.5 mm' },
  'sharbati-rice': { 'Grain length': '7.0 – 7.1 mm', Moisture: 'Max 13.0%', Broken: 'Max 2% (other grades on request)' },
  'sugandha-rice': { 'Grain length': '7.8 – 7.9 mm', Moisture: 'Max 13.0%', Broken: 'Max 2% (other grades on request)' },
  'mtu-1010-rice': { 'Grain type': 'Long slender' },
  'bpt-rice': { 'Grain type': 'Medium slender' },
  'rnr-rice': { 'Grain type': 'Short slender' },
  'hmt-rice': { 'Grain type': 'Short, very slender' },
  'kolam-rice': { 'Grain type': 'Short, fine' },
  'idli-rice': { 'Grain length': 'About 4.5 mm, short bold', Type: 'Parboiled' },
  'matta-rice': { 'Grain length': 'About 5 mm, bold', Type: 'Parboiled red rice', 'Chalky grains': null },
  'kalanamak-rice': { Aroma: 'Strong', Husk: 'Black; milled grain white' },
  'gobindobhog-rice': { 'Grain type': 'Short, bold', Aroma: 'Strong, buttery', Amylose: 'About 18%' },
  'black-rice': { 'Grain type': 'Short to medium', Colour: 'Black to deep purple, bran on', 'Chalky grains': null },
  'red-rice': { 'Grain type': 'By variety', Colour: 'Red bran, kept on or lightly milled', 'Chalky grains': null },
  'raw-white-rice': { 'Grain length': 'By variety', 'Whiteness (Kett)': 'About 31 or more' },
  'steam-rice': { 'Grain length': 'By variety', 'Whiteness (Kett)': 'About 33 – 36' },
  'parboiled-rice': { 'Grain length': 'By variety; IR64 6.0 – 6.2 mm', 'Chalky grains': 'Max 1.0%' },
  'white-sella-rice': { ...SELLA, Colour: 'Near white' },
  'cream-sella-rice': { ...SELLA, Colour: 'Light cream' },
  'golden-sella-rice': { ...SELLA, Colour: 'Golden, natural', 'Whiteness (Kett)': 'About 20 – 22' },
  'jeera-samba-rice': { 'Grain length': '3.5 – 4.5 mm', Aroma: 'Characteristic' },
  'broken-rice': { Broken: 'By grade (25% – 100%)' },
  '100-broken-rice': { Broken: '100%' },
  'tibar-basmati': { Broken: 'About 3/4 grain', 'Piece size': 'About 6 mm (from 1121)' },
  'dubar-basmati': { Broken: 'About 1/2 grain', 'Piece size': 'About 4 mm (from 1121)' },
  'mogra-basmati': { Broken: 'Small pieces' },
  'mini-mogra-basmati': { Broken: 'Smallest pieces' },
  'brown-rice': { 'Grain length': 'Basmati min 7.0 mm; others by variety', Milling: 'Husked, bran on', 'Chalky grains': null },
  // Flours: FSSAI chapter 2.4 (May 2025) where a standard exists; tighter trade values kept
  maida: { 'Total Ash': 'Max 0.6%', Protein: '9% – 11%', 'Gluten (dry)': 'Min 7.5%', Mesh: '98% through 212 micron' },
  'chakki-atta': { 'Total Ash': 'Max 2.0%', 'Acid Insoluble Ash': 'Max 0.15%', 'Gluten (wet)': 'Min 25%', Mesh: '98% through 500 micron' },
  'sooji-rava': { 'Total Ash': 'Max 1.0%', 'Gluten (dry)': 'Min 6.0%', Granulation: 'Fine / medium / coarse' },
  besan: { Moisture: 'Max 12.0%', 'Total Ash': 'Max 5.0%', 'Acid Insoluble Ash': 'Max 0.3%', Mesh: '60 – 80 mesh', Protein: 'Min 20%' },
  'rice-flour': { Mesh: 'Min 90% through 60 mesh; finer on request' },
  'bajra-flour': { 'Total Ash': null },
  'ragi-flour': { Moisture: 'Max 10.0%', 'Total Ash': null, 'Acid Insoluble Ash': 'Max 0.15%', Protein: 'Min 7.0%', 'Crude fibre': 'Max 4.5%' },
  'corn-flour': { 'Total Ash': 'Max 3.0%', Protein: 'Min 8.0%', Aflatoxin: 'Within market limits; tested per lot' },
  'corn-starch': { Starch: 'Min 98% (dry basis)', Moisture: 'Max 12.0%', pH: '4.5 – 7.0', Whiteness: 'Min 90%', 'Total Ash': 'Max 0.15%', 'Sulphur dioxide': 'Max 70 ppm' },
  sattu: { Moisture: 'Max 8.0%', 'Total Ash': null, 'Acid Insoluble Ash': 'Max 0.5%', Protein: 'Min 20%', 'Crude fibre': 'Max 3.0%', Mesh: '100% through 35 mesh' },
  'moong-flour': { Moisture: 'Max 12.0%', 'Total Ash': null, 'Acid Insoluble Ash': 'Tested per lot', Protein: 'Min 20%' },
  'urad-flour': { Moisture: 'Max 12.0%', 'Total Ash': null, 'Acid Insoluble Ash': 'Tested per lot', Protein: 'Min 20%' },
  'rajgira-flour': { Moisture: 'Max 12.0%', 'Total Ash': null, 'Acid Insoluble Ash': 'Tested per lot' },
  'singhara-flour': { Moisture: 'Max 12.0%', 'Total Ash': null, 'Acid Insoluble Ash': 'Tested per lot' },
  'kuttu-flour': { 'Total Ash': null, 'Acid Insoluble Ash': 'Tested per lot' },
  // Whole millets, flakes, grits and starches. Sabudana: FSSAI limits for sago; pearl barley and tapioca: FSSAI 2.4.
  'sorghum-jowar': { Colour: 'White to cream' },
  'pearl-millet-bajra': { Colour: 'Grey to yellow-grey', Ergot: 'Tested on request' },
  'foxtail-millet': HULLED,
  'little-millet': HULLED,
  'kodo-millet': HULLED,
  'barnyard-millet': HULLED,
  'proso-millet': HULLED,
  'poha-flattened-rice': { Moisture: 'Max 12.0%', Thickness: 'Nylon / thin / medium / thick', 'Broken flakes': 'Max 3% (agreed per order)' },
  'puffed-rice-murmura': { Moisture: 'Max 12.0% (lower limit for crispness agreed per order)', Grain: 'Round, or long and thin' },
  'sabudana-tapioca-pearls': { Starch: 'Min 96.0% (dry basis)', Moisture: 'Max 12.0%', 'Total Ash': 'Max 0.40%', 'Sulphur dioxide': 'Max 100 ppm', 'Pearl size': 'To your sample' },
  'broken-wheat-dalia': { Granulation: 'Fine / medium / coarse' },
  'idli-rava': { Granulation: 'Even, to your sample' },
  'pearl-barley': { Colour: 'Whitish', 'Other edible grains': 'Max 1.0%' },
  'tapioca-starch': { pH: '4.5 – 7.0', 'Sulphur dioxide': 'Within market limits; tested per lot', 'Hydrocyanic acid': 'Within market limits; tested per lot' },
  'indian-wheat': { Protein: '11% – 13%', 'Test weight': 'Min 76 kg/hl', Moisture: 'Max 12.0%', 'Total Ash': null, 'Acid Insoluble Ash': null, Mesh: null, 'Total Plate Count': null, 'E. coli': null, Salmonella: null },
  'wheat-bran': { Protein: '14% – 16%', Fibre: '10% – 12%' },
  'rice-bran': { 'Oil content': '14% – 18% (raw)', Protein: '12% – 14%' },
  // Oilseeds and meals
  'black-sesame': { Purity: '99% / 99.5%', Moisture: 'Max 6.0%', 'Oil content': 'Min 46%', 'Brown seeds': 'Max 3%' },
  'java-peanuts': { Count: '50/60, 60/70, 70/80, 80/90 per oz', ...PEANUT },
  'bold-peanuts': { Count: '38/42, 40/50, 50/60, 60/70 per oz', ...PEANUT },
  'blanched-peanuts': { Count: 'By count (whole) or as splits', ...PEANUT, Moisture: 'Max 6.0%' },
  'roasted-peanuts': { Count: 'By count, or as splits', ...PEANUT, Moisture: 'Max 4.0%', 'Oil content': null, Roast: 'Light, medium or dark, to your sample', ...MICRO },
  'flaxseed-powder': { Purity: null, 'Damaged seeds': null, 'Oil content': 'Full-fat (oil not removed)', Mesh: 'Fine or coarse, to your sample', 'Hydrogen cyanide': 'Max 150 mg/kg (EU retail) / 250 mg/kg', ...MICRO },
  'roasted-sesame-seeds': { Purity: '99.9% / 99.95% (hulled)', Moisture: 'Max 5.0%', 'Oil content': null, 'Damaged seeds': null, Roast: 'Light, medium or dark, to your sample', ...MICRO },
  'natural-white-sesame': { 'Oil content': '48% – 52%', Moisture: 'Max 6.0%' },
  'raw-groundnuts': { Count: '38/42 … 80/90 per oz (Bold / Java)', 'Oil content': '44% – 48%', Moisture: 'Max 7.0%', Aflatoxin: 'Max 4 ppb (EU) / 20 ppb' },
  soybeans: { 'Oil content': 'Min 18%', Protein: 'Min 35%', Moisture: 'Max 12.0%', GMO: 'Non-GM' },
  'niger-seeds': { Purity: 'Min 99%', 'Oil content': null, Germination: 'Heat-treated for bird food on request' },
  'flax-seeds': { 'Oil content': 'Min 38%', Purity: '99% / 99.5%', 'Hydrogen cyanide': 'Max 150 mg/kg (EU retail) / 250 mg/kg' },
  'sunflower-seeds': { 'Oil content': null, Type: 'Striped (snack) / black (oil, bird food) / kernels', 'Broken kernels': 'Max 5%' },
  'safflower-seeds': { 'Oil content': 'Min 30%' },
  'cottonseed-meal': { Protein: 'Min 38%', 'Free gossypol': 'Tested per lot', Aflatoxin: 'Max 20 ppb B1 (EU) / 50 ppb' },
  'other-oilseed-meals': { Protein: 'By meal: under 30% (undecorticated sunflower) to about 45% (groundnut)', Aflatoxin: 'Max 20 ppb B1 (EU) / 50 ppb' },
  // Feed meals
  'soybean-meal': { Protein: 'Min 46% \u2013 48%', 'Fat / oil': 'Max 2.0%', Fibre: 'Max 7.0%', Moisture: 'Max 12.0%', 'Sand / silica': 'Max 2.5%', 'Urease activity': '0.05 \u2013 0.30 pH rise', Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure', 'Genetic modification': 'Non-GM: no GM soybean is grown in India' },
  'de-oiled-rice-bran': { Protein: 'Min 14%', 'Fat / oil': 'Max 2.0%', Fibre: 'Max 14.0%', Moisture: 'Max 12.0%', 'Sand / silica': 'Max 3.0%', 'Total Ash': 'Max 14.0%', Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure' },
  'groundnut-cake': { Grade: 'Expeller cake (6% \u2013 8% oil) or solvent-extracted meal (max 2% oil)', Protein: 'Min 40% (cake) / Min 45% (meal)', Fibre: 'Max 10.0%', Moisture: 'Max 10.0%', 'Sand / silica': 'Max 2.5%', 'Fat / oil': null, Aflatoxin: 'Max 20 ppb (the EU feed-material limit), 5 ppb for dairy feed; tested every lot' },
  'corn-gluten-meal': { Protein: 'Min 60%', 'Fat / oil': 'Max 3.0%', Fibre: 'Max 3.0%', Moisture: 'Max 12.0%', Xanthophyll: 'On request', 'Sand / silica': null, Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure' },
  'microfine-guar-meal': { Protein: 'Min 50%', Fibre: 'Max 8.0%', Moisture: 'Max 12.0%', Mesh: '95% through 60 mesh, or to your specification', 'Fat / oil': 'Max 6.0%', 'Sand / silica': 'Max 2.5%' },
  'roasted-guar-korma-meal': { Protein: 'Min 55%', Fibre: 'Max 8.0%', Moisture: 'Max 12.0%', Colour: 'Dark brown (roasted)', 'Fat / oil': 'Max 6.0%', 'Sand / silica': 'Max 2.5%' },
  'toasted-guar-korma-meal': { Protein: 'Min 50%', Fibre: 'Max 8.0%', Moisture: 'Max 12.0%', Colour: 'Light brown (toasted)', 'Fat / oil': 'Max 6.0%', 'Sand / silica': 'Max 2.5%' },
  'guar-churi-meal': { Protein: 'Min 35%', Fibre: '13% \u2013 16%', Moisture: 'Max 12.0%', 'Fat / oil': 'Max 6.0%', 'Sand / silica': 'Max 2.5%' },
  'cassia-tora-meal': { Protein: 'Min 18%', Fibre: 'Max 15.0%', Moisture: 'Max 12.0%', Supply: 'Wild-collected seed: analysis agreed lot by lot', 'Fat / oil': 'Max 6.0%', 'Sand / silica': 'Max 2.5%' },
  'feed-maize': { Moisture: 'Max 14.0%', Protein: 'Min 7.5%', Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure', 'Genetic modification': 'Non-GM: no GM maize is grown in India' },
  'maize-grits': { Moisture: 'Max 13.0%', Fat: 'Max 1.0%', 'Particle size': 'Coarse / medium / fine, to your mesh', 'Damaged grains': null, 'Broken grains': null, Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure' },
  // Superfoods
  'psyllium-seeds': { Purity: '98% / 99%' }, // the group range is for husk
  // Coffee
  'roasted-coffee-beans': { ...ROASTCOFFEE, Roast: 'To your Agtron or colour-disc number', Defects: null, 'Screen size': null, 'Foreign Matter': 'Max 0.5%' },
  'ground-coffee': { ...ROASTCOFFEE, Roast: 'To your Agtron or colour-disc number', Grind: 'Filter / espresso / South Indian filter', Chicory: 'None, or declared percentage', Husk: 'Free from husk', Defects: null, 'Screen size': null },
  // Raisins
  'golden-raisins': { Colour: 'Golden yellow', Size: '250 – 350 berries per 100 g (by grade)' },
  'black-raisins': { Colour: 'Black', Seeds: 'Seedless or with seeds', 'Sulphur dioxide': 'Not added; tested on request' },
  'other-raisin-grades': { Colour: 'Mixed, brown or to your sample' },
  // Jaggery
  'liquid-jaggery': { Brix: '75 – 80 °Bx', Moisture: 'Not limited (liquid variety, FSSAI 2.8.4)', 'Sulphated ash': null },
  'organic-jaggery': { Certification: 'Organic certificate per shipment' },
  'jaggery-chikki': { Moisture: 'Max 3.0%', Composition: 'Jaggery with peanut, sesame, puffed rice or nuts', Aflatoxin: 'Tested on nut and groundnut recipes', Allergens: 'Peanut, sesame, tree nuts declared' },
  // Jaggery, coffee, coconut and tea (full-site audit, batch 9).
  'green-coffee-beans': { ...COFFEE, Grades: 'Plantation AA/A/B/C/PB; Cherry AB/PB/C/BBB; Robusta Parchment and Cherry' },
  'indian-arabica-coffee': { ...COFFEE, Grades: 'Plantation (washed) AA/A/B/C/PB; Cherry (natural) AB/PB/C/BBB', 'Screen size': 'AA retained on 7.10 mm (screen 18), about 90%' },
  'indian-robusta-coffee': { ...COFFEE, Grades: 'Parchment and Cherry AAA/AA/AB/PB/C/BBB; Kaapi Royale', 'Screen size': 'AA retained on 7.10 mm (screen 18), about 90%' },
  'monsooned-malabar-coffee': { ...COFFEE, Moisture: 'Higher than unmonsooned coffee; levelled off before shipment', Grades: 'Malabar AAA 7.50 mm, AA 7.10 mm, A 6.70 mm; Robusta AA 7.10 mm', 'Screen size': '90% retained on the screen of the grade' },
  'instant-coffee': { ...INSTANT, 'Bulk density': 'To your specification', Form: 'Spray-dried, agglomerated or freeze-dried' },
  'jaggery-powder': { Moisture: 'Max 3.0%', Mesh: 'Granules or fine powder' },
  'jaggery-cubes': { 'Piece weight': '5 – 20 g, to your tolerance' },
  'palm-jaggery': { ...PALMJAG, Forms: 'Blocks, balls or powder' },
  'date-palm-jaggery': { ...PALMJAG, Season: 'Tapped in winter; made to order' },
  'coconut-jaggery': { ...PALMJAG, 'Granule size (coconut sugar)': '30 – 60 mesh' },
  'flavoured-jaggery': { 'Added ingredient': '2% – 8% by weight, declared on the label' },
  'assam-ctc-tea': { ...TEA, Grades: 'BP, BOP, PF, PD and Dust' },
  'assam-orthodox-tea': { ...TEA, Grades: 'FTGFOP, TGFOP, GFOP, OP, BOP, BPS, Fannings, Dust' },
  'darjeeling-tea': { ...TEA, Flush: 'First, second, monsoon or autumn', Traceability: 'Garden invoice and lot number' },
  'nilgiri-tea': { ...TEA, Manufacture: 'Orthodox or CTC', 'Frost teas': 'December to February, made to order' },
  // Animal and bird feed (full-site audit, batch 10).
  'feed-sorghum': { Moisture: 'Max 14.0%', Protein: 'Min 8.0%', Tannin: 'Low-tannin white or pale grain; figure on request', Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure' },
  'feed-millet': { Moisture: 'Max 14.0%', Protein: 'Min 10.0%', Ergot: 'Absent', Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure' },
  'feed-barley': { Moisture: 'Max 14.0%', Protein: 'Min 10.0%', 'Test weight': 'Min 60 kg/hl on request', Aflatoxin: 'Max 20 ppb (the EU feed-material limit); to your market\u2019s figure' },
  'canary-seed': { Purity: 'Min 99%; 99.9% on request', Appearance: 'Bright, straw-coloured, polished', Moisture: 'Max 12.0%' },
  'bird-feed-millet': { Purity: 'Min 99%; 99.5% on request', Variety: 'White proso or foxtail', Moisture: 'Max 12.0%' },
  'grey-millet': { Purity: 'Min 99%; 99.5% on request', Variety: 'Grey panicum (proso)', Moisture: 'Max 12.0%' },
  'red-millet': { Purity: 'Min 99%; 99.5% on request', Variety: 'Red panicum (proso)', Moisture: 'Max 12.0%' },
  buckwheat: { Purity: 'Min 99%', Forms: 'Whole seed, hulled groats or flour', Gluten: 'None (not a cereal)', Moisture: 'Max 12.0%' },
  'bird-feed-mix': { Recipe: 'Blended to your percentages', Purity: 'Each seed cleaned to 99% minimum', Dust: 'Max 0.5%', Moisture: 'Max 12.0%' },
};

/** Typical specifications for a product without its own: its group's set, adjusted for the product. */
export function typicalSpecs(p) {
  const group = GROUP_SPECS[`${p.category}/${p.subcategory}`];
  const own = PRODUCT_SPECS[p.slug];
  if (!group && !own) return {};
  const merged = { ...(group || {}), ...(own || {}) };
  return Object.fromEntries(Object.entries(merged).filter(([, v]) => v)); // null removes a group value
}

// Container load and shelf life of whole goods that list none. Loads are the site's own planning estimates; shelf life is the
// shortest that exporters publish for whole chilli, and for whole turmeric the same as our turmeric powder.
const WHOLE_GOODS = [
  [/-chilli$/, 'chilli', '12 months'],
  [/(?<!^cut)-turmeric$|^turmeric-fingers$/, 'turmeric', '24 months'],
  [/^cumin-seeds$/, 'cumin'],
  [/^coriander-seeds$/, 'coriander'],
  [/^(black|white)-pepper$/, 'pepper', '24 months'],
  [/-masala$|^(curry|rasam|jaljeera)-powder$/, 'masala', '12 months'],
  [/^(black|natural-white)-sesame$/, 'sesame', '12 months'],
  [/-sesame$/, 'sesame'],
];
// Other goods: [20 ft load, 40 ft load, shelf life] as published by Indian exporters for the same product (December 2026).
// Where sellers disagree, a middle load and the shorter usual shelf life. A gap means no reliable figure was found.
const SPICE_POWDER = ['approx. 10–12 MT', 'approx. 20–22 MT'];
const TURMERIC_POWDER = ['approx. 12–14 MT', 'approx. 24–26 MT'];
// Flours without a published load use the besan and rice-flour figures; shelf life is the shorter one sellers give.
const MILLED = ['approx. 17–19 MT', 'approx. 25–26 MT', '6 months'];
const GRAIN = ['approx. 24 MT', 'approx. 26 MT (weight-limited)', '12 months'];
const STARCH = ['approx. 18 MT', 'approx. 25–26 MT', '12 months'];
// Dried onion and garlic: loads published by Mahuva and Gujarat packers; flakes are light, so they fill a container before it is heavy.
const ONION_CUTS = ['approx. 7–8 MT', 'approx. 17–18 MT', '12 months'];
const ONION_FINE = ['approx. 14 MT', 'approx. 25–26 MT', '12 months'];
const GARLIC_FINE = ['approx. 13–15 MT', 'approx. 25–26 MT', '12 months'];
const SUPPLY = {
  // Shelf life for the dried goods the client has not given a figure for (24 December 2026). Conservative
  // trade figures: whole seeds and lumps keep longest, oily seeds and bran turn first.
  'cut-turmeric': [null, null, '24 months'],
  'long-pepper': [null, null, '24 months'],
  'stone-flower': [null, null, '24 months'],
  'dried-raw-mango-slices': [null, null, '12 months'],
  'anardana': [null, null, '12 months'],
  'anardana-powder': [null, null, '12 months'],
  'chilli-seeds': [null, null, '6\u201312 months, because the oil turns'],
  'garden-cress-seeds': [null, null, '12 months'],
  'cottonseed-meal': [null, null, '6 months'],
  'other-oilseed-meals': [null, null, '6 months'],
  'rice-bran': [null, null, '3 months stabilised; raw bran turns rancid within weeks'],
  'henna-cones': [null, null, '3\u20136 months kept cool or frozen; cones ship fresh'],
  // Salt does not spoil; a best-before is printed only where the market asks for one.
  'black-salt': [null, null, 'No expiry; store dry'],
  'rock-salt': [null, null, 'No expiry; store dry'],
  // Shelf life published for the feed grains, bird seeds and feed meals (batch 10).
  'feed-maize': [null, null, '12 months'],
  'feed-sorghum': [null, null, '12 months'],
  'feed-millet': [null, null, '12 months'],
  'feed-barley': [null, null, '12 months'],
  'maize-grits': [null, null, '9 months'],
  'canary-seed': [null, null, '12 months'],
  'bird-feed-millet': [null, null, '12 months'],
  'grey-millet': [null, null, '12 months'],
  'red-millet': [null, null, '12 months'],
  'buckwheat': [null, null, '12 months'],
  'bird-feed-mix': [null, null, '9 months'],
  'soybean-meal': [null, null, '6 months'],
  'de-oiled-rice-bran': [null, null, '6 months'],
  'groundnut-cake': [null, null, '4 months (cake), 6 months (meal)'],
  'corn-gluten-meal': [null, null, '9 months'],
  'microfine-guar-meal': [null, null, '9 months'],
  'roasted-guar-korma-meal': [null, null, '9 months'],
  'toasted-guar-korma-meal': [null, null, '9 months'],
  'guar-churi-meal': [null, null, '9 months'],
  'cassia-tora-meal': [null, null, '9 months'],
  // Shelf life published for jaggery, coffee, coconut products and tea (batch 9).
  'desiccated-coconut': [null, null, '12 months'],
  'dry-copra': [null, null, '9 months'],
  'cocopeat': [null, null, '24 months (dry blocks)'],
  'green-coffee-beans': [null, null, '12 months (green, in jute)'],
  'indian-arabica-coffee': [null, null, '12 months (green, in jute)'],
  'indian-robusta-coffee': [null, null, '12 months (green, in jute)'],
  'monsooned-malabar-coffee': [null, null, '9 months (green, in jute)'],
  'roasted-coffee-beans': [null, null, '12 months (valved pack)'],
  'ground-coffee': [null, null, '9 months (sealed pack)'],
  'instant-coffee': [null, null, '24 months'],
  'jaggery-blocks': [null, null, '12 months'],
  'jaggery-cubes': [null, null, '12 months'],
  'jaggery-powder': [null, null, '12 months'],
  'organic-jaggery': [null, null, '12 months'],
  'liquid-jaggery': [null, null, '9 – 12 months'],
  'palm-jaggery': [null, null, '12 months'],
  'date-palm-jaggery': [null, null, '9 months'],
  'coconut-jaggery': [null, null, '12 months'],
  'flavoured-jaggery': [null, null, '9 months'],
  'jaggery-chikki': [null, null, '6 – 9 months'],
  'assam-ctc-tea': [null, null, '24 months'],
  'assam-orthodox-tea': [null, null, '24 months'],
  'darjeeling-tea': [null, null, '24 months'],
  'nilgiri-tea': [null, null, '24 months'],
  // Shelf life that Indian exporters and extract makers publish for these seeds, gums, resins, extracts and dye powders (batch 8).
  'ashwagandha-extract': [null, null, '24 months'],
  'gymnema-extract': [null, null, '24 months'],
  'bacopa-extract': [null, null, '24 months'],
  'andrographis-extract': [null, null, '24 months'],
  'fenugreek-extract': [null, null, '24 months'],
  'garcinia-extract': [null, null, '24 months'],
  'forskolin-extract': [null, null, '24 months'],
  'senna-extract': [null, null, '24 months'],
  'moringa-extract': [null, null, '24 months'],
  'green-tea-extract': [null, null, '24 months'],
  'aloe-vera-extract': [null, null, '24 months'],
  'papain': [null, null, '12 months in cool, dry storage; enzyme activity falls with time'],
  'gum-arabic': [null, null, '24–36 months'],
  'tragacanth-gum': [null, null, '24 months'],
  'karaya-gum': [null, null, '24 months'],
  'gum-ghatti': [null, null, '24 months'],
  'guar-gum': [null, null, '12–24 months'],
  'guggul-resin': [null, null, '24–36 months'],
  'boswellia-resin': [null, null, '24–36 months'],
  'myrrh-resin': [null, null, '24–36 months'],
  'dammar-resin': [null, null, '24–36 months'],
  'benzoin-resin': [null, null, '24–36 months'],
  'seedlac-shellac': [null, null, 'Seedlac 12 months; shellac 12–24 months. Both harden with age, so lots are shipped fresh'],
  'saffron': [null, null, '24–36 months in a cool, dark place'],
  'shilajit-resin': [null, null, '36 months'],
  'triphala': [null, null, '24 months'],
  'henna-leaves': [null, null, '24 months'],
  'henna-powder': [null, null, '12–24 months'],
  'baq-henna-powder': [null, null, '12 months for body art'],
  'neutral-henna': [null, null, '24 months'],
  'indigo-powder': [null, null, '24 months'],
  'herbal-henna-hair-colour': [null, null, '24–36 months'],
  'hair-care-herb-powders': [null, null, '12–24 months'],
  'mucuna-seeds': [null, null, '12 months'],
  'malkangni-seeds': [null, null, '12 months'],
  'nirmali-seeds': [null, null, '12 months'],
  'chironji-seeds': [null, null, '6–12 months'],
  'ambrette-seeds': [null, null, '12 months'],
  'gymnema-seeds': [null, null, '12 months'],
  'cassia-tora-seeds': [null, null, '12 months'],
  'red-gunja-seeds': [null, null, '24 months'],
  'neem-seeds': [null, null, '6–9 months, because the oil turns'],
  'karanj-seeds': [null, null, '9–12 months'],
  'mahua-seeds': [null, null, '6–9 months'],
  'sal-seeds': [null, null, '9–12 months'],
  'kusum-seeds': [null, null, '9–12 months'],
  'undi-seeds': [null, null, '9–12 months'],
  // Shelf life that Indian exporters publish for these leaves, fruits and powders.
  'curry-leaves': [null, null, '9–12 months'],
  'curry-leaf-powder': [null, null, '12–18 months'],
  ...Object.fromEntries(['amla-powder', 'tulsi-powder', 'shikakai-powder', 'reetha-powder'].map((s) => [s, [null, null, '12–24 months']])),
  // Shelf life that Indian exporters publish for these dried roots and barks; no published container loads were found.
  'ashwagandha-root': [null, null, '12–24 months'],
  'shatavari-root': [null, null, '24 months'],
  'licorice-root': [null, null, '12–24 months'],
  'arjuna-bark': [null, null, '12–24 months'],
  'ashwagandha-root-powder': [null, null, '12–24 months'],
  'shatavari-root-powder': [null, null, '24 months'],
  'licorice-root-powder': [null, null, '12–24 months'],
  'arjuna-bark-powder': [null, null, '12–24 months'],
  ...Object.fromEntries(['dehydrated-white-onion-flakes', 'dehydrated-onion-kibbled', 'dehydrated-red-onion-flakes', 'dehydrated-pink-onion-flakes'].map((s) => [s, ONION_CUTS])),
  ...Object.fromEntries(['dehydrated-onion-granules', 'dehydrated-onion-powder', 'red-onion-powder', 'pink-onion-powder'].map((s) => [s, ONION_FINE])),
  ...Object.fromEntries(['dehydrated-garlic-minced', 'dehydrated-garlic-granules', 'dehydrated-garlic-powder'].map((s) => [s, GARLIC_FINE])),
  'dehydrated-onion-minced': ['approx. 12 MT', 'approx. 24 MT', '12 months'],
  'dehydrated-onion-chopped': ['approx. 10 MT', 'approx. 20 MT', '12 months'],
  'fried-onion': [null, null, '6–12 months'],
  'potato-flakes': ['approx. 8 MT', 'approx. 22–23 MT', '12 months'],
  ...Object.fromEntries(['tomato-powder', 'beetroot-powder', 'spinach-powder', 'dehydrated-carrot', 'carrot-powder', 'dehydrated-cabbage', 'potato-powder', 'green-chilli-powder', 'green-chilli-flakes', 'dehydrated-coriander-leaves', 'dehydrated-okra', 'bitter-gourd-powder'].map((s) => [s, [null, null, '12 months']])),
  'dehydrated-garlic-flakes': [null, null, '12 months'], // exporters' published loads disagree (7–16 MT in 20 ft)
  'spray-dried-onion-powder': [null, null, '12 months'],
  'spray-dried-garlic-powder': [null, null, '12 months'],
  'red-chilli-powder': SPICE_POWDER,
  'kashmiri-chilli-powder': SPICE_POWDER,
  'byadgi-chilli-powder': SPICE_POWDER,
  'guntur-chilli-powder': SPICE_POWDER,
  'teja-chilli-powder': SPICE_POWDER,
  'dry-ginger-powder': SPICE_POWDER,
  'coriander-powder': [...SPICE_POWDER, '12 months'],
  'cumin-powder': [...SPICE_POWDER, '12 months'],
  'nutmeg-powder': [...SPICE_POWDER, '12 months'],
  'mace-powder': [...SPICE_POWDER, '18 months'],
  'black-pepper-powder': [...SPICE_POWDER, '12 months'],
  'fennel-powder': [...SPICE_POWDER, '12 months'],
  'fenugreek-powder': [...SPICE_POWDER, '12 months'],
  'mustard-powder': [...SPICE_POWDER, '12 months'],
  'ajwain-powder': [...SPICE_POWDER, '12 months'],
  'white-pepper-powder': [...SPICE_POWDER, '12 months'],
  'clove-powder': [...SPICE_POWDER, '12 months'],
  'cinnamon-powder': [...SPICE_POWDER, '12 months'],
  'cassia-powder': [...SPICE_POWDER, '12 months'],
  'bay-leaf-powder': [...SPICE_POWDER, '12 months'],
  'kasuri-methi': ['approx. 5–7 MT', 'approx. 10–12 MT', '12 months'],
  'amchur-powder': [null, null, '12 months'],
  'asafoetida-powder': [null, null, '12 months'],
  asafoetida: [null, null, '12 months'],
  'panch-phoron': ['approx. 14–16 MT', 'approx. 25–26 MT', '12 months'], // the lightest seeds in the mix (fennel, nigella)
  'turmeric-powder': TURMERIC_POWDER,
  'lakadong-turmeric-powder': [...TURMERIC_POWDER, '24 months'],
  'red-chilli-flakes': ['approx. 10 MT', 'approx. 20 MT', '12 months'],
  'green-cardamom': ['approx. 10 MT', 'approx. 20 MT'],
  'green-cardamom-powder': ['approx. 10 MT', 'approx. 20 MT', '18 months'],
  'black-cardamom': ['approx. 10–12 MT', 'approx. 18–22 MT', '18 months'],
  mace: ['approx. 6–8 MT', 'approx. 14–16 MT', '24 months'],
  nutmeg: ['approx. 14–15 MT', 'approx. 25 MT'],
  'dry-ginger': ['approx. 12–14 MT', 'approx. 25 MT', '24 months'],
  'cut-ginger': ['approx. 12–15 MT', 'approx. 22–25 MT', '24 months'],
  'shahi-jeera': ['approx. 12 MT', 'approx. 24 MT', '18 months'],
  'fennel-seeds': ['approx. 14–16 MT', 'approx. 25–26 MT'],
  'fenugreek-seeds': ['approx. 20 MT', 'approx. 26 MT'],
  'ajwain-seeds': ['approx. 13–14 MT', 'approx. 26 MT'],
  'mustard-seeds': ['approx. 20 MT', 'approx. 26 MT'],
  'nigella-seeds': ['approx. 14–16 MT', 'approx. 25–26 MT', '12 months'],
  'dill-seeds': ['approx. 13–14 MT', 'approx. 26 MT', '12 months'],
  'celery-seeds': ['approx. 13 MT', 'approx. 25 MT', '12 months'],
  cloves: ['approx. 10–12 MT', 'approx. 20–24 MT'],
  cinnamon: ['approx. 6.5–7 MT', 'approx. 15–16 MT'],
  cassia: ['approx. 6.5–7 MT', 'approx. 15 MT', '24 months'],
  'star-anise': ['approx. 6.5–7 MT', 'approx. 14–16 MT'],
  'bay-leaves': ['approx. 5–7 MT', 'approx. 10–14 MT'],
  tamarind: [null, null, '18 months'],
  'tamarind-kernel-powder': [null, null, '12 months'],
  'tamarind-pulp-powder': ['approx. 15 MT', 'approx. 25 MT', '12 months'],
  'psyllium-husk': ['approx. 9 MT', 'approx. 20 MT', '18 months'],
  'psyllium-husk-powder': ['approx. 16–18 MT', 'approx. 25–26 MT', '18 months'],
  'psyllium-seeds': ['approx. 18–20 MT', 'approx. 26 MT', '24 months'],
  // Oilseeds, superfoods and raisins: loads and shelf life published by Indian exporters
  'raw-groundnuts': [null, 'approx. 26 MT', '6–12 months'],
  ...Object.fromEntries(['java-peanuts', 'bold-peanuts', 'blanched-peanuts'].map((s) => [s, ['approx. 19 MT', 'approx. 26 MT', '6–12 months']])),
  'roasted-peanuts': [null, null, '6 months'],
  'flaxseed-powder': [null, null, '4–12 months, by packing'],
  'roasted-sesame-seeds': [null, null, '12 months'],
  'chia-seeds': ['approx. 18 MT', 'approx. 26 MT', '12–24 months'],
  'pumpkin-seeds': [null, null, '18 months'],
  'watermelon-seeds': [null, null, '12 months'],
  'cashew-kernels': ['approx. 15.9 MT (700 cartons)', null, '12–18 months vacuum-packed'],
  soybeans: ['approx. 24–26 MT', 'approx. 26 MT (weight-limited)', '12 months'],
  'flax-seeds': ['approx. 20 MT', 'approx. 26 MT', '12 months'],
  'sunflower-seeds': [null, null, '9–12 months'],
  'safflower-seeds': ['approx. 18 MT', null, '6\u201312 months'],
  'niger-seeds': ['approx. 20 MT', null, '6\u201312 months'],
  'mustard-meal': ['approx. 20 MT', 'approx. 25 MT'],
  'white-quinoa': ['approx. 18 MT', 'approx. 25 MT', '12–24 months'],
  'red-quinoa': ['approx. 18 MT', 'approx. 25 MT', '12–24 months'],
  'amaranth-seeds': [null, null, '12 months'],
  'basil-seeds': [null, null, '12–24 months'],
  'moringa-leaf-powder': ['approx. 9–10 MT', null, '18–24 months'],
  'moringa-seeds': [null, null, '12–24 months'],
  'wheatgrass-powder': [null, null, '12–24 months'],
  makhana: [null, 'approx. 4–6 MT'],
  'green-raisins': ['approx. 18–20 MT', null],
  ...Object.fromEntries(['golden-raisins', 'black-raisins', 'other-raisin-grades'].map((s) => [s, ['approx. 18–20 MT', null, '12 months (refrigerated storage recommended)']])),
  'roasted-chana': [null, null, '6 months'],
  'chakki-atta': [null, null, '3 months'],
  ...Object.fromEntries(['maida', 'wheat-flour', 'sooji-rava', 'broken-wheat-dalia', 'idli-rava', 'poha-flattened-rice', 'puffed-rice-murmura'].map((s) => [s, [null, null, '6 months']])),
  ...Object.fromEntries(['rice-flour', 'jowar-flour', 'ragi-flour', 'corn-flour', 'sattu', 'moong-flour', 'urad-flour', 'rajgira-flour', 'singhara-flour'].map((s) => [s, MILLED])),
  besan: ['approx. 17–18 MT', 'approx. 24–25 MT', '6 months'],
  'bajra-flour': [MILLED[0], MILLED[1], '3 months; best used fresh'],
  'kuttu-flour': [MILLED[0], MILLED[1], '3 months; best used fresh'],
  ...Object.fromEntries(['finger-millet', 'sorghum-jowar', 'pearl-millet-bajra', 'foxtail-millet', 'little-millet', 'kodo-millet', 'barnyard-millet', 'proso-millet', 'pearl-barley', 'indian-wheat'].map((s) => [s, GRAIN])),
  'corn-starch': STARCH,
  'tapioca-starch': STARCH,
  'sabudana-tapioca-pearls': [null, null, '12 months'],
  'wheat-bran': [null, null, '3 months'],
  'curcumin-extract': [null, null, '24 months'],
  'mucuna-seed-powder': [null, null, '12 months'],
  'cassia-gum-powder': [null, null, '24 months'],
  'boswellia-powder': [null, null, '24 months'],
  'gum-arabic-powder': [null, null, '24 months'],
  'boswellia-extract': [null, null, '24 months'],
  'mucuna-extract': [null, null, '24 months'],
  'tribulus-extract': [null, null, '24 months'],
  'amla-extract': [null, null, '24 months'],
  'black-pepper-extract': [null, null, '24 months'],
  'indigo-leaves': [null, null, '24 months'],
  'ginger-extract': [null, null, '36 months'],
};
// Rice keeps two years unopened; bran-on rice about six months, because the bran holds oil (Healthline, Singapore HealthHub).
const BRAN_ON = '6 months; longer in vacuum packs';
const RICE_LIFE = {
  'brown-rice': BRAN_ON, 'unpolished-rice': BRAN_ON, 'black-rice': BRAN_ON, 'red-rice': BRAN_ON,
  ...Object.fromEntries(['matta-rice', 'jeera-samba-rice', 'kalanamak-rice', 'gobindobhog-rice', 'broken-rice', '100-broken-rice', 'tibar-basmati', 'dubar-basmati', 'mogra-basmati', 'mini-mogra-basmati'].map((s) => [s, '12 months'])),
  ...Object.fromEntries(['white-sella-rice', 'cream-sella-rice', 'golden-sella-rice'].map((s) => [s, '24 months'])),
};
// Where no figure was given for a dried botanical, publish the typical dry-store life by form. Frontier Co-op puts
// whole barks at 2–3 years and whole roots at 3; Chestnut Herbal School puts roots, seeds and barks at 2–3 years and
// powders at 6–12 months; Penn State Extension puts most dried leaf herbs at about a year. These are the conservative
// end of that, and the pages say values are typical and confirmed per lot.
const SHORT_LEAF = new Set(['spearmint', 'peppermint', 'lemongrass', 'eucalyptus-leaves', 'basil-leaves', 'rosemary',
  'oregano', 'thyme', 'sage', 'green-tea-leaves', 'aloe-vera-leaf']);
const LONG_SUBS = new Set(['roots-root-products', 'barks-woods', 'rhizomes', 'gums-botanical-resins',
  'botanical-extracts', 'specialty-functional-botanicals']);
function dryLife(p) {
  if (p.slug.endsWith('-powder')) return '12 months';
  if (LONG_SUBS.has(p.subcategory)) return '24 months';
  if (p.subcategory === 'leaves-leaf-products') return SHORT_LEAF.has(p.slug) ? '12 months' : '12\u201324 months';
  if (p.subcategory === 'fruits-fruit-products') return '12\u201324 months';
  if (p.subcategory === 'seeds-seed-products' || p.subcategory === 'moringa-functional-seeds') return '12 months';
  return null;
}
export function typicalSupply(p) {
  if (p.category === 'rice') return { shelfLife: p.shelfLife || RICE_LIFE[p.slug] || (p.subcategory === 'basmati-rice' ? '24 months' : '18 months') };
  if (SUPPLY[p.slug]) {
    const [twenty, forty, life] = SUPPLY[p.slug];
    return { ...((twenty || forty) && { containerLoad: { twenty: p.containerLoad?.twenty || twenty, forty: p.containerLoad?.forty || forty } }), shelfLife: p.shelfLife || life };
  }
  if (p.category === 'pulses-legumes') return { shelfLife: p.shelfLife || '12 months' }; // WDRA storage life for pulses
  const goods = p.category === 'herbs-botanicals' ? null : WHOLE_GOODS.find(([re]) => re.test(p.slug));
  if (!goods) {
    const life = p.shelfLife || dryLife(p);
    return life ? { shelfLife: life } : {};
  }
  const { vol } = ITEMS.find((i) => i.id === goods[1]);
  const load = ({ maxT, maxV }) => `approx. ${Math.round(Math.min(maxT, maxV / vol))} MT`;
  return {
    containerLoad: { twenty: p.containerLoad?.twenty || load(CONTAINERS['20']), forty: p.containerLoad?.forty || load(CONTAINERS['40']) },
    shelfLife: p.shelfLife || goods[2],
  };
}
