// Opens every page of a running copy of the site and checks it. Build and start it first, then:
//   SITE=http://localhost:3000 npm run test:site
import test from 'node:test';
import assert from 'node:assert/strict';

const SITE = (process.env.SITE || 'http://localhost:3000').replace(/\/$/, '');
const LIVE = 'https://www.sunitaexports.com';
const get = (path, init) => fetch(SITE + path, { redirect: 'manual', ...init });
const unescape = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

/** Runs `job` on every item, 16 at a time, and returns the problems it reported. */
async function forEachOf(items, job) {
  const problems = [];
  const queue = [...items];
  await Promise.all(Array.from({ length: 16 }, async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
      try { await job(item, (why) => problems.push(`${item}: ${why}`)); } catch (e) { problems.push(`${item}: ${e.message}`); }
    }
  }));
  return problems;
}
const locs = async (path) => [...(await (await get(path)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(LIVE, ''));

const pages = (await Promise.all((await locs('/sitemap.xml')).map(locs))).flat();
const links = new Set();
const titles = new Map();

test('every page in the sitemap opens and is complete', { timeout: 600e3 }, async () => {
  assert.ok(pages.length > 800, `only ${pages.length} pages in the sitemap`);
  const problems = await forEachOf(pages, async (path, bad) => {
    const res = await get(path);
    const html = await res.text();
    if (res.status !== 200) return bad(`answers ${res.status}`);
    const title = unescape(html.match(/<title>([^<]*)<\/title>/)?.[1] || '');
    if (!title) bad('no title');
    if (titles.has(title)) bad(`same title as ${titles.get(title)}`);
    titles.set(title, path);
    if (!/<meta name="description" content="[^"]{50,}"/.test(html)) bad('no description');
    if (html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] !== LIVE + path) bad('wrong canonical address');
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) bad('hidden from Google');
    const h1 = html.match(/<h1[\s>]/g)?.length || 0;
    if (h1 !== 1) bad(`${h1} main headings`);
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      try { if (!JSON.parse(json)) bad('empty structured data'); } catch { bad('structured data is not valid JSON'); }
    }
    const body = html.replace(/<(script|style)[\s>].*?<\/\1>/gs, ' ');
    const text = body.replace(/<[^>]+>/g, ' ');
    const slip = text.match(/\bundefined\b|\[object Object\]|\bNaN\b/);
    if (slip) bad(`shows "${slip[0]}"`);
    for (const [img] of body.matchAll(/<img\s[^>]*>/g)) if (!/\salt=/.test(img)) bad(`photo without a description: ${img.slice(0, 90)}`);
    for (const [, url] of body.matchAll(/\s(?:href|src)="(\/[^"#]*)/g)) links.add(unescape(url));
    for (const [, set] of body.matchAll(/\ssrcset="([^"]+)"/gi)) for (const part of set.split(',')) if (part.trim().startsWith('/')) links.add(unescape(part.trim().split(/\s/)[0]));
  });
  assert.deepEqual(problems.slice(0, 20), [], `${problems.length} problems`);
});

test('every link and photo on those pages works', { timeout: 600e3 }, async () => {
  assert.ok(links.size > 1000, `only ${links.size} links found`);
  const problems = await forEachOf(links, async (url, bad) => {
    const res = await get(url);
    await res.arrayBuffer();
    const toLogin = url === '/order/' || url === '/account/';
    if (res.status !== 200 && !(toLogin && res.status === 307)) bad(`answers ${res.status}`);
  });
  assert.deepEqual(problems.slice(0, 20), [], `${problems.length} problems`);
});

test('search engines may open every page in the sitemap, but not the filled-in quote forms', async () => {
  const robots = await (await get('/robots.txt')).text();
  for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', '*']) {
    const group = robots.split(/\n\s*\n/).find((g) => g.toLowerCase().startsWith(`user-agent: ${bot.toLowerCase()}\n`));
    const rules = [...group.matchAll(/^disallow: (.+)$/gim)].map((m) => new RegExp(`^${m[1].trim().split('*').map((p) => p.replace(/[.?+^$()[\]{}|\\]/g, '\\$&')).join('.*')}`));
    const blocked = (path) => rules.some((r) => r.test(path));
    assert.deepEqual(pages.filter(blocked), [], bot);
    for (const path of ['/contact/?product=Turmeric', '/ar/contact/?product=x', '/fmcg/catalogue/?q=Amul', '/fmcg/catalogue/excel/all/', '/admin/']) assert.ok(blocked(path), `${bot} ${path}`);
  }
});

test('security headers are sent, and photos may be kept by the browser', async () => {
  const { headers } = await get('/');
  for (const h of ['content-security-policy', 'strict-transport-security', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy']) assert.ok(headers.get(h), h);
  assert.equal(headers.get('x-powered-by'), null);
  assert.match((await get('/images/logo-mark.png')).headers.get('cache-control'), /max-age=86400/);
});

test('private pages and downloads stay closed to visitors', async () => {
  for (const path of ['/admin/orders/', '/admin/reviews/', '/admin/forms/', '/admin/docs/', '/admin/docs/masters/', '/admin/costing/']) {
    const res = await get(path);
    assert.equal(res.status, 307, path);
    assert.match(res.headers.get('location'), /^(https?:\/\/[^/]+)?\/admin\/$/, path);
  }
  // Built from the page's own address, so behind the web server it never sends anyone to "localhost".
  assert.equal((await get('/admin/costing/')).headers.get('location'), '/admin/');
  for (const path of ['/admin/orders/excel/', '/admin/forms/x/excel/', '/admin/docs/products/?q=rice']) assert.equal((await get(path)).status, 401, path);
  for (const path of ['/.env', '/.git/config/', '/.data/shop.json', '/package.json']) assert.equal((await get(path)).status, 404, path);
});

test('missing pages answer 404, old-site pages 410, moved products redirect once', async () => {
  assert.equal((await get('/no-such-page/')).status, 404);
  assert.equal((await get('/products/rice/no-such-rice/')).status, 404);
  assert.equal((await get('/wp-login.php')).status, 410);
  for (const [path, status] of [['/products/rice/pusa-basmati-1121/', 301], ['/images/certificates/Apeda-Certificate%202019.pdf', 308]]) {
    const moved = await get(path);
    assert.equal(moved.status, status, path);
    assert.equal((await get(new URL(moved.headers.get('location'), SITE).pathname)).status, 200, path);
  }
  assert.equal((await get('/images/certificates/iec.webp')).status, 200);
});

test('the enquiry address refuses rubbish and floods, even with a made-up sender', async () => {
  const caller = `10.9.8.${Date.now() % 250}`;
  const send = (i, origin = SITE) => get('/api/enquiry/', { method: 'POST', body: 'not json', headers: { origin, 'x-forwarded-for': `1.1.1.${i}, ${caller}` } });
  assert.equal((await send(0, 'https://evil.example')).status, 403);
  const codes = [];
  for (let i = 0; i < 6; i += 1) codes.push((await send(i)).status);
  assert.deepEqual(codes, [400, 400, 400, 400, 400, 429]);
});
