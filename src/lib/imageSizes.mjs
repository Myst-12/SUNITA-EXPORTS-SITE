// Shared by scripts/size-images.mjs (makes the files) and src/lib/imageLoader.js (picks one).
// Above the largest width the original file is used (some originals, such as the hero, are much wider than 1200px).
export const IMAGE_WIDTHS = [256, 384, 640, 828, 1200];
export const SIZED_DIR = '/images/_sized';
