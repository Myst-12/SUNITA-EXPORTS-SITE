import { SITE_URL } from '@/config/site';

const PRIVATE = ['/admin/', '/f/', '/api/', '/account/', '/order/'];
// The quote form and FMCG list with something filled in, and the list's Excel files: over 1,300 addresses, more than the
// real pages. Google spent its visits on them while real pages waited. Fetches a person asks for (ChatGPT-User and the
// like) may open them.
const COPIES = ['/contact/?', '/*/contact/?', '/fmcg/catalogue/?', '/fmcg/catalogue/excel/'];
// Search and AI crawlers named explicitly so it is clear they are welcome. A crawler with its own group
// ignores the * group, so each one repeats the private paths.
const NAMED_BOTS = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot', 'Applebot-Extended'];

export default function robots() {
  return {
    rules: [
      ...NAMED_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: userAgent.endsWith('-User') ? PRIVATE : [...PRIVATE, ...COPIES] })),
      { userAgent: '*', allow: '/', disallow: [...PRIVATE, ...COPIES] },
    ],
    // Only the real sitemap index. The guides RSS feed is still served at /feed.xml, but listing a feed
    // here made Search Console report a sitemap it could not parse.
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
