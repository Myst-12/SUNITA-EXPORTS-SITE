import path from 'node:path';
import sharp from 'sharp';

/**
 * Share-card fields every English page needs. Next.js replaces the layout's openGraph with the page's own instead of
 * merging the two, so each page that sets openGraph spreads this first. './' resolves to the page being rendered.
 */
export const OG_BASE = { type: 'website', locale: 'en_US', url: './', siteName: 'Sunita Agri Exports' };

/** A share image with its real size, which lets WhatsApp and Facebook show the picture on the very first share. */
export async function ogImage(url, alt) {
  const { width, height } = await sharp(path.join(process.cwd(), 'public', url)).metadata();
  return { url, width, height, alt };
}
