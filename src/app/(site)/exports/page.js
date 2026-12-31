import Link from '@/components/Link';
import PageHero from '@/components/PageHero';
import EnquirySection from '@/components/EnquirySection';
import Icon from '@/components/Icon';
import { exportDestinations } from '@/data/countries';
import { COMPANY, flagCode } from '@/config/site';
import s from '../pages.module.css';
import { enAlternates } from '@/lib/i18n';

export const metadata = {
  title: 'Indian Food Export Markets',
  description:
    'Indian spices, rice, pulses and FMCG shipped to 40+ countries, including the USA, UK, Canada, Australia, UAE, Saudi Arabia, Singapore and East Africa.',
  keywords: ['Indian food exporter', 'Indian spices export markets', 'Indian grocery exporter countries', 'spices exporter to USA UK UAE'],
  alternates: enAlternates('/exports/'),
};

export default function ExportsPage() {
  const regions = [...new Set(exportDestinations.map((d) => d.region))];
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Export Markets', href: '/exports/' }]}
        eyebrow="Global reach"
        title={`Shipping Indian food to ${COMPANY.countriesServed} countries`}
        lead={`Exporting from Mumbai since ${COMPANY.foundingYear}, with market-specific labelling, documents and port experience. Below are guides for the ${exportDestinations.length} markets we ship to most; for any other country, just ask.`}
        image="/images/scenes/ship-aerial.webp"
        imageAlt="Container ship at sea"
      />
      <section className={`section ${s.tintLime}`}>
        <div className="container" style={{ display: 'grid', gap: 36 }}>
          {regions.map((r) => (
            <div key={r}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{r}</h2>
              <div className={s.cards}>
                {exportDestinations.filter((d) => d.region === r).map((d) => (
                  <Link key={d.slug} href={`/exports/${d.slug}/`} className={s.feature} style={{ display: 'block' }}>
                    <span className="icon-tile lime" style={{ fontWeight: 800, fontSize: '0.8rem' }}>{flagCode(d.flag)}</span>
                    <h3>{d.name}</h3>
                    <p>{d.keyProducts.slice(0, 3).join(' · ')}</p>
                    <span className="link-arrow mt-1">View market <Icon name="arrow-right" /></span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <EnquirySection title="Get a quote for your port" />
    </>
  );
}
