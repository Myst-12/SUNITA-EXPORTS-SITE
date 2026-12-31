// "How it compares" guides for herbs, resins, extracts and henna. Figures repeat the product pages (typicalSpecs.js, intros/herbs.js).
// Harvest months are from government sources: Vikaspedia medicinal plant pages (gokhru, manjistha, licorice, sariva, pushkarmool,
// chitrak, nishoth, kutki, tagar, jatamansi, kulanjan, kapoor kachri, arjuna, brahmi, kalmegh, chirata, giloy, gotu kola,
// bhumyamalaki, bael, guggul, coleus, safed musli), TNAU (senna, lemongrass), Ministry of Tribal Affairs and TRIFED (chironji,
// karanj, sal), PIB (saffron), ICAR Annals of Arid Zone (henna). No `season` means no source was found: do not add months from memory.
// Import rules: 21 CFR 189.110 and Regulation (EC) 1334/2008 (calamus), 21 CFR 73.2190 (henna), Regulation (EU) 2022/2340 (green tea
// extract), FDA Import Alert 45-06 (stevia leaf), CITES Appendix II (orchids, so salep), Regulation (EU) 2019/1793 (curry leaves),
// Regulation (EC) 1223/2009 Annex II (costus root oil), JRC report 126785 (oregano purity).
import { g } from './buyingGuidesMore';

