// Extra write-up for roots, rhizomes and barks (full-site audit, batch 6, December 2026): how to recognise the right plant part
// and the questions buyers type into Google. Look, taste, smell and limits: The Ayurvedic Pharmacopoeia of India, Part I. Export
// rules: DGFT ITC(HS) Schedule 2, chapters 12 and 44. No health, price or stock claims.
const q = (question, answer) => ({ question, answer });

const WILD_RULE = 'India bans the export of this plant when it is collected from the wild. Cultivated material may be exported with a certificate of legal possession from the forest department and a CITES permit, through named ports that include Nhava Sheva and Mumbai.';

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
};
