import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { FMCG_SCOPE, fitDescription, getAllProducts, madeByUs as madeByUsFor, getCategoryBySlug, getProductBySlug, getRelatedProducts, productUrl, quoteUrl, specSheetUrl } from '@/data/products';
import Breadcrumb from '@/components/Breadcrumb';
import { specialistForProduct, labelInSentence, headTermPage } from '@/data/specialist';
import { faqSchema, ORGANIZATION_ID } from '@/lib/schemas';
import FactoryProof from '@/components/FactoryProof';
import { unitForProduct } from '@/data/infrastructure';
import ProductCard from '@/components/ProductCard';
import ProductGallery from '@/components/ProductGallery';
import NameCard from '@/components/NameCard';
import Icon from '@/components/Icon';
import { SITE_URL, COMPANY, CONTACT, whatsappLink } from '@/config/site';
import { getLocalNames } from '@/data/catalog/localNames';
import { tradeNamesFor } from '@/data/catalog/tradeNames';
import { detailRows, containerLoadText, SPEC_ON_REQUEST, SPEC_DISCLAIMER, FEED_NOTE, REGULATED_NOTE, FMCG_NOTE, ON_REQUEST, farmingFor, indianCode, RICE_EXPORT_RULES, WHEAT_EXPORT_RULES, WHEAT_GOODS, proteinAnswer } from '@/lib/productDetails';
import Image from 'next/image';
import InquiryForm from '@/components/InquiryForm';
import AddToEnquiry from '@/components/AddToEnquiry';
import { usesFor } from '@/data/catalog/productUses';
import { contentFor } from '@/data/catalog/productContent';
import { guideFor } from '@/data/catalog/buyingGuides';
import { relatedGuidesFor } from '@/data/catalog/relatedGuides';
import { certificates } from '@/data/certificates';
import { exportDestinations } from '@/data/countries';
import styles from './product.module.css';
import x from './extras.module.css';
import { seoTitle } from '@/lib/seoTitle';
import { OG_BASE, ogImage } from '@/lib/openGraph';
import { enAlternates } from '@/lib/i18n';
import { fmcgLine } from '@/lib/shop/fmcg';

