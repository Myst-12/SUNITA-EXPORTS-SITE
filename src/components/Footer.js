import Link from '@/components/Link';
import HomeLink from './HomeLink';
import { COMPANY, CONTACT, fullAddress, mapsLink, ukAddress, ukMapsLink, WHATSAPP_CHANNEL } from '@/config/site';
import SocialLinks from './SocialLinks';
import styles from './Footer.module.css';
import EmailLinks from './EmailLinks';
import { RANGE } from '@/data/products';

const COMPANY_LINKS = [
  { label: 'About us', href: '/about/' },
  { label: 'Company facts', href: '/company-facts/' },
  { label: 'Quality & certifications', href: '/certifications/' },
  { label: 'Infrastructure', href: '/infrastructure/' },
  { label: 'Mixed container', href: '/mixed-container/' },
  { label: 'Private label', href: '/private-label/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'FAQ', href: '/faq/' },
];

const GUIDE_LINKS = [
  { label: 'Export markets', href: '/exports/' },
  { label: 'Indian grocery exporter', href: '/indian-grocery-exporter/' },
  { label: 'Indian spices exporter', href: '/indian-spices-exporter/' },
  { label: 'Indian rice exporter', href: '/indian-rice-exporter/' },
  { label: 'Basmati rice exporter', href: '/basmati-rice-exporter-in-india/' },
  { label: 'Food exporters in Mumbai', href: '/food-exporters-in-mumbai/' },
  { label: 'For importers', href: '/for-importers/' },
  { label: 'For food manufacturers', href: '/for-food-manufacturers/' },
  { label: 'Buyer guides', href: '/knowledge/' },
];

export default function Footer({ categories = [] }) {
  const year = new Date().getFullYear();
  const products = categories.filter((c) => !c.service).slice(0, 6);
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.main}`}>
        <div className={styles.brandCol}>
          <HomeLink className={styles.brand}>
            <img loading="lazy" decoding="async" src="/images/logo-mark-96.webp" alt="Sunita Agri Exports logo" width={40} height={40} />
            <span className={styles.brandText}>
              <span>{COMPANY.legalName}</span>
              <small>{COMPANY.status}</small>
            </span>
          </HomeLink>
          <p className={styles.about}>
            Indian spices, rice, pulses and groceries, exported from Mumbai since {COMPANY.foundingYear}: {RANGE}.
          </p>
          <SocialLinks tone="mist" />
        </div>

        <div>
          <p className={styles.heading}>Products</p>
          <ul className={styles.list}>
            {products.map((c) => (
              <li key={c.slug}><Link href={c.href}>{c.name}</Link></li>
            ))}
            <li><Link href="/products/" className={styles.more}>All products</Link></li>
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Company</p>
          <ul className={styles.list}>
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Export guides</p>
          <ul className={styles.list}>
            {GUIDE_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>Contact</p>
          <ul className={styles.list}>
            {CONTACT.phones.map((p, i) => (
              <li key={p.tel} data-secondary-phone={i > 0 || undefined}><a href={`tel:${p.tel}`}>{p.display}</a></li>
            ))}
            <EmailLinks as="li" />
            <li><a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer" className={styles.more}>Join our WhatsApp channel</a></li>
            <li><a href={mapsLink()} target="_blank" rel="noopener noreferrer" className={styles.address}>{fullAddress()}</a></li>
            <li><a href={ukMapsLink()} target="_blank" rel="noopener noreferrer" className={styles.address}>UK office: {ukAddress()}</a></li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.qrRow}`}>
        <div className={styles.qrCard}>
          <img loading="lazy" decoding="async" src="/images/contact-qr.png" alt="QR code: scan to save Sunita Agri Exports contact details" width={176} height={176} />
        </div>
        <div className={styles.qrText}>
          <p className={styles.heading}>Save our contact</p>
          <p>Scan with your phone camera to add Alok and Ankit Dhanuka’s numbers and email to your contacts in one step.</p>
          <a href="/downloads/sunita-agri-exports-contact-qr.pdf" target="_blank" rel="noopener noreferrer" className={styles.more}>Download printable QR (PDF)</a>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {year} {COMPANY.legalName}</p>
        <p className={styles.regs}>
          <Link href="/certifications/">Registered spice exporter, Spices Board of India: CRES/SBCB/23540/2024-2025 (valid to 23 Oct 2027)</Link>
          {' · '}APEDA RCMC 197351 · FSSAI 11524997000625 · IEC ABACS5343Q
        </p>
        <p className={styles.bottomLinks}>
          <Link href="/privacy/">Privacy</Link>
          <Link href="/terms/">Terms</Link>
          <Link href="/credits/">Image credits</Link>
        </p>
      </div>
    </footer>
  );
}
