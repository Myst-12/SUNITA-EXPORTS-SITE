import { CONTACT } from '@/config/site';

/** Shared by the product page and the PDF spec sheet so both always say the same thing. */

export const ON_REQUEST = 'On request';
export const SPEC_ON_REQUEST =
  'Full specification on request. We send the current specification and a certificate of analysis for the lot you are buying.';
export const FEED_NOTE = 'For animal feed use only. Not for human consumption.';
export const REGULATED_NOTE =
  'Export of this item is regulated (Indian export policy / CITES). It is supplied only from legal, documented sources with the required permits, and only where export is allowed.';
export const FMCG_NOTE =
  'Product family. Exact brands, pack sizes, units per carton and destination eligibility are confirmed with each order.';
// Position checked on 23 Dec 2026: DGFT Notifications 33/2025-26 and 47/2026-27; APEDA country requirements.
export const RICE_EXPORT_RULES =
  'Export contracts are registered with APEDA first, and shipments to the EU, the UK, Switzerland, Norway, Iceland and Liechtenstein also need an official certificate of inspection. India has changed its rice rules several times, so we confirm the position for your port in every quote.';
// Position checked on 23 Dec 2026: DGFT Notifications 34/2026-27 (flour products) and 35/2026-27 (wheat, durum).
export const WHEAT_EXPORT_RULES =
  'India stopped these exports in 2022 and made them free again on 24 August 2026 (DGFT notifications 34 and 35 of 2026-27). Rules can change with the harvest, so we confirm the position in every quote.';
export const WHEAT_GOODS = new Set(['indian-wheat', 'wheat-flour', 'chakki-atta', 'maida', 'sooji-rava']);
// Protein, g per 100 g of dry grain. Pulses: Tamil Nadu Agricultural University composition table
// (agritech.tnau.ac.in/postharvest/pht_pulses_composition.html). Millets: FAO, Sorghum and millets in human nutrition, table 17.
const PULSE_PROTEIN = {
  'kabuli-chickpeas': 17, 'desi-chickpeas': 17, 'kala-chana': 17, 'chana-dal': 21, 'roasted-chana': 22,
  'whole-black-urad': 24, 'whole-white-urad': 24, 'urad-dal-split-with-skin': 24, 'dhuli-urad-dal': 24, 'urad-gota': 24, 'urad-mogar': 24,
  'whole-green-moong': 24, 'split-moong': 24, 'moong-chilka': 24, 'yellow-moong-dal': 24, 'whole-toor': 22, 'split-toor-dal': 22,
  'whole-masoor': 25, 'red-lentils': 25, 'split-red-lentils': 25, 'green-peas': 20, 'white-peas': 20,
  'red-kidney-beans': 23, 'black-kidney-beans': 23, 'black-eyed-beans': 24, 'field-beans': 25, 'horse-gram': 22, 'moth-beans': 24,
};
const MILLET_PROTEIN = {
  'sorghum-jowar': 10.4, 'pearl-millet-bajra': 11.8, 'finger-millet': 7.7, 'foxtail-millet': 11.2,
  'proso-millet': 12.5, 'little-millet': 9.7, 'barnyard-millet': 11, 'kodo-millet': 9.8,
};
export function proteinAnswer(p) {
  if (PULSE_PROTEIN[p.slug]) return `About ${PULSE_PROTEIN[p.slug]} g per 100 g of the dry pulse (Tamil Nadu Agricultural University figures); it varies with variety and crop. Pulses contain no gluten by nature. If your label says gluten-free, ask us for a test on the lot.`;
  if (MILLET_PROTEIN[p.slug]) return `About ${MILLET_PROTEIN[p.slug]} g per 100 g, against 11.6 g for wheat (FAO table, grain at 12% moisture). It contains no gluten by nature. If your label says gluten-free, ask us for a test on the lot.`;
  return null;
}
export const SPEC_DISCLAIMER = 'Values are typical. Final specifications are confirmed per contract and lot, with a certificate of analysis.';

