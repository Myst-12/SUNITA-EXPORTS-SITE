import { catalogueRedirects } from './src/data/catalog/redirects.mjs';
import { legacyRedirects, goneRewrites } from './src/data/legacyRedirects.mjs';

/** @type {import('next').NextConfig} */
// Security headers on every response. The CSP names every place the site may load from: its own origin, Google
// Tag Manager and Analytics (only once the visitor accepts cookies), the Google Maps embed on /contact/, and
// Web3Forms for the enquiry form. Anything else — an injected script, a plugin, a <base> hijack, another site
// framing our pages — is refused by the browser.
const SECURITY_HEADERS = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  { key: 'Content-Security-Policy', value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' https://api.web3forms.com; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com; font-src 'self' data:; connect-src 'self' https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; frame-src https://www.google.com; worker-src 'self' blob:; manifest-src 'self'; upgrade-insecure-requests" },
];
// Our photographs load on our own pages, not on anyone else's: stops other sites hotlinking them. Browsers keep them
// for a day, then show the kept copy while checking for a new one (Next's default is to re-check on every view).
const OWN_IMAGES = [
  { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
  { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=2592000' },
];
// Private areas: never indexed, even if someone links to them.
const NOINDEX = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];

const nextConfig = {
  experimental: { globalNotFound: true }, // one 404 page for both the English and Arabic root layouts
  // Server mode (not static export) so the inquiry API route and redirects work. Runs on our own server (Node behind Caddy), not on Vercel.
  // Images: sizes are made ahead of time by scripts/size-images.mjs and picked by a custom loader,
  // so the server never resizes a photo while a buyer waits.
  images: {
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.js',
    qualities: [75, 90],
    // The pre-made sizes, plus 1920 which serves the original to large screens. Next's defaults
    // (up to 3840) listed the same original five times in every srcset.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [256, 384],
  },
  serverExternalPackages: ['exceljs'], // loaded as it is: a package inside it names an optional Amazon add-on the bundler cannot find
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      { source: '/images/:path*', headers: OWN_IMAGES },
      ...['/admin/:path*', '/account/:path*', '/order/:path*', '/f/:path*'].map((source) => ({ source, headers: NOINDEX })),
    ];
  },
  // Old-site URLs with no equivalent answer 410 Gone (Next applies the redirects below first).
  async rewrites() {
    return { beforeFiles: goneRewrites };
  },
  async redirects() {
    return [
      { source: '/why-choose-us', destination: '/about/', permanent: true },
      { source: '/b2b-presence', destination: '/about/', permanent: true },
      { source: '/shipments', destination: '/certifications/#logistics', permanent: true },
      { source: '/quality', destination: '/certifications/', permanent: true },
      { source: '/exhibitions', destination: '/about/#exhibitions', permanent: true },
      { source: '/packaging', destination: '/private-label/#packaging', permanent: true },
      // Translated products have no category pages: a shortened address lands on that language's product list.
      { source: '/:lang(ar|de|es|fr|ru)/products/:category', destination: '/:lang/products/', permanent: false },
      ...legacyRedirects, // old PHP/HTML site pages that have a new equivalent
      ...catalogueRedirects.map(([source, destination]) => ({ source, destination, statusCode: 301 })),
    ];
  },
};

export default nextConfig;