// Inside dimensions of standard dry containers; the weight that fits depends on the product and packing.
const CONTAINERS = [
  { size: '20 ft', volume: '33.2 m³', key: 'twenty' },
  { size: '40 ft', volume: '67.7 m³', key: 'forty' },
];
const isBulkType = (p) => p.type !== 'fmcg';
// What we do to a bulk lot. Only steps the company really performs; testing is by accredited outside labs, not our own.
const MAKING = [
  ['Cleaning and destoning', 'Raw material is machine-cleaned and destoned at our factories in Unjha, Guntur or Nizamabad.'],
  ['Sortex colour sorting and grading', 'Optical sorting removes discoloured and foreign particles; lots are graded to the agreed specification.'],
  ['Grinding and steam sterilisation', 'Powders are ground to the agreed mesh; steam sterilisation is available for markets with strict microbiological limits.'],
  ['Testing and certificate of analysis', 'Every lot ships with a certificate of analysis. Pesticide residue, aflatoxin and microbiological tests are done by accredited third-party laboratories when your market needs them.'],
];
// Hing is blended from imported resin, so the seed-cleaning steps do not apply.
const MAKING_HING = [['Blending in India', 'Imported asafoetida resin is blended with gum arabic and wheat or rice flour, to the strength and base you order.'], MAKING[3]];
const MAKING_RICE = [
  ['Milling', 'Paddy is cleaned, destoned and husked, then whitened and polished to the finish you order. For steam rice the paddy is steamed first; for parboiled and sella rice it is soaked, steamed and dried.'],
  ['Grading by length', 'Broken grains are separated by size, so the lot meets the broken percentage in your contract.'],
  ['Sortex colour sorting', 'Optical sorting removes discoloured, damaged and foreign grains.'],
  MAKING[3],
];
const MAKING_PULSES = [
  MAKING[0],
  ['Hulling and splitting', 'For dal, the pulse is conditioned, hulled and split. Whole pulses skip this step. Polish is added only when you order it.'],
  ['Sortex colour sorting and sizing', 'Optical sorting removes discoloured, damaged and foreign grains; sieves bring the lot to the size or count in your contract.'],
  MAKING[3],
];
const MAKING_FLOUR = [
  ['Grain cleaning', 'Grain or pulse is cleaned and destoned before milling, because sand cannot be removed from flour later.'],
  ['Milling and sieving', 'Flour is ground to the agreed fineness and sieved. Whole-grain flours are milled close to the shipment date.'],
  MAKING[3],
];
const MAKING_GRAIN = [MAKING[0], MAKING[1], MAKING[3]];
const MAKING_SEED = [
  ...MAKING_GRAIN.slice(0, 2),
  ['Steam sterilisation on request', 'Steam treatment lowers the bacteria count for markets with strict microbiological limits.'],
  MAKING[3],
];
const MAKING_RAISINS = [
  ['Drying', 'Ripe grapes are dipped, or left untreated for black raisins, and dried on racks in the shade or in the sun until moisture is within the contract limit.'],
  ['Cleaning and stem removal', 'Stems, cap-stems, dust and stones are removed, and the berries are washed and dried again if the order asks for it.'],
  ['Grading by size and colour', 'Raisins are sieved by size and sorted by colour, by machine and by hand, to the count in your contract.'],
  MAKING[3],
];
const SHELL_STEP = ['Shelling, sizing and sorting', 'Dried pods are shelled, stones and dust are removed, and kernels are sieved to the count you order. Optical and hand sorting take out dark, shrivelled and split nuts.'];
const OIL_STEP = ['Pressing and oil extraction', 'The cleaned seed is pressed. Cake keeps some of the oil; for meal, the rest is taken out with a solvent, which is then removed by steam.'];
const MAKING_DRIED = [
  ['Washing, peeling and cutting', 'Fresh onion, garlic or vegetables are washed and trimmed, then sliced or diced to an even size so that every piece dries at the same rate.'],
  ['Hot-air drying', 'The cut pieces are dried in hot air until they are below the moisture limit in your contract.'],
  ['Sorting, sieving and milling', 'Skins, dark pieces and metal are removed. The dried pieces are sieved to the cut you order, or milled to the agreed mesh.'],
  MAKING[3],
];
const MAKING_HERBS = [
  ['Identity check', 'The plant part and botanical name on your order are checked on the lot by look, smell and taste. A TLC identity test by an accredited laboratory is added when you ask for it.'],
  ['Cleaning and drying', 'Soil, stones, stems and other plant parts are removed, and the herb is dried below the moisture limit in your contract.'],
  ['Cutting or milling', 'It is packed whole, cut to size, or milled and sieved to the mesh you order. Steam sterilisation is available for markets with strict microbiological limits.'],
  MAKING[3],
];
// Forest and farm seeds, tapped gums and resins, extracts, and henna and dye leaves (full-site audit, batch 8).
const MAKING_SEEDBOT = [
  ['Collection and identity check', 'Seed is collected in season, from farms or as forest produce bought through the state collection agencies, and the botanical name on your order is checked on the lot.'],
  ['Cleaning and drying', 'Pod, husk, dust, stones and immature seed are taken out, and the seed is dried below the moisture limit in your contract.'],
  ['Grading or milling', 'It is graded by size and shipped whole, decorticated into kernels, or milled and sieved to the mesh you order.'],
  MAKING[3],
];
const MAKING_GUM = [
  ['Tapping or collection', 'The gum or resin is tapped from the tree, or collected after it has dried on the bark, in season. Forest lots come in through the collectors and the state agency.'],
  ['Hand sorting and cleaning', 'Bark, sand and discoloured pieces are picked out by hand, and the tears are dusted or washed and dried.'],
  ['Grading, kibbling or milling', 'Lots are graded by colour and size and shipped as tears, kibbled pieces or powder. Spray-dried and de-waxed grades are made to order.'],
  MAKING[3],
];
const MAKING_EXTRACT = [
  ['Raw material and identity', 'The herb is bought to the plant part and the botanical name your extract needs, and it is identified before it goes into the plant.'],
  ['Extraction', 'It is extracted with water, ethanol or a water and ethanol mixture, and the solvent is recovered. The solvent used is written on the certificate of analysis.'],
  ['Standardising and drying', 'The concentrate is set to the marker percentage you order, dried on the agreed carrier, sieved to mesh, and tested for the marker, solvent residues, heavy metals and microbiology.'],
  MAKING[3],
];
const MAKING_HENNA = [
  ['Harvest and shade drying', 'Leaves are cut in the dry season and dried in the shade on clean floors. Shade and dry storage are what hold the dye strength.'],
  ['Sifting and milling', 'Stalk, sand and dust are sifted out, and the leaf is milled and sieved to the mesh you order. Body-art grades are sifted two or three times.'],
  ['Testing and sealing', 'Lots are tested for lawsone, sand, moisture and microbiology and sealed in liners at once, because the dye fades in open air. No metal salts, synthetic dyes or PPD are added.'],
  MAKING[3],
];
const MAKING_GUAR = [
  ['Buying and cleaning', 'Guar from Rajasthan and Gujarat is cleaned, destoned and sized before splitting.'],
  ['Splitting', 'The seed is dehusked and the germ is separated, which leaves the endosperm splits that carry the gum.'],
  ['Milling to viscosity', 'Splits are milled and sieved to the viscosity and mesh you order, then tested for viscosity, protein, ash and microbiology.'],
  MAKING[3],
];
const MAKING_LAC = [
  ['Scraping and washing', 'Sticklac scraped from the host trees is washed free of twig, insect bodies and lac dye, then sieved and dried into seedlac.'],
  ['Making shellac', 'Seedlac is turned into shellac by the heat process, by hot solvent or by bleaching. The solvent route gives the de-waxed and decolourised grades.'],
  ['Grading and flaking', 'It is graded by colour index and hot-alcohol insolubles, flaked or ground, and tested against IS 15 or IS 16 before the SHEFEXIL quality certificate is issued.'],
  MAKING[3],
];
const MAKING_PAPAIN = [
  ['Scoring and collecting latex', 'Green papayas are scored on the tree and the latex is collected in trays, within hours, so that the enzyme keeps its activity.'],
  ['Drying', 'The latex is dried at low temperature into crude papain, or spray-dried on the agreed carrier.'],
  ['Setting the activity', 'Lots are blended and tested to the enzyme activity you order, then sealed and kept cool.'],
  MAKING[3],
];
// Jaggery is boiled, not cleaned and milled, so the spice-plant steps do not apply (batch 9).
const MAKING_JAGGERY = [
  ['Crushing and boiling', 'Cane is crushed within hours of cutting and the juice is strained and boiled in open pans. Where the juice is clarified, food-grade sodium bicarbonate is the only aid used, as FSSAI allows, and no colour is added.'],
  ['Setting and shaping', 'The thickened mass is poured into moulds for blocks, balls or cubes, or stirred as it cools and sieved into powder. Liquid jaggery is taken off the fire before it crystallises.'],
  ['Drying and packing', 'Pieces are cooled and dried to the moisture in your contract, then wrapped and packed in lined cartons or bags that keep moisture out.'],
  MAKING[3],
];
const MAKING_PALMJAG = [
  ['Tapping', 'The flower stalk of the palmyra, date or coconut palm is cut and the sap is collected by hand, tree by tree, through the tapping season.'],
  ['Same-day boiling', 'Sap is boiled the day it is collected, because it ferments quickly. Nothing is added to lighten the colour.'],
  ['Setting or granulating', 'It is poured into moulds for blocks and balls, or crystallised and sieved into granules for palm and coconut sugar.'],
  MAKING[3],
];
const MAKING_COFFEE = [
  ['Picking and processing', 'Ripe cherries are picked by hand. Washed lots are pulped, fermented and washed within hours; natural lots are dried whole in the fruit.'],
  ['Curing', 'At the curing works the parchment or husk is hulled off, and the beans are graded on screens and sorted by colour.'],
  ['Grading and cupping', 'Lots are made up to the grade you order, a pre-shipment sample is cupped, and the coffee ships once you approve it.'],
  MAKING[3],
];
const MAKING_ROASTCOF = [
  ['Blending and roasting', 'Green coffee is blended to your recipe and roasted to the Agtron or colour-disc number agreed with your sample, then cooled quickly.'],
  ['Grinding', 'Whole beans are packed as they are, or milled to the grind you order. Chicory, where you want it, is blended in at the declared percentage.'],
  ['Degassing and packing', 'Fresh roast gives off carbon dioxide, so packs carry a one-way valve or are gas-flushed before sealing.'],
  MAKING[3],
];
const MAKING_COCONUT = [
  ['De-husking and paring', 'Mature nuts are de-husked and split, and the brown testa is pared off the white kernel.'],
  ['Drying', 'Kernel is grated and hot-air dried for desiccated coconut, or dried whole as copra in the sun or a drier, to the moisture in your contract.'],
  ['Sifting and grading', 'Desiccated coconut is sifted into fine, medium, coarse, chip and shred cuts; copra is graded by kind and size.'],
  MAKING[3],
];
const MAKING_TEA = [
  ['Plucking and withering', 'Two leaves and a bud are plucked by hand and withered the same day in the garden factory.'],
  ['Rolling or CTC', 'Orthodox tea is rolled whole in a roller table; CTC tea is passed through cutting, tearing and curling rollers into granules.'],
  ['Fermenting, drying and sorting', 'The leaf is fermented under controlled humidity, dried, and sorted on mesh into its leaf or granule grades.'],
  MAKING[3],
];
const MAKING_COCOPEAT = [
  ['Separating and sieving', 'Coir pith is separated from the husk fibre and sieved to the particle mix you order.'],
  ['Washing and buffering', 'Pith is rinsed until the conductivity meets your figure, and buffered with a calcium solution where you ask for it.'],
  ['Drying and compressing', 'It is dried to the moisture agreed and pressed into 5 kg blocks, discs, grow bags or bales.'],
  ['Testing and certificate of analysis', 'Every lot ships with a certificate of analysis for conductivity, pH, moisture and sand. Phytosanitary and treatment documents are arranged where the destination requires them.'],
];
const MAKING_INSTANT = [
  ['Roasting and extraction', 'Roasted and ground coffee is extracted with hot water under pressure, and the extract is filtered and concentrated.'],
  ['Drying', 'The concentrate is spray-dried into powder or freeze-dried into granules; powder is agglomerated where a faster-dissolving grain is wanted.'],
  ['Packing', 'The powder is hygroscopic, so it is filled into lined drums, jars or sachets with a moisture barrier straight from the drier.'],
  MAKING[3],
];
const MAKING_CHIKKI = [
  ['Roasting the nuts', 'Groundnut, sesame or other seed is roasted, cooled and de-skinned, and damaged kernels are sorted out.'],
  ['Cooking the jaggery', 'Jaggery is cooked to the hard-crack stage, the roasted seed is folded in, and the mass is rolled thin while hot.'],
  ['Cutting and wrapping', 'Sheets are cut into bars or squares, cooled to room temperature so they stay crisp, and wrapped in laminate with a moisture barrier.'],
  MAKING[3],
];
// Feed grains, bird seeds and feed meals are not cleaned on the spice line (batch 10).
const MAKING_FEEDGRAIN = [
  ['Buying and drying', 'Grain is bought in the growing belt and dried to the moisture in your contract before it goes into store, because wet grain heats and makes aflatoxin.'],
  ['Cleaning and grading', 'Destoners, gravity separators and sieves take out dust, light grain, stones and other seeds to the limits you set.'],
  ['Bagging and loading', 'It is bagged in 50 kg PP bags, or loaded loose with a liner for a bulk container, and sealed under survey.'],
  MAKING[3],
];
const MAKING_BIRDSEED = [
  ['Cleaning to pet-bird standard', 'Seed goes over gravity tables and indented cylinders until other seeds, hulls and light grain are out, to the purity you name.'],
  ['De-dusting and polishing', 'Dust is drawn off and the seed polished, because a dusty mix irritates a caged bird.'],
  ['Treating and blending', 'Where the destination needs non-germinating seed it is heat treated, and mixes are blended to your percentages before bagging.'],
  MAKING[3],
];
const MAKING_MEAL = [
  ['Oil extraction', 'Seed is cleaned, flaked and pressed or solvent extracted at the oil mill; what is left is the meal.'],
  ['Desolventising and toasting', 'Solvent-extracted meal is steamed to drive off the solvent and toasted enough to destroy the anti-nutritional factors, without burning the lysine.'],
  ['Grinding or pelleting', 'It is ground to the mesh you ask for, or pelleted to cut dust and raise the container weight.'],
  MAKING[3],
];
const MAKING_DORB = [
  ['Rice milling', 'Bran is separated from the grain at the rice mill, as the paddy is polished.'],
  ['Oil extraction', 'The bran is solvent extracted for rice-bran oil and desolventised; the de-oiled bran is what ships.'],
  ['Pelleting or bagging', 'It is pelleted or bagged within days: bran holds a little oil and does not sit well in a warm store.'],
  MAKING[3],
];
const MAKING_GUMMEAL = [
  ['Splitting the seed', 'Guar or cassia tora seed is split and the endosperm taken for gum. The germ and hull that remain are the feed meal.'],
  ['Separating germ and hull', 'The germ gives the high-protein korma and the hull the high-fibre churi; they are separated and sold as separate grades.'],
  ['Roasting, toasting and grinding', 'The meal is roasted or lightly toasted to lower the residual gum, then ground — microfine for aquaculture pellets.'],
  MAKING[3],
];
const MAKING_CGM = [
  ['Wet milling', 'Maize is steeped and separated into starch, germ, fibre and gluten.'],
  ['Recovering the gluten', 'The gluten fraction is centrifuged off and dried; this is where the protein and the yellow xanthophyll pigments concentrate.'],
  ['Grinding and packing', 'It is ground and packed in lined bags, kept dry because the meal takes up moisture.'],
  MAKING[3],
];
const MAKING_GRITS = [
  ['Cleaning and degerming', 'Maize is cleaned, tempered and degermed, which takes out the oily germ that would turn the grits rancid.'],
  ['Milling and sieving', 'The endosperm is milled and sieved into coarse, medium and fine grits to the mesh in your contract.'],
  ['Packing', 'Grits are packed in 25 or 50 kg bags, food grade or labelled for feed use as you order.'],
  MAKING[3],
];
const MAKING_KALANAMAK = [
  ['Starting with rock salt', 'Kala namak is made, not mined: mined rock salt is the raw material, and its sodium chloride is what the finished salt is judged on.'],
  ['Firing', 'The salt is fired in a sealed kiln with harad seed and other reducing material, which turns part of the sulphate into sulphide — the source of the smell, the dark colour and the pink-grey streak when it is ground.'],
  ['Cooling, crushing and grading', 'The fired lumps are cooled, broken and sieved into lumps, granules or the mesh you order.'],
  MAKING[3],
];
const MAKING_ROCKSALT = [
  ['Mining', 'Rock salt is cut or quarried as crystal from a salt deposit, not evaporated from sea water.'],
  ['Cleaning and sizing', 'Crystal is washed free of surface grit, dried and crushed into the crystal, granule or powder size in your contract.'],
  ['Packing', 'Salt is packed in lined bags or retail packs, kept dry because it takes up moisture from the air.'],
  MAKING[3],
];
const SALTS = new Set(['black-salt', 'rock-salt']);
const GUM_MEALS = new Set(['microfine-guar-meal', 'roasted-guar-korma-meal', 'toasted-guar-korma-meal', 'guar-churi-meal', 'cassia-tora-meal']);
const PALM_SAP = new Set(['palm-jaggery', 'date-palm-jaggery', 'coconut-jaggery']);
const ROASTED_COF = new Set(['roasted-coffee-beans', 'ground-coffee']);
const TEA_GOODS = new Set(['assam-ctc-tea', 'assam-orthodox-tea', 'darjeeling-tea', 'nilgiri-tea']);
const MAKING_OWN = { 'guar-gum': MAKING_GUAR, 'seedlac-shellac': MAKING_LAC, papain: MAKING_PAPAIN, cocopeat: MAKING_COCOPEAT, 'instant-coffee': MAKING_INSTANT, 'jaggery-chikki': MAKING_CHIKKI };
const SPRAY_STEP = ['Juice to powder', 'The strained juice or purée is mixed with the agreed carrier, usually maltodextrin, and sprayed into hot air, where it dries to a fine powder.'];
const STARCH_STEP = ['Washing and separating', 'Starch is washed out of the crushed root or grain, separated from the fibre and protein, dried and sieved.'];
const FIRST_STEP = {
  makhana: ['Popping and grading', 'The dried seeds are roasted and struck open while hot, so that they pop. The puffs are then sieved by suta size and sorted by hand.'],
  'java-peanuts': SHELL_STEP, 'bold-peanuts': SHELL_STEP,
  'blanched-peanuts': ['Blanching and sorting', 'Sorted kernels are warmed until the skin loosens, the skin is rubbed off, and an optical sorter removes dark and damaged nuts before vacuum packing.'],
  'roasted-peanuts': ['Roasting', 'Sorted kernels are roasted in hot air, hot sand or oil to the shade of your sample, cooled quickly, salted or spiced if ordered, and sealed.'],
  'roasted-sesame-seeds': ['Roasting', 'Cleaned sesame, hulled or natural, is roasted to the shade of your sample, cooled quickly, sieved and sealed in liners.'],
  'green-tea-leaves': ['Heating, rolling and drying', 'Plucked leaf is steamed or pan-heated the same day so that it stays green, then rolled, dried and sifted into leaf grades and tea-bag cut.'],
  'tamarind-kernel-powder': ['Roasting, hulling and milling', 'Tamarind seed is cleaned and roasted until the brown coat loosens. The coat is removed, and the white kernel is split and milled to 100, 200 or 300 mesh. De-oiled grades have most of the fat taken out.'],
  'tamarind-pulp-powder': ['Pulp to powder', 'Tamarind is soaked and strained free of seed, shell and fibre. The pulp is mixed with the agreed carrier, usually maltodextrin, and spray- or drum-dried into a free-flowing powder.'],
  saffron: ['Picking and drying', 'Flowers are picked by hand at first light, the three red stigmas are separated the same day, and they are dried in shade or in a low-heat drier until the moisture is below the limit. Lots are then graded and sealed away from light.'],
  'shilajit-resin': ['Purification', 'Raw exudate is dissolved in water, filtered free of rock and plant matter, and dried back to a resin at low temperature, or spray-dried into powder. Every lot is tested for fulvic acid and heavy metals.'],
  triphala: ['Blending', 'Amla, haritaki and bibhitaki are milled from the rind only, with the stones removed, then blended in the ratio you order, sieved and tested as one lot.'],
  'cassia-gum-powder': ['Seed to gum', 'Cassia tora seed is cleaned and dehulled, the endosperm is split away from husk and germ, and it is milled, sieved and purified so that anthraquinones stay below the feed limit.'],
  'flaxseed-powder': ['Cleaning and milling', 'Flax is cleaned and destoned, milled whole at a low temperature so that the oil does not heat, and sealed soon after milling.'],
  'cashew-kernels': ['Shelling, peeling and grading', 'Raw nuts are steamed, shelled and dried, and the thin skin is peeled off. Kernels are then graded by count, colour and breakage, and packed under vacuum or gas.'],
  'mustard-meal': OIL_STEP, 'cottonseed-meal': OIL_STEP, 'other-oilseed-meals': OIL_STEP,
  'fried-onion': ['Slicing and frying', 'Fresh onion is peeled, sliced thin and fried in vegetable oil until golden, then drained, cooled and packed the same day. The coated type is dusted with flour before frying.'],
  'potato-flakes': ['Cooking and drum drying', 'Washed, peeled potato is cooked and mashed, dried in a thin sheet on a hot drum, and broken into flakes of the size you order.'],
  'spray-dried-onion-powder': SPRAY_STEP, 'spray-dried-garlic-powder': SPRAY_STEP,
  'roasted-chana': ['Roasting', 'Cleaned chickpeas are roasted in hot sand or hot air, then skinned if you order them without skin.'],
  'corn-starch': STARCH_STEP, 'tapioca-starch': STARCH_STEP,
  'poha-flattened-rice': ['Soaking, roasting and flattening', 'Paddy is soaked, roasted and pressed flat to the thickness you order, then sieved to remove dust and broken flakes.'],
  'puffed-rice-murmura': ['Puffing', 'Parboiled rice is puffed on hot sand or in hot air, sieved and packed in sealed liners.'],
  'sabudana-tapioca-pearls': ['Starch to pearls', 'Settled cassava starch is rolled into pearls, roasted or steamed, dried and graded by size.'],
  'broken-wheat-dalia': ['Cracking and sieving', 'Cleaned wheat is cracked and sieved into fine, medium or coarse grades.'],
  'pearl-barley': ['Hulling and pearling', 'The husk and part of the bran are rubbed off until the grain is round and pale.'],
  'idli-rava': ['Grinding and sieving', 'Rice is ground to granules and sieved to an even size.'],
  'wheat-bran': ['Separated in milling', 'Bran is sieved out as wheat is milled into flour, then packed as flakes or pellets.'],
  'rice-bran': ['Separated in milling', 'Bran comes off when brown rice is whitened. It is sold raw, or de-oiled after the oil is extracted.'],
};
function makingFor(p) {
  if (MAKING_OWN[p.slug]) return MAKING_OWN[p.slug];
  if (FIRST_STEP[p.slug]) return [FIRST_STEP[p.slug], MAKING[3]];
  if (p.slug.startsWith('asafoetida')) return MAKING_HING;
  if (TEA_GOODS.has(p.slug)) return MAKING_TEA;
  if (p.category === 'jaggery-natural-sweeteners') return PALM_SAP.has(p.slug) ? MAKING_PALMJAG : MAKING_JAGGERY;
  if (p.category === 'indian-coffee') return ROASTED_COF.has(p.slug) ? MAKING_ROASTCOF : MAKING_COFFEE;
  if (p.category === 'coconut-products') return MAKING_COCONUT;
  if (p.category === 'animal-bird-feed') {
    if (p.slug === 'corn-gluten-meal') return MAKING_CGM;
    if (p.slug === 'de-oiled-rice-bran') return MAKING_DORB;
    if (p.slug === 'maize-grits') return MAKING_GRITS;
    if (GUM_MEALS.has(p.slug)) return MAKING_GUMMEAL;
    if (p.subcategory === 'meals-milling-by-products') return MAKING_MEAL;
    if (p.subcategory === 'bird-feed-ingredients') return MAKING_BIRDSEED;
    return MAKING_FEEDGRAIN;
  }
  if (SALTS.has(p.slug)) return p.slug === 'black-salt' ? MAKING_KALANAMAK : MAKING_ROCKSALT;
  if (p.category === 'dehydrated-onion-garlic') return MAKING_DRIED;
  if (p.category === 'raisins') return MAKING_RAISINS;
  if (['roots-root-products', 'rhizomes', 'barks-woods', 'leaves-leaf-products', 'fruits-fruit-products'].includes(p.subcategory)) return MAKING_HERBS;
  if (p.subcategory === 'seeds-seed-products') return MAKING_SEEDBOT;
  if (p.subcategory === 'gums-botanical-resins') return MAKING_GUM;
  if (p.subcategory === 'botanical-extracts' || p.slug === 'botanical-extracts') return MAKING_EXTRACT;
  if (p.subcategory === 'henna-natural-dyes') return MAKING_HENNA;
  if (p.subcategory === 'groundnuts-other-oilseeds') return MAKING_GRAIN;
  if (['oilseeds', 'superfoods-functional-seeds'].includes(p.category) && !/powder|husk/.test(p.slug)) return MAKING_SEED;
  if (p.category === 'rice') return MAKING_RICE;
  if (p.category === 'pulses-legumes') return MAKING_PULSES;
  if (p.category === 'flours-milling') return p.subcategory === 'whole-millets' || p.slug === 'indian-wheat' ? MAKING_GRAIN : MAKING_FLOUR;
  return MAKING;
}
const bagIcon = (p) => (/carton|box|pack|pouch|jar|bottle/i.test(p) ? 'box' : 'bag');

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ category: p.category, product: p.slug }));
}