// Every bulk (non-FMCG) product is offered in these three cultivation types.
export const FARMING = [
  { key: 'conventional', label: 'Conventional', note: 'Standard farming, tested to your market’s residue limits.' },
  { key: 'ipm', label: 'IPM', note: 'Integrated Pest Management: fewer, controlled sprays for low-residue lots.' },
  { key: 'organic', label: 'Organic', note: 'Certified organic farms and processing, with certificates per shipment.' },
];
// Not (only) grown as a crop in India: protected plants grown in small documented plots, wild lichen, tree barks, forest fruits, tapped and collected gums and resins, forest oil seeds, wild or imported roots, hing from imported resin, nuts and seeds of mixed origin.
const NOT_FARMED = new Set(['guggul-resin','boswellia-resin','myrrh-resin','benzoin-resin','dammar-resin','karaya-gum','gum-ghatti','gum-arabic','tragacanth-gum','seedlac-shellac','shilajit-resin','triphala','chironji-seeds','mahua-seeds','sal-seeds','kusum-seeds','undi-seeds','karanj-seeds','nirmali-seeds','malkangni-seeds','red-gunja-seeds','neem-seeds','cassia-tora-seeds','boswellia-powder','gum-arabic-powder','cassia-gum-powder', 'chirata', 'haritaki', 'haritaki-powder', 'bibhitaki', 'bibhitaki-powder', 'black-himej', 'vidanga', 'gokhru', 'gokhru-powder', 'indrayan', 'juniper-berry', 'reetha-soapnut', 'reetha-powder', 'shikakai-pods', 'shikakai-powder', 'sarpagandha-root', 'kuth-root', 'kutki-root', 'jatamansi-root', 'pilizari-root', 'chobchini-root', 'akarkara-root', 'ipecac-root', 'pakhanved-root', 'oud-salib', 'musta-nagarmotha', 'dashmool', 'cashew-kernels', 'pumpkin-seeds', 'stone-flower', 'asafoetida', 'asafoetida-powder', 'anardana', 'anardana-powder', 'fried-onion', 'black-salt', 'rock-salt']);
export const farmingFor = (p) => (p.type === 'fmcg' || p.subcategory === 'barks-woods' || NOT_FARMED.has(p.slug) ? [] : FARMING);

