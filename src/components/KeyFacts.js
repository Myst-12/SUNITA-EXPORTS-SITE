import Link from '@/components/Link';
import LASTMOD from '@/data/lastmod.json';
import { RANGE } from '@/data/products';
import { COMPANY } from '@/config/site';
import styles from './KeyFacts.module.css';

const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The facts every hub states in its first screen, and the date that page's own source last changed. */
export default function KeyFacts({ path, catalogue = true }) {
  return (
    <p className={styles.facts}>
      {RANGE}. Minimum order 1 MT per bulk product, or one mixed 20 ft container. {COMPANY.status}, supplying {COMPANY.countriesServed} countries.
      {catalogue && <> <a href="/downloads/sunita-agri-exports-catalogue.pdf" download>Download the catalogue (PDF)</a>.</>}
      {LASTMOD[path] && <> Page updated <time dateTime={LASTMOD[path]}>{day(LASTMOD[path])}</time>.</>}
      {path !== '/company-facts/' && <> <Link href="/company-facts/">Company facts</Link>.</>}
    </p>
  );
}
