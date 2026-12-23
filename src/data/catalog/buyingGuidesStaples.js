// "How it compares" guides for rice, pulses and flours. Grain facts repeat the product pages. Months and crop durations:
// Agriculture Ministry harvest tables (Andhra paddy, bajra), ICAR (Pusa 1718 and 1509, Swarna, MTU 1010), Vikaspedia
// (Kalanamak, urad, ragi). No `season` means no source was found: do not add months from memory.
import { g } from './buyingGuidesMore';

const BASMATI = [['Harvest', 'October–November in Punjab, Haryana and western Uttar Pradesh.'], ['Ageing', '6–12 months on request.']];
const BASMATI_BROKEN = [['Paddy harvest', 'October–November in Punjab, Haryana and western Uttar Pradesh.'], ['Supply', 'Separated when head rice is milled and graded, so it follows the milling season.']];
const ANDHRA = [['Harvest', 'In Andhra Pradesh, kharif paddy is cut in November–December and rabi paddy in May–June.']];
const MOONG = [['Harvest', 'Kharif moong September–October and summer moong May–June, mainly in Rajasthan and Madhya Pradesh.'], ['Best time to book', 'October–January and June–August, after each harvest.']];
const GRAM = [['Sowing', 'September–November, as a winter (rabi) crop.'], ['Harvest', 'February–April, mainly in Madhya Pradesh, Maharashtra and Rajasthan.'], ['Best time to book', 'March–June, when new crop is in the market.']];
const WHEAT = [['Wheat sowing', 'October–November.'], ['Wheat harvest', 'March–April.']];

