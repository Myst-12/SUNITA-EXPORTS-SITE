// Homepage copy, kept in one place so wording changes don't touch layout code.
export const HOME = {
  hero: {
    title: 'Indian spices exporter & supplier, shipping worldwide',
    lead: 'Indian spices, rice, pulses and grocery exporter, supplier and manufacturer. We source from India’s growing belts, process at our own units, grade to your specification, and pack in bulk, under your own label or in one mixed container.',
    // Phones show the short lead and only the first part of the trust line, so the first screen isn't crowded.
    leadShort: 'Spices, rice, pulses and Indian groceries, packed in bulk, under your own label or in one mixed container.',
    // The Star Export House status leads the trust line (it also sits under the name in the header).
    trust: 'Govt. recognised Star Export House · Since 2010 · 40+ countries',
    certs: 'ISO 22000 · ISO 9001 · Kosher · FSSAI · APEDA · Spices Board',
    cta: 'Explore our products',
    ctaFmcg: 'Order FMCG online',
    image: '/images/hero/spices-wood.webp', // AI-generated illustration
    imageAlt: 'Bowls of colourful Indian spices on a dark wooden table',
  },
  process: {
    title: 'From India’s growing belts to your port',
    text: 'Every step happens under one roof in Mumbai, so a single team answers for quality, timing and paperwork.',
    image: '/images/catalog/process-facility.webp',
    imageAlt: 'Clean food processing line with optical sorting machines',
    steps: [
      { title: 'Source', text: 'Direct from growing belts such as Unjha, Guntur, Kerala and Punjab.' },
      { title: 'Clean & grade', text: 'Destoner, gravity separator, Sortex and pulveriser lines, to your specification.' },
      { title: 'Pack', text: 'Bulk bags, retail packs or your own label, from 50 g to 50 kg.' },
      { title: 'Ship', text: 'Sealed and documented at Nhava Sheva, alone or in one mixed container.' },
    ],
  },
  categories: {
    title: 'What we export',
    // Counts come from the catalogue, so they stay right as products are added or removed.
    text: (cats, items) => `${cats} categories and ${items} products, each with its own specification sheet. Bulk, retail packs or private label.`,
    link: 'View all products',
  },
  directors: {
    quote: 'We’re a business bringing the taste of India’s farms to kitchens around the world — and every buyer is treated like family.',
    paras: [
      'We started Sunita Agri Exports in 2010 with one promise to our buyers: what we show in the sample is what arrives in the container. Today, that promise still decides how we source, grade and pack every order.',
      'Whether you buy one mixed container of groceries or a full load of spices, you deal with us directly — one team in Mumbai answering for quality, timing and paperwork.',
    ],
    sign: 'Alok Dhanuka & Ankit Dhanuka, Directors',
    people: [
      { name: 'Alok Dhanuka', role: 'Director', image: '/images/team/alok-dhanuka.webp' },
      { name: 'Ankit Dhanuka', role: 'Director', image: '/images/team/ankit-dhanuka.webp' },
    ],
  },
  certificates: { title: 'Certified & registered', link: 'View certificates' },
  exhibitions: {
    title: 'Exhibition highlights',
    text: 'We meet buyers at international food fairs every year. Come and see our samples at the next one.',
    // Add more photos here (public/images/exhibitions/) — the strip scrolls sideways.
    photos: [
      { src: '/images/exhibitions/stand-n10-e23.webp', alt: 'Sunita Agri Exports stand N10-E23 in the India pavilion at Gulfood, Dubai', caption: 'Gulfood, Dubai · Stand N10-E23' },
      { src: '/images/exhibitions/expo-01.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-02.webp', alt: 'Sunita Agri Exports team with buyers at Vietfood & Beverage · India pavilion', caption: 'Vietfood & Beverage · India pavilion' },
      { src: '/images/exhibitions/expo-03.webp', alt: 'Sunita Agri Exports team with buyers at WorldFood Istanbul', caption: 'WorldFood Istanbul' },
      { src: '/images/exhibitions/expo-04.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-05.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-06.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-07.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-08.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-09.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-10.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-11.webp', alt: 'Sunita Agri Exports team with buyers at Vietfood & Beverage · India pavilion', caption: 'Vietfood & Beverage · India pavilion' },
      { src: '/images/exhibitions/expo-12.webp', alt: 'Sunita Agri Exports team with buyers at WorldFood Istanbul', caption: 'WorldFood Istanbul' },
      { src: '/images/exhibitions/expo-13.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-14.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-15.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-16.webp', alt: 'Sunita Agri Exports team meeting buyers at an international food fair', caption: 'Meeting buyers at our stand' },
      { src: '/images/exhibitions/expo-17.webp', alt: 'Sunita Agri Exports team with buyers at WorldFood Istanbul', caption: 'WorldFood Istanbul' },
    ],
    follow: 'Follow us',
  },
  reach: {
    title: 'From Mumbai to 40+ countries',
    text: 'Regular sailings from Nhava Sheva to North America, the Gulf, the UK and Europe, East Asia, Australia, New Zealand and East Africa — with labels and documents for each market. These are the markets we ship to most, each with its own buyer guide.',
    link: 'Our export markets',
    globeLabel: 'Globe showing shipping routes from Mumbai to export markets worldwide',
  },
  quote: {
    title: 'Tell us what you need',
    text: 'Send your product list and we will reply with FOB or CIF prices within 24 hours.',
    cta: 'Get a quote',
    sample: 'Request a sample',
    whatsapp: 'or message us on WhatsApp',
  },
};