// Indian 8-digit rice lines since 1 May 2025 (Finance Act 2025; DGFT Notification 44/2025-26).
const GI_RICE = '1006 30 91 for GI-recognised lots, otherwise 1006 30 99';
const PARBOILED = 'Basmati 1006 30 12; other rice 1006 30 19';
const RICE_LINES = {
  'matta-rice': '1006 30 11 for GI Palakkadan Matta, otherwise 1006 30 19', 'idli-rice': '1006 30 19',
  'kalanamak-rice': GI_RICE, 'gobindobhog-rice': GI_RICE,
  'parboiled-rice': PARBOILED, 'white-sella-rice': PARBOILED, 'cream-sella-rice': PARBOILED, 'golden-sella-rice': PARBOILED,
};
// Pulses, grains and flours: lines of the Indian ITC-HS schedule. Hulled millet is worked grain, so it leaves chapter 10 (chapter note 1).
const MUNG = '0713 31 90';
const URAD = '0713 31 10';
const millet = (line) => `In the husk ${line}; hulled 1104 29 00`;
const DRY_ONION = '0712 20 00';
const SESAME = '1207 40 90';
const OTHER_SEED = '1207 99 90';
const RAISIN = '0806 20 10';
const OTHER_ROOT = '1211 90 49';
const OTHER_BARK = '1211 90 39';
const OTHER_LEAF = '1211 90 29';
const OTHER_FRUIT = '1211 90 19';
const BASIL_SAGE = '1211 90 56';
const HERB_WHOLE = '1211 90 90 (whole herb) or 1211 90 29 (leaf)';
const MYROBALAN = '1211 90 19 (herbal use) or 1404 90 90 (tanning and dyeing)';
const TEA = '0902 40 20 (leaf in bulk) or 0902 40 30 (dust in bulk)';
const CHILLI = '0904 21 10';
const DRY_GINGER = '0910 11 20 (dried, unbleached) or 0910 11 30 (bleached)';
const TURMERIC = '0910 30 20 (dried); powder 0910 30 30';
const OTHER_LINES = {
  // Jaggery, coffee and coconut lines (batch 9). Codes read from India’s ITC(HS) schedule, December 2026.
  'desiccated-coconut': '0801 11 00', 'dry-copra': '1203 00 00', 'cocopeat': '5305 00 40',
  'green-coffee-beans': '0901 11 11 (Plantation A), 0901 11 12 (B), 0901 11 13 (C)',
  'indian-arabica-coffee': '0901 11 11 (Plantation A), 0901 11 12 (B), 0901 11 13 (C)',
  'indian-robusta-coffee': '0901 11 41 (Cherry AB); other grades under 0901 11',
  'roasted-coffee-beans': '0901 21 10 (bulk packing) or 0901 21 90',
  'ground-coffee': '0901 21 10 (bulk packing) or 0901 21 90',
  'jaggery-blocks': '1701 13 10',
  'jaggery-cubes': '1701 13 10',
  'jaggery-powder': '1701 13 10',
  'organic-jaggery': '1701 13 10',
  'liquid-jaggery': '1701 13 10',
  'flavoured-jaggery': '1701 13 10',
  'palm-jaggery': '1702 90 10',
  'date-palm-jaggery': '1702 90 10',
  'kabuli-chickpeas': '0713 20 10', 'desi-chickpeas': '0713 20 20', 'kala-chana': '0713 20 20', 'chana-dal': '0713 20 20',
  'whole-toor': '0713 60 00', 'split-toor-dal': '0713 60 00',
  'whole-green-moong': MUNG, 'yellow-moong-dal': MUNG, 'split-moong': MUNG, 'moong-chilka': MUNG,
  'whole-black-urad': URAD, 'whole-white-urad': URAD, 'urad-dal-split-with-skin': URAD, 'dhuli-urad-dal': URAD, 'urad-gota': URAD, 'urad-mogar': URAD,
  'whole-masoor': '0713 40 00', 'red-lentils': '0713 40 00', 'split-red-lentils': '0713 40 00',
  'green-peas': '0713 10 20', 'white-peas': '0713 10 90 (yellow peas 0713 10 10)', 'red-kidney-beans': '0713 33 00', 'black-kidney-beans': '0713 33 00',
  'black-eyed-beans': '0713 35 00', 'moth-beans': '0713 39 90', 'horse-gram': '0713 90 90', 'field-beans': '0713 90 90', 'broad-beans': '0713 50 00', 'adzuki-beans': '0713 32 00',
  'chakki-atta': '1101 00 00', 'wheat-flour': '1101 00 00', maida: '1101 00 00', 'indian-wheat': '1001 99 10; durum 1001 19 00',
  'sooji-rava': '1103 11 10 (groats) or 1103 11 20 (meal)', 'broken-wheat-dalia': '1103 11 10 (groats) or 1103 11 20 (meal)',
  besan: '1106 10 90', sattu: '1106 10 90', 'moong-flour': '1106 10 90', 'urad-flour': '1106 10 90', 'singhara-flour': '1106 30 20',
  'rice-flour': '1102 90 22 (white rice) or 1102 90 21 (brown rice)', 'bajra-flour': '1102 90 90', 'jowar-flour': '1102 90 90', 'ragi-flour': '1102 90 90',
  'rajgira-flour': '1102 90 90', 'kuttu-flour': '1102 90 90', 'corn-flour': '1102 20 00', 'corn-starch': '1108 12 00', 'tapioca-starch': '1108 14 00',
  'wheat-bran': '2302 30 00', 'rice-bran': '2302 40 00 (raw bran)',
  'finger-millet': '1008 29 30', 'sorghum-jowar': '1007 90 00 or 1008 29 10 (jawar)', 'pearl-millet-bajra': '1008 29 20',
  'barnyard-millet': millet('1008 29 40'), 'proso-millet': millet('1008 29 50'), 'foxtail-millet': millet('1008 29 60'), 'kodo-millet': millet('1008 29 70'), 'little-millet': millet('1008 29 80'),
  'poha-flattened-rice': '1904 10 20', 'puffed-rice-murmura': '1904 10 20', 'sabudana-tapioca-pearls': '1903 00 00', 'pearl-barley': '1104 29 00', 'idli-rava': '1103 19 00',
  'dehydrated-white-onion-flakes': DRY_ONION, 'dehydrated-onion-kibbled': DRY_ONION, 'dehydrated-onion-minced': DRY_ONION, 'dehydrated-onion-granules': DRY_ONION, 'dehydrated-onion-powder': DRY_ONION,
  'dehydrated-red-onion-flakes': DRY_ONION, 'dehydrated-pink-onion-flakes': DRY_ONION, 'red-onion-powder': DRY_ONION, 'pink-onion-powder': DRY_ONION, 'spray-dried-onion-powder': DRY_ONION,
  'dehydrated-garlic-flakes': '0712 90 30', 'dehydrated-garlic-minced': '0712 90 40', 'dehydrated-garlic-granules': '0712 90 40', 'dehydrated-garlic-powder': '0712 90 20', 'spray-dried-garlic-powder': '0712 90 20',
  'dehydrated-onion-chopped': DRY_ONION, 'fried-onion': '2005 99 00', 'potato-flakes': '1105 20 00', 'potato-powder': '1105 10 00', 'green-chilli-powder': '0904 22 11', 'tomato-powder': '0712 90 90; from tomato paste 2002 90 00',
  ...Object.fromEntries(['beetroot-powder', 'spinach-powder', 'dehydrated-carrot', 'carrot-powder', 'dehydrated-cabbage', 'dehydrated-coriander-leaves', 'dehydrated-okra', 'bitter-gourd-powder'].map((s) => [s, '0712 90 90'])),
  // Oilseeds, superfoods, raisins (roasted seeds and makhana: new lines since 1 May 2025)
  'hulled-white-sesame': SESAME, 'natural-white-sesame': SESAME, 'black-sesame': SESAME,
  'raw-groundnuts': '1202 42 10 (HPS kernels) or 1202 42 20 (other kernels); in shell 1202 41 10', soybeans: '1201 90 00',
  'java-peanuts': '1202 42 10 (HPS kernels) or 1202 42 20 (other kernels)', 'bold-peanuts': '1202 42 10 (HPS kernels) or 1202 42 20 (other kernels); in shell 1202 41 10', 'blanched-peanuts': '1202 42 10 or 1202 42 20',
  'roasted-peanuts': '2008 11 00', 'roasted-sesame-seeds': '2008 19 91', 'flaxseed-powder': '1208 90 00', 'chia-seeds': OTHER_SEED, 'pumpkin-seeds': OTHER_SEED, 'watermelon-seeds': '1207 70 90',
  'cashew-kernels': '0801 32 20 (whole) or 0801 32 10 (broken)',
  'flax-seeds': '1204 00 90', 'sunflower-seeds': '1206 00 90', 'safflower-seeds': '1207 60 90', 'niger-seeds': '1207 99 30',
  'cottonseed-meal': '2306 10 10 or 2306 10 20 (decorticated); 2306 10 30 or 2306 10 40 (undecorticated)',
  'mustard-meal': 'Rapeseed meal 2306 49 00; mustard cake 2306 90 12 (expeller) or 2306 90 21 (solvent-extracted)',
  'psyllium-seeds': '1211 90 13', 'psyllium-husk': '1211 90 32', 'psyllium-husk-powder': '1211 90 32',
  'moringa-leaf-powder': '1211 90 29 or 1211 90 90', 'wheatgrass-powder': '1211 90 29 or 1211 90 90',
  'basil-seeds': OTHER_SEED, 'garden-cress-seeds': OTHER_SEED, 'moringa-seeds': `${OTHER_SEED}; for sowing 1209 99 90`,
  makhana: '2008 19 21 (popped) or 2008 19 22 (powder)', 'white-quinoa': '1008 50 00', 'red-quinoa': '1008 50 00', 'amaranth-seeds': '1008 29 91',
  // Roots, rhizomes and barks
  'ashwagandha-root': '1211 90 57', 'ashwagandha-root-powder': '1211 90 57', 'sarpagandha-root': '1211 90 44', 'kuth-root': '1211 90 46', 'ipecac-root': '1211 90 43',
  sariva: '1211 90 47 or 1211 90 49', 'chobchini-root': '1211 90 47 or 1211 90 49', 'kutja-root': '1211 90 39 (bark) or 1211 90 49 (root)',
  vacha: '1211 90 48', zedoary: '1211 90 45', kulanjan: '1211 90 42',
  ...Object.fromEntries(['shatavari-root', 'shatavari-root-powder', 'safed-musli', 'licorice-root', 'licorice-root-powder', 'manjistha-root', 'manjistha-root-powder', 'akarkara-root', 'pushkarmool', 'chitrak-root', 'nishoth-root', 'kutki-root', 'tagar-root', 'jatamansi-root', 'pilizari-root', 'pakhanved-root', 'bala-root', 'vetiver-root', 'coleus-root', 'oud-salib', 'kapoor-kachri', 'musta-nagarmotha'].map((s) => [s, OTHER_ROOT])),
  'arjuna-bark': '1211 90 35', 'arjuna-bark-powder': '1211 90 35', 'ashoka-bark': '1211 90 34', 'lodhra-bark': OTHER_BARK, 'gambhari-bark': OTHER_BARK, 'neem-bark': OTHER_BARK,
  'daruharidra-stem': '1211 90 90', devdaru: '1211 90 90 (wood used in pharmacy or perfumery)', 'indian-horse-chestnut': '1211 90 19 (seed) or 1211 90 39 (bark)',
  'acacia-catechu': 'Indian katha 1404 90 50; cutch extract for dyeing 3203 00 10; bark 1211 90 39',
  // Leaves, whole herbs and fruits: 1211 90 19 is "other" among seeds and fruits, 1211 90 29 "other" among leaves, flowers and pods
  'senna-leaves': '1211 90 22', 'senna-pods': '1211 90 22', 'senna-leaf-powder': '1211 90 22', 'neem-leaves': '1211 90 23', 'neem-leaf-powder': '1211 90 23',
  'gudmar-leaves': '1211 90 24', 'gurmar-powder': '1211 90 24', spearmint: '1211 90 53', peppermint: '1211 90 53', chirata: '1211 90 55', giloy: '1211 90 58', 'giloy-powder': '1211 90 58',
  'basil-leaves': BASIL_SAGE, rosemary: BASIL_SAGE, sage: BASIL_SAGE, 'tulsi-leaves': '1211 90 56 (basil) or 1211 90 29', 'tulsi-powder': '1211 90 56 (basil) or 1211 90 29',
  oregano: '1211 90 29 or 1211 90 90', thyme: '0910 99 90', 'green-tea-leaves': '0902 20 20 (bulk) or 0902 10 (packs up to 3 kg)',
  ...Object.fromEntries(['vasa-adusa', 'nirgundi', 'moringa-leaves', 'curry-leaves', 'curry-leaf-powder', 'lemongrass', 'stevia-leaves', 'aloe-vera-leaf', 'eucalyptus-leaves'].map((s) => [s, OTHER_LEAF])),
  ...Object.fromEntries(['brahmi', 'brahmi-powder', 'bhringraj', 'bhringraj-powder', 'kalmegh', 'shankhpushpi', 'punarnava', 'gotu-kola', 'gotu-kola-powder', 'bhumyamalaki'].map((s) => [s, HERB_WHOLE])),
  ...Object.fromEntries(['bael', 'vidanga', 'gokhru', 'gokhru-powder', 'indrayan', 'juniper-berry', 'jamun-seed', 'jamun-seed-powder', 'black-himej'].map((s) => [s, OTHER_FRUIT])),
  haritaki: MYROBALAN, 'haritaki-powder': MYROBALAN, bibhitaki: MYROBALAN, 'bibhitaki-powder': MYROBALAN, 'garcinia-cambogia': '1211 90 16', kokum: '0813 40 90 (dried fruit) or 1211 90 16 (garcinia)',
  amla: '0813 40 90 (dried fruit) or 1211 90 19 (herbal use)', 'amla-powder': '1211 90 19 (herbal use) or 1106 30 90 (fruit powder)',
  'reetha-soapnut': '1404 90 90', 'reetha-powder': '1404 90 90', 'shikakai-pods': '1211 90 29 or 1404 90 90', 'shikakai-powder': '1211 90 29 or 1404 90 90',
  'pomegranate-peel': '1211 90 39 (herbal use) or 1404 90 90 (dyeing)', 'pomegranate-peel-powder': '1211 90 39 (herbal use) or 1404 90 90 (dyeing)', 'tamarind-kernel-powder': '1302 39 10', 'tamarind-pulp-powder': '1106 30 10',
  // Seeds, gums, resins, extracts, henna and dyes (batch 8). Lines read from the Indian tariff in December 2026.
  'curcumin-extract': '1302 19 90',
  'ashwagandha-extract': '1302 19 90',
  'bacopa-extract': '1302 19 90',
  'andrographis-extract': '1302 19 90',
  'ginger-extract': '1302 19 90',
  'fenugreek-extract': '1302 19 90',
  'forskolin-extract': '1302 19 90',
  'senna-extract': '1302 19 90',
  'moringa-extract': '1302 19 90',
  'green-tea-extract': '1302 19 90',
  'aloe-vera-extract': '1302 19 90',
  'boswellia-extract': '1302 19 90',
  'mucuna-extract': '1302 19 90',
  'tribulus-extract': '1302 19 90',
  'amla-extract': '1302 19 90',
  'black-pepper-extract': '1302 19 90',
  'neem-seeds': '1207 99 90',
  'karanj-seeds': '1207 99 90',
  'mahua-seeds': '1207 99 90',
  'sal-seeds': '1207 99 90',
  'kusum-seeds': '1207 99 90',
  'undi-seeds': '1207 99 90',
  'mucuna-seeds': '1211 90 90',
  'mucuna-seed-powder': '1211 90 90',
  'malkangni-seeds': '1207 99 90 (oil seed) or 1211 90 90 (herbal use)',
  'nirmali-seeds': '1211 90 90',
  'chironji-seeds': '0802 99 00',
  'ambrette-seeds': '1211 90 11',
  'gymnema-seeds': '1211 90 24',
  'cassia-tora-seeds': '1207 99 90; the gum made from it is 1302 32 31 or 1302 32 39',
  'cassia-gum-powder': '1302 32 31 (chemically treated) or 1302 32 39',
  'red-gunja-seeds': '1404 90 30 (hard seeds for carving and craft)',
  'saffron': '0910 20 10 (stigma), 0910 20 20 (stamen), 0910 20 90 (other)',
  'shilajit-resin': '1302 19 90, or 3004 90 11 when it is sold as an Ayurvedic medicine',
  'triphala': '1211 90 90, or 3004 90 11 when it is sold as an Ayurvedic medicine',
  'botanical-extracts': '1302 19 16 (neem), 1302 19 17 (gymnema), 1302 19 18 (garcinia), 1302 19 90 (other)',
  'guggul-resin': '1301 90 39 (other gum resins)',
  'boswellia-resin': '1301 90 32 (olibanum or frankincense)',
  'boswellia-powder': '1301 90 32 (olibanum or frankincense)',
  'myrrh-resin': '1301 90 31',
  'dammar-resin': '1301 90 22 (dammar batu) or 1301 90 29',
  'benzoin-resin': '1301 90 14 (benjamin ras) or 1301 90 15 (benjamin cowrie)',
  'gum-arabic': '1301 20 00',
  'gum-arabic-powder': '1301 20 00',
  'tragacanth-gum': '1301 90 17',
  'karaya-gum': '1301 90 16',
  'gum-ghatti': '1301 90 11 (Asian gum) or 1301 90 19',
  'seedlac-shellac': '1301 10 00',
  'guar-gum': '1302 32 20 (refined split) or 1302 32 30 (treated and pulverised)',
  'gymnema-extract': '1302 19 17',
  'garcinia-extract': '1302 19 18',
  'papain': '3507 90 71 (pure, pharmaceutical grade) or 3507 90 79 (other)',
  'henna-leaves': '1404 90 90',
  'indigo-leaves': '1404 90 90',
  'baq-henna-powder': '1404 90 90',
  'neutral-henna': '1404 90 90',
  'henna-powder': '1404 90 90, or 3305 90 40 when it is packed as a hair preparation',
  'indigo-powder': '3203 00 40 (natural indigo)',
  'herbal-henna-hair-colour': '3305 90 40 (hair dyes, natural, herbal or synthetic)',
  'henna-cones': '3304 99 90',
  'hair-care-herb-powders': '1404 90 21 and 1404 90 29 (soap-nut powder and other), or 3305 90 40 when packed as a hair preparation',
  'green-raisins': RAISIN, 'golden-raisins': RAISIN, 'black-raisins': RAISIN, 'other-raisin-grades': RAISIN,
  // Spices, teas, grains, meals and salt (December 2026). Lines read from India's ITC(HS)
  // tariff as it stands now (CBIC/ICEGATE), cross-checked against the DGFT Schedule 1 chapter text.
  'dried-raw-mango-slices': '0804 50 30 (mangoes, sliced dried)', tamarind: '0813 40 10',
  'monsooned-malabar-coffee': '0901 11 90 (other, not decaffeinated); the plantation and cherry grade lines sit under 0901 11',
  'assam-ctc-tea': TEA, 'assam-orthodox-tea': TEA, 'darjeeling-tea': TEA, 'nilgiri-tea': TEA,
  'black-pepper': '0904 11 30 (garbled) or 0904 11 40 (ungarbled)', 'white-pepper': '0904 11 90', 'long-pepper': '0904 11 10',
  'black-pepper-powder': '0904 12 00', 'white-pepper-powder': '0904 12 00',
  ...Object.fromEntries(['byadgi-chilli', 'guntur-chilli', 'teja-chilli', 'resham-patti-chilli', 'kashmiri-chilli', 'wrinkled-273-chilli', 'endo-5-chilli', 's10-chilli', '334-chilli', 'wonder-hot-chilli', 'dd-chilli', 'mundu-chilli', 'birds-eye-chilli'].map((s) => [s, CHILLI])),
  'chilli-seeds': '0904 21 10, with the dried fruit; the separate chilli-seed line 0904 22 12 has been omitted',
  ...Object.fromEntries(['red-chilli-powder', 'kashmiri-chilli-powder', 'byadgi-chilli-powder', 'guntur-chilli-powder', 'teja-chilli-powder'].map((s) => [s, '0904 22 11'])),
  'red-chilli-flakes': '0904 22 19 (crushed, not powder)', 'green-chilli-flakes': '0904 22 19 (crushed, not powder)',
  cinnamon: '0906 11 10', cassia: '0906 19 10', 'cinnamon-powder': '0906 20 00', 'cassia-powder': '0906 20 00',
  cloves: '0907 10 20 (not extracted, other than stem)', 'clove-powder': '0907 20 00',
  nutmeg: '0908 11 20 (shelled) or 0908 11 10 (in shell)', 'nutmeg-powder': '0908 12 00', mace: '0908 21 00', 'mace-powder': '0908 22 00',
  'green-cardamom': '0908 31 20 (Alleppey green), 0908 31 30 (Coorg green) or 0908 31 50 (mixed)', 'black-cardamom': '0908 31 10 (large, Amomum)',
  'green-cardamom-powder': '0908 32 10', 'green-cardamom-husk': '0908 32 30',
  'coriander-seeds': '0909 21 90 (0909 21 10 for seed quality)', 'coriander-powder': '0909 22 00',
  'cumin-seeds': '0909 31 29 (0909 31 21 for seed quality)', 'shahi-jeera': '0909 31 19 (black cumin)', 'cumin-powder': '0909 32 00',
  'fennel-seeds': '0909 61 39 (0909 61 31 for seed quality)', 'star-anise': '0909 61 29 (badian)', 'fennel-powder': '0909 62 30',
  'dill-seeds': '0910 99 13; the Indian tariff lists dill seed under 0910 99, not under 0909',
  'dry-ginger': DRY_GINGER, 'cut-ginger': DRY_GINGER, 'dry-ginger-powder': '0910 12 10',
  ...Object.fromEntries(['turmeric-fingers', 'cut-turmeric', 'erode-turmeric', 'salem-turmeric', 'nizamabad-turmeric', 'rajapuri-turmeric', 'alleppey-turmeric', 'lakadong-turmeric', 'mango-ginger'].map((s) => [s, TURMERIC])),
  'turmeric-powder': '0910 30 30', 'lakadong-turmeric-powder': '0910 30 30',
  ...Object.fromEntries(['garam-masala', 'kitchen-king-masala', 'biryani-masala', 'chaat-masala', 'tea-masala', 'curry-powder', 'pav-bhaji-masala', 'chole-masala', 'panch-phoron', 'sambar-masala', 'rasam-powder', 'tandoori-masala', 'chicken-masala', 'meat-masala', 'jaljeera-powder', 'pani-puri-masala'].map((s) => [s, '0910 91 00'])),
  // 0910 99 runs Seed 11-19, Powder 21-29, Husk 30, Other 90
  'fenugreek-seeds': '0910 99 12', 'ajwain-seeds': '0910 99 14', 'celery-seeds': '0910 99 11; powder 0910 99 23', 'nigella-seeds': '0910 99 19 (other seed)',
  'fenugreek-powder': '0910 99 24', 'ajwain-powder': '0910 99 29 (other powder)', 'bay-leaf-powder': '0910 99 29 (other powder)',
  'bay-leaves': '0910 99 90', 'kasuri-methi': '0910 99 90', 'stone-flower': '0910 99 90',
  'feed-barley': '1003 90 00', 'feed-maize': '1005 90 11 (yellow) or 1005 90 19', 'feed-sorghum': '1007 90 00',
  buckwheat: '1008 10 90 (1008 10 10 for seed quality)', 'feed-millet': '1008 29 20 (bajra)', 'bird-feed-millet': '1008 29 20 (bajra) or 1008 29 60 (foxtail)',
  'grey-millet': '1008 29 50 (proso)', 'red-millet': '1008 29 50 (proso)', 'canary-seed': '1008 30 90 (1008 30 10 for seed quality)',
  'maize-grits': '1103 13 00', 'amchur-powder': '1106 30 30 (mango flour)', 'mustard-seeds': '1207 50 90 (1207 50 10 for seed quality)',
  anardana: '1209 99 90', 'anardana-powder': '1209 99 90', 'tamarind-seed': '1209 99 90; kernel powder 1302 39 10',
  'black-turmeric': OTHER_ROOT, 'wild-turmeric': OTHER_ROOT, 'wild-turmeric-powder': OTHER_ROOT, dashmool: OTHER_ROOT,
  asafoetida: '1301 90 13', 'asafoetida-powder': '1301 90 13', 'coconut-jaggery': '1702 90 90; palmyra sugar is 1702 90 10',
  'roasted-chana': '2008 19 40 (other roasted and fried vegetable products)',
  'instant-coffee': '2101 11 20 (not flavoured) or 2101 11 10 (flavoured)', 'mustard-powder': '2103 30 00',
  'corn-gluten-meal': '2303 10 00', 'soybean-meal': '2304 00 30 (solvent-extracted meal); expeller cake 2304 00 10',
  'groundnut-cake': '2305 00 10 (expeller) or 2305 00 20 (solvent-extracted)',
  'other-oilseed-meals': '2306 90 19 (expeller, other seeds) or 2306 90 29 (solvent-extracted, other seeds)',
  'de-oiled-rice-bran': '2306 90 90; raw bran is 2302 40 00',
  ...Object.fromEntries(['microfine-guar-meal', 'roasted-guar-korma-meal', 'toasted-guar-korma-meal', 'guar-churi-meal', 'cassia-tora-meal'].map((s) => [s, '2308 00 00'])),
  'bird-feed-mix': '2309 90 90, or 2309 90 10 when it is a compounded feed',
  'rock-salt': '2501 00 20', 'black-salt': '2501 00 90 (other); the rock salt it is made from is 2501 00 20',
};
export function indianCode(p) {
  if (OTHER_LINES[p.slug]) return OTHER_LINES[p.slug];
  if (p.category !== 'rice') return null;
  if (p.hsCode !== '1006.30') return `${p.hsCode.replace('.', ' ')} 00`;
  if (RICE_LINES[p.slug]) return RICE_LINES[p.slug];
  if (p.subcategory === 'basmati-rice') return '1006 30 92; parboiled (sella) 1006 30 12';
  if (p.subcategory === 'processing-forms') return 'Basmati 1006 30 92; other rice 1006 30 99';
  return /parboiled|sella|boiled/i.test(p.forms.join()) ? '1006 30 99; parboiled 1006 30 19' : '1006 30 99';
}

