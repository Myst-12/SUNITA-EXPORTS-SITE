// Crawl and indexability check over every URL in sitemap.xml.
//   node scripts/verify-crawl-index.mjs                                 checks the live site
//   node scripts/verify-crawl-index.mjs --base=http://localhost:3100    checks a local production build
// Per URL: HTTP 200 with no redirect, self-referencing canonical, no noindex (meta tag or X-Robots-Tag),
// title <= 65 characters, every <img> has an alt attribute, every JSON-LD block parses.
// Also finds product pages with fewer than 2 internal links pointing at them, and writes gsc-priority-urls.txt
// (the exporter landing pages, then blog and product pages the homepage does not link to) for batch inspection
// in Search Console. Exit code 1 when any check fails.
import { writeFileSync } from 'node:fs';

const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const BASE = arg('base', 'https://www.sunitaexports.com').replace(/\/$/, '');
const CONCURRENCY = Number(arg('concurrency', 8));
const MAX_TITLE = 65;
const MIN_PRODUCT_LINKS = 2;
const PUBLIC_ORIGIN = 'https://www.sunitaexports.com';

const pathOf = (u) => { try { return new URL(u, BASE).pathname; } catch { return null; } };
const norm = (p) => (p && !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p) ? `${p}/` : p);

const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => norm(pathOf(m[1]))))];
console.log(`${paths.length} URLs in ${BASE}/sitemap.xml\n`);

const problems = [];
const flag = (path, msg) => problems.push({ path, msg });
const inbound = new Map(); // target path -> Set of source paths
const homeLinks = new Set();
const sitemapSet = new Set(paths);

async function check(path) {
  let res;
  try { res = await fetch(`${BASE}${path}`, { redirect: 'manual' }); } catch (e) { return flag(path, `fetch failed: ${e.message}`); }
  if (res.status !== 200) return flag(path, `HTTP ${res.status}${res.headers.get('location') ? ` -> ${res.headers.get('location')}` : ''}`);
  const html = await res.text();
  if (/noindex/i.test(res.headers.get('x-robots-tag') || '')) flag(path, 'X-Robots-Tag noindex');
  for (const m of html.matchAll(/<meta[^>]+name="robots"[^>]*>/gi)) if (/noindex/i.test(m[0])) flag(path, 'meta robots noindex');

  const canon = [...html.matchAll(/<link[^>]+rel="canonical"[^>]*>/gi)].map((m) => /href="([^"]+)"/.exec(m[0])?.[1]);
  if (canon.length !== 1) flag(path, `${canon.length} canonical tags`);
  else if (norm(pathOf(canon[0])) !== path) flag(path, `canonical points to ${canon[0]}`);

  const title = /<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1]?.replace(/&amp;/g, '&').trim() || '';
  if (!title) flag(path, 'no title');
  else if (title.length > MAX_TITLE) flag(path, `title ${title.length} chars: "${title}"`);

  const noAlt = [...html.matchAll(/<img\b[^>]*>/gi)].filter((m) => !/\balt=/i.test(m[0])).length;
  if (noAlt) flag(path, `${noAlt} <img> without alt`);

  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch { flag(path, 'invalid JSON-LD'); }
  }

  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"#?]+)[^"]*"/gi)) {
    const href = m[1];
    if (/^(mailto:|tel:|javascript:)/i.test(href)) continue;
    if (/^https?:/i.test(href) && !/(^|\.)sunitaexports\.com$/.test(new URL(href).hostname) && new URL(href).host !== new URL(BASE).host) continue;
    const target = norm(pathOf(href));
    if (!target || target === path || !sitemapSet.has(target)) continue;
    if (!inbound.has(target)) inbound.set(target, new Set());
    inbound.get(target).add(path);
    if (path === '/') homeLinks.add(target);
  }
}

let next = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (next < paths.length) {
    const path = paths[next++];
    await check(path);
    if (next % 100 === 0) console.log(`  checked ${next}/${paths.length}`);
  }
}));

const isProduct = (p) => /^\/products\/[^/]+\/[^/]+\/$/.test(p);
const isBlog = (p) => /^\/blog\/[^/]+\/$/.test(p);
const isRoot = (p) => /^\/[^/]+\/$/.test(p) && /(exporter|supplier)/.test(p);
for (const p of paths.filter(isProduct)) {
  const n = inbound.get(p)?.size || 0;
  if (n < MIN_PRODUCT_LINKS) flag(p, `orphan risk: ${n} internal link(s) in`);
}

const count = (p) => inbound.get(p)?.size || 0;
const unlinked = (p) => !homeLinks.has(p);
const priority = [
  ...paths.filter(isRoot),
  ...paths.filter(isBlog).filter(unlinked),
  ...paths.filter(isProduct).filter(unlinked).sort((a, b) => count(a) - count(b)),
];
const origin = BASE.startsWith('http://localhost') ? PUBLIC_ORIGIN : BASE;
writeFileSync('gsc-priority-urls.txt', [...new Set(priority)].map((p) => `${origin}${p}`).join('\n') + '\n');

const groups = new Map();
for (const { path, msg } of problems) {
  const key = msg.replace(/".*"/, '"..."').replace(/->.*/, '-> ...').replace(/\d+/g, 'N');
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(`${path}  ${msg}`);
}
for (const [key, list] of groups) {
  console.log(`\n${key}: ${list.length}`);
  list.slice(0, 15).forEach((l) => console.log(`  ${l}`));
  if (list.length > 15) console.log(`  ... ${list.length - 15} more`);
}
console.log(`\n${paths.length} URLs checked, ${problems.length} problem(s). gsc-priority-urls.txt: ${new Set(priority).size} URLs.`);
process.exit(problems.length ? 1 : 0);
