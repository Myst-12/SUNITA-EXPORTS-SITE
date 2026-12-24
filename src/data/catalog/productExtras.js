// Extra write-up for products that Google already shows for many searches but ranks low (Search Console,
// Sep–Dec 2026), and short answers to the questions people search about a product ("what does BPT mean in BPT
// rice", "is byadgi chilli spicy"). `overview` paragraphs are added after the product's introduction; `faqs`
// come first in its FAQ list. Trade facts and typical values only: no capacity, price or health claims.
import { RICE_EXTRAS } from './productExtrasRice.js';
import { PULSE_EXTRAS } from './productExtrasPulses.js';
import { FLOUR_EXTRAS } from './productExtrasFlours.js';
import { VEGETABLE_EXTRAS } from './productExtrasVegetables.js';
import { SEED_EXTRAS } from './productExtrasSeeds.js';
import { HERB_EXTRAS } from './productExtrasHerbs.js';
import { BEVERAGE_EXTRAS } from './productExtrasBeverages.js';
import { FEED_EXTRAS } from './productExtrasFeed.js';
import { FMCG_EXTRAS } from './productExtrasFmcg.js';

const q = (question, answer) => ({ question, answer });

export const PRODUCT_EXTRAS = {
  ...RICE_EXTRAS,
  ...PULSE_EXTRAS,
  ...FLOUR_EXTRAS,
  ...VEGETABLE_EXTRAS,
  ...SEED_EXTRAS,
  ...HERB_EXTRAS,
  ...BEVERAGE_EXTRAS,
  ...FEED_EXTRAS,
  ...FMCG_EXTRAS,
  'black-salt': {
    overview: [
      'Kala namak is India\u2019s fired black salt: rock salt heated in a sealed kiln with harad seed until part of its sulphate becomes sulphide, which gives the sulphurous smell, the dark lump and the pink-grey powder. It is the salt in chaat masala, jaljeera and most Indian street food.',
      'Outside India it sells for another reason: that same sulphur note tastes of egg, so vegan kitchens use it in tofu scramble and eggless mayonnaise. We supply it as lumps, granules or powder, in bulk bags and retail packs.',
    ],
    faqs: [
      q('Why does black salt smell of eggs?', 'Firing with harad and other reducing material converts part of the sodium sulphate in the rock salt into sulphide compounds. Those are what you smell, and they are why vegan cooks use kala namak where a recipe wants the taste of egg.'),
      q('Is black salt iodised?', 'No. Indian law requires iodisation for common white salt sold for direct human consumption, but traditional salts — rock, black and pink salt — are exempt. Iodised lots are made to order where your market requires iodine.'),
      q('What purity does it carry?', 'Minimum 96% sodium chloride on a dry basis, which is the floor Indian enforcement works to for the raw salt, with moisture under 1% and insoluble matter under 1%. The analysis goes on the certificate for each lot.'),
      q('Lumps or powder?', 'Lumps keep the aroma longest and are ground by the buyer; granules and powder are ready to blend. Powder cakes in a humid market, so it ships in a moisture-proof liner.'),
      q('Is it the same as Himalayan pink salt?', 'No. Pink salt is mined and sold as it comes out of the ground. Kala namak is fired in a kiln, which is what makes it dark and sulphurous. Both are exempt from India\u2019s iodisation rule.'),
    ],
  },
  'rock-salt': {
    overview: [
      'Sendha namak is food-grade rock salt: crystal salt cut from a salt deposit rather than evaporated from the sea, sold as crystals, granules or powder. In India it is the fasting salt, eaten on vrat days when common salt is set aside.',
      'It is also bought as a coarse cooking and finishing salt, and for salt blocks and grinders. Because it is mined rather than made, the mine decides the colour, which runs from clear to pink, and the colour is not a measure of purity.',
    ],
    faqs: [
      q('Where does the rock salt come from?', 'It is mined, not made, and India\u2019s own rock-salt mining is small, so much of the sendha namak in the trade is mined elsewhere and packed here. We name the origin of the lot before you order and it goes on the certificate of origin.'),
      q('Is rock salt iodised?', 'No. Traditional salts are exempt from the iodisation India requires for common white salt. Iodised lots are made to order.'),
      q('Is pink salt the same thing?', 'Pink Himalayan salt is rock salt whose colour comes from traces of iron. It is the same product class; the colour is a grade, not a purity figure, and we quote the sodium chloride separately.'),
      q('What sizes are available?', 'Crystal lumps for grinders and salt blocks, granules for the table, and powder for blending, to the mesh in your contract.'),
    ],
  },
  // ── Highest-impression product page on the site (about 1,000 impressions in 3 months) ──
  'guar-gum': {
    overview: [
      'Guar gum is the milled endosperm of the guar bean (Cyamopsis tetragonoloba), a drought-hardy crop grown mainly in western Rajasthan, with smaller areas in Gujarat and Haryana. India grows about four-fifths of the world’s guar, so most guar gum traded internationally starts here. The seed is dehusked and split, the germ is removed, and the refined splits are hydrated, flaked and ground into powder.',
      'Grades follow the use. Food-grade guar gum (E412) thickens and stabilises dairy, ice cream, sauces, bakery and pet food, and is bought by viscosity, mesh, protein and microbiology. Pharmaceutical buyers add tighter limits on heavy metals and microbes. Industrial grades go to textile printing, paper, mining and oil-well fracturing, where hydration speed and final viscosity matter most. We supply splits and powder to the grade, mesh and viscosity you specify, with a certificate of analysis for each lot.',
    ],
    faqs: [
      q('What viscosity of guar gum should I buy?', 'It depends on the use. Food grades are commonly 3,500–5,500 cps (1% solution, Brookfield viscometer); higher-viscosity grades are used where less gum must do the same thickening. Tell us your application and test method and we quote the matching grade.'),
      q('What is the difference between guar splits and guar gum powder?', 'Splits are the refined endosperm halves left after dehusking and removing the germ. They are the raw material for powder: processors buy splits to mill themselves, while food and industrial users buy ready-milled powder.'),
      q('Is guar gum the same as E412?', 'Yes. Food-grade guar gum carries the additive number E412 in the EU and is a permitted thickener in the USA and most other markets. We send the specification and documents your importer needs.'),
      q('What extra papers does guar gum need for the EU?', 'Lots for human or animal consumption need a health certificate from SHEFEXIL and an original pentachlorophenol test report showing not more than 0.01 mg/kg, from an Indian laboratory approved for it. This has applied since 2017, and we send both with the shipment.'),
      q('Is guar gum gluten free?', 'Guar is a legume and contains no gluten by nature. If your label says gluten-free, ask us for a test on the lot, because the claim depends on the whole supply chain and not only on the plant.'),
      q('What is guar korma?', 'The protein-rich meal left after the gum is taken out, sold as a feed ingredient. It is a separate line from the gum; ask for it by name and we quote it alongside.'),
    ],
  },
  'green-tea-extract': {
    overview: [
      'The extract is made from green tea leaves by water or ethanol extraction, then concentrated and spray-dried into a powder standardised to its active compounds: total polyphenols, catechins, EGCG (epigallocatechin gallate) and caffeine. India is the world’s second-largest tea producer, which gives extract makers a steady supply of leaf.',
      'Buyers choose by marker and level: total polyphenols from about 50% up to 98%, EGCG grades such as 40%, 50% and 90%+, and regular or low-caffeine versions. Supplement and functional-beverage makers also specify solvent residues, heavy metals, pesticide residues and microbiology. We source to your specification and send the certificate of analysis for the lot before shipment.',
    ],
    faqs: [
      q('Which green tea extract grade should I buy?', 'Food and beverage makers often use about 50% polyphenols; supplement makers usually specify 95–98% polyphenols or a named EGCG level. Tell us the claim on your label and we suggest the grade.'),
      q('Can you supply low-caffeine green tea extract?', 'Yes, we can source low-caffeine (decaffeinated) grades. State the maximum caffeine your product allows when you ask for a quote.'),
      q('How is the marker content tested?', 'Each lot comes with a certificate of analysis showing the polyphenol or EGCG assay (by UV or HPLC, as specified), plus moisture, heavy metals and microbiology. Third-party testing can be arranged on request.'),
      q('What does the EU rule on EGCG mean for my product?', 'Food supplements that give 800 mg or more EGCG a day must carry a warning, and they are not for pregnant or breastfeeding women or for under-18s (Regulation (EU) 2022/2340). Work out the figure from your serving size before you choose a grade; we can supply a lower-EGCG grade instead.'),
      q('Can green tea extract be used in drinks?', 'Yes, at the lower polyphenol grades, which dissolve more cleanly and taste less bitter. High-EGCG grades are astringent and are normally capsuled.'),
    ],
  },
  'fenugreek-powder': {
    overview: [
      'India is the world’s largest fenugreek producer, with most of the crop from Rajasthan, Madhya Pradesh and Gujarat, harvested from February to April. For powder, the seed is cleaned, dried and ground to the mesh you specify; steam sterilisation is available where low microbial counts are needed. Bulk powder ships in lined 25 kg bags, with retail and private-label packs on request.',
    ],
    faqs: [
      q('Is fenugreek powder the same as methi powder?', 'Yes. Methi is the Hindi name for fenugreek, and methi powder is ground fenugreek seed. Kasuri methi is different: it is the dried leaf, not the seed.'),
      q('What mesh fenugreek powder do you supply?', 'Usually 40–80 mesh for curry powder and seasoning makers, and finer or coarser grinds to your specification.'),
      q('When is new-crop fenugreek available?', 'The Indian crop is harvested from February to April, so new-crop seed and powder are usually available from March.'),
    ],
  },
  'green-coffee-beans': {
    overview: [
      'Karnataka grows about 70% of India’s coffee, mostly in Chikmagalur, Kodagu (Coorg) and Hassan, and Kerala’s Wayanad is the main Robusta belt. Washed Arabica is sold as Plantation grades and natural Arabica as Cherry grades; Robusta comes as Parchment (washed) and Cherry (natural). Monsooned Malabar, a speciality with a heavy body and low acidity, is made by exposing natural coffee to monsoon winds on the west coast. The main harvest runs from November to March.',
    ],
    faqs: [
      q('What do AA, A, AB and PB mean in Indian coffee?', 'They are size grades, sorted on screens. AA is the largest flat bean and A the next size; B and C are smaller. AB is a mix of A and B sizes, and PB is peaberry, a single round bean from a cherry that grew one seed instead of two.'),
      q('What is Monsooned Malabar coffee?', 'Natural Arabica or Robusta stored in open coastal warehouses during the monsoon for about 12–16 weeks. The beans swell, turn pale gold and lose acidity, giving a mellow, heavy-bodied cup.'),
      q('Do you send coffee samples before shipment?', 'Yes. We send pre-shipment samples for cupping, and the lot ships once you approve it.'),
      q('Is there a composition standard for green coffee in India?', 'Not for the green bean. FSSAI clause 2.10.2 defines green, raw or unroasted coffee as the dried seed with the husk removed, and sets analytical limits only once the coffee is roasted or made soluble. Green coffee therefore ships against the contract specification: moisture, screen, defect count and cup.'),
      q('Do I need a licence to import Indian green coffee?', 'The export side is licensed, not the import side. Indian exporters register with the Coffee Board of India, which issues the registration-cum-membership certificate covering the types and grades they may ship; your own import rules depend on your country.'),
      q('At what moisture is green coffee shipped?', 'Usually 10% to 12.5%. Drier coffee risks brittle beans and flat cups; wetter coffee risks mould in a long voyage, so the figure is fixed in the contract and checked before loading.'),
    ],
  },
  'tea-masala': {
    overview: [
      'Each spice is cleaned and ground before blending, so the proportions stay the same from batch to batch. Buyers specify the recipe or flavour profile, mesh, moisture and microbiology; steam sterilisation is available where low microbial counts are needed. It goes into masala chai premixes, tea bags, café syrups and retail spice packs, in lined bulk bags or cartons, or retail jars and pouches under your brand.',
    ],
    faqs: [
      q('What is tea masala made of?', 'Usually ginger, green cardamom, cinnamon, cloves and black pepper. Some recipes add nutmeg, fennel or star anise.'),
      q('Can you make tea masala to my recipe?', 'Yes. Send your recipe or a sample; we match it and send a trial batch for approval before production.'),
    ],
  },
  'ginger-extract': {
    overview: [
      'Ginger oleoresin is the concentrated flavour of dried ginger: a dark, viscous extract that carries both the aroma (volatile oil) and the pungency (gingerols and shogaols). Ginger extract powder is standardised to gingerols on a carrier for supplements and functional drinks. India’s dry ginger comes mainly from Kerala and the North-East, and Kerala is a centre of the world’s spice oleoresin industry.',
      'Flavour houses, beverage makers and meat and bakery processors specify volatile-oil content, pungent principles and residual solvents within their market’s limits. Supplement makers usually specify gingerols, commonly 5%, on a powder carrier. We quote to your specification, with a certificate of analysis for each lot.',
    ],
    faqs: [
      q('What is the difference between ginger oleoresin and ginger oil?', 'Ginger oil is steam-distilled and carries the aroma without the bite. Oleoresin contains both the volatile oil and the pungent gingerols, so it gives the taste as well as the smell of ginger.'),
      q('What gingerol level is available?', 'Powder extracts are commonly standardised to 5% gingerols. Other levels, and oleoresin to your volatile-oil and pungency specification, are quoted on request.'),
      q('What carrier is the powder on?', 'Usually maltodextrin, and the share is stated on the certificate of analysis. Ask for the carrier and its percentage on your specification, because they change the assay and the flow.'),
      q('Which ginger goes into the extract?', 'Dried Indian ginger, mainly from Kerala and the North-East. We name the origin on the offer, and dry ginger and ginger powder are separate lines you can order alongside.'),
    ],
  },
  'byadgi-chilli': {
    overview: [
      'There are two main types. Dabbi is short, plump and heavily wrinkled, with the deepest colour and the least heat; Kaddi is longer and thinner. Byadgi is also sold crushed and as powder, and is a common lower-cost alternative to Kashmiri chilli where a masala needs colour without heat.',
    ],
    faqs: [
      q('Is Byadagi chilli the same as Byadgi?', 'Yes. Byadgi, Byadagi and Bedgi are spellings of the same Karnataka chilli, named after the town of Byadgi in Haveri district.'),
      q('Is Byadgi chilli spicy?', 'Only mildly. Byadgi is bought for colour, with pungency typically around 8,000–15,000 SHU, far milder than hot chillies such as Guntur Teja.'),
      q('What is the difference between Byadgi Dabbi and Kaddi?', 'Dabbi is short, plump and wrinkled with the deepest red colour and lowest heat. Kaddi is longer and thinner, a little hotter and lower in colour. Tell us your colour and heat targets and we offer the right type.'),
    ],
  },

  'dry-ginger-powder': {
    overview: ["Dry ginger powder is milled from dried ginger rhizomes, known as sonth in India. Kerala and the north-eastern states are important growing areas."],
    faqs: [q("Is dry ginger powder the same as sonth?", "Yes. Sonth or saunth is the Hindi name for dried ginger."), q("What do importers check?", "Volatile oil, moisture, total ash, mesh size and microbiology. Steam sterilisation can be requested where low counts are needed.")],
  },
  'black-pepper': {
    overview: ["Indian black pepper is grown mainly in Kerala and Karnataka. Bulk lots are traded by density in grams per litre, and by berry size for Tellicherry grades."],
    faqs: [q("What is the difference between Malabar and Tellicherry pepper?", "Malabar is the general grade of pepper from the Malabar coast; Tellicherry is the selection of larger berries."), q("What does 550 g/l mean?", "It is the bulk density: one litre of the pepper weighs 550 grams. Higher density generally means fuller, heavier berries.")],
  },
  'reetha-soapnut': {
    overview: ["Soapnut shells contain saponins that lather in water, which is why they are used in shampoos and laundry products."],
    faqs: [q("Is reetha the same as soapnut?", "Yes. Reetha or aritha is the Indian name for soapnut (Sapindus)."), q("Should I buy whole, deseeded or powder?", "Processors usually prefer deseeded shells or powder, as the saponins are in the shell; whole fruit suits retail packing."), q("Why does reetha stop lathering?", "Old or damp shells lose strength, and seeds in the lot add weight but no lather. Shake a few pieces in warm water: good shells foam within a minute."), q("What is the difference between reetha and shikakai?", "Reetha is a fruit shell and lathers strongly. Shikakai is a pod, lathers less and is milder. Hair-wash makers often blend both with amla."), q("Which soapnut species do you supply?", "Sapindus mukorossi, the larger North Indian fruit. South Indian soapnut is Sapindus trifoliatus, with smaller fruit in groups of three. Tell us if you need that one."), q("Is reetha safe to eat?", "No. It is for washing and cosmetic use only. Mark retail packs as not for food and keep the powder out of eyes.")],
  },
  'red-chilli-flakes': {
    faqs: [q("Is crushed red pepper the same as red chilli flakes?", "Yes. Crushed red pepper is the name used mainly in the USA for dried red chillies crushed into flakes. Tell us the heat (SHU), colour and particle size you need, and whether you want seeds in or out.")],
  },
  'cut-turmeric': {
    overview: ["Cut turmeric is dried turmeric sliced or cut into small pieces, which saves a crushing step for extractors, grinders and tea blenders. It is sold as slices, as cut and sifted (C&S) and as tea-bag cut (TBC)."],
    faqs: [q("Why buy cut turmeric instead of fingers?", "It is ready for tea bags, extraction or grinding, and pieces are easier to dose."), q("What should I specify?", "Curcumin level, cut size, moisture and whether you need sorting or sterilisation."), q("Do you supply turmeric slices in bulk for wholesale?", "Yes. Turmeric slices are packed in 25 kg PP or multi-wall paper bags with an inner liner, or 10–20 kg cartons, from 1 MT or as part of a mixed container."), q("Do you supply C&S and TBC turmeric?", "Yes, both. Cut and sifted (C&S, also written C/S) is turmeric cut to a size range with the dust sieved out. Tea-bag cut (TBC) is cut finer, to flow into tea bags. Send the sieve range you need and we quote on it."), q("Is organic turmeric C&S or TBC available?", "Yes. Slices, C&S and TBC can be supplied from conventional, IPM or certified organic lots. Organic lots ship with their organic certificates.")],
  },
  'jaggery-powder': {
    overview: ["Jaggery powder is made from sugarcane juice boiled down without separating the molasses, then granulated and sieved."],
    faqs: [
      q('What are the legal limits for jaggery in India?', 'FSSAI clause 2.8.4(2) covers cane jaggery or cane gur. On dry weight it requires moisture of not more than 7.0%, sucrose of not less than 70.0%, total sugars of not less than 90.0%, reducing sugars between 5.5% and 20.0%, sulphated ash of not more than 4.0%, acid-insoluble ash of not more than 0.5% and extraneous plus water-insoluble matter of not more than 2.0%. Added colour is not permitted, and sodium bicarbonate used to clarify the juice must be food grade.'),
      q('What granule size is jaggery powder supplied in?', 'Free-flowing granules for retail and dry mixes, or a fine powder where it has to dissolve fast or blend into a dough. Tell us the mesh and we sieve to it.'),
      q('Does jaggery powder dissolve in cold water?', 'Slowly, and never completely: it is unrefined, so a little insoluble matter stays behind — FSSAI allows up to 2.0%. In hot water or milk it dissolves in under a minute.'),
      q("How is jaggery powder different from brown sugar?", "Jaggery is unrefined cane juice solids; most brown sugar is refined sugar with molasses added back."), q("How should it be packed for export?", "In moisture-proof liners, because jaggery absorbs moisture and can cake in humid conditions.")],
  },
  'date-palm-jaggery': {
    overview: ["Date-palm jaggery, called nolen gur or khejur gur in Bengali, is made from date-palm sap tapped in the winter months."],
    faqs: [
      q('Which standard covers date palm jaggery?', 'FSSAI clause 2.8.4(1), the clause for gur made from palmyra, date or coconut palm sap. On dry weight it requires total sugars as invert sugar of not less than 90% with sucrose of not less than 60%, water-insoluble extraneous matter of not more than 2%, total ash of not more than 6% and acid-insoluble ash of not more than 0.5%, with moisture of not more than 10% for anything that is not liquid or semi-liquid.'),
      q('What forms does nolen gur come in?', 'Blocks and patali discs set in moulds, and the liquid form, jhola gur, filled into jars. The liquid is the one Bengali sweet makers buy for sandesh and rosogolla.'),
      q('Why is date palm jaggery only made in winter?', 'Because the date palm is tapped in the cold months, roughly November to February. The sap runs sweetest then and ferments fastest in warm weather, so the whole crop is boiled within hours of collection and the season is short.'),
      q("Is date palm jaggery the same as cane jaggery?", "No. It comes from date-palm sap and has its own aroma."), q("When is it available?", "The sap is tapped in winter, so fresh supply is seasonal. Enquire ahead.")],
  },
  'fennel-powder': {
    overview: ["Fennel powder is ground saunf. Green, evenly sized seed gives the best colour and aroma."],
    faqs: [q("Is fennel powder the same as saunf powder?", "Yes. Saunf is the Hindi name for fennel."), q("Can fennel powder be confused with aniseed?", "They taste similar but are different plants. State fennel (Foeniculum vulgare) on your order.")],
  },
  'black-cardamom': {
    overview: ["Black cardamom comes mainly from Sikkim and the eastern Himalaya. Its smoky flavour comes from drying over fire, so it does not replace green cardamom in sweets."],
    faqs: [q("What is black cardamom called in Hindi?", "Badi elaichi or moti elaichi. In English it is also called large cardamom."), q("What should importers specify?", "Pod size, moisture, foreign matter and the drying style, since smoke level varies."), q("Do you supply black cardamom powder?", "Yes. The Indian food standard defines it as ground seeds with nothing added, with at most 11% moisture and at least 1% volatile oil. The HS code for ground cardamom is 0908.32.")],
  },
  // ── Forms and varieties of the ten priority products (batch 1) ──
  'guntur-chilli': {
    faqs: [
      q('Is Guntur Sannam the same as S4 chilli?', 'Yes. Sannam, also spelled Sanam, and S4 are two names for the same Guntur chilli. 334 and S10 are close to it and are sold as separate items, so name the type on your order.'),
    ],
  },
  '334-chilli': {
    faqs: [
      q('How hot is 334 chilli?', 'Medium-hot. Indian exporters usually quote about 18,000–40,000 SHU, with a colour of about 40–80 ASTA. Both change with the season, so we test the lot before shipment.'),
      q('Is 334 the same as Sannam S4 chilli?', 'They are close, and some sellers treat them as one. We list them separately: order 334 if your recipe or label was set on 334, and Sannam S4 if it was set on S4. A sample of the lot settles it.'),
      q('Is 334 chilli good for chilli powder?', 'Yes. It is commonly ground for everyday red chilli powder. For powder, choose stemless and state your colour, heat and mesh.'),
    ],
  },
  's10-chilli': {
    faqs: [
      q('How hot is S10 chilli?', 'Medium-hot. Indian exporters usually quote about 18,000–40,000 SHU, with a colour of about 40–80 ASTA. That is close to Sannam S4. We test the lot before shipment.'),
      q('What is S10 chilli?', 'S10, or Super 10, is a red chilli traded at Guntur beside Sannam S4. It is ground, crushed or packed whole.'),
      q('S10 or S4: which should I buy?', 'They are used in the same way, so compare the two lots on offer: colour value, heat, pod length and price. We can send samples of both.'),
    ],
  },
  'wonder-hot-chilli': {
    faqs: [
      q('What is the colour value of Wonder Hot chilli?', 'Indian exporters usually quote about 80–110 ASTA. We test the colour of the lot and send the result before shipment.'),
      q('Is Wonder Hot chilli very hot?', 'Do not rely on the name. Sellers publish very different figures. We test the heat (SHU) of the lot and agree a range with you before shipment.'),
      q('What is Wonder Hot chilli used for?', 'Whole-chilli packs, because the pods are long and deep red, and powders that need more colour.'),
    ],
  },
  'dd-chilli': {
    faqs: [
      q('How hot is DD chilli?', 'Hot, with strong colour: usually about 30,000–40,000 SHU and 100–140 ASTA. We test both on the lot you buy.'),
      q('What does DD chilli mean?', 'DD stands for Devanur Deluxe, a dark red, slightly wrinkled Indian chilli used by masala makers.'),
      q('DD or Byadgi: which has less heat?', 'Byadgi. It is a mild chilli bought for colour, at about 8,000–15,000 SHU. DD has more bite, at about 30,000–40,000 SHU. The two can be blended for one powder.'),
    ],
  },
  'mundu-chilli': {
    faqs: [
      q('How hot is Mundu chilli?', 'Medium. Indian sellers quote about 10,000–35,000 SHU. The range is wide because Ramnad and Anantapur lots differ, so agree a tested range for your lot.'),
      q('What is Mundu chilli called in English?', 'Round chilli. In Tamil it is called gundu milagai, and Ramnad Mundu is the type from Ramanathapuram.'),
      q('Why is Mundu chilli sold whole?', 'South Indian cooks fry the round pods whole in oil. For this use, ask for a low share of broken pods.'),
    ],
  },
  'birds-eye-chilli': {
    faqs: [
      q('How hot is Indian bird’s eye chilli?', 'Very hot. The Spices Board of India lists it at 0.589% capsaicin, which is about 94,000 SHU, with a colour value of about 42 ASTA. It is bought for heat, not colour.'),
      q('What is dhani chilli?', 'Dhani is the Indian name for bird’s eye chilli: a tiny, very hot chilli of the species Capsicum frutescens.'),
      q('Is Indian bird’s eye chilli the same as Teja?', 'No. Teja (S17) is a larger, slim chilli of the species Capsicum annuum, grown in Telangana and Andhra Pradesh. Bird’s eye pods are much smaller and come from the north-east.'),
    ],
  },
  'kashmiri-chilli-powder': {
    faqs: [
      q('Is Kashmiri chilli powder hot?', 'No. It is ground from mild pods of about 1,000–2,000 SHU. Teja pods, by comparison, run at about 75,000–100,000 SHU.'),
      q('What is the difference between Kashmiri and Byadgi chilli powder?', 'Both are bought for red colour. Byadgi is deeper in colour (pods about 150–200 ASTA) with more bite (about 8,000–15,000 SHU). Kashmiri is brighter and milder. The two can be blended.'),
      q('How do I know no colour is added?', 'Ask for the Sudan dye report with the certificate of analysis. Our chilli powder specification is strictly negative for Sudan dyes 1 to 4.'),
      q('Is Kashmiri chilli powder made from chillies grown in Kashmir?', 'Usually not. Most export supply is a Kashmiri-type chilli grown in other states. If your label will name Kashmir as the origin, tell us before you order.'),
    ],
  },
  'byadgi-chilli-powder': {
    faqs: [
      q('Which Byadgi is better for powder, Dabbi or Kaddi?', 'Dabbi gives the deepest colour and the least heat. Kaddi is a little hotter and lower in colour. Send your ASTA and SHU targets and we choose the pods to suit.'),
      q('Can Byadgi chilli powder replace paprika?', 'For colour, often yes. It has more heat than sweet paprika, so test it in your recipe with a sample first.'),
      q('How do I keep the red colour in storage?', 'Colour fades with light, heat and air. Keep the lined bags closed in a cool, dark store and order what you will use within the shelf life.'),
    ],
  },
  'guntur-chilli-powder': {
    faqs: [
      q('Is Guntur chilli powder the same as red chilli powder?', 'It is one type of it. Red chilli powder can be a blend of several chillies. Guntur chilli powder is ground from Guntur Sannam (S4), so write the variety on your order if your label names it.'),
      q('How hot is Guntur chilli powder?', 'Medium-hot. The pods are typically about 25,000–40,000 SHU, and the powder also depends on how much seed is ground in. Agree a range and we test the lot against it.'),
      q('Can I get Guntur powder with more colour?', 'Yes. It can be blended with Byadgi or Kashmiri powder to raise the ASTA. The product is then a blended red chilli powder, not single-variety Guntur.'),
    ],
  },
  'teja-chilli-powder': {
    faqs: [
      q('What is the SHU of Teja chilli powder?', 'The pods are typically 75,000–100,000 SHU. The powder depends on the lot and on the seed content, so agree a range and ask for the test result.'),
      q('Teja or Guntur chilli powder: which should I buy?', 'Buy Teja to add heat in small amounts. Buy Guntur for an all-round chilli powder with more colour and about half the heat or less.'),
      q('How should very hot chilli powder be handled?', 'Use gloves, a dust mask and eye protection when opening and mixing bags, and keep the dust down.'),
    ],
  },
  'green-cardamom-powder': {
    faqs: [
      q('Is cardamom powder ground from the seeds or the whole pod?', 'The Indian food standard (FSSAI 2.9.2) defines it as ground seeds with nothing added. Powder ground with the husk is weaker, so write “seeds only” on your order.'),
      q('Why is cardamom powder not bright green?', 'The green part is the husk. The seeds inside are dark brown, so pure seed powder is greyish brown.'),
      q('How long does cardamom powder keep its aroma?', 'It fades faster than whole pods. Buy smaller lots, keep the packs sealed, cool and dark, and check the volatile oil on the lot report.'),
    ],
  },
  'green-cardamom-husk': {
    faqs: [
      q('What is green cardamom husk used for?', 'Tea masala, flavoured tea, masala blends and oil extraction. It gives a lighter aroma than whole pods or seeds.'),
      q('Can cardamom husk be sold as cardamom powder?', 'No. The Indian food standard (FSSAI 2.9.2) defines cardamom powder as ground seeds with nothing added. If you grind the husk, name it as husk on your label.'),
      q('What is the HS code of cardamom husk?', 'India’s customs tariff lists cardamom husk at 0908.32.30, under crushed or ground cardamom (0908.32). Confirm the code for your country with your customs broker.'),
      q('What is elaichi chilka?', 'It is the Hindi name for cardamom husk. Chilka means skin or peel.'),
    ],
  },
  'mace-powder': {
    faqs: [
      q('Is mace powder the same as nutmeg powder?', 'No. Both come from the same fruit: nutmeg is the seed and mace is the red covering around it. Mace is lighter in taste and colour.'),
      q('What should I specify for mace powder?', 'Volatile oil, moisture, ash, mesh and your aflatoxin limit. The Indian food standard asks for at least 5% volatile oil and not more than 10% moisture.'),
      q('Is javitri powder mace powder?', 'Yes. Javitri is the Hindi name for mace. The spelling jaipatri is also used.'),
    ],
  },
  'lakadong-turmeric-powder': {
    faqs: [
      q('How can I check that Lakadong powder is genuine?', 'Ask for a curcumin test by HPLC on the powder you will receive, and for the origin on the documents. A result well below the 6.8–7.8% GI range suggests blending with other turmeric.'),
      q('How is Lakadong powder different from normal turmeric powder?', 'It has more curcumin: about 6.8–7.8%, against about 2–5% for most Indian turmeric. The colour is deeper, so you use less.'),
      q('Can I print the curcumin level on my pack?', 'Print a figure that every lot can meet, and check your market’s label rules. We send the test report for each lot.'),
    ],
  },
  'erode-turmeric': {
    faqs: [
      q('How much curcumin does Erode turmeric have?', 'The geographical indication (GI) range is 2.5–4.5%. Tell us your minimum and we test the lot against it.'),
      q('What is the difference between Erode and Salem turmeric?', 'Both come from Tamil Nadu. Erode fingers are shorter and slightly bent. Salem has bigger rhizomes and longer fingers.'),
    ],
  },
  'salem-turmeric': {
    faqs: [
      q('Does Salem turmeric have more curcumin than Erode turmeric?', 'Often, yes. Tamil Nadu Agricultural University lists Salem local at about 4.75% and Erode local at 3.9%. The lot result decides, so ask for the report.'),
      q('Who should buy Salem turmeric?', 'Packers who sell whole fingers, because the fingers are long and even, and grinders who want strong colour.'),
    ],
  },
  'nizamabad-turmeric': {
    faqs: [
      q('How much curcumin does Nizamabad turmeric have?', 'Usually about 2–4%, depending on the crop and the lot. If you need a minimum, state it with the test method and we select lots to match.'),
      q('What is Nizamabad turmeric best for?', 'Turmeric powder and wholesale trade. It is a volume origin, bought on price as well as colour.'),
      q('Does Sunita Agri Exports process turmeric at Nizamabad?', 'Yes. Our turmeric unit is at Nizamabad, where lots are cleaned, graded, ground where needed and packed.'),
    ],
  },
  'rajapuri-turmeric': {
    faqs: [
      q('Is Rajapuri turmeric the same as Sangli turmeric?', 'Rajapuri is a type of turmeric and Sangli is the market in Maharashtra where it is traded, so buyers often use both names for the same goods.'),
      q('How much curcumin does Sangli turmeric have?', 'The geographical indication (GI) range for Sangli turmeric is 2.8–4.3%. We confirm the figure on the lot you buy.'),
    ],
  },
  'alleppey-turmeric': {
    faqs: [
      q('How much curcumin does Alleppey turmeric have?', 'Usually about 4–7%, against about 2–5% for most Indian turmeric. Lakadong from Meghalaya is higher still, at 6.8–7.8%.'),
      q('Why do extractors buy Alleppey turmeric?', 'For its curcumin and deep colour. State the minimum curcumin and the test method (HPLC or spectrophotometric) when you ask for a quote.'),
      q('Is Alleppey turmeric grown in Alleppey?', 'The name comes from the port of Alleppey (Alappuzha) in Kerala, where it was traded. It is a Kerala turmeric.'),
    ],
  },
  'lakadong-turmeric': {
    faqs: [
      q('Why does Lakadong turmeric cost more?', 'The crop is small, comes from one hilly area of Meghalaya and carries about 6.8–7.8% curcumin, well above most Indian turmeric.'),
      q('Can I get Lakadong turmeric as powder?', 'Yes. Ask for a curcumin test on the powder itself, because it is the figure your label or recipe depends on.'),
    ],
  },
  'teja-chilli': {
    faqs: [
      q('Is Teja chilli spicy?', 'Yes, very. Teja (S17) is one of the hottest Indian chillies, typically about 75,000–100,000 SHU. It is bought for heat rather than colour, which is usually about 60–90 ASTA.'),
      q('What is the difference between Teja and Guntur Sannam chilli?', 'Teja is smaller and much hotter. Sannam (S4) is medium-hot with good red colour and suits general chilli powder and whole-chilli packs. Teja is added when a blend needs more heat.'),
    ],
  },
  'kashmiri-chilli': {
    faqs: [
      q('Is Kashmiri chilli hot?', 'No, it is mild: typically about 1,000–2,000 SHU. It is bought for its bright red colour, usually about 120–180 ASTA.'),
      q('Is all Kashmiri chilli grown in Kashmir?', 'No. Most export supply is Kashmiri-type chilli grown outside Kashmir in similar varieties. If the growing area matters for your label, ask for it when you request a quote.'),
    ],
  },
  'wrinkled-273-chilli': {
    faqs: [
      q('How hot is 273 chilli?', 'Medium: typically about 15,000–25,000 SHU, with colour of about 80–120 ASTA.'),
      q('Wrinkled 273 or Byadgi: which should I buy?', 'Both are wrinkled red chillies. Byadgi is milder with deeper colour (about 150–200 ASTA), so it suits colour-led blends. Wrinkled 273 has more heat, so it suits powders that need both.'),
    ],
  },
  'resham-patti-chilli': {
    faqs: [
      q('How hot is Resham Patti chilli?', 'Medium-hot: typically about 20,000–30,000 SHU, with colour of about 80–120 ASTA.'),
      q('Is Resham Patta the same as Resham Patti?', 'Yes. Resham Patti, Resham Patta and Rasam Patti are spellings buyers use for the same Gujarat chilli.'),
    ],
  },
  'endo-5-chilli': {
    faqs: [
      q('How hot is Endo 5 chilli?', 'Medium-hot to hot: typically about 30,000–50,000 SHU, with colour of about 80–110 ASTA.'),
      q('Is Endo 5 hotter than Teja?', 'No. Teja is much hotter, at about 75,000–100,000 SHU. Endo 5 is chosen for a bright red colour with moderate heat.'),
    ],
  },
  'chilli-seeds': {
    faqs: [
      q('Are these chilli seeds for planting?', 'No. They are separated from dried chillies during destemming and crushing, and are sold for oil extraction, seasoning blends and feed, not for sowing.'),
      q('What oil content do chilli seeds have?', 'Typically about 18–22%. Oil extractors should state the minimum they need, with moisture and purity, when asking for a quote.'),
    ],
  },
  'coriander-powder': {
    faqs: [
      q('Is coriander powder the same as dhania powder?', 'Yes. Dhania is the Hindi name for coriander, and dhania powder is ground coriander seed.'),
      q('Why does coriander powder vary in colour?', 'The seed decides it. Greener seed gives a brighter powder and browner seed a darker one. Send a reference sample or colour target with your enquiry.'),
    ],
  },
  'cumin-powder': {
    faqs: [
      q('Is cumin powder the same as jeera powder?', 'Yes. Jeera is the Hindi name for cumin, and jeera powder is ground cumin seed.'),
      q('Should I import cumin seed or cumin powder?', 'Seed keeps its aroma longer and suits buyers who grind locally. Powder saves the grinding step but loses aroma faster, so it is best ordered in fresh lots.'),
    ],
  },
  'shahi-jeera': {
    faqs: [
      q('Do you supply shahi jeera powder?', 'Yes, whole or ground. The aroma fades faster after grinding, so order powder in smaller, fresher lots.'),
      q('Is shahi jeera the same as kalonji?', 'No. Shahi jeera (Bunium persicum) is a slender, cumin-like seed. Kalonji is nigella (Nigella sativa), a small, black, angular seed. Both are sometimes sold as black cumin, so put the botanical name on your order.'),
      q('How is shahi jeera different from regular cumin?', 'It is thinner, darker and sweeter-smelling than regular cumin (Cuminum cyminum), and is used in biryani, korma and other Mughlai dishes.'),
    ],
  },
  'nutmeg': {
    faqs: [
      q('What does the nutmeg count mean?', 'It is the number of kernels in one pound. A lower count means larger nutmegs, so 80/90 count is bigger than 110/120.'),
      q('Is jaiphal the same as nutmeg?', 'Yes. Jaiphal is the Hindi name for nutmeg. Javitri is mace, the red covering around the same seed.'),
    ],
  },
  'nutmeg-powder': {
    faqs: [
      q('What mesh is nutmeg powder?', 'Usually 40–80 mesh, or ground to your specification.'),
      q('How should nutmeg powder be stored?', 'Sealed, cool and dry, away from light. Its aroma comes from volatile oil, which fades faster after grinding than in whole kernels.'),
    ],
  },
  'mace': {
    faqs: [
      q('Is javitri the same as mace?', 'Yes. Javitri is the Hindi name for mace. Its HS code is 0908.21 for whole or broken blades that are not ground, and 0908.22 when crushed or ground.'),
      q('Should I buy whole or broken mace?', 'Whole blades suit retail packs and premium masalas, where appearance matters. Broken mace suits grinding and oleoresin.'),
    ],
  },
  'tamarind': {
    faqs: [
      q('How much seed and fibre is left in seedless tamarind?', 'Typically no more than 2% in seedless pulp, with moisture up to about 20%. State your own limit when you ask for a quote.'),
      q('Is imli the same as tamarind?', 'Yes. Imli is the Hindi name for tamarind.'),
    ],
  },
  'tamarind-pulp-powder': {
    overview: ["Tamarind pulp powder is a light brown to brown, free-flowing powder with a fruity, sour taste. It saves soaking and straining, mixes evenly into dry blends and has no seed or fibre. Pure pulp is too sticky to dry alone, so most powders contain a carrier."],
    faqs: [
      q('Is tamarind pulp powder the same as tamarind kernel powder?', 'No. Pulp powder is dried from the fruit and tastes sour, so it is used for flavour. Kernel powder (TKP) is ground from the seed kernel and is used as a thickener.'),
      q('Does tamarind pulp powder contain a carrier?', 'Dried fruit powders often do, because the pulp is sticky; maltodextrin is a common one. Ask for the carrier and its percentage, as it affects sourness and your ingredient label.'),
      q("Is tamarind powder as sour as tamarind paste?", "Gram for gram it can be sourer, because the water is gone, but the carrier dilutes it. Compare on acidity: ours is typically at least 10% as tartaric acid."),
      q("Why does tamarind powder turn into lumps?", "It pulls water from the air. Keep it in a sealed inner liner, use each bag quickly once opened, and ask for an anti-caking agent if your line runs slowly."),
      q("Is tamarind powder gluten-free and vegan?", "Tamarind and maltodextrin from maize or tapioca contain no gluten or animal product. Ask us to confirm the source of the carrier for your label."),
    ],
  },
  'tamarind-kernel-powder': {
    overview: ["Tamarind kernel powder is cream to light brown. Fine, pale grades come from well-roasted seed with all of the brown coat taken off; dark specks are left-over coat. It is sold at 100, 200 or 300 mesh, natural or de-oiled, and its viscosity depends on the test method, so state the concentration, temperature and spindle."],
    faqs: [
      q('What is TKP?', 'TKP is tamarind kernel powder, ground from the inner kernel of the tamarind seed. It is a natural thickener used in textile printing, paper and jute, with food grade on request.'),
      q('What should a TKP purchase specification include?', 'Food or industrial grade, viscosity with the test method, protein (typically 15% or more), moisture (typically 8% or less), mesh and packing.'),
      q("What is the difference between TKP and tamarind gum?", "TKP is the whole milled kernel, with its protein, fat and fibre. Tamarind gum, or tamarind seed polysaccharide, is the purified thickener taken from it, which gives a clearer solution. Tell us which one your recipe calls for."),
      q("What is the difference between natural and de-oiled TKP?", "Natural TKP keeps up to about 6% fat. De-oiled TKP has had most of it removed, to about 1.5% or less, so it is paler, stores better and disperses more evenly."),
      q("Is there an Indian standard for TKP?", "Yes. IS 189 covers tamarind kernel powder for the cotton and jute textile industries. Buyers in textiles often quote it, together with their own viscosity figure."),
      q("Can tamarind kernel powder replace guar gum?", "In some textile, paper and mosquito-coil recipes, partly or fully. It needs hot water to thicken, while guar works in cold water. Run a trial before you change over."),
    ],
  },
  'tamarind-seed': {
    overview: ["Tamarind seed is glossy, dark brown and flat, about 1–1.5 cm across, and is a by-product of tamarind pulp making. Processors look for whole, heavy seed with little pulp stuck to it, few insect holes and low moisture."],
    faqs: [
      q('Should I buy whole tamarind seed or decorticated kernel?', 'Whole seed still has its brown coat and suits processors who remove it themselves. Decorticated kernel has the coat removed and is ready to mill into kernel powder.'),
      q('Who buys tamarind seed?', 'Mainly makers of tamarind kernel powder, gum and feed.'),
      q("What is tamarind seed called in India?", "Chinchoka or imli beej in Hindi, kachuka in Gujarati and puliyankottai in Tamil. The kernel inside is white and hard; the coat is brown and full of tannin."),
      q("Can tamarind seeds be eaten?", "Roasted seeds are eaten in parts of India after the brown coat is removed. We sell seed as an industrial raw material, so tell us if you need food-grade cleaning and tests."),
      q("How much kernel powder does tamarind seed give?", "The kernel is about 70–75% of the seed by weight and the brown coat is the rest. Milling and sieving lose a little more, so the final figure depends on the mill and the mesh."),
    ],
  },
  'dry-ginger': {
    faqs: [
      q('Is saunth the same as dry ginger?', 'Yes. Sonth, saunth and sunth are Indian names for dried ginger.'),
      q('What is unbleached dry ginger?', 'Ginger dried without lime or bleaching, so it keeps its natural buff colour. If your market needs unbleached ginger, state it on your order.'),
    ],
  },
  'cut-ginger': {
    faqs: [
      q('What size are the ginger slices?', 'Typically 3–5 mm pieces, or tea-bag cut (TBC). Send the cut range you need with your enquiry.'),
      q('Are ginger slices dried or fresh?', 'Dried, with moisture of typically 10% or less. They are not fresh, pickled or candied ginger.'),
    ],
  },
  'curcumin-extract': {
    overview: [
      'Turmeric extract is made from the rhizome of Curcuma longa and concentrated to at least 95% curcuminoids by HPLC, against about 2–5% in the ground spice. Extraction uses ethanol or ethyl acetate, and the solvent is named on the certificate of analysis. The powder is a strong orange-yellow and stains, so capsule and tablet lines plan for that. In the European Union curcumin is also the food colour E 100, which has its own purity rules.',
    ],
    faqs: [
      q('Is turmeric extract the same as turmeric powder?', 'No. Turmeric powder is the whole ground rhizome, with about 2–5% curcumin. The extract is concentrated to at least 95% curcuminoids, measured by HPLC.'),
      q('What should I specify for 95% curcumin?', 'Curcuminoid content by HPLC, solvent residues, heavy metals, mesh and microbiology, with the limits for your market.'),
      q('Is curcumin 95% the same as the food colour E 100?', 'They overlap but are not the same specification. E 100 curcumin is a colour additive with its own purity criteria in EU law; a 95% curcuminoid supplement extract is bought on assay. Say which use you have, because the papers differ.'),
      q('Does curcumin extract dissolve in water?', 'Barely. Plain 95% curcuminoids are nearly insoluble in water, which is why drink makers use formulated grades with a carrier or an emulsifier. Tell us the format and we say which grade suits it.'),
      q('Can you supply turmeric powder and extract together?', 'Yes. Turmeric fingers, powder and the 95% extract are separate lines on one order, and they can travel in the same container.'),
    ],
  },
  // ── Seed spices, whole spices, ground pepper and mustard, masalas (batch 1 of the full audit, 23 Dec 2026).
  // Limits quoted are from FSSAI chapter 2.9 (01.08.2025) ──
  'fenugreek-seeds': {
    faqs: [
      q('What is the difference between fenugreek seeds and kasuri methi?', 'The seeds are the hard, golden, bitter grains used whole or ground. Kasuri methi is the dried leaf of a related plant, crushed over a dish at the end of cooking. They are bought and packed separately.'),
      q('Which purity of fenugreek should I order?', 'Machine-cleaned 99% suits grinders and extractors. Sortex-cleaned 99.5% has a more even golden colour and suits retail packs.'),
      q('Is methi dana the same as fenugreek seed?', 'Yes. Methi is the Hindi name for fenugreek, and methi dana means the seed.'),
    ],
  },
  'ajwain-seeds': {
    faqs: [
      q('Is ajwain the same as carom seed or bishop’s weed?', 'Yes. Ajwain, ajowan, carom seed and bishop’s weed are names for the same seed, Trachyspermum ammi.'),
      q('What is the difference between ajwain, caraway and celery seed?', 'Ajwain tastes sharply of thyme because of its thymol. Caraway is a longer, curved seed with a rye-bread flavour. Celery seed is smaller and grassy. They do not replace each other.'),
      q('How much volatile oil should ajwain have?', 'The Indian food standard asks for at least 1.5%. Our usual figure is at least 2.5%, and oil distillers should ask for the test result of the lot.'),
    ],
  },
  'mustard-seeds': {
    faqs: [
      q('What is the difference between rai and sarson?', 'In Indian trade, rai usually means the small brown seed used in tempering and pickles, and sarson a larger seed pressed for oil. The names change by region, so order by colour and size.'),
      q('Should I buy brown or yellow mustard seed?', 'Brown seed is hotter and suits tempering, pickles and strong mustard. Yellow seed is milder and suits table mustard and pickling.'),
      q('Do you check mustard for argemone seed?', 'It must be checked. Argemone is a toxic weed seed that looks like mustard, and the Indian food standard allows none. Ask for this line on the certificate of analysis.'),
    ],
  },
  cloves: {
    faqs: [
      q('What are headless and khoker cloves?', 'A headless clove has lost its round bud. A khoker clove fermented because it dried too slowly, so it looks pale and wrinkled. Both have less aroma, and the Indian standard allows at most 2% of each.'),
      q('How much oil should whole cloves contain?', 'The Indian food standard asks for at least 17% volatile oil in whole cloves and 16% in ground cloves. Low oil can mean old stock or cloves that were already distilled.'),
      q('Which clove grade is best for retail packs?', 'Hand-picked cloves with the heads on. Grinders can take the standard grade, which costs less because it has more broken buds.'),
    ],
  },
  cinnamon: {
    faqs: [
      q('What is the difference between cinnamon and cassia?', 'True cinnamon has thin bark rolled in many soft layers, a light colour and a mild taste. Cassia is one thick, hard layer with a stronger taste and more coumarin.'),
      q('Is dalchini cinnamon or cassia?', 'Indian shops use dalchini for both. Put the botanical name on your order: Cinnamomum verum for true cinnamon, Cinnamomum cassia for cassia.'),
      q('Is there a coumarin limit for cinnamon?', 'The Indian food standard allows at most 0.3% coumarin in cinnamon. The EU also limits coumarin in some finished foods, so bakeries should ask for a coumarin test on the lot.'),
    ],
  },
  cassia: {
    faqs: [
      q('Is cassia the same as cinnamon?', 'It is a close relative. In the USA cassia is normally sold as cinnamon. In the UK and much of Europe, labels often keep the two apart, so check the rule in your market.'),
      q('Does cassia contain coumarin?', 'Yes, clearly more than true cinnamon. The EU limits coumarin in foods such as biscuits and breakfast cereals. Tell us your limit and we test the lot against it.'),
      q('What should I specify when ordering cassia?', 'Whole bark or broken pieces, bark thickness, moisture up to 12% and volatile oil of at least 2%, which is the Indian food standard for whole cassia.'),
    ],
  },
  'star-anise': {
    faqs: [
      q('Is star anise the same as aniseed?', 'No. They taste alike because both contain anethole, but star anise is the fruit of an evergreen tree and aniseed is a small seed from a herb.'),
      q('How do you keep Japanese star anise out of a lot?', 'Japanese star anise (Illicium anisatum) is poisonous and is not a food. Only Illicium verum should be shipped, so ask for an identity test on the lot. Many importers require one.'),
      q('When does a star count as broken?', 'Under the Indian food standard, a star with fewer than five points counts as broken. Retail packers usually ask for a much lower share of broken stars than grinders do.'),
    ],
  },
  'bay-leaves': {
    faqs: [
      q('Is Indian bay leaf the same as Mediterranean bay leaf?', 'No. Indian bay leaf (tejpatta) comes from Cinnamomum tamala. It has three long veins and smells of cinnamon and clove. Mediterranean bay is Laurus nobilis, with one central vein and a sharper, herbal smell.'),
      q('What should I check when buying tejpatta?', 'Green colour, moisture up to 10%, few broken leaves and little stalk. The Indian food standard allows up to 20% cut or broken leaves and 5% stalk; retail packers normally ask for less.'),
      q('Can I get bay leaf ready ground?', 'Yes. We also supply bay leaf powder for masala makers and food factories.'),
    ],
  },
  'black-pepper-powder': {
    faqs: [
      q('What is the difference between ground, cracked and coarse pepper?', 'Only the size. Fine powder blends into sauces and seasonings. Cracked or coarse pepper shows on the food and suits rubs, cheese and steaks. Give the mesh you need.'),
      q('How much piperine should black pepper powder have?', 'The Indian food standard asks for at least 2% piperine and 1% volatile oil, with moisture up to 12%. Ask for a higher piperine figure if you need more bite.'),
      q('Should I buy black or white pepper powder?', 'Black pepper powder has more aroma and leaves dark specks. White pepper powder suits pale sauces, soups and mashed potato, where specks would show.'),
    ],
  },
  'mustard-powder': {
    faqs: [
      q('Is mustard powder the same as ground mustard?', 'Yes. Both mean finely ground mustard seed. Prepared mustard is a paste made from it with water, vinegar and salt.'),
      q('Why does dry mustard powder smell mild?', 'The heat forms only when the powder meets cold water. Hot water or vinegar weakens it, so mix with cold water first and wait about ten minutes.'),
      q('Does mustard powder need an allergen label?', 'In the EU, the UK and Canada, yes: mustard is a listed allergen there. Tell us your market and we match the label.'),
    ],
  },
  'garam-masala': {
    faqs: [
      q('What is garam masala made of?', 'Usually cumin, coriander, black pepper, cardamom, cinnamon, cloves and bay leaf, often with nutmeg or mace. There is no single recipe, so approve a sample first.'),
      q('What is the difference between garam masala and curry powder?', 'Garam masala is warm and aromatic, normally has no turmeric and goes in near the end. Curry powder is yellow from turmeric, based on coriander, and is cooked in from the start.'),
      q('Do you supply whole garam masala?', 'Yes, as a mix of whole spices for retail pouches, or ground to your mesh.'),
    ],
  },
  'kitchen-king-masala': {
    faqs: [
      q('What is kitchen king masala used for?', 'It is an all-purpose blend for vegetable and paneer curries. Many recipes are based on coriander, cumin, turmeric and chilli with some dried fenugreek leaf.'),
      q('What is the difference between kitchen king and garam masala?', 'Kitchen king is milder, contains turmeric and is cooked into the gravy. Garam masala is stronger, normally has no turmeric and is added near the end.'),
      q('Can you match the kitchen king masala I sell now?', 'Send a sample or the ingredient list. We make a trial blend, and production starts only after you approve it.'),
    ],
  },
  'biryani-masala': {
    faqs: [
      q('What is biryani masala made of?', 'Usually cardamom, cinnamon, cloves, mace, bay leaf, star anise, cumin, coriander and chilli. Some recipes add dried plum, rose petal or stone flower.'),
      q('Can I use garam masala instead of biryani masala?', 'For home cooking, yes, but the taste is different. Biryani masala has more sweet, floral spice such as mace, cardamom and star anise.'),
      q('Do you make mild and hot biryani masala?', 'Yes. The chilli level is set to your market, and we can leave salt out if you add your own.'),
    ],
  },
  'chaat-masala': {
    faqs: [
      q('What makes chaat masala sour?', 'Dry mango powder (amchur), and in some recipes dried pomegranate seed. Black salt gives the egg-like smell people know from street food.'),
      q('How much salt is in chaat masala?', 'It depends on the recipe, and it is usually one of the main ingredients. Indian rules require the label to declare salt above 5%, so we state it for your recipe.'),
      q('Is chaat masala cooked?', 'No. It is sprinkled on ready food, so ask for steam-sterilised spices and a microbiology report.'),
    ],
  },
  'curry-powder': {
    faqs: [
      q('How much spice must curry powder contain?', 'The Indian food standard asks for at least 85% spices and allows up to 5% salt. Added colours are not allowed.'),
      q('What is Madras curry powder?', 'A hotter, redder style with more chilli. Mild curry powder uses less chilli and more turmeric and coriander. We make both, or your own recipe.'),
      q('Is curry powder the same as curry leaf powder?', 'No. Curry powder is a blend of ground spices. Curry leaf powder is one ingredient, the ground leaf of the curry tree.'),
    ],
  },
  'pav-bhaji-masala': {
    faqs: [
      q('What is pav bhaji masala made of?', 'Usually coriander, cumin, chilli, black pepper, fennel, cinnamon, cloves and dry mango powder, with turmeric for colour.'),
      q('What gives pav bhaji its red colour?', 'Mostly mild red chilli such as Kashmiri. We set the colour with chilli and add no artificial colour.'),
      q('Which pack suits restaurants?', 'A 1 kg or 5 kg lined pouch in cartons is easy to handle in a kitchen. For shops, 50 g and 100 g boxes are the usual sizes.'),
    ],
  },
  'chole-masala': {
    faqs: [
      q('Is chole masala the same as chana masala?', 'As a spice blend, yes. Chole and chana both mean chickpeas here, and packs use either name. Tell us which name your customers know.'),
      q('Why is chole masala dark?', 'Dried pomegranate seed, roasted cumin and black cardamom make it dark and slightly sour. Darker colour is a normal request from restaurants.'),
      q('Can one blend work for canned chickpeas?', 'Yes, but food factories usually ask for a finer mesh, a fixed salt level and steam-sterilised spices. Tell us your process.'),
    ],
  },
  'celery-seeds': {
    faqs: [
      q('What is the difference between celery seed and celery salt?', 'Celery seed is the whole dried seed. Celery salt is ground celery seed mixed with table salt.'),
      q('Can I plant these celery seeds?', 'No. They are cleaned and packed as food, not sold as seed for sowing.'),
      q('Where does Indian celery seed grow?', 'Mostly in Punjab and Haryana. It is tiny, so ask for the purity figure and check that sand is within your limit.'),
    ],
  },
  'dill-seeds': {
    faqs: [
      q('What is the difference between dill seed and dill weed?', 'Dill seed is the dried fruit, with a warm taste close to caraway. Dill weed is the green leaf, which is lighter and fresher.'),
      q('Is Indian dill different from European dill?', 'Yes, slightly. Indian dill (suva, often named Anethum sowa) has longer, narrower seeds and a different oil. Tell us if your recipe was built on European dill.'),
      q('What is suva or sowa?', 'Both are Indian names for dill seed. In Gujarat the roasted split seed, called suva dal, is chewed after meals.'),
    ],
  },
  'nigella-seeds': {
    faqs: [
      q('Are nigella seeds the same as onion seeds?', 'No. They look alike, and some shops sell kalonji as onion seed, but nigella is Nigella sativa and has no link with onion.'),
      q('Is kalonji the same as black cumin?', 'Sometimes the name is shared. In the Middle East and in oils, black cumin or black seed usually means nigella. In Indian cooking, black cumin often means shahi jeera. Use the botanical name on the order.'),
      q('Which nigella seed suits oil pressing?', 'Clean, dry seed with moisture up to 8%. Ask for the oil content of the lot, because pressers pay by yield.'),
    ],
  },
  'ajwain-powder': {
    faqs: [
      q('Should I buy ajwain whole or ground?', 'Whole seed keeps its aroma longer and is used in tempering and bread. Powder spreads evenly in dough and seasoning, and is best ordered in fresh lots.'),
      q('What does ajwain powder taste like?', 'Like strong thyme with a little bitterness. A small amount is enough, so most snack seasonings use it at a low level.'),
      q('Is carom powder the same as ajwain powder?', 'Yes. Carom is the English trade name for ajwain.'),
    ],
  },
  // ── New spice pages (23 Dec 2026). Sources: FSSAI chapter 2.9; ICAR-NRCSS and Rural Voice (Nagauri methi); Indian Journal of
  // Horticulture 74(2) (anardana); ICAR-IISR (stone flower); WDRA (raw mango); Supreme Court of India, D.L. Steels, 2022 (anardana code) ──
  'white-pepper': {
    overview: [
      'India grows pepper mainly in Karnataka and Kerala, and most of it is dried black. White pepper takes longer, needs plenty of clean water and loses weight with the skin, so it costs more and is made in smaller lots. The usual fault is a musty smell from slow soaking. Ask for a sample, grind it, smell it, and set a microbiology limit.',
      'The Indian food standard for whole white pepper asks for at least 550 g/l bulk density, 3% piperine and 1% volatile oil, with moisture up to 12%. It allows up to 10% black berries and 3% broken berries. Premium packers set tighter limits.',
    ],
    faqs: [
      q('What is the difference between white pepper and black pepper?', 'Both come from the same vine. Black pepper is picked green and dried with its skin on. White pepper is ripe pepper with the skin removed, so it is paler, sharper and less aromatic.'),
      q('Why does some white pepper smell musty?', 'The skin is loosened by soaking. If the water is not changed often, the berries pick up a stale smell. Fresh water, quick washing and full drying prevent it.'),
      q('What bulk density should white pepper have?', 'At least 550 g/l under the Indian food standard. Better lots reach about 600 g/l, which means fuller berries.'),
    ],
  },
  'long-pepper': {
    overview: [
      'Much of India’s long pepper goes into Ayurvedic mixes such as trikatu, which combines it with black pepper and dry ginger. Chefs and spice brands use it in pickles, stews, rubs and pepper blends. The dried root and stem, sold as ganthoda or pippalimool, is a different item, so state that you want the fruit.',
    ],
    faqs: [
      q('What is the difference between long pepper and black pepper?', 'They are related but different plants. Black pepper is a round berry of Piper nigrum. Long pepper is a whole spike of tiny fruits of Piper longum, hotter at first bite and slightly sweet.'),
      q('Is long pepper the same as pippali?', 'Yes. Pippali, pipli and thippili are Indian names for long pepper.'),
      q('Is Indian long pepper the same as Javanese long pepper?', 'No. The Javanese type is Piper retrofractum, with a larger spike. Put the botanical name Piper longum on your order if you need the Indian one.'),
    ],
  },
  asafoetida: {
    overview: [
      'Pure resin is too strong and sticky to use by the pinch. Compounded hing solves this: a measured share of resin is mixed with gum arabic and edible starch or flour, then sold as lumps, granules or powder. The Indian food standard asks for at least 5% alcoholic extract, which shows how much resin is in the blend, and not more than 10% ash. Other resins and coal-tar dyes are not allowed.',
      'Check the flour before you order. Many blends use wheat flour, which contains gluten and must be declared in most markets. A rice-flour base avoids wheat. If your label will say gluten-free, ask for a gluten test on the finished lot. The smell travels, so hing needs sealed inner packs and a place in the container away from tea, rice and flour.',
    ],
    faqs: [
      q('What is the difference between asafoetida and compounded asafoetida?', 'Asafoetida is the pure resin. Compounded asafoetida (bandhani hing) is that resin blended with gum arabic and flour, so it is milder, drier and easy to measure. Kitchens and food factories mostly use the compounded form.'),
      q('Is hing gluten-free?', 'Pure resin has no gluten, but many compounded blends contain wheat flour. Order the rice-flour base and ask for a gluten test if you need the claim.'),
      q('Where does Indian hing come from?', 'The raw resin is imported, mostly from Afghanistan, with some from Iran and Uzbekistan. It is compounded in India. Planting trials began in Himachal Pradesh in 2020, but supply still depends on imports.'),
    ],
  },
  'kasuri-methi': {
    overview: [
      'Farmers around Nagaur, Mundwa and Merta sow the crop in the second half of October. The first cut comes 30–35 days later, and new cuts follow every 10–15 days for about 140–145 days. Early and late cuts fetch less than the mid-season ones, so ask which cutting your lot comes from.',
      'The dried leaf is light and bulky. A 20 ft container holds only about 5–7 MT, so freight per kilo is higher than for seed spices. Many importers therefore add it to a mixed container.',
    ],
    faqs: [
      q('Is kasuri methi the same as fenugreek leaves?', 'It is the dried leaf of a close relative, Trigonella corniculata, with smaller leaves and a stronger aroma than common fenugreek. Shops sell it as dried fenugreek leaves.'),
      q('Which HS code is used for kasuri methi?', 'Indian exporters usually declare it under 0910.99 with other spices. Some countries class it as a dried vegetable under 0712.90, so check with your customs broker before the first shipment.'),
      q('How do I judge the quality of kasuri methi?', 'Look for an even green colour, a strong smell when rubbed, little stalk and no sand. Yellow or brown leaf is old or badly dried.'),
    ],
  },
  'dried-raw-mango-slices': {
    overview: [
      'The Indian food standard for dried mango slices allows moisture up to 12%, damaged slices up to 5% and seed coat up to 6%. Edible salt up to 5% is the only preservative allowed. India’s warehousing authority plans on a total life of only five months in store, so buy fresh lots, keep them dry and cool, and grind soon after arrival.',
    ],
    faqs: [
      q('Are these the sweet dried mango slices sold as a snack?', 'No. These are sour, unsweetened slices of raw green mango used as a spice. Snack mango is made from ripe fruit.'),
      q('Can I grind the slices into amchur powder myself?', 'Yes. Dry the slices well first, because damp pieces stick in the mill. If you do not have a mill, buy our amchur powder.'),
      q('Why are some slices dark?', 'Slow drying, high moisture or old stock turns them brown. Pale slices give a lighter powder and cost more.'),
    ],
  },
  anardana: {
    overview: [
      'Published research puts the acidity of dried anardana between 7.8% and 15.4%, so lots differ a lot in sourness. Taste a sample and ask for the acidity of the lot. Seeds from wild sour fruit are preferred; seeds from sweet table pomegranates taste flat.',
    ],
    faqs: [
      q('What is anardana used for?', 'It gives a fruity sourness to chole masala, mint chutney, stuffed breads, kebabs and churan. It is used whole, crushed or ground.'),
      q('What is the difference between anardana and amchur?', 'Both are sour. Anardana is dark, fruity and slightly sticky. Amchur is pale, dry and sharper. Anardana darkens the dish; amchur does not.'),
      q('What is the HS code for anardana?', 'India’s Supreme Court placed dried pomegranate seed (anardana) under 1209.99 in 2022. Customs had argued for 0813.40, dried fruit, and other countries may see it that way, so confirm the import code with your customs broker.'),
    ],
  },
  'stone-flower': {
    overview: [
      'Stone flower is collected by hand in the Western Ghats, the Deccan and other hill forests, then sun-dried. It is not farmed. Pieces of bark, moss and grit come with it, so cleaning decides the quality. Maharashtrian goda masala, Chettinad curries, Lucknow and Hyderabad biryani and many meat masalas use it in small amounts.',
    ],
    faqs: [
      q('What does stone flower taste like?', 'Raw, it tastes of very little. Fried in hot oil it gives a smoky, earthy, woody aroma that gives biryani and dark curries their depth.'),
      q('Is dagad phool the same as kalpasi?', 'Yes. Dagad phool (Marathi), kalpasi (Tamil), patthar ke phool (Hindi), kallu hoovu (Kannada) and black stone flower are names for the same lichen.'),
      q('Which HS code applies to stone flower?', 'We have found no clear published ruling, so we do not list one. Agree the code with your customs broker before shipment, and we will match it on the documents.'),
    ],
  },
  'panch-phoron': {
    faqs: [
      q('What are the five spices in panch phoron?', 'Cumin, fennel, fenugreek, nigella (kalonji) and mustard seed. Some Bengali recipes use radhuni in place of mustard.'),
      q('Is panch phoron the same as Chinese five-spice?', 'No. Chinese five-spice is a ground mix, usually star anise, clove, cinnamon or cassia, Sichuan pepper and fennel. Panch phoron is five whole seeds and is fried in oil.'),
      q('Can you change the ratio?', 'Yes. Equal parts is the common mix. Many buyers cut the fenugreek because it is bitter. Tell us your ratio by weight.'),
    ],
  },
  'white-pepper-powder': {
    faqs: [
      q('What is white pepper powder used for?', 'White sauces, cream soups, mashed potato, noodles, pale sausages and Chinese and Thai cooking: any food where black specks are not wanted.'),
      q('How strong should white pepper powder be?', 'The Indian food standard asks for at least 3% piperine and 0.7% volatile oil in ground white pepper, with ash up to 3.5%.'),
      q('How can I spot adulterated white pepper powder?', 'High ash or high fibre points to added flour, husk or black pepper dust. The Indian limits are 3.5% ash and 6.5% crude fibre, so put both on the certificate of analysis.'),
    ],
  },
  'clove-powder': {
    faqs: [
      q('How do I know clove powder is pure?', 'Check volatile oil and crude fibre together. The Indian food standard asks for at least 16% oil and not more than 13% fibre. Ground stems raise the fibre and lower the oil.'),
      q('Should I buy whole cloves or clove powder?', 'Whole cloves keep their oil longer. Powder mixes evenly into bakery, meat and masala recipes, and is best ordered in smaller, fresher lots.'),
      q('Why does clove powder clump?', 'It is rich in oil, so fine powder can stick together in warm stores. Use lined packs, keep it cool, or choose a slightly coarser mesh.'),
    ],
  },
  'cinnamon-powder': {
    faqs: [
      q('What is the difference between cinnamon powder and cassia powder?', 'Cinnamon powder is lighter in colour, milder and low in coumarin. Cassia powder is redder, stronger and costs less. Many packs sold as cinnamon are cassia, so ask for the botanical name.'),
      q('How much coumarin may cinnamon powder contain?', 'The Indian food standard allows up to 0.3%. The EU limits coumarin in finished foods such as biscuits and cereals, so tell us your recipe limit.'),
      q('Is dalchini powder the same as cinnamon powder?', 'Dalchini is the Hindi word for cinnamon, but shops use it for cassia as well. We state the botanical name on the documents.'),
    ],
  },
  'cassia-powder': {
    faqs: [
      q('Is cassia powder the same as cinnamon powder?', 'Not exactly. Cassia is a related tree with thicker bark and a stronger taste. In North America it is sold as cinnamon, while some markets want the word cassia on the label.'),
      q('Is this the cassia powder used on hair?', 'No. That is Cassia obovata, also called neutral henna, which is a different plant. This is a food spice from Cinnamomum cassia bark.'),
      q('What should I specify for cassia powder?', 'Volatile oil of at least 1.5%, moisture up to 12%, ash up to 5% (the Indian food standard), plus your mesh and coumarin limit.'),
    ],
  },
  'bay-leaf-powder': {
    faqs: [
      q('What is bay leaf powder used for?', 'It goes into garam masala, biryani masala, soups, stocks and rice mixes. The flavour spreads evenly and no leaf has to be removed before serving.'),
      q('Can you supply Mediterranean bay leaf powder?', 'This page is for Indian bay leaf, Cinnamomum tamala. Mediterranean bay is Laurus nobilis, a different leaf. If your recipe needs it, tell us before we quote.'),
      q('How fine should bay leaf powder be?', 'Fine enough not to feel gritty, because the leaf is fibrous. 60 mesh or finer suits soups and seasonings; masala makers can use a coarser grind.'),
    ],
  },
  'amchur-powder': {
    overview: [
      'Sourness is the main thing you pay for. Indian Agmark grades set the acidity of amchur powder, counted as tartaric acid, at about 20–26% for the special grade and 12–20% for the standard grade. The Indian food standard also limits moisture to 12%, crude fibre to 6% and salt to 5%, and allows no added colour or flavour.',
    ],
    faqs: [
      q('What is amchur powder made of?', 'Only sour green mango, sliced, dried and ground. Up to 5% edible salt is allowed in India. No sugar is added.'),
      q('What is a good substitute for amchur powder?', 'Lemon juice, tamarind, sumac or anardana give sourness, but only amchur stays pale, dry and mango-flavoured. That is why dry seasonings use it.'),
      q('Which HS code is used for amchur powder?', 'Powder made from chapter 8 fruit falls under 1106.30, and the Indian tariff has a line there for mango flour. Whole slices go under 0804.50. Confirm the code for your country with your customs broker.'),
    ],
  },
  'anardana-powder': {
    faqs: [
      q('What does anardana powder taste like?', 'Fruity, sour and a little sweet, with some crunch from the ground seed. It is darker and rounder than amchur.'),
      q('Why is anardana powder coarse?', 'The dried pulp is sticky and the seed has oil, so very fine grinding makes it clump. A coarse grind flows better and keeps some texture.'),
      q('Is anardana powder a good substitute for sumac?', 'Often, yes. Both are red and sour. Anardana is sweeter and heavier, so start with a smaller amount.'),
    ],
  },
  'asafoetida-powder': {
    faqs: [
      q('What is in compounded asafoetida powder?', 'Asafoetida resin, gum arabic and an edible flour or starch, usually wheat or rice. Yellow hing also has turmeric. The full ingredient list goes on your label.'),
      q('How do I compare the strength of two hing powders?', 'Ask for the alcoholic extract. The Indian food standard sets a minimum of 5% for compounded hing; a higher figure means more resin. Then fry equal pinches in oil and compare.'),
      q('Can you supply rice-flour hing for gluten-free products?', 'Yes, on a rice-flour base to order. If you print a gluten-free claim, we arrange a gluten test on the finished lot.'),
    ],
  },
  'sambar-masala': {
    faqs: [
      q('What is the difference between sambar masala and rasam powder?', 'Sambar masala has more coriander and roasted dal, so it thickens the stew. Rasam powder has more black pepper and cumin and stays thin and sharp.'),
      q('Is sambar powder the same as sambar masala?', 'Yes. Packs use either name, and sambhar is another spelling. In Tamil it is sambar podi.'),
      q('Does sambar masala contain gluten?', 'It can, through the hing, which is often made with wheat flour. Ask for rice-flour hing if your label must be wheat-free.'),
    ],
  },
  'rasam-powder': {
    faqs: [
      q('What are the ingredients of rasam powder?', 'Black pepper, cumin, coriander, red chilli, a little toor dal, curry leaf, turmeric and hing. Recipes differ by region, so approve a sample.'),
      q('Can I use sambar powder in place of rasam powder?', 'It works, but the taste changes. Sambar powder is thicker and less peppery. Extra pepper and cumin bring it closer.'),
      q('Is rasam powder sold with salt?', 'Usually without, so the cook controls it. We can add salt for instant rasam mixes and state the level on the label.'),
    ],
  },
  'tandoori-masala': {
    faqs: [
      q('What gives tandoori masala its red colour?', 'In a natural blend, mild red chilli such as Kashmiri or Byadgi. Some brands add food colour. Tell us your market’s rule, and we can make it with chilli alone.'),
      q('What is the difference between tandoori masala and tikka masala?', 'Tandoori masala is a dry marinade for grilling. Tikka masala usually means the creamy tomato curry, and its spice mix is made for a sauce.'),
      q('How is tandoori masala used?', 'Mix it with yoghurt or oil, salt and lemon, coat the meat or paneer, rest it for a few hours and grill. The usage rate goes on the pack once you approve the sample.'),
    ],
  },
  'chicken-masala': {
    faqs: [
      q('What is the difference between chicken masala and garam masala?', 'Chicken masala is a full curry blend with chilli, turmeric and coriander, cooked in from the start. Garam masala holds only the warm spices and is added near the end.'),
      q('Is there chicken in chicken masala?', 'No. It is a spice blend for cooking chicken. The recipe is plant-based, and vegetarians use it for soya and paneer curries.'),
      q('Can you make mild chicken masala for European shops?', 'Yes. We lower the hot chilli and keep the colour with a mild red chilli. You approve a trial blend first.'),
    ],
  },
  'meat-masala': {
    faqs: [
      q('Is there meat in meat masala?', 'No. It is a spice blend for cooking meat, and the recipe is plant-based.'),
      q('What is the difference between meat masala and chicken masala?', 'Meat masala is darker and stronger, with more pepper, clove and black cardamom for long cooking. Chicken masala is lighter and quicker to cook.'),
      q('Can meat processors use this blend?', 'Yes. Tell us the dose per kilo, salt level and mesh. Processors normally ask for steam-sterilised spices and a microbiology report.'),
    ],
  },
  'jaljeera-powder': {
    faqs: [
      q('What are the ingredients of jaljeera powder?', 'Roasted cumin, dried mint, black salt, dry mango, black pepper, dry ginger and a little chilli. Some recipes add hing or citric acid.'),
      q('What is the difference between jaljeera and chaat masala?', 'Jaljeera has more cumin and mint and is made to stir into water. Chaat masala is stronger in dry mango and is sprinkled on food.'),
      q('How should jaljeera powder be packed?', 'In moisture-proof pouches or sachets, because black salt draws damp and the powder cakes. Single-drink sachets and jars are both common.'),
    ],
  },
  'pani-puri-masala': {
    faqs: [
      q('How is pani puri masala used?', 'Stir it into cold water with tamarind or lemon and fresh mint, then chill. The spiced water is poured into crisp puris with potato and chickpeas.'),
      q('Is pani puri masala the same as jaljeera?', 'They are close. Pani puri masala is hotter and more sour, made to season a filled snack. Jaljeera is milder and made to drink.'),
      q('Do you supply the puris as well?', 'Ready puris and other Indian snacks can go in the same mixed container. Tell us the brands and pack sizes you want.'),
    ],
  },
};