export async function generateMetadata({ params }) {
  const { category, product: slug } = await params;
  const product = getProductBySlug(category, slug);
  if (!product) return { title: 'Product not found' };
  const url = productUrl(product);
  const head = headTermPage(product);
  const title = head ? `${product.name}: Export Grades & Specifications` : product.metaTitle;
  const line = fmcgLine(product.slug);
  const description = line
    ? fitDescription(`${product.shortName} exporter from India: ${line.brands.slice(0, 4).join(', ')} and more.`, 'Mixed containers from Mumbai.', 'Quote in 24 h.')
    : head
    ? fitDescription(`${product.shortName} export grades, specifications, packing and container loads, shipped from Mumbai.`, product.description, 'Samples and spec sheet on request.')
    : product.metaDescription;
  return {
    title: seoTitle(title),
    description,
    alternates: enAlternates(url),
    openGraph: { ...OG_BASE, title, description, url, ...(product.image ? { images: [await ogImage(product.image, product.name)] } : {}) },
  };
}

function buildFaqs(p) {
  const line = fmcgLine(p.slug);
  const n = p.shortName;
  const lower = labelInSentence(n);
  const load = containerLoadText(p);
  const faqs = [];
  if (p.latin) {
    faqs.push({ question: `What is the botanical name of ${lower}?`, answer: `${p.name} is supplied as ${p.latin}. ${p.forms.length ? `Available forms: ${p.forms.join(', ')}.` : ''}`.trim() });
  }
  // Buyers search "<product> HS code" and "HSN code" before they import; answer it in one line.
  if (p.hsCode && p.type !== 'fmcg') {
    faqs.push({
      question: `What is the HS code (HSN) for ${lower}?`,
      answer: indianCode(p)
        ? `The usual HS code for ${lower} is ${p.hsCode}. Indian 8-digit code${p.category === 'rice' ? ' since May 2025' : ''}: ${indianCode(p)}. The code for your lot is stated on the invoice and shipping bill.`
        : `The usual HS code for ${lower} is ${p.hsCode}. The full 8-digit Indian ITC-HS code depends on the exact form and processing, and is stated on the commercial invoice and shipping bill for each order.`,
    });
  }
  const protein = proteinAnswer(p);
  if (protein) faqs.push({ question: `How much protein is in ${lower}, and is it gluten-free?`, answer: protein });
  const rules = p.category === 'rice' ? RICE_EXPORT_RULES : WHEAT_GOODS.has(p.slug) && WHEAT_EXPORT_RULES;
  if (rules) faqs.push({ question: `Is there a ban on exporting ${lower} from India?`, answer: `No, not as of December 2026. ${rules}` });
  faqs.push(
    {
      question: `What is the minimum order quantity for ${lower}?`,
      answer: p.type === 'fmcg'
        ? `FMCG products ship as part of a mixed container. Tell us the brands, pack sizes and carton quantities you need and we confirm availability and destination eligibility.`
        : `For bulk ${lower} we usually start at 1 metric ton. You can also add it to a mixed 20 ft or 40 ft container with other products — useful for trial orders and smaller importers.`,
    },
    ...(farmingFor(p).length ? [{
      question: `Do you supply organic and IPM ${lower}?`,
      answer: `Yes. ${p.shortName} is available as conventional, IPM (Integrated Pest Management) and certified organic. Organic lots ship with their organic certificates, and every lot is tested against your market's pesticide limits.`,
    }] : []),
    {
      question: `How ${/s$/.test(n) ? 'are' : 'is'} ${lower} packed for export?`,
      answer: `${p.packaging.join('; ')}.${p.type !== 'fmcg' && load.twenty !== ON_REQUEST ? ` Indicative container load: 20 ft — ${load.twenty}; 40 ft — ${load.forty}.` : ''} Private label packing with your artwork and barcodes is available.`,
    },
    {
      question: `Where can I get the specification for ${lower}?`,
      answer: Object.keys(p.specifications).length
        ? `Typical specifications are listed on this page and in the downloadable specification sheet (PDF). Final values are confirmed per contract with a certificate of analysis.`
        : `Download the specification sheet (PDF) on this page for product details. ${SPEC_ON_REQUEST}`,
    },
    {
      question: `Can you supply ${lower} under my private label?`,
      answer: p.type === 'fmcg'
        ? `Branded FMCG is supplied under the brand owner's own label. For your own label, see our private label range of spices, rice and staples.`
        : `Yes. We pack ${lower} in bulk (${p.packaging[0] || '25–50 kg bags'}) or in retail packs with your brand, artwork and barcode. Ask for the minimum quantity per pack size.`,
    },
    {
      question: `Which export documents come with ${lower}?`,
      answer: `Commercial invoice, packing list, bill of lading, certificate of origin${p.type === 'fmcg' ? '' : ', phytosanitary certificate and a certificate of analysis for the lot'}, plus any importer paperwork your country asks for.`,
    },
    {
      question: `How do I get the current export price for ${lower}?`,
      answer: `Send your required grade, packing, quantity and destination port through the quote form or WhatsApp (${CONTACT.whatsappDisplay}). We quote FOB ${CONTACT.port.split(' (')[0]}, usually within 24 hours; CFR or CIF to your port is available on request.`,
    },
  );
  // Product-specific questions from the write-up come first.
  const own = contentFor(p.slug)?.faqs || [];
  // Herbal tea buyers order by cut size; answer only where the product already lists a cut form.
  const cuts = p.category === 'herbs-botanicals' && p.slug !== 'indigo-leaves' ? p.forms.filter((f) => /\bcut\b|TBC/i.test(f)) : [];
  if (cuts.length && !own.some((f) => /C&S|TBC|tea-bag/i.test(f.question))) {
    faqs.unshift({
      question: `Can I order ${lower} cut and sifted (C&S) or tea-bag cut (TBC)?`,
      answer: `We list ${lower} as ${cuts.join(' and ').toLowerCase().replace('tbc', 'TBC')}. Cut and sifted (C&S) means cut to a size range with the dust sieved out. Tea-bag cut (TBC) is finer, so it runs through tea-bag machines. Send the size you need in mm or mesh, and we confirm the cut with a sample before you order.`,
    });
  }
  if (line) faqs.unshift({ question: `Which ${p.shortName.toLowerCase()} brands can you supply?`, answer: `Brands in our product list include ${line.brands.join(', ')}. We source them for export and do not claim to be their authorised distributor. Availability depends on the brand and destination.` });
  // The product's own HS code answer replaces the general one.
  const ownCode = own.some((f) => f.question.includes('HS code'));
  const asked = new Set(own.map((f) => f.question));
  return [...own, ...faqs.filter((f) => !asked.has(f.question) && !(ownCode && f.question.includes('(HSN)')))];
}

