import { blogPosts } from '@/data/blog';

// Blog guides linked from product pages, matched against "category/product-slug". Product-specific rules come first.
const RULES = [
  [/cumin/, 'cumin-seed-grades-singapore-europe-sortex', 'cumin-prices-what-moves-them'],
  [/turmeric/, 'turmeric-curcumin-what-buyers-check', 'turmeric-powder-vs-fingers-for-importers'],
  [/chilli/, 'indian-chilli-varieties-guide', 'red-chilli-powder-asta-shu-sudan-dye'],
  [/coriander-(seeds|powder)/, 'coriander-seed-grades-eagle-scooter-parrot'],
  [/black-cardamom/, 'black-cardamom-buying-guide'],
  [/cardamom/, 'green-cardamom-sizes-and-colour'],
  [/nutmeg|\/mace/, 'nutmeg-and-mace-buying-guide'],
  [/tamarind/, 'tamarind-from-india-buying-guide'],
  [/(dry|cut)-ginger|ginger-extract/, 'dry-ginger-from-india-buying-guide'],
  [/(black|white)-pepper/, 'black-pepper-density-garbled-ungarbled'],
  [/basmati/, '1121-vs-1509-vs-1718-basmati-rice', 'basmati-rice-quality-specs-length-broken-moisture', 'how-to-import-basmati-rice-from-india'],
  [/sella|parboiled/, 'parboiled-sella-raw-rice-difference'],
  [/^rice\//, 'non-basmati-rice-varieties-from-india', 'how-to-choose-a-rice-exporter-in-india'],
  [/\/.*onion/, 'dehydrated-onion-grades-and-uses', 'red-white-pink-dehydrated-onion'],
  [/\/.*garlic/, 'dehydrated-garlic-flakes-granules-powder'],
  [/^dehydrated-onion-garlic\//, 'steam-sterilised-spices-explained', 'mixed-container-checklist-for-importers'],
  [/psyllium/, 'psyllium-husk-purity-grades'],
  [/black-sesame/, 'black-sesame-seeds-from-india'],
  [/sesame/, 'hulled-vs-natural-sesame-seeds'],
  [/groundnut|peanut/, 'indian-groundnut-export-guide-counts-aflatoxin'],
  [/chickpea/, 'kabuli-chickpea-sizes-explained'],
  [/(^|[/-])(dal|toor|chana|moong(?!-flour))($|-)/, 'toor-chana-moong-dal-specs-for-importers'],
  [/^pulses-legumes\//, 'indian-pulses-guide-for-importers'],
  [/besan|gram-flour|sattu|(moong|urad)-flour/, 'besan-gram-flour-export-guide'],
  [/(^|[/-])(atta|wheat-flour|maida|indian-wheat|sooji-rava|broken-wheat-dalia)($|-)/, 'chakki-atta-explained-for-importers'],
  [/jaggery/, 'jaggery-export-guide', 'jaggery-powder-vs-blocks', 'organic-jaggery-from-india'],
  [/coffee/, 'indian-coffee-arabica-robusta-monsooned', 'indian-coffee-grades-plantation-cherry-robusta', 'importing-green-coffee-beans-from-india'],
  [/ashwagandha/, 'ashwagandha-root-export-guide'],
  [/senna/, 'senna-leaves-and-pods-guide'],
  [/moringa/, 'moringa-leaf-powder-export-guide'],
  [/makhana|fox-nut/, 'makhana-fox-nut-export-guide'],
  [/^herbs-botanicals\//, 'sourcing-ayurvedic-herbs-from-india'],
  [/copra/, 'copra-export-guide-milling-edible'],
  [/coco-?peat/, 'cocopeat-blocks-export-guide'],
  [/desiccated/, 'desiccated-coconut-grades-for-bakeries'],
  [/raisin/, 'indian-raisins-green-golden-black', 'raisin-quality-specs-size-moisture'],
  [/guar-(meal|korma|churi)/, 'guar-meal-korma-churi-for-feed'],
  [/bird-?(seed|food)|canary/, 'bird-seed-from-india-millet-canary-mixes'],
  [/namkeen|snack/, 'indian-snacks-namkeen-export-guide'],
  [/^foodstuff-fmcg\//, 'importing-indian-fmcg-groceries', 'planning-an-indian-fmcg-mixed-container'],
  [/^indian-spices\/.*(-masala|(curry|rasam|jaljeera)-powder)$/, 'private-label-spices-from-india'],
  [/^indian-spices\//, 'how-to-choose-an-indian-spices-exporter', 'how-to-import-spices-from-india', 'pesticide-residues-and-eu-mrls-for-spices', 'steam-sterilised-spices-explained'],
];

const bySlug = new Map(blogPosts.map((p) => [p.slug, p]));

export function relatedGuidesFor(categorySlug, productSlug, limit = 4) {
  const key = `${categorySlug}/${productSlug}`;
  const slugs = [...new Set(RULES.filter(([re]) => re.test(key)).flatMap(([, ...s]) => s))];
  return slugs.map((s) => bySlug.get(s)).filter(Boolean).slice(0, limit);
}
