import { SITE_URL, COMPANY } from '@/config/site';
import { blogPosts } from '@/data/blog';
import { SPECIALIST_PAGES } from '@/data/specialist';

export const dynamic = 'force-static';

// RSS 2.0 feed of the buyer guides and the "exporter in India" pages. Blog posts carry their real publish date;
// the exporter pages have no publish date on record, so they are listed without one rather than with an invented one.
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00Z`).toUTCString();

export function GET() {
  const posts = [...blogPosts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const blogItems = posts.map((p) => {
    const link = `${SITE_URL}/blog/${p.slug}/`;
    return `    <item>
      <title>${esc(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${esc(p.excerpt)}</description>
    </item>`;
  });
  const pageItems = SPECIALIST_PAGES.map((p) => {
    const link = `${SITE_URL}/${p.slug}/`;
    return `    <item>
      <title>${esc(p.metaTitle)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${esc(p.description)}</description>
    </item>`;
  });
  const newest = posts[0]?.updated || posts[0]?.date;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sunita Agri Exports Guides</title>
    <link>${SITE_URL}/blog/</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${esc(`Buyer guides and exporter pages from ${COMPANY.legalName}, Mumbai.`)}</description>
    <language>en</language>
${newest ? `    <lastBuildDate>${rfc822(newest)}</lastBuildDate>\n` : ''}${[...blogItems, ...pageItems].join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
