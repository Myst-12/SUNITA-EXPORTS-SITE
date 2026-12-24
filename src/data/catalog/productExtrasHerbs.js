// Extra write-up for roots, rhizomes, barks, leaves, fruits, seeds, gums, resins, extracts and dyes (full-site audit,
// batches 6 to 8, December 2026): how to recognise the right plant part
// and the questions buyers type into Google. Look, taste, smell and limits: The Ayurvedic Pharmacopoeia of India, Part I. Export
// rules: DGFT ITC(HS) Schedule 2, chapters 12 and 44. No health, price or stock claims.
const q = (question, answer) => ({ question, answer });

const WILD_RULE = 'India bans the export of this plant when it is collected from the wild. Cultivated material may be exported with a certificate of legal possession from the forest department and a CITES permit, through named ports that include Nhava Sheva and Mumbai.';
const EU_SENNA = 'In food and food supplements, from 6 January 2027 the EU bans preparations from senna leaf or fruit that contain hydroxyanthracene derivatives, the group that sennosides belong to (Commission Regulation (EU) 2026/2761). Products lawfully on sale before that date may be sold until 3 January 2028. Medicines follow their own law. If you sell senna tea or supplements in the EU, ask your authority before you order.';

export const HERB_EXTRAS = {
  // ── Roots ──
  'ashwagandha-root': {
    overview: [
      'Ashwagandha is a dryland crop, with Madhya Pradesh and Rajasthan the main trading belt. Good root is straight and unbranched, buff to grey-yellow outside with lengthwise wrinkles, and breaks short with a pale, mealy inside. The taste is bitter. Roots are lifted in winter, washed and cut into short pieces. The Indian pharmacopoeia allows at most 2% foreign matter, 7% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('Do you supply ashwagandha root or leaf?', 'Root only. In April 2026 India’s Ministry of Ayush and the food authority FSSAI told makers to use the root and not the leaf in ashwagandha products. The leaf order has been challenged in court, but root is accepted everywhere the plant is allowed. An identity test can show that no leaf or stem was mixed in.'),
      q('Is ashwagandha allowed in every country?', 'No. Denmark has banned it in food since 2023, and Poland and Hungary set a maximum daily amount for supplements. Other markets accept the root with no such limit. Check your own rules before you order; we can match root, powder or extract to them.'),
      q('How is ashwagandha root graded?', 'By thickness, length and colour. Thick, long, pale and unbranched roots cost the most and sell whole. Thin, branched and broken roots go to powder and extraction. Send a photo or sample of the grade you use now and we quote against it.'),
      q('Should I buy ashwagandha powder or extract?', 'Powder is the whole milled root, with withanolides at their natural level. Extract is concentrated to a stated percentage, such as 2.5% or 5%. Choose extract if your label states a withanolide figure.'),
      q('What is ashwagandha called in English?', 'Winter cherry or Indian ginseng, though most labels simply say ashwagandha. It is not related to true ginseng (Panax) and has its own customs line in India, 1211 90 57.'),
    ],
  },
  'shatavari-root': {
    overview: [
      'The root is a slim tuber, 10–30 cm long, cream in colour, wrinkled lengthwise and sweetish in taste. Most export lots are peeled before drying. The Indian pharmacopoeia sets tight limits: 1% foreign matter, 5% total ash and 0.5% acid-insoluble ash, with at least 45% water-soluble extractive.',
    ],
    faqs: [
      q('Is shatavari a kind of asparagus?', 'Yes. It is Asparagus racemosus, a wild relative of garden asparagus. Only the tuberous root is traded, not the shoots.'),
      q('What is the difference between white and yellow shatavari?', 'White shatavari is the peeled root of Asparagus racemosus. Yellow or Nepali shatavari is usually a different, pricier grade or species. Put the botanical name and a colour sample on the order.'),
      q('Why does peeling matter?', 'The skin is fibrous and holds soil. Peeled root is paler, has less sand and mills to a lighter powder. Unpeeled root is cheaper and suits extraction.'),
      q('How long does dried shatavari keep?', 'About 24 months in a cool, dry store. The root is rich in sugars and takes up moisture, so it needs a closed inner liner.'),
    ],
  },
  'safed-musli': {
    overview: [
      'Safed musli is sold as thin, ivory-white, peeled fingers. Whole, unbroken and evenly white roots cost the most; broken and cream pieces go to powder. It is a crop, not a wild herb, planted with the monsoon and lifted after the leaves die back.',
    ],
    faqs: [
      q('What is the difference between safed musli and kali musli?', 'They are different plants. Safed musli is the white root of Chlorophytum borivilianum. Kali musli is the dark rhizome of Curculigo orchioides. Name the botanical name on the order.'),
      q('How can I tell real safed musli from shatavari?', 'Both are white, peeled and similar in size, so dried shatavari is sometimes passed off as musli. Musli is harder and more brittle, and shatavari shows a tough central cord. A TLC identity test settles it.'),
      q('What is safed musli called in English?', 'It has no common English name. Buyers use white musli, or the botanical name Chlorophytum borivilianum.'),
      q('Whole root or powder: which should I order?', 'Whole root lets you judge colour and breakage and is hard to adulterate. Powder saves you milling; ask for an identity test and the mesh you need.'),
    ],
  },
  'licorice-root': {
    overview: [
      'Real licorice is yellow inside, fibrous when broken and clearly sweet. Unpeeled root is brown and wrinkled; peeled root is yellow all over. The Indian pharmacopoeia allows up to 10% total ash and 2.5% acid-insoluble ash. India also trades root grown in Afghanistan, Iran and Central Asia, so the country of growth is stated for each lot.',
    ],
    faqs: [
      q('Are mulethi and licorice the same?', 'Yes. Mulethi is the Hindi name for the root of Glycyrrhiza glabra. It is also written liquorice, jethimadh (Gujarati), athimathuram (Tamil) and yashtimadhu (Sanskrit).'),
      q('Should I order licorice sticks, cut root or powder?', 'Sticks suit retail packs and syrup makers, cut and sifted or tea-bag cut suits herbal tea, and powder suits blends and cosmetics. Extractors usually buy whole or chopped unpeeled root.'),
      q('What limits does the EU set for licorice root?', 'The main one is ochratoxin A, a mould toxin: 20 µg/kg in the root, including root for herbal tea, and 80 µg/kg in extract (Regulation 2023/915). Dry storage and a test on the lot are the way to stay under it.'),
      q('What is glycyrrhizin and how much should the root have?', 'It is the compound that makes the root sweet. Pharmacopoeias ask for at least about 2.5% glycyrrhizic acid in dried root. State the method, because the salt and the acid give different figures.'),
    ],
  },
  'sarpagandha-root': {
    overview: [
      'Pieces are usually 8–15 cm long and 0.5–2 cm thick, greyish-yellow to brown, with a very bitter taste and almost no smell. The Indian pharmacopoeia allows at most 8% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('Can sarpagandha root be exported from India?', WILD_RULE),
      q('Who can buy sarpagandha root?', 'Licensed medicine makers and extractors. The root contains reserpine and related alkaloids, which many countries treat as prescription medicines, so we ask for your import licence first.'),
      q('What is sarpagandha called in English?', 'Indian snakeroot, or rauwolfia root. The botanical name is Rauvolfia serpentina, also spelled Rauwolfia.'),
      q('Which documents come with the root?', 'Proof of cultivation, the certificate of legal possession, the CITES export permit, a phytosanitary certificate and a certificate of analysis with total alkaloids.'),
    ],
  },
  'kuth-root': {
    overview: [
      'Kuth is thick and heavy: 7–15 cm long and up to 5.5 cm across, grey to dull brown, with a horny break and a strong scent. Older, thicker roots often have a hollow centre. The Indian pharmacopoeia asks for at most 4% total ash and at least 12% alcohol-soluble extractive.',
    ],
    faqs: [
      q('Can kuth root be exported from India?', WILD_RULE),
      q('Is kuth the same as costus?', 'Yes. Costus root, kuth and kushtha are names for Saussurea costus, also written Saussurea lappa. It is not the garden plant called Costus or spiral ginger.'),
      q('Can costus root be used in perfume?', 'Not as root oil in EU cosmetics: Regulation 1223/2009 bans costus root oil as a fragrance ingredient. Incense and other uses follow different rules, so tell us the product and the country.'),
      q('Where is kuth grown?', 'In the high Himalayas, in fields in Himachal Pradesh, Uttarakhand and Kashmir. Roots are lifted in September and October.'),
    ],
  },
  sariva: {
    overview: [
      'The roots are thin and hard, 3–8 mm thick, dark brown outside with cross-cracks, a white mealy layer beneath and a yellow woody core. Fresh lots smell of vanilla and taste sweetish. The bark holds the scent, so roots with loose or missing bark are worth less.',
    ],
    faqs: [
      q('Is sariva the same as sarsaparilla?', 'No. Sariva or anantamul is Indian sarsaparilla, Hemidesmus indicus. True sarsaparilla is the root of Smilax species from Central and South America. The two are not interchangeable on a label.'),
      q('What is nannari?', 'The South Indian name for the same root. Nannari sharbat is a summer drink made from its syrup.'),
      q('What gives sariva its vanilla smell?', 'An aroma compound closely related to vanillin. It fades with age and heat, so buy recent root and keep it sealed.'),
      q('What are white and black sariva?', 'White sariva is Hemidesmus indicus, the item on this page. Black sariva (krishna sariva) is a different climber, usually Cryptolepis or Ichnocarpus. Name the botanical name on the order.'),
    ],
  },
  'manjistha-root': {
    overview: [
      'Trade lots mix thin red-brown roots with the stem. The Indian pharmacopoeia describes the dried stem, about 0.5 cm thick, brown to purple and grooved, so say on the order whether you want root, stem or both. It allows up to 12% total ash but only 0.5% acid-insoluble ash, which makes washing important.',
    ],
    faqs: [
      q('Is manjistha the same as madder root?', 'It is Indian madder, Rubia cordifolia. European or dyer’s madder is Rubia tinctorum, a relative with a different mix of red pigments. Dye recipes written for one need testing with the other.'),
      q('Does manjistha stain?', 'Yes. It is a dye plant and colours cloth, wood and skin packs red to pink. With alum it gives coral and brick reds on wool, silk and cotton.'),
      q('Can manjistha colour food?', 'Do not assume so. Madder is not on the usual lists of permitted food colours in the EU or the USA. We offer it for dyeing, cosmetics and herbal products.'),
      q('Do you also supply manjistha powder?', 'Yes, on its own page, milled to 80–100 mesh for cosmetics or coarser for dye baths.'),
    ],
  },
  'akarkara-root': {
    overview: [
      'The test is simple: chew a small piece and it makes the tongue and lips tingle and the mouth water. Roots are 7–15 cm long, brown and shrivelled, with bark up to 3 mm thick. The plant is native to North Africa and Spain and much of the trade root comes from there, so the origin is confirmed for each lot.',
    ],
    faqs: [
      q('What is akarkara called in English?', 'Pellitory, or pellitory of Spain. The botanical name is Anacyclus pyrethrum.'),
      q('What is Irani akarkara?', 'A trade name for thicker, stronger imported root. It says nothing certain about where the root grew, so judge the lot by its tingle, its thickness and an identity test.'),
      q('Is desi akarkara the same plant?', 'Usually not. Desi akarkara is often the toothache plant, a Spilanthes (Acmella) species, whose flower heads also tingle. Order by botanical name.'),
      q('How do I check quality on arrival?', 'Taste for the tingle, break a few roots to look for insect holes, and check moisture. Old root loses its bite.'),
    ],
  },
  'ipecac-root': {
    overview: [
      'Ipecac is a pharmaceutical raw material, not a kitchen or wellness herb. It is bought against a named pharmacopoeia, on its emetine and cephaeline content. The plant is native to Central and South America, and only a little is grown in India, so we confirm source and quantity before quoting.',
    ],
    faqs: [
      q('What is ipecac root used for?', 'Licensed companies extract the alkaloids emetine and cephaeline from it. The root is toxic if swallowed and must be handled as a drug raw material.'),
      q('Which documents do you ask for?', 'Your drug or import licence, the pharmacopoeia and edition the lot must meet, and the assay limits. We send the certificate of analysis before shipment.'),
      q('What is the difference between Rio and Cartagena ipecac?', 'Rio or Matto Grosso ipecac is Carapichea ipecacuanha. Cartagena ipecac is a related species, C. acuminata. They differ in alkaloid balance, so name one on the order.'),
    ],
  },
  pushkarmool: {
    overview: [
      'Pieces are up to 15 cm long and 0.5–2 cm across, brownish-grey outside and yellowish-brown inside. Smell and taste are camphor-like and bitter. The Indian pharmacopoeia allows at most 5% total ash and 0.6% acid-insoluble ash, which calls for well-washed root.',
    ],
    faqs: [
      q('Is pushkarmool the same as orris root?', 'No. Some Indian books give orris root as its English name, but orris is the rhizome of an iris. Pushkarmool is Inula racemosa, a relative of elecampane.'),
      q('Is pushkarmool the same as kuth?', 'No. Both are scented Himalayan roots of the daisy family, and they get mixed up. Kuth (Saussurea costus) is CITES-listed. Inula racemosa is not named in the plant list of India’s export policy. An identity test protects both sides.'),
      q('Is it wild or cultivated?', 'Cultivated root from Himachal Pradesh and Kashmir is the material to ask for. India requires a certificate of cultivation for herb exports.'),
    ],
  },
  'chitrak-root': {
    overview: [
      'Roots are 6 mm or more thick, reddish to deep brown, with thin bark, an unpleasant smell and an acrid taste. Fresh chitrak can blister the skin, so workers wear gloves and masks when they mill it.',
    ],
    faqs: [
      q('What is chitrak called in English?', 'White leadwort. The botanical name is Plumbago zeylanica; in Tamil it is chithiramoolam.'),
      q('What is the difference between white and red chitrak?', 'The flower colour and the species. White chitrak is Plumbago zeylanica and red chitrak is Plumbago indica. This page is the white one.'),
      q('What is plumbagin?', 'The yellow, irritant compound that buyers of chitrak test for. State the minimum and the method (usually HPLC) in your order.'),
      q('How should chitrak be handled?', 'Keep it dry and closed, away from food, and use gloves and a dust mask when cutting or milling.'),
    ],
  },
  'kutja-root': {
    overview: [
      'Most buyers want the stem bark. It comes in small curved pieces, buff to brown outside and rough and scaly inside, with an acrid, bitter taste. The Indian pharmacopoeia describes bark taken from trees 8–12 years old and asks for at least 18% alcohol-soluble extractive.',
    ],
    faqs: [
      q('Should I order kutja bark or root?', 'Name the part. Classical formulas and the Indian pharmacopoeia use the stem bark, kutaja twak. The seed, sold as indrajau or indrayava, is a separate item.'),
      q('What is kutja called in English?', 'Kurchi or conessi bark. The botanical name is Holarrhena pubescens, still written H. antidysenterica in many specifications.'),
      q('What is it confused with?', 'Wrightia tinctoria, a tree with similar bark that is far less bitter. Taste and a TLC test tell them apart.'),
      q('Can you test alkaloids?', 'Yes, total alkaloids or conessine, through an accredited laboratory. Give us the method and the minimum.'),
    ],
  },
  'nishoth-root': {
    overview: [
      'Dried pieces are 1.5–15 cm long and look like rope, with deep furrows, thick whitish bark and a pale yellow centre. The resin sits in the bark, so thin, woody pieces are weak. Fresh root spoils easily, and slow drying shows up as mould.',
    ],
    faqs: [
      q('What is nishoth called in English?', 'Turpeth root or Indian jalap. Trivrit is the Sanskrit name and Operculina turpethum the botanical name.'),
      q('What are white and black nishoth?', 'White (shveta) nishoth is the milder root that most formulas ask for. Black (shyama) nishoth is stronger and is a different variety or species. Order white unless your formula says otherwise.'),
      q('Should the woody core be removed?', 'Many Ayurvedic makers want the core taken out, because the resin is in the bark. Decored root costs more; tell us which you need.'),
      q('What limits apply to ash and foreign matter?', 'The Indian pharmacopoeia allows at most 2% foreign matter, 10% total ash and 1.5% acid-insoluble ash, and asks for at least 10% alcohol-soluble extractive.'),
    ],
  },
  'kutki-root': {
    overview: [
      'Kutki rhizome is 2.5–8 cm long and only 4–8 mm thick, greyish-brown outside and dark inside, and extremely bitter. The Indian pharmacopoeia allows at most 7% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('Can kutki be exported from India?', WILD_RULE),
      q('Is kutki the same as kuru?', 'No. Kuru is Gentiana kurroo, another bitter Himalayan root that is sold as a substitute and is also on India’s restricted list. Kutki is Picrorhiza kurroa.'),
      q('What are the active markers?', 'Picroside I and picroside II, together called kutkin. Extract makers buy on these, measured by HPLC.'),
      q('How long do the papers take?', 'Plan for the legal-possession certificate and the CITES permit before you fix a shipping date. We start them once the order and the cultivated source are confirmed.'),
    ],
  },
  'tagar-root': {
    overview: [
      'Tagar has a strong valerian smell that grows stronger as it ages. The Indian pharmacopoeia accepts up to 12% total ash and 10% acid-insoluble ash, because soil clings to the fine rootlets, and asks for at least 30% alcohol-soluble extractive. Washed root is cleaner than those limits.',
    ],
    faqs: [
      q('Is tagar the same as valerian?', 'It is Indian valerian, Valeriana jatamansi, also written V. wallichii. European valerian is V. officinalis. They are related but the pharmacopoeias treat them as separate drugs.'),
      q('Is tagar the same as jatamansi?', 'No, though the Latin name causes confusion. Jatamansi is Nardostachys, which is CITES-listed and needs permits. Tagar is Valeriana.'),
      q('Is tagar the garden shrub with white flowers?', 'No. Crepe jasmine is also called tagar in India. The herb trade means the valerian root.'),
      q('How should it be stored?', 'Sealed and away from tea, spices and other foods, which pick up the smell.'),
    ],
  },
  'jatamansi-root': {
    overview: [
      'The rhizome is 2.5–7.5 cm long and wrapped in a net of reddish-brown fibres, which gives it its hairy look. It is dark, brittle and strongly scented. The Indian pharmacopoeia allows 5% foreign matter and asks for at least 0.1% volatile oil.',
    ],
    faqs: [
      q('Can jatamansi be exported from India?', WILD_RULE),
      q('What is jatamansi called in English?', 'Spikenard or nard, the scented root named in old Greek, Roman and biblical texts. The botanical name is Nardostachys jatamansi, also N. grandiflora.'),
      q('What is it substituted with?', 'Indian valerian (tagar) and, in incense, nagarmotha. Look for the net of red-brown fibres and ask for a TLC test.'),
      q('Do you supply jatamansi oil?', 'We supply the dried rhizome. If you need the oil, tell us and we check whether documented oil can be offered.'),
    ],
  },
  'pilizari-root': {
    overview: [
      'Pilizari, also written pili jari or peeli jadi, means yellow root. In plant books the name belongs to Thalictrum foliolosum, a Himalayan meadow rue also called mamira. Traders use it for other yellow roots too, so the lot must be fixed by botanical name.',
    ],
    faqs: [
      q('Which plant is pilizari?', 'Most references give Thalictrum foliolosum (mamira). Some sellers mean a Berberis root, or Coptis, which India restricts. Send the botanical name in your formula and we quote only for that plant.'),
      q('Is pilizari the same as daruharidra?', 'No. Both are yellow and bitter, but daruharidra is the wood of Berberis aristata. See our daruharidra page if you need berberine.'),
      q('How do you confirm the identity?', 'A pre-shipment sample is matched to your botanical name, with a TLC test by an accredited laboratory on request.'),
    ],
  },
  'chobchini-root': {
    overview: [
      'Tubers are 6–12 cm long and 2–4 cm wide, brownish-yellow outside, brown and very hard inside, and slightly bitter. The Indian pharmacopoeia notes that Smilax china is imported from China and Japan. India also trades local Smilax species under the same name, so the species and origin are stated for each lot.',
    ],
    faqs: [
      q('What is chobchini called in English?', 'China root. The botanical name is Smilax china.'),
      q('Is chobchini the same as tu fu ling?', 'Not quite. Tu fu ling in Chinese medicine is Smilax glabra, a close relative. Smilax china is a separate item there. Tell us which one your formula names.'),
      q('Is chobchini a type of sarsaparilla?', 'It belongs to the same genus as American sarsaparilla (Smilax), but it is a thick tuber rather than a long thin root, and it is sold as its own herb.'),
      q('Whole, sliced or powder?', 'Sliced tuber is easiest to inspect and to boil. Whole tubers are very hard to mill, so buyers without heavy mills usually order slices or powder.'),
    ],
  },
  'pakhanved-root': {
    overview: [
      'The rhizome is short and barrel-shaped, 1.5–3 cm long and 1–2 cm across, with a brown skin, a pinkish-brown inside and an astringent taste. The Indian pharmacopoeia allows up to 13% total ash but only 0.5% acid-insoluble ash.',
    ],
    faqs: [
      q('Is pakhanved the same as pashanbhed?', 'Yes. Pakhanved, pakhanbhed and pashanbhed are spellings of one name, which means stone-breaker. The accepted plant is Bergenia ciliata, also written B. ligulata.'),
      q('Which other plants are sold as pashanbhed?', 'Several, including Coleus species in South India and Kalanchoe in the east. Name Bergenia ciliata on the order and ask for a TLC test.'),
      q('What is bergenin?', 'The marker compound of Bergenia rhizome. Extract makers test for it by HPLC.'),
      q('Where does it come from?', 'The Himalayas, at about 2,000–3,000 m. Collection is seasonal, so give us your quantity early.'),
    ],
  },
  'bala-root': {
    overview: [
      'Bala is a small, hairy field shrub of the mallow family. The root is thin, light brown and tough, with little smell. Oil makers use it whole or crushed and powder packers want it milled. Several Sida species are traded as bala, so identity comes before price.',
    ],
    faqs: [
      q('What is bala called in English?', 'Country mallow. The botanical name is Sida cordifolia; Hindi names include khareti and bariyar.'),
      q('Can bala root be sold in the USA?', 'Check before you buy. The plant can contain small amounts of ephedrine alkaloids, and dietary supplements with those are banned in the USA (21 CFR 119.1). Ask for an alkaloid test on the lot.'),
      q('How is Sida cordifolia told from other Sida species?', 'By the heart-shaped, velvety leaf on the live plant. On dried root it takes a microscope or TLC test, so we suggest a retained sample for every lot.'),
      q('Which form suits oil makers?', 'Coarsely crushed root. It gives up its extract faster than whole root and filters more easily than powder.'),
    ],
  },
  'vetiver-root': {
    overview: [
      'Vetiver comes as clusters of wiry roots up to 2 mm thick, cream to light brown, with a deep, earthy scent. The scent is in the oil: the Indian pharmacopoeia asks for at least 1%. Long, clean roots go to mats and craft, and shorter ones to syrup and distillation.',
    ],
    faqs: [
      q('Are khus and khus khus the same?', 'No. Khus is vetiver grass, and its root is on this page. Khus khus or khas khas is poppy seed, which is a different product with its own import rules.'),
      q('What is vetiver called in Tamil?', 'Vettiver. In Hindi it is khus, in Sanskrit ushira and in Malayalam ramacham.'),
      q('Which root is best for oil distillation?', 'Mature root, dried in shade and not washed for too long. Distillers buy on oil yield, so ask for a trial lot.'),
      q('How is vetiver root packed for a container?', 'In pressed bales. Loose root is light and fills the space long before the weight limit, so pressing lowers the freight per kilo.'),
      q('Is vetiver root regulated in the EU?', 'Vetiver oil is used in fragrances under the normal cosmetics rules. Root for syrup or tea is a food, so test it for pesticides and microbiology.'),
    ],
  },
  'coleus-root': {
    overview: [
      'Dried roots are light, tapering and pale brown, with a yellowish-white cut surface and a pleasant smell. The Indian pharmacopoeia asks for at least 0.15% coleonol, another name for forskolin; extraction lots are sold at 0.5% and above.',
    ],
    faqs: [
      q('Is Coleus forskohlii the same as Plectranthus barbatus?', 'Yes. Both names, and Coleus barbatus, are in use for one plant. In India it is also called pashanbhedi, garmar and makandi beru.'),
      q('How is forskolin measured?', 'By HPLC on the dried root. Agree the method, because gravimetric tests read higher.'),
      q('Is this the ornamental coleus?', 'No. The colourful garden coleus is a different species and holds no useful forskolin.'),
      q('Can I buy the extract instead?', 'Yes. Coleus extract is offered at 10% and 20% forskolin on its own page.'),
    ],
  },
  'oud-salib': {
    overview: [
      'Oud salib means wood of the cross in Arabic, from the cross-shaped mark seen when the root is cut. It is the root of the Himalayan peony. Gulf and North African herbalists buy it whole; it is also written ood saleeb, ud salap and faawania.',
    ],
    faqs: [
      q('Is oud salib the same as oud?', 'No. Oud is agarwood, a costly scented wood that is CITES-listed. Oud salib is peony root and has only a mild smell.'),
      q('What is oud salib called in English?', 'Peony root. The Himalayan species is Paeonia emodi; the European one is Paeonia officinalis.'),
      q('Is it the same as Chinese peony root?', 'No. Bai shao and chi shao in Chinese medicine come from other species, mainly Paeonia lactiflora.'),
      q('Whole root or powder?', 'Whole root shows the pattern buyers look for and is easy to identify. Powder is milled on request, with a sample approved first.'),
    ],
  },
  // ── Rhizomes ──
  vacha: {
    overview: [
      'Vacha is sold as cut pieces, 1–5 cm long and about 1 cm thick, light brown with a pinkish tinge and broad leaf scars. It smells strong and tastes pungent and bitter. The Indian pharmacopoeia asks for at least 2% volatile oil and at most 1% foreign matter.',
    ],
    faqs: [
      q('Why is calamus banned in food in the USA?', 'Because its oil can contain beta-asarone, which caused tumours in animal tests. Food with added calamus, its oil or its extract counts as adulterated (21 CFR 189.110). Incense, perfumery and similar uses are judged under other rules.'),
      q('Does Indian calamus contain beta-asarone?', 'Indian plants are often the triploid or tetraploid form, which contain it, and the tetraploid form has the most. If your market sets a limit, we test the lot before shipment.'),
      q('What is vacha called in English and Hindi?', 'Sweet flag or calamus in English, bach or ghorbach in Hindi and vasambu in Tamil. The botanical name is Acorus calamus.'),
      q('Is vacha the same as kulanjan?', 'No. Kulanjan is greater galangal, a ginger relative used in food. In some states galangal is sold as Malabar vacha, so order by botanical name.'),
    ],
  },
  zedoary: {
    overview: [
      'Slices are 2–3.5 cm across, greyish-buff outside and cream inside, with a camphor smell and a slightly bitter taste. The Indian pharmacopoeia asks for at least 2% volatile oil and allows at most 7% total ash. Zedoary has its own customs line in India, 1211 90 45.',
    ],
    faqs: [
      q('Is zedoary the same as white turmeric?', 'Usually, yes. White turmeric, kachur and gandhmool are trade names for Curcuma zedoaria. Mango ginger is also called white turmeric in some markets, so add the botanical name.'),
      q('What is the difference between zedoary and kasturi manjal?', 'Kasturi manjal is Curcuma aromatica, sold for face packs. Zedoary slices are often sold in its place. Zedoary is cream inside and smells of camphor.'),
      q('Is zedoary eaten?', 'In small amounts, in pickles and some South-East Asian dishes, and its starch is used like arrowroot. Rules for food use differ, so check with your authority.'),
      q('What is kachur sugandhi?', 'A name used for scented rhizomes in incense and hair powders. It may mean zedoary, kapoor kachri or Kaempferia, so ask for the botanical name.'),
    ],
  },
  'kapoor-kachri': {
    overview: [
      'Slices are about 2.5 cm across with a rough red-brown edge and a white, starchy face. They smell of camphor and flowers. New-season slices are pale; they darken in store, so colour tells you the age. The Indian pharmacopoeia allows at most 1% foreign matter and 8% total ash.',
    ],
    faqs: [
      q('Is kapoor kachri the same as kachri powder?', 'No. Kachri is a small wild melon from Rajasthan, used to tenderise meat. Kapoor kachri is the scented rhizome of a ginger lily, Hedychium spicatum.'),
      q('What is kapoor kachri called in English?', 'Spiked ginger lily rhizome. It is also sold as sugandh kachri or shathi.'),
      q('Is it the same as kachur or zedoary?', 'No. Zedoary is Curcuma zedoaria, a turmeric relative with a plain edge and a stronger camphor note. The two are often blended in hair powders.'),
      q('Which mesh is used for hair powders?', 'Usually 80–100 mesh, so that it rinses out. Incense makers take 40–60 mesh, and distillers buy slices.'),
    ],
  },
  kulanjan: {
    overview: [
      'Greater galangal is large, 2–8 cm across, with ring marks and a pale, fibrous inside. Lesser galangal is thinner, redder and hotter. The Indian pharmacopoeia asks for at least 0.4% essential oil and 22% starch. Galangal has its own customs line in India, 1211 90 42.',
    ],
    faqs: [
      q('Is galangal the same as ginger?', 'No. It is a relative with a sharper, pine-like and citrus taste. It is harder and paler than ginger, and Thai recipes that ask for galangal do not taste the same with ginger.'),
      q('What is the difference between greater and lesser galangal?', 'Greater galangal is Alpinia galanga, the item on this page and the one used in Thai and Indonesian food. Lesser galangal is Alpinia officinarum, smaller and hotter.'),
      q('Is Kaempferia galanga the same thing?', 'No. Kaempferia galanga, called sand ginger or kencur, is a different plant and is on India’s list of plants that may not be exported from the wild. State Alpinia galanga on your documents.'),
      q('What is galangal called in Indian languages?', 'Kulanjan in Hindi, chitharathai in Tamil and rasna in parts of South India, where the name rasna is shared with other plants.'),
      q('Can dried galangal replace fresh?', 'In soups, broths and curry pastes, yes: soak the slices or use powder. The dried form is milder in citrus and stronger in spice.'),
    ],
  },
  'musta-nagarmotha': {
    overview: [
      'The tubers are small, blunt and scaly, dark brown to black outside and cream inside, with a pleasant woody smell. The hairy rootlets are burnt or rubbed off before export. The Indian pharmacopoeia asks for at least 1% volatile oil and allows at most 8% total ash.',
    ],
    faqs: [
      q('What is the difference between Cyperus rotundus and Cyperus scariosus?', 'Cyperus rotundus (musta, nut grass) has small round tubers and is the pharmacopoeia drug. Cyperus scariosus (nagarmotha) has longer rhizomes and is preferred for perfume oil. Name the species on your order.'),
      q('Is nagarmotha oil the same as cypriol?', 'Yes. Cypriol is the perfumery name for the oil distilled from Cyperus scariosus.'),
      q('Is nagarmotha the same as jatamansi or vetiver?', 'No. All three are earthy and woody. Nagarmotha is a sedge, vetiver a grass and jatamansi a CITES-listed Himalayan plant.'),
      q('What is it called in English?', 'Nut grass or cyperus. In Tamil it is korai kizhangu.'),
      q('Is there an Indian Standard for musta?', 'Yes, IS 18398:2023 from the Bureau of Indian Standards. Ask us to test the lot against it if your contract names it.'),
    ],
  },
  'mango-ginger': {
    overview: [
      'Dried mango ginger is buff-coloured and flattened, 2–6 cm long, with growth rings and a short, smooth break. The raw-mango smell is strongest in fresh slices and softens on drying. The Indian pharmacopoeia asks for at least 1% essential oil and 16% starch.',
    ],
    faqs: [
      q('Is mango ginger a ginger or a turmeric?', 'It looks like ginger and smells of raw mango, but it is Curcuma amada, a relative of turmeric.'),
      q('Is amba haldi the same as mango ginger?', 'Yes. Amba haldi is the Hindi name for mango ginger.'),
      q('Is amba haldi the same as kasturi haldi?', 'No. Amba haldi is mango ginger, Curcuma amada, and is eaten. Kasturi haldi is Curcuma aromatica and goes into face packs.'),
      q('What is the HS code for mango ginger?', 'The Indian list has no line that names it. Turmeric (Curcuma longa) is under 0910.30 and other medicinal roots under 1211.90, so the code is agreed with your customs broker before shipment.'),
      q('Do you supply fresh mango ginger?', 'No, only dried rhizome, slices and powder, which travel by sea and keep without cooling.'),
    ],
  },
  'black-turmeric': {
    overview: [
      'Cut one open: the flesh of a good rhizome is deep blue to bluish-black, with a camphor smell. Drying dulls the colour to grey-blue. It grows in central and north-eastern India in small plots, so lots are small and are sampled one by one.',
    ],
    faqs: [
      q('Is black turmeric the same as ordinary turmeric?', 'No. Black turmeric (Curcuma caesia) is a different plant with bluish-black flesh. It is sold for herbal and cosmetic use, not as a cooking spice.'),
      q('Can I buy black turmeric by the tonne?', 'Supply is seasonal and limited, so large quantities are checked before we quote. Send the quantity, form (dried rhizome or powder) and destination.'),
      q('What is black turmeric called in Hindi?', 'Kali haldi. The botanical name is Curcuma caesia.'),
      q('How do I check that black turmeric is real?', 'Look at a fresh break: the blue-black colour runs right through. Dyed turmeric is dark outside and yellow inside. A TLC test confirms the species.'),
      q('Does black turmeric contain curcumin?', 'Very little. Its value is in the aromatic oil, not in yellow colour, so a curcumin figure is the wrong test for it.'),
      q('What is the HS code for black turmeric?', 'The Indian list does not name it. Turmeric (Curcuma longa) is under 0910.30 and other medicinal roots under 1211.90; the code is agreed with your customs broker before shipment.'),
    ],
  },
  'wild-turmeric': {
    overview: [
      'Real kasturi manjal is pale cream to light yellow inside, not orange, and has a sweet, camphor-like scent. Bright yellow powder sold under this name is usually cooking turmeric, and white slices are usually zedoary. That is why the botanical name, Curcuma aromatica, belongs on the order.',
    ],
    faqs: [
      q('Is wild turmeric used in food?', 'Not usually. Kasturi haldi (Curcuma aromatica) is used in face packs, soaps and other cosmetics. For cooking, choose turmeric fingers or powder.'),
      q('How is kasturi haldi different from regular turmeric?', 'It is more fragrant and is known for not staining the skin the way cooking turmeric does.'),
      q('What is kasturi manjal?', 'The Tamil and Malayalam name for wild turmeric, Curcuma aromatica. In Hindi it is kasturi haldi or jangli haldi.'),
      q('Is kasturi manjal the same as amba haldi?', 'No. Amba haldi is mango ginger (Curcuma amada), which is eaten and smells of raw mango.'),
      q('Do you supply kasturi turmeric powder?', 'Yes, on its own page, milled fine for face packs, soaps and ubtan.'),
      q('What is the HS code for kasturi turmeric?', 'The Indian list does not name it. Turmeric (Curcuma longa) is under 0910.30 and other medicinal roots under 1211.90; the code is agreed with your customs broker before shipment.'),
    ],
  },
  // ── Barks and woods ──
  'arjuna-bark': {
    overview: [
      'Pieces are flat or curved, 0.2–1.5 cm thick, smooth and grey outside and pinkish inside, with a bitter, astringent taste. Arjuna bark is naturally rich in minerals: the Indian pharmacopoeia allows up to 25% total ash, but only 1% acid-insoluble ash, which is the figure that shows sand. India also has a standard for the bark, IS 18081:2022.',
    ],
    faqs: [
      q('Why is the ash of arjuna bark so high?', 'The bark holds calcium salts, so total ash can reach 25% in a clean lot. Judge cleanliness on acid-insoluble ash, which must stay at 1% or less.'),
      q('Is arjuna bark the same as cinnamon?', 'No. Both are tree barks, but arjuna is Terminalia arjuna, with a bitter, astringent taste and no spice aroma. It is not used as a spice.'),
      q('What is arjuna bark called in English?', 'Arjun or arjuna bark. The tree has no other common English name. Hindi names are arjun chhal and arjun ki chaal, and Tamil is marudham pattai.'),
      q('Can bark be taken without killing the tree?', 'Yes. The outer bark is taken in strips from grown trees, never all the way round, and it grows back. Buyers with a sourcing policy should ask for the collection area.'),
      q('What is the HS code for arjuna bark?', 'India has a separate line for arjuna: 1211 90 35. In other countries it falls under 1211.90.'),
    ],
  },
  'ashoka-bark': {
    overview: [
      'Real ashoka bark is channelled, dark green to greenish-grey outside with round pores, and reddish-brown inside. It breaks with splinters and tastes astringent. The Indian pharmacopoeia allows at most 11% total ash and 1% acid-insoluble ash. India gives ashoka its own customs line, 1211 90 34.',
    ],
    faqs: [
      q('What is false ashoka?', 'Polyalthia longifolia, the tall, narrow mast tree planted along Indian roads. Its bark is sold as ashoka. Only Saraca asoca is the genuine drug, and TLC tells them apart.'),
      q('Why is genuine ashoka bark hard to find?', 'The tree is slow and scarce in the wild, and demand is high. We confirm the source and quantity before quoting, and suggest bark pieces rather than powder so that you can check it.'),
      q('When is ashoka bark collected?', 'In spring, from mature trees, wild or planted, according to the Indian pharmacopoeia.'),
      q('Which tests should I ask for?', 'TLC identity, total and acid-insoluble ash, extractives, heavy metals and microbiology. The report names the lot number on your bags.'),
    ],
  },
  'daruharidra-stem': {
    overview: [
      'The wood is bright yellow, hard and bitter under a soft, furrowed, pale brown bark. Colour is the quick check: dull or brown wood is old or the wrong plant. The Indian pharmacopoeia allows up to 14% total ash and 5% acid-insoluble ash.',
    ],
    faqs: [
      q('Is daruharidra the same as haldi (haridra)?', 'No. Haridra is turmeric, a rhizome. Daruharidra means wood turmeric: a yellow Himalayan shrub, Berberis aristata, that shares only the colour.'),
      q('What is the difference between daruharidra and berberine?', 'Daruharidra is the plant material. Berberine is the yellow alkaloid in it, usually sold as a purified extract. Buy the wood for extraction or classical formulas, and berberine for a stated dose.'),
      q('What is tree turmeric?', 'Mostly Coscinium fenestratum, sold as daruharidra in South India. It also holds berberine, but it is on India’s list of plants that may not be exported from the wild. We supply Berberis aristata.'),
      q('Is the root or the stem better?', 'Root and root bark hold more berberine; stem is easier to collect and costs less. The Indian pharmacopoeia describes the stem. State the part and the minimum.'),
    ],
  },
  'lodhra-bark': {
    overview: [
      'Mature stem bark comes in curved pieces up to 1 cm thick, rough and grey-brown outside and pale inside, with an astringent, faintly bitter taste. The Indian pharmacopoeia is strict on cleanliness: no foreign matter, at most 12% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('What is lodhra called in English?', 'Lodh tree bark or Symplocos bark. In Hindi it is lodh or pathani lodh.'),
      q('What is pathani lodh?', 'A trade grade of lodhra bark with a rough, reddish-grey outside. It is meant to be the same species, Symplocos racemosa, but other Symplocos barks are sold under the name.'),
      q('Which mesh is used for face packs?', '100 mesh or finer, sieved, so that the pack spreads smoothly. Coarse powder (20–40 mesh) is for decoctions.'),
      q('Is lodhra bark a dye?', 'It is used with other dyes to fix and deepen reds, for example with manjistha, because the bark holds aluminium.'),
    ],
  },
  'gambhari-bark': {
    overview: [
      'Gambhari is one of the five trees in dashmool, the classical ten-roots mix. Traditional texts name the root; much of the trade uses stem bark, for which the Indian pharmacopoeia sets 11% total ash and 0.3% acid-insoluble ash as the upper limits.',
    ],
    faqs: [
      q('Do I need gambhari root or stem bark?', 'Follow your formula. Classical dashmool uses the root or root bark. Many makers accept stem bark, which does not kill the tree. We quote the part you name.'),
      q('What is gambhari called in English?', 'White teak, beechwood or gmelina. The botanical name is Gmelina arborea, and other Indian names are shivan and khambhari.'),
      q('Can you supply all ten dashmool ingredients?', 'Yes, as a ready mix on the dashmool page, or packed separately in your proportions.'),
    ],
  },
  'neem-bark': {
    overview: [
      'Neem bark is rough and rust-grey outside with a yellowish, layered inside, and tastes bitter. The Indian pharmacopoeia allows at most 7% total ash and 1.5% acid-insoluble ash. Bark from old trunks is thick and corky; bark from younger branches mills finer.',
    ],
    faqs: [
      q('What is the difference between neem bark and neem leaf?', 'Bark is astringent and is chosen for tooth powders and decoctions. Leaf is green and is chosen for face packs, soaps and garden products. They are not swapped in a formula.'),
      q('What is neem bark called in Hindi?', 'Neem ki chhal. The Tamil name is veppam pattai.'),
      q('Can neem bark be used in toothpaste?', 'Yes, as fine powder or extract, where your cosmetic rules allow it. Ask for 100 mesh or finer and a sand test, because grit harms enamel.'),
      q('Which certificates come with neem bark?', 'A certificate of analysis and a phytosanitary certificate. India also asks for a certificate of cultivation for herb exports.'),
    ],
  },
  'acacia-catechu': {
    overview: [
      'Kattha is made by boiling chips of khair heartwood in water, concentrating the liquor and letting it set. The part that crystallises is kattha, rich in catechin, for paan. The dark liquor left over dries into cutch, rich in tannin, for dyeing and tanning. They are two products with two customs codes, so name the one you need.',
    ],
    faqs: [
      q('What is kattha called in English?', 'Catechu, or black catechu. The tree is khair, Senegalia catechu, formerly Acacia catechu.'),
      q('What is the difference between kattha and cutch?', 'Kattha is the pale brown, catechin-rich solid eaten in paan. Cutch is the dark, tannin-rich extract used to dye cotton and preserve nets and leather.'),
      q('Is gambier the same as kattha?', 'No. Gambier, or pale catechu, comes from the leaves of Uncaria gambir, grown in Indonesia and Malaysia. It is used in place of kattha and is cheaper, so ask for the source plant.'),
      q('What is the HS code for kattha?', 'Indian katha is 1404 90 50. Cutch extract used as a dye is 3203 00 10. Tell us the use and we put the right one on the documents.'),
      q('Which quality points matter for paan?', 'Catechin content, a light, even colour, low insoluble matter and food-grade tests. Industrial cutch is not suitable for food.'),
    ],
  },
  devdaru: {
    overview: [
      'Devdaru heartwood is light yellowish-brown, splits easily along the grain and smells of cedar; the powder feels oily. The Indian pharmacopoeia allows at most 2% total ash. India bans the export of wood in chips, powder and dust under customs chapter 44. Wood of a kind used in pharmacy, perfumery or incense is classed under heading 1211 instead, so the classification is cleared with customs before we quote.',
    ],
    faqs: [
      q('Can devdaru wood be exported from India?', 'Only when customs accepts the lot under heading 1211, as plant material for pharmacy or perfumery, with proof that the wood came from a legal source. Ordinary wood chips and sawdust may not leave India. We confirm this for your lot before taking an order.'),
      q('Is devdaru the same as cedarwood?', 'It is Himalayan cedar, Cedrus deodara, a true cedar. Virginian and Texas cedarwood are junipers with a different smell and oil.'),
      q('What should I use if chips cannot be shipped?', 'Himalayan cedarwood oil and finished incense are separate goods with their own rules. Tell us the use and we check what can be offered.'),
      q('What mesh do incense makers use?', 'Usually 60–80 mesh for dhoop and agarbatti dough, and coarse 10–20 mesh for havan samagri.'),
    ],
  },
  'indian-horse-chestnut': {
    overview: [
      'The seeds are large, shiny and dark brown, like the European conker, and are dried whole or cut. They contain saponins of the aescin type, which is why cosmetic extractors buy them. The raw seed is bitter and not safe to eat without long washing.',
    ],
    faqs: [
      q('Is Indian horse chestnut the same as European horse chestnut?', 'No. The Indian tree is Aesculus indica and the European one is Aesculus hippocastanum. Medicines and most studies are based on the European species, so do not swap them on a label.'),
      q('Is it edible like sweet chestnut?', 'No. Sweet chestnut is Castanea. Horse chestnut seed contains saponins and is sold for extraction, not as a nut.'),
      q('Can you test aescin?', 'Yes, through an accredited laboratory. State the method and the minimum, because natural content varies with the season.'),
      q('When is the seed collected?', 'In autumn, when the fruits fall in the western Himalayas. Place orders before then for the new season.'),
    ],
  },
  // ── Powders and the ten-root mix ──
  'ashwagandha-root-powder': {
    overview: [
      'Colour tells you a lot. Pure root powder is off-white to light brown with an earthy, slightly horsy smell and a bitter taste. A green or grey tint points to leaf or stem. The Indian pharmacopoeia limits for the root apply to the powder too: 7% total ash and 1% acid-insoluble ash at most.',
      'The mesh decides how it behaves. Coarser powder (40–60 mesh) stirs into milk and tea with less clumping, while 80–100 mesh flows and fills capsules evenly.',
    ],
    faqs: [
      q('What is the difference between ashwagandha powder and extract?', 'Powder is only the milled root, usually 0.3–1.5% withanolides. Extract is made with water or solvent and dried, so the same weight holds several times more. Labels must not mix the two up.'),
      q('How do you show that the powder is root only?', 'We mill from root and can add an accredited laboratory’s test for leaf markers. India’s Ayush ministry and FSSAI asked makers in April 2026 to use the root and not the leaf.'),
      q('Which mesh should I choose for capsules?', '80 or 100 mesh. Tell us the bulk density your capsule machine needs and we send a sample to try.'),
      q('Does ashwagandha powder expire?', 'It keeps for about 12–24 months sealed, cool and dry. Smell and colour fade first. Tell us the best-before date your market needs on the bag.'),
      q('What is the HS code for ashwagandha powder?', 'India uses 1211 90 57, a line made for ashwagandha. Abroad it falls under 1211.90. Retail capsules are classed differently, as food supplements.'),
      q('Can I sell it in my country?', 'Most countries allow the root in supplements. Denmark bans it in food, and Poland and Hungary set a daily maximum. Check before you print labels.'),
    ],
  },
  'shatavari-root-powder': {
    overview: [
      'Peeling before milling makes the difference: peeled root gives a cream powder with little fibre and sand, unpeeled root a darker, grittier one. The Indian pharmacopoeia asks for at least 45% water-soluble extractive and at most 0.5% acid-insoluble ash.',
      'The root is rich in natural sugars, so the powder takes up water from the air and cakes. We pack it in sealed double liners and advise you to reseal part-used bags.',
    ],
    faqs: [
      q('What is shatavari powder called in English?', 'Shatavari powder, or wild asparagus root powder. The botanical name is Asparagus racemosus.'),
      q('What does shatavari powder taste like?', 'Mild and slightly sweet, with a bitter finish. It mixes into warm milk and smoothies.'),
      q('Why has my shatavari powder gone lumpy?', 'It has picked up moisture. Lumps that break in the hand are a storage matter. Hard lumps or a sour smell mean the lot should be tested.'),
      q('What is the HS code for shatavari powder?', 'India has no line that names it. It is declared as other roots, 1211 90 49, and under 1211.90 elsewhere.'),
      q('Can you test saponins?', 'Yes, through an accredited laboratory. Total saponins by weight and shatavarins by HPLC give very different numbers, so name the method.'),
    ],
  },
  'licorice-root-powder': {
    overview: [
      'It is naturally very sweet, with an aniseed-like, slightly bitter finish. Peeled root gives a yellow, cleaner-tasting powder for food and skincare. Unpeeled root gives a yellow-brown powder that costs less and suits blends and extraction.',
      'India mills both local root and root grown in Afghanistan, Iran and Central Asia. The country of growth is stated for each lot, because labels and duty may depend on it.',
    ],
    faqs: [
      q('Is mulethi powder the same as licorice powder?', 'Yes. Mulethi is the Hindi word for licorice root (Glycyrrhiza glabra). Yashtimadhu and jethimadh powder are the same product.'),
      q('Which is better, mulethi powder or sticks?', 'Sticks keep longer and are easy to check by eye. Powder is ready to use in blends, face packs and tablets. For tea bags, choose tea-bag cut instead, because powder leaks through the paper.'),
      q('Is this the same as licorice extract?', 'No. Extract is made by boiling the root and drying the liquid, and it holds far more glycyrrhizin. This is the whole root, only milled.'),
      q('Which colour should I expect?', 'Bright to pale yellow from peeled root, yellow-brown from unpeeled. A very even, strong yellow deserves a test for added colour.'),
      q('Which limits matter in Europe?', 'Ochratoxin A at 20 µg/kg, pesticide residues, and heavy metals. We test the lot before shipment if you name the market.'),
      q('What is the HS code for licorice powder?', 'Licorice root, whole or powdered, is declared under 1211.90; the Indian line is 1211 90 49. Licorice extract is 1302.12.'),
    ],
  },
  'manjistha-root-powder': {
    overview: [
      'A good lot is brick red to red-brown and turns water pink within minutes. Pale or orange powder has too much old stem or bark dust. Fine powder (80–100 mesh) feels smooth on skin, and a coarse grind is easier to strain from a dye bath.',
    ],
    faqs: [
      q('Is manjistha powder the same as madder root powder?', 'It is Indian madder, Rubia cordifolia. Powder sold as madder root in Europe is often Rubia tinctorum. Both dye red, but shades and recipes differ.'),
      q('Does manjistha powder stain skin?', 'It can leave a light pink tint that washes off, and it stains towels and light cloth. Brands often blend it with clay or lodhra bark.'),
      q('Which fabrics can I dye with it?', 'Wool and silk take the deepest reds. Cotton needs a tannin and alum mordant first. Always run a small test with your own water.'),
      q('Is colour added to the powder?', 'No. Ask for a test for synthetic dyes, which we can add to the certificate of analysis.'),
      q('What is the HS code for manjistha powder?', 'As a herb it is declared under 1211 90 49. Goods sold as a dye may be classed elsewhere, so tell us the use.'),
    ],
  },
  'wild-turmeric-powder': {
    overview: [
      'Colour is the first check. Curcuma aromatica gives a cream to pale yellow powder with a sweet, camphor-like smell. Much of what is sold as kasturi powder is ordinary turmeric (bright yellow) or zedoary (greyish-white, sharp camphor smell). Approve a sample first, then compare the shipment with it.',
    ],
    faqs: [
      q('What is the difference between kasturi turmeric powder and normal turmeric powder?', 'They are different plants. Kasturi turmeric is Curcuma aromatica: pale, fragrant, low in curcumin and made for the skin. Normal turmeric is Curcuma longa: deep yellow, high in curcumin and made for cooking.'),
      q('Does kasturi turmeric powder stain?', 'Far less than cooking turmeric, because it holds little curcumin. If a sample leaves a strong yellow stain, it is probably not kasturi turmeric.'),
      q('Can I cook with it?', 'We sell it for cosmetic use. For food, order turmeric powder.'),
      q('What is kasturi manjal called in English and Hindi?', 'Wild turmeric in English, and kasturi haldi or jangli haldi in Hindi. It is also spelled kasthuri manjal.'),
      q('How do you prove the species?', 'With the botanical name on the certificate and a TLC test by an accredited laboratory against Curcuma longa and Curcuma zedoaria.'),
      q('Which HS code applies?', 'The Indian list has no line for Curcuma aromatica. Medicinal and cosmetic roots go under 1211.90, but some customs offices treat all turmeric as 0910.30, so we agree the code with your broker.'),
    ],
  },
  'arjuna-bark-powder': {
    overview: [
      'The powder is pinkish brown, bitter and very astringent. Bark carries dust, so it is cleaned before milling. Look at acid-insoluble ash, not total ash: the Indian pharmacopoeia allows up to 25% total ash because the bark holds calcium, but only 1% acid-insoluble ash.',
    ],
    faqs: [
      q('What is arjun ki chhal powder?', 'It is the Hindi name for this product: the milled bark (chhal) of the arjuna tree, Terminalia arjuna.'),
      q('Should I buy arjuna powder or bark pieces?', 'Pieces are easier to identify and keep longer. Powder is ready for capsules and churna. For boiling, a coarse 20–40 mesh gives up its colour and tannins without clouding the liquid.'),
      q('Does arjuna powder expire?', 'Sealed and dry it keeps for about 12–24 months. Store it away from light and damp.'),
      q('Is arjuna powder the same as cinnamon powder?', 'No. The colour is similar, but arjuna has no spice aroma and tastes bitter and drying.'),
      q('What is the HS code for arjuna bark powder?', '1211 90 35 in India, a line made for arjuna, and 1211.90 in other countries.'),
    ],
  },
  dashmool: {
    overview: [
      'The big five are trees: bilva (Aegle marmelos), agnimantha (Premna or Clerodendrum), shyonaka (Oroxylum indicum), patala (Stereospermum) and gambhari (Gmelina arborea). The small five are shalaparni (Desmodium gangeticum), prishniparni (Uraria picta), brihati (Solanum indicum), kantakari (Solanum xanthocarpum) and gokshura (Tribulus terrestris).',
      'Classical texts name the root of each plant. Much of the trade uses stem bark for the trees and whole plant for the herbs, because digging roots kills the plant. We quote for the part you specify and list it on the certificate.',
    ],
    faqs: [
      q('What is dashmool powder?', 'The ten dashmool herbs milled together. The coarse form for boiling is dashmool kwath or kadha, and the fine form is dashmool churna. Dashmoolarishta is a finished liquid made from the kwath, and we do not sell it.'),
      q('Is dashmool the same as dashamoola or dashamula?', 'Yes. They are spellings of the same Sanskrit word: dasha means ten and moola means root.'),
      q('Can you leave out or change an ingredient?', 'Yes. We blend to your written formula. If one herb is short in a season, we ask you before using any other species.'),
      q('Can I buy the ten herbs separately?', 'Yes. Each is packed and labelled on its own, so you can test and blend at your plant.'),
      q('What is the HS code for dashmool?', 'It depends on how it is sold. Plain herb mixtures and mixtures put up as a medicine fall under different headings (1211, or 3003 and 3004), so the code is agreed with your customs broker first.'),
      q('Is dashmool a food or a medicine?', 'In India it is an Ayurvedic ingredient. Other countries may treat it as a medicine or a food supplement. Check with your authority before you import.'),
    ],
  },
  // ── Leaves and whole herbs (batch 7) ──
  'tulsi-leaves': {
    overview: [
      'Dried tulsi leaf is thin and slightly hairy, about 2.5–5 cm long, with a strong clove-like smell. Green Rama tulsi and purple-tinged Krishna tulsi are both Ocimum tenuiflorum. The Ayurvedic Pharmacopoeia of India allows at most 2% foreign matter, 19% total ash and 3% acid-insoluble ash, so a high total ash is normal for this leaf; the acid-insoluble figure is the one that shows sand.',
    ],
    faqs: [
      q('Is tulsi the same as sweet basil?', 'No. Tulsi is holy basil (Ocimum tenuiflorum), peppery and clove-like, and mostly used in tea. Sweet basil (Ocimum basilicum) is the Italian kitchen herb. They are different plants, so write the botanical name on your order.'),
      q('What is the difference between Rama and Krishna tulsi?', 'Rama tulsi has green leaves and a milder taste. Krishna or Shyama tulsi has purple leaves and stems and a sharper, more peppery taste. Mixed lots are common, so say which type you want.'),
      q('Which tulsi cut is best for tea bags?', 'Tea-bag cut, sifted to an even size with little dust, because dust leaks through the paper. Whole or coarse-cut leaf suits loose tea, and powder suits capsules.'),
      q('Is there an EU limit for alkaloids in tulsi tea?', 'Yes. The EU limits pyrrolizidine alkaloids to 200 µg/kg in most dried herbal teas. They come from weeds cut with the crop, so clean fields matter more than later sorting. Ask for this test if you sell in Europe.'),
    ],
  },
  'neem-leaves': {
    overview: [
      'Neem leaflets are 7–8.5 cm long and narrow, with a saw-toothed edge and one side longer than the other at the base. Good dried leaf is yellowish green to green and very bitter. Brown leaf was dried slowly or stored damp. The Ayurvedic Pharmacopoeia of India allows at most 2% foreign matter, 10% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('Are neem leaves and curry leaves the same?', 'No. Neem (Azadirachta indica) is bitter and has saw-toothed leaflets. Curry leaf (Murraya koenigii) is aromatic, smooth-edged and used in cooking. The two are sometimes confused because Indian names for curry leaf mean “sweet neem”.'),
      q('Are dried neem leaves for food use?', 'We sell them as a raw material for cosmetic, pet-care, farm and traditional herbal products. Food rules for neem differ by country, so check yours before you put it in a food or supplement.'),
      q('Should I buy whole neem leaf or powder?', 'Whole leaf for infusing in oil, extraction and tea-style cuts. Powder for face packs, soap and capsules. Whole leaf is easier to check by eye for stems and other leaves.'),
      q('Can I sell neem leaf as a pesticide?', 'Only with the approval your country asks for. Neem leaf sold as a raw material carries no pesticide registration, so do not put a pest-control claim on the label without it.'),
    ],
  },
  'gudmar-leaves': {
    overview: [
      'Gurmar is a woody climber of the dry forests of central and South India. The dried leaves are 3–6 cm long, green and softly hairy, with a slightly bitter, sharp taste. Chewing the leaf dulls the taste of sugar for a short time, which gives the plant its Hindi name, “sugar destroyer”, and a quick check of identity. The Ayurvedic Pharmacopoeia of India allows at most 12% total ash and 2% acid-insoluble ash.',
    ],
    faqs: [
      q('What is gurmar called in English?', 'Gymnema, from its botanical name Gymnema sylvestre. Indian sellers also write gudmar, gudmar patti or madhunashini. All mean the same leaf.'),
      q('Should I buy gymnema leaf, powder or extract?', 'Leaf for tea and for makers who extract it themselves, powder for capsules and blends, and extract when your label states a percentage of gymnemic acids, such as 25% or 75%.'),
      q('How do I check that gurmar leaf is genuine?', 'Chew a small piece, wait a minute and taste sugar: the sweetness is dulled. For a contract, ask for a botanical identity report and a gymnemic acid test.'),
    ],
  },
  brahmi: {
    overview: [
      'Brahmi is a small creeping herb of wet ground. The dried herb shows thin stems 1–2 mm thick and small, thick, spoon-shaped leaves 1–2 cm long, with a slightly bitter taste. Because it grows in wet land, ash and heavy metals need attention: the Ayurvedic Pharmacopoeia of India allows at most 18% total ash and 6% acid-insoluble ash.',
    ],
    faqs: [
      q('Is brahmi the same as gotu kola?', 'No, though both are called brahmi in parts of India. Ours is Bacopa monnieri, with small spoon-shaped leaves. Gotu kola is Centella asiatica, with round, kidney-shaped leaves. The two have different marker compounds, so name the plant on the order.'),
      q('Is brahmi the same as bhringraj?', 'No. Bhringraj is Eclipta prostrata, a rough, hairy herb used mostly in hair oils. Hair-care makers often buy both and blend them.'),
      q('What is the difference between bacopa powder and bacopa extract?', 'Powder is the whole milled herb, with bacosides at their natural level, usually 2% or more. Extract is concentrated to 20% or 50%. Test methods for bacosides give different results, so agree on the method as well as the figure.'),
      q('Why do buyers test brahmi for heavy metals?', 'It grows in marshy ground and takes up metals from water and soil. Ask for lead, arsenic, cadmium and mercury on the certificate of analysis for your lot.'),
    ],
  },
  bhringraj: {
    overview: [
      'Bhringraj is a common weed of moist places, also grown as a crop. The dried herb has rough leaves 2–8.5 cm long covered with flat white hairs, thin reddish or green stems and small white flower heads. It turns dark when dried, so dark green to blackish green is normal. The Ayurvedic Pharmacopoeia of India allows up to 22% total ash and 11% acid-insoluble ash for the whole plant.',
    ],
    faqs: [
      q('What is bhringraj called in English?', 'False daisy. Its botanical name is Eclipta prostrata, also written Eclipta alba. In South India it is karisalankanni or gunta kalagara.'),
      q('Is bhringraj whole herb or leaf only?', 'The trade usually means the whole dried herb: leaf, stem and flower. If you need leaf only, say so and we check supply, since stems lower the value for hair packs.'),
      q('Should I buy bhringraj herb or powder for hair oil?', 'Whole or cut herb for infusing in oil, because it strains out cleanly. Powder is for hair packs, shampoo bars and capsules.'),
      q('Bhringraj or brahmi: which is used for hair?', 'Both. Bhringraj is the classic herb for hair oils; brahmi, amla and hibiscus are often added to it. They are different plants and are sold separately.'),
    ],
  },
  'vasa-adusa': {
    overview: [
      'Vasa leaves are large, 10–30 cm long and 3–10 cm wide, with a pointed tip. Dried leaf is dull brown to brownish green on top and lighter below, with a bitter taste, so a brown shade does not mean poor quality here. The Ayurvedic Pharmacopoeia of India allows up to 21% total ash but only 1% acid-insoluble ash.',
    ],
    faqs: [
      q('What is adusa called in English?', 'Malabar nut. The botanical name is Justicia adhatoda, also written Adhatoda vasica or Adhatoda zeylanica. Other Indian names are vasaka, ardusi and adulsa.'),
      q('What is vasaka powder used for?', 'Makers of Ayurvedic syrups, tablets and herbal teas use it as an ingredient. It is a traditional medicine material, so check how your country classes it before you import.'),
      q('Can vasa leaf be tested for vasicine?', 'Yes, on request. Vasicine is the alkaloid that buyers use as the marker. Agree on the limit and the test method before the order.'),
    ],
  },
  nirgundi: {
    overview: [
      'Nirgundi leaves have three, sometimes five, leaflets 5–10 cm long, joined at one point like fingers. The upper side is green and the underside is paler and hairy. Dried leaf is leathery and aromatic with a bitter taste. The Ayurvedic Pharmacopoeia of India allows at most 8% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('What is nirgundi called in English?', 'Five-leaved chaste tree. The botanical name is Vitex negundo. It is not the European chaste tree, Vitex agnus-castus, whose berries are sold as chasteberry.'),
      q('Do you supply nirgundi leaf or seed?', 'Leaf, whole or powdered. If your formula needs the root or seed, tell us and we check supply before quoting.'),
      q('What is nirgundi leaf used for?', 'Makers of Ayurvedic oils boil it in sesame oil, and it also goes into herbal bath and steam blends. Farmers use the leaf in stored grain.'),
    ],
  },
  kalmegh: {
    overview: [
      'Kalmegh is grown as a rainy-season crop and cut when it starts to flower. The dried herb has square green stems, narrow lance-shaped leaves and an intensely bitter taste, which is why it is called the king of bitters. Leaf holds more andrographolide than stem, so the leaf share decides the test result. A pale yellow lot was cut late or stored too long.',
    ],
    faqs: [
      q('Is kalmegh the same as chirata?', 'No. Kalmegh is Andrographis paniculata, a farmed crop of the plains. Chirata is Swertia chirayita, a protected Himalayan herb. Kalmegh is also sold as green chiretta or bhunimba, and is often passed off as chirata, so check the botanical name.'),
      q('What is kalmegh called in English?', 'Andrographis, green chiretta or king of bitters. In Thailand it is fah talai jone and in Chinese medicine chuan xin lian.'),
      q('Should I buy kalmegh herb or extract?', 'Herb or powder, with at least 1% andrographolides, for teas, tablets and your own extraction. Extract at 10% or 30% when your label states an andrographolide figure.'),
    ],
  },
  chirata: {
    overview: [
      'True chirata grows between about 1,200 and 3,000 m in the Himalaya and is collected in flower, from July to October. The dried herb has yellowish-brown to purplish stems up to 6 mm thick, four-sided near the top, with a large yellow pith inside, and it is extremely bitter. The Ayurvedic Pharmacopoeia of India allows at most 6% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('Can chirata be exported from India?', 'Only from cultivation. India bans the export of chirata collected from the wild. Cultivated material may be exported with a certificate of legal possession from the forest department, through named ports that include Nhava Sheva and Mumbai.'),
      q('How do I tell real chirata from kalmegh?', 'Break a stem. True chirata has a wide, continuous yellow pith and a brownish-purple bark. Kalmegh stems are green and square with no yellow pith. Ask for a botanical identity report on the lot.'),
      q('What is chirata called in English?', 'Chiretta or bitter stick. The botanical name is Swertia chirayita. Other Swertia species are sold under the same name at lower quality.'),
    ],
  },
  shankhpushpi: {
    overview: [
      'Shankhpushpi is a low, spreading, hairy herb with narrow leaves 0.5–2 cm long and small white or pinkish flowers. The whole plant is dried, with a short root. The Ayurvedic Pharmacopoeia of India allows up to 17% total ash and 8% acid-insoluble ash, because fine soil clings to a low, hairy plant.',
    ],
    faqs: [
      q('Which plant is the real shankhpushpi?', 'The Ayurvedic Pharmacopoeia of India names Convolvulus prostratus, also written Convolvulus pluricaulis. In parts of South India the name is used for Clitoria ternatea (butterfly pea), and Evolvulus alsinoides is sold under it too. Put the botanical name on your order.'),
      q('Is shankhpushpi the same as brahmi?', 'No. Brahmi is Bacopa monnieri, a creeping herb of wet ground. Shankhpushpi is a dryland plant of the morning-glory family. Syrup makers often use both in one formula.'),
      q('Is shankhpushpi the same as butterfly pea flower?', 'No. Butterfly pea (Clitoria ternatea) is the blue flower used in teas and natural colour. It shares the name in some states but is another plant.'),
    ],
  },
  punarnava: {
    overview: [
      'Punarnava is a trailing herb with stems swollen at the joints and leaves in unequal pairs, one clearly larger than the other. The root is 0.2–1.5 cm thick, yellowish to brown and often twisted. The whole plant and the root are separate items in the Ayurvedic Pharmacopoeia of India: total ash may reach 15% for the plant and 10% for the root.',
    ],
    faqs: [
      q('Should I order punarnava root or whole plant?', 'Follow your formula. Many Ayurvedic recipes name the root; teas and powders often use the whole plant. The two have different limits and cost, so write the part on the order.'),
      q('What is punarnava called in English?', 'Spreading hogweed or red hogweed. The botanical name is Boerhavia diffusa. It is not related to giant hogweed.'),
      q('What is the difference between red and white punarnava?', 'Red punarnava is Boerhavia diffusa. White punarnava usually means Trianthema portulacastrum, a different plant. We supply Boerhavia diffusa.'),
    ],
  },
  giloy: {
    overview: [
      'Giloy is sold as the stem of a climbing vine, not the leaf. Dried pieces are 0.6–5 cm thick with a thin, papery, light-brown skin that peels off. The cut face shows a wheel of spokes, the easiest sign of true giloy, and the taste is bitter. Stems are best collected in summer. The Ayurvedic Pharmacopoeia of India allows up to 16% total ash and 3% acid-insoluble ash.',
    ],
    faqs: [
      q('What is giloy called in English?', 'Heart-leaved moonseed. It is also sold as guduchi, amrita or tinospora. The botanical name is Tinospora cordifolia.'),
      q('How do I know giloy is not Tinospora crispa?', 'India’s Ministry of Ayush warned in October 2021 that this look-alike may be harmful. Its stem carries small, rounded bumps and gives a milky sap; true giloy has neither. The two are hard to tell apart once cut and dried, so ask for a botanical identity test.'),
      q('Is giloy sold as leaf or stem?', 'Stem. Classical formulas and the Indian pharmacopoeia name the stem. It ships as cut pieces, tea-bag cut or powder.'),
      q('What is giloy satva?', 'A white starch washed out of the crushed fresh stem and dried. It is a separate product from giloy powder, which is the whole milled stem. Ask us if you need satva.'),
    ],
  },
  'moringa-leaves': {
    overview: [
      'Dried moringa leaflets are small, about 1–2 cm long, thin and brittle, greenish grey to pale green, with a mild taste and almost no smell. Bright green leaf was dried in shade or at a low temperature. The Ayurvedic Pharmacopoeia of India allows at most 2% foreign matter, 16% total ash and 4% acid-insoluble ash.',
    ],
    faqs: [
      q('Is moringa the same as drumstick leaf?', 'Yes. Drumstick, malunggay (Philippines), murungai (Tamil) and sahjan (Hindi) are all names for Moringa oleifera. The leaf and the long green pod come from the same tree.'),
      q('Moringa leaf or moringa leaf powder: which should I import?', 'Whole or tea-bag cut leaf for teas and for buyers who mill it themselves. Powder for smoothies, capsules and food. Powder should be milled from the same clean leaf, not from sweepings and stems.'),
      q('Why does moringa leaf turn yellow or brown?', 'Slow drying, sun on the leaf, or damp storage. Keep it dry, dark and sealed. We can send photos and a sample of the lot before shipment.'),
      q('Is moringa leaf steam-treated?', 'It can be, if your microbiology limits need it. Steam lowers the count and makes the colour a little darker. Tell us your limits for total plate count, E. coli and Salmonella.'),
    ],
  },
  spearmint: {
    overview: [
      'Spearmint is the mint most people in India call pudina. Dried leaves are 2.5–3.5 cm long with toothed edges and come from a square stem. India’s food standard for dried mint (FSSAI 2.9.38) covers this species: moisture up to 13%, foreign matter up to 1%, other plant parts up to 3%, total ash up to 12% and at least 0.5 ml of volatile oil per 100 g.',
    ],
    faqs: [
      q('Is spearmint the same as pudina?', 'Yes, in most of India pudina means spearmint, Mentha spicata. Peppermint is a different, stronger mint, and menthol mint (Mentha arvensis) is grown for its oil.'),
      q('Which mint is used in Moroccan tea?', 'Spearmint, often sold as nana mint. Peppermint is too strong and cooling for it.'),
      q('Can I use dried spearmint in place of fresh mint?', 'Yes for tea, yoghurt, soups, lamb and spice blends. Use about one part dried for three parts fresh. Fresh mint is better as a garnish.'),
    ],
  },
  peppermint: {
    overview: [
      'Rub a dried leaf between your fingers: good peppermint gives a sharp, cool menthol smell at once. Weak aroma means old or over-dried leaf. Leaf-only lots cost more than lots with stem, and tea-bag cut needs an even size with little dust.',
    ],
    faqs: [
      q('Is there an EU alkaloid limit for peppermint tea?', 'Yes. The EU allows at most 400 µg/kg of pyrrolizidine alkaloids in dried peppermint for tea. They come from weeds in the field. Ask for this test with the pesticide report if you sell in Europe.'),
      q('Is peppermint the same as mint?', 'Mint is the family name. Peppermint (Mentha × piperita) is the strong, cooling one with menthol. Spearmint is the mild kitchen mint. Labels should name the species.'),
      q('Is peppermint tea caffeine-free?', 'Yes. Peppermint is an herb, not true tea, so it has no caffeine. Blends with green or black tea do.'),
    ],
  },
  'senna-leaves': {
    overview: [
      'Tinnevelly senna leaflets are 2.5–6 cm long, pale yellowish green, with an uneven base and a tiny spine at the tip. The Ayurvedic Pharmacopoeia of India allows at most 1% foreign matter, 14% total ash and 2% acid-insoluble ash. Buyers in the European Union should read the new senna rule in the questions on this page first.',
    ],
    faqs: [
      q('Is senna banned in the European Union?', EU_SENNA),
      q('What is the difference between senna leaf and sennosides?', 'Leaf is the dried plant. Sennosides are the compounds in it, usually 1.5–3.0% of the leaf. Senna extract is concentrated to a stated level, such as 20%.'),
      q('Is senna leaf the same as sidr leaf?', 'No. Senna (sana makki in Arabic and Urdu) is Senna alexandrina. Sidr is Ziziphus spina-christi, used for hair and bathing. They are unrelated plants.'),
      q('Does senna tea contain caffeine?', 'No. Senna has no caffeine. It is a laxative herb, and many countries set label warnings or class it as a medicine, so check your rules before you pack it as tea.'),
    ],
  },
  'senna-pods': {
    overview: [
      'Senna pods are flat, papery and slightly curved, greenish brown with a darker centre over the seeds. Hand-picked grades are large, even and pale; machine-cleaned grades include smaller and broken pods for extraction. The US Pharmacopeia allows at most 1% foreign matter, 9% total ash and 2% acid-insoluble ash, and asks for at least 2.2% sennosides in Tinnevelly pods.',
    ],
    faqs: [
      q('Does the EU senna ban cover pods?', EU_SENNA),
      q('Are senna pods stronger than senna leaves?', 'Usually the sennoside level is higher in pods: at least 2.5% in our typical specification, against 1.5–3.0% for leaf. Test each lot, because crop and picking time change it.'),
      q('What is the difference between Tinnevelly and Alexandrian senna?', 'Tinnevelly senna is grown in South India and is the main type in world trade. Alexandrian senna comes mainly from Sudan and Egypt. The US Pharmacopeia sets a different minimum for each: 2.2% sennosides for Tinnevelly pods and 3.4% for Alexandrian.'),
      q('Do senna pods expire?', 'They keep well if they stay dry, dark and sealed, but colour and sennosides fall with time. Agree on a retest date and store below 25 °C.'),
    ],
  },
  'senna-leaf-powder': {
    overview: [
      'Good senna powder is light green to yellowish green with a faint smell and a slightly bitter taste. Brownish powder points to old leaf or stem milled in. Ask for the same limits as the leaf: at most 14% total ash and 2% acid-insoluble ash, which is the figure that shows sand.',
    ],
    faqs: [
      q('Can senna powder be sold in the European Union?', EU_SENNA),
      q('Is senna powder the same as sonamukhi or sanay powder?', 'Yes. Sonamukhi, sanay, sanay patti, senai and sana makki are names for senna. The powder is milled from the leaf, not the pod, unless the label says so.'),
      q('Senna powder or senna extract for tablets?', 'Extract, if your label states a sennoside dose, because it is standardised to a figure such as 20%. Leaf powder varies with the crop and needs a larger tablet.'),
    ],
  },
  'curry-leaves': {
    overview: [
      'Curry leaflets are 2–5 cm long, thin and dotted with tiny oil glands you can see against the light. Low-temperature shade drying keeps them green; sun drying turns them brown and flat in taste. The Ayurvedic Pharmacopoeia of India allows at most 2% foreign matter, 12% total ash and 2% acid-insoluble ash.',
    ],
    faqs: [
      q('Are dried curry leaves as good as fresh?', 'They are milder. Drying loses part of the aroma, so use more of them and add them to hot oil for a few seconds. For importers the gain is shelf life: months instead of days, with no cold chain.'),
      q('Does the EU check Indian curry leaves?', 'Yes. Regulation (EU) 2019/1793 sets pesticide checks on half of the consignments of curry leaves from India. Ask for a residue report from an accredited laboratory on your own lot before it ships.'),
      q('Is curry leaf the same as curry powder?', 'No. Curry leaf is one herb, from the tree Murraya koenigii. Curry powder is a blend of ground spices such as turmeric, coriander, cumin and chilli, and may have no curry leaf at all.'),
      q('Is curry leaf the same as neem or bay leaf?', 'No. They are three different trees. Curry leaf is small and nutty-citrus in smell, neem is bitter and saw-edged, and bay leaf is large, stiff and used whole in rice.'),
    ],
  },
  lemongrass: {
    overview: [
      'Lemongrass leaves are long and narrow, up to about 90 cm by 2–3 cm, and are cut into short pieces before or after drying. Quality shows in a green colour and a clear lemon smell when crushed. The Ayurvedic Pharmacopoeia of India allows at most 11% total ash and 6% acid-insoluble ash; much of the ash is natural silica in the grass.',
    ],
    faqs: [
      q('Is dried lemongrass as good as fresh?', 'For tea, stock and spice blends, yes. Use about a third of the fresh weight and simmer it longer. For Thai pastes, where the soft white stalk is pounded, fresh or frozen is better.'),
      q('Do you supply lemongrass leaf or stalk?', 'Dried leaf, cut or tea-bag cut, which is what tea packers buy. If you need sliced stalk for cooking, tell us, as it is a separate item.'),
      q('Which species of lemongrass do you supply?', 'Cymbopogon citratus, the culinary lemongrass. Cymbopogon flexuosus, East Indian lemongrass, is grown mainly for oil. Citronella is a different grass and is not for food.'),
    ],
  },
  'stevia-leaves': {
    overview: [
      'Dried stevia leaves are small, green to olive and brittle, with a clear sweetness and a slight liquorice-like aftertaste. The sweetness comes from steviol glycosides, about 8% or more of the leaf in our typical specification. Rules for the whole leaf are much stricter than for the purified sweetener, so check your market first.',
    ],
    faqs: [
      q('Can stevia leaves be sold as food in the EU?', 'Only for drinks made by steeping. The EU accepts stevia leaf in tea, herbal and fruit infusions, and drinks prepared from them. Other food uses of the leaf need novel food approval. Purified steviol glycosides (E 960) are a separate, approved sweetener.'),
      q('Can I import stevia leaves into the USA?', 'Not for use as a sweetener. Whole leaf and crude extracts are under FDA Import Alert 45-06. Highly purified steviol glycosides are accepted. Ask your customs broker about dietary supplement use before you order.'),
      q('How much stevia leaf replaces sugar?', 'There is no fixed figure, because leaf strength varies with crop and drying. Sweetener makers buy on the tested steviol glycoside percentage. Ask for a sample and test it in your recipe.'),
    ],
  },
  'gotu-kola': {
    overview: [
      'Gotu kola is a creeping herb of moist ground with round to kidney-shaped leaves on long stalks and stems that root at each joint. The dried herb is greyish green, with a mild, slightly bitter taste. The Ayurvedic Pharmacopoeia of India allows at most 17% total ash and 5% acid-insoluble ash, so washing at harvest matters.',
    ],
    faqs: [
      q('Is gotu kola the same as brahmi?', 'In South India gotu kola is often called brahmi, but in the trade brahmi means Bacopa monnieri. Gotu kola is Centella asiatica, mandukaparni in Sanskrit. Order by botanical name to get the right plant.'),
      q('Is gotu kola related to the kola nut?', 'No. The names only sound alike. Gotu kola is a leafy herb with no caffeine. Kola nut is the seed of a West African tree and contains caffeine.'),
      q('Is gotu kola the same as cica in skin care?', 'Yes. Cica, or tiger grass, is the cosmetic trade’s name for Centella asiatica. Skin-care makers usually buy an extract made from the dried herb.'),
      q('Leaf only or whole herb?', 'Leaf only is greener and suits tea and powder. Whole herb includes the runners and roots, costs less and suits extraction. Say which one you need.'),
    ],
  },
  bhumyamalaki: {
    overview: [
      'Bhumi amla is a small annual herb, 20–60 cm tall, that comes up in fields in the rains. Its tiny leaflets, up to 1.5 cm, sit in two neat rows with small round fruits hanging below them, like a miniature amla branch. The whole plant is dried. The Ayurvedic Pharmacopoeia of India allows up to 16% total ash and 7% acid-insoluble ash.',
    ],
    faqs: [
      q('Is bhumi amla the same as amla?', 'No. Amla is the fruit of a tree, Phyllanthus emblica. Bhumi amla is a small field herb of the same genus, and the whole plant is used. The names are close, so check the botanical name on the invoice.'),
      q('What is bhumi amla called in other countries?', 'Stonebreaker in English, chanca piedra in Spanish and quebra-pedra in Portuguese. These are plant names, not a promise of any effect.'),
      q('Phyllanthus niruri or Phyllanthus amarus: which do you supply?', 'Indian trade lots are sold as Phyllanthus niruri, and much of the plant collected in India is Phyllanthus amarus, a close relative. If your label or formula names one species, ask for an identity report on the lot.'),
    ],
  },
  'aloe-vera-leaf': {
    overview: [
      'Dried aloe leaf is the whole leaf, skin included, cut and dehydrated, then sold as pieces or milled to a greenish-beige powder. It is not the same as inner-gel powder: the skin carries yellow latex, which contains aloin. Cosmetic makers accept it widely. For food and drinks the aloin level decides whether you can use it.',
    ],
    faqs: [
      q('What is the difference between aloe vera leaf powder and 200:1 powder?', 'Leaf powder is the whole dried leaf, milled. The 200:1 powder is dried from the clear inner gel, dissolves in water and has very low aloin. Use the first for hair packs, soaps and masks, and the second for drinks and clear gels.'),
      q('Is aloe leaf allowed in food in the European Union?', 'A 2021 EU ban on aloe leaf preparations with hydroxyanthracene derivatives was struck down by the EU General Court in November 2024. The European Commission has appealed, and we found no final judgment as of December 2026. Ask for low-aloin material and check with your authority.'),
      q('Is aloe vera powder good for hair and face packs?', 'It is widely used in them because it thickens with water and mixes well with henna, amla and multani mitti. Do a patch test on your finished product, as you would for any herb.'),
    ],
  },
  'green-tea-leaves': {
    overview: [
      'Indian green tea is made by heating fresh leaf soon after plucking so that it does not turn black. Good leaf is olive to dark green, evenly rolled, with a fresh, slightly grassy smell. India’s food standard for green tea asks for 9–19% total catechins, at least 32% water extract and 4–8% total ash.',
    ],
    faqs: [
      q('What is the difference between green tea and black tea?', 'Both come from Camellia sinensis. Green tea is heated early to stop oxidation, so it stays green and mild. Black tea is allowed to oxidise, which turns it dark and strong.'),
      q('Which green tea grade is best for tea bags?', 'Fannings or tea-bag cut, because small, even pieces brew fast and fill machines well. Whole leaf suits loose tea and pyramid bags.'),
      q('Does green tea have caffeine?', 'Yes, naturally, usually less per cup than black tea or coffee. If you need decaffeinated tea, ask, as it is a separate process.'),
      q('Is EU residue testing needed for Indian green tea?', 'EU limits for pesticide residues in tea are strict, and buyers normally ask for a multi-residue report. Name your market so that the lot is tested against the right limits.'),
    ],
  },
  'eucalyptus-leaves': {
    overview: [
      'Leaves from grown trees are thick, sickle-shaped and up to 26 cm long, greyish green, and full of oil glands that show as dots against the light. Crushed leaf smells strongly of cineole. The trees are planted in the Nilgiri and other southern hills. The Ayurvedic Pharmacopoeia of India asks for at least 2% volatile oil and at most 9% total ash.',
    ],
    faqs: [
      q('Which eucalyptus species do you supply?', 'Eucalyptus globulus, the blue gum, which is the pharmacopoeia species with a high cineole oil. Lemon-scented gum (Corymbia citriodora) is another tree with a citronella smell, so name the species on your order.'),
      q('Are dried eucalyptus leaves used in tea?', 'They go in small amounts into some herbal tea and steam blends. Rules differ by country, and the pure oil must never be swallowed, so follow your own food or medicine law for the label.'),
      q('Whole or cut eucalyptus leaf?', 'Whole leaf for distillation, decoration and bath bundles. Cut leaf for tea, steam and potpourri blends, where an even size mixes better.'),
    ],
  },
  'basil-leaves': {
    overview: [
      'Good dried basil is green, not brown, with a sweet, slightly anise-like smell. India’s food standard for dried sweet basil (FSSAI 2.9.42) allows at most 12% moisture, 16% total ash, 1% foreign matter and 5% yellow or brown leaves, with at least 0.3 ml of volatile oil per 100 g.',
    ],
    faqs: [
      q('Is dried basil the same as tulsi?', 'No. Sweet basil (Ocimum basilicum) is the Italian kitchen herb. Tulsi or holy basil (Ocimum tenuiflorum) is sharper and used mostly in tea. Thai basil is a variety of sweet basil with an anise taste.'),
      q('How much dried basil replaces fresh?', 'About one part dried for three parts fresh. Add it while cooking, not at the end, so that it softens and gives its flavour.'),
      q('What does rubbed basil mean?', 'The dried leaf is broken by rubbing through a sieve, which leaves small flakes and takes out the stems. Tell us the flake size your jar or filling machine needs.'),
    ],
  },
  rosemary: {
    overview: [
      'Dried rosemary is a narrow, needle-like leaf, green to grey-green, with a resinous, pine-like smell. India’s food standard (FSSAI 2.9.39) allows at most 11% moisture, 8% total ash and 10% brown leaves, with at least 0.8 ml of volatile oil per 100 g. In India the plant suits cool hill areas such as Uttarakhand and the Nilgiris.',
    ],
    faqs: [
      q('Whole or cut rosemary: which should I buy?', 'Whole needles for roasts, infusions and retail jars. Cut or ground rosemary for sausages, sauces, breads and seasoning blends, where whole needles feel sharp in the mouth.'),
      q('Is rosemary leaf the same as rosemary extract?', 'No. The leaf is a herb for flavour. Rosemary extract is made from it and is used in the food industry to slow rancidity; in the EU it is additive E 392.'),
      q('Is rosemary grown in India?', 'Yes, on a small scale in cool hill districts. Volumes are limited beside Mediterranean origins, so book early and confirm the origin you need on the offer.'),
      q('How much dried rosemary replaces fresh?', 'About one part dried for three parts fresh. Crush it first to release the aroma.'),
    ],
  },
  oregano: {
    overview: [
      'Dried oregano is light greyish green to olive green, sold as leaf rubbed off the stem. It is one of the most adulterated herbs, often with olive or sumac leaf, so purity testing is worth the cost. India’s food standard (FSSAI 2.9.35) allows at most 12% moisture and 0.2% foreign matter, with at least 1.8 ml of volatile oil per 100 g for whole leaf.',
    ],
    faqs: [
      q('How is oregano checked for adulteration?', 'By microscope, volatile oil level and chemical fingerprint tests that show olive, myrtle or sumac leaf. EU checks in 2019–2021 found nearly half of oregano samples suspicious. Ask for a purity report on your lot.'),
      q('What is the EU alkaloid limit for oregano?', '1,000 µg/kg of pyrrolizidine alkaloids for dried oregano. They come from weeds such as heliotrope picked with the crop. Ask for the test if you sell in Europe.'),
      q('Is oregano the same as ajwain leaf or marjoram?', 'No. Marjoram is Origanum majorana, a sweeter relative. Indian ajwain leaf is a different plant with a similar smell. We supply Origanum vulgare.'),
      q('What is the difference between Mediterranean and Mexican oregano?', 'Mediterranean oregano (Origanum vulgare) is of the mint family and is used on pizza. Mexican oregano (Lippia graveolens) is a different plant with a citrus note, used in chilli dishes.'),
    ],
  },
  thyme: {
    overview: [
      'Dried thyme is a tiny leaf, green-ash to brownish grey, with a warm smell of thymol. The usual fault is stalk. India’s food standard (FSSAI 2.9.40) allows at most 5% stalk over 10 mm long, 0.5% foreign matter, 12% moisture and 12% total ash, with at least 1 ml of volatile oil per 100 g.',
    ],
    faqs: [
      q('Is thyme the same as ajwain?', 'No, though both smell of thymol. Thyme is the leaf of Thymus vulgaris. Ajwain is the seed of Trachyspermum ammi and is much stronger. One does not replace the other weight for weight.'),
      q('How much dried thyme replaces fresh?', 'About one part dried for three parts fresh. Ground thyme is stronger again, so use a little less.'),
      q('Is thyme used in zaatar?', 'Yes. Zaatar blends use wild thyme or oregano-type herbs with sesame and sumac. For this use tell us, because buyers want a green, stalk-free rubbed leaf.'),
    ],
  },
  sage: {
    overview: [
      'Dried sage is a soft, grey-green, velvety leaf with a strong, slightly bitter smell. India’s food standard (FSSAI 2.9.41) allows at most 12% moisture, 12% total ash, 3% broken stalk and 5% brown leaves, with at least 1.5 ml of volatile oil per 100 g.',
    ],
    faqs: [
      q('What is the difference between ground sage and rubbed sage?', 'Rubbed sage is crumbled leaf: light, fluffy and mild by the spoon. Ground sage is a fine powder, about twice as strong for the same volume. Sausage makers often use rubbed sage; seasoning blends use ground.'),
      q('Is this the same as white sage?', 'No. White sage (Salvia apiana) is a Californian plant burned as incense. Ours is Salvia officinalis, the kitchen herb.'),
      q('Is Indian sage the same as Mediterranean sage?', 'The species is the same, Salvia officinalis. India grows it on a small scale, mostly in the Himalayan foothills, so volumes are limited. Confirm origin and quantity with us before you plan a contract.'),
    ],
  },
  // ── Fruits, rinds and fruit seeds (batch 7) ──
  amla: {
    overview: [
      'Dried amla is the flesh of the Indian gooseberry with the stone taken out: curled, wrinkled pieces of 1–2 cm, grey to black, with a sour and drying taste. The fruit ripens in winter. The Ayurvedic Pharmacopoeia of India allows at most 3% foreign matter, counting seed and seed coat, 7% total ash and 2% acid-insoluble ash, so ask for the stone share first.',
    ],
    faqs: [
      q('Is black amla spoiled?', 'Not by itself. Amla darkens when it dries in the sun because its tannins oxidise, so grey to black is normal. Boiled or blanched amla is lighter. Reject lots with a musty smell, mould or stickiness.'),
      q('Does dried amla keep its vitamin C?', 'Only part of it. In one published study fresh amla held about 6,600 mg per 100 g and sun-dried powder about 750 mg. It falls further in storage. If your label states vitamin C, order on a tested value.'),
      q('What is the difference between seedless and whole dried amla?', 'Seedless pieces are pure flesh and cost more per kilogram. Whole dried fruit includes the stone, which has little value for powder. For churna, food and hair care, order seedless.'),
      q('Is amla the same as bhumi amla?', 'No. Amla is a tree fruit, Phyllanthus emblica. Bhumi amla is a small field herb, Phyllanthus niruri, sold as the whole dried plant.'),
      q('What is amla called in other countries?', 'Indian gooseberry in English, amlaj in Arabic, amleh in Persian and melaka in Malay. The botanical name is Phyllanthus emblica, also written Emblica officinalis.'),
    ],
  },
  haritaki: {
    overview: [
      'Haritaki fruit is oval, 20–35 mm long, yellowish brown to brown, with five or six ribs. The rind is 3–4 mm thick and strongly astringent, and the hard stone inside has no use in most formulas. Heavy, sound fruit without insect holes is the better grade. The Ayurvedic Pharmacopoeia of India allows at most 1% foreign matter and 5% total ash.',
    ],
    faqs: [
      q('What is haritaki called in English?', 'Chebulic myrobalan or black myrobalan. Hindi names are harad and harde, Gujarati himej or harde. The botanical name is Terminalia chebula.'),
      q('What is the difference between haritaki and triphala?', 'Haritaki is one fruit. Triphala is a powder of three: haritaki, bibhitaki and amla. Buy haritaki when you blend your own formula or need tannin.'),
      q('What is the difference between big and small harad?', 'Big harad is the full-grown fruit, sold for its rind. Small harad, or bal harad, is the dried unripe fruit without a hard stone. We list small harad separately as black himej.'),
      q('Is haritaki used for leather tanning and dyeing?', 'Yes. Under the name myrobalan it is a classic vegetable tannin and is used to prepare cotton before natural dyeing. Tanneries buy whole or crushed fruit on tannin content rather than pharmacopoeia limits.'),
    ],
  },
  bibhitaki: {
    overview: [
      'Bibhitaki is an almost round fruit, 2.5–4 cm across, greyish brown and velvety, with a rind 3–5 mm thick over a hard stone. It ripens towards November. Most buyers want the rind only, since the stone and kernel are left out of triphala. The Ayurvedic Pharmacopoeia of India allows at most 2% foreign matter, 7% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('What is bibhitaki called in English?', 'Beleric myrobalan. In Hindi and Gujarati it is baheda or behda, in Arabic balilaj and in Persian balileh. The botanical name is Terminalia bellirica.'),
      q('Should I buy whole baheda or baheda chilka?', 'Chilka is the rind without the stone. It costs more per kilogram but everything in the bag is used. Whole fruit keeps well and is easy to identify by eye.'),
      q('How is bibhitaki different from haritaki?', 'Bibhitaki is round and velvety. Haritaki is oval, ribbed and smooth. Both are rich in tannins and both go into triphala, but one does not replace the other.'),
    ],
  },
  bael: {
    overview: [
      'Bael is a large round fruit, 5–18 cm, with a woody shell and sticky orange pulp. Dried bael is sold as slices with the shell ring on, or as pulp pieces that dry hard and pale to dark red. Slices from half-ripe fruit hold their shape best. The Ayurvedic Pharmacopoeia of India allows at most 4% total ash and 1% acid-insoluble ash in the pulp.',
    ],
    faqs: [
      q('What is bael called in English?', 'Bael fruit, Bengal quince, wood apple or stone apple. The botanical name is Aegle marmelos. True wood apple in South India is another fruit, Limonia acidissima.'),
      q('How is dried bael fruit used for tea?', 'Slices are roasted or simmered in water until the drink turns amber. It is popular in Thailand as matum tea and in Sri Lanka as beli tea made from the flower or fruit.'),
      q('Bael slices or bael powder?', 'Slices for tea, retail packs and visual appeal. Powder for drink mixes and Ayurvedic blends. The pulp absorbs damp, so powder needs a sealed inner liner.'),
    ],
  },
  kokum: {
    overview: [
      'Kokum is the outer rind of a small fruit from the Konkan coast, sun-dried until it is dark purple to black, soft and curled. Traditional kokum, called amsul, is soaked in its own salted juice and dried several times, which gives a deep colour. Pale, brittle rind is old or over-dried. The rind gives a clean, fruity sourness and a pink-red colour in water.',
    ],
    faqs: [
      q('What is kokum called in English?', 'Kokum, or sometimes Goa butter tree fruit. The dried rind is also sold as amsul in Marathi and bhirand sol in Goa. The botanical name is Garcinia indica.'),
      q('Is kokum the same as mangosteen or garcinia cambogia?', 'No. All three are Garcinia species. Mangosteen is a sweet fresh fruit. Garcinia cambogia, or kodampuli, is a larger yellow fruit whose rind turns black when smoked. Kokum is small and purple.'),
      q('Is dried kokum salted?', 'Often, yes. Salt helps it stay soft and keep its colour. Unsalted rind is preferred for drinks and syrup. Tell us which one, and your salt limit if you label sodium.'),
      q('What can replace kokum in cooking?', 'Tamarind or dried mango powder gives sourness, but not the same colour or light taste. For fish curry, kodampuli is closer.'),
    ],
  },
  vidanga: {
    overview: [
      'Vidanga is a small round berry, 2–4 mm, reddish to brownish black, with a warty surface and a tiny beak at one end. Inside is one reddish seed with pale yellow spots. It looks like small black pepper but has an astringent taste and no pepper bite. The Ayurvedic Pharmacopoeia of India asks for at least 2% embelin and at most 6% total ash.',
    ],
    faqs: [
      q('What is vidanga called in English?', 'False black pepper. Indian names are vavding, vaividang and vayvidang. The botanical name is Embelia ribes.'),
      q('What is vidanga adulterated with?', 'Most often the fruit of Myrsine africana, and other Embelia species. They look similar once dried. Ask for a botanical identity report and an embelin test, and buy whole berries, not powder, if you want to check them yourself.'),
      q('Is vidanga a spice like black pepper?', 'No. It is a medicinal raw material and does not taste of pepper. Any mixing with black pepper is adulteration, so pepper buyers test for it too.'),
    ],
  },
  gokhru: {
    overview: [
      'Gokhru is a woody, five-ribbed fruit about 1 cm across, yellowish to light brown, with pairs of sharp spines. It splits into five wedge-shaped pieces when dry, so a good lot is a mix of whole fruit and wedges. The Ayurvedic Pharmacopoeia of India allows at most 1% foreign matter, 15% total ash and 2% acid-insoluble ash. Spines cut thin bags, so it needs strong packing.',
    ],
    faqs: [
      q('Is gokhru the same as gokshura and tribulus?', 'Yes. Gokshura is the Sanskrit name, gokhru the Hindi one and tribulus the trade name abroad. All mean Tribulus terrestris. English names are puncture vine and small caltrops.'),
      q('What is the difference between chota gokhru and bada gokhru?', 'Chota gokhru is Tribulus terrestris, with small spiny fruit. Bada gokhru is Pedalium murex, a larger, four-cornered fruit from another plant family. We list chota gokhru here.'),
      q('Should I buy tribulus fruit, powder or extract?', 'Fruit for extraction and decoction, powder for capsules and blends. Buyers who state a saponin percentage on the label use an extract, so ask us for one with your figure and test method.'),
    ],
  },
  'black-himej': {
    overview: [
      'Black himej is haritaki picked very young, before the stone hardens, then dried until it is black and wrinkled. The pieces are small, oval and hard, with no large stone to throw away. Even size and a clean break are signs of a good lot; a hard stone inside means full-grown fruit was mixed in.',
    ],
    faqs: [
      q('What is black himej called in English?', 'Small or unripe chebulic myrobalan. Indian names are bal harad, choti harad, kali harad and himej. In Arabic it is halilaj aswad. The botanical name is Terminalia chebula.'),
      q('Is black himej the same as haritaki?', 'It is the same tree at a different age. Black himej is the unripe fruit, used whole. Haritaki is the full-grown fruit, used for its rind. They are priced and specified separately.'),
      q('Is black himej roasted?', 'It is sold raw. Some makers roast it in ghee or castor oil themselves for mouth fresheners and churna. Tell us if you need it cleaned and graded for direct retail packing.'),
    ],
  },
  'garcinia-cambogia': {
    overview: [
      'This is the thick rind of a pumpkin-shaped fruit from Kerala and coastal Karnataka, cut in pieces and dried. Kitchen-grade kodampuli is smoked and turns black, soft and leathery. Rind for HCA extraction is usually dried without heavy smoke and sold on its acid content. Food-supplement rules for this plant are changing in Europe, so read the question below before you order.',
    ],
    faqs: [
      q('Is garcinia cambogia banned in Europe?', 'France has banned food supplements that contain it and renewed the ban until 18 April 2027. The EU food safety authority has been reviewing hydroxycitric acid, and we found no final EU-wide decision as of December 2026. The rind is still sold as a cooking ingredient. Check with your authority before you import for supplements.'),
      q('Is garcinia cambogia the same as kodampuli or Malabar tamarind?', 'Yes. Kudampuli, kodampuli, Malabar tamarind, brindle berry and goraka (Sri Lanka) are names for Garcinia gummi-gutta, the current botanical name of Garcinia cambogia.'),
      q('Do you supply garcinia fruit or rind?', 'Dried rind. The seeds are removed, and the fresh fruit does not travel well. Extract with a stated HCA level has its own page.'),
      q('Is garcinia cambogia the same as kokum?', 'No. Kokum is Garcinia indica, a small purple fruit from the Konkan. Both are sour rinds used in fish curries.'),
    ],
  },
  indrayan: {
    overview: [
      'Indrayan is a round desert gourd the size of an orange. The trade item is the dried fruit or the pulp: white to pale yellow, very light, pithy pieces up to 6 cm long, with an intensely bitter taste. It is not a food and is harmful if eaten, so every bag should say so. The Ayurvedic Pharmacopoeia of India allows up to 14% total ash and 7% acid-insoluble ash.',
    ],
    faqs: [
      q('What is indrayan called in English?', 'Bitter apple, colocynth or desert gourd. It is hanzal in Arabic and tumba in Rajasthan. The botanical name is Citrullus colocynthis.'),
      q('Is indrayan safe to eat?', 'No. The pulp is toxic and must not be eaten or used in food. It is sold only as a raw material to makers who know how to process it, and some countries restrict it. Check your rules before you order.'),
      q('Is colocynth seed the same product?', 'No. The seeds are separate from the bitter pulp and are pressed for oil in some countries. Tell us if you need seeds so that we can check supply.'),
    ],
  },
  'juniper-berry': {
    overview: [
      'A juniper berry is really a small, fleshy cone: round, 0.5–1 cm, purplish black with a grey bloom, a three-rayed mark at the tip and usually three hard seeds inside. In India the shrub grows in the Himalaya between about 1,500 and 4,250 m, so quantities are small. The Ayurvedic Pharmacopoeia of India allows at most 5% total ash and 0.5% acid-insoluble ash.',
    ],
    faqs: [
      q('Is juniper berry a spice?', 'Yes. It is the main flavour of gin and is used with game, sauerkraut and marinades. It is one of the few spices that come from a conifer.'),
      q('Is juniper berry the same as allspice or blueberry?', 'No. Allspice is a brown tropical berry with a clove-like smell. Blueberries are soft, sweet fruit. Juniper is resinous and pine-like.'),
      q('Are Indian juniper berries good for gin?', 'Distillers choose by oil content and aroma, which vary with the growing area. Test a sample in your recipe first. Himalayan supply is limited, so confirm the quantity before you plan a batch.'),
      q('Are all juniper berries edible?', 'No. Juniperus communis is the food species. Some others, such as savin juniper (Juniperus sabina), are toxic. Keep the botanical name on every document.'),
    ],
  },
  'jamun-seed': {
    overview: [
      'Jamun seed is the stone of a purple summer fruit. Each piece is about 1 cm long, brownish black outside, and made of two to five seeds pressed together in a thin skin. The taste is astringent. Seeds are a by-product of juice and pulp makers, so the main fault is dried pulp left on them. The Ayurvedic Pharmacopoeia of India allows at most 1% foreign matter and 5% total ash.',
    ],
    faqs: [
      q('What is jamun called in English?', 'Java plum, black plum or Indian blackberry. In Brazil it is jamelão. The botanical name is Syzygium cumini, also written Eugenia jambolana.'),
      q('When is jamun seed available?', 'The fruit is picked from about May to July, and seed is washed and dried straight after. Order early in the season for clean, new-crop seed.'),
      q('Should I buy whole jamun seed or powder?', 'Whole seed keeps longer and is easy to check. Powder is ready for capsules and churna. If you mill it yourself, expect some loss from the thin outer skin.'),
    ],
  },
  'pomegranate-peel': {
    overview: [
      'Pomegranate peel is the leathery rind left when the fruit is juiced or its seeds are taken out. Dried pieces are curved and brittle, reddish to yellow-brown outside and pale yellow inside. Good lots carry little white pith, no seeds and no mould. The rind is rich in tannins, which is why dyers, tanners and cosmetic makers buy it.',
    ],
    faqs: [
      q('Is pomegranate peel the same as anardana?', 'No. Anardana is the dried seed with its sour pulp, a kitchen spice. The peel is bitter and astringent and is used for dyes, cosmetics and herbal products.'),
      q('What colour does pomegranate peel dye?', 'Yellow to golden on cotton and wool with alum, and olive to grey with iron. Its tannins also help other natural dyes hold on cotton.'),
      q('How should pomegranate peel be dried?', 'In shade or in a dryer, soon after the fruit is opened. Slow drying in the open brings mould and dark patches. Ask for a moisture and mould count on each lot.'),
    ],
  },
  // ── Leaf and fruit powders, shikakai (batch 7) ──
  'tulsi-powder': {
    overview: [
      'Tulsi powder is milled from dried holy basil leaf to 60–100 mesh. Good powder is green to olive green and smells of clove as soon as the bag is opened. Brown powder with little smell comes from old or sun-burnt leaf, or from stem. Total ash runs high in this plant, up to 19%, so judge sand by acid-insoluble ash, at most 3%.',
    ],
    faqs: [
      q('Does tulsi powder expire?', 'Its smell and colour fade before it spoils. Published shelf life is 12–24 months in a sealed bag, kept cool, dry and dark. Buy smaller lots more often if aroma matters to you.'),
      q('Can tulsi powder be used in tea bags?', 'Fine powder leaks through the paper and clouds the cup. Use tea-bag cut leaf for bags, and powder for capsules, drink mixes and face packs.'),
      q('Is tulsi powder made from leaf only?', 'Leaf is standard. Some cheaper powders include stem and flower heads. Our offer states the plant part, and a stem limit can be written into the contract.'),
      q('Is tulsi powder the same as basil powder?', 'No. Basil powder in the kitchen trade is sweet basil, Ocimum basilicum. Tulsi is holy basil, Ocimum tenuiflorum, with a peppery, clove-like taste.'),
    ],
  },
  'neem-leaf-powder': {
    overview: [
      'Neem leaf powder is milled from dried leaf to 60–100 mesh, finer for face packs. It should be green to yellowish green and very bitter. The Ayurvedic Pharmacopoeia of India limits for the leaf apply: at most 10% total ash and 1% acid-insoluble ash. Gritty powder fails that second limit.',
    ],
    faqs: [
      q('What is the difference between neem leaf powder and neem cake powder?', 'Leaf powder is milled green leaf, used in cosmetics and herbal products. Neem cake is what remains after oil is pressed from the seed, and is used as a soil input. They are different goods with different customs codes.'),
      q('Which mesh of neem powder is best for face packs?', '100 mesh or finer, so that the paste feels smooth. For soap, 60–80 mesh gives light scrubbing. For garden or animal products, 40–60 mesh is enough.'),
      q('Can neem leaf powder be used in food?', 'Rules differ, and several countries do not list neem leaf as a food. We sell it for cosmetic and herbal use. Check with your authority before any food or supplement use.'),
      q('Does neem powder lose its colour?', 'Yes, slowly, and faster in light. Keep it in the sealed inner liner inside a carton or drum. Colour change alone does not mean it has spoiled.'),
    ],
  },
  'bhringraj-powder': {
    overview: [
      'Bhringraj powder is milled from the whole dried herb, Eclipta prostrata. It is dark green to greyish green with a slightly bitter taste, and it darkens to near black when mixed with water, which is normal for this plant. The pharmacopoeia allows up to 22% total ash for the herb, so ask for acid-insoluble ash as well.',
    ],
    faqs: [
      q('How is bhringraj powder used on hair?', 'Makers put it in hair packs with amla, brahmi, shikakai or henna, and in oil infusions. The user mixes it with water or yoghurt to a paste. It is a cosmetic ingredient; claims about hair growth need proof under most countries’ laws.'),
      q('What is bhringraj powder in English?', 'False daisy powder, or Eclipta alba powder on ingredient lists. The INCI name is based on Eclipta Prostrata.'),
      q('Does bhringraj powder colour hair?', 'It gives a dark paste but is not a lasting dye. For colour, brands blend it with henna and indigo.'),
      q('Which mesh should I order?', '80–100 mesh or finer for hair packs, so that it rinses out easily. 40–60 mesh, or cut herb, for infusing in oil.'),
    ],
  },
  'brahmi-powder': {
    overview: [
      'Our brahmi powder is Bacopa monnieri, the whole dried herb milled to 60–100 mesh. It is light to olive green with a mild smell and a bitter taste. Because the herb grows in wet ground, buyers check heavy metals and acid-insoluble ash (at most 6%) on every lot, along with bacosides.',
    ],
    faqs: [
      q('Is this brahmi powder bacopa or gotu kola?', 'Bacopa monnieri. Gotu kola (Centella asiatica) is also called brahmi in parts of India, and it has its own page. Look for the botanical name on every offer, since prices and marker tests differ.'),
      q('What bacoside level does brahmi powder have?', 'At least 2% in our typical specification. Results depend on the test method, so name the method. For 20% or 50% bacosides you need bacopa extract.'),
      q('Is brahmi powder used for hair or food?', 'Both kinds of buyer order it: hair-care makers for packs and oils, and supplement makers for capsules. Tell us which, because capsule material needs tighter microbiology and heavy-metal limits.'),
      q('Does brahmi powder clump?', 'It can, because it draws moisture. Keep moisture under 10% and the liner sealed, and store it off the floor.'),
    ],
  },
  'giloy-powder': {
    overview: [
      'Giloy powder is milled from the dried stem of Tinospora cordifolia. It is cream to light brown, a little fibrous and clearly bitter. A green powder points to leaf rather than stem. Because look-alike species are hard to spot after milling, an identity test on the powder, or on the stem before it is milled, is the check that matters most.',
    ],
    faqs: [
      q('What is the difference between giloy powder and giloy satva?', 'Powder is the whole milled stem, brown and bitter. Satva is the white starch washed out of fresh stem. They are used differently and are not interchangeable in a formula.'),
      q('How do I know giloy powder is not Tinospora crispa?', 'You cannot tell by eye. Ask for a chromatography or DNA identity report naming Tinospora cordifolia. India’s Ministry of Ayush has warned that Tinospora crispa may be harmful.'),
      q('What is giloy powder called in English?', 'Heart-leaved moonseed powder. Labels abroad usually say guduchi or tinospora powder.'),
      q('Which mesh of giloy powder should I order?', '80–100 mesh for capsules and tablets. 20–40 mesh for decoction and tea, since fibre settles out more easily.'),
    ],
  },
  'gotu-kola-powder': {
    overview: [
      'Gotu kola powder is milled from dried Centella asiatica, leaf only or whole herb. Leaf powder is brighter green; whole-herb powder is greyish green because it includes stems and runners. The smell is mild and grassy. The Ayurvedic Pharmacopoeia of India allows up to 17% total ash and 5% acid-insoluble ash.',
    ],
    faqs: [
      q('What does gotu kola powder taste like?', 'Mild, green and slightly bitter, a little like parsley. It mixes well into smoothies, green blends and soups.'),
      q('Gotu kola powder or extract for skin care?', 'Powder suits masks, scrubs and soaps. Creams and serums need an extract, because plant powder settles out and can grow microbes in water-based products.'),
      q('Is gotu kola powder the same as brahmi powder?', 'Not in our list. Brahmi powder here is Bacopa monnieri. In South India the name brahmi is used for gotu kola, so always order by the botanical name.'),
      q('What is asiaticoside?', 'It is one of the marker compounds of Centella asiatica. Our typical specification is at least 0.5%, tested on request. Extracts are sold at much higher figures.'),
    ],
  },
  'curry-leaf-powder': {
    overview: [
      'Curry leaf powder is ground from low-temperature-dried curry leaves to about 60 mesh (250 micron). It is green to olive green with the nutty, citrus smell of the leaf. It gives the flavour of tadka without whole leaves in the finished food, so it suits seasonings, snack coatings and ready mixes.',
    ],
    faqs: [
      q('Is curry leaf powder the same as curry powder?', 'No. Curry leaf powder is one ingredient, the leaf of Murraya koenigii. Curry powder is a spice blend coloured with turmeric. Check the ingredient list if you are not sure which one you were offered.'),
      q('How long does curry leaf powder last?', 'Indian exporters publish 12–18 months in sealed packs. Smell goes first, so keep it cool and dark and close the liner after each use.'),
      q('Does the EU check curry leaf powder from India?', 'Curry leaves from India are on the EU list of goods with extra pesticide checks, at half of consignments. Ask your importer or border post how your powder is classed, and have the lot tested before it ships.'),
      q('How much curry leaf powder replaces fresh leaves?', 'There is no fixed figure, because aroma varies by lot. Start small and adjust by taste. Add it to warm oil for a few seconds, not to smoking oil, because it burns quickly.'),
    ],
  },
  'gurmar-powder': {
    overview: [
      'Gurmar powder is milled Gymnema sylvestre leaf, light to olive green, slightly bitter, 60–100 mesh. A pinch on the tongue dulls the taste of sugar for a short time, a simple check that the leaf is genuine. Limits for the leaf apply: at most 12% total ash and 2% acid-insoluble ash.',
    ],
    faqs: [
      q('What is gurmar powder called in English?', 'Gymnema powder or gymnema leaf powder. It is also spelled gudmar. The botanical name is Gymnema sylvestre.'),
      q('What is the difference between gurmar powder and gymnema extract?', 'Powder is whole leaf with gymnemic acids at the natural level, at least 1% in our typical specification. Extract is concentrated to a stated figure such as 25% or 75%, for labels that declare it.'),
      q('Can I make health claims for gurmar powder?', 'Not without approval. Most countries ban claims about blood sugar on foods and supplements unless they are authorised. We supply the raw material with its test report and make no health claim.'),
      q('Is gurmar powder used in tea?', 'Leaf or a coarse cut is better for tea. Fine powder clouds the cup and dulls the sweetness of whatever you eat with it.'),
    ],
  },
  'amla-powder': {
    overview: [
      'Amla powder is milled from seedless dried Indian gooseberry to 80–100 mesh. It is light brown to greyish brown with a sour, drying taste. Very pale powder may be spray-dried juice on a carrier, and gritty powder may hold milled seed. The Ayurvedic Pharmacopoeia of India allows at most 7% total ash and 2% acid-insoluble ash for the fruit.',
    ],
    faqs: [
      q('What is the difference between sun-dried and spray-dried amla powder?', 'Sun- or air-dried powder is the whole fruit flesh, milled, with its fibre. Spray-dried powder is amla juice dried on a carrier such as maltodextrin; it dissolves better but contains less fruit. Ask which one is being quoted.'),
      q('Does amla powder contain vitamin C?', 'Some, but far less than fresh fruit. A published study found about 750 mg per 100 g after sun drying, against about 6,600 mg in fresh amla, and more is lost in storage. Order on a tested figure if your label states it.'),
      q('Is amla powder for hair the same as food-grade amla powder?', 'It is the same fruit. Food grade has microbiology, heavy-metal and residue tests to food limits. Hair grade is usually milled finer, 100 mesh or more, so that it rinses out.'),
      q('Does amla powder expire?', 'Published shelf life is 12–24 months in sealed packs. It darkens and forms lumps if damp gets in. Keep it dry and use opened bags first.'),
      q('Can amla powder replace fresh amla?', 'In drinks, chutneys, sweets and hair packs, yes. It cannot replace the fruit in pickles or murabba. Start small and adjust, because the powder is concentrated.'),
    ],
  },
  'haritaki-powder': {
    overview: [
      'Haritaki powder is milled from the rind of Terminalia chebula after the stone is taken out. It is yellowish brown and strongly astringent, first bitter and then faintly sweet. The Ayurvedic Pharmacopoeia of India allows at most 5% total ash for the fruit rind. Pale, woody powder usually means the stone was milled in.',
    ],
    faqs: [
      q('What does haritaki powder taste like?', 'Astringent and bitter, with a slightly sweet aftertaste. The dry feel in the mouth comes from its tannins, at least 20% in our typical specification.'),
      q('Is haritaki powder the same as harad or harde powder?', 'Yes. Harad, harde, himej and kadukkai are Indian names for the same fruit. In the dye and leather trade it is called myrobalan powder.'),
      q('Does haritaki powder expire?', 'It keeps well when dry because of its tannins, but it still absorbs damp and can lump or mould. Agree on a retest date and keep the liner sealed.'),
      q('Can I use haritaki powder to mordant fabric?', 'Yes. Myrobalan powder is a common tannin bath for cotton before alum and natural dyes. It leaves a light, buttery yellow tone. Ask for the dye grade, which does not need food tests.'),
    ],
  },
  'bibhitaki-powder': {
    overview: [
      'Bibhitaki powder is milled from the rind of Terminalia bellirica, without the stone. It is light brown to yellowish brown, astringent and nearly without smell. It is bought mostly by companies that blend their own triphala and want to set the ratio themselves. The Ayurvedic Pharmacopoeia of India allows at most 7% total ash and 1% acid-insoluble ash.',
    ],
    faqs: [
      q('What is baheda powder?', 'Baheda, behda and bahera are Indian names for bibhitaki, so baheda powder is this product. The English name is beleric myrobalan.'),
      q('How much bibhitaki goes into triphala?', 'The usual blend is equal parts of amla, haritaki and bibhitaki. Some makers use 1 : 2 : 4 of haritaki, bibhitaki and amla. We can blend to your ratio or supply the three powders separately.'),
      q('Is the seed milled into bibhitaki powder?', 'It should not be. The formula uses the rind. Powder with the stone milled in is paler, coarser and less astringent. Ask for “seedless” on the contract.'),
    ],
  },
  'gokhru-powder': {
    overview: [
      'Gokhru powder is milled from the dried fruit of Tribulus terrestris. The fruit is woody, so the powder is pale yellowish brown and slightly fibrous, and it needs a strong mill to reach 80–100 mesh. Spines and grit are removed before milling. The Ayurvedic Pharmacopoeia of India allows up to 15% total ash and 2% acid-insoluble ash.',
    ],
    faqs: [
      q('Is gokhru powder the same as tribulus powder?', 'Yes. Gokhru, gokshura and tribulus all mean Tribulus terrestris. Check that the offer says fruit, since some tribulus powders are made from the whole plant.'),
      q('What saponin level does gokhru powder have?', 'The natural level varies with the crop and the test method. If your label needs a fixed percentage, use a standardised extract, and name the method you will test with.'),
      q('Can athletes use tribulus products?', 'That is a question for the brand and its sports authority. We supply the raw material with a test report, and buyers of sports supplements should arrange their own doping-control tests.'),
      q('Which mesh of gokhru powder should I order?', '80–100 mesh for capsules and tablets, 20–40 mesh for decoctions.'),
    ],
  },
  'reetha-powder': {
    overview: [
      'Reetha powder is milled from soapnut shells with the seeds taken out. It is cream to light brown and foams when shaken with warm water, a simple test you can do on any sample. Seed milled into the powder adds weight but no lather. The fine dust makes people sneeze, so packers use masks and closed filling.',
    ],
    faqs: [
      q('Should I buy reetha powder or whole soapnuts?', 'Powder for hair-wash mixes, shampoo bars and sachets. Whole shells for laundry bags and for makers who boil their own liquid, since shells strain out easily.'),
      q('Does reetha powder expire?', 'Published shelf life is 12–24 months. Damp is the main risk: wet powder sets hard and loses its lather. Keep the inner liner sealed.'),
      q('Is reetha powder a soap?', 'It is not soap in the chemical sense. It is a plant powder with natural saponins that foam and clean. Cosmetic labels list it by the plant name, Sapindus Mukorossi fruit powder.'),
      q('Can reetha powder be used every day on hair?', 'It cleans strongly and stings the eyes, so most brands mix it with amla and shikakai. Set the ratio with your own tests, and print an eye warning on the pack.'),
    ],
  },
  'shikakai-pods': {
    overview: [
      'Shikakai is the dried pod of a thorny climbing shrub of the forests of central and South India. Pods are flat, wrinkled and reddish brown to dark brown, narrowed between the seeds. They hold saponins that foam gently in water. Good lots are whole, dry and free of thorns, twigs and insect holes. The seeds inside do not lather, so some buyers ask for deseeded pods.',
    ],
    faqs: [
      q('What is shikakai called in English?', 'Soap pod. The botanical name is Acacia concinna, now also written Senegalia rugata. In Tamil it is seeyakkai or sigaikkai.'),
      q('What is the difference between shikakai and reetha?', 'Shikakai is a pod and lathers mildly. Reetha is a nut shell and lathers strongly. Shikakai is chosen for a softer hair wash, and the two are often blended.'),
      q('Should I buy shikakai pods or powder?', 'Pods for boiling, extraction and retail packs where the buyer wants to see the raw material. Powder for ready hair-wash mixes. Pods keep longer.'),
      q('Is shikakai a food?', 'No. In our range it is a cosmetic and hair-care raw material only. Mark retail packs for external use.'),
    ],
  },
  'shikakai-powder': {
    overview: [
      'Shikakai powder is milled from dried pods to 80 mesh or finer. It is brown with a mild, slightly sour smell, and gives a light foam in water. Seeds and fibre make a paler, coarser powder, so state whether you want deseeded pods milled. Typical moisture is at most 8%, because damp powder sets into lumps.',
    ],
    faqs: [
      q('How is shikakai powder used?', 'Mixed with water to a paste for washing hair, or blended with reetha, amla and other herbs in dry shampoo powders and bars. It is for external use only.'),
      q('Does shikakai powder expire?', 'Published shelf life is 12–24 months when it is kept sealed and dry. If it no longer foams in warm water, it is too old.'),
      q('Is shikakai powder a dye?', 'No. It leaves a slight brown tint in the paste but does not colour hair. For colour, use henna or indigo.'),
      q('Which mesh of shikakai powder is best?', '80–100 mesh is common. Finer powder, 150 mesh or more, rinses out more easily and suits retail hair packs.'),
      q('Can you blend shikakai with amla and reetha?', 'Yes. We sell the three alone or blended to your ratio. See the page for amla, reetha and shikakai powders.'),
    ],
  },
  'pomegranate-peel-powder': {
    overview: [
      'Pomegranate peel powder is milled from dried rind to 60–100 mesh. It is yellowish to light brown and very astringent, because the rind is rich in tannins. A dark brown shade can mean slow drying or mould, so look at the mould count with the colour. Dyers can use a coarse grade; cosmetic makers need a fine one.',
    ],
    faqs: [
      q('Is pomegranate peel powder the same as pomegranate powder?', 'No. Pomegranate powder is dried juice, or anardana, the ground sour seed. Peel powder is bitter and drying and is used for dyes, skin care and herbal products.'),
      q('Can pomegranate peel powder dye fabric?', 'Yes. With alum it gives yellow to gold, and with iron olive to grey. It also adds tannin to cotton, which helps other plant dyes hold.'),
      q('Is pomegranate peel powder used on skin?', 'Cosmetic makers add it to masks, scrubs and soaps. It can stain light cloth and feels drying at high levels, so test your recipe first.'),
      q('Can pomegranate peel powder be used in food?', 'Rules differ by country and it is not a common food ingredient. If you plan food or supplement use, check with your authority and ask us for food-grade tests before you order.'),
    ],
  },
  'jamun-seed-powder': {
    overview: [
      'Jamun seed powder is milled from washed, dried seeds of the jamun fruit. It is pinkish to dark brown with an astringent, faintly sour taste. Seed with fruit pulp left on it gives a sticky, darker powder that lumps, so clean seed decides quality. The Ayurvedic Pharmacopoeia of India allows at most 5% total ash and 1% acid-insoluble ash for the seed.',
    ],
    faqs: [
      q('What is jamun seed powder called in English?', 'Java plum seed powder or black plum seed powder. In Hindi it is jamun guthli powder. The botanical name is Syzygium cumini.'),
      q('Is jamun seed powder the same as jamun powder?', 'Not always. Jamun powder may mean dried fruit pulp, which is purple and sweet-sour. Seed powder is brown and astringent. Check the plant part on the offer.'),
      q('Can I make blood-sugar claims for jamun seed powder?', 'Not without approval in your country. We sell it as a plant raw material with a test report and make no health claim.'),
      q('How should jamun seed powder be stored?', 'Sealed, cool and dry, at under 10% moisture. Milled seed goes stale sooner than whole seed, so order powder for near-term use.'),
    ],
  },
  // ── Seeds and kernels (batch 8) ──
  'mucuna-seeds': {
    overview: [
      'Kaunch beej is the seed of the velvet bean, a climbing legume grown across central and southern India. The seed is oval and flattened, 10–15 mm long, and comes in black, grey-brown, white and mottled types; buyers who extract L-DOPA usually ask for the black or grey-brown kind. The pod is covered in stinging hairs, so seed is threshed and cleaned before it is bagged. The Indian pharmacopoeia allows at most 1% foreign matter, 5% total ash and 1% acid-insoluble ash, and at least 3% fixed oil.',
    ],
    faqs: [
      q('How much L-DOPA does kaunch seed contain?', 'Natural seed runs about 3–6% L-DOPA, and we ship against a minimum of 4% when you ask for it. Anything above that is an extract, not a seed. The figure moves with variety, soil and crop year, so test the lot you buy.'),
      q('Which colour of mucuna seed should I order?', 'Black and grey-brown seed is the usual choice for extraction and for churna. White seed is sold mostly in India for traditional use. Tell us the colour and the L-DOPA figure you need and we quote against both.'),
      q('Is Mucuna pruriens allowed in food supplements?', 'Not everywhere. Malaysia told makers to take Mucuna pruriens out of natural products and health supplements, with a deadline of 30 June 2026, because of the levodopa it contains. Other markets treat it as a herbal raw material. Check your own rules before you order.'),
      q('Do the itching hairs come with the seed?', 'No. The hairs are on the pod, not the seed. Lots are threshed, winnowed and cleaned, so cleaned seed does not itch. Ask for a sample if your staff handle it by hand.'),
      q('Can you supply kaunch beej powder?', 'Yes. We mill the deseeded kernel to 60–100 mesh. Whole seed keeps far longer, so order powder for near-term use.'),
    ],
  },
  'malkangni-seeds': {
    overview: [
      'Malkangni, also called jyotishmati, is the seed of Celastrus paniculatus, a woody climber of the dry forests of central India. The seeds are small, angular and reddish brown, each wrapped in an orange-red aril, and they are very oily: the Indian pharmacopoeia asks for at least 45% fixed oil, with at most 2% foreign matter, 6% total ash and 1.5% acid-insoluble ash. Nearly all of the trade goes to oil pressing and to Ayurvedic preparations, not to food.',
    ],
    faqs: [
      q('Is malkangni seed the same as jyotishmati?', 'Yes. Jyotishmati is the Sanskrit name for Celastrus paniculatus, and malkangni is the Hindi trade name. Both appear on invoices; we put the botanical name on every document.'),
      q('Why is the oil content so high?', 'The seed is pressed for malkangni oil, so varieties and grades are chosen for oil. Lots below about 45% oil are usually old or badly dried, and they also smell rancid.'),
      q('Should the aril be removed?', 'For oil pressing it does not matter. For powder and for display lots, ask for deseeded, cleaned seed without the orange coat, and we sieve it out.'),
      q('Is malkangni seed edible?', 'It is used in Ayurvedic preparations after processing, not as a food seed. We supply it as a plant raw material with a test report and make no health claim.'),
    ],
  },
  'nirmali-seeds': {
    overview: [
      'Nirmali, or kataka, is the seed of Strychnos potatorum, the clearing-nut tree of central and southern India. The seeds are round and flattened, 8–12 mm across, pale grey to fawn, with a silky surface and a horny inside. They are the traditional way of clearing muddy water: rubbing a seed round the inside of a pot makes the silt settle. The Indian pharmacopoeia sets unusually low limits, 2% total ash and 0.5% acid-insoluble ash, so clean, well-dried seed is easy to tell apart from a dirty lot.',
    ],
    faqs: [
      q('Is nirmali the same plant as nux vomica?', 'No. Both are Strychnos species, but nux vomica is Strychnos nux-vomica, which contains strychnine and is a controlled poison in most countries. Nirmali is Strychnos potatorum and does not. Always put the botanical name on the order, because the Hindi names are close.'),
      q('How is the clearing nut used?', 'The seed is rubbed on the inside of the water vessel, or ground and stirred in; the plant matter in it makes clay particles clump and settle. Research buyers and water-treatment projects are the usual customers.'),
      q('What should I check on arrival?', 'Whole, unbroken seeds without insect holes, a pale grey colour rather than dark brown, and total ash under 2%. A dark, dull lot has usually been stored damp.'),
      q('Do you supply nirmali powder?', 'Yes, milled to order. Whole seed keeps much better, so most buyers take seed and mill it themselves.'),
    ],
  },
  'chironji-seeds': {
    overview: [
      'Chironji, or charoli, is the kernel inside the stone of Buchanania cochinchinensis, a forest tree of central India. The kernels are small, flat and lens-shaped, about 5 mm across, pale brown to cream, and taste faintly of almond. They are collected from the forest, the hard stone is cracked, and the kernels are graded by size and colour. Because they are oily, they go rancid faster than most nuts: we ship at under 6% moisture and advise cool storage. The Indian pharmacopoeia allows at most 2% foreign matter, 4% total ash and 0.5% acid-insoluble ash.',
    ],
    faqs: [
      q('Why is chironji so expensive?', 'It is collected from forest trees, not farmed, and each stone holds one small kernel that has to be cracked out. Supply follows the forest crop, so prices move with the season. We quote against the lot we can actually ship.'),
      q('How do I spot adulterated charoli?', 'The common substitute is a broken or shaved piece of another kernel. Real charoli is a flat lens, pale and uniform, with a soft almond smell. Ask for a counted sample: a fixed number of kernels per 10 g is the simplest check.'),
      q('What grades are there?', 'Lots are sorted by size and by how many are broken. A premium grade is whole, uniform and pale, with under 5% broken kernels; cheaper grades carry more small and broken pieces, which suit grinding into sweets.'),
      q('How long does chironji keep?', 'About 6–12 months sealed, cool and dry. The oil turns, and a rancid smell is the first sign. Buy to a schedule rather than holding stock.'),
    ],
  },
  'ambrette-seeds': {
    overview: [
      'Ambrette, or musk mallow, is Abelmoschus moschatus, a relative of okra grown for its scented seed. The seeds are kidney-shaped, 3–4 mm long, grey-brown with fine ridged lines, and smell of musk when crushed. Perfumers buy them for ambrette seed oil and absolute; Ayurvedic makers buy them as lata kasturi. India gives the seed its own customs line, 1211 90 11. Oil yield depends on how long the seed has been stored, so perfumery buyers usually ask for the crop year.',
    ],
    faqs: [
      q('What is ambrette seed used for?', 'Mostly perfumery: the seed is steam-distilled or extracted for a musk-like note used in fine fragrance. It is also used in Ayurvedic preparations and, in small amounts, as a flavouring. We supply the seed, not the oil.'),
      q('Does the smell get stronger with storage?', 'Perfumers say the musk note develops as the seed ages, which is why crop year is asked for. We state the crop year on the offer and can hold older stock when it is available.'),
      q('Is it the same as okra seed?', 'No, although the plants are close relatives. Ambrette is Abelmoschus moschatus; okra is Abelmoschus esculentus. Put the botanical name on the order.'),
      q('What is lata kasturi?', 'The Ayurvedic name for the same seed, from the Sanskrit for musk. Invoices may carry either name; we add the botanical name so customs and your lab agree.'),
    ],
  },
  'gymnema-seeds': {
    overview: [
      'These are the seeds of Gymnema sylvestre, the plant whose leaves are sold as gurmar. The seeds are flat, winged and brown, carried in a slender follicle, and they are bought mostly for nursery planting and for research, not for extraction: the gymnemic acids sit in the leaf. Lots are cleaned of wing and chaff and tested for germination when they are sold for sowing. For the active material, see our gurmar leaves and gymnema extract.',
    ],
    faqs: [
      q('Do gymnema seeds contain gymnemic acids?', 'Not in any useful amount. The gymnemic acids are in the leaf. Buyers who want the actives should order gurmar leaves or a gymnema extract standardised to 25% or 75%.'),
      q('Are the seeds viable for planting?', 'Fresh seed germinates well, and viability falls off within a year. We state the crop year and can have germination tested before shipment when the seed is for sowing.'),
      q('How are the seeds cleaned?', 'The papery wing and the silky floss are winnowed off, and the seed is sieved and graded. Ask for deswinged seed if you plan to sow it with a machine.'),
      q('Can you supply seed and leaf together?', 'Yes, on one order and in one container. Many nursery and extract buyers take leaf for production and a small lot of seed for their own planting.'),
    ],
  },
  'cassia-tora-seeds': {
    overview: [
      'Cassia tora, now named Senna tora, is a wild legume that grows as a weed across India. Its seeds are small, rhomboid and glossy brown, and nearly all of the trade goes two ways: roasted as a coffee substitute and tea, or dehulled and milled into cassia gum. The gum is made from the endosperm, and the international food-additive monograph for it asks for raw material with less than 0.05% Senna occidentalis seed mixed in, because that species is the harmful one. We clean lots to that standard and state it on the certificate.',
    ],
    faqs: [
      q('What is cassia gum made from?', 'The endosperm of cassia tora or cassia obtusifolia seed. The husk and germ are taken off, and the endosperm is milled into a galactomannan gum with a mannose-to-galactose ratio of about 5 to 1, sold as food additive INS 427.'),
      q('Are the anthraquinones in cassia seed a problem?', 'In the raw seed, yes: it carries a high level. Purified semi-refined cassia gum has to come down to 0.5 mg/kg or less, and the European food authority judged only gum at that level safe for cats and dogs at up to 1.5% of the feed. Raw seed is sold for roasting and for gum processing, not as a feed ingredient.'),
      q('Is roasted cassia tora the same as coffee?', 'No. Roasted and ground cassia tora seed is a caffeine-free coffee substitute, sold in Korea and Japan as a tea as well. It must be labelled for what it is.'),
      q('How clean are the lots?', 'Machine-cleaned to at least 98% purity, with split and immature seed under 2%, and sorted so that Senna occidentalis stays under 0.05%. Send your own limit and we work to it.'),
    ],
  },
  'red-gunja-seeds': {
    overview: [
      'Gunja, or rati, is the seed of Abrus precatorius: a bright scarlet bead with one black eye, about 6 mm long and remarkably even in weight, which is why jewellers once used it as a weight standard. The seeds are sold for crafts and jewellery, for display, and for Ayurvedic preparations made only after the traditional purification. The raw seed is toxic if it is chewed or swallowed, so it is never sold as food, and every pack carries that warning.',
    ],
    faqs: [
      q('Are gunja seeds safe to handle?', 'Handling whole, unbroken seed is the normal trade practice; the danger is in chewing or swallowing a broken seed. Lots are supplied for craft, display and purified Ayurvedic use only, with a written warning, and never for food.'),
      q('Can gunja seeds be imported into my country?', 'That depends on your own rules: some countries restrict Abrus precatorius seed and some restrict seed jewellery at the border. Check with your customs authority before you order, and tell us the use you will declare.'),
      q('Why are they used as a weight?', 'The seeds are unusually uniform, about 0.12 g each, so Indian goldsmiths used the rati as a unit. Collectors and craft buyers still ask for seed sorted to one size.'),
      q('Do you supply the black-and-white type?', 'Red with a black eye is the usual grade. White and black seed exist but are far rarer; tell us which you need and we say what can be sourced.'),
    ],
  },
  'neem-seeds': {
    overview: [
      'Neem seed is collected from the fallen fruit of Azadirachta indica between May and July. The pulp is washed off, the seed is dried, and the kernel inside the shell carries the oil: about 35–45% of the kernel, with azadirachtin as the active that farm-input buyers test for. Lots are graded by kernel content and by how dry they are, because damp neem seed heats up and loses azadirachtin fast. The shell, the cake and the leaf all have their own customs lines, so say which part you want.',
    ],
    faqs: [
      q('What is the azadirachtin content?', 'It varies widely with the crop and with how quickly the seed was dried, so we test it per lot rather than quote one figure. Buyers making farm inputs usually set a minimum in ppm on the contract.'),
      q('Should I buy seed or kernel?', 'Kernel if you are pressing oil: it saves freight and gives a higher yield. Whole seed is cheaper and keeps better, and it suits buyers who decorticate themselves.'),
      q('How fresh does neem seed need to be?', 'Very. Azadirachtin breaks down in heat and damp, so we ship new-crop seed at under 8% moisture and advise use within 6–9 months. Old seed presses to oil but tests low on the active.'),
      q('Is neem seed for food use?', 'No. It is an oil seed for oil, cake and farm inputs. Neem leaf and leaf powder are the lines sold for herbal and cosmetic use.'),
    ],
  },
  'karanj-seeds': {
    overview: [
      'Karanj, or pongamia, is Millettia pinnata, a hardy tree planted along roads, canals and field edges across India. The flat brown pod holds one kidney-shaped seed with 27–35% oil, which is pressed for karanja oil and biodiesel, and the cake is used as a farm input. The Indian pharmacopoeia allows at most 1% foreign matter, 3% total ash and only 0.1% acid-insoluble ash, so the seed must be clean of soil. It is not a food seed.',
    ],
    faqs: [
      q('Is karanj the same as pongamia?', 'Yes. The botanical name has changed from Pongamia pinnata to Millettia pinnata, and both appear in trade papers. We put both on the documents so your lab and your customs broker agree.'),
      q('What oil yield should I expect?', 'About 27–35% of the seed by weight, and more from decorticated kernel. The exact figure depends on the tree, the crop and how dry the seed is, so we state it per lot.'),
      q('What is the cake used for?', 'Karanja cake is used as an organic soil amendment and a pest deterrent. It is not a feed ingredient, because of the karanjin it contains.'),
      q('Do you supply seed or kernel?', 'Both. Kernel saves freight for oil millers; whole seed stores better and costs less. Tell us your press and we advise which suits it.'),
    ],
  },
  'mahua-seeds': {
    overview: [
      'Mahua seed comes from the fruit of Madhuca longifolia, a forest tree of central and eastern India that is central to tribal collection income. The fruit is gathered in summer, the pulp removed, and the seed dried; the kernel inside carries 35–45% fat, which is pressed into mahua or illipe butter for soaps, candles and, after refining, for food use in some markets. Lots are graded by kernel content, and damp seed moulds quickly, so new-crop material is shipped within the season.',
    ],
    faqs: [
      q('Is mahua fat edible?', 'In India refined mahua fat has food uses, and elsewhere it is mostly a soap, candle and cosmetic fat. We supply the seed and the kernel; what the fat may be used for is set by the rules of your own market.'),
      q('What is the difference between mahua seed and mahua flower?', 'They are different goods with different customs lines. The dried flower is a sugar-rich product used for food and distilling; the seed is an oil seed. Say which you want on the enquiry.'),
      q('How is the kernel content checked?', 'By cracking a counted sample and weighing the kernels. Good lots give at least 70% kernel. Low kernel content usually means immature or insect-damaged fruit.'),
      q('How long will mahua seed keep?', 'About 6–9 months in cool, dry storage. The fat turns and the seed moulds if the moisture goes above about 9%, so it is bought close to the crop.'),
    ],
  },
  'sal-seeds': {
    overview: [
      'Sal seed is the winged fruit of Shorea robusta, the main timber tree of the forests of central and eastern India, and it is collected by forest communities in May and June. The kernel holds 15–20% of a hard fat, sal fat, which is one of the permitted cocoa-butter equivalents in several markets, and the de-oiled cake has its own Indian customs line. Lots are dewinged, dried and graded; wet seed heats in the bag and the fat turns, so drying in the first days decides the quality.',
    ],
    faqs: [
      q('What is sal fat used for?', 'Mainly as a cocoa-butter equivalent in chocolate and confectionery where local rules allow it, and in cosmetics. We supply the seed and kernel; the refined fat is made by the crushers.'),
      q('How is sal seed graded?', 'By kernel content, moisture and how much wing and shell is left. Buyers usually set a minimum fat figure on the kernel and a maximum moisture on the seed.'),
      q('Is sal seed collected from the wild?', 'Yes. It is minor forest produce, gathered by village collectors and bought through the state collection agencies. We buy through those channels and can show where a lot came from.'),
      q('Do you supply sal de-oiled cake?', 'That is a separate feed and fertiliser line with its own customs code. Ask for it by name and we quote it alongside the seed.'),
    ],
  },
  'kusum-seeds': {
    overview: [
      'Kusum, Schleichera oleosa, is the lac-host tree whose seed is also pressed for macassar or kusum oil. The fruit is collected in summer, the pulp removed, and the kernel dried; it carries roughly 30–40% oil, used for hair oil, soap and lamp oil, and the cake goes to farm use. The same tree carries the kusmi lac crop, which is why the best seedlac grades are named after it. Kusum seed is a forest-collected item, so supply follows the season.',
    ],
    faqs: [
      q('What is kusum oil used for?', 'Hair oil, soap and lighting, and in some places as a lubricant. It is also known as macassar oil. We supply the seed and kernel; pressing is done by the oil mills.'),
      q('Is kusum seed connected to shellac?', 'Yes, through the tree. Kusmi lac, the best seedlac grade, is grown on kusum trees; Golden Kusmi seedlac takes its name from them. The seed and the lac are separate crops from the same forest.'),
      q('How much kernel is in the seed?', 'Roughly half by weight, depending on the crop. We crack and weigh a counted sample before the offer and state the figure on it.'),
      q('Is kusum seed for food?', 'No. It is an oil seed for technical and cosmetic oils, not a food item.'),
    ],
  },
  'undi-seeds': {
    overview: [
      'Undi, also called punnai or tamanu, is the seed of Calophyllum inophyllum, a coastal tree of western and southern India. The round fruit is gathered under the tree, dried for weeks until the kernel shrinks away from the shell, and cracked; the kernel holds 50–65% of a thick green oil that cosmetic makers know as tamanu. Drying is the whole of the quality: kernels dried slowly in shade give the dark green oil buyers expect, while fresh or sun-blasted kernels give a pale, thin oil.',
    ],
    faqs: [
      q('Is undi the same as tamanu?', 'Yes. Tamanu is the Polynesian name, undi and punnai the Indian ones, and the plant is Calophyllum inophyllum in every case. We put the botanical name on the documents.'),
      q('Why does the drying method matter?', 'Slow shade drying for several weeks is what develops the dark green, resinous oil used in skin care. Kernels that are pressed too fresh give a pale oil with a different profile, and cosmetic buyers reject them.'),
      q('What oil content should I expect?', 'Between 50% and 65% of the kernel, which is high for any seed. The figure depends on how far the kernel has dried, so we state moisture and oil per lot.'),
      q('Is the oil edible?', 'No. Tamanu oil is a cosmetic and traditional topical oil, not a food oil. The seed is sold for pressing on that basis.'),
    ],
  },
  // ── Gums, resins and lac (batch 8) ──
  'guggul-resin': {
    overview: [
      'Guggul is the oleo-gum-resin tapped from Commiphora wightii, a thorny desert shrub of Gujarat and Rajasthan. The resin comes out as pale yellow to brown nodules that soften in the hand and smell balsamic. The Indian pharmacopoeia allows up to 4% foreign matter, 5% total ash and 1% acid-insoluble ash, and asks for at least 1% volatile oil, 27% alcohol-soluble and 53% water-soluble extractive. The species is now listed in CITES Appendix II, which changes the paperwork for every shipment.',
    ],
    faqs: [
      q('Does guggul need a CITES permit?', 'Yes, since 5 March 2026. Commiphora wightii was added to CITES Appendix II at the 2025 conference with annotation 19, which covers the resin, its extracts and the powder. Finished products packaged and ready for retail sale, such as tablets, capsules, cosmetics and incense sticks, are outside the listing. We ship only with an export permit and proof of a legal source, so quote and delivery dates follow the permit.'),
      q('Why is guggul so scarce?', 'The plant is slow growing and has been over-tapped; the conservation assessment lists it as critically endangered, which is what led to the CITES listing. Supply now comes from documented plantings and managed tapping, and it is limited.'),
      q('What is the difference between guggul and gum guggul extract?', 'The resin is the raw exudate. Guggul extract is concentrated, usually standardised to guggulsterones. Both are inside the CITES annotation, so both need the permit; only finished retail packs are exempt.'),
      q('Is salai guggul the same thing?', 'No. Salai guggul is the resin of Boswellia serrata, a different tree, sold as Indian frankincense. The Hindi names are close, so we put the botanical name on every document.'),
      q('How should guggul be stored?', 'Cool and sealed. The resin softens and sticks together in heat, and the volatile oil escapes in open air. We pack it in lined drums and advise storage under 25 °C.'),
    ],
  },
  'boswellia-resin': {
    overview: [
      'Salai guggul is the resin of Boswellia serrata, tapped from trees in the dry forests of Madhya Pradesh, Chhattisgarh and Odisha. It dries into pale yellow to amber tears that smell of pine and lemon and burn with a clean smoke. The Indian pharmacopoeia allows up to 5% foreign matter, 10% total ash and 8% acid-insoluble ash, and asks for at least 45% alcohol-soluble extractive. Grading is by size and colour: big, pale, clean tears go to incense and to extraction, while the smaller and darker siftings go to powder.',
    ],
    faqs: [
      q('Is Indian frankincense the same as Arabian frankincense?', 'No. Indian frankincense is Boswellia serrata; the Arabian and African kinds are Boswellia sacra, carterii and papyrifera. The resins smell different and the boswellic acid profiles differ. We supply Boswellia serrata and name it on the certificate.'),
      q('What boswellic acid content can you quote?', 'The raw resin is not sold to a percentage; it is tested on request, and buyers who need a figure order a standardised extract at 65% or 85% boswellic acids. We can supply both from the same lot of resin.'),
      q('Why is acid-insoluble ash allowed up to 8%?', 'Because the resin is scraped off bark and dries with sand and bark in it. Hand sorting takes most of it out, and the pharmacopoeia limit reflects what a clean, honest lot still carries.'),
      q('Which grade goes into incense?', 'The larger, paler tears. Extract makers often prefer the mid grades, which cost less and dissolve just as well. Send a photograph of the grade you buy now and we match it.'),
      q('Is boswellia resin collected from the wild?', 'Yes, by tapping trees in state forests through the collection agencies. We buy through those channels and can show the chain for a lot.'),
    ],
  },
  'gum-arabic': {
    overview: [
      'Gum arabic is the dried exudate of Senegalia senegal, and in the seyal grade of Vachellia seyal, tapped from trees in the African gum belt and cleaned and graded in India for export. The international food-additive monograph, INS 414, sets the limits buyers test against: loss on drying at most 15% for granular gum and 10% for spray-dried, total ash at most 4%, acid-insoluble ash at most 0.5%, acid-insoluble matter at most 1%, lead at most 2 mg/kg, and Salmonella and E. coli negative. It is fully water soluble, which is what sets it apart from the other gums.',
    ],
    faqs: [
      q('Where does your gum arabic come from?', 'The trees grow in the African gum belt, so the raw gum is imported; cleaning, sorting, kibbling and spray drying are done in India. We state the country of origin on every offer and on the certificate of origin, and we do not describe the gum as Indian-grown.'),
      q('What is the difference between hashab and talha gum?', 'Hashab is Senegalia senegal, the premium grade: paler, better in emulsions and higher in viscosity. Talha or seyal gum is Vachellia seyal, darker and cheaper, used where emulsifying power matters less. Both are allowed under INS 414; say which you need.'),
      q('Granular, kibbled or spray-dried?', 'Granular and kibbled gum costs less and suits buyers who dissolve it themselves. Spray-dried powder dissolves instantly, carries a tighter moisture limit at 10%, and suits beverage and encapsulation lines.'),
      q('Do you test for microbiology?', 'Yes. The monograph asks for Salmonella negative in 25 g and E. coli negative in 1 g, and we ship a certificate of analysis showing both for every lot.'),
      q('Is gum arabic a fibre?', 'It is a soluble dietary fibre as well as an additive, and many markets allow a fibre declaration. The claim you may make is set by your own labelling rules, not by us.'),
    ],
  },
  'tragacanth-gum': {
    overview: [
      'Gum tragacanth is the exudate of Astragalus species, shrubs of the dry highlands of Iran and Turkey, so the raw gum is imported and graded in India. It comes as curved white ribbons, flakes or powder and swells in water into a stiff paste rather than dissolving. The food-additive monograph INS 413 allows loss on drying up to 16%, sulphated ash up to 4%, acid-insoluble ash up to 0.5% and acid-insoluble matter up to 2%. Ribbon grades are sorted by whiteness, and the whitest fetch the most.',
    ],
    faqs: [
      q('Is tragacanth grown in India?', 'No. The Astragalus shrubs that yield it grow in Iran, Turkey and nearby highlands, so the gum is imported, then cleaned, sorted and milled in India. We state the origin on the documents.'),
      q('What is the difference between ribbon and flake tragacanth?', 'Ribbon is the gum as it dried on the plant, in curved strips, graded by whiteness; it is the grade confectioners and artists ask for. Flake is broken and less uniform and costs less. Powder is milled from either.'),
      q('Why is tragacanth used instead of gum arabic?', 'It thickens and suspends at very low doses and holds an acid mixture, which gum arabic does not. Sugar paste, artist pigments, pharmaceutical suspensions and leather dressing are the usual uses.'),
      q('How much does it swell?', 'It takes up many times its weight in water into a gel-like paste rather than a solution. Viscosity depends on grade, concentration and standing time, so send your target and we match a grade to it.'),
    ],
  },
  'karaya-gum': {
    overview: [
      'Gum karaya, also called Indian tragacanth, is tapped from Sterculia urens, a soft-wooded tree of the dry forests of Andhra Pradesh, Telangana, Madhya Pradesh and Gujarat. It dries into irregular, pale to pinkish tears with a faint vinegar smell: the gum carries acetyl groups, and the food-additive monograph INS 416 asks for at least 14% volatile acid as acetic acid, with loss on drying up to 20%, total ash up to 8%, acid-insoluble ash up to 1% and acid-insoluble matter up to 3%. Indian export policy requires registration with SHEFEXIL or TRIFED before shipment.',
    ],
    faqs: [
      q('Why does karaya gum smell of vinegar?', 'Because it is an acetylated gum: it slowly releases acetic acid. A faint vinegar smell is normal and is in fact part of the identity test. A strong, sour smell means the gum has been stored damp.'),
      q('Does karaya gum need an export registration?', 'Yes. Gum karaya under Indian customs line 1301 90 16 is free to export but only after registration with TRIFED or the Shellac and Forest Products Export Promotion Council. We hold the registration and the paperwork goes with the shipment.'),
      q('What is karaya gum used for?', 'Ostomy and wound-care adhesives, denture fixatives, bulk laxatives, and as a thickener and stabiliser in food. The pharmaceutical grades carry tighter microbiology than the food ones.'),
      q('How is it graded?', 'By colour and by how much bark and sand it carries. The palest, cleanest tears go to pharmaceutical use; darker lots are milled for industrial thickening. Send your spec and we quote the grade that meets it.'),
      q('Is karaya the same as tragacanth?', 'No, although it is called Indian tragacanth. Karaya is Sterculia urens from India; tragacanth is Astragalus from Iran and Turkey. They have different customs lines, 1301 90 16 and 1301 90 17.'),
    ],
  },
  'myrrh-resin': {
    overview: [
      'Myrrh is the oleo-gum-resin of Commiphora myrrha, from the dry country of the Horn of Africa and Arabia; the raw resin is imported and cleaned and graded in India. It comes as reddish-brown, waxy tears that are bitter to taste and smell warm and balsamic. Buyers grade it by colour, by how much bark and sand it carries and by the volatile oil, which is tested on request. Most of the trade goes to incense, perfumery, oral-care preparations and Unani and Ayurvedic makers.',
    ],
    faqs: [
      q('Is myrrh produced in India?', 'No. The Commiphora myrrha trees grow in Somalia, Ethiopia and Arabia, so the resin is imported and then cleaned, sorted and milled here. The origin is on the certificate of origin and on the offer.'),
      q('What is the difference between myrrh and guggul?', 'Both are Commiphora resins, but guggul is Commiphora wightii from India and is now CITES-listed, while myrrh is Commiphora myrrha from Africa and is not. The names and even the look are close, so the botanical name goes on every document.'),
      q('How is myrrh graded?', 'By tear size, colour and cleanliness. Large, clean, reddish tears go to perfumery and incense; siftings and dust go to powder and extraction. Send a sample of the grade you use and we match it.'),
      q('Do you supply myrrh powder?', 'Yes, milled to order. Powder loses volatile oil faster than tears, so we mill close to shipment and pack in lined drums.'),
    ],
  },
  'dammar-resin': {
    overview: [
      'Dammar is the resin of Shorea and other trees of the Dipterocarpaceae, collected in India and South-East Asia. It comes as brittle, water-white to pale yellow lumps that dissolve in turpentine and in other solvents but not in water. Painters use it for varnish, because it stays pale and can be removed again; it is also used in incense, in batik work, and as a glaze and a binder. Grading is by colour and clarity: the palest lumps, free of bark and dust, are the varnish grades.',
    ],
    faqs: [
      q('Which dammar grade do picture restorers buy?', 'The palest, clearest lumps, picked by hand and free of bark, usually sold as dammar batu. Darker and cloudier lots make a yellow varnish and go to industrial uses. Tell us the use and we sort to it.'),
      q('Is dammar soluble in water?', 'No. It dissolves in turpentine, white spirit and similar solvents, not in water. That is what separates it from the water-soluble gums such as arabic and karaya.'),
      q('How should dammar be stored?', 'Cool and dry, out of sunlight. Warm storage makes the lumps cake together and slowly yellows them, which matters for varnish buyers.'),
      q('Do you supply powdered dammar?', 'Yes. Powder dissolves faster but picks up moisture and cakes, so it is milled to order and packed in lined drums.'),
    ],
  },
  'benzoin-resin': {
    overview: [
      'Benzoin, or loban, is the balsamic resin of Styrax trees: Styrax benzoin gives Sumatra benzoin and Styrax tonkinensis gives Siam benzoin. The raw resin is imported and cleaned and graded in India. Sumatra benzoin comes as grey-brown blocks with milky tears set in them and smells of cinnamon and vanilla; Siam benzoin comes as separate pale tears and is sweeter. Both go to incense, perfumery, and compound tinctures. Buyers specify the type by name, because the two are not interchangeable in a fragrance.',
    ],
    faqs: [
      q('Siam or Sumatra benzoin: which do I need?', 'Siam benzoin, from Styrax tonkinensis, is sweeter and vanilla-like and is the usual perfumery choice. Sumatra benzoin, from Styrax benzoin, is more cinnamic and is used in incense, loban and tinctures. Say which on the order, because they price differently.'),
      q('Is benzoin produced in India?', 'No. The trees grow in Sumatra, Laos, Thailand and Vietnam, so the resin is imported and then cleaned and graded here. The origin is stated on the documents.'),
      q('What is loban?', 'The Indian name for benzoin burned as incense, usually the Sumatra type in block or piece form. Some sellers also call frankincense loban, so we always add the botanical name.'),
      q('Does benzoin cause skin reactions?', 'Benzoin and compound benzoin tincture are known contact allergens for some people, and the EU fragrance rules require certain benzoin extracts to be declared on a cosmetic label. Check your own cosmetic rules before formulating.'),
    ],
  },
  'seedlac-shellac': {
    overview: [
      'Lac is the resin secreted by the insect Kerria lacca on host trees, mostly in Jharkhand, Chhattisgarh and West Bengal. Sticklac scraped from the branches is washed and sieved into seedlac, and seedlac is made into shellac by heat, by hot solvent or by bleaching. The Indian standards set the grades: IS 15 names seedlac Special or Golden Kusmi, A, B, C and D, with hot-alcohol insolubles from 2% to 5%; IS 16 Part 2 names four shellac types with insolubles from 0.2% to 0.6%, colour index limits by grade, no rosin and no orpiment. Export needs a SHEFEXIL registration and quality certificate.',
    ],
    faqs: [
      q('What is the difference between seedlac and shellac?', 'Seedlac is the washed, sieved granule, still carrying wax and some colour. Shellac is seedlac refined by heat, by hot solvent or by bleaching into flakes or powder, with far less insoluble matter. De-waxed and decolourised grades come only from the solvent route.'),
      q('Which grade is food grade?', 'De-waxed, bleached grades are the ones used for confectionery and tablet coating, sold as additive INS 904. Ask for the grade by its IS 16 type and we send the matching certificate.'),
      q('Does lac export need a certificate?', 'Yes. Indian export policy lists shellac and all forms of lac as free to export only after registration with TRIFED or the Shellac and Forest Products Export Promotion Council, and with a quality certificate from that council. Both go with the shipment.'),
      q('What is kusmi lac?', 'Lac grown on kusum trees, which gives the palest and best seedlac; the top grade is called Golden Kusmi. Bysacki lac, grown on other hosts, is darker and cheaper. The grade names on the contract follow IS 15.'),
      q('How long does shellac keep?', 'Seedlac keeps about a year and shellac about one to two years, because both slowly polymerise and then stop dissolving properly. We ship fresh lots and date them, and advise cool storage.'),
    ],
  },
  'gum-ghatti': {
    overview: [
      'Gum ghatti, known in the additive lists as Indian gum, is the exudate of Anogeissus latifolia, a common forest tree of central and southern India. It dries into rounded, pale to amber tears and gives a cloudy solution with a strong emulsifying power that rivals gum arabic at lower dose. The food-additive monograph INS 220 allows loss on drying up to 14%, total ash up to 6% and acid-insoluble ash up to 1.75%. It is used for beverage emulsions, waxes and as a binder.',
    ],
    faqs: [
      q('How does gum ghatti compare with gum arabic?', 'It emulsifies strongly at a lower dose, which is why beverage makers use it, but it gives a cloudier solution and a more variable viscosity. Many buyers blend the two. Send your application and we suggest the grade.'),
      q('Is gum ghatti Indian?', 'Yes. Anogeissus latifolia grows across the Indian forests, and the additive lists call it Indian gum for that reason. It is tapped and collected locally, then cleaned and graded.'),
      q('Does it have an ADI?', 'The joint food additive committee did not allocate a numerical acceptable daily intake for gum ghatti, which it does for gums it considers of no toxicological concern at use levels. Follow your own market rules for permitted foods and levels.'),
      q('What forms do you supply?', 'Tears for buyers who dissolve and filter themselves, and milled powder in the mesh you order. Powder picks up moisture, so it is packed in lined drums.'),
    ],
  },
  // ── Botanical extracts (batch 8) ──
  'ashwagandha-extract': {
    overview: [
      'Ashwagandha extract is made from the dried root of Withania somnifera, extracted with water or with a water and ethanol mixture, concentrated and dried on a carrier. Grades are sold by withanolide content measured by HPLC, usually 1.5%, 2.5% or 5%, and water-only extracts are chosen by buyers who want no solvent declaration. Since April 2026 India allows only root and root extract in health supplements and nutraceuticals, so every lot we ship is root-based and says so on the certificate.',
    ],
    faqs: [
      q('Is your ashwagandha extract made from root or from leaf?', 'Root only. The Indian food authority and the Ministry of Ayush told makers in April 2026 to use root and root extract in health supplements, nutraceuticals and foods for special dietary use. An identity test can confirm that no leaf or stem went in.'),
      q('Which withanolide level should I order?', 'Match it to your label. 2.5% withanolides by HPLC is the common supplement grade; 5% is used where the serving is small. If your label makes no withanolide claim, a 1.5% or a ratio extract costs less.'),
      q('Is ashwagandha allowed in every market?', 'No. Denmark does not allow it in food supplements, and some other countries set a maximum daily amount. The Netherlands withdrew a draft restriction in December 2026. Check with your own authority before you order.'),
      q('Water extract or hydro-alcoholic?', 'Water extraction keeps the profile closer to the traditional decoction and avoids a solvent declaration. A water and ethanol mixture pulls more withanolides, so higher percentages usually come that way. The solvent used is written on the certificate of analysis.'),
      q('Can you supply a standardised extract and the root powder together?', 'Yes, on one order. Many makers use powder in a churna line and extract in capsules, and a single container can carry both.'),
    ],
  },
  'gymnema-extract': {
    overview: [
      'Gymnema extract is made from the leaf of Gymnema sylvestre, the plant called gurmar, which means sugar destroyer because chewing the leaf dulls the taste of sweetness for a while. Extracts are sold at 25% and 75% gymnemic acids, measured gravimetrically, and India gives gymnema extract its own customs line, 1302 19 17. Supplement and tablet makers are the main buyers, and most specify the assay method as well as the figure, because gravimetric and HPLC results are not the same.',
    ],
    faqs: [
      q('25% or 75% gymnemic acids?', '25% is the usual choice for capsules and tea blends, 75% where a small serving must carry the claim. The price difference is large, so match the grade to the label rather than buying the highest figure.'),
      q('How are gymnemic acids measured?', 'Usually by a gravimetric method, which is what the trade figures are based on. HPLC against a reference standard gives a different, lower number. Put the method on your purchase specification and we test it that way.'),
      q('Is the extract made from leaf or seed?', 'Leaf. The actives sit in the leaf; the seed carries almost none. We state the plant part on the certificate.'),
      q('Does gymnema extract taste bitter?', 'Yes, and it blocks the taste of sweetness for about half an hour after it touches the tongue. Tablet and capsule makers avoid the effect; chewable products use it on purpose.'),
    ],
  },
  'bacopa-extract': {
    overview: [
      'Bacopa extract is made from the whole herb of Bacopa monnieri, a small creeping plant of wet ground, sold at 20% or 50% bacosides by HPLC. The name brahmi is used in India for both Bacopa monnieri and Centella asiatica, which are different plants, so the botanical name and the plant part go on every certificate. Buyers also set limits for lead, arsenic, cadmium and mercury, because the plant grows in wet soil and takes up what is in it.',
    ],
    faqs: [
      q('Is bacopa the same as gotu kola?', 'No. Bacopa monnieri and Centella asiatica are both called brahmi in parts of India, but they are different plants with different markers: bacosides in bacopa, asiaticosides in gotu kola. We name the botanical on every document.'),
      q('Which bacoside level should I buy?', '20% bacosides is the common supplement grade; 50% is used in small-serving formats. State the HPLC method, because the figure depends on which bacosides are counted.'),
      q('Why are heavy metals a concern for bacopa?', 'The plant grows in marshy ground and can take up metals from the soil and water. Every lot is tested for lead, arsenic, cadmium and mercury, and we can work to a tighter limit if your market needs one.'),
      q('Can you supply bacopa herb as well as extract?', 'Yes. Brahmi herb and brahmi powder are separate lines, and they can ship with the extract in one container.'),
    ],
  },
  'andrographis-extract': {
    overview: [
      'Andrographis extract comes from the aerial parts of Andrographis paniculata, the plant called kalmegh or king of bitters, extracted with ethanol and standardised to andrographolides at 10% or 30% by HPLC. The herb is intensely bitter, and the extract keeps that taste, so most of it goes into capsules and tablets rather than drinks. Leaf carries more of the marker than stem, so the leaf share of the raw material changes the yield and the price.',
    ],
    faqs: [
      q('10% or 30% andrographolides?', '10% suits capsules and traditional-use products; 30% is used where a small serving carries the claim. Both are tested by HPLC; put the method on the specification.'),
      q('Does the leaf-to-stem ratio matter?', 'Yes. Andrographolides concentrate in the leaf, so a raw material with more leaf gives a better yield. We state the plant part, and the leaf share where a buyer asks for it.'),
      q('Can andrographis extract be used in drinks?', 'It can, but it is extremely bitter and needs masking. Most buyers use capsules, tablets or coated granules.'),
      q('Is kalmegh herb available as well?', 'Yes, as cut herb and as powder. Extract makers often take herb for their own processing; we quote both.'),
    ],
  },
  'fenugreek-extract': {
    overview: [
      'Fenugreek extract is made from the seed of Trigonella foenum-graecum and is sold mainly on saponin content, commonly 50%, with 4-hydroxyisoleucine tested on request. India is the largest grower of fenugreek, and most Indian extract comes from Rajasthan and Madhya Pradesh seed. Debittered and galactomannan-fibre grades are separate products from the saponin extract, so buyers should say which of the three they mean.',
    ],
    faqs: [
      q('Saponins, 4-hydroxyisoleucine or fibre: which fenugreek extract do I need?', 'Three different products. Saponin extracts, usually 50%, are the general supplement grade. 4-hydroxyisoleucine grades are bought by makers who name that compound. Galactomannan fibre grades are sold on fibre content, not on saponins. Tell us the claim on your label.'),
      q('Does the extract smell of fenugreek?', 'Yes, strongly; the smell comes through into capsules and can carry into sweat. Debittered and deodorised grades reduce it, at a cost. Ask for a sample before you commit.'),
      q('Is fenugreek extract allergenic?', 'Fenugreek is a legume, and some markets treat it as an allergen that must be declared or warn of cross-reaction with peanut and chickpea. Follow your own labelling rules.'),
      q('Can you supply fenugreek seed and powder too?', 'Yes. Whole seed, powder and kasuri methi leaf are separate lines on the same order.'),
    ],
  },
  'garcinia-extract': {
    overview: [
      'Garcinia extract is made from the dried rind of Garcinia cambogia, now named Garcinia gummi-gutta, which grows in the Western Ghats. It is standardised to hydroxycitric acid at 50% to 60%, usually as a potassium or a calcium salt, and the salt form goes on the certificate because it changes how the powder behaves. Rules differ by market: France does not allow Garcinia cambogia in food supplements until 18 April 2027, and the European food authority is working on an opinion.',
    ],
    faqs: [
      q('Can garcinia extract be sold in the European Union?', 'Not in France, where food supplements with Garcinia cambogia are banned until 18 April 2027. Elsewhere in the EU it is on the market while the European food authority finishes its opinion, which is expected in February 2027, after which the EU may restrict it. Ask your authority before you order.'),
      q('Potassium or calcium salt?', 'Potassium salts dissolve better and are usual in drinks and capsules; calcium and mixed potassium-calcium salts are cheaper and flow better in tablets. The salt is named on the certificate of analysis.'),
      q('What HCA level do you supply?', '50% to 60% hydroxycitric acid is the standard commercial range. Higher figures exist but are rarer and cost much more; send your specification and we say what can be sourced.'),
      q('Is garcinia the same as kokum?', 'No, but they are relatives. Kokum is Garcinia indica, a culinary souring fruit, while garcinia cambogia is Garcinia gummi-gutta. We supply both and name the botanical on each.'),
    ],
  },
  'forskolin-extract': {
    overview: [
      'Forskolin extract is made from the root of Coleus forskohlii, now named Plectranthus barbatus, grown mainly in Tamil Nadu, Karnataka and Gujarat. It is sold at 10% or 20% forskolin by HPLC. Only the root carries forskolin in any amount, so the plant part on the certificate matters, and so does the botanical name, because the plant is sold under both of its names and under the trade name coleus.',
    ],
    faqs: [
      q('10% or 20% forskolin?', '10% is the common supplement grade and 20% is used where the serving is small. Both are measured by HPLC against a forskolin standard; state the method on your specification.'),
      q('Is the extract from root or from leaf?', 'Root. Leaf and stem carry very little forskolin. We name the plant part on the certificate so your laboratory can match it.'),
      q('Which botanical name goes on the documents?', 'Both: Coleus forskohlii and Plectranthus barbatus are the same plant, and different pharmacopoeias use different names. Putting both on the papers avoids questions at customs and in your own quality check.'),
      q('Can you supply the dried root as well?', 'Yes, as cut root or powder. Extract makers often buy root for their own plant; we quote root and extract together.'),
    ],
  },
  'senna-extract': {
    overview: [
      'Senna extract is made from the leaf or the pod of Senna alexandrina, grown mainly around Tirunelveli in Tamil Nadu, and standardised to sennosides, usually 20% by HPLC. India is the main source of senna for the world. The European Union has decided to ban food and food-supplement preparations from senna leaf and fruit that contain hydroxyanthracene derivatives, the group sennosides belong to, so EU buyers need to read the dates carefully before they order.',
    ],
    faqs: [
      q('Can senna extract still be sold in the EU?', EU_SENNA),
      q('Leaf or pod extract?', 'Both are used. Pod extract is usually gentler and is the choice for tea and consumer products; leaf extract is stronger and cheaper per unit of sennoside. The plant part is on the certificate.'),
      q('Which sennoside level do you supply?', '20% sennosides by HPLC is the standard grade, and other levels are quoted on request. Put the method on the specification, because titrimetric and HPLC results differ.'),
      q('Is senna a medicine or a food?', 'It depends on the country: some treat senna preparations as medicines, some as food supplements, and the EU is moving them out of food altogether. Tell us how you will register the product and we match the grade and papers.'),
    ],
  },
  'moringa-extract': {
    overview: [
      'Moringa extract is made from the leaf of Moringa oleifera, usually by water extraction, and is sold as a ratio extract such as 10 to 1 rather than on a single marker compound. Tamil Nadu, Andhra Pradesh and Karnataka supply most of the leaf. Buyers who want a marker figure ask for total polyphenols or for isothiocyanates; buyers who want the whole leaf profile take moringa leaf powder instead, which costs far less.',
    ],
    faqs: [
      q('Extract or leaf powder?', 'Leaf powder is the milled dried leaf and carries the whole profile, including the protein and the minerals. Extract is concentrated, water-soluble and far stronger per gram, with the fibre removed. Price per kilo is very different, so match it to the format.'),
      q('What does a 10 to 1 ratio mean?', 'Ten kilos of dried leaf went into one kilo of extract. It is a process statement, not an assay, so if your label names a compound, order a marker-standardised grade instead.'),
      q('Which marker can be tested?', 'Total polyphenols is the usual one, and isothiocyanates can be tested where a buyer needs them. Say which on the specification and we send the method with the quote.'),
      q('Is moringa extract allowed as a food in the EU?', 'Moringa leaf has a history of food use in the EU and is widely sold; some other plant parts are treated as novel foods. Check the status of the exact plant part and preparation with your own authority.'),
    ],
  },
  'aloe-vera-extract': {
    overview: [
      'Aloe extract is made from the leaf of Aloe barbadensis. Two very different products carry the name: decolourised inner-leaf gel powder, sold as a 200 to 1 concentrate with aloin under 0.1 ppm, and whole-leaf preparations that still carry the yellow latex and its anthraquinones. The European Union does not allow aloe leaf preparations containing hydroxyanthracene derivatives in food, so the aloin limit and the process are what decide whether a lot can be used.',
    ],
    faqs: [
      q('Why does the aloin limit matter?', 'Aloin is the bitter yellow compound in the latex just under the skin. The EU has banned aloe leaf preparations with hydroxyanthracene derivatives in food, so food and supplement buyers take decolourised inner-gel material with aloin at or under 0.1 ppm. Cosmetic rules are separate.'),
      q('What does 200 to 1 mean for aloe?', 'Two hundred parts of fresh gel went into one part of powder, because fresh aloe gel is mostly water. It is a concentration ratio, not an assay. Polysaccharide content can be tested where your label states one.'),
      q('Inner gel or whole leaf?', 'Inner gel, decolourised, for food and supplements. Whole-leaf material carries the latex and is restricted in food in several markets; we do not supply it for those uses.'),
      q('Can you supply aloe gel powder and the leaf?', 'Yes. Fresh aloe leaf is a separate, perishable line that we quote only where the route allows it; the dried gel powder and extract travel normally.'),
    ],
  },
  papain: {
    overview: [
      'Papain is the protein-cutting enzyme from the latex of green papaya, Carica papaya. The fruit is scored on the tree, the latex is collected within hours and dried at low temperature, and the crude dried latex is either sold as it is or purified and spray-dried on a carrier to a stated enzyme activity, from about 100 to 1,200 tyrosine units per milligram. The Food Chemicals Codex monograph is the usual reference. Activity falls with heat and time, so papain is shipped fresh and kept cool.',
    ],
    faqs: [
      q('How is papain activity measured?', 'In tyrosine units per milligram, or in other unit systems such as NFU or USP units, depending on the method. The numbers are not interchangeable, so put the unit and the method on your purchase specification.'),
      q('Crude latex or spray-dried powder?', 'Crude dried latex is cheaper and is bought by processors who purify it themselves. Spray-dried powder on a carrier is standardised to activity, dissolves cleanly and is what food, brewing and pharmaceutical buyers use.'),
      q('What is papain used for?', 'Meat tenderising, chill-proofing beer, leather bating, textile treatment, wound-care preparations and digestive supplements. Each use has its own activity and purity requirement.'),
      q('How should papain be stored?', 'Cool, sealed and dry; refrigerated for the higher-activity grades. Activity drops with heat and humidity, so we ship fresh lots and state the manufacturing date.'),
      q('Is papain an allergen?', 'It is a known occupational and food allergen for some people, and several markets require it to be declared on the label. Follow your own labelling rules and handle the powder with dust control.'),
    ],
  },
  // ── Henna, natural dyes and specialty botanicals (batch 8) ──
  'henna-leaves': {
    overview: [
      'Henna is Lawsonia inermis, a hardy shrub grown for its leaf around Sojat in Rajasthan, which supplies most of the world crop. The leaf is cut in the dry season and dried in the shade; shade and dry storage are what hold the lawsone, the orange dye in it. The Indian pharmacopoeia allows at most 2% foreign matter, 11% total ash and 3% acid-insoluble ash in the leaf, and the US colour-additive rule allows up to 10% of other plant material of the same species and no other species at all.',
    ],
    faqs: [
      q('Why buy leaves instead of powder?', 'Whole leaf keeps its dye strength much longer than powder, so extractors, oil makers and buyers who mill their own prefer it. Powder is ready to use but begins to fade from the day it is milled.'),
      q('Which crop is best?', 'The Sojat belt in Rajasthan is the main one, and buyers usually ask for new-crop leaf and the crop year on the documents. Leaf stored over a year dyes weaker.'),
      q('How is lawsone tested?', 'By extraction and measurement against a lawsone standard. We ship against a minimum of 1.5% on the leaf and send the figure for the lot; the Indian powder standard asks for only 1.0%.'),
      q('Is henna leaf allowed on skin?', 'In the United States the colour-additive rule allows henna for colouring hair only, not for the eye area and not on the skin, and an FDA import alert covers henna meant for skin use. Other markets differ. Check your own rules before you sell it for body art.'),
    ],
  },
  'henna-powder': {
    overview: [
      'Sojat henna powder is milled from shade-dried Lawsonia inermis leaf and sieved to the fineness you order. The Indian standard IS 11142 sets the trade limits: at least 95% through a 250 micron sieve, moisture at most 10%, cold-water extract 25% to 32%, crude fibre 10% to 15%, mineral matter 8% to 12%, acid-insoluble ash 3% to 6%, extraneous sand at most 5%, no added dyes, and lawsone at least 1.0%. We supply at 1.5% lawsone and in 150 to 200 mesh, and seal every lot at once, because the dye fades in open air.',
    ],
    faqs: [
      q('What lawsone content should henna powder have?', 'The Indian standard asks for at least 1.0%. Trade grades run 1.2% to 2.0%, and body-art powders go above 2.5%. We ship hair-colour powder at a minimum of 1.5% and state the figure per lot.'),
      q('How can I tell if a henna powder has been adulterated?', 'Ask for the sand and silica figure, the acid-insoluble ash, and a test for extraneous dyes and for PPD. Cheap powders are cut with sand or with other green leaf, and dark, instant-staining powders usually carry a chemical dye. Our certificate shows all three.'),
      q('What are the US rules for henna powder?', 'The colour-additive rule 21 CFR 73.2190 allows henna for colouring hair only. It sets moisture at most 10%, total ash at most 15%, acid-insoluble ash at most 5%, lead at most 20 ppm and arsenic at most 3 ppm, and the pack must say not to use it in the area of the eye or on cut or abraded scalp.'),
      q('How long does henna powder keep?', 'About 12 to 24 months sealed and cool for hair colour, and less for body art, where the staining strength falls first. Buy to a schedule and keep the lot sealed until use.'),
      q('Can you pack henna under our own brand?', 'Yes. We fill retail pouches, boxes and sachets to your artwork, with the warnings your market requires printed on the pack.'),
    ],
  },
  'baq-henna-powder': {
    overview: [
      'Body art quality henna is the finest grade: Sojat leaf milled and sifted two or three times to 200 mesh or finer, so that the paste runs through a cone without blocking it, and tested for a high lawsone, at least 2.5%. It carries no metal salts, no synthetic dyes and no PPD, and the crop year is stated, because staining strength falls within months. In the United States the colour-additive rule allows henna on hair only, and an import alert covers henna meant for the skin.',
    ],
    faqs: [
      q('What makes a henna powder body art quality?', 'Fineness and freshness. The powder is sifted two or three times to 200 mesh or finer so it does not clog a cone, the lawsone is high, and the lot is new crop and sealed. A gritty or stale powder stains weakly and drags on the skin.'),
      q('Is black henna the same thing?', 'No, and we do not supply it. Black henna owes its colour to p-phenylenediamine, which is not permitted in products applied to the skin in the EU or the USA and causes severe reactions. Our powders are tested and declared free of PPD.'),
      q('Can BAQ henna be sold in the United States?', 'The US colour-additive rule allows henna for hair only and there is an import alert for henna intended for skin use, so US buyers need to take their own advice on how they label and sell it. We state the position and ship what the paperwork allows.'),
      q('How fresh is the powder you ship?', 'New crop, with the crop year and the milling date on the documents, and sealed in foil-lined packs. Body art buyers should use it within about a year.'),
    ],
  },
  'neutral-henna': {
    overview: [
      'Neutral henna is not henna at all: it is the milled leaf of Senna italica, long traded as Cassia obovata. It carries no lawsone, so it does not change hair colour; it is used as a conditioning treatment and as a base in herbal hair packs, where it adds body without a stain. Powder is sifted to 150 to 200 mesh and tested for added dyes, because a product sold as neutral must not stain at all.',
    ],
    faqs: [
      q('Does neutral henna colour hair?', 'No. It has no lawsone. Very fair hair can pick up a faint warm tint from the plant itself, but it does not dye. If you want colour, order henna powder or indigo.'),
      q('Is cassia obovata the correct botanical name?', 'The accepted name is now Senna italica; Cassia obovata is the older name still used in the trade. We put both on the documents so your label and your customs papers agree.'),
      q('What is it used for?', 'Conditioning treatments, herbal hair packs and as a bulking base in blends with henna, amla, shikakai and bhringraj, where the maker wants body and slip without changing the shade.'),
      q('How do I check that it is really neutral?', 'Ask for the extraneous-dye test and a strand test on a white swatch. A powder that stains orange has henna in it; one that stains at once has a chemical dye.'),
    ],
  },
  'indigo-powder': {
    overview: [
      'Indigo powder is the milled leaf of Indigofera tinctoria, grown in Tamil Nadu and Andhra Pradesh. Used after henna it turns the orange stain to brown or black, which is how plant-based hair colour works without PPD; dyers use the same leaf, fermented, for textile indigo. The Indian pharmacopoeia allows at most 2% foreign matter, 10% total ash and 2% acid-insoluble ash in the leaf. We sift to 150 to 200 mesh and test for added dyes.',
    ],
    faqs: [
      q('How is indigo used for hair colour?', 'In two steps: henna first, then indigo, which converts the orange to brown or black. A one-step mix gives a weaker, browner result. The powder is fresh-mixed with warm water and used at once, because it loses strength quickly.'),
      q('Is indigo powder the same as textile indigo?', 'Same plant, different product. Hair-colour indigo is simply milled dried leaf. Textile indigo is the pigment extracted from the leaf by fermentation and oxidation, which is a different customs line and a different specification.'),
      q('Does indigo contain PPD?', 'Ours does not, and we test for it. Products sold as black henna or one-step black hair colour often do contain p-phenylenediamine, which is not permitted on the skin in the EU or the USA.'),
      q('How long does indigo keep?', 'About two years sealed and cool, but the colour it gives weakens from the first year. Buy new crop and keep the pack sealed.'),
    ],
  },
  'herbal-henna-hair-colour': {
    overview: [
      'Herbal hair colour is a blend: henna for the orange base, indigo for brown and black, and conditioning herbs such as amla, bhringraj, shikakai and neutral henna. Shades are built by the ratio, and the formula is yours. Every plant is named on the label, no p-phenylenediamine or metal salts are added, and we declare that in writing, because PPD is not allowed in products put on the skin in the EU or the USA and is the main reason herbal colours are tested at the border.',
    ],
    faqs: [
      q('How are the shades made without chemicals?', 'By the ratio of henna to indigo, and by what else goes in. More henna gives red and copper, more indigo gives brown and black, and amla cools the tone down. We make a sample batch and a strand test before the first production run.'),
      q('Will a herbal colour cover grey?', 'It coats and stains grey rather than lifting it, so the result on grey hair is warmer and lighter than on dark hair, and it builds over repeated use. We say this plainly rather than promise a single-application match.'),
      q('Can you make our formula under our brand?', 'Yes. Send the formula or the shade targets, and we blend, sift, test and fill into your pouches, boxes or sachets with your artwork and your market warnings.'),
      q('What must the label say?', 'That depends on the market. The EU requires the full ingredient list in INCI names and a list of plant extracts, and the USA has its own colour-additive wording for henna. We supply the ingredient data; your regulatory adviser sets the final wording.'),
    ],
  },
  'henna-cones': {
    overview: [
      'Mehndi cones are rolled, ready-to-use paste for body art. Natural cones are made from sifted body-art henna, water, sugar and essential oil, with nothing else, and must be kept frozen, because fresh paste loses its staining power in days. Instant cones are made shelf stable and stain faster but less deeply. We supply both, with no p-phenylenediamine and no metal salts, and state which type each carton holds.',
    ],
    faqs: [
      q('Natural or instant cones?', 'Natural cones give the deepest stain and the best colour over two days, but they must be frozen and used soon after thawing. Instant cones keep on a shelf and suit retail, with a lighter stain. Many shops carry both.'),
      q('How should natural cones be shipped and stored?', 'Frozen, and kept frozen until sale. We pack in insulated cartons for reefer shipment, and we tell you plainly how long the paste holds its strength rather than printing a long shelf life on it.'),
      q('Do your cones contain PPD?', 'No. We do not make or supply black henna. Every lot is declared free of p-phenylenediamine and of metal salts, and the pack says what is in it.'),
      q('Can cones be made under our brand?', 'Yes. Your artwork on the cone and the carton, and your market warnings printed on both, with the fill weight you specify.'),
    ],
  },
  'hair-care-herb-powders': {
    overview: [
      'Amla, reetha and shikakai are the three herbs of the traditional Indian hair wash: amla for the sour, tannin-rich fruit, reetha for its soapnut lather and shikakai for a milder foam. They are sold singly or blended to your ratio, milled to 80 to 150 mesh and sieved so the powder mixes without grit. All three are for external use, and they are often paired with henna, indigo and bhringraj in a private-label range.',
    ],
    faqs: [
      q('What does each of the three herbs do in a hair wash?', 'Reetha, the soapnut, provides the lather, because its shells are rich in saponins. Shikakai gives a milder foam and is gentler on the scalp. Amla has no lather at all and is used for its tannins and its sour fruit character. A blend balances the three.'),
      q('What is the usual blend ratio?', 'Equal parts is the common starting point, with more reetha where strong lather is wanted and more amla where it is not. There is no single correct ratio; tell us yours and we blend to it, or we send sample blends to try.'),
      q('Can these powders be used on the skin?', 'They are sold for external hair and scalp use. Saponins sting the eyes, so packs carry that warning. Any other use is for your own formulator to assess.'),
      q('Do you supply them separately as well?', 'Yes. Amla powder, reetha powder and shikakai powder each have their own page and can be ordered alone, blended, or packed under your brand.'),
    ],
  },
  saffron: {
    overview: [
      'Saffron is the dried red stigma of Crocus sativus, picked by hand at first light and separated the same day. Kashmir saffron, from the Pampore karewas, is known for deep red threads and a high colouring strength. The Indian standard, FSSAI clause 2.9.17, sets the limits: moisture at most 12%, total ash at most 8%, acid-insoluble ash at most 1.5%, extraneous matter at most 1%, floral waste at most 10%, cold-water solubility at most 65%, crude fibre at most 6%, picrocrocin at least 30, safranal 20 to 50, colouring strength at least 80, and no added colour.',
    ],
    faqs: [
      q('What does ISO 3632 category I mean?', 'It is the top grade of the international saffron standard, set by colouring strength measured at 440 nm. Category I asks for at least 190, and the third edition of the standard, published in July 2025, adds an extra class above it. We supply at a minimum of 190 and send the laboratory report.'),
      q('How do I spot fake or stretched saffron?', 'Check the colouring strength, the floral-waste figure and the absence of added colour. Dyed threads release colour instantly in cold water; real saffron takes several minutes. Style and stamen pieces lower the strength and are limited by the standard. We state the floral-waste figure on every lot.'),
      q('Kashmir or imported saffron?', 'Kashmir saffron is prized for colour and aroma and is scarce and expensive; Iranian saffron is the bulk of world supply. We say on the offer which origin a lot is and do not describe imported saffron as Kashmiri.'),
      q('How should saffron be stored?', 'Sealed, cool and in the dark. Light and air take the colour and the aroma first. Properly stored, it holds for two to three years; we date every lot.'),
      q('Do you supply saffron powder?', 'Yes, though threads are the safer buy, because powder is easy to adulterate. The Indian standard for powder is slightly tighter on moisture, at 10%. Where a buyer needs powder we mill from a tested lot of threads.'),
    ],
  },
  'shilajit-resin': {
    overview: [
      'Shilajit is the dark exudate that seeps from rock in the high Himalaya, carrying humic and fulvic compounds from centuries of plant matter. Raw material is dissolved in water, filtered free of rock and plant debris and dried back to a resin at low temperature, or spray-dried into powder. Buyers test fulvic acid, usually at least 20%, and heavy metals, because the raw exudate comes out of rock and can carry lead, arsenic, cadmium and mercury. We state the source and the purification method on the certificate.',
    ],
    faqs: [
      q('Why do heavy metals matter so much for shilajit?', 'Because the material comes out of rock, and unpurified shilajit has been found with high lead and arsenic. Every lot we ship is tested for lead, arsenic, cadmium and mercury against the limits of your market, and we do not supply raw, unpurified exudate.'),
      q('Resin or powder?', 'Resin is the traditional form, sticky and sold in jars; powder is spray-dried, easier to capsule and to weigh. The fulvic figure can be the same in both. Choose by the format you fill.'),
      q('How is fulvic acid measured?', 'By a colorimetric or gravimetric method, and the figures from different methods do not match. Put the method on your purchase specification; we test to it and send the report.'),
      q('Is shilajit a food, a supplement or a medicine?', 'It depends on the market, and the customs line follows: 1302 19 90 as a plant extract, or 3004 90 11 when it is registered as an Ayurvedic medicine. Tell us how you will register it and we prepare the papers accordingly.'),
    ],
  },
  triphala: {
    overview: [
      'Triphala is the classic Ayurvedic blend of three fruits in equal parts: amla, haritaki and bibhitaki. Quality turns on what goes in: the rind only, with the stones removed, each fruit milled separately and then blended, so the ratio is real and not a guess. We mill to 80 to 100 mesh, blend one to one to one unless you ask for another ratio, and test the blend as one lot for tannins, ash and microbiology. All three fruits are collected rather than farmed.',
    ],
    faqs: [
      q('How do I know the ratio is right?', 'Only by how it is made. We mill amla, haritaki and bibhitaki separately, weigh them into the blender and record the batch, so the ratio on your certificate is the ratio in the bag. A blend made from mixed whole fruit cannot be checked afterwards.'),
      q('Should the stones be removed?', 'Yes. Haritaki and bibhitaki have a hard stone that carries no value and raises the ash and the fibre. Good triphala is milled from rind only, and we state that on the certificate.'),
      q('Can you blend a different ratio?', 'Yes. Equal parts is the classical formula, but some houses use more haritaki or more amla. Send your ratio and we blend to it and label it as yours.'),
      q('What tannin level should triphala have?', 'We ship against a minimum of 15% tannins tested on request, which reflects the three fruits in equal parts. The figure moves with the crop and with how much amla the blend carries.'),
    ],
  },
  'botanical-extracts': {
    overview: [
      'This page is the general line for standardised and ratio extracts of Indian herbs made to a buyer specification. A standardised extract is set to a stated percentage of a named marker, measured by a named method; a ratio extract states how much herb went into one part of extract and makes no marker claim. Every lot carries the plant part, the extraction solvent, the carrier, the marker figure, the residual solvents, the heavy metals and the microbiology. Where a herb has its own page, that page carries the detail.',
    ],
    faqs: [
      q('Standardised or ratio extract: which should I buy?', 'Standardised, if your label names a compound and a percentage. A ratio extract such as 10 to 1 is a process statement, not an assay, and cannot support a marker claim. Standardised grades cost more and are tested against a reference standard.'),
      q('Which extracts can you supply?', 'The herbs with their own pages here are the ones we hold specifications for, and beyond them we source to a written specification. Send the plant, plant part, marker, method and limits and we tell you what can be made and in what time.'),
      q('What should a purchase specification include?', 'Plant and plant part, botanical name, marker and percentage with the test method, extraction solvent, carrier and its percentage, mesh and loss on drying, residual solvents, heavy metals, pesticide residues and microbiology. Those nine items settle almost every dispute before it starts.'),
      q('Do you make the extracts yourselves?', 'Cleaning, sorting and milling are done at our own plants. Extraction is done at partner plants to our written specification, and the certificate of analysis names the lot and every test on it. The testing itself is by accredited third-party laboratories.'),
    ],
  },
  // ── Added in batch 8 (24 December 2026) ──
  'mucuna-seed-powder': {
    overview: [
      'Kaunch beej powder is milled from the deseeded, cleaned kernel of Mucuna pruriens to 60 to 100 mesh. Natural seed carries about 3 to 6% L-DOPA, and we ship against a minimum of 4% when a buyer asks for it; anything higher is an extract, not a powder. The Indian pharmacopoeia limits for the seed carry over: at most 1% foreign matter, 5% total ash and 1% acid-insoluble ash, with at least 3% fixed oil. Powder goes stale faster than seed, so it is milled close to shipment.',
    ],
    faqs: [
      q('How much L-DOPA is in kaunch powder?', 'About 3 to 6%, the same as the seed it is milled from, and we can ship against a minimum of 4%. The figure moves with variety and crop, so test the lot you buy. Standardised 15% and 98% L-DOPA material is an extract, which we also supply.'),
      q('Which mesh should I order?', '60 to 80 mesh for churna and traditional blends, 80 to 100 for capsules. Finer powder flows better but heats more in milling, so we mill cool and sieve rather than over-grind.'),
      q('Is the powder free of the itching hairs?', 'Yes. The hairs are on the pod and are winnowed off before milling, and the kernel is cleaned again before it goes to the mill.'),
      q('Can you supply steam-sterilised powder?', 'Yes, for markets with tight microbiological limits. Say so on the order, because sterilising changes the colour slightly.'),
    ],
  },
  'cassia-gum-powder': {
    overview: [
      'Cassia gum is the milled, purified endosperm of Senna tora seed, a galactomannan with a mannose-to-galactose ratio of about 5 to 1, sold as food additive INS 427. The international monograph asks for at least 75% galactomannan, viscosity under 500 mPa·s at 1%, pH 5.5 to 8.0, loss on drying at most 12%, total ash at most 1.2%, acid-insoluble matter at most 2%, protein at most 7%, fat at most 1%, lead at most 1 mg/kg and anthraquinones at most 0.5 mg/kg. The anthraquinone limit is the one that matters.',
    ],
    faqs: [
      q('Why is the anthraquinone limit so important?', 'Raw cassia seed carries a high level of anthraquinones, and the European food authority judged only purified semi-refined cassia gum at 0.5 mg/kg or less to be safe for cats and dogs at up to 1.5% of the feed. Every lot is tested against that limit and the figure is on the certificate.'),
      q('What is cassia gum used for?', 'As a gelling and thickening agent, usually with other gums: in pet food, in dairy and frozen desserts where it is permitted, and in industrial thickening. Permitted uses differ by market, so check your own additive rules.'),
      q('How does cassia gum compare with guar and locust bean gum?', 'All three are galactomannans. Cassia has the least galactose of the three, which makes it the strongest gelling partner with xanthan and carrageenan, and it costs less than locust bean gum. Viscosity on its own is low.'),
      q('Can you supply the seed instead?', 'Yes. Cassia tora seed is a separate line for buyers who process the gum themselves; we clean it to under 0.05% Senna occidentalis seed.'),
    ],
  },
  'boswellia-powder': {
    overview: [
      'Salai guggul powder is milled from the resin tears of Boswellia serrata. Resin is brittle when cold and sticky when warm, so it is chilled or milled with a small amount of an agreed anti-caking carrier, then sieved. The Indian pharmacopoeia limits for the resin apply: at most 5% foreign matter, 10% total ash and 8% acid-insoluble ash, with at least 45% alcohol-soluble extractive. Boswellic acids are tested on request; buyers who need a stated figure take the standardised extract.',
    ],
    faqs: [
      q('Why does resin powder cake in the bag?', 'Because the resin softens above about 30 °C. We mill cold, sieve, and pack in lined drums, and an agreed free-flow carrier can be added where your process needs it. Keep the drums under 25 °C.'),
      q('Is powder cheaper than tears?', 'Usually, because it is milled from the smaller and darker grades and from siftings. The large, pale tears go to incense and cost more. For extraction and for capsules, powder is the sensible buy.'),
      q('What boswellic acid content does the powder have?', 'The natural level of the resin, which we test on request rather than guarantee. For a stated percentage, order boswellia extract at 65% or 85% boswellic acids.'),
      q('Is this the same as guggul powder?', 'No. Salai guggul is Boswellia serrata; guggul is Commiphora wightii, which is CITES-listed and needs a permit. The names are close, so the botanical name goes on every document.'),
    ],
  },
  'gum-arabic-powder': {
    overview: [
      'Spray-dried gum arabic powder dissolves instantly, which is why beverage, flavour-encapsulation and confectionery lines use it instead of granules. The food-additive monograph INS 414 sets a tighter moisture limit for the spray-dried form, at most 10% against 15% for granular, with total ash at most 4%, acid-insoluble ash at most 0.5%, acid-insoluble matter at most 1% and lead at most 2 mg/kg, and Salmonella and E. coli negative. The raw gum comes from the African gum belt and is cleaned, dissolved, filtered and dried in India.',
    ],
    faqs: [
      q('Why choose spray-dried powder over granules?', 'It dissolves cold and without lumps, so it suits beverage pre-mixes, spray-dried flavours and instant products. Granules cost less and suit anyone who dissolves and filters in a tank anyway.'),
      q('Does spray drying change the gum?', 'It dissolves, filters and dries it, which removes insoluble bark and sand and lowers the microbial count. The emulsifying behaviour stays that of the grade it was made from, so ask for hashab-based powder if you need emulsion strength.'),
      q('Where does the gum come from?', 'The Senegalia senegal and Vachellia seyal trees grow in the African gum belt, so the raw gum is imported and processed in India. We state the origin on the offer and on the certificate of origin.'),
      q('What moisture should I expect?', 'At most 10%, which is the monograph limit for the spray-dried form. Powder picks moisture up quickly, so it is packed in lined drums and should be kept sealed.'),
    ],
  },
  'boswellia-extract': {
    overview: [
      'Boswellia extract is made from the resin of Boswellia serrata and is sold on boswellic acid content, commonly 65% or 85% total boswellic acids by HPLC, with AKBA grades quoted separately. The resin is extracted with ethanol or with a supercritical process, and the solvent is named on the certificate. Because the species and the acid profile differ between Indian, Arabian and African boswellia, the botanical name and the assay method both go on the specification.',
    ],
    faqs: [
      q('65%, 85% or AKBA: which grade do I need?', '65% total boswellic acids is the usual capsule grade and 85% is used in small servings. AKBA grades are sold on one named acid, acetyl-11-keto-beta-boswellic acid, usually at 10% to 30%, and cost much more. Match the grade to the claim on your label.'),
      q('Which boswellia species is it made from?', 'Boswellia serrata, the Indian tree, named on every certificate. Arabian and African species have different profiles and are not interchangeable in a specification.'),
      q('How are boswellic acids measured?', 'By HPLC against reference standards, and the total is the sum of several acids. Different laboratories count different acids, so put the method and the list on your specification.'),
      q('Can you supply the resin and the extract together?', 'Yes, on one order. Many buyers take resin for incense or milling and extract for capsules.'),
    ],
  },
  'mucuna-extract': {
    overview: [
      'Mucuna extract is made from the seed of Mucuna pruriens and sold on L-DOPA content: natural-range grades at 15% or 20%, and a 98% grade that is close to isolated L-DOPA. The seed itself carries about 3 to 6%, so anything above that has been concentrated. Buyers set the assay method as well as the figure, because L-DOPA results differ between HPLC and UV methods, and some markets restrict the plant in supplements.',
    ],
    faqs: [
      q('15%, 20% or 98% L-DOPA?', '15% and 20% are the usual supplement grades, made by concentrating the seed. The 98% grade is close to isolated L-DOPA and is treated as a near-pure compound; some markets regulate it differently. Tell us the format and the claim.'),
      q('Is Mucuna pruriens allowed in supplements?', 'Not everywhere. Malaysia told makers to remove it from natural products and health supplements, with a deadline of 30 June 2026, because of the levodopa. Other markets allow it as a herbal ingredient. Check with your own authority first.'),
      q('How is L-DOPA tested?', 'By HPLC against an L-DOPA standard for the higher grades, and by UV for the natural-range ones. The two do not give the same figure, so name the method on the specification.'),
      q('Can you supply seed and powder too?', 'Yes. Whole kaunch seed and kaunch seed powder are separate lines and can ship with the extract.'),
    ],
  },
  'tribulus-extract': {
    overview: [
      'Tribulus extract is made from the fruit, or in some grades the whole plant, of Tribulus terrestris, the plant sold in India as gokhru. It is sold on saponin content, commonly 40%, 60% or 90% by a gravimetric method, and protodioscin grades are quoted separately and tested by HPLC. The plant part changes the profile, so fruit-only material is specified where the traditional use is being followed, and it goes on the certificate.',
    ],
    faqs: [
      q('Saponins or protodioscin?', 'Saponin grades at 40%, 60% or 90% are measured gravimetrically and are the common supplement grades. Protodioscin grades, usually 20% to 40%, are measured by HPLC against a standard and cost more. Match the grade to the compound your label names.'),
      q('Fruit or whole plant?', 'Fruit is the traditional plant part and is what most specifications ask for. Whole-plant material is cheaper and has a different saponin profile. We name the plant part on the certificate.'),
      q('Why do saponin figures differ between suppliers?', 'Because the gravimetric method measures a fraction, not a single compound, and laboratories set it up differently. Put the method on your purchase specification and we test it that way.'),
      q('Is gokhru fruit available as well?', 'Yes, as whole cleaned fruit and as powder. Extract makers often buy the fruit; we quote both.'),
    ],
  },
  'amla-extract': {
    overview: [
      'Amla extract is made from the fruit of Phyllanthus emblica and sold either on tannins, commonly 30% to 60%, or on vitamin C where the process protects it. Natural vitamin C breaks down in heat, so a high figure usually means the extract has been fortified with ascorbic acid, which has to be declared. Ratio extracts of 4 to 1 and 10 to 1 are also traded. The plant part is the seedless fruit, and the fruit is collected rather than farmed.',
    ],
    faqs: [
      q('Is the vitamin C in amla extract natural?', 'Not always. Natural vitamin C degrades with heat and time, so extracts standardised to a high ascorbic acid figure are often fortified. If you need naturally occurring vitamin C only, say so on the specification and we supply a tannin-standardised extract with the vitamin C tested as found.'),
      q('Tannins or ratio extract?', 'Tannin-standardised grades at 30% to 60% support a label that names a figure. Ratio extracts such as 10 to 1 are process statements and suit general herbal blends. Tannins are also what give amla its astringency.'),
      q('What is the plant part?', 'Seedless fruit. The stone carries no value and raises the ash, so it is removed before extraction. We state the plant part on the certificate.'),
      q('Do you supply amla powder as well?', 'Yes. Amla powder, dried amla and triphala are separate lines on the same order; many buyers use powder in churna and extract in capsules.'),
    ],
  },
  'black-pepper-extract': {
    overview: [
      'Black pepper extract is made from Piper nigrum and is sold on piperine, usually 95% by HPLC, the grade used as a bioavailability enhancer in supplement formulas. Oleoresin, the darker extract that carries the volatile oil as well as the pungency, is a separate product sold on both figures. Kerala and the Western Ghats supply the pepper, and India is a centre of the world oleoresin industry.',
    ],
    faqs: [
      q('Piperine 95% or black pepper oleoresin?', 'Two different products. Piperine 95% is a near-pure compound used in small doses in supplement blends. Oleoresin carries the volatile oil as well and is a flavour ingredient sold on both volatile oil and piperine. Say which you need.'),
      q('How is piperine measured?', 'By HPLC against a piperine standard. Put the method on the specification, together with your limits for residual solvents, because the 95% grade is a solvent extract.'),
      q('What dose is piperine used at?', 'Very small, in milligrams per serving, in combination products. The permitted use and any limit are set by the rules of your market, and we make no health claim.'),
      q('Can you supply pepper and extract together?', 'Yes. Black pepper, black pepper powder and the extract are separate lines; they ship in one container.'),
    ],
  },
  'indigo-leaves': {
    overview: [
      'Whole dried indigo leaf is Indigofera tinctoria, cut and shade-dried in Tamil Nadu and Andhra Pradesh. Buyers who mill their own hair colour, and dyers who ferment the leaf for textile indigo, take the leaf rather than the powder, because whole leaf holds its strength far longer. The Indian pharmacopoeia allows at most 2% foreign matter, 10% total ash and 2% acid-insoluble ash in the leaf, with at least 25% water-soluble extractive.',
    ],
    faqs: [
      q('Why buy indigo leaf instead of powder?', 'Whole leaf keeps its dyeing strength for far longer, because the surface exposed to air is small. Powder begins to weaken from the day it is milled. Millers, dyers and extract makers take leaf.'),
      q('How is leaf turned into textile indigo?', 'The leaf is steeped and fermented, the liquor is beaten to oxidise it, and the pigment settles out and is dried into cakes. Hair-colour indigo skips all of that and is simply milled leaf.'),
      q('What should I check on arrival?', 'Dark green-blue leaf rather than brown, little stalk, and the ash figures. A brown, dusty lot has been sun-dried or stored damp and will dye weakly.'),
      q('Do you supply the powder too?', 'Yes. Indigo powder, sifted to 150 to 200 mesh for hair colour, is a separate line on the same order.'),
    ],
  },
};
