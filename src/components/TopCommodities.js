import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { SPECIALIST_PAGES, getSpecialist, specialistHref } from '@/data/specialist';
import s from './TopCommodities.module.css';

// Homepage section: our main export commodities, each linking straight to its "exporter in India" page, so the
// homepage tells buyers and search engines what we export and passes them one click to the page that sells it.
const TOP = [
  'cumin-seeds-exporter-in-india', 'turmeric-exporter-in-india', 'red-chilli-exporter-in-india', 'coriander-seeds-exporter-in-india',
  'cardamom-exporter-in-india', 'black-pepper-exporter-in-india', 'fennel-seeds-exporter-in-india', 'indian-masala-exporter',
  'basmati-rice-exporter-in-india', '1121-basmati-rice-exporter', 'non-basmati-rice-exporter-in-india', 'sesame-seeds-exporter-in-india',
  'pulses-exporter-in-india', 'psyllium-husk-exporter-in-india', 'dehydrated-onion-exporter-in-india', 'jaggery-exporter-in-india',
  'nutmeg-exporter-in-india', 'tamarind-exporter-in-india', 'dry-ginger-exporter-in-india', 'guar-gum-exporter-in-india',
];

export default function TopCommodities() {
  const more = SPECIALIST_PAGES.filter((p) => !TOP.includes(p.slug) && p.eyebrow !== 'Buyer guide');
  const items = TOP.map((slug) => ({ slug, ...getSpecialist(slug) })).filter((p) => p.crumb);
  return (
    <section className="section" aria-labelledby="top-commodities">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Top export commodities</span>
            <h2 id="top-commodities">Spices, rice and seeds we export from India</h2>
            <p className="lead">
              Cumin, turmeric, red chilli, coriander, cardamom, black pepper, basmati rice, sesame seeds, pulses, psyllium and dehydrated onion —
              processed in our own factories at Unjha (Gujarat), Guntur (Andhra Pradesh) and Nizamabad (Telangana), and shipped from Mumbai to 40+ countries.
            </p>
          </div>
        </div>
        <ul className={s.grid} role="list">
          {items.map((p) => (
            <li key={p.slug}>
              <Link href={specialistHref(p.slug)} className={s.card}>
                <strong>{p.crumb.replace(/ exporter$/i, '')}</strong>
                <span>{p.facts?.[0] ? `${p.facts[0].label}: ${p.facts[0].value}` : p.eyebrow}</span>
                <em>Exporter in India <Icon name="arrow-right" size={14} /></em>
              </Link>
            </li>
          ))}
        </ul>
        <div className="chip-row mt-3" aria-label="More export pages">
          {more.map((p) => <Link key={p.slug} href={specialistHref(p.slug)} className="chip">{p.crumb}</Link>)}
        </div>
      </div>
    </section>
  );
}
