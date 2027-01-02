/**
 * Single source of truth for company details, contact info and site-wide settings.
 * Change the domain here (or via NEXT_PUBLIC_SITE_URL) once it is purchased.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sunitaexports.com').replace(/\/$/, '');

// Leave empty until the GA4 property exists; analytics only loads when set.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';

// Web3Forms access key. Public by design: the free plan only accepts submissions sent from the
// visitor's browser, so the key ships in the page. It can only send mail to the owner's inbox.
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'd5c740fd-e3ee-4ac7-a23a-bd859dcacadc';

export const COMPANY = {
  name: 'Sunita Agri Exports',
  legalName: 'Sunita Agri Exports Pvt. Ltd.',
  shortName: 'Sunita Exports',
  tagline: 'Giving superior quality products to the world',
  foundingYear: 2010,
  status: 'Govt. Recognised Star Export House',
  countriesServed: '40+',
  description:
    'Mumbai-based exporter of Indian spices, rice, pulses, oilseeds, herbs, dehydrated products and Indian FMCG groceries since 2010. Govt. recognised Star Export House shipping consolidated and full containers to 40+ countries.',
  logo: '/images/logo-mark.png',
};

// Completed years: only the founding year is on record, not the month, so the current year does not count yet.
export const yearsInBusiness = () => new Date().getFullYear() - COMPANY.foundingYear - 1;

export const CONTACT = {
  email: 'sunitaexportsindia@gmail.com', // main inbox: replies, form alerts
  emails: ['sales@sunitaexports.com', 'sunitaexportsindia@gmail.com'], // both shown wherever the site lists an email
  // Every number here is shown wherever the site lists its phones: the header, the footer, company
  // facts, the vCard, llms.txt and help-index. The FIRST entry is special and must stay 81692 82942:
  // it is the WhatsApp number, the schema phone, and the one on the quote, privacy and terms pages.
  phones: [
    { label: 'Sales & WhatsApp', display: '+91 81692 82942', tel: '+918169282942' },
    { label: 'Sales', display: '+91 90040 41889', tel: '+919004041889' },
    { label: 'Sales', display: '+91 90047 57453', tel: '+919004757453' },
  ],
  // Only number shown on the Get a Quote page (owner instruction).
  quotePhone: { display: '+91 81692 82942', tel: '+918169282942' },
  // Every WhatsApp button on the site goes to this number (owner instruction).
  whatsapp: '918169282942',
  whatsappDisplay: '+91 81692 82942',
  whatsappMessage: 'Hello Sunita Agri Exports, I would like a quotation for',
  hours: 'Mon – Sat, 10:00 – 19:00 IST',
  address: {
    street: '10th floor, 1014, Ghanshyam Enclave, Laljipada, Link Road, Kandivali (West)',
    city: 'Mumbai',
    region: 'Maharashtra',
    postalCode: '400067',
    country: 'India',
    countryCode: 'IN',
  },
  // UK office (website only; not on the brochure).
  ukOffice: {
    street: '8 Westburn Park',
    city: 'Edinburgh',
    postalCode: 'EH14 2RX',
    region: 'Scotland',
    country: 'United Kingdom',
    countryCode: 'GB',
  },
  geo: { lat: 19.2042, lng: 72.8347 },
  mapsQuery: 'Ghanshyam Enclave, Laljipada, Link Road, Kandivali West, Mumbai 400067',
  port: 'Nhava Sheva (JNPT), Mumbai',
};

// Directors, shown on /connect/ (opened by the brochure's contact QR). Each one's direct line; empty fields are not shown.
// Company emails are CONTACT.emails (shown together); CONTACT.email is the main inbox.
export const DIRECTORS = [
  { name: 'Alok Dhanuka', role: 'Director', image: '/images/team/alok-dhanuka-portrait.webp', phone: '+91 81692 82942', whatsapp: '+91 81692 82942' },
  { name: 'Ankit Dhanuka', role: 'Director', image: '/images/team/ankit-dhanuka-portrait.webp', phone: '+91 90040 41889', whatsapp: '+91 90040 41889' },
];

export const fullAddress = () => {
  const a = CONTACT.address;
  return `${a.street}, ${a.city} – ${a.postalCode}, ${a.region}, ${a.country}`;
};

export const ukAddress = () => {
  const a = CONTACT.ukOffice;
  return `${a.street}, ${a.city} ${a.postalCode}, ${a.region}, ${a.country}`;
};

export const ukMapsLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ukAddress())}`;

export const whatsappLink = (text = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapsEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapsQuery)}&output=embed`;

export const mapsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`;

// Shown as badges. Owner decision: display all (see risks.txt).
export const CERTIFICATIONS = [
  { key: 'iso', name: 'ISO 22000', full: 'ISO 22000 Food Safety Management' },
  { key: 'iso-9001', name: 'ISO 9001', full: 'ISO 9001:2015 Quality Management System' },
  { key: 'fssai', name: 'FSSAI', full: 'Food Safety and Standards Authority of India' },
  { key: 'apeda', name: 'APEDA', full: 'Agricultural & Processed Food Products Export Development Authority' },
  { key: 'spices-board', name: 'Spices Board India', full: 'Spices Board, Ministry of Commerce, Govt. of India' },
  { key: 'kosher', name: 'Kosher', full: 'Kosher Certification' },
  { key: 'star', name: 'Star Export House', full: 'Govt. of India Recognised Star Export House' },
];

// Real trade-fair participation. Add more as the client confirms them.
export const EXHIBITIONS = [
  {
    name: 'Gulfood',
    city: 'Dubai, UAE',
    venue: 'Dubai World Trade Centre',
    edition: '2026',
    stand: 'Hall N10 · Stand N10-E23',
    image: '/images/scenes/dubai.webp',
    verified: true,
  },
];

// Social profiles. Paste each URL when the client shares it; an icon only appears on the live site once its URL is set
// (in local development all icons show so the layout can be checked).
export const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029VbCqFBmCBtxJQp1BVC2s';

export const SOCIAL = [
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/sunita-agri-exports/' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/sunitaexportsindia/' },
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/SunitaExportsIndia' },
  { name: 'X', icon: 'x', url: 'https://x.com/SUNITAEXPORTS' },
  { name: 'WhatsApp Channel', icon: 'whatsapp', url: 'https://whatsapp.com/channel/0029VbCqFBmCBtxJQp1BVC2s' },
];
export const X_HANDLE = '@SUNITAEXPORTS';

// Other public profiles of the company (directories, trade fairs). Listed in the schema "sameAs" so search engines and
// AI tools connect them to this site; not shown as icons.
// Google Business Profile (verified). Share link from the profile itself.
export const GOOGLE_PROFILE = 'https://share.google/37cXHMPWdXzbOXzyL';

// Wikidata entry for the company. Leave empty until the entry exists: an empty value is dropped from the schema.
export const WIKIDATA_URL = '';

// Other profiles to add to "sameAs" once they exist. Paste the real profile URL; an empty value is dropped, so nothing
// is published until you fill it in. Only add pages that are really the company's own profile.
export const APEDA_URL = '';
export const SPICES_BOARD_URL = '';
export const ALIBABA_URL = '';
export const GLOBALSOURCES_URL = '';

export const LISTINGS = [
  GOOGLE_PROFILE,
  'https://www.indiamart.com/sunita-agri-exports-private-limited/',
  'https://www.justdial.com/jdmart/Mumbai/Sunita-Agri-Exports-Pvt-Ltd-Lalji-Pada-Police-Station/022PXX22-XX22-210517121019-L6V6_BZDET/catalogue',
  // The company's own ExportersIndia profile (same directors and address).
  'https://www.exportersindia.com/sunita-agri-exports-11546738/',
  WIKIDATA_URL,
  APEDA_URL,
  SPICES_BOARD_URL,
  ALIBABA_URL,
  GLOBALSOURCES_URL,
].filter(Boolean);

// "🇺🇸" -> "US" (emoji flags don't render on Windows, so we show codes instead).
export const flagCode = (flag = '') =>
  [...flag].map((c) => String.fromCharCode(c.codePointAt(0) - 0x1f1e6 + 65)).join('');
