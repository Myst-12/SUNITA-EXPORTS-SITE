import Link from '@/components/Link';
import PageHero from '@/components/PageHero';
import { COMPANY, CONTACT, DIRECTORS, EXHIBITIONS, SITE_URL, SOCIAL, fullAddress, ukAddress } from '@/config/site';
import { certificates } from '@/data/certificates';
import { productCategories, getAllProducts, RANGE, FMCG_SCOPE } from '@/data/products';
import { COMPANY_PROFILES } from '@/data/companyProfiles';
import { organizationSchema } from '@/lib/schemas';
import { exportDestinations } from '@/data/countries';
import s from './facts.module.css';
import LASTMOD from '@/data/lastmod.json';

export const metadata = {
  title: 'Company Facts',
  description: `Key facts about ${COMPANY.legalName}: founded ${COMPANY.foundingYear}, Mumbai; Star Export House; ${getAllProducts().length} export products; certificates, markets, ports and contacts.`,
  alternates: { canonical: '/company-facts/' },
};

// One plain page of facts, kept in sync with the rest of the site from the same data. Written so that buyers,
// search engines and AI assistants can quote the company correctly.
export default function CompanyFacts() {
  const products = getAllProducts();
  const rows = [
    ['Legal name', COMPANY.legalName],
    ['Also known as', `${COMPANY.name}, ${COMPANY.shortName}`],
    ['Founded', `${COMPANY.foundingYear}, Mumbai, India`],
    ['Status', COMPANY.status],
    ['Business', 'Exporter of Indian agricultural and food products, with two factories at Unjha (Gujarat) and processing units at Guntur (Andhra Pradesh) and Nizamabad (Telangana); consolidates mixed containers'],
    ['Directors', DIRECTORS.map((d) => d.name).join(', ')],
    ['Head office', fullAddress()],
    ['UK office', ukAddress()],
    ['Email', CONTACT.emails.join(', ')],
    ['Phone / WhatsApp', CONTACT.phones.map((p) => p.display).join(', ')],
    ['Office hours', CONTACT.hours],
    ['Website', SITE_URL.replace('https://', '')],
    ['Profiles', SOCIAL.filter((p) => p.url).map((p, i) => <span key={p.name}>{i > 0 && ', '}<a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a></span>)],
    ['Logo', <a key="logo" href={COMPANY.logo}>{SITE_URL.replace('https://', '')}{COMPANY.logo}</a>],
    ['Catalogue', <a key="cat" href="/downloads/sunita-agri-exports-catalogue.pdf">Product catalogue (PDF)</a>],
    ['Products', `${products.length} export products in ${productCategories.length} categories`],
    ['Markets', `${COMPANY.countriesServed} countries; market pages for ${exportDestinations.length}`],
    ['Port of loading', CONTACT.port],
    ['Price terms', 'FOB Mumbai (Nhava Sheva); CFR or CIF on request, subject to final confirmation. No price list is published: commodity prices change daily, so every price is quoted on request and is subject to final confirmation'],
    ['Payment terms', '50% advance and the balance against a scan copy of the Bill of Lading, or a 100% irrevocable LC at sight from a first-class bank'],
    ['Branded FMCG', `${FMCG_SCOPE.charAt(0).toUpperCase() + FMCG_SCOPE.slice(1)}. Consolidator and wholesale supplier only. Not an authorised distributor for any brand; brand availability is confirmed per order`],
    ['Minimum order', '1 MT per bulk product, or one mixed 20 ft container'],
    ['Services', 'Mixed (consolidated) containers, private label and custom packing, steam sterilisation, export documentation'],
    ['Cultivation types', 'Conventional, IPM and organic (bulk products)'],
    // Real date: the newest commit date of any page's own source, from scripts/gen-lastmod.mjs.
    ['Facts last updated', Object.values(LASTMOD).sort().pop()],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema({ full: true })) }} />
      <PageHero compact crumbs={[{ label: 'Company facts', href: '/company-facts/' }]} eyebrow="At a glance" title="Company facts" lead={`The key facts about ${COMPANY.legalName} in one place: ${RANGE}, minimum order 1 MT per bulk product or one mixed 20 ft container, exported to ${COMPANY.countriesServed} countries.`} />

      <section className="section-sm">
        <div className={`container ${s.wrap}`}>
          <p className={s.summary}>
            <b>{COMPANY.legalName}</b> is a Mumbai-based exporter of Indian spices, herbs, rice, pulses, oilseeds,
            dehydrated onion and garlic, and Indian FMCG groceries, founded in {COMPANY.foundingYear}. Sunita Exports started in 2010 as a proprietorship, later converted to Sunita Agri Exports Pvt. Ltd. It is a {COMPANY.status}{' '}
            and ships full and mixed containers to {COMPANY.countriesServed} countries from {CONTACT.port.split(' (')[0]}.
          </p>

          <h2 className={s.h2}>Facts</h2>
          <table className="spec-table">
            <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
          </table>

          <h2 className={s.h2}>Certificates and registrations</h2>
          <div className={s.certs}><table className="spec-table">
            <thead><tr><th>Certificate</th><th>Scope</th><th>Issued by</th><th>Validity</th></tr></thead>
            <tbody>{certificates.map((c) => <tr key={c.key}><td><a href={c.pdf}>{c.name}</a></td><td>{c.what}</td><td>{c.issuer}</td><td>{c.valid}</td></tr>)}</tbody>
          </table></div>

          <h2 className={s.h2}>Product categories</h2>
          <ul className={s.list}>
            {productCategories.map((c) => <li key={c.slug}><Link href={`/products/${c.slug}/`}>{c.name}</Link> · {c.productCount} products</li>)}
          </ul>

          <h2 className={s.h2} id="profile">Company profile to copy</h2>
          <p>For trade directories, marketplaces and press. Please use the text unchanged, so that our details stay the same everywhere.</p>
          {COMPANY_PROFILES.map((p) => (
            <div key={p.words} className={s.profile}>
              <h3>{p.words} words</h3>
              {p.text.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}
            </div>
          ))}

          <h2 className={s.h2}>Export markets with their own page</h2>
          <ul className={s.list}>
            {exportDestinations.map((d) => <li key={d.slug}><Link href={`/exports/${d.slug}/`}>{d.name}</Link> · ports: {d.shippingPorts.join(', ')}</li>)}
          </ul>

          {EXHIBITIONS.length > 0 && (
            <>
              <h2 className={s.h2}>Trade fairs</h2>
              <ul className={s.list}>{EXHIBITIONS.map((e) => <li key={e.name + e.edition}>{e.name} {e.edition}, {e.city} ({e.stand})</li>)}</ul>
            </>
          )}

          <p className={s.note}>Facts on this page come from the same data as the rest of the website. For anything not listed, <Link href="/contact/">contact us</Link>.</p>
        </div>
      </section>
    </>
  );
}
