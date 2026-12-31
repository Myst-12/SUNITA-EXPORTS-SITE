import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { CONTACT, whatsappLink } from '@/config/site';
import styles from './ContactBar.module.css';

/** Phones only: quote, WhatsApp and call, always in reach. Product pages have their own bar with the spec sheet. */
export default function ContactBar({ product }) {
  return (
    <div className={styles.bar} data-mobilebar>
      <Link rel="nofollow" href={product ? `/contact/?product=${encodeURIComponent(product)}` : '/contact/'} className="btn btn-primary">Request quote</Link>
      <a href={product ? whatsappLink(`Hello, I am interested in: ${product}.`) : whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /></a>
      <a href={`tel:${CONTACT.quotePhone.tel}`} className="btn btn-outline"><Icon name="phone" /> Call</a>
    </div>
  );
}
