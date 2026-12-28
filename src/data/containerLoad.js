// Shared by the interactive container planner and the crawlable load table.
// Approximate cubic metres one tonne of each packed product occupies (bags / cartons, incl. stowage).
export const ITEMS = [
  { id: 'turmeric', name: 'Turmeric fingers', group: 'Spices', vol: 2.0, color: '#f2b705' },
  { id: 'chilli', name: 'Dried red chilli', group: 'Spices', vol: 4.5, color: '#be2927' },
  { id: 'cumin', name: 'Cumin seeds', group: 'Spices', vol: 2.2, color: '#9a7b4f' },
  { id: 'coriander', name: 'Coriander seeds', group: 'Spices', vol: 3.0, color: '#b5a06b' },
  { id: 'pepper', name: 'Black pepper', group: 'Spices', vol: 1.9, color: '#3d3a33' },
  { id: 'masala', name: 'Masala blends', group: 'Spices', vol: 2.4, color: '#c4622d' },
  { id: 'basmati', name: 'Basmati rice', group: 'Staples', vol: 1.15, color: '#e9dcc0' },
  { id: 'sona', name: 'Sona Masoori rice', group: 'Staples', vol: 1.15, color: '#d8ccb0' },
  { id: 'toor', name: 'Toor dal', group: 'Staples', vol: 1.15, color: '#d9a441' },
  { id: 'chana', name: 'Chana & kabuli', group: 'Staples', vol: 1.2, color: '#c9a36a' },
  { id: 'flour', name: 'Atta, besan & suji', group: 'Staples', vol: 1.6, color: '#efe3c6' },
  { id: 'sesame', name: 'Sesame seeds', group: 'Staples', vol: 1.7, color: '#f1e6cf' },
  { id: 'snacks', name: 'Snacks & namkeen', group: 'Grocery', vol: 7.0, color: '#bcd63d' },
  { id: 'biscuits', name: 'Biscuits & rusk', group: 'Grocery', vol: 4.5, color: '#8bc34a' },
  { id: 'pickles', name: 'Pickles, pastes & ghee', group: 'Grocery', vol: 1.8, color: '#2f9a5e' },
  { id: 'pooja', name: 'Pooja & household', group: 'Grocery', vol: 5.0, color: '#0f7a46' },
];
export const CONTAINERS = {
  // A 20 ft and a 40 ft have almost the same payload limit; the 40 ft buys volume, not weight. So the 20 ft is
  // weight-limited for dense goods (24-25 MT of rice or dal, as the rice guide quotes) and volume-limited for
  // bulky ones, which is what keeps whole chilli at about 6 MT here and 13 MT in a 40 ft.
  '20': { label: '20 ft', maxT: 25, maxV: 28 },
  '40': { label: '40 ft', maxT: 26, maxV: 58 },
};