export const STAPLE_GUIDES = {
  // ── Basmati ──
  '1718-basmati-rice': g(
    [
      ['1718 (this page)', 'Pusa Basmati 1718: 1121 bred with two genes that resist bacterial blight.', 'Buyers who want 1121-type rice and check residue reports.'],
      ['1121', 'The longest grain of the three: 8.35–8.40 mm before cooking.', 'Premium biryani rice sold on length.', '1121-basmati-rice'],
      ['1509', 'Ready about 30 days before 1121; at least 8.0 mm.', 'Value basmati.', '1509-basmati-rice'],
    ],
    [['Crop length', 'About 136–138 days from sowing.'], ...BASMATI],
    ['Raw, steam or sella finish.', 'Average grain length and broken share (1% or 2%).', 'Months of ageing.', 'Residue tests your market asks for.'],
  ),
  'other-basmati-varieties': g(
    [
      ['PB-1, 1692, 1847, 1885, 1886 (this page)', 'Basmati varieties outside the main names; about 7.4–8.5 mm.', 'Markets that already prefer one of these names.'],
      ['1401', 'Pusa Basmati 6; about 7.7 mm.', 'Everyday basmati packs.', '1401-basmati-rice'],
      ['1121', '8.35–8.40 mm before cooking.', 'Length.', '1121-basmati-rice'],
      ['Traditional basmati', 'About 7.3 mm, with a stronger aroma.', 'Aroma.', 'traditional-basmati-rice'],
    ],
    BASMATI,
    ['The variety you name; some are offered in smaller lots.', 'Raw, steam or sella finish.', 'Ageing and broken share.'],
  ),
  '1401-basmati-rice': g(
    [
      ['1401 (this page)', 'Pusa Basmati 6; about 7.7 mm before cooking.', 'Everyday basmati packs, pulao and table rice.'],
      ['Traditional basmati', 'About 7.3 mm; the strongest aroma.', 'Buyers who sell on aroma.', 'traditional-basmati-rice'],
      ['1509', 'About 8.4 mm; early crop.', 'Longer grain at a value price.', '1509-basmati-rice'],
      ['1121', '8.35–8.40 mm, and the longest cooked grain.', 'Biryani sold on length.', '1121-basmati-rice'],
    ],
    BASMATI,
    ['Raw, steam or sella finish.', 'Average grain length and broken share.', 'Months of ageing.', 'Whether the lot is 1401 or the newer 1886.'],
  ),
  'tibar-basmati': g(
    [
      ['Tibar (this page)', 'Largest basmati broken, about 3/4 of a full grain.', 'Restaurants, caterers and value retail packs.'],
      ['Dubar', 'About half a grain.', 'Everyday cooking at a lower cost.', 'dubar-basmati'],
      ['Mogra', 'Small pieces.', 'Khichdi, kheer and food factories.', 'mogra-basmati'],
      ['Full-grain 1121', 'Whole grain.', 'Biryani where length is seen.', '1121-basmati-rice'],
    ],
    BASMATI_BROKEN,
    ['The basmati variety it was milled from.', 'Average piece length.', 'Raw, steam or sella finish.', 'Sortex cleaning.'],
  ),
  'dubar-basmati': g(
    [
      ['Dubar (this page)', 'Basmati broken of about half a grain.', 'Food service and price-sensitive retail.'],
      ['Tibar', 'About 3/4 of a grain.', 'A longer look on the plate.', 'tibar-basmati'],
      ['Mogra', 'Smaller than dubar.', 'Soft dishes and manufacturing.', 'mogra-basmati'],
    ],
    BASMATI_BROKEN,
    ['Share of smaller pieces in the lot.', 'Variety: 1121 and 1509 dubar are not the same length.', 'Finish and Sortex cleaning.'],
  ),
  'mogra-basmati': g(
    [
      ['Mogra (this page)', 'Small basmati broken that keeps the aroma.', 'Khichdi, kheer and everyday rice.'],
      ['Dubar', 'Larger, about half a grain.', 'Meals where grains should show.', 'dubar-basmati'],
      ['Mini mogra', 'The smallest grade.', 'Flour and manufacturing.', 'mini-mogra-basmati'],
      ['Non-basmati broken', 'No basmati aroma.', 'Uses where aroma does not matter.', 'broken-rice'],
    ],
    BASMATI_BROKEN,
    ['Piece size range.', 'Aroma, which depends on the variety and its age.', 'Dust and bran left in the lot.'],
  ),
  'mini-mogra-basmati': g(
    [
      ['Mini mogra (this page)', 'The smallest basmati pieces.', 'Rice flour, kheer mixes and food factories.'],
      ['Mogra', 'One size larger.', 'Cooked rice dishes.', 'mogra-basmati'],
      ['100% broken rice', 'Non-basmati pieces.', 'Bulk flour, brewing and feed.', '100-broken-rice'],
    ],
    BASMATI_BROKEN,
    ['Cleanliness: small pieces hold more dust and bran.', 'Moisture, for buyers who mill it.', 'Volume per shipment.'],
  ),
  // ── How the rice is processed ──
  'raw-white-rice': g(
    [
      ['Raw (this page)', 'Milled straight from paddy, no heat.', 'Soft texture and full aroma.'],
      ['Steam', 'Paddy steamed lightly before milling.', 'Firmer rice that still looks white.', 'steam-rice'],
      ['White sella', 'Parboiled, near-white.', 'Catering, where rice is held hot.', 'white-sella-rice'],
      ['Golden sella', 'Parboiled longer, golden.', 'Kabsa and mandi.', 'golden-sella-rice'],
    ],
    null,
    ['The variety: basmati and non-basmati prices are far apart.', 'Broken percentage.', 'Ageing; new raw rice cooks stickier.', 'Double polish and Sortex.'],
  ),
  'steam-rice': g(
    [
      ['Steam (this page)', 'Between raw and sella in texture.', 'Separate grains with a white look.'],
      ['Raw', 'Softer, stronger aroma.', 'Home cooking and pulao.', 'raw-white-rice'],
      ['White sella', 'Fully parboiled, more robust.', 'Large-batch catering.', 'white-sella-rice'],
    ],
    null,
    ['Variety and grain length.', 'Broken percentage.', 'Evenness of colour after steaming.', 'Sortex cleaning.'],
  ),
  'parboiled-rice': g(
    [
      ['Parboiled (this page)', 'Soaked, steamed and dried in the husk, then milled.', 'Firm, separate grains and long holding.'],
      ['IR64 parboiled', 'Long-grain non-basmati.', 'Volume trade to Africa and Asia.', 'ir64-rice'],
      ['Swarna parboiled', 'Shorter, firm grain.', 'West Africa and Bangladesh.', 'swarna-rice'],
      ['Golden sella', 'Parboiled basmati or long grain.', 'Gulf biryani and kabsa.', 'golden-sella-rice'],
    ],
    null,
    ['Variety and grain length.', 'Broken grade, from 5% upwards.', 'Colour, from white to golden.', 'Moisture and Sortex cleaning.'],
  ),
  'white-sella-rice': g(
    [
      ['White sella (this page)', 'Parboiled and kept near-white.', 'Hotels and caterers cooking biryani in bulk.'],
      ['Cream sella', 'A little deeper in colour.', 'Biryani and pulao with a warm tone.', 'cream-sella-rice'],
      ['Golden sella', 'Steamed longer; golden.', 'Kabsa and mandi.', 'golden-sella-rice'],
      ['Steam', 'Lighter treatment.', 'A softer bite.', 'steam-rice'],
    ],
    null,
    ['Whiteness and evenness of colour.', 'Variety: 1121, 1509 or non-basmati.', 'Broken share and ageing.'],
  ),
  'cream-sella-rice': g(
    [
      ['Cream sella (this page)', 'Parboiled, light cream colour.', 'Biryani and pulao.'],
      ['White sella', 'Whiter, same strength in cooking.', 'Buffets that want white rice.', 'white-sella-rice'],
      ['Golden sella', 'Deeper gold.', 'Gulf rice dishes.', 'golden-sella-rice'],
    ],
    null,
    ['Colour match with your last shipment; send a sample.', 'Variety and grain length.', 'Broken percentage.'],
  ),
  'golden-sella-rice': g(
    [
      ['Golden sella (this page)', 'Parboiled longer, which gives the golden colour.', 'Kabsa, mandi and large-pot biryani.'],
      ['Cream sella', 'Lighter colour.', 'A softer golden look.', 'cream-sella-rice'],
      ['White sella', 'Near-white.', 'White rice that stays separate.', 'white-sella-rice'],
      ['1121 basmati', 'Also sold as golden sella.', 'The longest golden grain.', '1121-basmati-rice'],
    ],
    null,
    ['Depth and evenness of the golden colour.', 'Basmati or non-basmati paddy.', 'Damaged and dark grains.', 'Ageing.'],
  ),
  'brown-rice': g(
    [
      ['Brown rice (this page)', 'Only the husk is removed; the bran stays on.', 'Health-food ranges.'],
      ['Unpolished rice', 'Lightly milled; part of the bran stays.', 'A quicker-cooking middle choice.', 'unpolished-rice'],
      ['Matta rice', 'Parboiled red rice with its bran.', 'Kerala meals.', 'matta-rice'],
      ['Raw white rice', 'Bran removed.', 'Longer shelf life and a softer bite.', 'raw-white-rice'],
    ],
    null,
    ['Basmati or non-basmati variety.', 'Freshness: the bran holds oil and can turn rancid.', 'Vacuum or barrier packing.'],
  ),
  'unpolished-rice': g(
    [
      ['Unpolished (this page)', 'Lightly milled, part of the bran left.', 'Health-focused grocery brands.'],
      ['Brown rice', 'All the bran left on.', 'Whole-grain ranges.', 'brown-rice'],
      ['Sona Masuri', 'Can also be supplied unpolished.', 'South Indian daily rice.', 'sona-masuri-rice'],
    ],
    null,
    ['How much bran you want left; approve a sample.', 'The variety.', 'Packing that protects the bran oil.'],
  ),
  // ── Broken rice ──
  'broken-rice': g(
    [
      ['Broken rice (this page)', 'Pieces separated in milling, sold by share: 25% to 100%.', 'Flour, batter, brewing and feed.'],
      ['100% broken', 'Broken pieces only.', 'Industrial buyers.', '100-broken-rice'],
      ['Basmati tibar', 'Large basmati pieces.', 'Table rice with aroma.', 'tibar-basmati'],
    ],
    null,
    ['Broken percentage and piece size.', 'Raw or parboiled.', 'Export rules for broken rice on the day.', 'Bulk bags or 25–50 kg bags.'],
  ),
  '100-broken-rice': g(
    [
      ['100% broken (this page)', 'Made up entirely of broken pieces.', 'Rice flour, brewing, pet food and feed.'],
      ['25% broken rice', 'Mostly whole grain.', 'Low-cost table rice.', 'ir64-rice'],
      ['Rice flour', 'Already milled.', 'Buyers without a mill.', 'rice-flour'],
      ['Mini mogra', 'Basmati pieces with aroma.', 'Aromatic mixes and kheer.', 'mini-mogra-basmati'],
    ],
    null,
    ['Food grade or feed grade.', 'Raw or parboiled.', 'Bran, dust and foreign matter.', 'Export rules for broken rice on the day.'],
  ),
  // ── Regional and non-basmati varieties ──
  'swarna-rice': g(
    [
      ['Swarna, MTU 7029 (this page)', 'A late variety, about 150 days; firm grain, mostly parboiled.', 'West Africa and Bangladesh.'],
      ['IR64', 'Longer grain, 6.0–6.2 mm.', 'Buyers who specify long grain.', 'ir64-rice'],
      ['MTU 1010', 'Long, slender grain from a shorter crop.', 'Raw or parboiled long grain.', 'mtu-1010-rice'],
      ['BPT 5204', 'Finer grain.', 'South Indian table rice.', 'bpt-rice'],
    ],
    ANDHRA,
    ['Broken grade: 5%, 25% or more.', 'Parboiled or raw.', 'Sortex cleaning.', 'Export rules for non-basmati rice on the day.'],
  ),
  'mtu-1010-rice': g(
    [
      ['MTU 1010 (this page)', 'Long, slender grain; a crop of about 120 days.', 'Long-grain rice at volume.'],
      ['IR64', 'Similar use, 6.0–6.2 mm.', 'Contracts that name IR64.', 'ir64-rice'],
      ['Swarna', 'Shorter, firm grain.', 'Parboiled rice for West Africa.', 'swarna-rice'],
      ['Parmal', 'North Indian long grain.', 'Food service.', 'parmal-rice'],
    ],
    ANDHRA,
    ['Broken percentage.', 'Raw or parboiled.', 'Moisture and Sortex cleaning.', 'Whether your buyer accepts IR64 in its place.'],
  ),
  'ir36-rice': g(
    [
      ['IR36 (this page)', 'Long-grain non-basmati, close to IR64.', 'Value long grain, raw or parboiled.'],
      ['IR64', 'The better-known name in trade.', 'Tenders that name IR64.', 'ir64-rice'],
      ['MTU 1010', 'Long, slender grain.', 'A second offer to compare.', 'mtu-1010-rice'],
    ],
    null,
    ['Broken percentage.', 'Raw or parboiled.', 'Moisture, Sortex and bag size.', 'Export rules on the day.'],
  ),
  'parmal-rice': g(
    [
      ['Parmal (this page)', 'Long-grain rice from Punjab, Haryana and Uttar Pradesh.', 'Food service and value packs.'],
      ['PR11', 'Named Punjab variety, also sold steam and sella.', 'Caterers.', 'pr11-rice'],
      ['PR14', 'Slightly longer than PR11.', 'Low-cost biryani rice.', 'pr14-rice'],
      ['1509 basmati', 'Aromatic, at least 8.0 mm.', 'Moving up to basmati.', '1509-basmati-rice'],
    ],
    null,
    ['Broken percentage.', 'Raw or parboiled finish.', 'Grain length in the lot.', 'Sortex cleaning.'],
  ),
  'pr11-rice': g(
    [
      ['PR11 (this page)', 'Punjab long grain, 6.8–6.9 mm; cooks separate.', 'Caterers and Gulf buyers.'],
      ['Sharbati', 'Slightly longer, 7.0–7.1 mm.', 'A closer look to basmati.', 'sharbati-rice'],
      ['PR14', 'Slightly longer grain.', 'Biryani on a budget.', 'pr14-rice'],
      ['Parmal', 'Common North Indian long grain.', 'Value long grain.', 'parmal-rice'],
      ['1509 basmati', 'True basmati with aroma.', 'Labels that must say basmati.', '1509-basmati-rice'],
    ],
    null,
    ['Raw, steam or sella finish.', 'Grain length and broken share.', 'Ageing.', 'It is not basmati and must not be labelled so.'],
  ),
  'pr14-rice': g(
    [
      ['PR14 (this page)', 'Punjab long grain, about 6.9 mm.', 'Economical biryani rice.'],
      ['Sugandha', 'Much longer, 7.8–7.9 mm.', 'Length without a basmati label.', 'sugandha-rice'],
      ['PR11', 'Shorter by a little.', 'Everyday catering.', 'pr11-rice'],
      ['1509 basmati', 'At least 8.0 mm, with aroma.', 'Basmati labels.', '1509-basmati-rice'],
    ],
    null,
    ['Raw, steam or sella finish.', 'Average length and broken share.', 'Sortex cleaning and polish.'],
  ),
  'hmt-rice': g(
    [
      ['HMT (this page)', 'Small, slender, aromatic grain from Madhya Pradesh and Maharashtra.', 'Soft daily rice for western and central Indian homes.'],
      ['Kolam', 'Small, soft grain from Maharashtra and Gujarat.', 'Mumbai and Gujarati customers.', 'kolam-rice'],
      ['Sona Masuri', 'Medium grain, 5.0–5.4 mm.', 'South Indian homes.', 'sona-masuri-rice'],
      ['BPT 5204', 'Fine, medium grain from Andhra and Telangana.', 'South Indian restaurants.', 'bpt-rice'],
    ],
    null,
    ['Raw or steam finish.', 'Months of ageing.', 'Broken share, usually up to 5%.', 'Bag size and your own brand printing.'],
  ),
  'kolam-rice': g(
    [
      ['Kolam (this page)', 'Small, soft-cooking grain from Maharashtra and Gujarat.', 'Dal-rice, curd rice and daily meals.'],
      ['HMT', 'Small, slender and aromatic.', 'Buyers who want more aroma.', 'hmt-rice'],
      ['Sona Masuri', 'Lighter, medium grain.', 'South Indian meals.', 'sona-masuri-rice'],
    ],
    null,
    ['Raw or steam finish.', 'Months of ageing.', 'Broken share.', '10 kg or 25 kg bags, plain or in your brand.'],
  ),
  'bpt-rice': g(
    [
      ['BPT 5204 (this page)', 'Samba Mahsuri: fine, medium grain.', 'South Indian meals and restaurants.'],
      ['Sona Masuri', 'Close in use; 5.0–5.4 mm.', 'The better-known retail name.', 'sona-masuri-rice'],
      ['RNR 15048', 'Fine grain from Telangana.', 'Buyers who ask for Telangana Sona.', 'rnr-rice'],
      ['Ponni', 'Tamil Nadu rice, raw or boiled.', 'Tamil homes.', 'ponni-rice'],
    ],
    ANDHRA,
    ['Ageing and crop year.', 'Raw or steam finish.', 'Broken share.', 'Whether the lot is pure BPT or a mix of fine rices.'],
  ),
  'rnr-rice': g(
    [
      ['RNR 15048 (this page)', 'Telangana Sona: fine, short slender grain.', 'Buyers who ask for it by name.'],
      ['BPT 5204', 'Fine grain, widely known in the south.', 'Restaurants.', 'bpt-rice'],
      ['Sona Masuri', 'Light, medium grain.', 'Broad retail demand.', 'sona-masuri-rice'],
    ],
    null,
    ['Proof of variety from the mill.', 'Crop year and ageing.', 'Raw or steam finish.', 'Broken share.'],
  ),
  'ponni-rice': g(
    [
      ['Ponni (this page)', 'Tamil Nadu medium grain, 5.0–5.5 mm; raw or boiled.', 'Tamil homes in Sri Lanka, Malaysia and Singapore.'],
      ['Idli rice', 'Short, bold, parboiled.', 'Batter, not table rice.', 'idli-rice'],
      ['Jeera samba', 'Tiny, aromatic grain.', 'South Indian biryani.', 'jeera-samba-rice'],
      ['Sona Masuri', 'Light, medium grain.', 'Wider South Indian demand.', 'sona-masuri-rice'],
    ],
    null,
    ['Raw or boiled.', 'Ageing: aged Ponni cooks less sticky.', 'Broken share.', 'Bag size and brand printing.'],
  ),
  'idli-rice': g(
    [
      ['Idli rice (this page)', 'Short, bold, parboiled.', 'Idli and dosa batter with urad dal.'],
      ['Ponni boiled', 'Slimmer table rice.', 'Meals.', 'ponni-rice'],
      ['Rice flour', 'Ready milled.', 'Instant mixes.', 'rice-flour'],
      ['Urad gota', 'The dal ground with the rice.', 'Ordering both in one container.', 'urad-gota'],
    ],
    null,
    ['Boldness and evenness of grain.', 'Cleanliness, with no stones.', 'Broken share.', '10–25 kg bag size.'],
  ),
  'matta-rice': g(
    [
      ['Matta (this page)', 'Bold, parboiled red rice from Kerala, bran kept on.', 'Kerala meals.'],
      ['Red rice', 'Raw red rice from other regions.', 'Health-food packs.', 'red-rice'],
      ['Brown rice', 'Husked only, not parboiled.', 'Health-food ranges.', 'brown-rice'],
      ['Idli rice', 'White, short, bold.', 'Batter.', 'idli-rice'],
    ],
    null,
    ['Depth of the red colour.', 'Whole grain or broken.', 'Share of white grains.', 'Bag size for Gulf grocery stores.'],
  ),
  'kalanamak-rice': g(
    [
      ['Kalanamak (this page)', 'Aromatic heritage rice from eastern Uttar Pradesh; black husk, GI tag.', 'Premium small packs with a story.'],
      ['Traditional basmati', 'Long, aromatic grain.', 'Buyers who want length and aroma.', 'traditional-basmati-rice'],
      ['Jeera samba', 'Tiny, aromatic southern rice.', 'South Indian biryani.', 'jeera-samba-rice'],
    ],
    [['Sowing', 'June–July.'], ['Harvest', 'November–December in and around Siddharthnagar, Uttar Pradesh.']],
    ['Proof of GI origin.', 'Aroma: cook a sample before you book.', 'Small lots and retail packing.'],
  ),
  'sharbati-rice': g(
    [
      ['Sharbati (this page)', 'Slender non-basmati, 7.0–7.1 mm.', 'Catering and long-grain packs.'],
      ['PR11', 'A little shorter, 6.8–6.9 mm.', 'Everyday catering.', 'pr11-rice'],
      ['Sugandha', 'Longer, 7.8–7.9 mm, lightly aromatic.', 'Extra length on the plate.', 'sugandha-rice'],
      ['1401 basmati', 'About 7.7 mm, true basmati.', 'Labels that must say basmati.', '1401-basmati-rice'],
    ],
    null,
    ['Raw, steam or sella finish.', 'Measured average length.', 'Broken share: 2% or 5%.', 'Other varieties mixed into the lot.', 'It is not basmati and must not be labelled so.'],
  ),
  'sugandha-rice': g(
    [
      ['Sugandha (this page)', 'Extra-long non-basmati, 7.8–7.9 mm.', 'Restaurants and caterers.'],
      ['1509 basmati', 'About 8.4 mm, true basmati.', 'Basmati labels.', '1509-basmati-rice'],
      ['Sharbati', 'Shorter, 7.0–7.1 mm.', 'A lower price point.', 'sharbati-rice'],
      ['PR14', 'About 6.9 mm.', 'Budget catering.', 'pr14-rice'],
    ],
    null,
    ['The variety behind the name.', 'Measured average length.', 'Raw, steam or sella finish.', 'Broken share.'],
  ),
  'gobindobhog-rice': g(
    [
      ['Gobindobhog (this page)', 'Short, bold, buttery aroma; West Bengal GI.', 'Kheer, khichuri and festival packs.'],
      ['Jeera samba', 'Tiny aromatic southern rice, 3.5–4.5 mm.', 'Tamil and Kerala biryani.', 'jeera-samba-rice'],
      ['Kalanamak', 'Aromatic rice from eastern Uttar Pradesh.', 'Heritage retail packs.', 'kalanamak-rice'],
      ['Mogra basmati', 'Small basmati pieces.', 'Low-cost aromatic kheer.', 'mogra-basmati'],
    ],
    null,
    ['Origin papers for the GI name.', 'Aroma and age of the lot.', 'Broken grains and stones.', 'Small packs or bulk bags.'],
  ),
  'black-rice': g(
    [
      ['Black rice (this page)', 'Black bran kept on; cooks purple, slightly sticky.', 'Health-food and restaurant packs.'],
      ['Red rice', 'Red bran; firmer and nuttier.', 'Whole-grain ranges.', 'red-rice'],
      ['Brown rice', 'Tan bran, mild taste.', 'Everyday whole grain.', 'brown-rice'],
      ['Kalanamak', 'Black husk, white grain.', 'Aromatic white rice.', 'kalanamak-rice'],
    ],
    null,
    ['Origin: Chakhao from Manipur or another black rice.', 'Evenness of colour.', 'Small harvests.', 'Vacuum packing for long storage.'],
  ),
  'red-rice': g(
    [
      ['Red rice (this page)', 'Raw rice with red bran, whole or lightly milled.', 'Health-food and regional packs.'],
      ['Matta', 'Kerala’s bold red rice, parboiled.', 'Kerala meals.', 'matta-rice'],
      ['Black rice', 'Dark bran; cooks purple.', 'Specialty packs.', 'black-rice'],
      ['Brown rice', 'Tan bran.', 'Mainstream whole grain.', 'brown-rice'],
    ],
    null,
    ['The variety and its region.', 'Bran on or lightly milled.', 'Share of white grains.', 'Vacuum packing for long storage.'],
  ),
  // ── Chickpeas ──
  'desi-chickpeas': g(
    [
      ['Desi chickpea (this page)', 'Small, brown, thick-skinned.', 'Whole cooking, dal and besan mills.'],
      ['Kala chana', 'The dark desi type sold for the table.', 'Retail packs.', 'kala-chana'],
      ['Kabuli chickpea', 'Large and cream; about 7–12 mm.', 'Hummus, cans and salads.', 'kabuli-chickpeas'],
      ['Chana dal', 'Desi chickpea, hulled and split.', 'Buyers without a dal mill.', 'chana-dal'],
    ],
    GRAM,
    ['Size and evenness.', 'Dal recovery, for millers.', 'Weevilled and damaged grains.', 'Import duty in your country, which can change quickly.'],
  ),
  'kala-chana': g(
    [
      ['Kala chana (this page)', 'Dark brown to black desi chickpea.', 'Curry, sprouts and salads.'],
      ['Desi chickpea', 'Brown, sold in bulk to mills.', 'Dal and besan.', 'desi-chickpeas'],
      ['Roasted chana', 'Ready to eat.', 'Snack packs.', 'roasted-chana'],
      ['Kabuli chickpea', 'Large, cream, thin-skinned.', 'Chole and hummus.', 'kabuli-chickpeas'],
    ],
    GRAM,
    ['Colour and size.', 'Cooking time; ask for a sample to boil.', 'Damaged and weevilled grains.', '1–5 kg retail packing.'],
  ),
  'chana-dal': g(
    [
      ['Chana dal (this page)', 'Desi chickpea, skin off, split.', 'Dal, snacks and besan.'],
      ['Besan', 'The same dal, milled.', 'Pakora, sev and sweets.', 'besan'],
      ['Toor dal', 'Split pigeon pea; cooks softer.', 'Sambar and daily dal.', 'split-toor-dal'],
      ['Kala chana', 'Whole, skin on.', 'Curry and sprouts.', 'kala-chana'],
    ],
    GRAM,
    ['Bold or standard grade.', 'Polished or unpolished.', 'Under-sized grains, up to 2%.', 'Broken pieces and powder in the bag.'],
  ),
  'roasted-chana': g(
    [
      ['Roasted chana (this page)', 'Desi chickpea roasted in sand or hot air, with or without skin.', 'Snack packs, chutney and namkeen.'],
      ['Kala chana', 'Raw, needs soaking and cooking.', 'Curry.', 'kala-chana'],
      ['Snacks and namkeen', 'Seasoned, ready-packed snacks.', 'Retail shelves.', 'snacks-namkeen'],
    ],
    null,
    ['With skin or without skin.', 'Even, crunchy roast and few burnt grains.', 'Plain, salted or spiced.', 'Moisture-proof retail packing.'],
  ),
  // ── Moong ──
  'whole-green-moong': g(
    [
      ['Whole green moong (this page)', 'Mung bean with its green skin.', 'Sprouts, curry and dal mills.'],
      ['Moong chilka', 'Split, skin on.', 'Thicker dal.', 'moong-chilka'],
      ['Yellow moong dal', 'Split, skin off.', 'Khichdi and quick dal.', 'yellow-moong-dal'],
    ],
    MOONG,
    ['Colour and size.', 'Germination, if you sell it for sprouting.', 'Hard seeds that do not soak.', 'Damaged and weevilled grains.'],
  ),
  'moong-chilka': g(
    [
      ['Moong chilka (this page)', 'Split mung bean, green skin on.', 'North Indian dal with more texture.'],
      ['Yellow moong dal', 'Skin removed.', 'A lighter, quicker dal.', 'yellow-moong-dal'],
      ['Whole green moong', 'Not split.', 'Sprouts and curry.', 'whole-green-moong'],
    ],
    MOONG,
    ['How much loose skin is in the lot.', 'Green colour.', 'Broken pieces.', 'Retail or bulk packing.'],
  ),
  'split-moong': g(
    [
      ['Split moong (this page)', 'Mung bean split in two, with or without skin.', 'Buyers who take both kinds.'],
      ['Moong chilka', 'The skin-on kind.', 'Traditional dal.', 'moong-chilka'],
      ['Yellow moong dal', 'The skinless kind.', 'Khichdi, snacks and sweets.', 'yellow-moong-dal'],
    ],
    MOONG,
    ['Skin on or skinless: say which in your enquiry.', 'Polished or unpolished.', 'Broken pieces and powder.'],
  ),
  // ── Urad ──
  'whole-black-urad': g(
    [
      ['Whole black urad (this page)', 'Black gram, skin on.', 'Dal makhani.'],
      ['Urad gota', 'Whole, skin off.', 'Idli and dosa batter.', 'urad-gota'],
      ['Split urad with skin', 'Split, skin on.', 'Quicker North Indian dal.', 'urad-dal-split-with-skin'],
    ],
    [['Sowing', 'Mid-June to mid-July for the monsoon crop.'], ['Harvest sign', 'Cut when 70–80% of the pods have turned black.']],
    ['Bold or small grain.', 'Damaged and weevilled grains.', 'Moisture.', 'Green grains mixed with black.'],
  ),
  'urad-gota': g(
    [
      ['Urad gota (this page)', 'Black gram, skin off, kernel whole.', 'Batter and papad.'],
      ['Dhuli urad dal', 'Skin off and split.', 'Dal, vada and batter at a lower cost.', 'dhuli-urad-dal'],
      ['Urad mogar', 'Smaller split pieces.', 'Papad and snacks.', 'urad-mogar'],
      ['Idli rice', 'The rice ground with it.', 'One mixed container for batter makers.', 'idli-rice'],
    ],
    null,
    ['Whiteness.', 'Share of split and broken kernels.', 'Batter rise; test a sample.', 'Polished or unpolished.'],
  ),
  'whole-white-urad': g(
    [
      ['Whole white urad (this page)', 'Skinless whole black gram, the standard size.', 'Idli, dosa and vada.'],
      ['Dhuli urad dal', 'Split, not whole.', 'Dal and vada.', 'dhuli-urad-dal'],
      ['Whole black urad', 'Skin on.', 'Dal makhani.', 'whole-black-urad'],
    ],
    null,
    ['Whiteness and size.', 'Share of split kernels.', 'Bits of black skin left on.'],
  ),
  'dhuli-urad-dal': g(
    [
      ['Dhuli urad dal (this page)', 'Black gram, washed of its skin and split.', 'Batter, vada and white dal.'],
      ['Urad gota', 'Whole kernel.', 'Smoother batter.', 'urad-gota'],
      ['Urad mogar', 'Smaller pieces.', 'Papad flour.', 'urad-mogar'],
      ['Split urad with skin', 'Skin left on.', 'Mixed dals.', 'urad-dal-split-with-skin'],
    ],
    null,
    ['Whiteness.', 'Polished or unpolished.', 'Broken pieces and powder.', 'Bits of black skin.'],
  ),
  'urad-mogar': g(
    [
      ['Urad mogar (this page)', 'Skinless urad in smaller pieces.', 'Papad, snacks and batter.'],
      ['Dhuli urad dal', 'Full split halves.', 'Table dal.', 'dhuli-urad-dal'],
      ['Urad gota', 'Whole kernel.', 'Premium batter.', 'urad-gota'],
    ],
    null,
    ['Piece size.', 'Colour.', 'Powder in the bag.'],
  ),
  'urad-dal-split-with-skin': g(
    [
      ['Split urad with skin (this page)', 'Black gram halves, skin on.', 'North Indian and mixed dals.'],
      ['Whole black urad', 'Not split.', 'Dal makhani.', 'whole-black-urad'],
      ['Dhuli urad dal', 'Skin washed off.', 'Batter and vada.', 'dhuli-urad-dal'],
    ],
    null,
    ['Loose skin in the lot.', 'Broken pieces.', 'Polish, if any.'],
  ),
  // ── Lentils and pigeon pea ──
  'whole-masoor': g(
    [
      ['Whole masoor (this page)', 'Brown lentil, skin on.', 'Whole dal and soup.'],
      ['Masoor malka', 'Skin off, still whole.', 'Smooth dal that holds a little shape.', 'red-lentils'],
      ['Split red lentils', 'Skin off and split.', 'The quickest dal.', 'split-red-lentils'],
    ],
    null,
    ['Size and colour.', 'Damaged and weevilled grains.', 'Stones and mud balls removed by Sortex and destoner.'],
  ),
  'red-lentils': g(
    [
      ['Masoor malka (this page)', 'Whole red lentil, skin off.', 'Soup and dal with some texture.'],
      ['Split red lentils', 'The same lentil in halves.', 'Smooth, fast dal.', 'split-red-lentils'],
      ['Whole masoor', 'Skin on, brown.', 'Lentils that keep their shape.', 'whole-masoor'],
    ],
    null,
    ['Brightness of the red.', 'Share of split halves.', 'Polished or unpolished.'],
  ),
  'split-red-lentils': g(
    [
      ['Split red lentils (this page)', 'Skinless masoor halves.', 'Everyday dal and soup.'],
      ['Masoor malka', 'Whole, skin off.', 'More bite.', 'red-lentils'],
      ['Yellow moong dal', 'Milder and yellow.', 'Khichdi and light dal.', 'yellow-moong-dal'],
    ],
    null,
    ['Size and colour.', 'Polish type: none, water or oil.', 'Broken pieces and powder.'],
  ),
  'whole-toor': g(
    [
      ['Whole toor (this page)', 'Pigeon pea, unhulled.', 'Dal mills, East Africa and the Caribbean.'],
      ['Toor dal', 'Hulled and split.', 'Ready for the kitchen.', 'split-toor-dal'],
      ['Desi chickpea', 'Another whole pulse for milling.', 'Chana dal mills.', 'desi-chickpeas'],
    ],
    [['Harvest', 'December–February in Maharashtra and Karnataka.'], ['Best time to book', 'January–April for new crop.']],
    ['Colour: white, red or mixed.', 'Dal recovery, for millers.', 'Moisture and damaged grains.'],
  ),
  // ── Beans, peas and minor pulses ──
  'red-kidney-beans': g(
    [
      ['Red kidney beans (this page)', 'Rajma: Chitra, Jammu and dark red types.', 'Rajma chawal, chilli and salads.'],
      ['Black kidney beans', 'Black, same bean family.', 'Latin American cooking.', 'black-kidney-beans'],
      ['Adzuki beans', 'Much smaller and red.', 'Sweet pastes.', 'adzuki-beans'],
      ['Black-eyed beans', 'Cream with a black eye.', 'Lobia and salads.', 'black-eyed-beans'],
    ],
    null,
    ['The type you name: Chitra, Jammu or dark red.', 'Size and even colour.', 'Age: old beans take longer to cook.', 'Split and shrivelled beans.'],
  ),
  'black-kidney-beans': g(
    [
      ['Black kidney beans (this page)', 'Black skin, cream inside.', 'Latin American and Caribbean dishes.'],
      ['Red kidney beans', 'Rajma types.', 'Indian and Tex-Mex cooking.', 'red-kidney-beans'],
      ['Whole black urad', 'Tiny black gram, not a kidney bean.', 'Dal makhani.', 'whole-black-urad'],
    ],
    null,
    ['Deep, even black colour.', 'Size.', 'Split and faded beans.', 'Moisture.'],
  ),
  'black-eyed-beans': g(
    [
      ['Black-eyed beans (this page)', 'Lobia or chawli: cream with a black eye.', 'Curries, salads and African dishes.'],
      ['Red kidney beans', 'Larger and red.', 'Rajma.', 'red-kidney-beans'],
      ['Moth beans', 'Small and brown.', 'Sprouts and misal.', 'moth-beans'],
    ],
    null,
    ['Size.', 'Clear eye and pale colour.', 'Weevil damage: fumigation and dry storage matter.'],
  ),
  'adzuki-beans': g(
    [
      ['Adzuki beans (this page)', 'Small, red.', 'East Asian sweets, pastes and health food.'],
      ['Red kidney beans', 'Large and red.', 'Savoury dishes.', 'red-kidney-beans'],
      ['Whole green moong', 'Smaller and green.', 'Sprouts and pastes.', 'whole-green-moong'],
    ],
    null,
    ['Even red colour.', 'Size.', 'Other beans mixed in.', 'Paste makers’ limits on hard beans.'],
  ),
  'broad-beans': g(
    [
      ['Broad beans (this page)', 'Dried fava beans, whole.', 'Ful medames, falafel and stews.'],
      ['Kabuli chickpeas', 'Cream and round.', 'Falafel and hummus.', 'kabuli-chickpeas'],
      ['Field beans', 'Smaller val beans.', 'Gujarati and Maharashtrian dishes.', 'field-beans'],
    ],
    null,
    ['Size grade.', 'Colour; dark beans suggest age.', 'Weevil holes.', 'Moisture.'],
  ),
  'field-beans': g(
    [
      ['Field beans (this page)', 'Val, the Indian hyacinth bean; whole or split.', 'Gujarati and Maharashtrian cooking.'],
      ['Broad beans', 'Larger fava bean.', 'Middle Eastern dishes.', 'broad-beans'],
      ['Moth beans', 'Small and brown.', 'Sprouted usal and misal.', 'moth-beans'],
    ],
    null,
    ['Whole or split.', 'Cleanliness.', 'Size and colour of the bean.'],
  ),
  'moth-beans': g(
    [
      ['Moth beans (this page)', 'Matki: small brown beans grown in Rajasthan.', 'Misal, sprouts and namkeen.'],
      ['Whole green moong', 'Green, milder.', 'Sprouts and curry.', 'whole-green-moong'],
      ['Horse gram', 'Flat and hard; from South India.', 'Rasam and soup.', 'horse-gram'],
    ],
    null,
    ['Germination, if sold for sprouting.', 'Stones and dust: ask for destoned lots.', 'Colour and size.'],
  ),
  'horse-gram': g(
    [
      ['Horse gram (this page)', 'Kulthi: a hardy pulse from South India.', 'Rasam, soup and health-food ranges.'],
      ['Moth beans', 'Smaller, sprouts easily.', 'Misal.', 'moth-beans'],
      ['Whole masoor', 'Softer and quicker to cook.', 'Everyday lentil dal.', 'whole-masoor'],
    ],
    null,
    ['Stones and soil in the lot.', 'Even colour.', 'Food or feed grade.'],
  ),
  'green-peas': g(
    [
      ['Dried green peas (this page)', 'Whole green matar.', 'Curry, snacks and namkeen.'],
      ['White peas', 'Vatana, cream coloured.', 'Ragda and usal.', 'white-peas'],
      ['Whole green moong', 'Much smaller.', 'Sprouts and dal.', 'whole-green-moong'],
    ],
    null,
    ['Depth of green, with few bleached peas.', 'Size.', 'Split peas in the lot.', 'Snack makers’ limits on hard peas.'],
  ),
  'white-peas': g(
    [
      ['White peas (this page)', 'Vatana: dried, cream coloured.', 'Ragda, usal and snacks.'],
      ['Dried green peas', 'Green matar.', 'Curry and roasted snacks.', 'green-peas'],
      ['Kabuli chickpeas', 'Larger, nuttier.', 'Chole and hummus.', 'kabuli-chickpeas'],
    ],
    null,
    ['Size and even colour.', 'Split and damaged peas.', 'Bulk or retail bags.'],
  ),
  // ── Wheat, flours and brans ──
  'wheat-bran': g(
    [
      ['Wheat bran (this page)', 'Outer layer of wheat; 14–16% protein, 10–12% fibre.', 'Cattle feed, cereals and high-fibre foods.'],
      ['Rice bran', '12–14% protein; raw bran holds 14–18% oil.', 'Oil extraction and feed.', 'rice-bran'],
      ['De-oiled rice bran', 'Oil removed; at least 14% protein.', 'Low-cost feed.', 'de-oiled-rice-bran'],
      ['Soybean meal', '46–48% protein.', 'Raising the protein of a ration.', 'soybean-meal'],
    ],
    WHEAT,
    ['Protein and fibre on the test report.', 'Flake size: coarse or fine.', 'Food grade or feed grade.', 'Freight: bran is light, so a container fills before it reaches its weight limit.'],
  ),
  'rice-bran': g(
    [
      ['Rice bran (this page)', 'Raw (14–18% oil) or de-oiled.', 'Oil mills and feed mills.'],
      ['De-oiled rice bran', 'Meal or pellets after extraction.', 'Cattle and poultry feed.', 'de-oiled-rice-bran'],
      ['Wheat bran', '14–16% protein, less oil.', 'Feed and food.', 'wheat-bran'],
    ],
    null,
    ['Oil content, for raw bran.', 'Freshness: raw bran turns rancid fast unless stabilised.', 'Sand and silica, up to 2.5%.', 'Protein and fibre.'],
  ),
  'indian-wheat': g(
    [
      ['Indian wheat (this page)', 'Milling wheat, or durum on request; 11–13% protein.', 'Flour mills.'],
      ['Wheat flour', 'Already milled.', 'Bakeries without a mill.', 'wheat-flour'],
      ['Chakki atta', 'Stone-ground whole wheat.', 'Rotis.', 'chakki-atta'],
      ['Feed barley', 'Whole grain for livestock.', 'Feed and malting.', 'feed-barley'],
    ],
    WHEAT,
    ['Export rule: free since 24 August 2026; we recheck it for each order.', 'Protein and gluten.', 'Test weight, at least 76 kg/hl.', 'Moisture and foreign matter.'],
  ),
  'wheat-flour': g(
    [
      ['Wheat flour (this page)', 'Milled for bread, baking and general use.', 'Bakeries and food makers.'],
      ['Maida', 'Refined; 9–11% protein.', 'Naan, biscuits and sweets.', 'maida'],
      ['Chakki atta', 'Whole wheat, bran kept.', 'Rotis and chapatis.', 'chakki-atta'],
      ['Sooji', 'Coarse middlings.', 'Upma, halwa and pasta.', 'sooji-rava'],
    ],
    WHEAT,
    ['Export rule: free since 24 August 2026; we recheck it for each order.', 'Protein, gluten and ash you specify.', 'Fortified or plain.', 'Bag size.'],
  ),
  'chakki-atta': g(
    [
      ['Chakki atta (this page)', 'Stone-ground whole wheat with bran; wet gluten at least 25%.', 'Soft rotis and chapatis.'],
      ['Maida', 'Bran removed.', 'Naan and bakery.', 'maida'],
      ['Wheat flour', 'Milled to your specification.', 'Bread and factories.', 'wheat-flour'],
      ['Besan', 'Gram flour, not wheat.', 'Missi roti and snacks.', 'besan'],
    ],
    WHEAT,
    ['Export rule: free since 24 August 2026; we recheck it for each order.', 'Wheat variety and grind.', '5, 10 or 20 kg bags in your brand.', 'Shelf life at arrival: whole wheat keeps for less time than maida.'],
  ),
  maida: g(
    [
      ['Maida (this page)', 'Refined endosperm flour; 9–11% protein.', 'Naan, bhatura, biscuits and sweets.'],
      ['Wheat flour', 'General milled flour.', 'Bread.', 'wheat-flour'],
      ['Chakki atta', 'Whole wheat.', 'Rotis.', 'chakki-atta'],
      ['Corn starch', 'Pure starch, no gluten.', 'Thickening and crisp coatings.', 'corn-starch'],
    ],
    WHEAT,
    ['Export rule: free since 24 August 2026; we recheck it for each order.', 'Protein, ash and whiteness.', 'Bleached or unbleached, as your country allows.', 'Bag size.'],
  ),
  'sooji-rava': g(
    [
      ['Sooji (this page)', 'Coarse wheat middlings: fine, medium or coarse.', 'Upma, halwa, idli and baking.'],
      ['Maida', 'Fine, refined flour.', 'Dough.', 'maida'],
      ['Maize grits', 'Cracked maize, no wheat.', 'Snacks and brewing.', 'maize-grits'],
    ],
    WHEAT,
    ['Granule size: name it, or send a sample.', 'Bran specks and colour.', 'Export rule: free since 24 August 2026; we recheck it for each order.'],
  ),
  besan: g(
    [
      ['Besan (this page)', 'Milled chana dal; 60–80 mesh, at least 20% protein.', 'Pakora, sev, sweets and batter.'],
      ['Chana dal', 'The raw material.', 'Buyers who mill their own.', 'chana-dal'],
      ['Rice flour', 'Adds crispness.', 'Mixing into snack dough.', 'rice-flour'],
      ['Maida', 'Wheat, contains gluten.', 'Pastry and naan.', 'maida'],
    ],
    null,
    ['The price of chana on the day.', 'Fine or coarse grind.', 'Pure chana, with no yellow-pea flour; ask for it on the contract.', 'Retail or 25 kg bags.'],
  ),
  'jowar-flour': g(
    [
      ['Jowar flour (this page)', 'Milled sorghum; mild and gluten-free.', 'Bhakri and gluten-free baking.'],
      ['Bajra flour', 'Darker, nuttier, more oil.', 'Winter rotla.', 'bajra-flour'],
      ['Ragi flour', 'Reddish-brown finger millet.', 'Porridge and mudde.', 'ragi-flour'],
      ['Feed sorghum', 'Whole grain, feed grade.', 'Poultry and livestock.', 'feed-sorghum'],
    ],
    null,
    ['Freshness: ask for the milling date.', 'Mesh.', 'Codex sets sorghum flour at 15% moisture or less and at least 8.5% protein.', 'Gluten-free claims need a test and a clean line.'],
  ),
  'bajra-flour': g(
    [
      ['Bajra flour (this page)', 'Milled pearl millet; high in natural oil.', 'Rotla, bhakri and millet mixes.'],
      ['Jowar flour', 'Milder and paler.', 'Everyday bhakri.', 'jowar-flour'],
      ['Ragi flour', 'Finger millet.', 'Porridge and biscuits.', 'ragi-flour'],
      ['Feed millet', 'Whole bajra, feed grade.', 'Poultry and cattle.', 'feed-millet'],
    ],
    [['Harvest', 'September–November for the main monsoon crop.'], ['Milling', 'Order close to shipment: the flour turns rancid sooner than wheat flour.']],
    ['Milling date and shelf life at arrival.', 'Barrier packing.', 'Mesh.', 'Grain colour: grey or yellow.'],
  ),
  'ragi-flour': g(
    [
      ['Ragi flour (this page)', 'Finger millet; plain, sprouted or roasted.', 'Porridge, rotis and baby food.'],
      ['Bajra flour', 'Pearl millet, stronger taste.', 'Rotla.', 'bajra-flour'],
      ['Jowar flour', 'Sorghum, pale and mild.', 'Bhakri.', 'jowar-flour'],
      ['Amaranth seeds', 'Tiny gluten-free grain.', 'Popped or milled for fasting food.', 'amaranth-seeds'],
    ],
    [['Harvest', 'November for the monsoon crop in Karnataka.'], ['Availability', 'Milled to order from stored grain.']],
    ['Plain, sprouted or roasted.', 'Mesh.', 'Tests for baby-food buyers.', 'Retail packing.'],
  ),
  'rice-flour': g(
    [
      ['Rice flour (this page)', 'Finely milled Indian rice.', 'Dosa, appam, noodles and gluten-free baking.'],
      ['100% broken rice', 'The raw material.', 'Buyers who mill.', '100-broken-rice'],
      ['Corn starch', 'Purer starch, clearer gel.', 'Thickening.', 'corn-starch'],
      ['Besan', 'Protein-rich gram flour.', 'Batter with flavour.', 'besan'],
    ],
    null,
    ['Mesh.', 'Raw or parboiled rice base.', 'Whiteness.', 'Dry-milled or wet-milled.'],
  ),
  'corn-flour': g(
    [
      ['Corn flour (this page)', 'Milled Indian maize.', 'Makki roti, snacks and baking.'],
      ['Corn starch', 'White starch only.', 'Thickening. In India and the UK this is often called “cornflour”.', 'corn-starch'],
      ['Maize grits', 'Coarse pieces.', 'Extruded snacks and brewing.', 'maize-grits'],
      ['Feed maize', 'Whole grain, feed grade.', 'Poultry feed.', 'feed-maize'],
    ],
    [['Harvest', 'September–October for the monsoon maize crop.']],
    ['Say “flour” or “starch”: the two are often confused.', 'Mesh and colour.', 'Aflatoxin limit in your country.', 'Moisture.'],
  ),
  'corn-starch': g(
    [
      ['Corn starch (this page)', 'Native maize starch; pH 4.5–7.0, at least 90% whiteness.', 'Thickening, paper, textiles and tablets.'],
      ['Corn flour', 'Milled maize with protein and fibre.', 'Roti and snacks.', 'corn-flour'],
      ['Tamarind kernel powder', 'Seed gum thickener.', 'Textile printing and sizing.', 'tamarind-kernel-powder'],
    ],
    null,
    ['Food, industrial or pharmaceutical grade.', 'Moisture and viscosity.', 'Whiteness.', '25 kg or 50 kg bags.'],
  ),

  // ── Whole millets, new flours and other staples (seasons: ICAR millets institute and FAO) ──
  'finger-millet': g(
    [
      ['Finger millet (this page)', 'Whole ragi, 1–2 mm, red-brown, eaten with its seed coat.', 'Flour mills, malt and porridge.'],
      ['Ragi flour', 'The same grain, milled.', 'Buyers without a mill.', 'ragi-flour'],
      ['Pearl millet (bajra)', 'Larger, grey-green, stronger taste.', 'Rotla and porridge.', 'pearl-millet-bajra'],
      ['Sorghum (jowar)', 'Larger, pale and mild.', 'Bhakri and baking.', 'sorghum-jowar'],
    ],
    [['Harvest', 'November for the monsoon crop in Karnataka.']],
    ['Destoned grain: stones of the same size are the usual complaint.', 'Purity and moisture.', 'Untreated, recent grain if you will malt it.', 'Red-brown or white type.'],
  ),
  'sorghum-jowar': g(
    [
      ['Jowar (this page)', 'Food-grade white sorghum.', 'Flour, popping and whole-grain packs.'],
      ['Jowar flour', 'The same grain, milled.', 'Bhakri and gluten-free baking.', 'jowar-flour'],
      ['Feed sorghum', 'Feed grade, mixed colours, looser limits.', 'Poultry and livestock.', 'feed-sorghum'],
      ['Pearl millet (bajra)', 'Smaller, grey-green.', 'Rotla.', 'pearl-millet-bajra'],
    ],
    [['Monsoon crop', 'Sown in June–July.'], ['Winter crop', 'Sown in September–October; the grain is usually brighter.']],
    ['Colour, and marks from rain.', 'Monsoon or winter crop.', 'Damaged grain and moisture.', 'Low-tannin statement, if your miller needs it.'],
  ),
  'pearl-millet-bajra': g(
    [
      ['Bajra (this page)', 'Whole pearl millet, food grade.', 'Flour mills, porridge and grocery packs.'],
      ['Bajra flour', 'Milled; keeps for a much shorter time.', 'Buyers without a mill.', 'bajra-flour'],
      ['Feed millet', 'Feed grade.', 'Poultry and cattle.', 'feed-millet'],
      ['Sorghum (jowar)', 'Larger and milder.', 'Bhakri.', 'sorghum-jowar'],
    ],
    [['Sowing', 'Mid-June to mid-July, with the first monsoon rain.'], ['Arrivals', 'September–November.']],
    ['Ergot test on food lots.', 'Colour: grey, yellow-grey or green-grey.', 'Moisture and weevilled grain.', 'Food or feed use, stated on the contract.'],
  ),
  'foxtail-millet': g(
    [
      ['Foxtail (this page)', 'Pale yellow, fluffy when cooked.', 'Rice substitute and health-food packs.'],
      ['Little millet', 'Creamy white, cooks softer.', 'People who like soft rice.', 'little-millet'],
      ['Proso millet', 'Rounder, brighter yellow.', 'Porridge and bread.', 'proso-millet'],
      ['Kodo millet', 'Browner and chewier.', 'Pulao and salads.', 'kodo-millet'],
    ],
    [['Harvest', 'September–October, with a smaller crop in January–February.']],
    ['Hulled or in the husk: about 75% of the weight is left after hulling.', 'Unhulled grains in the lot.', 'Stones and moisture.', 'Pack size and shelf-life date.'],
  ),
  'little-millet': g(
    [
      ['Little millet (this page)', 'Tiny, creamy white, soft when cooked.', 'Rice substitute, idli and dosa.'],
      ['Barnyard millet', 'White and round; the fasting-day “samak rice”.', 'Navratri packs.', 'barnyard-millet'],
      ['Foxtail millet', 'Pale yellow, fluffier.', 'Upma and pongal.', 'foxtail-millet'],
      ['Kodo millet', 'Larger, light brown.', 'Pulao.', 'kodo-millet'],
    ],
    [['Sowing', 'June to early July.'], ['Crop time', 'About three months.']],
    ['The botanical name on the contract, because local names overlap.', 'Hulled or in the husk: about 77% is left after hulling.', 'A composite sample of the whole lot.', 'Moisture and stones.'],
  ),
  'kodo-millet': g(
    [
      ['Kodo (this page)', 'Light brown, chewy, tough husk.', 'Pulao, salads and health-food packs.'],
      ['Foxtail millet', 'Yellow, quicker to cook.', 'Upma and pongal.', 'foxtail-millet'],
      ['Barnyard millet', 'White, soft.', 'Fasting foods.', 'barnyard-millet'],
      ['Brown rice', 'Longer grain, bran on.', 'Whole-grain ranges.', 'brown-rice'],
    ],
    [['Sowing', 'Mid-June to July, with the monsoon.']],
    ['Mycotoxin report for the lot.', 'Polished or unpolished.', 'Hulled or in the husk: about 66% is left after hulling.', 'Moisture, purity and stones.'],
  ),
  'barnyard-millet': g(
    [
      ['Barnyard (this page)', 'White, small; sold as samak rice, sanwa and moraiyo.', 'Fasting foods and health-food packs.'],
      ['Little millet', 'Creamy white; a different grain with overlapping local names.', 'Soft millet rice.', 'little-millet'],
      ['Amaranth flour', 'Rajgira atta.', 'Fasting-day puri.', 'rajgira-flour'],
      ['Sabudana', 'Tapioca pearls.', 'Fasting khichdi.', 'sabudana-tapioca-pearls'],
    ],
    [['Sowing', 'June–July; in the Uttarakhand hills April–May.'], ['Festival demand', 'Book two to three months before Navratri.']],
    ['Kept clear of wheat and other cereals for fasting packs.', 'Hulled grain and unhulled share.', 'Moisture and purity.', '500 g and 1 kg packs, or 25 kg bags.'],
  ),
  'proso-millet': g(
    [
      ['Proso (this page)', 'Round, bright yellow when hulled; food grade.', 'Porridge, bread and mixes.'],
      ['Foxtail millet', 'Smaller and paler.', 'Rice substitute.', 'foxtail-millet'],
      ['Red millet', 'In-husk proso for birds.', 'Cage-bird mixes.', 'red-millet'],
      ['Bird-feed millet', 'Feed grade.', 'Wild-bird mixes.', 'bird-feed-millet'],
    ],
    [['Crop time', '60–100 days, grown in summer or the monsoon.']],
    ['Food grade or bird grade.', 'Hulled or in the husk: about 73% is left after hulling.', 'Even yellow colour.', 'Purity and moisture.'],
  ),
  sattu: g(
    [
      ['Sattu (this page)', 'Roasted gram, ground; ready to eat.', 'Drinks, parathas and litti.'],
      ['Besan', 'Raw chana dal, ground; must be cooked.', 'Pakora, sev and sweets.', 'besan'],
      ['Roasted chana', 'The whole roasted gram.', 'Snacks and buyers who grind.', 'roasted-chana'],
      ['Moong flour', 'Ground mung bean.', 'Chilla and snacks.', 'moong-flour'],
    ],
    null,
    ['Pure gram, or a blend with barley: say which.', 'Protein of at least 20% and moisture up to 8%.', 'Fineness: grit shows in drinks.', 'Retail pouches or 25 kg bags.'],
  ),
  'moong-flour': g(
    [
      ['Moong flour (this page)', 'From skinless dal (pale yellow) or whole moong (greenish).', 'Chilla, dhokla, noodles and namkeen.'],
      ['Besan', 'Gram flour, stronger taste.', 'Pakora and sev.', 'besan'],
      ['Urad flour', 'White and sticky.', 'Papad and vada.', 'urad-flour'],
      ['Yellow moong dal', 'The dal before grinding.', 'Buyers with a mill.', 'yellow-moong-dal'],
    ],
    null,
    ['Skinless or whole-bean flour.', 'Mesh.', 'Moisture up to 12%.', 'Raw or roasted.'],
  ),
  'urad-flour': g(
    [
      ['Urad flour (this page)', 'White flour of skinless black gram.', 'Papad, idli and dosa mixes, vada.'],
      ['Urad mogar', 'Skinless split pieces.', 'Papad makers who grind.', 'urad-mogar'],
      ['Moong flour', 'Pale yellow, less sticky.', 'Chilla and namkeen.', 'moong-flour'],
      ['Rice flour', 'Crisp, no stretch.', 'Mixed into murukku dough.', 'rice-flour'],
    ],
    null,
    ['Whiteness.', 'Pure urad, with no other pulse flour.', 'Fineness for papad dough.', 'Moisture up to 12%.'],
  ),
  'rajgira-flour': g(
    [
      ['Rajgira atta (this page)', 'Ground amaranth seed, malty taste.', 'Fasting puri and gluten-free baking.'],
      ['Amaranth seeds', 'The whole seed.', 'Popping, granola and laddoo.', 'amaranth-seeds'],
      ['Singhara flour', 'Water chestnut; starchy and mild.', 'Halwa and thickening.', 'singhara-flour'],
      ['Kuttu flour', 'Buckwheat; nutty.', 'Fasting puri and noodles.', 'kuttu-flour'],
    ],
    [['Festival demand', 'Book two to three months before Navratri and Shravan.']],
    ['Milled away from wheat.', 'Fine or coarse grind.', 'Freshness and shelf life at arrival.', '200 g – 1 kg packs.'],
  ),
  'singhara-flour': g(
    [
      ['Singhara atta (this page)', 'Dried water chestnut, off-white and starchy.', 'Fasting foods and thickening.'],
      ['Kuttu flour', 'Buckwheat; greyish brown and nutty.', 'Fasting puri.', 'kuttu-flour'],
      ['Rajgira atta', 'Amaranth; malty.', 'Soft fasting puri.', 'rajgira-flour'],
      ['Corn starch', 'White, neutral.', 'Thickening outside fasting.', 'corn-starch'],
    ],
    [['Crop', 'Gathered once a year, in autumn.']],
    ['Sand: check acid-insoluble ash.', 'Off-white, not grey.', 'Moisture up to 12%.', 'Pack size and best-before date.'],
  ),
  'kuttu-flour': g(
    [
      ['Kuttu atta (this page)', 'Buckwheat flour, whole or light.', 'Navratri packs, noodles and pancakes.'],
      ['Buckwheat', 'The whole grain or groats.', 'Millers and roasters.', 'buckwheat'],
      ['Rajgira atta', 'Amaranth flour.', 'Softer fasting puri.', 'rajgira-flour'],
      ['Singhara atta', 'Water chestnut flour.', 'Halwa and thickening.', 'singhara-flour'],
    ],
    null,
    ['Milling date: buy fresh lots only.', 'Whole or light flour.', 'Buckwheat allergen label where your country asks for it.', 'Lined bags and a short best-before date.'],
  ),
  'poha-flattened-rice': g(
    [
      ['Poha (this page)', 'Flattened, part-cooked rice flakes.', 'Breakfast poha and chivda.'],
      ['Puffed rice', 'Puffed with heat, eaten dry.', 'Bhel puri and snack mixes.', 'puffed-rice-murmura'],
      ['Packaged rice and staples', 'Poha in branded retail packs.', 'Mixed grocery containers.', 'packaged-rice-staples'],
      ['Idli rava', 'Cracked parboiled rice.', 'Idli batter.', 'idli-rava'],
    ],
    null,
    ['Thickness: thick, medium, thin or nylon. Approve a sample.', 'Broken flakes and dust.', 'White or red poha.', 'Moisture and liner bags.'],
  ),
  'puffed-rice-murmura': g(
    [
      ['Murmura (this page)', 'Rice puffed on hot sand or in hot air.', 'Bhel puri, chikki and snack mixes.'],
      ['Poha', 'Flattened, not puffed.', 'Breakfast and chivda.', 'poha-flattened-rice'],
      ['Roasted chana', 'Crunchy and high in protein.', 'Mixed with murmura in snacks.', 'roasted-chana'],
      ['Snacks and namkeen', 'Ready-to-eat mixes.', 'Retail snack shelves.', 'snacks-namkeen'],
    ],
    null,
    ['Round or long, thin grain.', 'Plain or salted.', 'Crispness at arrival: sealed liners.', 'Space: it fills a container by volume, so mix it with heavy goods.'],
  ),
  'sabudana-tapioca-pearls': g(
    [
      ['Sabudana (this page)', 'Pearls of cassava starch, roasted or nylon.', 'Khichdi, vada, kheer and papad.'],
      ['Tapioca starch', 'The same starch as powder.', 'Thickening and gluten-free baking.', 'tapioca-starch'],
      ['Packaged rice and staples', 'Sabudana in branded retail packs.', 'Mixed grocery containers.', 'packaged-rice-staples'],
      ['Barnyard millet', 'Samak rice.', 'Another fasting-day staple.', 'barnyard-millet'],
    ],
    [['Festival demand', 'Book two to three months before Navratri and Shravan.']],
    ['Pearl size, matched to a sample.', 'Roasted white or nylon type.', 'A soak test in your kitchen.', 'Whiteness and sulphur dioxide.'],
  ),
  'broken-wheat-dalia': g(
    [
      ['Dalia (this page)', 'Raw cracked whole wheat, bran on.', 'Porridge, upma, khichdi and lapsi.'],
      ['Sooji', 'Refined inner part of the grain.', 'Halwa and rava idli.', 'sooji-rava'],
      ['Pearl barley', 'Whole pearled barley.', 'Soups and salads.', 'pearl-barley'],
      ['Indian wheat', 'The whole grain.', 'Millers.', 'indian-wheat'],
    ],
    WHEAT,
    ['Fine, medium or coarse, by sieve or sample.', 'Dust and flour in the lot.', 'Moisture and shelf life.', 'Raw dalia or parboiled bulgur: they are different goods.'],
  ),
  'pearl-barley': g(
    [
      ['Pearl barley (this page)', 'Hulled and polished, cream-white.', 'Soups, barley water and salads.'],
      ['Feed barley', 'Whole grain in the husk.', 'Livestock and malting trials.', 'feed-barley'],
      ['Dalia', 'Cracked wheat.', 'Porridge and khichdi.', 'broken-wheat-dalia'],
      ['Brown rice', 'Bran-on rice.', 'Whole-grain ranges.', 'brown-rice'],
    ],
    [['Harvest', 'March–April, as a winter crop.']],
    ['Size and whiteness of the kernel.', 'Fully pearled or pot barley.', 'Other grains, up to 1%.', 'Moisture.'],
  ),
  'idli-rava': g(
    [
      ['Idli rava (this page)', 'Cracked parboiled rice.', 'Quick idli batter.'],
      ['Idli rice', 'Whole short, bold rice to grind.', 'Traditional batter.', 'idli-rice'],
      ['Sooji', 'Wheat semolina, contains gluten.', 'Upma and rava idli.', 'sooji-rava'],
      ['Urad gota', 'The dal ground with the rava.', 'Order both together.', 'urad-gota'],
    ],
    null,
    ['Even granules with little dust.', 'Parboiled or raw rice base.', 'White or cream colour.', '“Rice” in the name on the contract, so wheat rava is not sent.'],
  ),
  'tapioca-starch': g(
    [
      ['Tapioca starch (this page)', 'Cassava starch; clear, stretchy paste.', 'Gluten-free baking, sauces and noodles.'],
      ['Corn starch', 'Cloudy, firm gel; stands long boiling.', 'Custard, sauces and paper.', 'corn-starch'],
      ['Sabudana', 'The same starch as pearls.', 'Khichdi and kheer.', 'sabudana-tapioca-pearls'],
      ['Rice flour', 'Whole ground rice.', 'Crisp batter.', 'rice-flour'],
    ],
    null,
    ['Food or industrial grade.', 'Whiteness, viscosity and pH.', 'Sulphur dioxide and cyanide limits in your market.', 'Moisture up to 13%.'],
  ),
};
