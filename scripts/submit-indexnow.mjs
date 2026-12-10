// Submits every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver and the search tools that read
// from them). Run it after a production deploy:
//   node scripts/submit-indexnow.mjs                 submit all sitemap URLs
//   node scripts/submit-indexnow.mjs --dry-run       list what would be sent, send nothing
//   node scripts/submit-indexnow.mjs --site=https://www.sunitaexports.com
// The key file public/<key>.txt must be live on the site before this runs (the script checks).

const KEY = '0925979c46178f24b529676aa1abea71';
const arg = (name, fallback) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const SITE = arg('site', 'https://www.sunitaexports.com').replace(/\/$/, '');
const DRY = process.argv.includes('--dry-run');
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH = 10000; // IndexNow accepts up to 10,000 URLs per request

const host = new URL(SITE).host;
const keyLocation = `${SITE}/${KEY}.txt`;

const keyRes = await fetch(keyLocation);
const keyBody = keyRes.ok ? (await keyRes.text()).trim() : '';
if (keyBody !== KEY) {
  console.error(`Key file not live at ${keyLocation} (status ${keyRes.status}). Deploy first, then run this again.`);
  process.exit(1);
}

// /sitemap.xml is an index of sitemap-pages / -products / -markets / -blog; read each child file.
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const index = await (await fetch(`${SITE}/sitemap.xml`)).text();
const children = index.includes('<sitemapindex') ? locs(index) : [`${SITE}/sitemap.xml`];
const pages = await Promise.all(children.map(async (u) => locs(await (await fetch(u)).text())));
const urls = [...new Set(pages.flat())].filter((u) => !/\.(webp|jpe?g|png)$/i.test(u));
console.log(`${urls.length} URLs in ${children.length} sitemap file(s) under ${SITE}/sitemap.xml`);
if (!urls.length) process.exit(1);
if (DRY) {
  console.log(urls.slice(0, 5).join('\n') + '\n...');
  process.exit(0);
}

let failed = false;
for (let i = 0; i < urls.length; i += BATCH) {
  const urlList = urls.slice(i, i + BATCH);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation, urlList }),
  });
  // 200 = accepted, 202 = accepted and key validation pending. Anything else is an error.
  console.log(`batch ${i / BATCH + 1}: ${urlList.length} URLs -> HTTP ${res.status}`);
  if (res.status !== 200 && res.status !== 202) {
    failed = true;
    console.error(await res.text());
  }
}
process.exit(failed ? 1 : 0);
