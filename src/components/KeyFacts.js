import Link from '@/components/Link';
import LASTMOD from '@/data/lastmod.json';
import { RANGE } from '@/data/products';
import EmailLinks from '@/components/EmailLinks';
import { COMPANY, CONTACT, whatsappLink } from '@/config/site';
import styles from './KeyFacts.module.css';

const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Who we are, what we sell, the minimum order and how to reach us, on every hub's first screen, and the date that page's own source last changed. */
export default function KeyFacts({ path, catalogue = true }) {
  return (
    <p className={styles.facts}>
      {COMPANY.legalName} is a {COMPANY.status} in Mumbai, exporting since {COMPANY.foundingYear}: {RANGE}, shipped to {COMPANY.countriesServed} countries. Minimum order 1 MT per bulk product, or one mixed 20 ft container.
      {' '}Email <EmailLinks sep=", " /> or WhatsApp <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{CONTACT.whatsappDisplay}</a>.
      {catalogue && <> <a href="/downloads/sunita-agri-exports-catalogue.pdf" download>Download the catalogue (PDF)</a>.</>}
      {LASTMOD[path] && <> Page updated <time dateTime={LASTMOD[path]}>{day(LASTMOD[path])}</time>.</>}
      {path !== '/company-facts/' && <> <Link href="/company-facts/">Company facts</Link>.</>}
    </p>
  );
}
