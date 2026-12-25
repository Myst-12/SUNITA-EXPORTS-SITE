// Writes src/data/lastmod.json: for every sitemap URL, the date its own source last changed in git.
// Google ignores lastmod when every URL carries the build date, so each URL gets the commit date of the
// files that actually render it. Re-run after editing page or catalogue data: npm run lastmod
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const git = (args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 28 });

// file path -> ISO date of the most recent commit touching it
const fileDate = new Map();
{
  let date = null;
  for (const line of git(['log', '--date=format:%Y-%m-%d', '--format=@@%cd', '--name-only']).split('\n')) {
    if (line.startsWith('@@')) { date = line.slice(2).trim(); continue; }
    const f = line.trim();
    if (f && date && !fileDate.has(f)) fileDate.set(f, date);
  }
}
const dateOf = (...files) => files.map((f) => fileDate.get(f)).filter(Boolean).sort().pop() || null;

// every tracked file under a directory
const walk = (dir) => {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name).replace(/\\/g, '/');
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.(js|jsx|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
};

// Which data files mention a given slug, so a product's date is its own data's date.
const DATA_FILES = [...walk('src/data')];
const text = new Map(DATA_FILES.map((f) => [f, readFileSync(f, 'utf8')]));
const filesMentioning = (slug) => DATA_FILES.filter((f) => text.get(f).includes(`'${slug}'`) || text.get(f).includes(`"${slug}"`));

const { getAllProducts, productCategories, productUrl } = await import('../src/data/products.js');
const { exportDestinations } = await import('../src/data/countries.js');
const specialistSlugs = ['spices', 'rice', 'categories', 'guides']
  .flatMap((n) => [...readFileSync(`src/data/specialist/${n}.js`, 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => [m[1], `src/data/specialist/${n}.js`]));

const PRODUCT_TPL = 'src/app/(site)/products/[category]/[product]/page.js';
const CATEGORY_TPL = 'src/app/(site)/products/[category]/page.js';
const COUNTRY_TPL = 'src/app/(site)/exports/[country]/page.js';
const LANDING_TPL = 'src/components/SpecialistLanding.js';

const out = {};
const put = (path, date) => { if (date) out[path] = date; };

// Core routes: the page's own file.
for (const f of walk('src/app/(site)')) {
  const m = f.match(/^src\/app\/\(site\)\/(.*)page\.js$/);
  if (!m || m[1].includes('[')) continue;
  const route = `/${m[1]}`;
  if (route.startsWith('/admin') || route.startsWith('/account') || route.startsWith('/api')) continue;
  put(route === '/' ? '/' : route, dateOf(f));
}
for (const [slug, src] of specialistSlugs) put(`/${slug}/`, dateOf(src, LANDING_TPL, `src/app/(site)/${slug}/page.js`));
for (const c of productCategories) put(`/products/${c.slug}/`, dateOf(CATEGORY_TPL, 'src/data/catalog/categories.js', 'src/data/catalog/categorySummaries.js'));
for (const p of getAllProducts()) put(productUrl(p), dateOf(PRODUCT_TPL, ...filesMentioning(p.slug)));
for (const c of exportDestinations) put(`/exports/${c.slug}/`, dateOf(COUNTRY_TPL, ...filesMentioning(c.slug)));

writeFileSync('src/data/lastmod.json', `${JSON.stringify(out, null, 0)}\n`);
console.log('lastmod entries:', Object.keys(out).length);
