/**
 * JSON-LD Schema Generators
 * Sunita Agri Exports Pvt. Ltd.
 */

import { SITE_URL, COMPANY as SITE_COMPANY, CONTACT, SOCIAL, LISTINGS, DIRECTORS } from '@/config/site';
import { certificates } from '@/data/certificates';
import { exportDestinations } from '@/data/countries';
import { productCategories } from '@/data/products';

const COMPANY = {
  name: SITE_COMPANY.legalName,
  legalName: SITE_COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}${SITE_COMPANY.logo}`,
  phone: CONTACT.phones[0].tel,
  email: CONTACT.emails,
  address: {
    streetAddress: CONTACT.address.street,
    addressLocality: CONTACT.address.city,
    addressRegion: CONTACT.address.region,
    postalCode: CONTACT.address.postalCode,
    addressCountry: CONTACT.address.countryCode,
  },
  ukAddress: {
    streetAddress: CONTACT.ukOffice.street,
    addressLocality: CONTACT.ukOffice.city,
    addressRegion: CONTACT.ukOffice.region,
    postalCode: CONTACT.ukOffice.postalCode,
    addressCountry: CONTACT.ukOffice.countryCode,
  },
  foundingDate: String(SITE_COMPANY.foundingYear),
  description: SITE_COMPANY.description,
  sameAs: [...SOCIAL.map((s) => s.url).filter(Boolean), ...LISTINGS], // only profiles that exist
};

/** WebSite: the site's name for Google's site-name display. Homepage only. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_COMPANY.name,
    alternateName: COMPANY.legalName,
    url: `${SITE_URL}/`,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/products/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

/** Stable id: Product schema and other pages point at the Organization by this id instead of repeating it. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** The Organization, sent on every page by the layout. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: [SITE_COMPANY.name, SITE_COMPANY.shortName, 'Sunita Agri Exports Private Limited'],
    url: COMPANY.url,
    logo: COMPANY.logo,
    foundingDate: COMPANY.foundingDate,
    description: COMPANY.description,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.phone,
      email: COMPANY.email,
      contactType: 'sales',
      availableLanguage: ['English', 'Hindi'],
      areaServed: 'Worldwide',
    },
    address: [
      { '@type': 'PostalAddress', ...COMPANY.address },
      { '@type': 'PostalAddress', ...COMPANY.ukAddress },
    ],
    sameAs: COMPANY.sameAs,
    // Credentials on every page (not only the long version) so AI assistants and Google see them early.
    hasCredential: certificates.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.name, credentialCategory: 'certification', recognizedBy: { '@type': 'Organization', name: c.body || c.issuer } })),
  };
}

/**
 * The long lists (directors, product areas, countries, certificates) for About, Certifications and Company facts.
 * Same @id as the layout's Organization and no field repeated, so the two read as one company.
 */
export function organizationDetailsSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: COMPANY.name,
    // Who runs it, what it knows and where it sells: the facts AI assistants use to describe a company.
    employee: DIRECTORS.map((d) => ({ '@type': 'Person', name: d.name, jobTitle: d.role })),
    knowsAbout: productCategories.map((c) => c.name),
    areaServed: exportDestinations.map((d) => ({ '@type': 'Place', name: d.name })),
    hasCertification: certificates.map((c) => ({ '@type': 'Certification', name: c.name, description: c.what, issuedBy: { '@type': 'Organization', name: c.body || c.issuer }, ...(c.regNo ? { identifier: c.regNo } : {}) })),
  };
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${COMPANY.url}/#business`,
    name: COMPANY.name,
    url: COMPANY.url,
    logo: COMPANY.logo,
    image: COMPANY.logo,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    description: COMPANY.description,
    foundingDate: COMPANY.foundingDate,
    address: {
      '@type': 'PostalAddress',
      ...COMPANY.address,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: String(CONTACT.geo.lat),
      longitude: String(CONTACT.geo.lng),
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00', // CONTACT.hours: Mon – Sat, 10:00 – 19:00 IST
      closes: '19:00',
    },
    areaServed: 'Worldwide',
    sameAs: COMPANY.sameAs,
  };
}

// Facts on the exporter landing pages that describe the company's terms, not the product itself.
const TERMS_LABELS = ['Minimum order', 'Price terms', 'Port', 'Quote', 'Exporting since', 'Lead time'];

/**
 * Product markup for an "exporter in India" landing page for one product (not for the category hubs).
 * Uses only what the page data already states: no price (quotes are on request), so no Offer; no manufacturer claim.
 * `facts` are the page's key-facts list; the company's own terms are left out of the product properties.
 */
export function landingProductSchema({ name, description, image, path, category, facts = [] }) {
  const absolute = (u) => (u && u.startsWith('/') ? `${SITE_URL}${u}` : u);
  const properties = facts
    .filter((f) => f?.label && f?.value && !TERMS_LABELS.includes(f.label))
    .map((f) => ({ '@type': 'PropertyValue', name: f.label, value: f.value }));
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    ...(image ? { image: [absolute(image)] } : {}),
    url: `${SITE_URL}${path}`,
    ...(category ? { category } : {}),
    brand: { '@id': ORGANIZATION_ID },
    countryOfOrigin: { '@type': 'Country', name: 'India' },
    ...(properties.length ? { additionalProperty: properties } : {}),
  };
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function articleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt || post.description,
    image: post.image ? `${COMPANY.url}${post.image}` : undefined,
    datePublished: post.publishedDate,
    dateModified: post.modifiedDate || post.publishedDate,
    author: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.url,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY.name,
      logo: {
        '@type': 'ImageObject',
        url: COMPANY.logo,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': post.url ? `${COMPANY.url}${post.url}` : COMPANY.url,
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? `${COMPANY.url}${item.href}` : undefined,
    })),
  };
}

/**
 * WebPage with a SpeakableSpecification: the parts of the page a voice assistant can read aloud
 * (the H1 and the first FAQ answer by default).
 */
export function speakableSchema({ path, name, description, selectors = ['h1', '.faq-item:first-child .faq-answer'] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    ...(description ? { description } : {}),
    url: `${SITE_URL}${path}`,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: selectors },
  };
}

/** ItemList of pages (name + path), for hub pages that link to their core products. */
export function itemListSchema({ name, path, items }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: `${SITE_URL}${path}`,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: `${SITE_URL}${it.path}` })),
  };
}
