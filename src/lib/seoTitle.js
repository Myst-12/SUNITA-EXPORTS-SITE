// Google shows about 60 characters of a title. The layout adds " | Sunita Agri Exports, India" to every page title;
// when that would push a title past 60, the title is used on its own so the words that matter stay visible.
const SUFFIX = ' | Sunita Agri Exports, India';
export const seoTitle = (t) => (t.length + SUFFIX.length <= 60 ? t : { absolute: t });
// For titles written to fit the short form of the name; use it when title + 22 characters stay within 60.
export const brandTitle = (t) => ({ absolute: `${t} | Sunita Agri Exports` });
// The same rule for the translated pages, whose template suffix is " | <company name in that language>".
export const fitTitle = (t, company) => (t.length + 3 + company.length <= 60 ? t : { absolute: t });
