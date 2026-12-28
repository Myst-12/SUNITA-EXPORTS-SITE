import { productCategories, getAllProducts, productUrl } from '@/data/products';
import { blogPosts } from '@/data/blog';
import { exportDestinations } from '@/data/countries';
import { SITE_URL } from '@/config/site';
import { LANG_CODES, languagesFor } from '@/lib/i18n';
import { SPECIALIST_PAGES } from '@/data/specialist';
import LASTMOD from '@/data/lastmod.json';

// lastmod is the date each page's own source last changed in git, from scripts/gen-lastmod.mjs — never the
// build date, which would be the same on every URL and teach Google to ignore lastmod. Blog posts carry
// their own published/updated date instead. Re-run `npm run lastmod` after editing pages or catalogue data.
/** Entries grouped for the four sitemap files: pages, products, markets, blog. */
export function sitemapGroups() {
  const baseUrl = SITE_URL;
  // Product photos go into the sitemap so Google Images finds them (buyers search images of grades and packing).
  const img = (list) => {
    const urls = [...new Set(list.filter((u) => typeof u === 'string' && u))].map((u) => (u.startsWith('http') ? u : `${baseUrl}${u}`));
    return urls.length ? { images: urls } : {};
  };

  // Core pages
  const routes = [
    '',
    '/about',
    '/products',
    '/certifications',
    '/infrastructure',
    '/exports',
    '/contact',
    '/faq',
    '/blog',
    '/fmcg',
    '/fmcg/catalogue',
    '/indian-grocery-exporter',
    '/mixed-container',
    '/private-label',
    '/for-importers',
    '/for-food-manufacturers',
    '/knowledge',
    '/company-facts',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: LASTMOD[`${route}/`],
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  // "Exporter in India" pages: one per buyer search, at the root.
  const specialistRoutes = SPECIALIST_PAGES.map((p) => ({
    url: `${baseUrl}/${p.slug}/`,
    lastModified: LASTMOD[`/${p.slug}/`],
    changeFrequency: 'monthly',
    priority: 0.9,
    ...img([p.image]),
  }));

  // Categories dynamic pages
  const categoryRoutes = productCategories.map((cat) => ({
    url: `${baseUrl}/products/${cat.slug}/`,
    lastModified: LASTMOD[`/products/${cat.slug}/`],
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Product pages (canonical URL only, even when a product is listed in two categories)
  const productRoutes = getAllProducts().map((prod) => ({
    url: `${baseUrl}${productUrl(prod)}`,
    lastModified: LASTMOD[productUrl(prod)],
    changeFrequency: 'monthly',
    priority: 0.65,
    ...img([prod.image, ...(prod.gallery || [])]),
  }));

  // Country destinations dynamic pages
  const countryRoutes = exportDestinations.map((country) => ({
    url: `${baseUrl}/exports/${country.slug}/`,
    lastModified: LASTMOD[`/exports/${country.slug}/`],
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  // Blog posts dynamic pages
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: post.updated || post.date,
    changeFrequency: 'monthly',
    priority: 0.6,
    ...img([post.image]),
  }));

  const groups = {
    pages: [...routes, ...specialistRoutes, ...categoryRoutes],
    products: productRoutes,
    markets: countryRoutes,
    blog: blogRoutes,
  };

  // Pages with translations carry the full hreflang set, and each translated page is listed too.
  const pathOf = (url) => url.slice(baseUrl.length);
  const abs = (languages) => Object.fromEntries(Object.entries(languages).map(([l, p]) => [l, `${baseUrl}${p}`]));
  const expand = (all) => {
    const out = [];
    for (const e of all) {
      const languages = languagesFor(pathOf(e.url));
      if (Object.keys(languages).length <= 2) { out.push(e); continue; }
      const alternates = { languages: abs(languages) };
      out.push({ ...e, alternates });
      for (const l of LANG_CODES) {
        if (languages[l]) out.push({ url: `${baseUrl}${languages[l]}`, lastModified: e.lastModified, changeFrequency: 'monthly', priority: e.priority, alternates });
      }
    }
    return out;
  };
  return Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, expand(v)]));
}

const esc = (u) => u.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const iso = (d) => new Date(d).toISOString();

/** Serialise one group as a sitemap XML document (with image and hreflang extensions). */
export function sitemapXml(entries) {
  const NL = '\n';
  const body = entries.map((e) => [
    '  <url>',
    `    <loc>${esc(e.url)}</loc>`,
    ...(e.alternates?.languages ? Object.entries(e.alternates.languages).map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(u)}"/>`) : []),
    ...(e.lastModified ? [`    <lastmod>${iso(e.lastModified)}</lastmod>`] : []),
    `    <changefreq>${e.changeFrequency}</changefreq>`,
    `    <priority>${e.priority}</priority>`,
    ...(e.images || []).map((i) => `    <image:image><image:loc>${esc(i)}</image:loc></image:image>`),
    '  </url>',
  ].join(NL)).join(NL);
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">', body, '</urlset>', ''].join(NL);
}

export function sitemapIndexXml() {
  const NL = '\n';
  const groups = sitemapGroups();
  // Each child sitemap is as fresh as its newest page, so crawlers can skip the groups that have not moved.
  const newest = (entries) => (entries || [])
    .map((e) => e.lastModified).filter(Boolean)
    .map((d) => (d instanceof Date ? d : new Date(d)))
    .filter((d) => !Number.isNaN(d.valueOf()))
    .sort((a, b) => b - a)[0];
  const items = ['pages', 'products', 'markets', 'blog'].map((n) => {
    const d = newest(groups[n]);
    return `  <sitemap><loc>${SITE_URL}/sitemap-${n}.xml</loc>${d ? `<lastmod>${d.toISOString().slice(0, 10)}</lastmod>` : ''}</sitemap>`;
  });
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...items, '</sitemapindex>', ''].join(NL);
}