export default async function ProductDetailPage({ params }) {
  const { category, product: slug } = await params;
  const product = getProductBySlug(category, slug);
  const cat = getCategoryBySlug(category);
  if (!product || !cat) notFound();

  const n = product.shortName;
  // Plus the next two in the same category, wrapping round, so no product is left with only the listing link.
  const peers = getAllProducts().filter((x) => x.category === product.category);
  const at = peers.findIndex((x) => x.slug === product.slug);
  const next = [1, 2].map((i) => peers[(at + i) % peers.length]).filter((x) => x.slug !== product.slug);
  // Guar meals and guar gum come from the same seed, so each meal page links the gum.
  const gum = product.botanicalName === 'Cyamopsis tetragonoloba' && product.slug !== 'guar-gum' ? getRelatedProducts(['guar-gum']) : [];
  const related = [...new Set([...gum, ...getRelatedProducts(product.relatedProducts), ...next])];
  const exporterPages = specialistForProduct(product);
  const faqs = buildFaqs(product);
  const line = fmcgLine(product.slug);
  const specs = Object.entries(product.specifications);
  const rows = detailRows(product);
  const localNames = getLocalNames(product.slug);
  const tradeNames = tradeNamesFor(product.slug);
  const quoteHref = quoteUrl(product);
  const pdfHref = specSheetUrl(product);
  const pdfName = `${product.slug}-specification-sunita-agri-exports.pdf`;
  const waText = `Hello Sunita Agri Exports, please send your export price for ${product.name}. Quantity: __ / Destination port: __`;
  const alsoIn = (product.also || []).map((a) => getCategoryBySlug(a.category)).filter(Boolean);
  const notes = [product.feedOnly && FEED_NOTE, product.regulated && REGULATED_NOTE, product.type === 'fmcg' && FMCG_NOTE].filter(Boolean);
  const url = `${SITE_URL}${productUrl(product)}`;
  const uses = usesFor(product);
  const content = contentFor(product.slug);
  const guide = guideFor(product.slug);
  const reading = relatedGuidesFor(category, product.slug);
  // One answer-first paragraph with the facts buyers and AI assistants ask for most.
  const lc = (list) => list.map((f) => f.charAt(0).toLowerCase() + f.slice(1));
  const quick = isBulkType(product)
    ? `${product.latin && product.name.endsWith(')') ? `${product.name.slice(0, -1)}; ${product.latin})` : `${product.name}${product.latin ? ` (${product.latin})` : ''}`} is exported from India by ${COMPANY.name}${product.forms.length ? ` as ${lc(product.forms).join(', ')}` : ''}${product.grades.length ? `, in ${product.grades.slice(0, 3).join(', ')}${product.grades.length > 3 ? ' and other' : ''} grades` : ''}. It is packed in ${lc(product.packaging).slice(0, 2).join(' or ')}${product.hsCode ? `, HS code ${product.hsCode}` : ''}, and shipped FOB ${CONTACT.port.split(' (')[0]}, Mumbai. Minimum order is 1 metric ton, or part of a mixed container${farmingFor(product).length ? ', and conventional, IPM and organic lots are available' : ''}.${product.regulated ? ' It is a regulated herb: we ship only with proof of a legal source and the required permits.' : ''}`
    : `${product.name} from Indian brands is supplied by ${COMPANY.name} by the carton, in mixed containers with other groceries, spices and rice, shipped from ${CONTACT.port.split(' (')[0]}, Mumbai.${product.category === 'foodstuff-fmcg' ? ` It is one of the ${FMCG_SCOPE}.` : ''}`;
  const farming = farmingFor(product);
  const isBulk = product.type !== 'fmcg';
  // Tea is made in the garden's own factory and sold on its invoice, so we are the supplier, not the maker.
  const madeByUs = madeByUsFor(product);
  const toc = [
    content && ['overview', 'Overview'],
    guide && ['guide', 'Buying guide'],
    ['uses', 'Uses'],
    ['details', 'Product details'],
    ['specs', 'Specifications'],
    (product.grades.length > 0 || farming.length > 0) && ['grades', 'Varieties'],
    (product.packaging?.length > 0) && ['packing', 'Packing'],
    isBulk && ['containers', 'Container loads'],
    isBulk && ['quality', 'How we make it'],
    ['faq', 'FAQ'],
    ['enquiry', 'Enquiry'],
  ].filter((t) => t && (t[0] !== 'uses' || uses.length));

  const productLd = {
    '@type': 'Product',
    name: product.name,
    sku: product.slug, // our own product code; bulk goods have no barcode (GTIN)
    ...(localNames.length || tradeNames.length ? { alternateName: [...new Set([...tradeNames, ...localNames.map(([, , name]) => name)])] } : {}),
    description: product.description,
    url,
    ...(product.image ? { image: product.gallery.map((g) => `${SITE_URL}${g}`) } : {}),
    category: `${cat.name}${product.subcategoryName ? ` > ${product.subcategoryName}` : ''}`,
    // FMCG families are other companies' Indian brands that we supply, so we are not their brand or maker.
    ...(madeByUs ? { brand: { '@id': ORGANIZATION_ID }, manufacturer: { '@id': ORGANIZATION_ID } } : { seller: { '@id': ORGANIZATION_ID } }),
    countryOfOrigin: { '@type': 'Country', name: 'India' },
    additionalProperty: [
      product.botanicalName && { '@type': 'PropertyValue', name: 'Botanical name', value: product.botanicalName },
      product.hsCode && { '@type': 'PropertyValue', name: 'HS code', value: product.hsCode },
      product.forms.length && { '@type': 'PropertyValue', name: 'Forms', value: product.forms.join(', ') },
      ...specs.map(([k, v]) => ({ '@type': 'PropertyValue', name: k, value: v })),
    ].filter(Boolean),
  };

  const crumbs = [{ label: 'Home', href: '/' }, { label: 'Products', href: '/products/' }, { label: cat.name, href: `/products/${cat.slug}/` }, { label: n, href: productUrl(product) }];
  const breadcrumbLd = {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: `${SITE_URL}${c.href}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [productLd, { '@type': 'FAQPage', ...faqSchema(faqs), '@context': undefined }, breadcrumbLd] }) }} />

      <section className={styles.top}>
        <div className="container">
          <Breadcrumb inline noSchema items={[{ label: 'Products', href: '/products/' }, { label: cat.name, href: `/products/${cat.slug}/` }, { label: n, href: productUrl(product) }]} />
          <div className={styles.topGrid}>
            {product.image ? (
              <ProductGallery images={product.gallery} alt={`${product.name}${product.forms[0] ? ` — ${product.forms[0].toLowerCase()}` : ''}, exporter in India`} />
            ) : (
              <div className={styles.nameCard}>
                <NameCard name={product.name} botanical={product.latin} label={product.subcategoryName || cat.name} toneKey={product.slug} />
              </div>
            )}

            <div className={styles.info}>
              <Link href={`/products/${cat.slug}/`} className="chip">{cat.name}{product.subcategoryName && cat.subcategories.length > 1 && !cat.flat ? ` · ${product.subcategoryName}` : ''}</Link>
              <h1 className={styles.title}>{product.name}{' '}<span className={styles.titleSub}>{headTermPage(product) ? 'Export grades & specifications' : madeByUs ? 'Manufacturer, supplier & exporter in India: bulk & private label' : isBulk ? 'Supplier & exporter from India: bulk & private label' : 'Supplier & exporter from India: mixed container wholesale'}</span></h1>
              {product.latin && <p className={styles.botanical}>{product.latin}</p>}
              <p className={styles.desc}>{product.description}</p>

              <dl className={styles.facts}>
                <div className={styles.fact}><dt><Icon name="pin" size={18} />Origin</dt><dd>{product.origin || 'Confirmed per lot'}</dd></div>
                {product.hsCode && <div className={styles.fact}><dt><Icon name="file" size={18} />HS code</dt><dd>{product.hsCode}</dd></div>}
                {/* Show a known fact in each tile; when a value is still "on request", show what is always true instead. */}
                {product.type !== 'fmcg' && product.containerLoad?.twenty
                  ? <div className={styles.fact}><dt><Icon name="container" size={18} />20 ft load</dt><dd>{containerLoadText(product).twenty}</dd></div>
                  : <div className={styles.fact}><dt><Icon name="scale" size={18} />Minimum order</dt><dd>{product.type === 'fmcg' ? 'Mixed container' : '1 MT or mixed container'}</dd></div>}
                {product.shelfLife
                  ? <div className={styles.fact}><dt><Icon name="clock" size={18} />Shelf life</dt><dd>{product.shelfLife}</dd></div>
                  : <div className={styles.fact}><dt><Icon name="ship" size={18} />Ships from</dt><dd>{CONTACT.port.split(' (')[0]}, Mumbai</dd></div>}
              </dl>

              {product.forms.length > 0 && (
                <div className={styles.optionRow}>
                  <span className={styles.optionLabel}>{product.type === 'fmcg' ? 'Packs' : 'Forms'}</span>
                  <div className="chip-row">{product.forms.map((f) => <span key={f} className="chip">{f}</span>)}</div>
                </div>
              )}
              {line && (
                <div className={styles.optionRow}>
                  <span className={styles.optionLabel}>Brands</span>
                  <div className="chip-row">{line.brands.map((b) => <Link key={b} rel="nofollow" href={`/fmcg/catalogue/?${new URLSearchParams({ q: b, c: line.cat })}`} className="chip">{b}</Link>)}</div>
                </div>
              )}
              {product.grades.length > 0 && (
                <div className={styles.optionRow}>
                  <span className={styles.optionLabel}>Grades</span>
                  <div className="chip-row">{product.grades.map((g) => <span key={g} className="chip chip-lime">{g}</span>)}</div>
                </div>
              )}

              {farming.length > 0 && (
                <div className={styles.optionRow}>
                  <span className={styles.optionLabel}>Cultivation</span>
                  <div className="chip-row">{farming.map((f) => <span key={f.key} className={`chip ${x.farmChip}`}>{f.label}</span>)}</div>
                </div>
              )}

              {notes.map((t) => <p key={t} className={styles.notice}><Icon name="shield" size={16} /> {t}</p>)}

              <div className={`btn-row ${styles.ctas}`}>
                <Link rel="nofollow" href={quoteHref} className="btn btn-primary btn-lg">Request quote <Icon name="arrow-right" /></Link>
                {product.type !== 'fmcg' && <AddToEnquiry slug={product.slug} name={product.name} />}
                <a href={pdfHref} download={pdfName} className="btn btn-outline btn-lg"><Icon name="download" /> Download specification sheet</a>
                <Link rel="nofollow" href={`${quoteHref}&type=sample`} className="link-arrow">Request a sample <Icon name="arrow-right" /></Link>
              </div>
              <p className={styles.ctaNote}>PDF · product details{specs.length ? ', specification table' : ''} and contact details</p>
            </div>
          </div>
        </div>
      </section>

      <nav className={x.toc} aria-label="On this page">
        <div className={`container ${x.tocInner}`}>
          <span className={x.tocLabel}>On this page</span>
          {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>

      <section className="section-sm">
        <div className={`container ${styles.detailGrid}`}>
          <div className={styles.detailMain}>
            <p className={x.quick}><b>In short:</b> {quick}{tradeNames.length > 0 && ` Also known as ${tradeNames.join(', ').replace(/, ([^,]*)$/, ' or $1')}.`}</p>

            {content && (
              <div className={x.anchor} id="overview">
                <h2 className={styles.blockTitle}>{headTermPage(product) ? `About our ${labelInSentence(n)}` : `${n} export from India`}</h2>
                <div className={x.overview}>{content.overview.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</div>
              </div>
            )}

            {guide && (
              <div className={x.anchor} id="guide">
                <h2 className={styles.blockTitle}>Buying guide: {labelInSentence(n)}</h2>
                <h3 className={x.guideH}>{guide.compare ? 'How it compares' : 'Which grade to buy'}</h3>
                <div className={styles.tableWrap}>
                  <table className={`spec-table ${x.guideTable}`}>
                    <thead><tr><th scope="col">{guide.compare ? 'Type' : 'Grade'}</th><th scope="col">What it is</th><th scope="col">Best for</th></tr></thead>
                    <tbody>{guide.grades.map(([g, what, best, slug]) => <tr key={g}><th scope="row">{slug ? <Link href={productUrl(getRelatedProducts([slug])[0])}>{g}</Link> : g}</th><td>{what}</td><td>{best}</td></tr>)}</tbody>
                  </table>
                </div>
                {guide.season && <h3 className={x.guideH}>Crop calendar</h3>}
                {guide.season && <dl className={x.season}>{guide.season.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
                <h3 className={x.guideH}>{guide.compare ? 'What to check and what moves the price' : 'What moves the price'}</h3>
                <ul className={x.priceList}>{guide.price.map((f) => <li key={f}>{f}</li>)}</ul>
                <p className="small text-muted">Ask for today’s price and the current crop situation: we reply within 24 hours.</p>
              </div>
            )}

            {reading.length > 0 && (
              <div className={x.anchor} id="reading">
                <h2 className={styles.blockTitle}>Related guides for buyers</h2>
                <ul className={x.priceList}>
                  {reading.map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}/`}>{g.title}</Link></li>)}
                </ul>
              </div>
            )}

            {uses.length > 0 && (
              <div className={x.anchor} id="uses">
                <h2 className={styles.blockTitle}>Uses of {labelInSentence(n)}</h2>
                <ul className={x.uses} role="list">
                  {uses.map((u, i) => (
                    <li key={u.title}>
                      <span className={x.useNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <b>{u.title}</b>
                      <p>{u.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={x.anchor} id="details">
              <h2 className={styles.blockTitle}>Product details</h2>
              <div className={styles.tableWrap}>
                <table className="spec-table">
                  <tbody>
                    {rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                  </tbody>
                </table>
              </div>
              {product.containerLoad && <p className={styles.note}>Container loads are indicative and depend on packing and shipping-line weight limits.</p>}
            </div>

            <div className={x.anchor} id="specs">
              <h2 className={styles.blockTitle}>{specs.length ? 'Typical specifications' : 'Specifications'}</h2>
              {specs.length > 0 ? (
                <>
                  <div className={styles.tableWrap}>
                    <table className="spec-table">
                      <tbody>{specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
                    </table>
                  </div>
                  <p className={styles.note}>{SPEC_DISCLAIMER}</p>
                </>
              ) : (
                <div className={styles.onRequest}>
                  <p>{SPEC_ON_REQUEST}</p>
                  <Link rel="nofollow" href={quoteHref} className="link-arrow">Ask for the full specification <Icon name="arrow-right" /></Link>
                </div>
              )}
            </div>

            {(product.grades.length > 0 || farming.length > 0) && (
              <div className={x.anchor} id="grades">
                <h2 className={styles.blockTitle}>Available varieties</h2>
                {farming.length > 0 && (
                  <ul className={x.farming} role="list">
                    {farming.map((f) => (
                      <li key={f.key} data-kind={f.key}>
                        <b>{f.label === 'IPM' ? 'IPM' : f.label} {n}</b>
                        <p>{f.note}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {product.grades.length > 0 && (
                  <>
                    <p className={x.gradeLabel}>Grades</p>
                    <ul className={x.grades} role="list">
                      {product.grades.map((g) => <li key={g}><Icon name="check" size={16} /> {g}</li>)}
                    </ul>
                  </>
                )}
                <p className={styles.note}>Need another grade? Send the purity, mesh or size you buy now and we quote against it. Samples are sent before you confirm.</p>
              </div>
            )}

            {product.packaging?.length > 0 && (
              <div className={x.anchor} id="packing">
                <h2 className={styles.blockTitle}>Packing options</h2>
                <ul className={x.packs} role="list">
                  {product.packaging.map((pk) => (
                    <li key={pk}><Icon name={bagIcon(pk)} size={22} /><span>{pk}</span></li>
                  ))}
                  <li className={x.packCustom}><Icon name="tag" size={22} /><span>Private label and custom packing on request</span></li>
                </ul>
              </div>
            )}

            {isBulk && (
              <div className={x.anchor} id="containers">
                <h2 className={styles.blockTitle}>Container loads</h2>
                <div className={x.containers}>
                  {CONTAINERS.map((c) => (
                    <div key={c.key} className={x.box}>
                      <Icon name="container" size={26} />
                      <p className={x.boxSize}>{c.size} container</p>
                      <dl>
                        <div><dt>Space</dt><dd>{c.volume}</dd></div>
                        <div><dt>{n}</dt><dd>{product.containerLoad?.[c.key] || 'Confirmed with your quote'}</dd></div>
                      </dl>
                    </div>
                  ))}
                </div>
                <p className={styles.note}>Loads depend on packing and shipping-line weight limits. Smaller quantities can go in a <Link href="/mixed-container/">mixed container</Link>.</p>
              </div>
            )}

            {localNames.length > 0 && (
              <div>
                <h2 className={styles.blockTitle}>{n} in other languages</h2>
                <dl className={`notranslate ${styles.names}`} translate="no">
                  {localNames.map(([code, language, name]) => (
                    <div key={code}>
                      <dt>{language}</dt>
                      <dd lang={code}>{name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {isBulk && (
              <div className={x.anchor} id="quality">
                <h2 className={styles.blockTitle}>How we make and check {labelInSentence(n)}</h2>
                <ul className={`${x.uses} ${x.making}`} role="list">
                  {makingFor(product).map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}
                </ul>
              </div>
            )}

            <div className={x.anchor} id="faq">
              <h2 className={styles.blockTitle}>{n}: questions buyers ask</h2>
              <div className="faq-list">
                {faqs.map((f, i) => (
                  <details key={f.question} className="faq-item" open={i === 0}>
                    <summary>{f.question}</summary>
                    <div className="faq-answer">{f.answer}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className={styles.side}>
            <div className={styles.quoteCard}>
              <h3>Price for {n}</h3>
              <p>Tell us grade, packing, quantity and destination port. We reply within 24 hours.</p>
              <Link rel="nofollow" href={quoteHref} className="btn btn-primary btn-block">Request quote <Icon name="arrow-right" /></Link>
              <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-block"><Icon name="whatsapp" /> WhatsApp {CONTACT.whatsappDisplay}</a>
              {CONTACT.emails.map((e) => <a key={e} href={`mailto:${e}?subject=${encodeURIComponent(`Quote request: ${product.name}`)}`} className={styles.quoteMail}><Icon name="mail" size={16} /> {e}</a>)}
            </div>
            <a href={pdfHref} download={pdfName} className={styles.sideLink}>
              <Icon name="download" size={22} />
              <span><strong>Specification sheet</strong><small>PDF · {n}</small></span>
              <Icon name="arrow-right" size={18} />
            </a>
            <Link href="/mixed-container/" className={styles.sideLink}>
              <Icon name="container" size={22} />
              <span><strong>Add to a mixed container</strong><small>Combine with other products in one shipment</small></span>
              <Icon name="arrow-right" size={18} />
            </Link>
            {alsoIn.length > 0 && (
              <p className={styles.alsoIn}>Also listed in {alsoIn.map((c, i) => <span key={c.slug}>{i > 0 && ', '}<Link href={`/products/${c.slug}/`}>{c.name}</Link></span>)}</p>
            )}
          </aside>
        </div>
      </section>

      <section className={`section-sm ${x.certs}`} aria-labelledby="certs-title">
        <div className="container">
          <div className={x.certHead}>
            <h2 id="certs-title" className={styles.blockTitle}>Our certifications</h2>
            <Link href="/certifications/" className="link-arrow">See all certificates <Icon name="arrow-right" /></Link>
          </div>
        </div>
        <div className={`marquee ${x.marquee}`}>
          <div className="marquee-track">
            {[...certificates, ...certificates].map((c, i) => (
              <Link key={`${c.key}-${i}`} href="/certifications/" className={x.cert} aria-hidden={i >= certificates.length || undefined} tabIndex={i >= certificates.length ? -1 : undefined}>
                <span className={x.certImg}><Image src={c.image} alt={`${c.name} certificate`} fill sizes="56px" /></span>
                <span><b>{c.short}</b><small>{c.what}</small></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {unitForProduct(product.slug) && <FactoryProof units={unitForProduct(product.slug)} what={n} />}

      <section className="section-sm">
        <div className={`container ${x.markets}`}>
          <div>
            <h2 className={styles.blockTitle}>Exporting {labelInSentence(n)} to 40+ countries</h2>
            <p className={x.marketText}>We ship from {CONTACT.port.split(' (')[0]}, Mumbai with the export documents each market asks for: phytosanitary and origin certificates, lab reports and importer paperwork.{exporterPages.length > 0 && <> More on our {exporterPages.map((sp, i) => <span key={sp.href}>{i > 0 && ' and '}<Link href={sp.href}>{labelInSentence(sp.label)}</Link></span>)} page{exporterPages.length > 1 ? 's' : ''}.</>} Some of our regular markets:</p>
          </div>
          <ul className={x.flags} role="list">
            {exportDestinations.map((c) => (
              <li key={c.slug}><Link href={`/exports/${c.slug}/`}><span aria-hidden="true">{c.flag}</span> {c.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section-sm section-soft ${x.anchor}`} id="enquiry">
        <div className={`container ${x.enquiry}`}>
          <div>
            <span className="eyebrow">Bulk & export enquiries</span>
            <h2 className={x.enqTitle}>Get a quote for {n}</h2>
            <p className={x.marketText}>Share the grade, quantity, packing and destination. Our team replies within one business day with specifications and pricing.</p>
            <ul className={x.enqPoints} role="list">
              {farming.length > 0 && <li><Icon name="check" size={16} /> Conventional, IPM and organic</li>}
              <li><Icon name="check" size={16} /> Samples and lab reports on request</li>
              <li><Icon name="check" size={16} /> Private label and custom packing</li>
              <li><Icon name="check" size={16} /> Full containers or mixed loads</li>
            </ul>
          </div>
          <div className={x.enqForm}>
            <InquiryForm product={product.name} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-sm section-soft">
          <div className="container">
            <div className="section-head">
              <h2>Related products</h2>
              <Link href={`/products/${cat.slug}/`} className="link-arrow">All {labelInSentence(cat.name)} <Icon name="arrow-right" /></Link>
            </div>
            <div className="grid-4">
              {related.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <div className={styles.mobileBar} data-mobilebar="product">
        <Link rel="nofollow" href={quoteHref} className="btn btn-primary">Request quote</Link>
        <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /></a>
        <a href={pdfHref} download={pdfName} className="btn btn-outline"><Icon name="download" /> Spec sheet</a>
      </div>
    </>
  );
}
