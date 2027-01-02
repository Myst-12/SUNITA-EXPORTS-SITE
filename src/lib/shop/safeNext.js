const BASE = 'https://same.site';

/** Only same-site paths are allowed as the page to return to after logging in. Parsed the way a browser does, because
 *  a browser also reads "/\example.com" and "/<tab>/example.com" as another website. */
export function safeNext(next) {
  if (typeof next !== 'string' || !next.startsWith('/') || !URL.canParse(next, BASE)) return '/account/';
  const url = new URL(next, BASE);
  return url.origin === BASE ? `${url.pathname}${url.search}${url.hash}` : '/account/';
}
