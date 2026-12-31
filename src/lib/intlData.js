import { getProduct, TOTAL_PRODUCTS, TOTAL_CATEGORIES } from '@/data/products';
import { exportDestinations } from '@/data/countries';
import { TEXT } from '@/data/i18n';

// Translated words joined to the English facts (image, specs, ports), so numbers match in every language.
export const langProducts = (lang) =>
  Object.entries(TEXT[lang].products).map(([slug, t]) => ({ ...getProduct(slug), t })).filter((p) => p.slug);

// The range and minimum order, stated under the lead of every translated hub.
export const rangeLine = (lang) =>
  TEXT[lang].ui.rangeLine.replace('{count}', TOTAL_PRODUCTS).replace('{categories}', TOTAL_CATEGORIES);

export const langMarkets = (lang) =>
  Object.entries(TEXT[lang].markets || {}).map(([slug, t]) => ({ ...exportDestinations.find((d) => d.slug === slug), t })).filter((m) => m.slug);
