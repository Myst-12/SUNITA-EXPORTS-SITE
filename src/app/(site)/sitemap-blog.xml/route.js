import { sitemapGroups, sitemapXml } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

export function GET() {
  return new Response(sitemapXml(sitemapGroups().blog), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
