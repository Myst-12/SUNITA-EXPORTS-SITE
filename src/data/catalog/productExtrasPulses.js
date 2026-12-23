// Extra write-up and buyer questions for the pulse pages (full-site audit, batch 3, 23 Dec 2026).
// Sources: FSSAI Food Products Standards ch. 2.4 (May 2025) for legal limits; India's customs tariff for codes; WDRA storage-life
// table for keeping quality; published specifications of Indian exporters for sizes. No capacity, price or health claims.
const q = (question, answer) => ({ question, answer });

export const PULSE_EXTRAS = {
  // ── Chickpeas ──
  'kabuli-chickpeas': {
    overview: [
      'Order by count, not by millimetres alone. The count is the number of seeds in one ounce (28.35 g), so a lower count is a bigger chickpea. As a rough guide, 42/44 is sold as 11–12 mm, 44/46 as 10–11 mm, 58/60 as 8–9 mm and 75/80 as 7–8 mm. Sellers round the millimetres differently. The count can be checked on a kitchen scale, which is why contracts use it.',
      'India’s crop is winter-sown and comes in from February to April, months away from the Canadian and Turkish harvests. Buyers use that gap to cover spring and summer. Ask for the crop year, because an old chickpea takes longer to soak and stays hard in the can.',
    ],
    faqs: [
      q('What does 42/44 or 58/60 count mean in chickpeas?', 'The number of chickpeas in one ounce. 42/44 is a large seed of about 11–12 mm; 58/60 is a medium seed of about 8–9 mm.'),
      q('Which kabuli chickpea size is best for hummus and canning?', 'Medium counts such as 58/60 and 75/80 are usual for hummus, flour and many canners, because size is lost in the paste. Large counts such as 42/44 and 44/46 go to retail packs and salads.'),
      q('Are kabuli chickpeas the same as garbanzo beans?', 'Yes. Garbanzo beans, white chickpeas, kabuli chana and chole chana are names for the same cream-coloured chickpea.'),
      q('What is the difference between kabuli and desi chickpeas?', 'Kabuli is large, cream and thin-skinned, and is cooked whole. Desi is small, brown and thick-skinned, and most of it is split into chana dal or milled into besan.'),
      q('When is the new crop of Indian kabuli chickpeas?', 'February to April, mainly from Madhya Pradesh and Maharashtra.'),
    ],
  },
  'desi-chickpeas': {
    overview: [
      'Most desi chickpeas are bought by mills, not by cooks. Hulled and split they become chana dal; milled again they become besan. That is why mills ask about dal recovery and seed size, while packers ask about colour and stones. Tell us which you are and we quote the right lot.',
      'The trade also calls it Bengal gram, brown chana or simply chana. It is India’s largest pulse crop, sown from late September and harvested from February to April. The seed is wedge-shaped with a rough brown coat, and the kernel inside is yellow.',
    ],
    faqs: [
      q('Is Bengal gram the same as desi chickpea?', 'Yes. Bengal gram, desi chana, brown chana and desi chickpea all mean the small brown type of Cicer arietinum.'),
      q('What is the difference between desi chana and kala chana?', 'They are the same species and type. Kala chana is the darker table grade sold for curry and sprouts; desi chickpea is the general bulk grade for dal and flour mills.'),
      q('What limits does India set for whole chickpeas sold as food?', 'Moisture up to 14%, foreign matter up to 1%, other grains up to 2% and uric acid up to 100 mg per kg. Export contracts are usually tighter: 12% moisture and 0.5% foreign matter are typical.'),
      q('When does the new desi chickpea crop arrive?', 'From February to April, mostly from Madhya Pradesh, Rajasthan and Maharashtra.'),
    ],
  },
  'kala-chana': {
    overview: [
      'Kala chana is the desi chickpea picked for the table: smaller and darker than kabuli, with a thick coat that keeps its shape after long cooking. It is grown widely in Madhya Pradesh, Rajasthan and Maharashtra. Soak it overnight; it will not soften in an hour the way a split dal does.',
      'Colour runs from mid-brown to nearly black, by variety and by age. Send a photo or a sample of the shade your customers expect. Freshness matters more than shade, since old seed cooks unevenly and sprouts poorly.',
    ],
    faqs: [
      q('What is the difference between kala chana and kabuli chana?', 'Kala chana is small and dark with a thick skin; kabuli chana is larger and cream coloured. Kala chana is also split to make chana dal and milled into besan.'),
      q('What is kala chana called in English?', 'Black chickpeas, brown chickpeas or desi chickpeas. On Indian export papers it is usually Bengal gram or desi chana.'),
      q('Can kala chana be used for sprouting?', 'Yes, if the lot is recent and has not been heat-treated. Tell us it is for sprouting, so that germination is checked on the sample.'),
      q('What should I specify when ordering kala chana?', 'Colour, size, moisture (12% is usual), foreign matter, damaged and weevilled grains, and the pack size.'),
    ],
  },
  'chana-dal': {
    overview: [
      'Importers often confuse chana dal with yellow split peas. They look alike and cook differently: chana dal is a chickpea, firmer and sweeter, and keeps its shape in a curry. If your contract says chana dal, let it name Cicer arietinum and set a limit on peas and other pulses in the lot.',
    ],
    faqs: [
      q('Is chana dal the same as yellow split peas?', 'No. Chana dal is split desi chickpea (Cicer arietinum). Yellow split peas are Pisum sativum: a little flatter, quicker to cook and usually cheaper.'),
      q('What is chana dal called in English?', 'Split chickpeas, split Bengal gram or split gram.'),
      q('What moisture should chana dal have?', '12% at most. Pulses without the seed coat are limited to 12% moisture under Indian food rules, against 14% for whole pulses.'),
      q('What is the difference between chana dal and toor dal?', 'Chana dal is chickpea and stays firm. Toor dal is pigeon pea, thinner, and cooks down to the smooth base used for sambar and everyday dal.'),
    ],
  },
  'roasted-chana': {
    overview: [
      'Two products carry this name. With the skin on it is bhuna chana, eaten as a snack. Without the skin and split it is pottukadalai, dalia dal or fried gram, the pale, crisp dal that South Indian kitchens grind for chutney. Say which one you want, because the packs, buyers and prices differ.',
      'Roasting takes the moisture down to about 5%, so the grain picks up damp quickly once a bag is open. We pack it with an inner liner and suggest pouches with a good barrier for retail. Ground fine, roasted chana becomes sattu, which has its own page.',
    ],
    faqs: [
      q('What is the difference between roasted chana and chana dal?', 'Roasted chana is ready to eat. Chana dal is raw and has to be boiled.'),
      q('Is roasted chana dal the same as pottukadalai or dalia?', 'Yes, when it is roasted, skinless and split. Pottukadalai (Tamil), putnalu (Telugu) and dalia or dalia dal (Gujarat, Maharashtra) are the same product. It is not the broken-wheat dalia.'),
      q('Which flavours can roasted chana be ordered in?', 'Plain and salted are the standard types. Tell us if you want a spiced coating for a private-label pack, with the recipe or a sample.'),
      q('Which HS code is used for roasted chana?', 'Roasting takes it out of heading 0713 for raw dried pulses. It is usually declared as a prepared food under chapter 20, often 2008.19. Customs offices differ, so confirm the code with your broker before shipment.'),
    ],
  },
  // ── Pigeon peas ──
  'whole-toor': {
    overview: [
      'Pigeon pea has many names on import papers: toor, tur, arhar, red gram, gungo pea, gandul and mbaazi. They are all Cajanus cajan. The dried seed is pea-sized and round, with a white, red-brown or mottled coat, and Indian mills hull it into yellow toor dal.',
      'It is a long crop. Seed goes in with the monsoon in June and July and is cut from December to February, so January onward is the time to buy new crop. Dal mills look at grain size and dal yield. Shops in East Africa and the Caribbean look at an even, light colour.',
    ],
    faqs: [
      q('Are pigeon peas and toor dal the same?', 'The same pulse at two stages. Pigeon pea is the whole seed with its skin; toor (arhar) dal is that seed hulled and split.'),
      q('Are pigeon peas the same as gungo peas or gandules?', 'Yes. Gungo peas in Jamaica, gandules in Spanish-speaking countries and mbaazi in East Africa are all Cajanus cajan.'),
      q('Which colour of whole toor is available?', 'White (cream), red and mixed types are traded in India. The coat colour makes no difference to the yellow dal inside, but shops selling it whole usually prefer one even colour.'),
      q('When is India’s pigeon pea harvest?', 'December to February in Maharashtra and Karnataka, the main growing states.'),
    ],
  },
  'split-toor-dal': {
    overview: [
      'Toor dal is sold in two finishes, and markets are loyal to one or the other. Dry or unpolished dal has a natural matt look. Oily toor dal carries a thin coat of edible oil that keeps insects off and gives shine; Gujarati shoppers abroad often ask for it. Put the finish in the first line of your order.',
      'Check three things on the sample: colour (bright yellow, not brown), the share of broken pieces, and other yellow pulses. Khesari dal (Lathyrus sativus) looks close to toor and should be absent. Name it in the contract if your market tests for it.',
    ],
    faqs: [
      q('Is toor dal the same as arhar dal?', 'Yes. Toor, tur, tuvar and arhar dal are regional names for split, skinless pigeon pea.'),
      q('What is oily toor dal?', 'Toor dal coated with a small amount of edible oil after splitting. The oil protects it from insects and gives a shine. It is rinsed off in warm water before cooking.'),
      q('Is toor dal the same as yellow split peas or yellow lentils?', 'No. Toor dal is pigeon pea (Cajanus cajan). Yellow split peas are Pisum sativum. “Yellow lentils” is a loose shop name that can mean either, or moong dal.'),
      q('What moisture and purity should toor dal have?', 'Moisture up to 12% and foreign matter up to 0.5% are typical export terms. Indian food rules set the outer limit at 12% moisture for pulses without skin.'),
    ],
  },
  // ── Moong ──
  'whole-green-moong': {
    overview: [
      'Green moong goes to three kinds of buyer. Sprouters need live seed, so they ask for germination, usually 90% or more, and for low bacterial counts. Dal mills need plump seed that splits cleanly. Packers want a bright, even green. One lot rarely wins on all three, so tell us the use first.',
      'India grows moong in the monsoon, in winter in the south and again in summer, which spreads arrivals over the year. The names to expect on papers are green gram, mung bean and moong; the species is Vigna radiata. A few hard seeds that refuse to soak are normal, and a limit can be agreed.',
    ],
    faqs: [
      q('Is green gram the same as mung bean?', 'Yes. Green gram, mung bean, moong and golden gram are the same pulse, Vigna radiata.'),
      q('Which green moong is right for sprouting?', 'A recent, untreated lot with germination of about 90% or more. Tell us it is for sprouts so that the germination and microbiology tests are arranged for that lot.'),
      q('What is the difference between green gram and black gram?', 'Green gram is moong: green coat, yellow kernel. Black gram is urad: black coat, white kernel, and sticky when ground, which is why it is used for idli and dosa.'),
      q('Can green moong be exported from India freely?', 'Yes. Exports of all pulses from India have been free since November 2017. The moong restrictions in the news concern imports into India.'),
    ],
  },
  'yellow-moong-dal': {
    overview: [
      'Of all the common dals this one is the easiest to sell to new customers. It needs no soaking, cooks in about 20 minutes and has a mild taste. Snack makers buy it too: soaked, fried and salted, it becomes the crisp yellow moong dal sold in small pouches.',
      'The same dal is also called moong mogar, dhuli moong or skinned split mung. Fried-snack makers should ask for bold, unbroken halves with no polish oil. Packers usually want a clean bright yellow with few green flecks of skin.',
    ],
    faqs: [
      q('Is yellow moong dal the same as mung beans?', 'It is mung bean with the green skin removed and the kernel split. Whole green mung beans are a different product on our list.'),
      q('Is moong dal the same as yellow split peas?', 'No. Moong dal is Vigna radiata: small, flat and quick to cook. Yellow split peas are a garden pea and are larger and slower.'),
      q('What is moong mogar?', 'Another trade name for skinless split moong, the same as yellow moong dal.'),
      q('Which moong dal is used for fried snacks?', 'Bold, evenly split, unpolished dal with few broken pieces, because small pieces burn first in the fryer.'),
    ],
  },
  'split-moong': {
    overview: [
      'This page is for buyers who want both kinds of split moong in one order, or who have not yet chosen. Skin-on is moong chilka: green on one side, earthier, and slower to cook. Skinless is yellow moong dal: pale, mild and fast. The seed is the same and so is the customs heading; only the milling differs.',
      'A common first order is one pallet of each. Shops in North Indian neighbourhoods sell more chilka, while general grocers sell more of the yellow dal. Label the two clearly, because “split moong” alone tells a shopper very little.',
    ],
    faqs: [
      q('What is the difference between moong chilka and yellow moong dal?', 'Both are split mung beans. Chilka keeps the green skin; yellow moong dal has it removed.'),
      q('Can one order include skin-on and skinless split moong?', 'Yes. They can be packed in separate bags in the same container with other dals.'),
      q('Which split moong cooks faster?', 'The skinless yellow dal, in about 20 minutes without soaking. Skin-on moong takes longer and is often soaked first.'),
      q('Which moisture limit applies?', 'Up to 12% for the skinless dal under Indian food rules. For skin-on lots we work to the same 12% as our usual export limit.'),
    ],
  },
  'moong-chilka': {
    overview: [
      'Chilka means skin. The bean is split but not washed, so each half carries green on one side and yellow on the other. The skin gives body to the dal and to batters such as cheela. Some skins come loose in handling, and a small share at the bottom of the bag is normal.',
      'Agree that share before you buy. A limit on loose husk, along with broken pieces and foreign matter, prevents most disputes over this dal. Bright green skins are the sign of a recent crop; dull olive ones suggest age or damp storage.',
    ],
    faqs: [
      q('What is moong chilka in English?', 'Split green gram with skin, or split mung beans with husk.'),
      q('Why is there loose skin in moong chilka?', 'The skin is only lightly attached once the bean is split, so some rubs off during bagging and transport. Set a limit in the contract if your pack needs a clean look.'),
      q('Is moong chilka the same as chilkewali moong dal?', 'Yes. Chilka moong, chilkewali moong dal and split green moong are the same product.'),
      q('Which retail packs suit moong chilka?', '500 g to 5 kg pouches for grocers, or 25 kg bags for repacking.'),
    ],
  },
  // ── Urad ──
  'whole-black-urad': {
    overview: [
      'Sabut urad is the bean behind dal makhani, so restaurants and ready-meal makers are its steadiest buyers. They need seed that softens evenly after a night of soaking. Old crop is the usual reason a pot stays grainy. Ask for the crop year and boil a sample.',
      'It is black outside and creamy white inside. In shops it is sometimes sold as “black lentils”, which confuses it with the small French or beluga lentil. The botanical name, Vigna mungo, settles the question on labels and customs papers.',
    ],
    faqs: [
      q('Is urad dal the same as black lentils?', 'In Indian shops, yes: “black lentils” usually means whole urad. Beluga lentils are a different plant, a small true lentil that cooks much faster.'),
      q('What is whole black urad used for?', 'Dal makhani, maa ki dal, mixed dals, and as raw material for mills that hull and split it.'),
      q('What is the difference between black gram and green gram?', 'Black gram (urad) has a white kernel that turns sticky when ground. Green gram (moong) has a yellow kernel and stays light.'),
      q('Is black gram the same as black chana or Bengal gram?', 'No. Black gram is urad (Vigna mungo), also sold as sabut urad, meaning whole. Black chana, or kala chana, is a small brown chickpea; chickpeas are called Bengal gram in trade papers.'),
    ],
  },
  'whole-white-urad': {
    overview: [
      'Whole white urad and urad gota start as the same bean: black gram, skin removed, kernel left whole. In our list the difference is the finish and the buyer. This page is the standard grade for shops and restaurants, plain or lightly polished, in retail packs or 25 kg bags. Urad gota is the bold, size-graded lot that batter and papad factories order.',
      'White urad shows every fault. Specks of black skin, yellow kernels and halves are easy to see through a clear pouch, so set limits for each. A dull white is natural for unpolished kernels and does not mean the lot is old.',
    ],
    faqs: [
      q('Is whole white urad the same as urad gota?', 'The bean is the same. We use “urad gota” for the bold, size-graded lots made for batter and papad factories, and “whole white urad” for the standard grade for shops and kitchens.'),
      q('How much rice is mixed with white urad for idli and dosa?', 'Common home and restaurant recipes use one part urad to three or four parts idli rice.'),
      q('Is white urad a different plant from black urad?', 'No. It is black gram with the black skin removed.'),
      q('Polished or unpolished whole white urad?', 'Both. Polished kernels look brighter in a clear pouch; unpolished ones look chalkier and suit natural-food ranges.'),
    ],
  },
  'urad-dal-split-with-skin': {
    overview: [
      'Black on one face and white on the other, this is urad split without washing off the skin. It gives a darker, thicker dal than the white kind and is the usual choice for langar dal, kali dal and mixed dals. It cooks faster than whole black urad, because the water reaches the kernel at once.',
      'Two things decide quality: how clean the split is, and how much loose husk is in the bag. Limits for both can be written into your order. If you are building a dal range, pair it with whole black urad and dhuli urad, so the shelf shows all three stages of the bean.',
    ],
    faqs: [
      q('What is urad dal chilka?', 'Split black gram with the skin left on. Chilka means skin.'),
      q('What is the difference between urad chilka and dhuli urad?', 'Chilka keeps its black skin and gives a darker, earthier dal. Dhuli is washed white and is used for batter, vada and white dal.'),
      q('Can split urad with skin be used for idli and dosa?', 'It can, after soaking and washing the skins away, but batter makers normally buy the skinless form to save that step.'),
      q('Is split urad with skin good for retail packs?', 'Yes, in 500 g to 5 kg pouches. Ask for low loose husk so the pack looks clean.'),
    ],
  },
  'dhuli-urad-dal': {
    overview: [
      'Dhuli urad dal is split black gram with the skin washed off. It is the base of idli and dosa batter, medu vada and many papads. When the ground dal is whipped it traps air, and that is what makes an idli rise.',
      'That property fades with age and heat. Batter makers should ask for the crop year and test volume on the sample: grind it, leave it overnight and compare it with the lot you use now. Table buyers care more about whiteness and unbroken halves.',
    ],
    faqs: [
      q('What does dhuli urad dal mean?', 'Dhuli means washed: the split dal has had its black skin removed.'),
      q('What matters for batter makers?', 'Clean white colour, even splits, low foreign matter and recent crop, which affects fermentation and yield.'),
      q('Dhuli urad dal or urad gota for idli?', 'Both work. Gota is the whole kernel and usually gives more batter volume; dhuli is split, soaks faster and is the value choice.'),
      q('Is urad dal the same as mash daal?', 'Yes. Mash or maash daal is the usual name in Pakistan; ulundu paruppu is the Tamil name.'),
    ],
  },
  'urad-gota': {
    overview: [
      'Urad gota is black gram with the black skin removed and the kernel left whole. Batter and papad makers buy it for its white colour and binding quality. Because the kernel is unbroken it loses less in washing, and many batter plants find that it gives more volume than split dal from the same crop.',
      'This page covers the bold, size-graded lots made for factories. Name the size you want, the highest share of splits you accept, and polished or unpolished. For everyday retail packs, see whole white urad: the same bean in a standard grade.',
    ],
    faqs: [
      q('What is urad gota?', 'Whole urad dal without its skin, also called white whole urad.'),
      q('How is it different from split urad dal?', 'Gota is the whole kernel; dhuli urad dal is split into two halves. Both are skinless.'),
      q('Which urad is best for papad?', 'Papad makers use gota, mogar or ready-milled urad flour. What they check is whiteness, stickiness of the dough and freedom from black specks.'),
      q('What share of split kernels is normal in gota?', 'A few percent, because some kernels break in hulling. Batter plants usually set a maximum in the contract; send us yours with the enquiry.'),
    ],
  },
  'urad-mogar': {
    overview: [
      'Mogar is a milling term. In urad it means the skinless split dal, usually with smaller or mixed pieces, sold to factories that will grind it anyway. You pay for the starch and protein, not for the look. Papad makers, namkeen makers and batter plants are the usual buyers.',
      'Since the lot will be ground, check different things: black specks, sand and stone, colour of the flour and how the dough stretches. The size of the pieces matters only if your line fries or packs them whole. If you would rather skip the milling, we also list urad flour.',
    ],
    faqs: [
      q('What is the difference between urad mogar and dhuli urad dal?', 'Both are skinless split urad. Dhuli is graded as full halves for the table; mogar allows smaller pieces and is priced for milling.'),
      q('What does mogar mean in pulses?', 'Skinless split pulse. The word is used for both urad mogar and moong mogar.'),
      q('Can urad mogar be used for dosa batter?', 'Yes. It soaks quickly and grinds smooth. Restaurants that want the most volume usually prefer urad gota.'),
      q('Do you supply urad mogar already milled?', 'Yes. See urad flour, milled for papad, vada and instant batter mixes.'),
    ],
  },
  // ── Lentils ──
  'whole-masoor': {
    overview: [
      'Whole masoor is the brown lentil of India: a thin grey-brown coat over an orange kernel. It holds its shape in soups, salads and mujaddara, where a split red lentil would dissolve. Indian seed is smaller than the large green lentils of Canada, so say “small brown” or give a size if your packs need it.',
      'Lentils are a winter crop, harvested around March and April in Madhya Pradesh and Uttar Pradesh. Fresh lots are tan with a slight sheen. The coat darkens with age, so an even light brown is a fair sign of new crop.',
    ],
    faqs: [
      q('Is whole masoor the same as brown lentils?', 'Yes. Sabut masoor is the small brown lentil, Lens culinaris, with its skin on.'),
      q('Are brown lentils and red lentils the same plant?', 'Yes, in Indian masoor. Remove the brown skin and the kernel is orange-red: sold whole as football lentils, or split as masoor dal.'),
      q('Does whole masoor need soaking?', 'Not strictly. It cooks in roughly 30 minutes, and less after a short soak.'),
      q('Which size is Indian whole masoor?', 'Mostly small seed, around 3–5 mm. Bold and small types are both grown, so send the size your market expects.'),
    ],
  },
  'red-lentils': {
    overview: [
      'Football lentil is the trade name to know. Hulled but not split, the kernel looks like a tiny orange ball, and Middle Eastern and Turkish buyers ask for it by that word. It cooks slightly slower than split red lentils and keeps some texture in soup.',
      'The kernel splits easily, so every lot holds some halves. Agree a maximum, along with moisture and unhulled brown grains. Colour should be a clear orange-red; pale or dull kernels point to old stock or poor storage.',
    ],
    faqs: [
      q('What are football lentils?', 'Red lentils with the brown skin removed but the kernel left whole, so they look like small balls. In India they are called masoor malka.'),
      q('What is the difference between football and split red lentils?', 'Football lentils are whole; split red lentils are the two halves. Split ones cook faster and turn to a smooth purée.'),
      q('Are red lentils the same as masoor dal?', 'Yes. Masoor dal is the Indian name for red lentils, whole (malka) or split.'),
      q('Is there a limit for split grains in football lentils?', 'It is agreed in the contract, because some kernels always split in hulling. Send your maximum with the enquiry.'),
    ],
  },
  'split-red-lentils': {
    overview: [
      'If a store sells only one dal, it is probably this one. Split red lentils cook in about 15 minutes without soaking and turn from orange to yellow in the pot. Soup makers and baby-food brands like them because they fall into a smooth purée with no skins to strain out.',
      'Some markets want a shine, others want none. Unpolished lentils look dusty and natural. Water- or oil-polished ones look bright. Say which you want, and check whether your country allows any added oil or colour in pulses. Write “no added colour” into the contract if you need it.',
    ],
    faqs: [
      q('Is masoor dal the same as red lentils?', 'Yes. Split masoor dal is split red lentils: the brown skin is removed and the orange kernel is split in two.'),
      q('Why do red lentils turn yellow when cooked?', 'The orange pigment fades with heat. It is normal and not a sign of poor quality.'),
      q('Is masoor dal the same as toor dal?', 'No. Masoor is a lentil: orange, small and very quick. Toor is pigeon pea: yellow, larger and slower to cook.'),
      q('Can red lentils be milled into flour or used for pasta?', 'Yes. Split red lentils are the raw material for red lentil flour and lentil pasta. Millers usually set tighter limits for stones and other grains.'),
    ],
  },
  // ── Peas and beans ──
  'green-peas': {
    overview: [
      'Dried green peas are the raw material for fried and coated pea snacks, for matar curry and for mushy peas. Depth of green is what buyers pay for. Peas dried in strong sun bleach to yellow at the edges, so set a limit on bleached and wrinkled grains.',
      'Snack makers should test before they buy: soak a sample overnight and count the peas that stay hard. Those are the ones that break teeth and bring back complaints. For frozen or canned peas you need a different supply chain; we ship the dry pulse.',
    ],
    faqs: [
      q('What is the difference between green peas and yellow or white peas?', 'The same species, Pisum sativum, in different types. Green peas keep a green kernel and suit snacks and curry; white (yellow) peas have a cream coat and suit ragda, usal and split peas.'),
      q('Are these frozen green peas?', 'No. They are whole dried peas in bags, with a shelf life measured in months at room temperature.'),
      q('Can dried green peas be used for snacks?', 'Yes. Fried, roasted and masala-coated peas are a main use. Ask for low bleached and hard grains.'),
      q('Do you supply split green peas?', 'Tell us the quantity. Whole peas are our standard listing, and split green peas can be quoted to order.'),
    ],
  },
  'white-peas': {
    overview: [
      'In the export trade the same pea is called yellow pea. The coat is cream to pale yellow and the kernel is yellow, so “white” in Mumbai and “yellow” in Canada describe one product. India’s customs tariff also calls it yellow peas. Put both names on your order to avoid a wrong shipment.',
      'Street-food suppliers buy it for ragda and ghugni because it cooks soft yet keeps some shape. Split, it is a cheaper dal that is sometimes passed off as chana or toor. That is a reason to buy by botanical name and to test, if you sell those dals too.',
    ],
    faqs: [
      q('Are white peas the same as yellow peas?', 'Yes. Safed vatana, white peas and yellow peas are the same dry pea, Pisum sativum with a cream coat and yellow kernel.'),
      q('Is yellow pea the same as chana dal?', 'No. Chana dal is chickpea. Split yellow peas look similar but cook softer and cost less.'),
      q('What are white peas used for?', 'Ragda pattice, usal, ghugni, roasted snacks, split peas and pea flour.'),
      q('Which moisture suits dried white peas?', 'Up to 12% is our usual export limit; Indian food rules allow whole pulses up to 14%.'),
    ],
  },
  'red-kidney-beans': {
    overview: [
      'Red kidney beans, or rajma, are sold by type, including Chitra, Jammu and dark red. Size and colour differ between types, so name the type in your enquiry. Chitra is speckled pink and cream and cooks creamy. Jammu rajma is small and deep red with a stronger taste. The large dark red bean is the one canners know.',
      'Kidney beans must be boiled hard before they are eaten. Raw or undercooked beans contain a natural lectin, and the usual kitchen rule is to soak them, discard the water and boil for at least 10 minutes. Many importers print this on the pack, and we can add it to your label.',
    ],
    faqs: [
      q('What is rajma called in English?', 'Rajma is the Hindi name for kidney beans.'),
      q('Which type should I choose?', 'Dark red types suit canning and retail where colour matters; speckled Chitra is popular in North Indian cooking. Ask for a sample of each.'),
      q('Is Chitra rajma the same as pinto beans?', 'They look alike, but they are sold as different types. Chitra is an Indian speckled kidney bean, more pink and more oval than the US pinto.'),
      q('What size are red kidney beans?', 'Large types run to roughly 200–220 beans per 100 g and small Jammu types well above that. We confirm the count on the sample.'),
      q('Do red kidney beans need special cooking advice on the label?', 'Yes, it is good practice: soak, discard the water, then boil hard for at least 10 minutes. The boil destroys the natural lectin in the raw bean.'),
    ],
  },
  'black-kidney-beans': {
    overview: [
      'Black beans on a Mexican, Brazilian or Caribbean table are this bean: Phaseolus vulgaris with a black coat and a cream inside. It is not black gram, although both are called “black beans” in some shops. If you sell to both communities, print the botanical name.',
      'A black coat should be even and slightly dull. Purple or brown beans in the lot suggest mixed varieties or sun fading. Canners add their own tests for splitting and for colour loss in brine, so ask for a sample large enough to run a trial batch.',
    ],
    faqs: [
      q('Are black kidney beans the same as black beans or turtle beans?', 'Yes, in the food trade. Black turtle beans are the small black type of common bean, Phaseolus vulgaris.'),
      q('Are black beans and urad the same?', 'No. Urad is Vigna mungo: much smaller, with a white kernel, used for dal makhani and idli batter.'),
      q('How should black beans be cooked?', 'Soak, discard the water and boil hard for at least 10 minutes before simmering, as with all kidney beans.'),
      q('Which grade do canners ask for?', 'Even size, very few splits, low moisture variation and a colour that holds in brine. A trial batch from the sample is the best check.'),
    ],
  },
  'black-eyed-beans': {
    overview: [
      'Lobia, chawli, black-eyed peas and cowpeas are one crop, Vigna unguiculata. West African buyers want it for akara and moin-moin, where the skin is washed off, so a loose, thin skin is a plus. Indian and American buyers cook it whole and prefer a firm one. Tell us the dish and we choose the lot.',
      'Weevils are the main risk. This pulse is attacked faster than most, so we recommend fumigation before stuffing, a dry container and a quick sale at the other end. Ask for the fumigation certificate with your documents.',
    ],
    faqs: [
      q('Are black-eyed beans and black-eyed peas the same?', 'Yes. Black-eyed peas is the American name, black-eyed beans the British one and lobia the Hindi one. All are a type of cowpea.'),
      q('Is lobia the same as rajma?', 'No. Rajma is red kidney bean, larger and red. Lobia is a smaller cream bean with a black spot.'),
      q('Can black-eyed beans be used for akara and moin-moin?', 'Yes. Ask for a lot whose skin comes off easily after soaking, and test it on the sample.'),
      q('How are black-eyed beans protected from weevils?', 'By fumigation before loading, dry bags and a dry container. A fumigation certificate is issued where the destination needs it.'),
    ],
  },
  'adzuki-beans': {
    overview: [
      'Japanese, Korean and Chinese kitchens turn this small red bean into sweet paste, known as anko, pat or dousha. Paste makers care about skin colour, bean size and how evenly the lot softens. Even a few hard beans show up as grit. Send us your paste-test limits with the enquiry.',
      'India is a small grower of adzuki, chiefly in the Himalayan hills. We source against a firm order instead of promising stock. The bean is often mixed up with small red cowpea (red chori), so the contract should carry the name Vigna angularis.',
    ],
    faqs: [
      q('What are adzuki beans called in India?', 'Usually red chori or lal chori, though that name is also used for a small red cowpea. Use Vigna angularis on the contract to be sure.'),
      q('Are adzuki beans the same as red kidney beans?', 'No. Adzuki are about the size of a moong bean and slightly sweet. Kidney beans are several times larger and must be boiled hard.'),
      q('Are aduki, azuki and adzuki the same?', 'Yes, three spellings of the same Japanese word.'),
      q('What do bean-paste makers check?', 'Even red colour, bean size, moisture, and the share of hard beans that do not soften.'),
    ],
  },
  'broad-beans': {
    overview: [
      'Dried broad beans are the base of ful medames and of Egyptian falafel. Small whole beans go to ful; large ones are hulled and split for falafel, snacks and stews. State the size and whether you want them whole or split, since a breakfast stall in Cairo and a snack fryer need different beans.',
      'Look at the colour first. A fresh bean is light buff to pale green and darkens to brown in store. India grows this winter crop on a modest scale, mainly in the north and east, so plan the order around the harvest and expect smaller lots than for chickpeas.',
    ],
    faqs: [
      q('Are broad beans and fava beans the same?', 'Yes. Broad bean is the British name, fava the American one and ful (foul) the Arabic one, for Vicia faba.'),
      q('Which broad beans are used for ful medames?', 'Small, whole, light-coloured beans that soften without losing the skin.'),
      q('Is falafel made from fava beans or chickpeas?', 'Egyptian falafel (ta’amiya) uses split fava beans. Levantine falafel uses chickpeas, or a mix of the two.'),
      q('Is there a health warning for fava beans?', 'People with G6PD deficiency should not eat them. Many importers print an advice line on the pack, and we can add yours.'),
    ],
  },
  'field-beans': {
    overview: [
      'Val, avarekalu, mochai and sem are Indian names for the hyacinth or lablab bean. Gujarati and Maharashtrian buyers want the small cream or brown val, whole for sprouting or split as val dal. Karnataka and Tamil buyers know the larger avarekalu and mochai. Name the region your customers come from and we match the bean.',
      'The coat is slightly bitter, so cooks soak and peel it. Split val saves that work and sells better in general stores. Do not confuse it with the European “field bean”, which is a small fava bean grown for feed.',
    ],
    faqs: [
      q('What is val dal in English?', 'Split hyacinth beans, also called lablab or field beans (Lablab purpureus).'),
      q('Is val the same as broad beans?', 'No. Broad beans are Vicia faba. Val is Lablab purpureus, an Indian bean with a white ridge along the seed.'),
      q('Do you supply val whole and split?', 'Yes, both. Whole val is soaked, sprouted and peeled; split val dal is ready to cook.'),
      q('Is surti papdi lilva the same bean?', 'Lilva are the green, fresh seeds of the same plant. We ship the dried bean.'),
    ],
  },
  'moth-beans': {
    overview: [
      'Rajasthan’s desert farms grow most of India’s moth beans, a crop that survives where little else will. It is a small, brown, slightly oblong bean and the one behind misal pav and Bikaneri bhujia. Bhujia makers buy it as raw material for moth flour, and sprout sellers buy it because it germinates within a day or two.',
      'Sandy soil means sand in the lot. Ask for destoned, machine-cleaned grain and set the mineral matter in the contract; Indian food rules cap it at 0.25%. For sprouting, ask for recent, untreated seed and a germination figure.',
    ],
    faqs: [
      q('Is moth bean the same as matki?', 'Yes. Matki is the Marathi name and moth the Hindi one, for Vigna aconitifolia.'),
      q('Is moth bean the same as horse gram?', 'No. Horse gram (kulthi) is flat, harder and from South India. Moth is smaller, softer and sprouts much faster.'),
      q('Which pulse is used for Bikaneri bhujia?', 'Moth flour, usually with some besan and spices.'),
      q('What should sprout sellers ask for?', 'Recent, untreated seed, destoned, with a germination test and a microbiology report for the lot.'),
    ],
  },
  'horse-gram': {
    overview: [
      'Kulthi, kollu, hurali, ulavalu, muthira: every South Indian language has a word for horse gram, and packs sell better with the right one. The seed is flat, hard and brown to reddish. Cooks boil it for rasam, ulavacharu and soup, and health-food brands sell it whole, sprouted or as flour.',
      'It grows on poor, dry land after the monsoon, so soil and small stones travel with it. Destoning matters more than colour. Tell us if it is for people or for animals, because the cleaning and the papers are different.',
    ],
    faqs: [
      q('What is horse gram called in Indian languages?', 'Kulthi in Hindi, kollu in Tamil, ulavalu in Telugu, hurali in Kannada and muthira in Malayalam.'),
      q('Is horse gram a lentil?', 'Not botanically. It is a separate pulse, Macrotyloma uniflorum, closer to beans.'),
      q('Can you supply horse gram flour?', 'It can be milled to order. Send the mesh and quantity with your enquiry.'),
      q('Why does horse gram need destoning?', 'The plant grows low on dry, stony soil and is threshed close to the ground. A destoner and a Sortex pass remove what the harvest brings in.'),
    ],
  },
};
