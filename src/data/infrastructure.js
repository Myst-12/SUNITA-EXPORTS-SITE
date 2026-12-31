// Our processing units and factory photographs: shown on /infrastructure/ and, as proof of processing, on the product
// and "exporter in India" pages of the products each unit handles.
// Factory photographs only, twelve so the grid fills evenly at four and at two across.
// Optional factory video for /infrastructure/. Leave null until a real video exists; fill it in to show the video
// and its VideoObject markup: { title, description, thumbnailUrl, uploadDate: '2026-12-01', duration: 'PT1M30S', contentUrl or embedUrl }.
export const VIDEO = null;

export const GALLERY = [
  { img: '/images/infrastructure/grinding-line.webp', alt: 'Grinding and sieving line' },
  { img: '/images/infrastructure/grinding-hall.webp', alt: 'Cleaning and grinding machinery in the factory hall' },
  { img: '/images/infrastructure/cleaning-plant.webp', alt: 'Cleaning plant with elevators and bins' },
  { img: '/images/infrastructure/pulveriser-line.webp', alt: 'Pulveriser and blending line' },
  { img: '/images/infrastructure/milling-floor.webp', alt: 'Milling floor with grinders and screw conveyors' },
  { img: '/images/infrastructure/processing-line.webp', alt: 'Cleaning and grading line with storage bins' },
  { img: '/images/infrastructure/colour-sorter.webp', alt: 'Optical colour sorter' },
  { img: '/images/infrastructure/warehouse-hall.webp', alt: 'Covered storage hall with bagged produce' },
  { img: '/images/infrastructure/sifter-line.webp', alt: 'Sifter, cyclone and pulveriser in the grinding plant' },
  { img: '/images/infrastructure/bag-store.webp', alt: 'Palletised bags in the warehouse' },
  { img: '/images/infrastructure/sack-store.webp', alt: 'Bagged goods stacked on pallets' },
  { img: '/images/infrastructure/container-loading.webp', alt: 'Loading a container for export' },
];

// Photos for the short "processed at our unit" block: sorting, cleaning, grinding.
export const PROOF_PHOTOS = ['/images/infrastructure/colour-sorter.webp', '/images/infrastructure/cleaning-plant.webp', '/images/infrastructure/grinding-line.webp']
  .map((img) => GALLERY.find((g) => g.img === img));


import { labelInSentence as inSentence } from '@/lib/sentenceCase';

// A powder page says what is bought before grinding, not the powder itself.
const raw = (what, material) => (/powder/i.test(what) ? material : inSentence(what));

export const UNITS = {
  unjha: {
    place: 'Unjha, Gujarat',
    title: 'Cleaned, sorted and packed at our Unjha factories',
    text: (what) => `We run two factories at Unjha in north Gujarat, India’s largest seed-spice market. We buy ${raw(what, 'the seed')} in the Unjha market yard and process every lot in our own units within days of arrival: pre-cleaning and destoning, gravity separation, Sortex optical colour sorting, grinding where needed, and packing in bulk, retail or private-label formats.`,
  },
  guntur: {
    place: 'Guntur, Andhra Pradesh',
    title: 'Processed at our Guntur chilli unit',
    text: (what) => `Our processing unit at Guntur in Andhra Pradesh sits in India’s largest chilli market. We buy ${raw(what, 'the chillies')} there, then clean, grade for colour and heat, grind where needed and pack every lot in our own unit, so lots move from the market yard to the container quickly.`,
  },
  nizamabad: {
    place: 'Nizamabad, Telangana',
    title: 'Processed at our Nizamabad turmeric unit',
    text: (what) => `Our processing unit at Nizamabad in Telangana is in one of India’s main turmeric belts. Every lot of ${inSentence(what)} is cleaned, graded, ground where needed and packed in our own unit, with curcumin, lead and residues tested per lot.`,
  },
};

export const BY_UNIT = {
  unjha: ['cumin-seeds', 'cumin-powder', 'shahi-jeera', 'fennel-seeds', 'fennel-powder', 'coriander-seeds', 'coriander-powder', 'fenugreek-seeds', 'fenugreek-powder', 'ajwain-seeds', 'ajwain-powder', 'mustard-seeds', 'mustard-powder', 'dill-seeds', 'celery-seeds', 'nigella-seeds', 'hulled-white-sesame', 'natural-white-sesame', 'black-sesame'],
  guntur: ['guntur-chilli', 's10-chilli', '334-chilli', 'teja-chilli', 'byadgi-chilli', 'kashmiri-chilli', 'wrinkled-273-chilli', 'resham-patti-chilli', 'endo-5-chilli', 'wonder-hot-chilli', 'dd-chilli', 'red-chilli-powder', 'kashmiri-chilli-powder', 'byadgi-chilli-powder', 'guntur-chilli-powder', 'teja-chilli-powder', 'red-chilli-flakes', 'chilli-seeds'],
  nizamabad: ['turmeric-fingers', 'turmeric-powder', 'nizamabad-turmeric', 'cut-turmeric'],
};
export const unitForProduct = (slug) => Object.keys(BY_UNIT).find((u) => BY_UNIT[u].includes(slug)) || null;