export function containerLoadText(p) {
  const c = p.containerLoad;
  if (!c) return { twenty: ON_REQUEST, forty: ON_REQUEST };
  return { twenty: c.twenty || ON_REQUEST, forty: c.forty || ON_REQUEST };
}

// First typical-spec value whose label matches (e.g. Moisture, Mesh), so the details table never invents a number.
const specValue = (p, re) => Object.entries(p.specifications || {}).find(([k, v]) => re.test(k) && v)?.[1];

/** Label/value rows for the "Product details" table. */
export function detailRows(p) {
  const load = containerLoadText(p);
  const bulk = p.type !== 'fmcg';
  return [
    ['Product', p.name],
    p.botanicalName && ['Botanical / technical name', p.botanicalName],
    ['Category', p.subcategoryName && p.subcategoryName !== p.categoryName ? `${p.categoryName} › ${p.subcategoryName}` : p.categoryName],
    p.forms.length > 0 && [p.type === 'fmcg' ? 'Pack types' : 'Forms available', p.forms.join(', ')],
    p.grades.length > 0 && ['Varieties / grades', p.grades.join(', ')],
    farmingFor(p).length > 0 && ['Cultivation', 'Conventional, IPM and Organic'],
    ['Origin', p.origin ? (/^india|blended|roasted/i.test(p.origin) ? p.origin : `India — ${p.origin}`) : 'Confirmed per lot'],
    p.hsCode && ['HS code (indicative)', p.hsCode],
    indianCode(p) && ['Indian ITC-HS code (8-digit)', indianCode(p)],
    bulk && ['Purity / grade', specValue(p, /^purity$|^grade|^quality|^cleanliness|^recipe/i) || (p.grades.length ? p.grades.slice(0, 3).join('; ') : null)],
    bulk && ['Moisture', specValue(p, /moisture|loss on drying/i)],
    bulk && ['Mesh / size', specValue(p, /mesh|\bsize\b|grain length|^grain type|^count/i)],
    ['Packing', `${p.packaging.join('; ')}${bulk && !/private.label/i.test(p.packaging.join()) ? '; retail packs and private label on request' : ''}`],
    p.type !== 'fmcg' && ['Container load, 20 ft', load.twenty],
    p.type !== 'fmcg' && ['Container load, 40 ft', load.forty],
    ['Shelf life', p.shelfLife || (p.type === 'fmcg' ? 'As printed on each pack by its maker' : ON_REQUEST)],
    ['Minimum order (MOQ)', p.type === 'fmcg' ? 'One mixed 20 ft container; cartons per product on request' : '1 MT, or part of a mixed container'],
    bulk && ['Delivery time', p.regulated ? 'After the source and export permits are confirmed; dates come with your quote' : 'Ready stock 7–10 working days; private label 2–4 weeks'],
    ['Payment terms', '50% advance and the balance against a scan copy of the Bill of Lading, or a 100% irrevocable LC at sight from a first-class bank'],
    ['Port & terms', `FOB ${CONTACT.port}; CFR or CIF on request`],
    // A row with no figure behind it is left out; the page says how to ask for it instead.
  ].filter((row) => row && row[1] && row[1] !== ON_REQUEST);
}
