// Extra write-up and buyer questions for the rice pages (full-site audit, batch 2, 23 Dec 2026).
// Sources: Basmati export grades S.O. 67(E) 2016 (EIC); APEDA basmati eligibility sheet and new-variety note; European millers'
// basmati code (FERM, May 2024); ICAR and university studies for variety facts; grain lengths published by Indian exporters.
// Trade facts and typical values only: no capacity, price or health claims.
const q = (question, answer) => ({ question, answer });

export const RICE_EXTRAS = {
  // ── Basmati ──
  'traditional-basmati-rice': {
    overview: [
      'Buyers ask for it by variety: Basmati 370, Taraori (also sold as Karnal Local), Type 3 from the Dehradun side and Ranbir Basmati. The raw grain is shorter than the Pusa types, about 7.3 mm on average against 8.35 mm or more for 1121. It looks modest in the bag. The difference shows when the lid comes off the pot.',
      'These varieties yield less than the newer ones, so lots are smaller. Name the variety and the ageing early. If your label will print the variety, agree the purity in the contract and ask for a DNA report on the lot: under the European millers’ code, a pack that names one variety needs at least 97% of it.',
    ],
    faqs: [
      q('Which varieties count as traditional basmati?', 'Basmati 370, Taraori (Karnal Local), Type 3 and Ranbir Basmati are the best known. All of them are recognised basmati varieties in India and are on the European millers’ list.'),
      q('What is the grain length of traditional basmati?', 'About 7.3 mm before cooking, with 6.8 mm as our usual minimum. Indian export rules set the floor for basmati at 6.61 mm.'),
      q('Is traditional basmati better than 1121?', 'It smells stronger; 1121 is longer. Choose traditional for plain rice and pulao, where aroma leads, and 1121 for biryani, where the length is seen.'),
      q('Is traditional basmati white or brown?', 'It is the variety, not the colour. We mill it white as raw, steam or sella, and brown basmati can be ordered as husked rice with the bran on.'),
    ],
  },
  '1121-basmati-rice': {
    overview: [
      'India grades export basmati by length, shape and elongation. The special grade asks for at least 7.1 mm raw length, a grain 3.5 times as long as it is wide, no more than 2% broken, and rice that grows at least 1.7 times on cooking. Normal 1121 clears the length by more than a millimetre. So compare offers on broken, purity, moisture and crop year instead, and cook the sample.',
    ],
    faqs: [
      q('What is the grain length of 1121 basmati rice?', '8.35–8.40 mm on average before cooking, and often more than 20 mm after cooking.'),
      q('What does 1121 mean?', 'It is the number of the breeding line at the Indian Agricultural Research Institute in New Delhi, known as Pusa. The line became Pusa Basmati 1121.'),
      q('What is the difference between 1121 and 1509 basmati?', '1121 grows longer in the pot and costs more. 1509 matures about a month earlier, starts close to it in length and is the value choice.'),
      q('Is 1121 steam the same as 1121 sella?', 'No. Steam rice gets a short steaming and stays white. Sella is soaked, steamed and dried in the husk, so it is harder, slightly coloured and more forgiving in large pots.'),
    ],
  },
  '1509-basmati-rice': {
    overview: [
      '1509 is grown mostly in Punjab, Haryana and western Uttar Pradesh. It is ready about a month before 1121, so the first new-crop basmati of the season is usually 1509. New rice cooks softer and stickier than aged rice. Ask for the crop year and the milling month, and cook a sample before you book. The raw grain averages about 8.4 mm, though it does not stretch as far as 1121 in the pot.',
      'You may also be offered Pusa Basmati 1847, a newer 1509 type bred to resist blight and blast. It is a notified basmati in India, but it is not on the European millers’ list of May 2024, so EU buyers should order 1509 by name.',
    ],
    faqs: [
      q('What is the difference between 1509 and 1121 basmati?', 'Both are extra-long basmati. 1121 grows longer in the pot and costs more. 1509 is the earlier, usually cheaper choice for daily and value packs.'),
      q('What is the grain length of 1509 basmati rice?', 'About 8.4 mm on average before cooking, with 8.0 mm as our usual minimum.'),
      q('Is 1509 rice real basmati?', 'Yes. Pusa Basmati 1509 is a notified basmati variety in India and is on the European millers’ list.'),
      q('Is 1509 available as steam, golden sella or creamy sella?', 'Yes, to order, as well as raw. Tell us the finish, the broken limit and the bag size, and we confirm what can be milled for your shipment.'),
    ],
  },
  '1718-basmati-rice': {
    overview: [
      '1718 carries two genes that protect the plant from bacterial blight. The grain averages about 8.4 mm raw, so most cooks cannot tell it from 1121. The gain is in the field: a healthier crop needs less spraying. It is not a guarantee, so residue tests still decide whether a lot suits your market.',
      'Pusa Basmati 1885 is a later line from 1121 that resists blast as well as blight. India has notified it as basmati, but the European millers’ code of May 2024 lists 1718 and not 1885.',
    ],
    faqs: [
      q('What is the difference between 1718 and 1121 basmati?', '1718 was bred from 1121 and has blight resistance added. Length and cooking are very close. Many buyers take 1718 when they want 1121-type rice from a crop that needed fewer sprays.'),
      q('What is the grain length of 1718 basmati rice?', 'About 8.4 mm on average before cooking, with 8.2 mm as our usual minimum.'),
      q('Can 1718 be sold as basmati in Europe and the UK?', 'Yes. Pusa Basmati 1718 is on the list of varieties in the European millers’ basmati code.'),
      q('Which 1718 forms can I order?', 'Raw, steam and sella. Steam and sella are the usual picks for restaurants, raw for retail packs sold on aroma.'),
    ],
  },
  '1401-basmati-rice': {
    overview: [
      'Its official name is Pusa Basmati 6, and many buyers simply say Pusa. The raw grain averages about 7.7 mm: longer than traditional basmati and shorter than 1121 or 1509. The cooked rice is slender, soft and even, which suits pulao, table rice and retail packs that do not need the extra-long look.',
      'Pusa Basmati 1886 is a newer line bred from 1401 with resistance to blight and blast. It may be offered to you as an improved 1401. The European millers’ code of May 2024 lists Pusa 6 (1401) and not 1886, so keep the names apart in an EU contract.',
    ],
    faqs: [
      q('Is 1401 basmati the same as Pusa Basmati 6?', 'Yes. Pusa Basmati 6 is the official name, and 1401 is the number of the breeding line.'),
      q('What is the grain length of 1401 basmati rice?', 'About 7.7 mm on average before cooking.'),
      q('1401 or 1121: which should I choose?', 'Choose 1121 when length sells the rice, as in biryani. Choose 1401 for a softer, even grain in everyday basmati packs.'),
      q('Is 1401 accepted as basmati in the EU?', 'Yes. The European millers’ basmati code lists it as Pusa 6 (1401).'),
      q('Which forms of 1401 do you offer?', 'Raw, steam and sella, including golden sella, to the broken limit and ageing in your order.'),
    ],
  },
  'other-basmati-varieties': {
    overview: [
      'Pusa Basmati 1 is the older Pusa type, about 7.45 mm long. 1692 is an early line from 1509. 1847 also comes from 1509 and measured about 8.5 mm in the breeders’ trials. 1885 comes from 1121, and 1886 from 1401. The last three were bred to resist both blight and blast, so farmers can spray less.',
      'Check the name against your market before you order. India has notified 45 basmati varieties. The European millers’ code of May 2024 lists Pusa Basmati 1 and 1692, but not 1847, 1885 or 1886. Its limit for other rice in a basmati pack is 7%.',
    ],
    faqs: [
      q('How many basmati varieties are there in India?', 'India has notified 45. Exports are mostly 1121, 1509, 1718, 1401, Pusa Basmati 1 and the traditional types.'),
      q('What are Pusa Basmati 1847, 1885 and 1886?', 'Newer lines with added resistance to bacterial blight and blast: 1847 from 1509, 1885 from 1121 and 1886 from 1401.'),
      q('Is Pusa Basmati 1 real basmati?', 'Yes. It is a notified basmati variety in India and is on the European millers’ list.'),
      q('Which basmati varieties can be sold as basmati in the EU?', 'Those on the millers’ code list, including 1121, 1509, 1718, 1401, 1692, Pusa Basmati 1, Basmati 370 and Taraori. Send us the variety on your label and we check it before quoting.'),
    ],
  },
  'tibar-basmati': {
    overview: [
      'Tibar cut from 1121 is still about 6 mm long, as long as many whole non-basmati grains. That is why restaurants use it for fried rice and everyday biryani. Tell us the parent variety you want, because tibar from 1509 or 1401 is shorter.',
      'Labels need care. Under the European millers’ code, basmati with more than 10% broken must say so, and above 20% it must be sold as broken rice.',
    ],
    faqs: [
      q('What is tibar basmati rice?', 'Tibar is the largest broken grade of basmati, about three-quarters of a full grain. It keeps the basmati aroma at a lower price than whole grain.'),
      q('What is the difference between tibar and dubar rice?', 'Size. Tibar is about three-quarters of a grain and dubar about half, so tibar looks longer on the plate and costs more.'),
      q('Is tibar rice good for biryani?', 'Yes, for everyday biryani where price matters. For banquets and photographs, order whole 1121.'),
      q('What is the length of tibar rice?', 'About 6 mm when it is milled from 1121, and less from shorter varieties.'),
    ],
  },
  'dubar-basmati': {
    overview: [
      'Half a grain of 1121 is about 4 mm long, close to a whole short-grain rice. Dubar cooks faster than whole basmati and needs a little less water, which suits canteens and ready-meal lines. Agree the share of smaller pieces in the lot, because that decides how even the cooked rice looks.',
    ],
    faqs: [
      q('What is dubar basmati rice?', 'Dubar is a broken grade of basmati of about half a grain, smaller than tibar and larger than mogra.'),
      q('What is the length of dubar rice?', 'About 4 mm when it comes from 1121. From 1509 and 1401 it is a little shorter.'),
      q('What is the difference between dubar and mogra?', 'Dubar is about half a grain. Mogra is the next size down, small pieces that cook softer.'),
      q('What is dubar rice used for?', 'Daily rice, pulao, khichdi, fried rice and packed meals where basmati aroma matters more than length.'),
    ],
  },
  'mogra-basmati': {
    overview: [
      'Mogra is basmati, so it has the aroma, but the pieces are short and release more starch. It cooks soft and slightly sticky, which is right for khichdi, kheer and rice eaten with dal. Ask for a sieved, Sortex-cleaned lot: dust and fine bran make the cooked rice pasty.',
    ],
    faqs: [
      q('What is mogra rice?', 'Mogra is a small broken grade of basmati, smaller than tibar and dubar and larger than mini mogra. It costs less than whole basmati and keeps the aroma.'),
      q('Is mogra rice good for kheer?', 'Yes. Small pieces thicken the milk quickly, and the aroma stays. Mini mogra works too.'),
      q('Is mogra rice parboiled?', 'Usually it is raw basmati. Mogra from sella milling is also traded, so state raw or sella on your order.'),
      q('Is mogra rice basmati or jasmine?', 'Basmati. It is broken from the same Indian basmati paddy. Jasmine is a separate Thai rice.'),
    ],
  },
  'mini-mogra-basmati': {
    overview: [
      'Mini mogra is mostly bought to be ground or cooked down. Batter makers, sweet makers and food factories use it where whole grains would be wasted. Because the pieces are tiny, a lot carries more dust and bran than larger grades, so set a foreign-matter limit and check moisture before milling.',
    ],
    faqs: [
      q('What is mini mogra rice?', 'Mini mogra is the smallest broken grade of basmati. It keeps the basmati aroma and suits rice flour, kheer and food manufacturing.'),
      q('What is the difference between mogra and mini mogra?', 'Only the size of the pieces. Mogra can still be served as cooked rice; mini mogra is better for kheer, batter and flour.'),
      q('Is mini mogra good for khichdi?', 'Yes, for a very soft khichdi. For grains you can still see, take mogra.'),
      q('Can mini mogra be milled into rice flour?', 'Yes. It gives an aromatic flour. If aroma does not matter, 100% broken non-basmati rice is the cheaper raw material.'),
    ],
  },

  // ── Non-basmati, north India ──
  'sharbati-rice': {
    overview: [
      'Sharbati is a long, slim grain of about 7.0–7.1 mm, grown in Uttar Pradesh, Haryana and Punjab. In length it sits between PR 11 and basmati, and it is sold raw, steam, white sella and golden sella. Caterers use it when they want a basmati-like look at a non-basmati price.',
      'Some sellers write “Sharbati basmati”. It is not on the European millers’ basmati list, and we sell it as non-basmati long-grain rice. Do not confuse it with Sharbati wheat from Madhya Pradesh, which is used for atta.',
    ],
    faqs: [
      q('Is Sharbati rice basmati?', 'No. We sell it as long-grain non-basmati rice, and it should be labelled that way. It has a light aroma and a slender grain, which is why the two are often confused.'),
      q('What is the length of Sharbati rice?', 'About 7.0–7.1 mm on average before cooking.'),
      q('What is the difference between Sharbati and PR 11 rice?', 'Sharbati is slightly longer, about 7.0 mm against 6.8–6.9 mm for PR 11. Both are sold raw, steam and sella for catering.'),
      q('What is Sharbati rice used for?', 'Pulao, daily table rice, catering biryani and private-label long-grain packs.'),
    ],
  },
  'sugandha-rice': {
    overview: [
      'Sugandha means fragrant. In trade it is an extra-long rice of about 7.8–7.9 mm, longer than Sharbati and just under 1509. It is sold raw, steam and sella to restaurants, caterers and brands that want length and some aroma below basmati prices.',
      'The name is used loosely, so agree the variety, the average length and a sealed sample. We sell Sugandha as non-basmati. Mahi Suganda is a different rice: it is on the basmati variety list.',
    ],
    faqs: [
      q('Is Sugandha rice basmati or not?', 'The rice traded as Sugandha is sold as non-basmati, and we label it that way. Only Mahi Suganda, a separate variety, is on the basmati list.'),
      q('What is the length of Sugandha rice?', 'About 7.8–7.9 mm on average before cooking.'),
      q('Sugandha or 1509: which should I buy?', 'If your label must say basmati, buy 1509. If you want a long grain for catering at a lower price, compare Sugandha steam or sella.'),
      q('Which Sugandha forms can I order?', 'Raw, steam, white sella and golden sella, usually with a low broken share. Tell us your limit.'),
    ],
  },
  'pr11-rice': {
    overview: [
      'PR 11 grains average about 6.8–6.9 mm. That is longer than IR64 or Parmal and shorter than any basmati. As sella it stays separate in large pots, and as steam rice it looks white and clean on a buffet. It has little aroma, so buyers choose it on length, whiteness and broken share.',
    ],
    faqs: [
      q('What does PR mean in PR 11 rice?', 'PR is the prefix that Punjab Agricultural University in Ludhiana uses for its rice varieties, such as PR 114 and PR 126.'),
      q('What is the grain length of PR 11 rice?', 'About 6.8–6.9 mm on average before cooking.'),
      q('Is PR 11 rice basmati?', 'No. It is long-grain non-basmati rice and must be labelled that way.'),
      q('PR 11 steam, sella or raw?', 'Steam for a white look with separate grains, sella for large-batch catering, raw for soft home rice.'),
    ],
  },
  'pr14-rice': {
    overview: [
      'PR 14 comes from Punjab and Haryana and averages about 6.9 mm, a shade longer than PR 11. The two are often quoted together, and some lots overlap, so buy on measured length and broken share, not on the name alone. PR 14 sella is a common base for low-cost biryani.',
    ],
    faqs: [
      q('What is the grain length of PR 14 rice?', 'About 6.9 mm on average before cooking.'),
      q('What is the difference between PR 14 and PR 11 rice?', 'PR 14 is slightly longer. Colour, cooking and uses are nearly the same, so compare the two offers on length, whiteness and broken.'),
      q('Is PR 14 good for biryani?', 'Yes, for catering and value menus, mostly as steam or sella. It does not have basmati aroma.'),
      q('Is PR 14 raw or parboiled?', 'Both are traded. Order it raw, steam or sella and we mill to that finish.'),
    ],
  },
  'parmal-rice': {
    overview: [
      'Parmal is a market name, not one variety. In the grain markets of Punjab and Haryana it covers the common non-basmati paddy that is milled for daily use. Grains usually measure about 6.4–6.5 mm. Because the name is broad, two Parmal lots can differ, so approve a sample and write the length and broken share into the contract.',
    ],
    faqs: [
      q('What is Parmal rice?', 'Common long-grain non-basmati rice from Punjab, Haryana and Uttar Pradesh. The name covers several varieties sold for everyday cooking.'),
      q('What is the grain length of Parmal rice?', 'Usually about 6.4–6.5 mm before cooking.'),
      q('Can Parmal rice be used for idli and dosa?', 'Parboiled Parmal can go into dosa batter. For soft idlis, short bold idli rice grinds better.'),
      q('Is Parmal rice raw or parboiled?', 'It is sold both ways. Parboiled Parmal is firmer and suits canteens; raw Parmal cooks softer.'),
    ],
  },

  // ── Non-basmati, volume varieties ──
  'ir64-rice': {
    faqs: [
      q('What does IR mean in IR64 rice?', 'IR refers to the International Rice Research Institute (IRRI) in the Philippines, which released IR64 in 1985. It became one of the most widely grown rice varieties in Asia.'),
      q('What is the grain length of IR64 rice?', '6.0–6.2 mm on average before cooking, raw or parboiled.'),
      q('What is the difference between IR64 and IR36?', 'Both are IRRI varieties of about 6 mm. IR64 is the name most import contracts and tenders use, and IR36 is offered as a close substitute.'),
    ],
  },
  'ir36-rice': {
    overview: [
      'Grains average about 6.0 mm, so IR36 and IR64 are often sold for the same uses. IR64 is the name most tenders carry. If yours says IR64, ask the buyer in writing before you ship IR36 in its place.',
    ],
    faqs: [
      q('What does IR mean in IR36 rice?', 'IR refers to the International Rice Research Institute (IRRI) in the Philippines, which released IR36 in 1976.'),
      q('What is the grain length of IR36 rice?', 'About 6.0 mm on average before cooking.'),
      q('Which broken grades of IR36 can I order?', '5% broken is the usual starting point, with 15% and 25% for price-led markets. Tell us the grade and we quote for it.'),
      q('Is IR36 raw or parboiled?', 'Both. Parboiled holds better in humid storage and long cooking; raw is whiter and softer.'),
    ],
  },
  'swarna-rice': {
    overview: [
      'Swarna is a medium slender grain, about 5.2 mm raw and up to 5.5 mm or a little more when parboiled. It is a late variety of about 150 days, grown mainly in the rainy season. In Bengal and Odisha people ask for it as arwa (raw) or usna (parboiled); most exports are usna.',
    ],
    faqs: [
      q('Is Swarna rice the same as MTU 7029?', 'Yes. Swarna is the popular name of MTU 7029, bred at the Andhra Pradesh Rice Research Institute, Maruteru.'),
      q('Is Swarna rice arwa or usna?', 'It is sold both ways. Arwa is raw rice and usna is parboiled. Export orders are mostly parboiled.'),
      q('What is the grain length of Swarna rice?', 'About 5.2–5.5 mm, a medium slender grain.'),
      q('What is the difference between Swarna and Sona Masuri?', 'Swarna is firmer and mostly parboiled, sold in bulk on price. Sona Masuri is lighter and mostly raw or steam, sold in retail bags.'),
      q('Is Swarna the same as Miniket rice?', 'No. Miniket is a market name for fine, highly polished rice in West Bengal and Bangladesh. Swarna is a variety. Ask which variety is behind any Miniket offer.'),
    ],
  },
  'mtu-1010-rice': {
    overview: [
      'Published studies class MTU 1010 as long slender. The crop takes about 120 days, a month less than Swarna, and fits both the kharif and rabi seasons in Andhra Pradesh. That gives buyers two windows a year for fresh paddy. It is also a parent of RNR 15048, the fine rice sold as Telangana Sona.',
    ],
    faqs: [
      q('What is the full form of MTU in MTU 1010 rice?', 'MTU stands for Maruteru, the Andhra Pradesh Rice Research Institute in West Godavari district where the variety was bred. Farmers also call MTU 1010 Cotton Dora Sannalu.'),
      q('Is MTU 1010 long grain or medium grain?', 'Long slender. It is traded as long-grain non-basmati rice, raw or parboiled.'),
      q('What is the difference between MTU 1010 and IR64?', 'They serve the same trade. IR64 is the better-known name in contracts, and MTU 1010 is often the easier rice to find in Andhra Pradesh and Telangana. Compare samples for length and whiteness.'),
      q('Which broken grades of MTU 1010 can I order?', 'Usually 5%, 15% or 25% broken, raw or parboiled, and 100% broken for flour and feed.'),
    ],
  },

  // ── Non-basmati, fine table rice ──
  'sona-masuri-rice': {
    faqs: [
      q('Is Sona Masoori the same as Sona Masuri?', 'Yes. Sona Masoori, Sona Masuri and Sona Mahsuri are spellings of the same rice.'),
      q('Is Sona Masuri raw rice or boiled rice?', 'The usual home rice is raw (arwa). We also offer it steamed. If you need it fully parboiled, tell us and we check.'),
      q('What is the difference between Sona Masuri and basmati?', 'Sona Masuri is a light medium grain of 5.0–5.4 mm with a mild smell. Basmati is long, slender and strongly aromatic, and grows much longer in the pot.'),
      q('Sona Masuri, HMT or Kolam: how do they differ?', 'All are soft daily rices. Sona Masuri is the southern favourite with a medium grain. HMT and Kolam are smaller and finer, and sell better to families from Maharashtra, Gujarat and Madhya Pradesh.'),
      q('Can Sona Masuri be used for idli and dosa?', 'It works in dosa batter. For soft idlis, parboiled idli rice is the better choice because it is short, bold and grinds evenly.'),
      q('Is Sona Masuri like jasmine rice?', 'No. Jasmine is a Thai long grain that is fragrant and slightly sticky. Sona Masuri is shorter, lighter and has only a mild smell.'),
    ],
  },
  'bpt-rice': {
    overview: [
      'BPT 5204 is a medium slender grain, only about 1.7 mm wide, which is why it looks fine in the plate. It cooks light and separate when aged. In shops the names BPT and Sona Masuri are sometimes mixed, so if you need one of them, put the variety in the contract and check a sample against a known lot.',
    ],
    faqs: [
      q('What is the full form of BPT in BPT rice?', 'BPT stands for Bapatla, the Agricultural Research Station in Andhra Pradesh where BPT 5204 was bred and released in 1986. The rice is also sold as Samba Mahsuri.'),
      q('Is BPT rice the same as Sona Masuri?', 'No, they are different varieties with a similar use. BPT 5204 is a little finer. Both are everyday rices in Andhra Pradesh and Telangana.'),
      q('Is BPT rice raw or boiled?', 'We offer it raw and steamed. Raw is softer; steam holds its shape longer in restaurant service.'),
      q('What is the difference between BPT and HMT rice?', 'BPT 5204 is a medium slender rice from Andhra Pradesh and Telangana. HMT is a shorter, thinner grain from Maharashtra. Both cook soft and are daily rices.'),
      q('How should BPT rice be aged?', 'Six months or more gives lighter, more separate rice. State the ageing you want, since new-crop BPT cooks sticky.'),
    ],
  },
  'rnr-rice': {
    overview: [
      'RNR 15048 was bred from MTU 1010 and JGL 3855. The grain is short slender, finer than BPT, and the plant resists blast. Published studies measured its glycaemic index at about 51–52, lower than many white rices, and that is why shoppers ask for it by name. We make no health claim for it: it is still a starchy food, and any label claim needs your own test and legal check.',
    ],
    faqs: [
      q('What is the full form of RNR in RNR rice?', 'RNR stands for Rajendranagar in Hyderabad, home of the rice research centre of Professor Jayashankar Telangana State Agricultural University, which released RNR 15048 in 2015. It is also called Telangana Sona.'),
      q('Is RNR rice sugar free?', 'No rice is sugar free, because starch turns into sugar when it is digested. RNR 15048 has a lower published glycaemic index, about 51–52. Anyone with diabetes should ask a doctor.'),
      q('What is the difference between RNR rice and Sona Masuri?', 'RNR 15048 is one named variety with a short slender grain. Sona Masuri is a broader trade name for a medium grain. RNR looks finer on the plate.'),
      q('How do I know a lot is really RNR 15048?', 'Ask for the variety in the contract, a sample to compare and, for branded packs, a DNA test on the lot.'),
    ],
  },
  'hmt-rice': {
    overview: [
      'The story behind the name helps it sell. Dadaji Khobragade, a farmer in Nagbhid, Maharashtra, picked it out of a field of Patel 3 and named it after his watch. The grain is short and very thin, which is what shoppers look for in the bag. Aged HMT cooks soft but separate; new crop turns sticky.',
    ],
    faqs: [
      q('What is the full form of HMT in HMT rice?', 'HMT stands for Hindustan Machine Tools, the maker of a popular wristwatch. Dadaji Ramaji Khobragade, a farmer in Nagbhid, Maharashtra, selected the variety in the 1980s and named it after the watch.'),
      q('What is the difference between HMT and Kolam rice?', 'Both are small, fine grains. HMT is thinner and has a light aroma; Kolam is softer and a little rounder. Many shops sell the two side by side, and some use the name HMT Kolam for one bag.'),
      q('Is HMT rice better than Sona Masuri?', 'It is finer and softer. Sona Masuri is slightly larger and better known outside western and central India. Choose by the families you sell to.'),
      q('Is HMT rice basmati?', 'No. It is a small-grain non-basmati rice.'),
      q('Is HMT rice raw or steamed?', 'Both are available. Raw is the common home rice. Steam grains stay firmer.'),
    ],
  },
  'kolam-rice': {
    overview: [
      'Kolam is a family of small, fine rices more than a single variety. Two names carry extra value: Wada Kolam, also called Zini, from Palghar district in Maharashtra, which has a geographical indication, and Surti Kolam, a familiar name in Gujarat. If your bag will say Wada Kolam, the lot must come from the registered area, so tell us at the start.',
    ],
    faqs: [
      q('Is Kolam rice the same as Sona Masuri?', 'No. Kolam is smaller and softer and comes from Maharashtra and Gujarat. Sona Masuri is a medium grain from Andhra Pradesh, Telangana and Karnataka.'),
      q('What is the difference between Kolam and HMT rice?', 'HMT is one thin-grained selection with a light aroma. Kolam covers several small, soft rices. In shops the two are close in use.'),
      q('What is Wada Kolam rice?', 'A Kolam from Wada in Palghar district, Maharashtra, also called Zini. It has a geographical indication, so the name should only be used for rice from that area.'),
      q('Is Kolam rice raw or steamed?', 'We offer both. Raw Kolam is the usual home rice for dal, khichdi and curd rice. Steam Kolam is firmer.'),
    ],
  },
  'ponni-rice': {
    overview: [
      'Ponni is another name for the Kaveri river, and the rice is grown in its delta. Raw Ponni is called pacharisi in Tamil and boiled Ponni puzhungal arisi. Boiled Ponni is the daily meals rice: it stays separate and keeps well. Aged lots cook less sticky, so state the ageing with the crop year.',
    ],
    faqs: [
      q('Is Ponni rice the same as boiled rice?', 'Not always. Ponni is the variety and boiled is the process. Boiled Ponni is parboiled rice; raw Ponni is milled without steaming. Say which one you want.'),
      q('Is Ponni rice basmati?', 'No. Ponni is a non-basmati medium-grain rice without the basmati aroma.'),
      q('What is the difference between Ponni and Sona Masuri?', 'Ponni comes from Tamil Nadu and is often eaten boiled. Sona Masuri comes from Andhra Pradesh, Telangana and Karnataka and is mostly raw. Their grain size is similar.'),
      q('Can Ponni rice be used for idli?', 'Boiled Ponni works in a pinch. Idli rice is shorter and bolder and gives a softer idli, so batter makers prefer it.'),
      q('What is the grain length of Ponni rice?', 'About 5.0–5.5 mm before cooking.'),
    ],
  },
  'jeera-samba-rice': {
    overview: [
      'In Tamil it is seeraga samba: seeragam is cumin, and the grain is about that size, 3.5–4.5 mm. It soaks up stock and masala without turning mushy, which is why Dindigul and Ambur biryani are built on it. Aroma fades with storage, so order it freshly milled and in packs that close tightly.',
    ],
    faqs: [
      q('Is jeera samba the same as seeraga samba?', 'Yes. Seeraga samba is the Tamil name and jeera samba the common trade name.'),
      q('Is jeera samba the same as Kaima or Jeerakasala rice?', 'No. Kaima and Jeerakasala are Kerala’s small aromatic biryani rices. They look alike and are used the same way, but they are different varieties.'),
      q('Is jeera samba the same as Gobindobhog?', 'No. Gobindobhog is a short, bolder aromatic rice from West Bengal, best known for kheer. Jeera samba is a southern biryani rice.'),
      q('Is jeera samba good for biryani?', 'Yes, it is the classic rice for Tamil biryani. The grains stay small and separate, so the dish looks different from a basmati biryani.'),
    ],
  },

  // ── Regional and special rices ──
  'gobindobhog-rice': {
    overview: [
      'Gobindobhog is a short, bold, white rice with a sweet, buttery aroma, grown in the Bardhaman, Hooghly, Nadia and Birbhum districts of West Bengal. It earned a geographical indication in 2017. Bengali families cook it as payesh (rice kheer), khichuri and pulao, and temples use it for bhog.',
      'It cooks soft and slightly sticky, with amylose of about 18% in published tests, against 20–25% for basmati. It is a festival rice sold in small packs, so most buyers add it to a mixed container instead of filling one.',
    ],
    faqs: [
      q('What is Gobindobhog rice used for?', 'Payesh or kheer, khichuri, sweet pulao and temple offerings. The small aromatic grains thicken milk well.'),
      q('Is Gobindobhog rice better than basmati?', 'It does a different job. Gobindobhog is short, soft and buttery, good for kheer. Basmati is long and separate, good for biryani and pulao.'),
      q('Is Gobindobhog the same as Ambemohar, Joha or Chinigura?', 'No. Ambemohar is from Maharashtra, Joha from Assam and Chinigura from Bengal and Bangladesh. All are small aromatic rices with a similar use.'),
      q('Does Gobindobhog rice have a GI tag?', 'Yes, since 2017, for rice grown in the registered districts of West Bengal. Ask us for origin papers if your label uses the name.'),
      q('Is Govindobhog the same rice?', 'Yes. Govindobhog and Gobindobhog are two spellings of one rice.'),
    ],
  },
  'black-rice': {
    overview: [
      'India’s best-known black rice is Chakhao from Manipur, which received a geographical indication in 2020. The colour comes from anthocyanins in the bran, the same family of pigments found in blueberries. Because the bran stays on, it is a whole-grain rice. It turns deep purple in the pot, has a nutty smell and cooks slightly sticky, and in Manipur it is served as kheer on feast days.',
      'Volumes are small and lots differ in colour and cooking time. Agree the origin, the share of pale grains and the packing. The bran holds oil, so vacuum or barrier packs protect it on a long voyage. Tell us if your label will use the name Chakhao, because that needs rice from Manipur.',
    ],
    faqs: [
      q('What is Chakhao rice?', 'Chakhao is the aromatic, slightly sticky black rice of Manipur. It has had a geographical indication since 2020.'),
      q('Is black rice the same as brown rice?', 'Both keep their bran. Black rice has dark pigment in that bran, cooks purple and takes about as long as brown rice.'),
      q('Is black rice the same as Kalanamak?', 'No. Kalanamak has a black husk, but the milled grain is white. Black rice is black because of its bran.'),
      q('Is black rice sticky?', 'Chakhao is a glutinous type, so it cooks slightly sticky. Other black rices can be firmer. Cook a sample first.'),
    ],
  },
  'red-rice': {
    overview: [
      'Red rice has a red bran under the husk. Leave the bran on and it is a whole-grain rice with a nutty taste; mill it lightly and it turns pink and cooks faster. Indian types include Assam’s Bao-dhaan, first shipped to the USA in 2021, Navara from Kerala and Mappillai Samba from Tamil Nadu.',
      'This page is for raw red rice. If your customers want the parboiled red rice of Kerala, order Matta. Red yeast rice is another product altogether: white rice fermented with a mould.',
    ],
    faqs: [
      q('Is red rice the same as brown rice?', 'Both are whole-grain when the bran is kept. The bran of red rice is red and that of brown rice is tan.'),
      q('Is red rice the same as Matta rice?', 'Matta is one kind of red rice. It comes from Kerala, has a bold grain and is parboiled. Other red rices are usually sold raw.'),
      q('Is red rice gluten free?', 'Rice contains no gluten. If your pack will claim gluten-free, ask us to arrange a gluten test on the finished lot.'),
      q('How long does red rice keep?', 'About six months in ordinary bags, because the bran holds oil, and longer in vacuum packs. Lightly milled red rice keeps better.'),
      q('Which red rice varieties can I ask for?', 'Navara, Mappillai Samba and Assam red rice are the names buyers use most. Tell us the variety and quantity, and we check what the season allows.'),
    ],
  },
  'idli-rice': {
    overview: [
      'Idli rice is short and bold, about 4.5 mm long, and already parboiled. It drinks up water evenly and grinds to a slightly coarse batter that ferments well. Many kitchens grind three to four parts of idli rice with one part of whole urad. If you order both, they travel in the same container.',
    ],
    faqs: [
      q('What is idli rice?', 'A short, bold, parboiled rice kept for grinding. It is not usually served as table rice.'),
      q('Is idli rice the same as boiled Ponni?', 'No. Both are parboiled, but Ponni is slimmer and eaten as rice. Idli rice is fatter and made for batter.'),
      q('Can idli rice be used for dosa?', 'Yes. The same batter makes dosa. Some cooks add raw rice for a crisper result.'),
      q('What is the ratio of idli rice to urad dal?', 'Usually three to four parts of rice to one part of whole urad, by volume. Batter factories fix the ratio after a trial with the actual lot.'),
    ],
  },
  'matta-rice': {
    overview: [
      'It has many names: Palakkadan Matta, Rosematta, Kerala red rice and kuthari. Palakkadan Matta has a geographical indication tied to Palakkad district. Shops sell two shapes, a longer vadi and a rounder unda, so say which one your customers cook. The grain is about 5 mm, thick, and streaked with red bran that softens the cooking water to pink.',
    ],
    faqs: [
      q('Is Matta rice the same as red rice?', 'It is one type of red rice: a bold grain from Kerala that is parboiled before milling.'),
      q('Is Matta rice brown rice?', 'Not exactly. Like brown rice it keeps bran, but the bran is red and the paddy has been parboiled, so it cooks firmer.'),
      q('Is Matta rice boiled rice?', 'Yes, it is parboiled in the husk. That is why the grain is hard and takes longer to cook.'),
      q('What is the difference between vadi and unda Matta?', 'The shape. Vadi is longer and unda is rounder. The taste is close.'),
      q('What is Rosematta rice?', 'Another name for Matta, common on retail packs outside Kerala.'),
    ],
  },
  'kalanamak-rice': {
    overview: [
      'Kala namak means black salt, and the name refers to the husk. The milled grain is white. The rice comes from the Terai districts of eastern Uttar Pradesh around Siddharthnagar and has held a geographical indication since 2013. It is also marketed as Buddha rice, after the region’s link with the Buddha.',
      'Aroma is what buyers pay for, and it varies from lot to lot. Cook a sample before you book, and ask for origin papers if the pack will carry the GI name.',
    ],
    faqs: [
      q('Is Kalanamak rice black?', 'No. The husk is black, but the rice inside is white. For a dark cooked rice, look at black rice.'),
      q('Is Kalanamak a type of basmati?', 'No. It is a separate aromatic rice with a shorter grain and its own geographical indication.'),
      q('Why is Kalanamak called Buddha rice?', 'It has long been grown around Siddharthnagar, close to Buddhist sites, and local tradition links it to the Buddha. Sellers use the story on retail packs.'),
      q('Is Kalanamak rice gluten free?', 'Rice has no gluten. For a gluten-free claim on the label, have the finished lot tested.'),
    ],
  },

  // ── Processing forms ──
  'raw-white-rice': {
    overview: [
      'In India it is called arwa, and in the south pachari or pacharisi. No heat is used before milling, so the grain is whiter and cooks softer than steam or sella rice, but it also breaks more easily. That makes the broken percentage the first number to agree. A Kett meter reading of about 31 or more is normal for well-milled raw rice, if you buy on whiteness.',
      'New-crop raw rice is sticky. Buyers who want separate grains ask for rice aged for some months, and state the crop year on the order.',
    ],
    faqs: [
      q('What is raw rice?', 'Rice milled from paddy that was not steamed or soaked first. It is ordinary white rice, called arwa or pacharisi in India.'),
      q('What is the difference between raw rice and steam rice?', 'Steam rice gets a short steaming before milling, so it is firmer and less sticky. Raw rice is softer and keeps more aroma.'),
      q('What is the difference between raw white rice and brown rice?', 'The bran. Brown rice keeps it; white rice has it milled off, so it cooks faster, tastes milder and keeps much longer. Raw means the paddy was not steamed first.'),
      q('Which varieties can you mill as raw white rice?', 'Basmati such as 1121, 1509 and traditional types, and non-basmati such as Sona Masuri, IR64, PR 11, HMT and Kolam.'),
      q('What broken percentage should I order?', '1–2% for premium basmati packs, 5% for most retail non-basmati and 25% for price-led markets.'),
    ],
  },
  'steam-rice': {
    overview: [
      'The paddy is steamed, dried and then milled. It is not soaked for hours as sella paddy is. The heat sets the outer starch, so the grain breaks less in the mill and stays separate in the pot, yet it still looks white. Restaurants like it because the rice holds through service, and shops like it because it cooks almost like raw rice.',
      'Steam finish is offered on 1121, 1509, 1718, 1401, Sona Masuri, HMT, Kolam, PR 11 and others. Uneven steaming shows as yellow or dull grains, so judge the colour from a sample.',
    ],
    faqs: [
      q('Is steam rice the same as parboiled or boiled rice?', 'No. Parboiled rice is soaked and then steamed for longer in the husk, which changes its colour and hardness. Steam rice gets a short steaming and stays white.'),
      q('What is the difference between steam rice and raw rice?', 'Steam rice is firmer, breaks less and clumps less. Raw rice is softer and more aromatic.'),
      q('Is steam rice basmati?', 'Steam is a process. You can order steam basmati, such as 1121 steam, or steam non-basmati, such as Sona Masuri steam.'),
      q('Steam or sella for a restaurant?', 'Steam if you want a white, soft bite. Sella if the rice sits in hot pots for hours.'),
    ],
  },
  'parboiled-rice': {
    overview: [
      'Parboiling moves some nutrients from the bran into the grain and hardens it, so it breaks less in milling and stays separate when cooked. The rice is not pre-cooked: it still needs a full boil. In India it goes by boiled rice, usna and puzhungal arisi, and by sella when the paddy is basmati.',
      'For bulk orders, fix four things: variety, broken share, colour and moisture. IR64 parboiled at 5% broken is the usual reference grade, about 6.0–6.2 mm long.',
    ],
    faqs: [
      q('Is parboiled rice the same as boiled rice?', 'Yes, in Indian trade. Boiled rice means rice that was soaked and steamed in the husk before milling. It is sold dry and uncooked.'),
      q('Is parboiled rice the same as sella rice?', 'Sella is the Indian trade name for parboiled rice, used especially for basmati.'),
      q('What is the difference between parboiled rice and white raw rice?', 'Raw rice is milled without soaking and steaming; it is whiter and cooks softer. Parboiled rice is firmer and takes longer to cook.'),
      q('Is parboiled rice the same as brown rice?', 'No. Most parboiled rice has its bran milled off. Brown rice keeps the bran and has not been steamed.'),
      q('Is parboiled rice gluten free?', 'Rice contains no gluten. For a gluten-free claim on the pack, ask for a test on the finished lot.'),
    ],
  },
  'white-sella-rice': {
    overview: [
      'Sella paddy is soaked, steamed and dried before the husk comes off. For white sella the mill keeps the soak and steam mild and polishes the grain well, so the colour stays near white. The rice still behaves like sella: hard in the hand, slow to cook and very hard to overcook. Give it a longer soak than raw basmati.',
      '1121 and 1509 white sella are the common basmati orders. PR 11, Sharbati and Sugandha are the non-basmati choices.',
    ],
    faqs: [
      q('What is white sella rice?', 'Parboiled rice with a near-white colour. The paddy is lightly soaked and steamed, dried and then milled.'),
      q('What is the difference between white sella and golden sella?', 'The strength of the treatment. Golden sella is processed longer and turns yellow. White sella is milder, whiter and a little softer.'),
      q('Is white sella rice basmati?', 'It can be. Sella is a process, so order 1121 or 1509 white sella for basmati, or PR 11 white sella for non-basmati.'),
      q('Is sella rice white or brown?', 'White, cream or golden, depending on the processing. It is milled rice, not brown rice.'),
    ],
  },
  'cream-sella-rice': {
    overview: [
      'Creamy sella sits between white and golden on the colour scale, and mills judge it by eye, so one mill’s cream is another’s light golden. Send a colour sample or keep a sealed one from the first shipment. Cooking strength is the same as other sella: separate grains that wait in the pot without breaking.',
      'Lemon sella is a neighbouring shade with a light yellow tone. We can quote it when the variety and quantity allow.',
    ],
    faqs: [
      q('What does creamy sella mean?', 'Parboiled rice with a light cream colour. Cream sella and creamy sella are the same thing.'),
      q('What is the difference between creamy sella and golden sella?', 'Colour and processing time. Golden sella is steamed longer and is clearly yellow. Creamy sella is paler and looks closer to white once cooked.'),
      q('Which varieties come as creamy sella?', 'Mostly 1121 and 1509 basmati, and 1401. Non-basmati PR 11 and Sharbati can be milled the same way.'),
      q('Is 1121 creamy sella good for biryani?', 'Yes. It gives long, separate grains with a warm white look.'),
    ],
  },
  'golden-sella-rice': {
    overview: [
      'The colour comes from longer soaking and steaming, which draw pigment from the husk and bran into the grain. No colour is added. On a Kett whiteness meter golden sella usually reads about 20–22, against 31 or more for raw rice. The heat also makes the grain very hard, so it survives long cooking in meat stock.',
      '1121 golden sella is the Gulf standard. 1509, 1401, Sugandha, Sharbati and PR 11 golden sella cost less and are shorter.',
    ],
    faqs: [
      q('What is golden sella rice?', 'Parboiled rice with a golden colour. The paddy is soaked and steamed longer than for white sella, then dried and milled.'),
      q('Is golden sella the same as basmati?', 'Golden sella is a process and basmati is a type of rice. 1121 golden sella is basmati; PR 11 golden sella is not.'),
      q('Is the colour of golden sella natural?', 'Yes. It comes from the husk and bran during soaking and steaming.'),
      q('Which golden sella is best for the Gulf?', '1121 for kabsa, mandi and restaurant biryani. 1509 is the lower-cost basmati choice.'),
      q('How long should golden sella be soaked?', 'Longer than raw basmati. An hour or more is common in catering kitchens, because the grain is hard. Run a test cook with each lot.'),
    ],
  },
  'brown-rice': {
    overview: [
      'India sets export grades for brown basmati too: at least 7.4 mm for the special grade, 7.2 mm for grade A and 7.0 mm for grade B, with a limit on green grains. European mills buy husked basmati in bulk and polish it themselves, while health-food brands sell it as it is.',
      'The bran makes brown rice worth buying and also makes it perishable. Its oil turns rancid in heat. Plan on about six months in ordinary bags, longer in vacuum packs, and avoid slow routes in summer.',
    ],
    faqs: [
      q('What is the shelf life of brown rice?', 'About six months in ordinary bags in a cool, dry store. Vacuum or barrier packs last longer.'),
      q('Is brown rice the same as unpolished rice?', 'Not quite. Brown rice keeps all its bran. Unpolished rice is lightly milled and keeps part of it, so it cooks faster.'),
      q('Which brown rice can I order?', 'Brown basmati, such as 1121 or traditional types, and brown non-basmati, such as Sona Masuri. Tell us the variety and pack size.'),
    ],
  },
  'unpolished-rice': {
    overview: [
      '“Unpolished” has no fixed meaning in trade. One mill takes off a little of the bran and another takes off most of it. Agree the look with a sample, or give a degree of milling, and state whether the final polishing step is skipped or only shortened. Sona Masuri is the variety most shops ask for.',
      'Some of the bran is left, so the rice keeps for less time than white rice. Order what you can sell in a few months.',
    ],
    faqs: [
      q('What is unpolished rice?', 'Rice that is husked and lightly milled but not polished, so part of the bran stays. It is cream to light brown.'),
      q('Is unpolished rice the same as hand-pounded rice?', 'They look alike. Hand-pounded rice was traditionally husked by hand; today most of it is lightly milled by machine.'),
      q('How long does unpolished rice keep?', 'About six months in ordinary bags, and longer in vacuum packs.'),
      q('Which varieties are sold unpolished?', 'Sona Masuri first, then Kolam, Ponni and other South Indian rices. Tell us the variety and we check the lot size.'),
    ],
  },
  'broken-rice': {
    overview: [
      'Two things are called broken rice. One is white rice with a stated share of broken grains, such as 5%, 15% or 25%, which is still table rice. The other is a pure broken product sorted by size. Say which you need, because they carry different customs codes: 1006.30 for rice with some broken and 1006.40 for broken rice.',
      'India lifted its ban on broken rice exports in March 2025. Buyers today use it for noodles, batter, beer, starch, ethanol, pet food and feed.',
    ],
    faqs: [
      q('What does 25% broken rice mean?', 'That up to 25% of the weight is broken grains and the rest is whole. It is table rice at a lower price, sold under 1006.30.'),
      q('What is broken rice used for?', 'Rice flour, noodles, idli batter, brewing, starch, ethanol, pet food and animal feed. In Senegal and nearby countries it is also a table rice, and Vietnamese cooks use it for com tam.'),
      q('Is broken rice food grade?', 'It can be food grade or feed grade. Food grade is Sortex-cleaned with tighter limits on foreign matter. State the use on your enquiry.'),
    ],
  },
  '100-broken-rice': {
    overview: [
      'A buyer’s sheet for 100% broken rice is short: raw or parboiled, food or feed grade, Sortex-cleaned or not, moisture up to 14%, and limits on bran, dust and foreign matter. Piece size matters to brewers and noodle makers, so send a sieve range if you have one.',
    ],
    faqs: [
      q('What is 100% broken rice?', 'Rice made up only of broken grains, separated from whole rice after milling.'),
      q('Can I get Sortex and non-Sortex 100% broken rice?', 'Yes. Sortex-cleaned suits food, flour and brewing. Non-Sortex is cheaper and goes mostly to feed.'),
      q('Which markets buy 100% broken rice?', 'West Africa for the table, and rice-flour mills, brewers, starch plants and feed makers in Asia and elsewhere.'),
    ],
  },
};
