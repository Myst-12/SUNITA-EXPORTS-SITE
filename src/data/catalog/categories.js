/**
 * The 14 approved main categories (docs/product-taxonomy.xlsx → Category Master), in display order.
 * `subcategories` lists only the subcategories that have products in the Product List sheet.
 * Private Label & OEM is a service area, not a product range: it links to /private-label/.
 */

export const categoryList = [
  {
    slug: 'indian-spices',
    name: 'Indian Spices',
    shortName: 'Spices',
    image: '/images/catalog/categories/indian-spices.webp',
    description:
      'Whole spices, spice powders, masala blends and cut spices from India’s main growing regions — machine-cleaned, Sortex-graded and steam-sterilised on request.',
    metaTitle: 'Indian Spices List: Whole, Ground & Masalas',
    metaDescription:
      'Exporter of Indian whole spices, powders and masalas: cumin, coriander, turmeric, pepper, cardamom and Guntur, Teja and Byadgi chilli. Bulk or private label.',
    subcategories: [
      { slug: 'whole-spices', name: 'Whole Spices' },
      { slug: 'spice-powders', name: 'Spice Powders & Masalas' },
    ],
  },
  {
    slug: 'herbs-botanicals',
    name: 'Herbs & Botanicals',
    shortName: 'Herbs',
    image: '/images/catalog/categories/herbs-botanicals.webp',
    description:
      'Roots, rhizomes, barks, leaves, fruits, seeds, gums and resins used by herbal, Ayurvedic, cosmetic and extraction companies — identity-checked by botanical name.',
    metaTitle: 'Indian Herbs List: Roots, Leaves & Extracts',
    metaDescription:
      'Ashwagandha, shatavari, amla, haritaki, tulsi, moringa, guggul, gum karaya and 100+ Indian herbs and botanicals, supplied by botanical name in bulk.',
    subcategories: [
      { slug: 'roots-root-products', name: 'Roots & Root Products' },
      { slug: 'rhizomes', name: 'Rhizomes' },
      { slug: 'barks-woods', name: 'Barks & Woods' },
      { slug: 'leaves-leaf-products', name: 'Leaves & Leaf Products' },
      { slug: 'fruits-fruit-products', name: 'Fruits & Fruit Products' },
      { slug: 'seeds-seed-products', name: 'Seeds & Seed Products' },
      { slug: 'gums-botanical-resins', name: 'Gums & Botanical Resins' },
      { slug: 'botanical-extracts', name: 'Botanical Extracts' },
      { slug: 'henna-natural-dyes', name: 'Henna & Natural Dyes' },
      { slug: 'specialty-functional-botanicals', name: 'Specialty & Functional Botanicals' },
    ],
  },
  {
    slug: 'dehydrated-onion-garlic',
    name: 'Dehydrated Onion, Garlic & Vegetables',
    shortName: 'Dehydrated',
    image: '/images/catalog/categories/dehydrated-onion-garlic.webp',
    description:
      'Dried onion and garlic from Gujarat in every standard cut, crisp fried onion, and dehydrated vegetables: tomato, beetroot, spinach, carrot, cabbage, potato, green chilli, okra and bitter gourd.',
    metaTitle: 'Dehydrated Onion, Garlic & Vegetables: Range & Specs',
    metaDescription:
      'Dehydrated onion and garlic flakes, granules and powder, fried onion, and tomato, beetroot, carrot, cabbage, potato and spinach powder or flakes from India.',
    subcategories: [
      { slug: 'dehydrated-onion', name: 'Dehydrated Onion' },
      { slug: 'dehydrated-garlic', name: 'Dehydrated Garlic' },
      { slug: 'dehydrated-vegetables', name: 'Dehydrated Vegetables' },
    ],
  },
  {
    slug: 'coconut-products',
    name: 'Coconut Products',
    shortName: 'Coconut',
    image: '/images/catalog/categories/coconut-products.webp',
    description:
      'Desiccated coconut and dry copra from Kerala, Tamil Nadu and Karnataka, and cocopeat blocks — for bakery, sweets, oil mills and growers.',
    metaTitle: 'Desiccated Coconut, Copra & Cocopeat Range',
    metaDescription:
      'Exporter of desiccated coconut, edible and milling dry copra, and cocopeat blocks from South India, in bulk and private-label packs.',
    subcategories: [{ slug: 'dried-coconut-derivatives', name: 'Coconut Products' }],
  },
  {
    slug: 'pulses-legumes',
    name: 'Pulses & Legumes',
    shortName: 'Pulses',
    image: '/images/catalog/categories/pulses-legumes.webp',
    description:
      'Chickpeas, pigeon peas, moong, urad, lentils, peas and beans — whole or split, skin-on or skinless, polished or unpolished — cleaned and graded for export.',
    metaTitle: 'Indian Pulses & Lentils: Range & Specs',
    metaDescription:
      'Kabuli and desi chickpeas, chana dal, toor dal, moong, urad, masoor, rajma, lobia and other Indian pulses in 25/50 kg bags or retail packs.',
    subcategories: [
      { slug: 'chickpeas-chana', name: 'Chickpeas / Chana' },
      { slug: 'pigeon-peas-tur-arhar', name: 'Pigeon Peas / Tur / Arhar' },
      { slug: 'green-gram-moong', name: 'Green Gram / Moong' },
      { slug: 'black-gram-urad', name: 'Black Gram / Urad' },
      { slug: 'lentils-masoor', name: 'Lentils / Masoor' },
      { slug: 'peas-beans-other-pulses', name: 'Peas, Beans & Other Pulses' },
    ],
  },
  {
    slug: 'rice',
    name: 'Rice',
    shortName: 'Rice',
    image: '/images/catalog/categories/rice.webp',
    description:
      'Basmati varieties (1121, 1509, 1718, traditional) and non-basmati varieties (IR64, Sona Masuri, Ponni and more), in raw, steam, parboiled, sella, brown and broken forms.',
    metaTitle: 'Indian Rice Varieties: Basmati & Non-Basmati',
    metaDescription:
      'Indian rice exporter: 1121, 1509, 1718 and traditional basmati; IR64, Sona Masuri, Ponni, Matta and other non-basmati; raw, steam, parboiled, sella and broken.',
    subcategories: [
      { slug: 'basmati-rice', name: 'Basmati Rice' },
      { slug: 'non-basmati-rice', name: 'Non-Basmati Rice' },
      { slug: 'processing-forms', name: 'Processing Forms' },
    ],
  },
  {
    slug: 'flours-milling',
    name: 'Flours, Millets & Staples',
    shortName: 'Flours',
    image: '/images/catalog/categories/flours-milling.webp',
    description:
      'Chakki atta, maida, sooji, besan and other flours; whole millets such as ragi, jowar, bajra and foxtail; poha, sabudana, dalia and starches; plus wheat and rice bran.',
    metaTitle: 'Indian Flours & Millets: Atta, Besan, Ragi, Poha',
    metaDescription:
      'Indian flour and millet exporter: chakki atta, besan, maida, sooji, ragi, jowar, bajra and foxtail millet, poha, sabudana, dalia, corn and tapioca starch.',
    subcategories: [
      { slug: 'wheat-flour', name: 'Wheat Flour' },
      { slug: 'pulse-rice-millet-flours', name: 'Pulse, Rice & Millet Flours' },
      { slug: 'whole-millets', name: 'Whole Millets' },
      { slug: 'flakes-grits-starches', name: 'Poha, Sabudana, Dalia & Starches' },
      { slug: 'milling-by-products', name: 'Milling By-products' },
    ],
  },
  {
    slug: 'oilseeds',
    name: 'Oilseeds & Oilseed Products',
    shortName: 'Oilseeds',
    image: '/images/catalog/categories/oilseeds.webp',
    description:
      'Hulled, natural, black and roasted sesame; Java, Bold, blanched and roasted peanuts; soybeans, flax, niger, sunflower and safflower seeds; and oilseed meals and de-oiled cakes for feed manufacturers.',
    metaTitle: 'Sesame, Groundnut & Oilseeds Range',
    metaDescription:
      'Hulled, natural, black and roasted sesame, Java and Bold peanuts, blanched peanuts, soybeans, flax, niger and safflower seeds, and oilseed meals from India.',
    subcategories: [
      { slug: 'sesame-seeds', name: 'Sesame Seeds' },
      { slug: 'groundnuts-other-oilseeds', name: 'Groundnuts & Other Oilseeds' },
      { slug: 'oilseed-meals-de-oiled-cakes', name: 'Oilseed Meals & De-oiled Cakes' },
    ],
  },
  {
    slug: 'indian-coffee',
    name: 'Indian Coffee',
    shortName: 'Coffee',
    image: '/images/catalog/categories/indian-coffee.webp',
    description:
      'Shade-grown Indian Arabica and Robusta from Karnataka, Kerala and Tamil Nadu — green beans in Coffee Board grades, and roasted or ground coffee.',
    metaTitle: 'Indian Coffee: Arabica, Robusta & Roasted',
    metaDescription:
      'Indian green coffee beans (Arabica Plantation, Cherry, Monsooned Malabar; Robusta Parchment, Cherry, Kaapi Royale), roasted beans and ground coffee.',
    subcategories: [{ slug: 'coffee-products', name: 'Coffee Products' }],
  },
  {
    slug: 'superfoods-functional-seeds',
    name: 'Superfoods & Functional Seeds',
    shortName: 'Superfoods',
    image: '/images/catalog/categories/superfoods-functional-seeds.webp',
    description:
      'Psyllium seeds, husk and husk powder, moringa seeds and leaf powder, chia, basil, garden cress, pumpkin and watermelon seeds, makhana, quinoa and amaranth for health-food, supplement and beverage brands.',
    metaTitle: 'Psyllium, Moringa & Superfood Seeds Range',
    metaDescription:
      'Psyllium husk (85–99% purity) and powder, moringa powder, chia, basil and pumpkin seeds, makhana, quinoa and amaranth exported from India in bulk.',
    subcategories: [
      { slug: 'psyllium-products', name: 'Psyllium Products' },
      { slug: 'moringa-functional-seeds', name: 'Moringa & Functional Seeds' },
      { slug: 'quinoa-amaranth', name: 'Quinoa & Amaranth' },
    ],
  },
  {
    slug: 'animal-bird-feed',
    name: 'Animal & Bird Feeds',
    shortName: 'Feeds',
    image: '/images/catalog/categories/animal-bird-feed.webp',
    description:
      'Feed maize, sorghum and millet, oilseed meals, brans and bird-feed seeds — sold for animal feed use only and labelled that way on every contract.',
    metaTitle: 'Animal & Bird Feed Ingredients Range',
    metaDescription:
      'Feed maize, feed sorghum, feed millet, cottonseed meal, mustard meal, rice bran, wheat bran, bird-feed millet, canary seed and seed mixes from India.',
    subcategories: [
      { slug: 'feed-grains', name: 'Feed Grains' },
      { slug: 'meals-milling-by-products', name: 'Meals & Milling By-products' },
      { slug: 'bird-feed-ingredients', name: 'Bird Feed Ingredients' },
    ],
  },
  {
    slug: 'foodstuff-fmcg',
    name: 'Foodstuff & FMCG',
    shortName: 'FMCG',
    image: '/images/catalog/categories/foodstuff-fmcg.webp',
    description:
      'Packaged Indian groceries for importers and supermarkets — flours, staples, snacks, sweets, ready-to-eat, pickles, tea, oils, personal and home care — consolidated with bulk products in one container.',
    metaTitle: 'Indian FMCG & Packaged Food Exporter',
    metaDescription:
      'Indian FMCG and grocery export: packaged atta, rice, dals, masalas, biscuits, namkeen, sweets, ready-to-eat meals, pickles, tea and more.',
    flat: true, // one product family per subcategory, so the page lists families without subcategory headings
    subcategories: [
      { slug: 'atta-flour', name: 'Atta & Flour' },
      { slug: 'rice-staples', name: 'Rice & Staples' },
      { slug: 'pulses-legumes', name: 'Pulses & Legumes' },
      { slug: 'spices-masala', name: 'Spices & Masala' },
      { slug: 'biscuits-bakery', name: 'Biscuits & Bakery' },
      { slug: 'snacks-namkeen', name: 'Snacks & Namkeen' },
      { slug: 'sweets-desserts', name: 'Sweets & Desserts' },
      { slug: 'ready-to-eat', name: 'Ready-to-Eat' },
      { slug: 'pickles-chutneys', name: 'Pickles & Chutneys' },
      { slug: 'papad', name: 'Papad' },
      { slug: 'tea', name: 'Tea' },
      { slug: 'coffee', name: 'Coffee' },
      { slug: 'beverages', name: 'Beverages' },
      { slug: 'dairy', name: 'Dairy' },
      { slug: 'sauces', name: 'Sauces' },
      { slug: 'jaggery', name: 'Jaggery' },
      { slug: 'healthy-snacks', name: 'Healthy Snacks' },
      { slug: 'personal-care', name: 'Personal Care' },
      { slug: 'household-home-care', name: 'Household & Home Care' },
      { slug: 'oils-ghee', name: 'Oils & Ghee' },
      { slug: 'dry-fruits', name: 'Dry Fruits & Nuts' },
      { slug: 'mukhwas', name: 'Mukhwas & Confectionery' },
      { slug: 'dehydrated-vegetables', name: 'Dehydrated Vegetables' },
      { slug: 'pooja', name: 'Pooja Items' },
      { slug: 'ayurveda', name: 'Ayurveda & Health' },
      { slug: 'kitchenware', name: 'Kitchenware' },
    ],
  },
  {
    slug: 'jaggery-natural-sweeteners',
    name: 'Jaggery & Natural Sweeteners',
    shortName: 'Jaggery',
    image: '/images/catalog/categories/jaggery-natural-sweeteners.webp',
    description:
      'Cane jaggery in blocks, cubes, powder and liquid, plus organic, palm, date-palm and coconut jaggery — unrefined Indian sweeteners in bulk, retail or private-label packs.',
    metaTitle: 'Jaggery Range: Blocks, Cubes, Powder & Liquid',
    metaDescription:
      'Exporter of Indian jaggery: gur blocks, jaggery cubes, jaggery powder, organic jaggery, liquid jaggery, palm jaggery, date-palm jaggery and coconut sugar.',
    subcategories: [{ slug: 'jaggery-products', name: 'Jaggery Products' }],
  },
  {
    slug: 'raisins',
    name: 'Raisins & Cashew Nuts',
    shortName: 'Raisins & Cashews',
    image: '/images/catalog/categories/raisins.webp',
    description:
      'Green, golden and black raisins from Sangli, Nashik and Vijayapura, and cashew kernels from W180 to pieces, graded by size and colour for retail, bakery and confectionery buyers.',
    metaTitle: 'Indian Raisins & Cashew Nuts: Grades & Specs',
    metaDescription:
      'Indian green, golden and black raisins and cashew kernels (W180, W240, W320, splits and pieces), graded and packed in cartons, tins or retail packs.',
    subcategories: [
      { slug: 'raisin-products', name: 'Raisin Products' },
      { slug: 'cashew-kernels', name: 'Cashew Nuts' },
    ],
  },
  {
    slug: 'private-label-oem',
    name: 'Private Label & OEM',
    shortName: 'Private Label',
    image: '/images/scenes/pack-kraft-pouch.webp',
    href: '/private-label/',
    service: true,
    description:
      'Private-label sourcing, custom packaging, multi-product containers, samples and export documentation — services around the products above, not separate products.',
    services: [
      { name: 'Private label sourcing', text: 'Indian food products packed under your brand, with your artwork, barcodes and label language.' },
      { name: 'Custom packaging', text: 'Pouches, jars, cartons and bags in the sizes your market needs, from 50 g retail packs to 50 kg sacks.' },
      { name: 'Multi-product container planning', text: 'Many products and categories combined in one 20 ft or 40 ft container.', href: '/mixed-container/' },
      { name: 'Specifications & samples', text: 'Specification sheets for every product and pre-shipment samples on request.' },
      { name: 'Export documentation', text: 'Invoice, packing list, certificate of origin, phytosanitary and health certificates, CoA and buyer-specific documents.' },
    ],
  },
];
