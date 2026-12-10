import { sitemapIndexXml } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

// Sitemap index: one file each for pages, products, markets (export destinations) and blog guides.
export function GET() {
  return new Response(sitemapIndexXml(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
