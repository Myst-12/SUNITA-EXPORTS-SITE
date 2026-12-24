// 301s for catalogue URLs that changed in the taxonomy rebuild (Oct 2026). Generated once from the old catalogue.
// Order matters: exact product URLs first, then old category pages, then anything else under an old category.
export const catalogueRedirects = [
  ['/products/rice/pusa-basmati-1121', '/products/rice/1121-basmati-rice/'], // same variety, merged (Nov 2026)
  ['/products/rice/pusa-basmati-1509', '/products/rice/1509-basmati-rice/'], // same variety, merged (Nov 2026)
  ['/spec-sheets/pusa-basmati-1121.pdf', '/spec-sheets/1121-basmati-rice.pdf'],
  ['/spec-sheets/pusa-basmati-1509.pdf', '/spec-sheets/1509-basmati-rice.pdf'],
  // PDFs of products that were removed or merged: Search Console still lists them as 404, so they follow the product page redirect.
  ['/spec-sheets/dried-red-chillies.pdf', '/spec-sheets/guntur-chilli.pdf'],
  ['/spec-sheets/crushed-chilli.pdf', '/spec-sheets/red-chilli-flakes.pdf'],
  ['/spec-sheets/calendula-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/jasmine-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/palash-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/hibiscus-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/chamomile-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/mahua-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/lotus-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/butterfly-pea-flowers.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/nagkesar.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/sandalwood.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/sal-butter.pdf', '/products/herbs-botanicals/'],
  ['/spec-sheets/coconut-flakes.pdf', '/products/coconut-products/'],
  ['/Shipments.php', '/certifications/#logistics'], // old site page; /shipments already goes here
  ['/products/coconut-products/coconut-chips', '/products/coconut-products/'], // removed (owner, 31 Oct 2026)
  ['/products/coconut-products/coconut-flakes', '/products/coconut-products/'], // removed (owner, 31 Oct 2026)
  ['/products/coconut-products/coconut-powder', '/products/coconut-products/'], // removed (owner, 31 Oct 2026)
  ['/products/coconut-products/copra-cake', '/products/coconut-products/'], // removed (owner, 31 Oct 2026)
  ['/products/coconut-products/copra', '/products/coconut-products/dry-copra/'],
  ['/products/herbs-botanicals/menthol-crystals', '/products/herbs-botanicals/'], // removed (owner, 31 Oct 2026)
  ['/products/herbs-botanicals/kokum-butter', '/products/herbs-botanicals/'], // removed (owner, 31 Oct 2026)
  ['/products/herbs-botanicals/sal-butter', '/products/herbs-botanicals/'], // removed (owner, 31 Oct 2026)
  ['/products/indian-spices/dried-red-chillies', '/products/indian-spices/guntur-chilli/'], // removed (owner, 31 Oct 2026)
  ['/products/herbs-botanicals/sandalwood', '/products/herbs-botanicals/'], // removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/hibiscus-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/rose-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/dhataki-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/palash-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/nagkesar', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/marigold-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/chamomile-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/butterfly-pea-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/lavender-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/safflower-petals', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/mahua-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/lotus-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/jasmine-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/herbs-botanicals/calendula-flowers', '/products/herbs-botanicals/'], // flowers removed (owner, 30 Oct 2026)
  ['/products/indian-spices/crushed-chilli', '/products/indian-spices/red-chilli-flakes/'], // merged: same product
  ['/products/indian-spices/red-chilli', '/products/indian-spices/guntur-chilli/'],
  ['/products/indian-spices/cardamom', '/products/indian-spices/green-cardamom/'],
  ['/products/indian-spices/ginger-powder', '/products/indian-spices/dry-ginger-powder/'],
  ['/products/indian-spices/ajwain', '/products/indian-spices/ajwain-seeds/'],
  ['/products/indian-spices/chilli-powder', '/products/indian-spices/red-chilli-powder/'],
  ['/products/indian-spices/poppy-seeds', '/products/indian-spices/'],
  ['/products/indian-spices/kalonji-nigella-seeds', '/products/indian-spices/'],
  ['/products/indian-spices/flax-seeds', '/products/indian-spices/'],
  ['/products/indian-spices/basil-seeds', '/products/superfoods-functional-seeds/basil-seeds/'],
  ['/products/indian-spices/curry-leaves', '/products/herbs-botanicals/curry-leaves/'],
  ['/products/indian-spices/dried-ginger', '/products/indian-spices/dry-ginger/'],
  ['/products/indian-spices/niger-seeds', '/products/oilseeds/'],
  ['/products/indian-spices/cardamom-husk', '/products/indian-spices/green-cardamom-husk/'],
  ['/products/blended-spices/garam-masala', '/products/indian-spices/garam-masala/'],
  ['/products/blended-spices/curry-powder', '/products/indian-spices/curry-powder/'],
  ['/products/blended-spices/whole-garam-masala', '/products/indian-spices/garam-masala/'],
  ['/products/blended-spices/biryani-masala', '/products/indian-spices/biryani-masala/'],
  ['/products/blended-spices/chaat-masala', '/products/indian-spices/chaat-masala/'],
  ['/products/blended-spices/custom-masala-blends', '/private-label/'],
  ['/products/rice/brown-basmati-rice', '/products/rice/brown-rice/'],
  ['/products/rice/sona-masoori-rice', '/products/rice/sona-masuri-rice/'],
  ['/products/rice/parboiled-idli-rice', '/products/rice/idli-rice/'],
  ['/products/rice/pr11-pr106-rice', '/products/rice/pr11-rice/'],
  ['/products/pulses-grains/chana-dal', '/products/pulses-legumes/chana-dal/'],
  ['/products/pulses-grains/kabuli-chana', '/products/pulses-legumes/kabuli-chickpeas/'],
  ['/products/pulses-grains/toor-dal', '/products/pulses-legumes/split-toor-dal/'],
  ['/products/pulses-grains/moong-dal', '/products/pulses-legumes/yellow-moong-dal/'],
  ['/products/pulses-grains/urad-dal', '/products/pulses-legumes/whole-black-urad/'],
  ['/products/pulses-grains/masoor-dal', '/products/pulses-legumes/red-lentils/'],
  ['/products/pulses-grains/rajma-kidney-beans', '/products/pulses-legumes/red-kidney-beans/'],
  ['/products/pulses-grains/black-eye-beans', '/products/pulses-legumes/black-eyed-beans/'],
  ['/products/pulses-grains/moth-val-dal', '/products/pulses-legumes/moth-beans/'],
  ['/products/pulses-grains/millets-bajra-jowar', '/products/flours-milling/pearl-millet-bajra/'],
  ['/products/pulses-grains/wheat-maize', '/products/flours-milling/corn-flour/'],
  ['/products/foodstuff-fmcg/indian-pickles', '/products/foodstuff-fmcg/pickles-chutneys/'],
  ['/products/foodstuff-fmcg/indian-snacks-namkeen', '/products/foodstuff-fmcg/snacks-namkeen/'],
  ['/products/foodstuff-fmcg/biscuits-cookies', '/products/foodstuff-fmcg/biscuits-bakery/'],
  ['/products/foodstuff-fmcg/instant-food-noodles', '/products/foodstuff-fmcg/ready-to-eat-instant-food/'],
  ['/products/foodstuff-fmcg/indian-sweets-candies', '/products/foodstuff-fmcg/sweets-confectionery/'],
  ['/products/foodstuff-fmcg/tea-beverages', '/products/foodstuff-fmcg/tea-instant-beverages/'],
  ['/products/foodstuff-fmcg/papad-fryums', '/products/foodstuff-fmcg/papad-traditional-foods/'],
  ['/products/foodstuff-fmcg/cooking-pastes', '/products/foodstuff-fmcg/sauces-condiments/'],
  ['/products/foodstuff-fmcg/honey-jams-syrups', '/products/foodstuff-fmcg/'],
  ['/products/foodstuff-fmcg/mouth-fresheners', '/products/foodstuff-fmcg/'],
  ['/products/foodstuff-fmcg/incense-pooja-items', '/products/foodstuff-fmcg/household-home-care/'],
  ['/products/foodstuff-fmcg/personal-care-household', '/products/foodstuff-fmcg/personal-care/'],
  ['/products/oilseeds/sesame-seeds-white', '/products/oilseeds/hulled-white-sesame/'],
  ['/products/oilseeds/black-sesame-seeds', '/products/oilseeds/black-sesame/'],
  ['/products/oilseeds/groundnut-kernels', '/products/oilseeds/raw-groundnuts/'],
  ['/products/oilseeds/soybean', '/products/oilseeds/soybeans/'],
  ['/products/oilseeds/castor-seeds', '/products/oilseeds/'],
  ['/products/oilseeds/safflower-other-oilseeds', '/products/oilseeds/'],
  ['/products/herbs/kasuri-methi', '/products/indian-spices/kasuri-methi/'],
  ['/products/herbs/senna-leaves-pods', '/products/herbs-botanicals/'],
  ['/products/herbs/ashwagandha-root', '/products/herbs-botanicals/ashwagandha-root/'],
  ['/products/herbs/henna-powder', '/products/herbs-botanicals/'],
  ['/products/herbs/neem-leaves', '/products/herbs-botanicals/neem-leaves/'],
  ['/products/herbs/ayurvedic-herbs', '/products/herbs-botanicals/'],
  ['/products/dehydrated-products/dehydrated-onion', '/products/dehydrated-onion-garlic/dehydrated-white-onion-flakes/'],
  ['/products/dehydrated-products/dehydrated-garlic', '/products/dehydrated-onion-garlic/dehydrated-garlic-flakes/'],
  ['/products/other-products/psyllium-husk', '/products/superfoods-functional-seeds/psyllium-husk/'],
  ['/products/other-products/jaggery', '/products/foodstuff-fmcg/jaggery/'],
  ['/products/other-products/phool-makhana', '/products/foodstuff-fmcg/makhana-healthy-snacks/'],
  ['/products/other-products/besan-gram-flour', '/products/flours-milling/besan/'],
  ['/products/other-products/poha-beaten-rice', '/products/flours-milling/poha-flattened-rice/'],
  ['/products/other-products/semolina-wheat-flour', '/products/flours-milling/sooji-rava/'],
  ['/products/other-products/sago-sabudana', '/products/flours-milling/sabudana-tapioca-pearls/'],
  ['/products/other-products/dried-coconut', '/products/coconut-products/desiccated-coconut/'],
  ['/products/other-products/dried-rose-petals', '/products/herbs-botanicals/rose-flowers/'],
  ['/products/other-products/corn-flakes', '/products/foodstuff-fmcg/'],
  ['/products/raisins-dry-fruits/raisins-green', '/products/raisins/green-raisins/'],
  ['/products/fruits-vegetables/tamarind', '/products/'],
  ['/products/fruits-vegetables/fresh-onions', '/products/'],
  ['/products/fruits-vegetables/fresh-fruits-vegetables', '/products/'],
  ['/products/animal-bird-feed/cattle-feed', '/products/oilseeds/mustard-meal/'],
  // Cross-listed products: the second category path points at the one canonical page.
  ['/products/oilseeds/mustard-seeds', '/products/indian-spices/mustard-seeds/'],
  ['/products/herbs-botanicals/psyllium-seeds', '/products/superfoods-functional-seeds/psyllium-seeds/'],
  ['/products/herbs-botanicals/basil-seeds', '/products/superfoods-functional-seeds/basil-seeds/'],
  ['/products/herbs-botanicals/moringa-seeds', '/products/superfoods-functional-seeds/moringa-seeds/'],
  ['/products/herbs-botanicals/psyllium-husk', '/products/superfoods-functional-seeds/psyllium-husk/'],
  ['/products/herbs-botanicals/psyllium-husk-powder', '/products/superfoods-functional-seeds/psyllium-husk-powder/'],
  ['/products/animal-bird-feed/wheat-bran', '/products/flours-milling/wheat-bran/'],
  ['/products/animal-bird-feed/rice-bran', '/products/flours-milling/rice-bran/'],
  ['/products/animal-bird-feed/cottonseed-meal', '/products/oilseeds/cottonseed-meal/'],
  ['/products/animal-bird-feed/mustard-meal', '/products/oilseeds/mustard-meal/'],
  ['/products/blended-spices', '/products/indian-spices/'],
  ['/products/pulses-grains', '/products/pulses-legumes/'],
  ['/products/herbs', '/products/herbs-botanicals/'],
  ['/products/dehydrated-products', '/products/dehydrated-onion-garlic/'],
  ['/products/other-products', '/products/'],
  ['/products/raisins-dry-fruits', '/products/raisins/'],
  ['/products/fruits-vegetables', '/products/'],
  ['/products/private-label-oem', '/private-label/'],
  ['/products/blended-spices/:path+', '/products/indian-spices/'],
  ['/products/pulses-grains/:path+', '/products/pulses-legumes/'],
  ['/products/herbs/:path+', '/products/herbs-botanicals/'],
  ['/products/dehydrated-products/:path+', '/products/dehydrated-onion-garlic/'],
  ['/products/other-products/:path+', '/products/'],
  ['/products/raisins-dry-fruits/:path+', '/products/raisins/'],
  ['/products/fruits-vegetables/:path+', '/products/'],
  // Oils removed on client request, 17 Oct 2026
  ['/products/herbs-botanicals/mentha-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/peppermint-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/spearmint-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/lemongrass-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/palmarosa-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/citronella-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/eucalyptus-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/basil-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/ajwain-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/cumin-seed-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/coriander-seed-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/turmeric-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/ginger-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/vetiver-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/patchouli-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/geranium-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/rose-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/karanj-oil', '/products/herbs-botanicals/'],
  ['/products/herbs-botanicals/mahua-oil', '/products/herbs-botanicals/'],
  ['/products/foodstuff-fmcg/cooking-oils', '/products/foodstuff-fmcg/'],
  ['/blog/brc-fda-certified-spice-exporter-india', '/blog/'],
  // Searched-for URLs that never existed: send them to the page that answers the search.
  ['/turmeric-powder-exporter-in-india', '/turmeric-exporter-in-india/'],
  ['/products/rice/basmati-rice', '/basmati-rice-exporter-in-india/'],
  ['/products/indian-spices/turmeric-finger', '/products/indian-spices/turmeric-fingers/'], // guessed singular; the live page is plural
  ['/products/indian-spices/red-chilli-whole', '/red-chilli-exporter-in-india/'],
  ['/mixed-container-exporter-india', '/mixed-container/'],
];