export const HERB_GUIDES = {
  // ── Most searched ──
  vacha: g(
    [
      ['Vacha (calamus) rhizome (this page)', 'Sweet flag, Acorus calamus; dried rhizome or powder.', 'Aromatic extraction, fragrance and Ayurvedic makers.'],
      ['Nagarmotha', 'Fragrant nut-grass tubers.', 'Incense and perfumery.', 'musta-nagarmotha'],
      ['Kapoor kachri', 'Fragrant ginger-lily slices.', 'Hair powders and incense.', 'kapoor-kachri'],
      ['Kulanjan (greater galangal)', 'Sharp, ginger-pine rhizome.', 'Thai and South-East Asian cooking.', 'kulanjan'],
    ],
    null,
    ['Beta-asarone test, if your market limits it.', 'USA: food with added calamus counts as adulterated (21 CFR 189.110).', 'EU: the tetraploid form may not be used to make flavourings (Regulation 1334/2008).', 'Whole rhizome or powder, and the mesh.', 'Aroma, and moisture up to 10%.'],
  ),
  'green-tea-extract': g(
    [
      ['Green tea extract (this page)', 'Powder with 50–98% polyphenols; EGCG stated on the certificate.', 'Supplements and functional drinks.'],
      ['Green tea leaves', 'Loose leaf or tea-bag cut.', 'Tea brands and extractors.', 'green-tea-leaves'],
      ['Moringa leaf extract', '10 : 1 ratio extract.', 'Supplements and drinks.', 'moringa-extract'],
      ['Other botanical extracts', 'Made to your marker and percentage.', 'Mixed extract orders.', 'botanical-extracts'],
    ],
    null,
    ['Polyphenol or EGCG level, and the test method (UV or HPLC).', 'Regular or low caffeine.', 'Solvent residues, heavy metals and pesticides.', 'EU foods and supplements: the daily portion must hold less than 800 mg of EGCG from green tea extract (Regulation 2022/2340).'],
  ),
  'assam-ctc-tea': g(
    [
      ['Assam CTC (this page)', 'Cut, tear and curl granules; BP, BOP, PF, PD, Dust.', 'Teabags, chai and blending.'],
      ['Assam orthodox', 'Whole rolled leaf, bright and malty.', 'Loose-tea markets and premium blends.', 'assam-orthodox-tea'],
      ['Nilgiri tea', 'Brisk and bright; does not cloud when chilled.', 'Iced-tea bases.', 'nilgiri-tea'],
      ['Green tea leaves', 'Unfermented leaf, loose or tea-bag cut.', 'Green-tea brands and extraction.', 'green-tea-leaves'],
    ],
    [['Assam flushes', 'First flush from March, second flush in May and June, then the rains and autumn flushes.'], ['Darjeeling flushes', 'First flush March–April, second flush May–June, monsoon and autumn to November.'], ['Nilgiri', 'Cropped most of the year; frost teas December–February.']],
    ['CTC or orthodox, and the leaf grade.', 'Flush and garden, where the offer names them.', 'Residue testing against your market limits.', 'Moisture and the barrier of the pack.'],
  ),
  'assam-orthodox-tea': g(
    [
      ['Assam orthodox (this page)', 'Whole rolled leaf; FTGFOP, TGFOP, OP and brokens.', 'Loose tea and premium blends.'],
      ['Assam CTC', 'Granules that brew fast and strong.', 'Teabags and chai.', 'assam-ctc-tea'],
      ['Darjeeling tea', 'High-grown, floral, muscatel in second flush.', 'Speciality and single-garden packs.', 'darjeeling-tea'],
      ['Nilgiri tea', 'Brisk, bright, available most of the year.', 'Blending and iced tea.', 'nilgiri-tea'],
    ],
    [['Assam flushes', 'First flush from March, second flush in May and June, then the rains and autumn flushes.'], ['Darjeeling flushes', 'First flush March–April, second flush May–June, monsoon and autumn to November.'], ['Nilgiri', 'Cropped most of the year; frost teas December–February.']],
    ['CTC or orthodox, and the leaf grade.', 'Flush and garden, where the offer names them.', 'Residue testing against your market limits.', 'Moisture and the barrier of the pack.'],
  ),
  'darjeeling-tea': g(
    [
      ['Darjeeling (this page)', 'Orthodox, 600–2,000 m; sold by flush and garden.', 'Speciality retail and single-garden packs.'],
      ['Assam orthodox', 'Lower-grown, maltier, far larger volume.', 'Everyday loose tea and blends.', 'assam-orthodox-tea'],
      ['Nilgiri tea', 'South Indian, brisk and clear when chilled.', 'Iced tea and blending.', 'nilgiri-tea'],
      ['Green tea leaves', 'Unfermented leaf from the same gardens.', 'Green-tea ranges.', 'green-tea-leaves'],
    ],
    [['Assam flushes', 'First flush from March, second flush in May and June, then the rains and autumn flushes.'], ['Darjeeling flushes', 'First flush March–April, second flush May–June, monsoon and autumn to November.'], ['Nilgiri', 'Cropped most of the year; frost teas December–February.']],
    ['Flush, garden and lot number on the invoice.', 'The geographical-indication claim, and the paperwork behind it.', 'Residue testing against your market limits.', 'Leaf grade: whole leaf or broken.'],
  ),
  'nilgiri-tea': g(
    [
      ['Nilgiri (this page)', 'Orthodox and CTC; frost teas December–February.', 'Iced tea, blending and loose tea.'],
      ['Assam CTC', 'Stronger, maltier granules.', 'Teabags and chai.', 'assam-ctc-tea'],
      ['Assam orthodox', 'Whole leaf with a malty cup.', 'Premium loose tea.', 'assam-orthodox-tea'],
      ['Darjeeling tea', 'High-grown and floral.', 'Speciality packs.', 'darjeeling-tea'],
    ],
    [['Assam flushes', 'First flush from March, second flush in May and June, then the rains and autumn flushes.'], ['Darjeeling flushes', 'First flush March–April, second flush May–June, monsoon and autumn to November.'], ['Nilgiri', 'Cropped most of the year; frost teas December–February.']],
    ['CTC or orthodox, and the leaf grade.', 'Flush and garden, where the offer names them.', 'Residue testing against your market limits.', 'Moisture and the barrier of the pack.'],
  ),
  'green-tea-leaves': g(
    [
      ['Green tea leaves (this page)', 'From Assam, Darjeeling and the Nilgiris; moisture up to 7%.', 'Tea brands, blenders and extractors.'],
      ['Green tea extract', 'Powder with 50–98% polyphenols.', 'Supplements and drinks.', 'green-tea-extract'],
      ['Tulsi leaves', 'Aromatic herb, whole or tea-bag cut.', 'Blending with green tea.', 'tulsi-leaves'],
      ['Assam CTC tea', 'Fermented black granules for teabags and chai.', 'Black-tea ranges.', 'assam-ctc-tea'],
      ['Packed tea', 'Indian brands in retail packs.', 'Grocery shelves.', 'tea-instant-beverages'],
    ],
    null,
    ['Leaf grade: loose leaf or tea-bag cut.', 'Growing area named on the offer.', 'Moisture and stems.', 'Pesticide residue limits of your market.'],
  ),
  'ashwagandha-extract': g(
    [
      ['Ashwagandha extract (this page)', 'Powder with 1.5%, 2.5% or 5% withanolides by HPLC.', 'Capsules, tablets and functional foods.'],
      ['Ashwagandha root', 'Whole, cut or powder; typically 0.3–1.5% withanolides.', 'Teas, powders and extractors.', 'ashwagandha-root'],
      ['Bacopa extract', '20% or 50% bacosides.', 'Another standardised Indian herb.', 'bacopa-extract'],
      ['Curcumin extract', 'From turmeric.', 'Supplement ranges.', 'curcumin-extract'],
    ],
    null,
    ['Withanolide level: each step up costs more.', 'Test method: HPLC.', 'Root-only source: an FSSAI advisory of 16 April 2026 limits it to root and root extract, and Denmark does not allow it in supplements.', 'Heavy metals, up to 10 ppm in total.'],
  ),
  'reetha-soapnut': g(
    [
      ['Whole reetha', 'Dried soapnut fruit with the seed inside.', 'Retail packs.'],
      ['Deseeded shells', 'The part that holds the saponins; at least 10%.', 'Shampoo, soap and laundry makers.'],
      ['Reetha powder', 'Milled deseeded shells, ready to blend.', 'Hair-wash powders.', 'reetha-powder'],
      ['Amla, reetha and shikakai powders', 'Sold alone or blended; 150–200 mesh.', 'Hair-care brands.', 'hair-care-herb-powders'],
    ],
    null,
    ['Shell share: whole fruit includes the weight of the seed.', 'Saponin test on the shells.', 'Moisture, up to 10%.', 'Mesh, for powder.'],
  ),
  'manjistha-root': g(
    [
      ['Manjistha (this page)', 'Red roots and stems of Rubia cordifolia, whole or powder.', 'Natural red dye, cosmetics and Ayurvedic makers.'],
      ['Daruharidra', 'Yellow wood; at least 2% berberine.', 'Yellow colour and extraction.', 'daruharidra-stem'],
      ['Henna powder', 'Leaf dye; at least 1.5% lawsone.', 'Hair colour.', 'henna-powder'],
      ['Lodhra bark', 'Bark pieces or powder.', 'Cosmetic formulas.', 'lodhra-bark'],
    ],
    [['Harvest', 'October to early December, once the roots are two years old.']],
    ['Depth of the red colour.', 'Root only, or root and stem.', 'Moisture and soil.', 'Whole or powder.'],
  ),
  'henna-leaves': g(
    [
      ['Henna leaves (this page)', 'Dried Sojat leaf; at least 1.5% lawsone.', 'Millers and natural-dye buyers.'],
      ['Henna powder', 'Milled to 150–200 mesh.', 'Hair colour.', 'henna-powder'],
      ['Body art quality powder', '200+ mesh, triple sifted; at least 2.5% lawsone.', 'Mehndi artists and cones.', 'baq-henna-powder'],
      ['Neutral henna', 'Cassia obovata, a different plant that adds no colour.', 'Conditioning hair packs.', 'neutral-henna'],
    ],
    [['Cutting', 'Rain-fed henna gives one leaf cut a year.'], ['Weather', 'Rain on the ripe crop turns the leaf brownish yellow.']],
    ['Lawsone content.', 'Green leaf colour.', 'Stalks and sand up to 1%; total ash up to 11% and acid-insoluble ash up to 3%.', 'Crop year of the leaf.', 'USA: henna is permitted for colouring hair only (21 CFR 73.2190).'],
  ),
  'oud-salib': g(
    [
      ['Oud salib (this page)', 'Dried root of the Himalayan peony, Paeonia emodi; whole or powder.', 'Unani makers and herbal traders.'],
      ['Salep (sahlab)', 'Ground orchid tubers: a different plant. Orchids are listed by CITES, so trade needs permits.', 'Not in our range. Check which one you need.'],
      ['Akarkara root', 'Pungent, tingling root.', 'Unani and oral-care formulas.', 'akarkara-root'],
      ['Chobchini (China root)', 'Smilax china rhizome.', 'Unani formulas.', 'chobchini-root'],
    ],
    null,
    ['Botanical name on the order: oud salib is not salep.', 'Identity test.', 'Papers showing where the root was collected.', 'Moisture; whole root or powder.'],
  ),
  peppermint: g(
    [
      ['Peppermint (this page)', 'Strong and cool, with menthol; at least 1.0% v/w oil.', 'Herbal tea, flavouring and cosmetics.'],
      ['Spearmint', 'Sweeter and milder, with carvone; at least 0.5% v/w oil.', 'Middle Eastern food and drinks.', 'spearmint'],
      ['Tulsi leaves', 'Holy basil; at least 0.5% v/w oil.', 'Tea blends.', 'tulsi-leaves'],
      ['Lemongrass', 'Citrus aroma.', 'Tea blends and soups.', 'lemongrass'],
    ],
    null,
    ['Essential oil content.', 'Whole, rubbed or tea-bag cut.', 'Stems and foreign matter, up to 3%.', 'Freight: dried leaf is light, so the bag type decides the load.'],
  ),
  gokhru: g(
    [
      ['Gokhru (this page)', 'Dried Tribulus terrestris fruit, whole or powder.', 'Supplement and Ayurvedic makers.'],
      ['Gokhru powder', 'Milled fruit, 20–100 mesh.', 'Capsules, tablets and decoctions.', 'gokhru-powder'],
      ['Safed musli', 'Peeled white root; at least 3% saponins.', 'Supplement blends.', 'safed-musli'],
      ['Mucuna seeds', 'Kaunch; sold on L-DOPA content.', 'Extraction and blends.', 'mucuna-seeds'],
      ['Ashwagandha root', 'Sold on withanolides.', 'Supplement ranges.', 'ashwagandha-root'],
    ],
    [['Harvest', 'October, when the fruit is ripe and the crop is pulled up.']],
    ['Saponin content and the test method.', 'Fruit only, or whole plant.', 'Soil and stalks in the lot.', 'Total ash, up to 15%; acid-insoluble ash, up to 2%.'],
  ),
  // ── Roots ──
  'shatavari-root': g(
    [
      ['Shatavari (this page)', 'Dried root or powder; at least 3% saponins.', 'Ayurvedic and supplement makers.'],
      ['Safed musli', 'White, peeled root; at least 3% saponins.', 'Herbal and supplement makers.', 'safed-musli'],
      ['Ashwagandha root', 'Sold on withanolides.', 'Supplement ranges.', 'ashwagandha-root'],
      ['Licorice root', 'Sweet root; at least 2.5% glycyrrhizin.', 'Teas and sweets.', 'licorice-root'],
    ],
    null,
    ['Saponin content.', 'Peeled or unpeeled.', 'Colour and cleanliness.', 'Heavy-metal and microbiology reports.'],
  ),
  'safed-musli': g(
    [
      ['Safed musli (this page)', 'White, peeled tubers or powder; at least 3% saponins.', 'Herbal and supplement makers.'],
      ['Shatavari', 'Asparagus racemosus; at least 3% saponins.', 'Ayurvedic and supplement makers.', 'shatavari-root'],
      ['Ashwagandha root', 'Sold on withanolides.', 'Supplement ranges.', 'ashwagandha-root'],
      ['Gokhru', 'Dried fruit.', 'Supplements and Ayurvedic products.', 'gokhru'],
    ],
    [['Leaf fall', 'September–October; the tubers stay in the ground after that.'], ['Digging', 'March–April.']],
    ['White colour: well-peeled roots fetch the best price.', 'Thickness of the tubers.', 'Saponin test.', 'Moisture and insect damage.'],
  ),
  'licorice-root': g(
    [
      ['Licorice root (this page)', 'Sticks, cut root or powder; at least 2.5% glycyrrhizin.', 'Herbal tea, confectionery and extraction.'],
      ['Stevia leaves', 'Sweet leaf; at least 8% steviol glycosides.', 'Sweetener blends.', 'stevia-leaves'],
      ['Sariva', 'Vanilla-scented root.', 'Syrups and drinks.', 'sariva'],
      ['Fennel seeds', 'Sweet, anise-like seed.', 'Tea blends.', 'fennel-seeds'],
    ],
    [['Harvest', 'November–December, three to four years after planting.']],
    ['Glycyrrhizin content.', 'Sticks, tea cut or powder.', 'Moisture, up to 10%.', 'Origin of the lot: ask for it on the offer.'],
  ),
  'sarpagandha-root': g(
    [
      ['Sarpagandha (this page)', 'Dried Rauvolfia root; at least 0.15% total alkaloids.', 'Licensed pharma and Ayurvedic makers.'],
      ['Ashwagandha root', 'Mainly from cultivated fields.', 'Supplements.', 'ashwagandha-root'],
      ['Tagar', 'Indian valerian root.', 'Herbal formulas and extraction.', 'tagar-root'],
    ],
    null,
    ['Proof of cultivated source and an export permit, before any price is fixed.', 'Total alkaloid test.', 'Import licence rules in your country.', 'Root only, without stem.'],
  ),
  'kuth-root': g(
    [
      ['Kuth (this page)', 'Aromatic costus root, Saussurea costus; CITES-listed.', 'Perfumery and traditional formulas.'],
      ['Pushkarmool', 'Aromatic Himalayan root, Inula racemosa.', 'Ayurvedic formulas.', 'pushkarmool'],
      ['Vetiver root', 'Khus; earthy, aromatic root.', 'Perfumery, mats and syrups.', 'vetiver-root'],
      ['Nagarmotha', 'Fragrant tubers.', 'Incense.', 'musta-nagarmotha'],
    ],
    null,
    ['CITES permit and proof of cultivation.', 'EU: costus root oil may not be used as a fragrance in cosmetics (Regulation 1223/2009).', 'Time for permits: plan it into the shipment date.', 'Aroma and age of the root.', 'Identity test.'],
  ),
  sariva: g(
    [
      ['Sariva (this page)', 'Slender, vanilla-scented root, Hemidesmus indicus.', 'Syrups, herbal drinks and Ayurvedic makers.'],
      ['Chobchini', 'China root, Smilax china.', 'Unani formulas.', 'chobchini-root'],
      ['Vetiver root', 'Khus; earthy aroma.', 'Syrups and perfumery.', 'vetiver-root'],
      ['Licorice root', 'Sweet root.', 'Teas and confectionery.', 'licorice-root'],
    ],
    [['Harvest', 'December–January, from plants at least two and a half years old.']],
    ['Vanilla aroma.', 'Root thickness.', 'Soil and stem pieces.', 'Moisture.'],
  ),
  'akarkara-root': g(
    [
      ['Akarkara (this page)', 'Pellitory root, Anacyclus pyrethrum; tingling and pungent.', 'Oral-care, Ayurvedic and Unani makers.'],
      ['Neem bark', 'Bark pieces or powder.', 'Oral-care powders.', 'neem-bark'],
      ['Kulanjan', 'Sharp, ginger-pine rhizome.', 'Herbal formulas, teas and seasoning.', 'kulanjan'],
      ['Oud salib', 'Peony root.', 'Unani formulas.', 'oud-salib'],
    ],
    null,
    ['Tingling taste on a sample.', 'Identity test, with the botanical name on the order.', 'Moisture and insect damage.', 'Origin of the lot.'],
  ),
  'ipecac-root': g(
    [
      ['Ipecac root (this page)', 'Dried Carapichea ipecacuanha root.', 'Pharma companies extracting emetine.'],
      ['Sarpagandha', 'Another alkaloid root; needs permits.', 'Pharma extraction.', 'sarpagandha-root'],
      ['Vasa leaves', 'Leaf used in Ayurvedic syrups.', 'Syrup makers.', 'vasa-adusa'],
    ],
    null,
    ['Alkaloid content on your specification.', 'Pharmacopoeia named in the contract.', 'Buyer documents: supply is controlled.', 'Clear “not for food” marking.'],
  ),
  pushkarmool: g(
    [
      ['Pushkarmool (this page)', 'Aromatic Himalayan root, Inula racemosa.', 'Ayurvedic makers.'],
      ['Kuth', 'Himalayan aromatic root; CITES-listed.', 'Perfumery, with permits.', 'kuth-root'],
      ['Tagar', 'Indian valerian.', 'Herbal and fragrance products.', 'tagar-root'],
      ['Chitrak', 'White leadwort root.', 'Ayurvedic formulas.', 'chitrak-root'],
    ],
    [['Harvest', 'October–November in Kashmir, about a year and a half after planting.']],
    ['Identity test, with Inula racemosa on the order.', 'Cultivated source.', 'Aroma.', 'Moisture.'],
  ),
  'chitrak-root': g(
    [
      ['Chitrak (this page)', 'Dried Plumbago zeylanica root.', 'Ayurvedic and herbal makers.'],
      ['Nishoth', 'Turpeth root.', 'Ayurvedic formulas.', 'nishoth-root'],
      ['Pushkarmool', 'Aromatic root.', 'Ayurvedic formulas.', 'pushkarmool'],
      ['Kutja', 'Dried root and bark.', 'Ayurvedic formulas.', 'kutja-root'],
    ],
    [['Harvest', 'June, about 12 months after sowing; the roots are dried in shade.']],
    ['Plumbagin test, if you need it.', 'Root only, without stem.', 'Moisture and foreign matter.'],
  ),
  'kutja-root': g(
    [
      ['Kutja (this page)', 'Dried root and bark of Holarrhena pubescens.', 'Ayurvedic makers.'],
      ['Bael fruit', 'Dried slices or powder.', 'Drinks and Ayurvedic products.', 'bael'],
      ['Neem bark', 'Bark pieces or powder.', 'Oral care and cosmetics.', 'neem-bark'],
      ['Arjuna bark', 'At least 15% tannins.', 'Supplement makers.', 'arjuna-bark'],
    ],
    null,
    ['Root or bark: name the part on the order.', 'Alkaloid test.', 'Identity test.', 'Moisture and cleanliness.'],
  ),
  'nishoth-root': g(
    [
      ['Nishoth (this page)', 'Turpeth root, Operculina turpethum.', 'Ayurvedic and herbal makers.'],
      ['Chitrak', 'Leadwort root.', 'Ayurvedic formulas.', 'chitrak-root'],
      ['Senna leaves', 'Leaf sold on sennosides.', 'Teas and extraction.', 'senna-leaves'],
      ['Triphala', 'Three-fruit powder.', 'Ready blends.', 'triphala'],
    ],
    [['Harvest', 'March–April, when the plants begin to dry.']],
    ['Root only, or root with stem.', 'Identity test.', 'Resin content, if your formula states it.', 'Moisture and soil.'],
  ),
  'kutki-root': g(
    [
      ['Kutki (this page)', 'Bitter Himalayan rhizome, Picrorhiza kurroa; permit needed.', 'Ayurvedic and extract makers.'],
      ['Kalmegh', 'Bitter cultivated herb; at least 1% andrographolides.', 'Supplements and extraction.', 'kalmegh'],
      ['Chirata', 'Bitter Himalayan herb; restricted too.', 'Ayurvedic formulas.', 'chirata'],
    ],
    [['Harvest', 'September, when the leaves start to dry.']],
    ['Proof of cultivated source and an export permit.', 'Identity test.', 'Moisture and soil.', 'Permit time before shipment.'],
  ),
  'tagar-root': g(
    [
      ['Tagar (this page)', 'Indian valerian, Valeriana jatamansi; aromatic root.', 'Herbal formulas, fragrance and extraction.'],
      ['Jatamansi', 'Spikenard rhizome; CITES-listed.', 'Perfumery, with permits.', 'jatamansi-root'],
      ['Vetiver root', 'Earthy perfume root.', 'Perfumery and mats.', 'vetiver-root'],
      ['Vacha', 'Sweet flag rhizome.', 'Fragrance.', 'vacha'],
    ],
    [['Harvest', 'September–October; a two-year crop yields about twice as much as a one-year crop.']],
    ['Species named on the order: jatamansi is a different plant.', 'Aroma.', 'Fast drying without overheating.', 'Moisture.'],
  ),
  'jatamansi-root': g(
    [
      ['Jatamansi (this page)', 'Spikenard rhizome, Nardostachys jatamansi; CITES-listed.', 'Perfumery and Ayurvedic oils.'],
      ['Tagar', 'Indian valerian; a different plant.', 'Herbal formulas and fragrance.', 'tagar-root'],
      ['Kapoor kachri', 'Fragrant slices.', 'Hair powders and incense.', 'kapoor-kachri'],
      ['Nagarmotha', 'Fragrant tubers.', 'Incense and perfumery.', 'musta-nagarmotha'],
    ],
    [['Harvest', 'October, after the leaves die back.']],
    ['CITES permit and proof of cultivation.', 'Aroma and oil content.', 'Fibre and soil on the rhizome.', 'Permit time before shipment.'],
  ),
  'pilizari-root': g(
    [
      ['Pilizari (this page)', 'Dried root sold by its trade name.', 'Unani and Ayurvedic makers.'],
      ['Daruharidra', 'Yellow wood, Berberis aristata.', 'Buyers who need berberine.', 'daruharidra-stem'],
      ['Chobchini', 'Smilax china rhizome.', 'Unani formulas.', 'chobchini-root'],
    ],
    null,
    ['Botanical name: send us the one your formula needs.', 'Sample approved before the order.', 'Identity test on the lot.', 'Moisture and foreign matter.'],
  ),
  'chobchini-root': g(
    [
      ['Chobchini (this page)', 'China root, Smilax china; dried rhizome pieces.', 'Unani and Ayurvedic makers.'],
      ['Sariva', 'Indian sarsaparilla; vanilla scent.', 'Syrups and drinks.', 'sariva'],
      ['Oud salib', 'Himalayan peony root.', 'Unani formulas.', 'oud-salib'],
      ['Licorice root', 'Sweet root.', 'Teas.', 'licorice-root'],
    ],
    null,
    ['Botanical name on the order, and an identity test.', 'Piece size and colour inside.', 'Origin of the lot.', 'Moisture and insect damage.'],
  ),
  'pakhanved-root': g(
    [
      ['Pakhanved (this page)', 'Pashanbhed rhizome, Bergenia ciliata, from the Himalayas.', 'Ayurvedic makers.'],
      ['Bhumyamalaki', 'Whole dried herb.', 'Herbal teas and Ayurvedic products.', 'bhumyamalaki'],
      ['Gokhru', 'Dried fruit.', 'Ayurvedic blends.', 'gokhru'],
      ['Punarnava', 'Herb and root.', 'Ayurvedic formulas.', 'punarnava'],
    ],
    null,
    ['Botanical name on the order, and an identity test.', 'Documented source.', 'Moisture.', 'Foreign matter.'],
  ),
  'coleus-root': g(
    [
      ['Coleus root (this page)', 'Whole, cut or powder; at least 0.5% forskolin.', 'Forskolin extraction.'],
      ['Coleus extract', '10% or 20% forskolin by HPLC.', 'Supplement makers.', 'forskolin-extract'],
      ['Ashwagandha root', 'Sold on withanolides.', 'Extraction.', 'ashwagandha-root'],
    ],
    [['Crop length', 'Ready about 130–150 days after planting.']],
    ['Forskolin test by HPLC: extractors pay on this.', 'Moisture, up to 10%.', 'Cut size for your extractor.', 'Farm source in Karnataka or Tamil Nadu.'],
  ),
  // ── Rhizomes ──
  zedoary: g(
    [
      ['Zedoary (this page)', 'Kachura, Curcuma zedoaria; slices or powder with a camphor-ginger aroma.', 'Herbal, cosmetic and aromatic products.'],
      ['Wild turmeric', 'Kasturi haldi; fragrant.', 'Face packs and soaps.', 'wild-turmeric'],
      ['Mango ginger', 'Raw-mango aroma.', 'Pickles.', 'mango-ginger'],
      ['Turmeric fingers', 'The cooking and colour spice.', 'Food.', 'turmeric-fingers'],
    ],
    null,
    ['Botanical name on the order: zedoary is also sold as white turmeric.', 'Aroma.', 'Slice thickness and colour.', 'Moisture.'],
  ),
  'kapoor-kachri': g(
    [
      ['Kapoor kachri (this page)', 'Hedychium spicatum; fragrant slices or powder.', 'Herbal hair powders, incense and Ayurvedic products.'],
      ['Zedoary (kachura)', 'Camphor-ginger aroma.', 'Cosmetics.', 'zedoary'],
      ['Nagarmotha', 'Fragrant nut-grass tubers.', 'Incense and perfumery.', 'musta-nagarmotha'],
      ['Hair-care herb powders', 'Amla, reetha and shikakai.', 'The base of a hair pack.', 'hair-care-herb-powders'],
    ],
    [['Harvest', 'October–November of the second season.']],
    ['Aroma.', 'Slice size.', 'Soil and skin.', 'Slices or powder, and the mesh.'],
  ),
  kulanjan: g(
    [
      ['Kulanjan (this page)', 'Greater galangal, Alpinia galanga; whole or sliced.', 'Thai cooking, teas and herbal formulas.'],
      ['Dry ginger', 'Dried ginger root.', 'Spice blends.', 'dry-ginger'],
      ['Mango ginger', 'Mild, raw-mango aroma.', 'Pickles.', 'mango-ginger'],
      ['Vacha (calamus)', 'Aromatic, but not allowed in food in the USA.', 'Fragrance.', 'vacha'],
    ],
    [['Harvest', 'Late February, when the crop is about 12 months old.']],
    ['Greater or lesser galangal: name it on the order.', 'Aroma and pungency.', 'Slice size.', 'Food tests, if it is for cooking.'],
  ),
  'musta-nagarmotha': g(
    [
      ['Nagarmotha (this page)', 'Musta; fragrant nut-grass tubers or powder.', 'Incense, perfumery and Ayurvedic products.'],
      ['Vetiver root', 'Khus; earthy aroma.', 'Perfumery and syrups.', 'vetiver-root'],
      ['Kapoor kachri', 'Fragrant ginger-lily slices.', 'Hair powders.', 'kapoor-kachri'],
      ['Jatamansi', 'Spikenard; CITES-listed.', 'Perfumery, with permits.', 'jatamansi-root'],
    ],
    null,
    ['Species: Cyperus rotundus or scariosus.', 'Aroma.', 'Root hairs and soil.', 'Tubers or powder.'],
  ),
  // ── Barks and woods ──
  'arjuna-bark': g(
    [
      ['Arjuna bark (this page)', 'Pieces or powder; at least 15% tannins.', 'Ayurvedic and supplement makers.'],
      ['Ashoka bark', 'Identity-tested bark.', 'Ayurvedic formulas.', 'ashoka-bark'],
      ['Haritaki', 'Tannin-rich fruit.', 'Triphala and tanning.', 'haritaki'],
      ['Arjuna bark powder', 'Milled bark, 40–100 mesh.', 'Capsule, tea and churna packers.', 'arjuna-bark-powder'],
    ],
    [['Collection', 'Winter, from trees about ten years old and more.']],
    ['Tannin test.', 'Acid-insoluble ash, up to 1%; total ash is naturally high, up to 25%.', 'Thickness and age of the bark.', 'Heavy metals.'],
  ),
  'ashoka-bark': g(
    [
      ['Ashoka bark (this page)', 'Saraca asoca; pieces or powder.', 'Ayurvedic makers.'],
      ['Arjuna bark', 'At least 15% tannins.', 'Supplement makers.', 'arjuna-bark'],
      ['Lodhra bark', 'Symplocos racemosa.', 'Ayurvedic and cosmetic formulas.', 'lodhra-bark'],
      ['Shatavari', 'Root sold on saponins.', 'Ayurvedic ranges.', 'shatavari-root'],
    ],
    null,
    ['TLC identity test: look-alike barks are common.', 'Pieces are easier to identify than powder.', 'Total ash, up to 11%.', 'Documented source.'],
  ),
  'daruharidra-stem': g(
    [
      ['Daruharidra (this page)', 'Yellow Berberis aristata wood; at least 2% berberine.', 'Extraction, Ayurvedic makers and natural colour.'],
      ['Manjistha', 'Red root dye.', 'Red shades and cosmetics.', 'manjistha-root'],
      ['Turmeric fingers', 'Yellow food colour.', 'Food.', 'turmeric-fingers'],
      ['Acacia catechu', 'Kattha; heartwood extract.', 'Dyeing and tanning.', 'acacia-catechu'],
    ],
    null,
    ['Berberine test.', 'Stem or root: name the part.', 'Bright yellow colour inside.', 'Chip size for extraction.'],
  ),
  'lodhra-bark': g(
    [
      ['Lodhra bark (this page)', 'Symplocos racemosa; pieces or powder.', 'Ayurvedic and cosmetic makers.'],
      ['Manjistha', 'Red root and stem.', 'Face packs and dye.', 'manjistha-root'],
      ['Ashoka bark', 'Saraca asoca.', 'Ayurvedic formulas.', 'ashoka-bark'],
      ['Arjuna bark', 'Tannin-rich bark.', 'Supplements.', 'arjuna-bark'],
    ],
    null,
    ['Identity test.', 'Fine mesh, for face packs.', 'Total ash, up to 12%.', 'Moisture and foreign matter.'],
  ),
  'gambhari-bark': g(
    [
      ['Gambhari bark (this page)', 'Gmelina arborea; bark pieces.', 'Dashamoola and other Ayurvedic formulas.'],
      ['Bael fruit', 'Dried slices or powder.', 'Drinks and Ayurvedic products.', 'bael'],
      ['Gokhru', 'Dried fruit or powder.', 'Ayurvedic blends.', 'gokhru'],
      ['Dashmool', 'All ten roots and barks in one mix.', 'Kwath and oil makers.', 'dashmool'],
    ],
    null,
    ['Stem bark or root bark: say which your formula needs.', 'Identity test.', 'Total ash, up to 11%; acid-insoluble ash, up to 0.3%.', 'Moisture and cleanliness.'],
  ),
  'neem-bark': g(
    [
      ['Neem bark (this page)', 'Pieces or powder.', 'Oral-care, cosmetic and Ayurvedic products.'],
      ['Neem leaves', 'Whole leaf or powder.', 'Cosmetics, pet care and farming.', 'neem-leaves'],
      ['Neem seeds', 'Kernels hold 35–45% oil.', 'Oil pressing.', 'neem-seeds'],
      ['Akarkara root', 'Tingling root.', 'Oral-care blends.', 'akarkara-root'],
    ],
    null,
    ['Inner bark or whole bark.', 'Mesh, for tooth powders.', 'Total ash, up to 7%.', 'Moisture.'],
  ),
  'acacia-catechu': g(
    [
      ['Kattha (this page)', 'Heartwood extract or bark of Senegalia catechu.', 'Paan, dyeing and tanning.'],
      ['Haritaki', 'Tannin-rich fruit.', 'Tanning and triphala.', 'haritaki'],
      ['Pomegranate peel', 'Dried rind.', 'Natural dyes.', 'pomegranate-peel'],
      ['Daruharidra', 'Yellow wood.', 'Yellow dye.', 'daruharidra-stem'],
    ],
    null,
    ['Catechin content.', 'Food grade for paan, or industrial grade.', 'Extract or bark.', 'Moisture, up to 12%.'],
  ),
  devdaru: g(
    [
      ['Devdaru (this page)', 'Deodar cedar heartwood; export depends on how customs classes the lot.', 'Incense, Ayurvedic oils and perfumery.'],
      ['Nagarmotha', 'Fragrant tubers.', 'Incense and perfumery.', 'musta-nagarmotha'],
      ['Benzoin (loban)', 'Loban resin.', 'Incense.', 'benzoin-resin'],
      ['Vetiver root', 'Earthy root.', 'Perfumery.', 'vetiver-root'],
    ],
    null,
    ['Customs classification and legal source of the wood, before any price is fixed.', 'Chips or powder; mesh for incense sticks.', 'Aroma and oil in the wood.', 'Plant-health rules for wood in your country.'],
  ),
  'indian-horse-chestnut': g(
    [
      ['Indian horse chestnut (this page)', 'Aesculus indica; seeds or bark.', 'Herbal and cosmetic extraction.'],
      ['Reetha shells', 'At least 10% saponins.', 'Soap and shampoo.', 'reetha-soapnut'],
      ['Gotu kola', 'At least 0.5% asiaticoside.', 'Cosmetic extracts.', 'gotu-kola'],
    ],
    null,
    ['Species on the order: Aesculus indica, not the European Aesculus hippocastanum.', 'Seed or bark.', 'Moisture, up to 10%.', 'Identity test.'],
  ),
  // ── Leaves and herbs ──
  'tulsi-leaves': g(
    [
      ['Tulsi (this page)', 'Holy basil; whole, tea-bag cut or powder; at least 0.5% v/w oil.', 'Herbal tea brands.'],
      ['Tulsi powder', 'Milled leaf, 60–100 mesh.', 'Capsules, drink mixes and face packs.', 'tulsi-powder'],
      ['Sweet basil', 'The Italian kitchen herb.', 'Seasonings.', 'basil-leaves'],
      ['Peppermint', 'Menthol; at least 1.0% v/w oil.', 'Tea blends.', 'peppermint'],
      ['Lemongrass', 'Citrus aroma.', 'Tea blends.', 'lemongrass'],
    ],
    null,
    ['Aroma and essential oil.', 'Colour, and the cut you need.', 'Stems, up to 3%.', 'Pesticide residues and microbiology.'],
  ),
  'neem-leaves': g(
    [
      ['Neem leaves (this page)', 'Shade-dried leaf or powder.', 'Cosmetics, pet care and farm products.'],
      ['Neem leaf powder', 'Milled leaf, 60–100 mesh.', 'Face packs, soap and capsules.', 'neem-leaf-powder'],
      ['Neem bark', 'Pieces or powder.', 'Oral care.', 'neem-bark'],
      ['Neem seeds', 'Kernels hold 35–45% oil.', 'Oil and farm inputs.', 'neem-seeds'],
      ['Tulsi leaves', 'Aromatic leaf.', 'Tea.', 'tulsi-leaves'],
    ],
    null,
    ['Green colour.', 'Stems, up to 3%.', 'Mesh, for face packs.', 'Use on the label: rules differ for cosmetic and pesticide products.'],
  ),
  brahmi: g(
    [
      ['Brahmi (this page)', 'Bacopa monnieri herb or powder; at least 2% bacosides.', 'Supplements and Ayurvedic products.'],
      ['Brahmi powder', 'Milled bacopa herb, 60–100 mesh.', 'Capsules and hair packs.', 'brahmi-powder'],
      ['Bacopa extract', '20% or 50% bacosides.', 'Capsules.', 'bacopa-extract'],
      ['Gotu kola', 'Centella asiatica; a different plant.', 'Teas and cosmetics.', 'gotu-kola'],
      ['Shankhpushpi', 'Whole dried herb.', 'Syrups.', 'shankhpushpi'],
    ],
    [['Harvest', '75–90 days after planting; September–October is best.'], ['Storage', 'Bacosides start to fall after about six months.']],
    ['Botanical name on the order: Bacopa monnieri.', 'Bacoside test and date.', 'Heavy metals: brahmi grows in wet land.', 'Microbiology.'],
  ),
  bhringraj: g(
    [
      ['Bhringraj (this page)', 'Eclipta prostrata; whole herb or powder.', 'Hair oils and hair-care products.'],
      ['Bhringraj powder', 'Milled herb, 60–100 mesh.', 'Hair packs and shampoo bars.', 'bhringraj-powder'],
      ['Amla', 'Indian gooseberry.', 'Hair oils and food.', 'amla'],
      ['Hair-care herb powders', 'Amla, reetha and shikakai; 150–200 mesh.', 'Hair-wash powders.', 'hair-care-herb-powders'],
      ['Henna powder', 'Leaf dye.', 'Hair colour.', 'henna-powder'],
    ],
    null,
    ['Dark green colour.', 'Acid-insoluble ash, up to 11%: it shows soil.', 'Whole herb for oil, fine powder for packs.', 'Moisture and cleanliness.'],
  ),
  'vasa-adusa': g(
    [
      ['Vasa (this page)', 'Adusa or Malabar nut leaf, Justicia adhatoda.', 'Ayurvedic syrup makers.'],
      ['Tulsi leaves', 'Aromatic leaf.', 'Teas and syrups.', 'tulsi-leaves'],
      ['Licorice root', 'Sweet root.', 'Syrups.', 'licorice-root'],
      ['Kalmegh', 'Bitter herb.', 'Supplements.', 'kalmegh'],
    ],
    null,
    ['Vasicine test, on request.', 'Green leaf colour.', 'Stems, up to 3%.', 'Whole leaf or powder.'],
  ),
  nirgundi: g(
    [
      ['Nirgundi (this page)', 'Vitex negundo leaf or powder.', 'Herbal oils and Ayurvedic products.'],
      ['Eucalyptus leaves', 'Strong cineole aroma.', 'Steam blends and distillation.', 'eucalyptus-leaves'],
      ['Bala root', 'Root for Ayurvedic oils.', 'Oils.', 'bala-root'],
      ['Neem leaves', 'Leaf or powder.', 'Cosmetics.', 'neem-leaves'],
    ],
    null,
    ['Botanical name on the order: Vitex negundo.', 'Leaf only, or leaf and stem.', 'Aroma.', 'Moisture.'],
  ),
  kalmegh: g(
    [
      ['Kalmegh (this page)', 'Andrographis paniculata; herb or powder with at least 1% andrographolides.', 'Extraction and supplements.'],
      ['Andrographis extract', '10% or 30% andrographolides.', 'Capsules.', 'andrographis-extract'],
      ['Chirata', 'Bitter Himalayan herb; restricted.', 'Ayurvedic formulas.', 'chirata'],
      ['Giloy', 'Dried stem or powder.', 'Ayurvedic powders.', 'giloy'],
    ],
    [['Harvest', 'About 120 days after sowing, when most plants are in flower.']],
    ['Andrographolide test.', 'Leaf and stem share.', 'Green colour.', 'Moisture.'],
  ),
  chirata: g(
    [
      ['Chirata (this page)', 'Bitter Himalayan herb, Swertia chirayita; restricted.', 'Ayurvedic makers.'],
      ['Kalmegh', 'Green chiretta; cultivated in India.', 'Supplements and extraction.', 'kalmegh'],
      ['Kutki', 'Bitter rhizome; permit needed too.', 'Ayurvedic and extract makers.', 'kutki-root'],
    ],
    [['Harvest', 'October–November, when the seed capsules have formed.']],
    ['Cultivated source and export permission.', 'Identity test: kalmegh is also called green chiretta.', 'Bitterness.', 'Moisture and soil.'],
  ),
  shankhpushpi: g(
    [
      ['Shankhpushpi (this page)', 'Convolvulus prostratus; whole herb or powder.', 'Ayurvedic syrups and tonics.'],
      ['Brahmi', 'At least 2% bacosides.', 'Supplements.', 'brahmi'],
      ['Gotu kola', 'Centella asiatica.', 'Teas and cosmetics.', 'gotu-kola'],
      ['Vacha', 'Aromatic rhizome.', 'Fragrance and Ayurvedic makers.', 'vacha'],
    ],
    null,
    ['Botanical name on the order: Convolvulus prostratus.', 'Identity test.', 'Soil and foreign matter.', 'Herb or powder.'],
  ),
  punarnava: g(
    [
      ['Punarnava (this page)', 'Boerhavia diffusa; herb, root or powder.', 'Ayurvedic and herbal makers.'],
      ['Gokhru', 'Dried fruit.', 'Ayurvedic blends.', 'gokhru'],
      ['Bhumyamalaki', 'Whole herb.', 'Herbal teas.', 'bhumyamalaki'],
      ['Pakhanved', 'Himalayan rhizome.', 'Ayurvedic formulas.', 'pakhanved-root'],
    ],
    null,
    ['Root or whole herb: say which.', 'Identity test.', 'Total ash, up to 15% for the plant and 10% for the root.', 'Moisture.'],
  ),
  giloy: g(
    [
      ['Giloy (this page)', 'Guduchi, Tinospora cordifolia; dried stem or powder.', 'Ayurvedic and supplement makers.'],
      ['Giloy powder', 'Milled stem, 20–100 mesh.', 'Capsules, tablets and decoctions.', 'giloy-powder'],
      ['Tulsi leaves', 'Aromatic leaf.', 'Tea blends with giloy.', 'tulsi-leaves'],
      ['Kalmegh', 'At least 1% andrographolides.', 'Extraction.', 'kalmegh'],
      ['Ashwagandha root', 'Sold on withanolides.', 'Supplement ranges.', 'ashwagandha-root'],
    ],
    [['Harvest', 'Autumn, when the stem is more than 2.5 cm thick.']],
    ['Identity test: Tinospora cordifolia.', 'Stem thickness.', 'Total ash, up to 16%; acid-insoluble ash, up to 3%.', 'Microbiology.'],
  ),
  'moringa-leaves': g(
    [
      ['Moringa leaves (this page)', 'Whole or tea-bag cut; 20–28% protein.', 'Herbal tea and further milling.'],
      ['Moringa leaf powder', 'Milled leaf.', 'Smoothies, capsules and food.', 'moringa-leaf-powder'],
      ['Moringa extract', '10 : 1 ratio extract.', 'Drinks and supplements.', 'moringa-extract'],
      ['Moringa seeds', 'Whole seed.', 'Oil pressing.', 'moringa-seeds'],
    ],
    null,
    ['Green colour.', 'Stems, up to 3%.', 'Tea-bag cut size and dust.', 'Microbiology and pesticide residues.'],
  ),
  spearmint: g(
    [
      ['Spearmint (this page)', 'Sweet and mild, with carvone; at least 0.5% v/w oil.', 'Middle Eastern cooking, tea and confectionery.'],
      ['Peppermint', 'Stronger and cooler; at least 1.0% v/w oil.', 'Tea and flavouring.', 'peppermint'],
      ['Sweet basil', 'Rubbed or whole.', 'Herb seasonings.', 'basil-leaves'],
      ['Green tea leaves', 'Loose leaf or tea-bag cut.', 'Mint tea blends.', 'green-tea-leaves'],
    ],
    null,
    ['Species on the label: spearmint or peppermint.', 'Whole, rubbed or tea-bag cut.', 'Green colour.', 'Stems, up to 3%; foreign matter, up to 1%.'],
  ),
  'gotu-kola': g(
    [
      ['Gotu kola (this page)', 'Centella asiatica; herb, cut or powder; at least 0.5% asiaticoside.', 'Teas, supplements and cosmetics.'],
      ['Gotu kola powder', 'Milled leaf or whole herb.', 'Smoothies, capsules and masks.', 'gotu-kola-powder'],
      ['Brahmi', 'Bacopa monnieri; a different plant.', 'Supplements.', 'brahmi'],
      ['Aloe vera', 'Dried leaf or powder.', 'Cosmetics.', 'aloe-vera-leaf'],
      ['Shankhpushpi', 'Whole herb.', 'Ayurvedic syrups.', 'shankhpushpi'],
    ],
    [['Harvest', 'About 90 days after planting, cut by hand in dry weather.']],
    ['Asiaticoside test.', 'Botanical name on the order: Centella asiatica.', 'Soil and heavy metals.', 'Leaf only or whole herb.'],
  ),
  bhumyamalaki: g(
    [
      ['Bhumyamalaki (this page)', 'Bhumi amla or stonebreaker; whole herb, cut or powder.', 'Ayurvedic and herbal-tea makers.'],
      ['Amla', 'Indian gooseberry: a fruit, not this herb.', 'Food and hair care.', 'amla'],
      ['Punarnava', 'Herb and root.', 'Ayurvedic formulas.', 'punarnava'],
      ['Pakhanved', 'Himalayan rhizome.', 'Ayurvedic formulas.', 'pakhanved-root'],
    ],
    [['Harvest', '80–90 days after planting, when the plant is in fruit.']],
    ['Species: Phyllanthus niruri or amarus.', 'Leaf share.', 'Soil and roots.', 'Whole, tea cut or powder.'],
  ),
  'aloe-vera-leaf': g(
    [
      ['Dried aloe leaf (this page)', 'Dehydrated leaf or powder.', 'Cosmetics, hair care and herbal products.'],
      ['Aloe vera extract', '200 : 1 gel powder; aloin up to 0.1 ppm.', 'Drinks and clear cosmetics.', 'aloe-vera-extract'],
      ['Gotu kola', 'Herb, cut or powder.', 'Cosmetics.', 'gotu-kola'],
      ['Neem leaves', 'Leaf or powder.', 'Face packs.', 'neem-leaves'],
    ],
    null,
    ['Aloin content, and the limit in your market.', 'Cosmetic or food use.', 'Colour.', 'Moisture and microbiology.'],
  ),
  'senna-leaves': g(
    [
      ['Senna leaves (this page)', 'Tinnevelly leaf; typically 1.5–3.0% sennosides.', 'Herbal tea makers and extractors.'],
      ['Senna pods', 'At least 2.5% sennosides.', 'Teas and extraction at a higher level.', 'senna-pods'],
      ['Senna leaf powder', '60–80 mesh.', 'Capsules and blends.', 'senna-leaf-powder'],
      ['Senna extract', '20% sennosides.', 'Pharma makers.', 'senna-extract'],
    ],
    [['First cut', 'About two to three months after sowing.'], ['Later cuts', 'About every 30 days.']],
    ['Sennoside test by HPLC.', 'Leaf size and green colour.', 'Stems and pods left in the leaf.', 'EU: not allowed in food or supplements from 6 January 2027 (Regulation 2026/2761). Elsewhere, check whether senna is a medicine or a food.'],
  ),
  'senna-pods': g(
    [
      ['Senna pods (this page)', 'Whole or cut; at least 2.5% sennosides.', 'Herbal teas and extraction.'],
      ['Senna leaves', 'Typically 1.5–3.0% sennosides.', 'Tea bags.', 'senna-leaves'],
      ['Senna extract', '20% sennosides.', 'Tablets.', 'senna-extract'],
    ],
    [['First picking', 'About two to three months after sowing.'], ['Later pickings', 'About every 30 days.']],
    ['Hand-picked, machine-cleaned pods.', 'Sennoside test.', 'Pod colour and size.', 'Broken pods and seed.', 'EU: not allowed in food or supplements from 6 January 2027 (Regulation 2026/2761).'],
  ),
  'senna-leaf-powder': g(
    [
      ['Senna leaf powder (this page)', '60–80 mesh; at least 1.5% sennosides.', 'Capsules and herbal blends.'],
      ['Senna leaves', 'Whole or tea-bag cut.', 'Teas.', 'senna-leaves'],
      ['Senna extract', '20% sennosides.', 'Tablets.', 'senna-extract'],
      ['Psyllium husk powder', 'Fibre powder.', 'Fibre blends.', 'psyllium-husk-powder'],
    ],
    [['Leaf harvest', 'First cut about two to three months after sowing, then about every 30 days.']],
    ['Sennoside test on the powder, not only on the leaf.', 'Mesh.', 'Microbiology; ask about steam treatment.', 'EU: not allowed in food or supplements from 6 January 2027 (Regulation 2026/2761). Elsewhere, check whether senna is a medicine or a food.'],
  ),
  'curry-leaves': g(
    [
      ['Dried curry leaves (this page)', 'Green, aromatic leaf or powder.', 'South Indian cooking, blends and hair oils.'],
      ['Curry leaf powder', 'Ground leaf, about 60 mesh.', 'Seasonings, snacks and ready mixes.', 'curry-leaf-powder'],
      ['Bay leaves', 'Whole leaf for rice and stocks.', 'Biryani and soups.', 'bay-leaves'],
      ['Mustard seeds', 'Everyday tadka seed.', 'Tempering.', 'mustard-seeds'],
      ['Bhringraj', 'Dried herb.', 'Hair oils.', 'bhringraj'],
    ],
    null,
    ['Green colour.', 'Aroma after rehydrating.', 'EU: half of Indian curry-leaf lots are checked for pesticide residues on arrival (Regulation 2019/1793).', 'Whole leaf or powder.'],
  ),
  lemongrass: g(
    [
      ['Lemongrass (this page)', 'Cut or tea-bag cut; citrus aroma.', 'Herbal tea, soups and fragrance.'],
      ['Peppermint', 'Menthol leaf.', 'Tea blends.', 'peppermint'],
      ['Tulsi leaves', 'Holy basil.', 'Tea blends.', 'tulsi-leaves'],
      ['Kulanjan (galangal)', 'Sharp, ginger-pine rhizome.', 'Asian cooking.', 'kulanjan'],
    ],
    [['First cut', 'About 90 days after planting.'], ['Later cuts', 'Every 75–90 days.']],
    ['Citral aroma.', 'Cut size.', 'Green, not straw-yellow, colour.', 'Dust in tea-bag cut.'],
  ),
  'stevia-leaves': g(
    [
      ['Stevia leaves (this page)', 'Dried leaf or powder; at least 8% steviol glycosides.', 'Teas, sweetener blends and extraction.'],
      ['Licorice root', 'Sweet root; at least 2.5% glycyrrhizin.', 'Tea and confectionery.', 'licorice-root'],
      ['Jaggery powder', 'Unrefined cane sweetener.', 'Bakery and tea.', 'jaggery-powder'],
    ],
    null,
    ['USA: whole leaf and crude extracts are under Import Alert 45-06; purified glycosides are the accepted sweetener.', 'Steviol glycoside test.', 'Green colour and low stem.', 'Leaf rules in your country, before you order.'],
  ),
  'eucalyptus-leaves': g(
    [
      ['Eucalyptus leaves (this page)', 'Whole or cut dried leaf.', 'Steam blends, teas and distillation.'],
      ['Peppermint', 'Menthol leaf.', 'Teas.', 'peppermint'],
      ['Nirgundi', 'Vitex leaf.', 'Herbal oils.', 'nirgundi'],
      ['Rosemary', 'At least 0.8% v/w oil.', 'Seasonings and extraction.', 'rosemary'],
    ],
    null,
    ['Cineole aroma.', 'Species on the order: Eucalyptus globulus.', 'Cut size.', 'Twigs and moisture.'],
  ),
  'basil-leaves': g(
    [
      ['Sweet basil (this page)', 'Rubbed or whole green leaf.', 'Italian seasonings and sauces.'],
      ['Oregano', 'Sharper; at least 1.8% v/w oil.', 'Pizza seasoning.', 'oregano'],
      ['Tulsi', 'Holy basil; a different plant.', 'Herbal tea.', 'tulsi-leaves'],
      ['Basil seeds', 'Sabja; swells in water.', 'Drinks.', 'basil-seeds'],
    ],
    null,
    ['Green colour.', 'Rubbed size.', 'Yellow or brown leaves, up to 5%.', 'Steam treatment and microbiology.'],
  ),
  rosemary: g(
    [
      ['Rosemary (this page)', 'Whole or cut needles; at least 0.8% v/w oil.', 'Meat seasoning, teas and extraction.'],
      ['Thyme', 'Rubbed or cut leaf; at least 1.0% v/w oil.', 'Stuffing and herb blends.', 'thyme'],
      ['Sage', 'Rubbed or cut leaf; at least 1.5% v/w oil.', 'Sausage seasoning.', 'sage'],
      ['Oregano', 'At least 1.8% v/w oil.', 'Pizza seasoning.', 'oregano'],
    ],
    null,
    ['Whole needles or cut size.', 'Brown leaves, up to 10%, and woody stems.', 'Oil content.', 'Microbiology for meat makers.'],
  ),
  oregano: g(
    [
      ['Oregano (this page)', 'Rubbed or cut; at least 1.8% v/w oil in whole leaf.', 'Pizza, pasta and Mediterranean blends.'],
      ['Sweet basil', 'Milder and sweeter.', 'Tomato sauces.', 'basil-leaves'],
      ['Thyme', 'At least 1.0% v/w oil.', 'Herb blends.', 'thyme'],
      ['Red chilli flakes', 'Crushed chilli for pizza.', 'Food service.', 'red-chilli-flakes'],
    ],
    null,
    ['Oil content.', 'Purity test: EU checks in 2019–2021 suspected adulteration in 48% of oregano samples.', 'Rubbed or cut size.', 'Sachet, jar or bulk bag.'],
  ),
  thyme: g(
    [
      ['Thyme (this page)', 'Rubbed or cut; at least 1.0% v/w oil.', 'Stuffing, seasonings and herbal tea.'],
      ['Ajwain seeds', 'A source of thymol.', 'Indian breads and snacks.', 'ajwain-seeds'],
      ['Oregano', 'At least 1.8% v/w oil.', 'Pizza seasoning.', 'oregano'],
      ['Rosemary', 'Needle-shaped leaf.', 'Meat rubs.', 'rosemary'],
    ],
    null,
    ['Stalk over 10 mm, up to 5%.', 'Aroma and oil content.', 'Sand and foreign matter.', 'Microbiology.'],
  ),
  sage: g(
    [
      ['Sage (this page)', 'Rubbed or cut; at least 1.5% v/w oil.', 'Stuffing, sausages and herbal tea.'],
      ['Rosemary', 'At least 0.8% v/w oil.', 'Meat rubs.', 'rosemary'],
      ['Thyme', 'At least 1.0% v/w oil.', 'Stuffing mixes.', 'thyme'],
      ['Bay leaves', 'Whole leaf.', 'Stocks.', 'bay-leaves'],
    ],
    null,
    ['Rubbed or cut size.', 'Colour and aroma.', 'Broken stalk, up to 3%; brown leaves, up to 5%.', 'Microbiology.'],
  ),
  // ── Fruits ──
  bael: g(
    [
      ['Bael (this page)', 'Aegle marmelos; dried slices or powder.', 'Drinks and Ayurvedic products.'],
      ['Amla', 'Sour fruit.', 'Food and hair care.', 'amla'],
      ['Pomegranate peel', 'Dried rind.', 'Cosmetics and dyes.', 'pomegranate-peel'],
      ['Haritaki', 'Tannin-rich fruit.', 'Triphala.', 'haritaki'],
    ],
    [['Harvest', 'March to May; most fruit is ripe from mid-April.']],
    ['Half-ripe or ripe fruit.', 'Pulp with or without shell.', 'Colour of the slices.', 'Moisture and mould.'],
  ),
  vidanga: g(
    [
      ['Vidanga (this page)', 'Small dried Embelia ribes berries.', 'Ayurvedic makers.'],
      ['Black pepper', 'A food spice.', 'Cooking.', 'black-pepper'],
      ['Triphala', 'Three-fruit powder.', 'Ready blends.', 'triphala'],
      ['Black himej', 'Immature haritaki.', 'Traditional formulas.', 'black-himej'],
    ],
    null,
    ['Identity test: adulteration is common.', 'Embelin content, if your formula states it.', 'Whole berries, not powder, for easy checking.', 'Moisture and stalks.'],
  ),
  'black-himej': g(
    [
      ['Black himej (this page)', 'Bal harad: small, dark, immature haritaki.', 'Ayurvedic makers.'],
      ['Haritaki', 'Full-grown fruit of the same tree.', 'Triphala and tanning.', 'haritaki'],
      ['Amla', 'Sour fruit.', 'Food and hair care.', 'amla'],
      ['Triphala', 'Amla, haritaki and bibhitaki.', 'Ready blend.', 'triphala'],
    ],
    null,
    ['Small, even fruit.', 'Dark colour.', 'Immature fruit only, not mixed with full-grown haritaki.', 'Moisture and insect holes.'],
  ),
  indrayan: g(
    [
      ['Indrayan (this page)', 'Colocynth fruit or pulp, Citrullus colocynthis.', 'Makers of traditional formulas.'],
      ['Senna pods', 'At least 2.5% sennosides.', 'Teas and extraction.', 'senna-pods'],
      ['Nishoth', 'Turpeth root.', 'Ayurvedic formulas.', 'nishoth-root'],
    ],
    null,
    ['Clear “not for food” marking on every bag.', 'Whole fruit or pulp.', 'Seed share in the pulp.', 'Import rules for this fruit in your country.'],
  ),
  'juniper-berry': g(
    [
      ['Juniper berries (this page)', 'Dried Juniperus communis berries.', 'Gin, spice blends and distillation.'],
      ['Coriander seeds', 'Citrus-like spice seed.', 'Spice blends and distillation.', 'coriander-seeds'],
      ['Cloves', 'Warm spice bud.', 'Spice blends.', 'cloves'],
      ['Licorice root', 'Sweet root.', 'Teas and confectionery.', 'licorice-root'],
    ],
    null,
    ['Aroma and oil content.', 'Colour.', 'Species on the order: Juniperus communis.', 'Moisture, up to 10%.'],
  ),
  'jamun-seed': g(
    [
      ['Jamun seed (this page)', 'Syzygium cumini; whole seed or powder.', 'Ayurvedic and herbal products.'],
      ['Jamun seed powder', 'Milled seed, 60–100 mesh.', 'Capsules and churna.', 'jamun-seed-powder'],
      ['Gurmar leaves', 'Gymnema sylvestre leaf.', 'Herbal powders.', 'gudmar-leaves'],
      ['Fenugreek seeds', 'Bitter food seed.', 'Cooking and blends.', 'fenugreek-seeds'],
      ['Bael', 'Dried slices.', 'Drinks.', 'bael'],
    ],
    null,
    ['Clean seed, free of dried pulp.', 'Moisture and insect damage.', 'Whole or powder, and the mesh.', 'Total ash, up to 5%.'],
  ),
  'pomegranate-peel': g(
    [
      ['Pomegranate peel (this page)', 'Sun-dried rind or powder.', 'Natural dyes, cosmetics and herbal products.'],
      ['Pomegranate peel powder', 'Milled rind, 60–100 mesh.', 'Dye baths, masks and soaps.', 'pomegranate-peel-powder'],
      ['Haritaki', 'Tannin-rich fruit.', 'Tanning and triphala.', 'haritaki'],
      ['Kattha', 'Heartwood extract.', 'Dyeing.', 'acacia-catechu'],
      ['Manjistha', 'Red dye root.', 'Dyeing.', 'manjistha-root'],
    ],
    null,
    ['Tannin content.', 'Colour.', 'Seeds and pulp left on the rind.', 'Pesticide residues.'],
  ),
  // ── Seeds ──
  'malkangni-seeds': g(
    [
      ['Malkangni (this page)', 'Jyotishmati, Celastrus paniculatus; at least 98% purity.', 'Ayurvedic oils.'],
      ['Black sesame', 'Edible oilseed.', 'Oils and food.', 'black-sesame'],
      ['Nigella seeds', 'Kalonji.', 'Black seed oil and food.', 'nigella-seeds'],
      ['Kusum seeds', 'Oil seed.', 'Hair oils and soap.', 'kusum-seeds'],
    ],
    null,
    ['Oil content.', 'Identity check.', 'Damaged seed, up to 3%.', 'Crop year.'],
  ),
  'neem-seeds': g(
    [
      ['Neem seeds (this page)', 'Whole seed or kernel; kernels hold 35–45% oil.', 'Oil pressing and farm inputs.'],
      ['Karanj seeds', '27–35% oil.', 'Soap, farm products and biofuel.', 'karanj-seeds'],
      ['Mahua seeds', 'Mahua butter.', 'Soap and cosmetics.', 'mahua-seeds'],
      ['Neem leaves', 'Leaf or powder.', 'Cosmetics and pet care.', 'neem-leaves'],
    ],
    null,
    ['Azadirachtin test, for farm products.', 'Kernel or whole seed.', 'Moisture and mould.', 'Damaged seed, up to 3%.'],
  ),
  'nirmali-seeds': g(
    [
      ['Nirmali (this page)', 'Clearing nut, Strychnos potatorum; at least 98% purity.', 'Traditional water clearing and Ayurvedic makers.'],
      ['Moringa seeds', 'Also used in water treatment.', 'Water projects and oil.', 'moringa-seeds'],
      ['Tamarind kernel powder', 'Plant thickener.', 'Textile and paper.', 'tamarind-kernel-powder'],
    ],
    null,
    ['Identity check, with Strychnos potatorum on the order.', 'Clean, unbroken seed.', 'Trial on your own water first.', 'Import rules for Strychnos seed.'],
  ),
  'chironji-seeds': g(
    [
      ['Chironji (this page)', 'Charoli kernels; at least 99% purity, broken up to 5%.', 'Indian sweets, kheer and bakery.'],
      ['Dry fruits and nuts', 'Almonds, cashews and more in packs.', 'Mixed grocery orders.', 'dry-fruits-nuts-seeds'],
      ['Hulled white sesame', 'Topping seed.', 'Bakery.', 'hulled-white-sesame'],
      ['Green raisins', 'Partner in sweets.', 'Kheer and halwa.', 'green-raisins'],
    ],
    [['Fruit collection', 'April–May, from forest trees.']],
    ['Kernel size and unbroken share.', 'Rancidity: smell and taste a sample.', 'Moisture, up to 6%.', 'Cool, sealed packing.'],
  ),
  'ambrette-seeds': g(
    [
      ['Ambrette (this page)', 'Musk mallow seed; at least 98% purity.', 'Perfumery and flavouring.'],
      ['Vetiver root', 'Earthy aroma.', 'Perfumery.', 'vetiver-root'],
      ['Nagarmotha', 'Fragrant tubers.', 'Incense and perfumery.', 'musta-nagarmotha'],
      ['Green cardamom', 'Sweet, aromatic seed pod.', 'Flavouring.', 'green-cardamom'],
    ],
    null,
    ['Musk aroma when crushed.', 'Crop year.', 'Whole, unbroken seed.', 'Purity report.'],
  ),
  'gymnema-seeds': g(
    [
      ['Gymnema seeds (this page)', 'Seed of Gymnema sylvestre; at least 98% purity.', 'Growers and herbal makers.'],
      ['Gurmar leaves', 'Whole leaf or powder.', 'Tea and extraction.', 'gudmar-leaves'],
      ['Gymnema extract', '25% or 75% gymnemic acids.', 'Supplements.', 'gymnema-extract'],
    ],
    null,
    ['Germination test and date, for planting.', 'Seed import permit in your country.', 'Leaf or seed: check that you need the seed.', 'Age of the seed.'],
  ),
  'cassia-tora-seeds': g(
    [
      ['Cassia tora seeds (this page)', 'Whole seed; at least 98% purity.', 'Gum processing, coffee substitutes and feed.'],
      ['Cassia gum powder', 'Purified endosperm gum, INS 427.', 'Pet food and gelling blends.', 'cassia-gum-powder'],
      ['Cassia tora meal', 'At least 18% protein.', 'Feed.', 'cassia-tora-meal'],
      ['Guar gum', 'Thickener from guar.', 'Food and industry.', 'guar-gum'],
      ['Senna leaves', 'Tinnevelly senna leaf.', 'Tea and extraction.', 'senna-leaves'],
    ],
    null,
    ['Senna occidentalis seed, up to 0.05%.', 'Anthraquinones, for gum buyers: max 0.5 mg/kg in purified cassia gum.', 'Moisture.', 'Food, feed or industrial use on the papers.'],
  ),
  'karanj-seeds': g(
    [
      ['Karanj seeds (this page)', 'Pongamia pinnata; 27–35% oil.', 'Farm products, soap and biofuel.'],
      ['Neem seeds', 'Kernels hold 35–45% oil.', 'Farm inputs.', 'neem-seeds'],
      ['Undi seeds', 'Tamanu oil.', 'Cosmetics.', 'undi-seeds'],
      ['Mahua seeds', 'Mahua butter.', 'Soap.', 'mahua-seeds'],
    ],
    [['Pod collection', 'April–May.']],
    ['Oil content.', 'Kernel or whole seed.', 'Free fatty acids.', 'Not for food: mark the bags.'],
  ),
  'sal-seeds': g(
    [
      ['Sal seeds (this page)', 'Shorea robusta; 15–20% fat.', 'Sal butter for confectionery and cosmetics.'],
      ['Mahua seeds', 'Mahua butter.', 'Soap and cosmetics.', 'mahua-seeds'],
      ['Kusum seeds', 'Kusum oil.', 'Hair oils and soap.', 'kusum-seeds'],
      ['Dammar resin', 'Resin from the same tree.', 'Incense and varnish.', 'dammar-resin'],
    ],
    [['Collection', 'April–June.']],
    ['Fat content.', 'Clean seed, with little husk.', 'Free fatty acids and moisture.', 'Rules on fats other than cocoa butter, for chocolate.'],
  ),
  'kusum-seeds': g(
    [
      ['Kusum seeds (this page)', 'Schleichera oleosa; at least 98% purity.', 'Hair oils and soap.'],
      ['Safflower seeds', 'A different, edible oilseed.', 'Cooking oil.', 'safflower-seeds'],
      ['Karanj seeds', '27–35% oil.', 'Soap and farm products.', 'karanj-seeds'],
      ['Undi seeds', 'Tamanu oil.', 'Skin care.', 'undi-seeds'],
    ],
    null,
    ['Botanical name on the order: Schleichera oleosa.', 'Oil content.', 'Not for food use.', 'Damaged seed, up to 3%.'],
  ),
  'undi-seeds': g(
    [
      ['Undi seeds (this page)', 'Calophyllum inophyllum; whole seed or kernel for tamanu oil.', 'Skin-care brands and oil pressers.'],
      ['Karanj seeds', '27–35% oil.', 'Soap and farm products.', 'karanj-seeds'],
      ['Moringa seeds', 'Pressed for oil.', 'Cosmetics.', 'moringa-seeds'],
      ['Mahua seeds', 'Mahua butter.', 'Soap.', 'mahua-seeds'],
    ],
    null,
    ['Kernel or whole seed.', 'Moisture, up to 10%.', 'Oil content.', 'Mould.'],
  ),
  // ── Saffron, resins and minerals ──
  saffron: g(
    [
      ['Saffron, ISO 3632 category I', 'The stronger colour grade.', 'Premium retail packs.'],
      ['Saffron, ISO 3632 category II', 'A lower colour value.', 'Sweets, rice and food makers.'],
      ['Turmeric powder', 'Yellow colour, earthy taste.', 'Everyday food colour.', 'turmeric-powder'],
      ['Green cardamom', 'The usual partner in sweets.', 'Kheer and mithai.', 'green-cardamom'],
    ],
    [['Harvest', 'Late October to mid-November in Kashmir, once a year.']],
    ['Colouring strength (crocin): at least 190.', 'Floral waste, up to 0.5%, and yellow style.', 'Whole threads, which can be checked by eye.', 'Moisture up to 12%; picrocrocin at least 30 and safranal 20–50 (FSSAI 2.9.17).', 'ISO 3632 report for the lot.'],
  ),
  'guggul-resin': g(
    [
      ['Guggul (this page)', 'Commiphora wightii resin lumps from Rajasthan and Gujarat.', 'Ayurvedic makers, extraction and incense.'],
      ['Myrrh', 'Hirabol resin.', 'Incense and perfumery.', 'myrrh-resin'],
      ['Boswellia', 'Indian frankincense.', 'Extraction and incense.', 'boswellia-resin'],
      ['Benzoin (loban)', 'Loban resin.', 'Incense.', 'benzoin-resin'],
    ],
    [['Tapping', 'November–February, from plants at least five to six years old.']],
    ['Guggulsterone test.', 'Raw or purified resin.', 'Bark and sand; foreign matter up to 4%, total ash up to 5%.', 'CITES papers: Commiphora wightii has been in Appendix II since 5 March 2026, and resin, extracts and powder are covered.'],
  ),
  'boswellia-resin': g(
    [
      ['Boswellia (this page)', 'Shallaki, Boswellia serrata; tears or lumps.', 'Extraction, herbal products and incense.'],
      ['Boswellia powder', 'Milled resin.', 'Extraction and capsules.', 'boswellia-powder'],
      ['Guggul', 'Resin lumps from Rajasthan and Gujarat.', 'Ayurvedic formulas.', 'guggul-resin'],
      ['Myrrh', 'Hirabol.', 'Incense and perfumery.', 'myrrh-resin'],
      ['Benzoin (loban)', 'Loban resin.', 'Incense.', 'benzoin-resin'],
    ],
    null,
    ['Boswellic acid test, for extractors.', 'Tears or lumps.', 'Bark and sand; foreign matter up to 5%, acid-insoluble ash up to 8%.', 'Species on the order: Boswellia serrata.'],
  ),
  'myrrh-resin': g(
    [
      ['Myrrh (this page)', 'Hirabol, Commiphora myrrha; resin lumps.', 'Incense, perfumery and traditional formulas.'],
      ['Guggul', 'Commiphora wightii resin.', 'Ayurvedic makers.', 'guggul-resin'],
      ['Boswellia', 'Indian frankincense.', 'Incense and extraction.', 'boswellia-resin'],
      ['Benzoin (loban)', 'Loban resin.', 'Incense.', 'benzoin-resin'],
    ],
    null,
    ['Aroma.', 'Clean lumps.', 'Origin of the resin: ask for it on the offer.', 'Foreign matter, up to 2%; total ash up to 5%.'],
  ),
  'dammar-resin': g(
    [
      ['Dammar (this page)', 'Sal resin (ral), Shorea robusta; lumps or powder.', 'Incense, varnish and traditional uses.'],
      ['Shellac', 'Lac resin; wax up to 0.5% in dewaxed grades.', 'Coatings, varnish and food glaze.', 'seedlac-shellac'],
      ['Benzoin (loban)', 'Fragrant resin.', 'Incense and perfumery.', 'benzoin-resin'],
      ['Boswellia', 'Aromatic resin.', 'Incense.', 'boswellia-resin'],
    ],
    null,
    ['Colour and purity.', 'Matter insoluble in toluene, up to 2%.', 'Lumps or powder.', 'Solubility in your solvent.'],
  ),
  'benzoin-resin': g(
    [
      ['Benzoin (this page)', 'Loban; Styrax resin lumps.', 'Incense, perfumery and fixatives.'],
      ['Boswellia', 'Indian frankincense.', 'Incense and extraction.', 'boswellia-resin'],
      ['Myrrh', 'Hirabol resin.', 'Incense.', 'myrrh-resin'],
      ['Pooja items', 'Ready incense and dhoop.', 'Indian stores and temples.', 'pooja-items-agarbatti'],
    ],
    null,
    ['Botanical name on the order: Styrax benzoin.', 'Aroma.', 'Lump size.', 'Siam or Sumatra type, and the origin; foreign matter up to 2%.'],
  ),
  'seedlac-shellac': g(
    [
      ['Seedlac', 'Lac resin before it is refined.', 'Shellac makers.'],
      ['Shellac flakes', 'Refined lac in thin flakes.', 'Wood finish, coatings and food glaze.'],
      ['Dewaxed shellac', 'Wax up to 0.5%.', 'Buyers who need low wax.'],
      ['Dammar resin', 'Sal tree resin.', 'Incense and varnish.', 'dammar-resin'],
    ],
    null,
    ['Colour grade.', 'Wax, up to 5.5%, or 0.2% de-waxed.', 'Hot-alcohol insolubles: seedlac 2% (Special) to 5% (D), shellac up to 0.6% (IS 15 and IS 16 Part 2).', 'Food or industrial grade.', 'SHEFEXIL registration and quality certificate: India requires both for every form of lac.'],
  ),
  'shilajit-resin': g(
    [
      ['Shilajit resin', 'Purified, sticky resin; at least 20% fulvic acid.', 'Jars for retail.'],
      ['Shilajit powder', 'Purified and dried.', 'Capsules and blends.'],
      ['Ashwagandha extract', '1.5%, 2.5% or 5% withanolides.', 'Supplement ranges.', 'ashwagandha-extract'],
      ['Safed musli', 'White root powder.', 'Blends.', 'safed-musli'],
    ],
    null,
    ['Heavy-metal report on every lot.', 'Proof that it is purified.', 'Fulvic acid level and test method.', 'Carrier share in powder.'],
  ),
  // ── Extracts and enzymes ──
  'botanical-extracts': g(
    [
      ['Standardised extract', 'A stated percentage of one marker.', 'Labels that name an active.'],
      ['New extract pages', 'Boswellia, mucuna, tribulus, amla and black pepper.', 'Buyers with a marker figure on the label.', 'boswellia-extract'],
      ['Ratio extract', 'For example 10 : 1, herb to extract.', 'Whole-herb labels and drinks.'],
      ['Ashwagandha extract', '1.5%, 2.5% or 5% withanolides.', 'Supplements.', 'ashwagandha-extract'],
      ['Green tea extract', '50–98% polyphenols.', 'Supplements and drinks.', 'green-tea-extract'],
    ],
    null,
    ['Marker, percentage and test method.', 'Solvent: water or ethanol.', 'Carrier, such as maltodextrin.', 'Sample first, then the lot’s certificate of analysis.'],
  ),
  'gymnema-extract': g(
    [
      ['Gymnema extract (this page)', '25% or 75% gymnemic acids; 80 mesh.', 'Supplement makers.'],
      ['Gurmar leaves', 'Whole leaf or powder.', 'Teas and extractors.', 'gudmar-leaves'],
      ['Fenugreek extract', '50% saponins.', 'Supplements.', 'fenugreek-extract'],
      ['Garcinia extract', '50–60% HCA.', 'Supplements.', 'garcinia-extract'],
    ],
    null,
    ['25% or 75% grade.', 'Test method for gymnemic acids.', 'Solvent residues.', 'Microbiology.'],
  ),
  'bacopa-extract': g(
    [
      ['Bacopa extract (this page)', '20% or 50% bacosides; 80 mesh.', 'Supplement makers.'],
      ['Brahmi herb', 'At least 2% bacosides.', 'Powders and Ayurvedic products.', 'brahmi'],
      ['Ashwagandha extract', '1.5%, 2.5% or 5% withanolides.', 'Supplements.', 'ashwagandha-extract'],
      ['Gotu kola', 'Centella asiatica; a different plant.', 'Teas and cosmetics.', 'gotu-kola'],
    ],
    null,
    ['HPLC named as the test method.', 'Bacopa monnieri on the certificate.', 'Heavy metals, up to 10 ppm in total.', 'Carrier share.'],
  ),
  'andrographis-extract': g(
    [
      ['Andrographis extract (this page)', '10% or 30% andrographolides by HPLC.', 'Supplement and herbal makers.'],
      ['Kalmegh herb', 'At least 1% andrographolides.', 'Powders and extractors.', 'kalmegh'],
      ['Ashwagandha extract', '1.5%, 2.5% or 5% withanolides.', 'Supplements.', 'ashwagandha-extract'],
    ],
    null,
    ['10% or 30% grade.', 'HPLC report for andrographolide.', 'Taste: kalmegh is bitter, so capsules suit it best.', 'Microbiology and solvent residues.'],
  ),
  'fenugreek-extract': g(
    [
      ['Fenugreek extract (this page)', '50% saponins, or a named marker.', 'Sports-nutrition and supplement makers.'],
      ['Fenugreek seeds', 'Whole golden seed.', 'Food and extractors.', 'fenugreek-seeds'],
      ['Fenugreek powder', 'Ground seed.', 'Curry powder and feed.', 'fenugreek-powder'],
      ['Gymnema extract', '25% or 75% gymnemic acids.', 'Supplements.', 'gymnema-extract'],
    ],
    null,
    ['Marker: saponins or furostanols.', 'Test method.', 'Smell and taste in your recipe.', 'Allergen statement.'],
  ),
  'garcinia-extract': g(
    [
      ['Garcinia extract (this page)', '50–60% HCA powder.', 'Supplement makers.'],
      ['Garcinia rind', 'Dried kodampuli.', 'Fish curry and extractors.', 'garcinia-cambogia'],
      ['Green tea extract', '50–98% polyphenols.', 'Supplements.', 'green-tea-extract'],
      ['Kokum', 'Purple rind of a related tree.', 'Cooking and syrup.', 'kokum'],
    ],
    null,
    ['HCA percentage and test method.', 'Form of HCA your recipe needs.', 'Solubility, for drinks.', 'Supplement rules on HCA: France has renewed its ban to 18 April 2027 and an EFSA opinion is due on 28 February 2027.'],
  ),
  'forskolin-extract': g(
    [
      ['Coleus extract (this page)', '10% or 20% forskolin by HPLC.', 'Supplement makers.'],
      ['Coleus root', 'At least 0.5% forskolin.', 'Extractors.', 'coleus-root'],
      ['Garcinia extract', '50–60% HCA.', 'Supplements.', 'garcinia-extract'],
    ],
    null,
    ['10% or 20% grade.', 'HPLC report for forskolin.', 'Solvent residues.', 'Supplement rules in your country.'],
  ),
  'senna-extract': g(
    [
      ['Senna extract (this page)', '20% sennosides by HPLC.', 'Pharma makers.'],
      ['Senna pods', 'At least 2.5% sennosides.', 'Teas and extractors.', 'senna-pods'],
      ['Senna leaf powder', 'At least 1.5% sennosides.', 'Capsules and blends.', 'senna-leaf-powder'],
    ],
    null,
    ['Sennoside A and B, or total sennosides.', 'Pharmacopoeia named in the contract.', 'Leaf or pod source.', 'EU: Regulation 2026/2761 prohibits senna hydroxyanthracene preparations in food, with sell-through to 3 January 2028.'],
  ),
  'moringa-extract': g(
    [
      ['Moringa extract (this page)', '10 : 1 leaf extract powder.', 'Drinks and supplements.'],
      ['Moringa leaf powder', 'Whole milled leaf.', 'Food and capsules.', 'moringa-leaf-powder'],
      ['Moringa leaves', '20–28% protein.', 'Herbal tea.', 'moringa-leaves'],
      ['Green tea extract', '50–98% polyphenols.', 'Drinks.', 'green-tea-extract'],
    ],
    null,
    ['Ratio, and how it was measured.', 'Solubility in water, for drinks.', 'Colour and taste in your recipe.', 'Carrier share and microbiology.'],
  ),
  'aloe-vera-extract': g(
    [
      ['Aloe vera extract (this page)', 'Spray-dried gel powder, 200 : 1; aloin up to 0.1 ppm.', 'Cosmetics and drinks.'],
      ['Dried aloe leaf', 'Leaf or powder.', 'Hair care and herbal products.', 'aloe-vera-leaf'],
      ['Gotu kola', 'At least 0.5% asiaticoside.', 'Cosmetics.', 'gotu-kola'],
      ['Guar gum', 'Thickener for gels.', 'Cosmetic and drink texture.', 'guar-gum'],
    ],
    null,
    ['Aloin limit of your market: the EU prohibits aloe-emodin and hydroxyanthracene preparations from aloe leaf in food.', 'Decolourised or not.', 'Maltodextrin: ask for its share.', 'Clear solution at the 200 : 1 dilution.'],
  ),
  papain: g(
    [
      ['Papain powder', 'Papaya enzyme; 100–1,200 TU/mg by grade, 80 mesh.', 'Meat tenderising, pharma and cosmetics.'],
      ['Papain liquid', 'The same enzyme in liquid form.', 'Brewing and other liquid processes.'],
      ['Other botanical extracts', 'Named marker or plain ratio.', 'Mixed orders.', 'botanical-extracts'],
    ],
    null,
    ['Activity in TU/mg, and the unit your recipe uses.', 'Activity on arrival: agree it in the contract.', 'Food, pharma or cosmetic grade.', 'Allergen statement.'],
  ),
  // ── Henna and natural dyes ──
  'henna-powder': g(
    [
      ['Henna powder (this page)', '150–200 mesh; at least 1.5% lawsone.', 'Hair colour and general body art.'],
      ['Body art quality (BAQ)', '200+ mesh, triple sifted; at least 2.5% lawsone.', 'Mehndi artists and cones.', 'baq-henna-powder'],
      ['Indigo powder', 'Blue dye used with henna.', 'Brown to black shades.', 'indigo-powder'],
      ['Herbal hair colour', 'Ready mix in four shades.', 'Retail packs.', 'herbal-henna-hair-colour'],
    ],
    [['Cutting', 'Rain-fed henna gives one leaf cut a year, so ask for the crop year.']],
    ['Lawsone test.', 'Mesh and sifting.', 'Sand, up to 1%.', 'No added dyes: pure plant powder.', 'USA: henna is permitted for colouring hair only (21 CFR 73.2190).'],
  ),
  'baq-henna-powder': g(
    [
      ['BAQ henna (this page)', '200+ mesh, triple sifted; at least 2.5% lawsone.', 'Mehndi artists and cone makers.'],
      ['Henna powder', '150–200 mesh; at least 1.5% lawsone.', 'Hair colour.', 'henna-powder'],
      ['Henna cones', 'Ready-filled paste.', 'Retail and events.', 'henna-cones'],
      ['Henna leaves', 'Whole dried leaf.', 'Buyers with their own mill.', 'henna-leaves'],
    ],
    [['Cutting', 'Rain-fed henna gives one leaf cut a year, so ask for the crop year.']],
    ['Lawsone test.', 'Fineness: no fibres that block a cone.', 'Fresh crop and sealed foil packs.', 'Stain test on a sample.', 'USA: henna is permitted for hair, not for skin (21 CFR 73.2190).'],
  ),
  'neutral-henna': g(
    [
      ['Neutral henna (this page)', 'Cassia obovata, Senna italica; 150–200 mesh.', 'Conditioning packs without colour.'],
      ['Henna powder', 'Leaf dye; at least 1.5% lawsone.', 'Hair colour.', 'henna-powder'],
      ['Hair-care herb powders', 'Amla, reetha and shikakai.', 'Hair wash.', 'hair-care-herb-powders'],
      ['Bhringraj', 'Dried herb.', 'Hair oils.', 'bhringraj'],
    ],
    null,
    ['Cassia obovata named on the label, not Lawsonia.', 'Test on white or grey hair.', 'Mesh.', 'Moisture, up to 8%.'],
  ),
  'indigo-powder': g(
    [
      ['Indigo powder (this page)', 'Indigofera tinctoria; 150–200 mesh.', 'Hair colour with henna, and natural dyeing.'],
      ['Indigo leaves', 'Whole shade-dried leaf.', 'Millers, dyers and extract makers.', 'indigo-leaves'],
      ['Henna powder', 'Leaf dye; at least 1.5% lawsone.', 'Mixing brown and black shades.', 'henna-powder'],
      ['Herbal hair colour', 'Henna and indigo already mixed.', 'Retail packs.', 'herbal-henna-hair-colour'],
      ['Manjistha', 'Red dye root.', 'Textile dye.', 'manjistha-root'],
    ],
    null,
    ['Leaf powder for hair, or extracted dye for cloth: say which.', 'Dye content.', 'Plant indigo or ultramarine pigment: name it on the order.', 'No PPD: ask for the test, above all on one-step black products.'],
  ),
  'herbal-henna-hair-colour': g(
    [
      ['Herbal hair colour (this page)', 'Black, brown, burgundy and natural; ready mixed.', 'Retail and private label.'],
      ['Henna powder', 'Pure leaf.', 'Buyers who mix their own.', 'henna-powder'],
      ['Indigo powder', 'Blue dye.', 'Darker shades.', 'indigo-powder'],
      ['Henna cones', 'For body art, not hair.', 'Beauty shelves.', 'henna-cones'],
    ],
    null,
    ['Full ingredient list: check for added PPD, above all in black.', 'Colour result on a hair sample.', 'Cosmetic registration and label rules.', 'Sachet, box or bulk.'],
  ),
  'henna-cones': g(
    [
      ['Natural cones', 'Natural henna paste.', 'Artists; needs cool storage.'],
      ['Instant cones', 'Quick-colour paste.', 'Shops and events; check the dyes used.'],
      ['BAQ henna powder', '200+ mesh; at least 2.5% lawsone.', 'Artists who mix fresh paste.', 'baq-henna-powder'],
      ['Henna powder', '150–200 mesh.', 'Hair colour.', 'henna-powder'],
    ],
    null,
    ['Full ingredient list; refuse cones with added PPD.', 'Shelf life against transit time, and a cool container for natural cones.', 'Cone size and cones per box.', 'USA: henna is permitted for hair, not for skin (21 CFR 73.2190).'],
  ),
  'hair-care-herb-powders': g(
    [
      ['Amla powder', 'Gooseberry fruit.', 'Hair packs with henna.', 'amla-powder'],
      ['Reetha powder', 'Soapnut; lathers in water.', 'Hair wash.', 'reetha-powder'],
      ['Shikakai powder', 'Acacia concinna.', 'Hair wash.', 'shikakai-powder'],
      ['Whole reetha', 'Fruit, shells or powder in bulk.', 'Makers of liquid shampoo.', 'reetha-soapnut'],
      ['Henna powder', 'Leaf dye.', 'Hair colour.', 'henna-powder'],
    ],
    null,
    ['Single herbs or a blend, and the ratio.', 'Mesh, 150–200.', 'Microbiology.', 'Retail pouch or bulk bag.'],
  ),
  // ── Powders and the ten-root mix (batch 6) ──
  'ashwagandha-root-powder': g(
    [
      ['Ashwagandha root powder (this page)', 'Whole milled root, 40–100 mesh; withanolides at natural level.', 'Capsules, drink mixes and churna.'],
      ['Ashwagandha root', 'Whole or cut; you mill it yourself.', 'Extractors and mills.', 'ashwagandha-root'],
      ['Ashwagandha extract', 'Concentrated to 1.5%, 2.5% or 5% withanolides.', 'Labels that state a withanolide figure.', 'ashwagandha-extract'],
      ['Shatavari root powder', 'Cream, mild and sweetish.', 'Paired in herbal ranges.', 'shatavari-root-powder'],
    ],
    null,
    ['Root only: identity test for leaf and stem.', 'Mesh: 40–60 for drinks and tea, 80–100 for capsules.', 'Steam-sterilised or natural.', 'Heavy metals and pesticide limits of your market.', 'Country rules: Denmark does not allow it in food.'],
  ),
  'shatavari-root-powder': g(
    [
      ['Shatavari root powder (this page)', 'Peeled root, 60–100 mesh, cream.', 'Capsules, milk mixes and churna.'],
      ['Shatavari root', 'Whole peeled or unpeeled root.', 'Extractors and mills.', 'shatavari-root'],
      ['Safed musli', 'Ivory-white root of another plant.', 'Premium powders.', 'safed-musli'],
      ['Ashwagandha root powder', 'Bitter, light brown.', 'Paired in herbal ranges.', 'ashwagandha-root-powder'],
    ],
    null,
    ['Peeled root gives a lighter colour and less sand.', 'Acid-insoluble ash, up to 0.5%.', 'Moisture: the powder cakes if it gets damp.', 'Saponin test, if your label states it.'],
  ),
  'licorice-root-powder': g(
    [
      ['Licorice root powder (this page)', 'Mulethi milled to 40–100 mesh.', 'Teas, sweets, cosmetics and blends.'],
      ['Licorice root', 'Sticks, cut and tea-bag cut.', 'Retail sticks, tea bags and extraction.', 'licorice-root'],
      ['Fennel powder', 'Sweet, aniseed-like.', 'Mouth fresheners and tea.', 'fennel-powder'],
      ['Shatavari root powder', 'Mild and sweetish.', 'Ayurvedic blends.', 'shatavari-root-powder'],
    ],
    null,
    ['Peeled or unpeeled root: it changes colour and taste.', 'Glycyrrhizin level and method.', 'Ochratoxin A: EU limit 20 µg/kg.', 'Origin of the root, stated per lot.'],
  ),
  'manjistha-root-powder': g(
    [
      ['Manjistha powder (this page)', 'Indian madder, fine or coarse, brick red.', 'Face packs, soaps and dyeing.'],
      ['Manjistha root', 'Whole root and stem.', 'Dyers and extractors who grind it themselves.', 'manjistha-root'],
      ['Lodhra bark', 'Pale bark, often used with madder.', 'Face packs and dyeing.', 'lodhra-bark'],
      ['Kasturi turmeric powder', 'Pale yellow and fragrant.', 'Face packs.', 'wild-turmeric-powder'],
    ],
    null,
    ['Species: Rubia cordifolia, not Rubia tinctorum.', 'No added dye: ask for a test.', 'Mesh: fine for skin, coarse for dye baths.', 'Acid-insoluble ash, up to 0.5%.'],
  ),
  'wild-turmeric-powder': g(
    [
      ['Kasturi turmeric powder (this page)', 'Curcuma aromatica; cream to pale yellow.', 'Face packs, ubtan and soaps.'],
      ['Turmeric powder', 'Curcuma longa; orange-yellow, stains.', 'Food.', 'turmeric-powder'],
      ['Wild turmeric', 'The dried rhizome.', 'Mills and extractors.', 'wild-turmeric'],
      ['Zedoary', 'Curcuma zedoaria; camphor smell.', 'Herbal and aromatic uses.', 'zedoary'],
    ],
    null,
    ['Colour: bright yellow means cooking turmeric.', 'Botanical name on the certificate.', 'Mesh: 100 or finer for skin.', 'Microbiology, for cosmetic use.'],
  ),
  'arjuna-bark-powder': g(
    [
      ['Arjuna bark powder (this page)', 'Milled stem bark, 20–100 mesh.', 'Tea, capsules and churna.'],
      ['Arjuna bark', 'Pieces, easier to identify.', 'Extractors and decoction makers.', 'arjuna-bark'],
      ['Ashoka bark', 'Saraca asoca.', 'Ayurvedic formulas.', 'ashoka-bark'],
      ['Dashmool', 'Ten roots in one mix.', 'Kwath makers.', 'dashmool'],
    ],
    null,
    ['Coarse for tea, fine for capsules.', 'Acid-insoluble ash, up to 1%: the sand test.', 'Tannin level.', 'Heavy metals.'],
  ),
  dashmool: g(
    [
      ['Dashmool kwath (coarse cut)', 'Ten roots and barks, cut for boiling.', 'Decoction, arishta and oil makers.'],
      ['Dashmool powder', 'The same mix, milled.', 'Churna packs and capsules.'],
      ['Gambhari bark', 'One of the ten, sold alone.', 'Makers who blend themselves.', 'gambhari-bark'],
      ['Bael', 'The fruit of another of the ten trees.', 'Drinks and Ayurvedic products.', 'bael'],
    ],
    null,
    ['Root, root bark or stem bark for each tree: agree it in writing.', 'Botanical name of all ten on the certificate.', 'Proportion: equal parts or your formula.', 'Which rule applies in your country: herb or medicine.'],
  ),
  // ── Leaf and fruit powders, shikakai (batch 7) ──
  'tulsi-powder': g(
    [
      ['Tulsi powder (this page)', 'Milled holy basil leaf, 60–100 mesh.', 'Capsules, drink mixes and face packs.'],
      ['Tulsi leaves', 'Whole or tea-bag cut leaf.', 'Herbal tea.', 'tulsi-leaves'],
      ['Moringa leaf powder', 'Mild, protein-rich green powder.', 'Smoothies and capsules.', 'moringa-leaf-powder'],
      ['Neem leaf powder', 'Very bitter.', 'Skin care.', 'neem-leaf-powder'],
    ],
    null,
    ['Clove-like smell when the bag is opened.', 'Leaf only, with a stem limit.', 'Acid-insoluble ash, up to 3%.', 'Steam-sterilised or natural.'],
  ),
  'neem-leaf-powder': g(
    [
      ['Neem leaf powder (this page)', 'Milled leaf, 60–100 mesh or finer.', 'Face packs, soaps and pet care.'],
      ['Neem leaves', 'Dried whole leaf.', 'Infusion and extraction.', 'neem-leaves'],
      ['Neem bark', 'Pieces or powder.', 'Tooth powders.', 'neem-bark'],
      ['Neem seeds', 'Oil-bearing seed.', 'Oil and farm inputs.', 'neem-seeds'],
    ],
    null,
    ['Mesh: 100 or finer for skin.', 'Green, not brown, colour.', 'Acid-insoluble ash, up to 1%.', 'Label use: cosmetic, animal or farm rules differ.'],
  ),
  'bhringraj-powder': g(
    [
      ['Bhringraj powder (this page)', 'Milled false daisy herb.', 'Hair packs and shampoo bars.'],
      ['Bhringraj herb', 'Whole or cut.', 'Infusing in oil.', 'bhringraj'],
      ['Amla powder', 'Sour fruit powder.', 'Hair packs with bhringraj.', 'amla-powder'],
      ['Brahmi powder', 'Bacopa herb.', 'Hair packs and capsules.', 'brahmi-powder'],
      ['Henna powder', 'A leaf dye.', 'Hair colour.', 'henna-powder'],
    ],
    null,
    ['Mesh: 80–100 or finer for packs.', 'Acid-insoluble ash, up to 11%.', 'Whole herb or leaf only.', 'Microbiology for cosmetic use.'],
  ),
  'brahmi-powder': g(
    [
      ['Brahmi powder (this page)', 'Bacopa monnieri, at least 2% bacosides.', 'Capsules, churna and hair packs.'],
      ['Brahmi herb', 'Whole dried herb.', 'Oil makers and extractors.', 'brahmi'],
      ['Bacopa extract', '20% or 50% bacosides.', 'Labels that state a figure.', 'bacopa-extract'],
      ['Gotu kola powder', 'Centella asiatica, another plant.', 'Green blends and skin care.', 'gotu-kola-powder'],
    ],
    null,
    ['Botanical name on the invoice: Bacopa monnieri.', 'Bacoside method and figure.', 'Lead, arsenic, cadmium and mercury.', 'Acid-insoluble ash, up to 6%.'],
  ),
  'giloy-powder': g(
    [
      ['Giloy powder (this page)', 'Milled Tinospora cordifolia stem.', 'Capsules, tablets and decoctions.'],
      ['Giloy stem', 'Cut pieces.', 'Tea, kwath and extraction.', 'giloy'],
      ['Tulsi powder', 'Aromatic leaf powder.', 'Blends with giloy.', 'tulsi-powder'],
      ['Ashwagandha root powder', 'Bitter root powder.', 'Herbal ranges.', 'ashwagandha-root-powder'],
    ],
    null,
    ['Identity test naming Tinospora cordifolia.', 'Stem, not leaf.', 'Total ash, up to 16%.', 'Mesh: 20–40 for kwath, 80–100 for capsules.'],
  ),
  'gotu-kola-powder': g(
    [
      ['Gotu kola powder (this page)', 'Centella asiatica leaf or whole herb.', 'Green blends, masks and capsules.'],
      ['Gotu kola herb', 'Whole or cut.', 'Tea and extraction.', 'gotu-kola'],
      ['Brahmi powder', 'Bacopa monnieri, another plant.', 'Capsules and hair packs.', 'brahmi-powder'],
      ['Moringa leaf powder', 'Mild green powder.', 'Smoothies.', 'moringa-leaf-powder'],
    ],
    null,
    ['Leaf only or whole herb.', 'Green colour.', 'Acid-insoluble ash, up to 5%.', 'Asiaticoside, if your label states it.'],
  ),
  'curry-leaf-powder': g(
    [
      ['Curry leaf powder (this page)', 'Ground Murraya koenigii leaf.', 'Seasonings, snacks and ready mixes.'],
      ['Curry leaves', 'Whole dried leaf.', 'Tadka and retail packs.', 'curry-leaves'],
      ['Curry powder', 'A spice blend with turmeric.', 'Curries.', 'curry-powder'],
      ['Kasuri methi', 'Dried fenugreek leaf.', 'Gravies and breads.', 'kasuri-methi'],
    ],
    null,
    ['Green colour and smell.', 'Mesh: 60, or coarser for chutney powders.', 'EU: half of Indian curry-leaf lots are checked for pesticide residues.', 'Steam-sterilised or natural.'],
  ),
  'gurmar-powder': g(
    [
      ['Gurmar powder (this page)', 'Milled gymnema leaf, at least 1% gymnemic acids.', 'Capsules, tablets and blends.'],
      ['Gurmar leaves', 'Whole dried leaf.', 'Tea and extraction.', 'gudmar-leaves'],
      ['Gymnema extract', '25% or 75% gymnemic acids.', 'Labels that state a figure.', 'gymnema-extract'],
      ['Jamun seed powder', 'Astringent seed powder.', 'Blended with gurmar.', 'jamun-seed-powder'],
    ],
    null,
    ['Taste test: it dulls sugar for a short time.', 'Gymnemic acid method.', 'Total ash, up to 12%.', 'Health-claim rules in your market.'],
  ),
  'amla-powder': g(
    [
      ['Amla powder (this page)', 'Seedless dried fruit, 80–100 mesh.', 'Churna, drinks, food and hair packs.'],
      ['Dried amla', 'Seedless pieces.', 'Candy, tea, oil and your own milling.', 'amla'],
      ['Amla, reetha and shikakai powders', 'Alone or blended.', 'Hair-wash brands.', 'hair-care-herb-powders'],
      ['Triphala', 'Amla with haritaki and bibhitaki.', 'Ready blend.', 'triphala'],
    ],
    null,
    ['Sun-dried or spray-dried on a carrier.', 'Seedless raw material.', 'Food grade or hair grade, and the mesh.', 'Vitamin C and tannin figures, if you label them.'],
  ),
  'haritaki-powder': g(
    [
      ['Haritaki powder (this page)', 'Rind only, at least 20% tannins.', 'Triphala, capsules and dye baths.'],
      ['Haritaki fruit', 'Whole dried fruit.', 'Tanning and your own milling.', 'haritaki'],
      ['Bibhitaki powder', 'Rind of the round baheda fruit.', 'Triphala.', 'bibhitaki-powder'],
      ['Pomegranate peel powder', 'Another tannin powder.', 'Dyeing.', 'pomegranate-peel-powder'],
    ],
    null,
    ['Stone removed before milling.', 'Herbal grade or dye grade.', 'Total ash, up to 5%.', 'Tannin test and method.'],
  ),
  'bibhitaki-powder': g(
    [
      ['Bibhitaki powder (this page)', 'Baheda rind, stone removed.', 'Triphala blenders.'],
      ['Bibhitaki fruit', 'Whole dried fruit or rind.', 'Your own milling.', 'bibhitaki'],
      ['Haritaki powder', 'Harad rind.', 'Triphala.', 'haritaki-powder'],
      ['Amla powder', 'Sour fruit powder.', 'Triphala and hair care.', 'amla-powder'],
      ['Triphala', 'All three, blended.', 'Ready product.', 'triphala'],
    ],
    null,
    ['“Seedless” written on the contract.', 'Total ash, up to 7%.', 'Mesh that matches your other two powders.', 'Microbiology.'],
  ),
  'gokhru-powder': g(
    [
      ['Gokhru powder (this page)', 'Milled Tribulus terrestris fruit.', 'Capsules, tablets and decoctions.'],
      ['Gokhru fruit', 'Whole dried fruit.', 'Extraction and kwath.', 'gokhru'],
      ['Safed musli', 'White root.', 'Supplement blends.', 'safed-musli'],
      ['Ashwagandha root powder', 'Bitter root powder.', 'Supplement blends.', 'ashwagandha-root-powder'],
    ],
    null,
    ['Fruit, not whole plant.', 'Spines and grit removed.', 'Acid-insoluble ash, up to 2%.', 'Saponin figure and method, if you label it.'],
  ),
  'reetha-powder': g(
    [
      ['Reetha powder (this page)', 'Milled soapnut shell; strong lather.', 'Hair wash, bars and cleaning powders.'],
      ['Whole reetha', 'Fruit or deseeded shells.', 'Laundry bags and liquid soap makers.', 'reetha-soapnut'],
      ['Shikakai powder', 'Milder lather.', 'Soft hair wash.', 'shikakai-powder'],
      ['Amla, reetha and shikakai powders', 'Ready blend.', 'Private-label hair wash.', 'hair-care-herb-powders'],
    ],
    null,
    ['Shell only, no seed.', 'Lather test in warm water.', 'Moisture, up to 10%.', 'Eye and external-use warning on the pack.'],
  ),
  'shikakai-pods': g(
    [
      ['Shikakai pods (this page)', 'Whole, broken or deseeded.', 'Boiling, extraction and milling.'],
      ['Shikakai powder', 'Milled pods.', 'Ready hair-wash mixes.', 'shikakai-powder'],
      ['Whole reetha', 'Nut shell; stronger lather.', 'Liquid soap and laundry.', 'reetha-soapnut'],
      ['Dried amla', 'Sour fruit.', 'Boiled with shikakai for hair.', 'amla'],
    ],
    null,
    ['With or without seeds.', 'Thorns, twigs and insect holes.', 'Moisture, up to 10%.', 'New-crop or stored pods.'],
  ),
  'shikakai-powder': g(
    [
      ['Shikakai powder (this page)', 'Milled pods; mild lather.', 'Hair-wash powders and bars.'],
      ['Shikakai pods', 'Whole or deseeded.', 'Boiling and extraction.', 'shikakai-pods'],
      ['Reetha powder', 'Stronger lather.', 'Cleaning and hair wash.', 'reetha-powder'],
      ['Amla powder', 'No lather; sour fruit.', 'Hair packs.', 'amla-powder'],
      ['Amla, reetha and shikakai powders', 'Ready blend.', 'Private label.', 'hair-care-herb-powders'],
    ],
    null,
    ['Deseeded pods or whole pods milled.', 'Mesh: 80–150.', 'Moisture, up to 8%.', 'Lather test and microbiology.'],
  ),
  'pomegranate-peel-powder': g(
    [
      ['Pomegranate peel powder (this page)', 'Milled rind, rich in tannins.', 'Masks, soaps and dyeing.'],
      ['Pomegranate peel', 'Dried pieces.', 'Dyers and extractors.', 'pomegranate-peel'],
      ['Haritaki powder', 'Myrobalan tannin.', 'Cotton dyeing.', 'haritaki-powder'],
      ['Manjistha powder', 'Red dye root.', 'Face packs and dyeing.', 'manjistha-root-powder'],
    ],
    null,
    ['Mesh: fine for skin, coarse for dye.', 'Colour: dark brown can mean mould.', 'Tannin test.', 'Pesticide residues, since it is a fruit skin.'],
  ),
  'jamun-seed-powder': g(
    [
      ['Jamun seed powder (this page)', 'Milled seed of the Java plum.', 'Capsules and churna.'],
      ['Jamun seed', 'Whole dried seed.', 'Your own milling and extraction.', 'jamun-seed'],
      ['Gurmar powder', 'Gymnema leaf.', 'Blended with jamun seed.', 'gurmar-powder'],
      ['Fenugreek powder', 'Bitter food seed.', 'Food and blends.', 'fenugreek-powder'],
    ],
    null,
    ['Seed washed free of pulp.', 'Seed powder, not fruit powder.', 'Total ash, up to 5%.', 'Moisture and microbiology.'],
  ),
  // ── Seeds, gums, extracts and dye leaves added in batch 8 ──
  'mucuna-seed-powder': g(
    [
      ['Kaunch beej powder (this page)', 'Milled seed, 60–100 mesh; about 4% L-DOPA.', 'Churna, capsules and herbal blends.'],
      ['Mucuna seeds', 'Whole seed, black or grey-brown.', 'Your own milling and extraction.', 'mucuna-seeds'],
      ['Mucuna extract', '15%, 20% or 98% L-DOPA.', 'Labels that state a figure.', 'mucuna-extract'],
      ['Ashwagandha root powder', 'Bitter root powder.', 'Herbal ranges.', 'ashwagandha-root-powder'],
    ],
    null,
    ['L-DOPA figure and the test method.', 'Mesh: 60–80 for churna, 80–100 for capsules.', 'Milling date, because powder goes stale.', 'Import rules for Mucuna pruriens in your country.'],
  ),
  'cassia-gum-powder': g(
    [
      ['Cassia gum powder (this page)', 'Purified endosperm gum, INS 427.', 'Pet food, dairy and industrial gelling.'],
      ['Cassia tora seeds', 'The raw seed.', 'Your own gum processing and roasting.', 'cassia-tora-seeds'],
      ['Guar gum powder', 'A galactomannan with more galactose.', 'Food thickening.', 'guar-gum'],
      ['Gum ghatti', 'A tree exudate.', 'Beverage emulsions.', 'gum-ghatti'],
    ],
    null,
    ['Anthraquinones, at most 0.5 mg/kg.', 'Galactomannan, at least 75%.', 'Viscosity and the gelling partner you use.', 'Permitted uses in your own market.'],
  ),
  'boswellia-powder': g(
    [
      ['Boswellia powder (this page)', 'Milled Boswellia serrata resin.', 'Extraction, capsules and incense cones.'],
      ['Boswellia resin', 'Graded tears.', 'Incense and your own milling.', 'boswellia-resin'],
      ['Boswellia extract', '65% or 85% boswellic acids.', 'Labels that state a figure.', 'boswellia-extract'],
      ['Guggul resin', 'Commiphora wightii; CITES-listed.', 'Ayurvedic makers.', 'guggul-resin'],
    ],
    null,
    ['Species on the order: Boswellia serrata.', 'Caking: keep drums under 25 °C.', 'Acid-insoluble ash, up to 8%.', 'Carrier, if a free-flow agent is added.'],
  ),
  'gum-arabic-powder': g(
    [
      ['Gum arabic powder (this page)', 'Spray-dried; dissolves cold.', 'Beverages, flavour encapsulation and confectionery.'],
      ['Gum arabic', 'Granular or kibbled tears.', 'Buyers who dissolve in a tank.', 'gum-arabic'],
      ['Gum ghatti', 'Stronger emulsifier, cloudier solution.', 'Beverage emulsions.', 'gum-ghatti'],
      ['Tragacanth gum', 'Swells into a paste.', 'Sugar paste and suspensions.', 'tragacanth-gum'],
    ],
    null,
    ['Hashab or seyal base.', 'Moisture, up to 10% for spray-dried.', 'Lead, up to 2 mg/kg; Salmonella negative.', 'Sealed drums: powder takes up moisture.'],
  ),
  'boswellia-extract': g(
    [
      ['Boswellia extract (this page)', '65% or 85% boswellic acids.', 'Capsules and tablets.'],
      ['Boswellia resin', 'Raw tears.', 'Incense and extraction.', 'boswellia-resin'],
      ['Boswellia powder', 'Milled resin.', 'Capsules and your own extraction.', 'boswellia-powder'],
      ['Curcumin 95%', 'Turmeric extract.', 'Blended with boswellia.', 'curcumin-extract'],
    ],
    null,
    ['Which acids the total counts: name them.', 'HPLC report for the lot.', 'AKBA grade, if your label names it.', 'Residual solvents and heavy metals.'],
  ),
  'mucuna-extract': g(
    [
      ['Mucuna extract (this page)', '15%, 20% or 98% L-DOPA.', 'Capsules and tablets.'],
      ['Mucuna seeds', 'Whole seed, about 4% L-DOPA.', 'Extraction and milling.', 'mucuna-seeds'],
      ['Kaunch beej powder', 'Milled seed.', 'Churna and capsules.', 'mucuna-seed-powder'],
      ['Ashwagandha extract', 'Root extract, 2.5% or 5%.', 'Herbal blends.', 'ashwagandha-extract'],
    ],
    null,
    ['L-DOPA figure and method: HPLC or UV.', 'Natural-range or near-pure grade.', 'Import rules for Mucuna pruriens in your country.', 'Residual solvents.'],
  ),
  'tribulus-extract': g(
    [
      ['Tribulus extract (this page)', '40%, 60% or 90% saponins.', 'Capsules and tablets.'],
      ['Gokhru fruit', 'Whole cleaned fruit.', 'Kwath and extraction.', 'gokhru'],
      ['Gokhru powder', 'Milled fruit.', 'Churna and capsules.', 'gokhru-powder'],
      ['Safed musli', 'White root.', 'Supplement blends.', 'safed-musli'],
    ],
    null,
    ['Saponin figure and the gravimetric method.', 'Protodioscin, if your label names it.', 'Fruit or whole plant.', 'Heavy metals and microbiology.'],
  ),
  'amla-extract': g(
    [
      ['Amla extract (this page)', '30–60% tannins, or a ratio extract.', 'Capsules, drinks and cosmetics.'],
      ['Amla powder', 'Milled seedless fruit.', 'Churna, drinks and hair packs.', 'amla-powder'],
      ['Dried amla', 'Seedless pieces.', 'Candy, tea and your own milling.', 'amla'],
      ['Triphala', 'Amla with haritaki and bibhitaki.', 'Ready blend.', 'triphala'],
    ],
    null,
    ['Tannins or vitamin C: say which you buy on.', 'Whether the vitamin C is natural or added.', 'Seedless fruit as the plant part.', 'Ratio extracts state process, not assay.'],
  ),
  'black-pepper-extract': g(
    [
      ['Black pepper extract (this page)', 'Piperine 95% by HPLC.', 'Supplement blends.'],
      ['Black pepper', 'Whole pepper by grade.', 'Grinding and oleoresin.', 'black-pepper'],
      ['Black pepper powder', 'Ground pepper.', 'Food and seasoning.', 'black-pepper-powder'],
      ['Ginger extract', 'Gingerols or oleoresin.', 'Blended with pepper.', 'ginger-extract'],
    ],
    null,
    ['Piperine figure and the HPLC method.', 'Piperine or oleoresin: they are different goods.', 'Residual solvents.', 'Permitted use and dose in your market.'],
  ),
  'indigo-leaves': g(
    [
      ['Indigo leaves (this page)', 'Whole shade-dried Indigofera tinctoria leaf.', 'Millers, dyers and extract makers.'],
      ['Indigo powder', 'Milled leaf, 150–200 mesh.', 'Hair colour after henna.', 'indigo-powder'],
      ['Henna leaves', 'Whole Lawsonia inermis leaf.', 'Milling and extraction.', 'henna-leaves'],
      ['Neutral henna', 'Senna italica; no colour.', 'Conditioning blends.', 'neutral-henna'],
    ],
    null,
    ['Dark green-blue leaf, not brown.', 'Stalk share and ash figures.', 'Crop year.', 'Air-tight packing.'],
  ),
};
