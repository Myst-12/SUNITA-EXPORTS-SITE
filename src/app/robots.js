import { SITE_URL } from '@/config/site';

const PRIVATE = ['/admin/', '/f/', '/api/', '/account/', '/order/'];
// Search and AI crawlers named explicitly so it is clear they are welcome. A crawler with its own group
// ignores the * group, so each one repeats the private paths.
const NAMED_BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot', 'Applebot-Extended'];

export default function robots() {
  return {
    rules: [
      ...NAMED_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: PRIVATE })),
      { userAgent: '*', allow: '/', disallow: PRIVATE },
    ],
    // Google also reads an RSS feed listed as a sitemap, so the guides feed sits next to the XML sitemap.
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/feed.xml`],
    host: SITE_URL,
  };
}
