import Link from '@/components/Link';
import Image from 'next/image';
import Icon from '@/components/Icon';
import ScrollReveal from '@/components/ScrollReveal';
import Globe from '@/components/Globe';
import SocialLinks from '@/components/SocialLinks';
import ScrollStrip from '@/components/ScrollStrip';
import BuyerReviews from '@/components/BuyerReviews';
import EmailLinks from '@/components/EmailLinks';
import TopCommodities from '@/components/TopCommodities';
import ReviewsSchema from '@/components/ReviewsSchema';
import { categories, productCategories, getAllProducts, RANGE } from '@/data/products';
import { exportOrigin, exportDestinations } from '@/data/countries';
import { HOME } from '@/data/home';
import { certificates } from '@/data/certificates';
import { whatsappLink, X_HANDLE } from '@/config/site';
import FaqSection from '@/components/FaqSection';
import { faqs } from '@/data/faq';
import { websiteSchema, localBusinessSchema, speakableSchema } from '@/lib/schemas';
import styles from './home.module.css';
import { enAlternates } from '@/lib/i18n';

// One title and description for the tab, the search result and the social cards, so they always agree.
// (Next.js replaces, not merges, openGraph and twitter set here, so the image is repeated.)
const HOME_TITLE = 'Indian Spices, Rice & Grocery Exporter | Sunita Agri Exports';
const HOME_DESCRIPTION =
  'Indian spices exporter since 2010: spices, rice, pulses and groceries from Mumbai to 40+ countries. Mixed containers, private label, FOB quotes in 24 hours.';
const HOME_IMAGE = { url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Sunita Agri Exports — Premium Indian Spices & Agri Commodities' };

export const metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: enAlternates('/'),
  openGraph: { type: 'website', locale: 'en_US', url: '/', siteName: 'Sunita Agri Exports', title: HOME_TITLE, description: HOME_DESCRIPTION, images: [HOME_IMAGE] },
  twitter: { card: 'summary_large_image', site: X_HANDLE, title: HOME_TITLE, description: HOME_DESCRIPTION, images: [HOME_IMAGE.url] },
};

// What a first-time buyer asks before writing to us: order size, price terms, payment, samples, certificates.
const HOME_FAQS = [1, 6, 5, 8, 3].map((id) => faqs.find((f) => f.id === id));

const destinations = exportDestinations.map(({ slug, coords }) => ({ slug, coords }));

// Markets grouped by region for the reach section (Turkey's 'Europe / Middle East' sits with Europe).
const REGION_ORDER = ['Middle East', 'North America', 'Europe', 'Asia', 'Oceania', 'Africa'];
const regions = REGION_ORDER.map((r) => ({
  name: r,
  markets: exportDestinations.filter((d) => d.region.split(' / ')[0] === r),
})).filter((r) => r.markets.length);

export default function HomePage() {
  const { hero, process, categories: cat, directors, certificates: certs, exhibitions, reach, quote } = HOME;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema({ path: '/', name: 'Sunita Agri Exports', selectors: ['h1', 'h1 + p', '.faq-item:first-child .faq-answer'] })) }} />
      {/* 1 — Hero */}
      <section className={styles.hero}>
        <Image src={hero.image} alt={hero.imageAlt} fill priority fetchPriority="high" quality={90} sizes="100vw" className={styles.heroImg} />
        <span className={styles.heroScrim} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>{hero.title}</h1>
          <p className={styles.heroLead}>{hero.lead(RANGE)}</p>
          <p className={styles.heroTrust}>{hero.trust}<span className={styles.wide}> · {hero.certs}</span></p>
          <div className={styles.heroActions}>
            <Link href="/contact/" className="btn btn-light btn-lg">{hero.ctaQuote} <Icon name="arrow-right" /></Link>
            <Link href="/products/" className="btn btn-ghost-light btn-lg">{hero.cta} <Icon name="arrow-right" /></Link>
            <Link href="/fmcg/#order" className="btn btn-ghost-light btn-lg">{hero.ctaFmcg} <Icon name="arrow-right" /></Link>
          </div>
        </div>
      </section>

      {/* 2 — Product categories */}
      <section className={styles.section}>
        <div className={`container ${styles.catGrid}`}>
          <ScrollReveal className={styles.catHead}>
            <h2 className={styles.title}>{cat.title}</h2>
            <p className={styles.text}>{cat.text(productCategories.length, getAllProducts().length)}</p>
            <p className={styles.text}>Buying in bulk? See us as an <Link href="/indian-spices-exporter/">Indian spices exporter</Link>, an <Link href="/indian-rice-exporter/">Indian rice exporter</Link> or an <Link href="/indian-grocery-exporter/">Indian grocery exporter</Link>. Still comparing suppliers? Read how to choose the <Link href="/best-indian-spices-exporter/">best Indian spices exporter</Link> for your market, or compare the <Link href="/top-spices-exporters-in-india/">top spices exporters in India</Link>.</p>
            <Link href="/products/" className="link-arrow">{cat.link} <Icon name="arrow-right" /></Link>
          </ScrollReveal>
          {categories.map((c) => c.service ? (
            <ScrollReveal key={c.slug} className={styles.catWideWrap}>
              <Link href={c.href} className={styles.catWide}>
                <span className={styles.catWideImg}><Image src={c.image} alt={`${c.name} exporter in India`} fill sizes="(max-width: 860px) 100vw, 40vw" /></span>
                <span className={styles.catWideBody}>
                  <span className={styles.catWideName}>{c.name}</span>
                  <span className={styles.catWideText}>Your brand on Indian spices, rice, flours and groceries — custom packs, labels and mixed containers, packed in Mumbai.</span>
                  <span className="link-arrow">How private label works <Icon name="arrow-right" /></span>
                </span>
              </Link>
            </ScrollReveal>
          ) : (
            <ScrollReveal key={c.slug}>
              <Link href={c.href} className={styles.cat}>
                <span className={styles.catImg}>
                  <Image src={c.image} alt={`${c.name} exporter in India`} fill sizes="(max-width: 860px) 50vw, 25vw" />
                </span>
                <span className={styles.catName}>{c.name}</span>
                <span className={styles.catMeta}>{c.service ? 'Services' : `${c.productCount} products`}</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 2a — Top export commodities: one click to each "exporter in India" page */}
      <TopCommodities />

      {/* 3 — Directors' message: text left, portraits right */}
      <section className={`${styles.section} ${styles.directorsSection}`}>
        <div className={`container ${styles.directors}`}>
          <ScrollReveal className={styles.directorsCopy}>
            <blockquote className={styles.directorsQuote}>“{directors.quote}”</blockquote>
            {directors.paras.map((p) => <p key={p.slice(0, 30)} className={styles.text}>{p}</p>)}
            <p className={styles.directorsSign}>— {directors.sign}</p>
          </ScrollReveal>
          <ScrollReveal className={styles.directorsPics}>
            {directors.people.map((d, i) => (
              <figure key={d.image} className={styles.directorPic}>
                <div className={styles.directorImg}><Image src={d.image} alt={`${d.name}, ${d.role}`} fill sizes="(max-width: 860px) 50vw, 28vw" /></div>
                <figcaption><b>{d.name}</b><span>{d.role}</span></figcaption>
              </figure>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 3a — Exhibition highlights + social */}
      <section className={`${styles.section} ${styles.expoSection}`}>
        <div className="container">
          <ScrollReveal className={styles.expoHead}>
            <div>
              <h2 className={styles.title}>{exhibitions.title}</h2>
              <p className={styles.text}>{exhibitions.text}</p>
            </div>
            <SocialLinks label={exhibitions.follow} />
          </ScrollReveal>
        </div>
        <ScrollStrip className={styles.expoStrip} label={exhibitions.title}>
          {exhibitions.photos.map((p) => (
            <div key={p.src} className={styles.expoItem} role="listitem">
              <figure>
                <div className={styles.expoImg}><Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 70vw, 280px" /></div>
                <figcaption>{p.caption}</figcaption>
              </figure>
            </div>
          ))}
        </ScrollStrip>
      </section>

      {/* 3b — Proof: real certificates, each opens its PDF */}
      <section className={styles.certSection} aria-labelledby="home-certs">
        <div className="container">
          <div className={styles.certHead}>
            <h2 id="home-certs" className={styles.certTitle}>{certs.title}</h2>
            <Link href="/certifications/#certificates" className="link-arrow">{certs.link} <Icon name="arrow-right" /></Link>
          </div>
        </div>
        <ul className={styles.certStrip}>
          {certificates.map((c) => (
            <li key={c.key}>
              <a href={c.pdf} target="_blank" rel="noopener noreferrer" className={styles.certItem} aria-label={`${c.short} — ${c.name} certificate (PDF)`}>
                <span className={styles.certThumb}><Image src={c.image} alt={`${c.name} certificate of Sunita Agri Exports`} fill sizes="96px" /></span>
                <span className={styles.certName}>{c.short}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 4 — How we operate: text left, image right */}
      <section className={`${styles.section} ${styles.soft}`}>
        <div className={`container ${styles.process}`}>
          <ScrollReveal>
            <h2 className={styles.title}>{process.title}</h2>
            <p className={styles.text}>{process.text}</p>
            <ol className={styles.steps}>
              {process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</span>
                  <div><h3>{s.title}</h3><p>{s.text}</p></div>
                </li>
              ))}
            </ol>
          </ScrollReveal>
          <ScrollReveal className={styles.processImg}>
            <Image src={process.image} alt={process.imageAlt} fill sizes="(max-width: 860px) 100vw, 45vw" />
          </ScrollReveal>
        </div>
      </section>

      {/* 5 — Global reach */}
      <section className={`${styles.section} ${styles.reachSection}`}>
        <div className={`container ${styles.reach}`}>
          <ScrollReveal className={styles.reachCopy}>
            <h2 className={styles.title}>{reach.title}</h2>
            <p className={styles.text}>{reach.text}</p>
            <dl className={styles.regions}>
              {regions.map((r) => (
                <div key={r.name}>
                  <dt>{r.name}</dt>
                  <dd>{r.markets.map((m, i) => (
                    <span key={m.slug}>{i > 0 && ', '}<Link href={`/exports/${m.slug}/`}>{m.name}</Link></span>
                  ))}</dd>
                </div>
              ))}
            </dl>
            <Link href="/exports/" className="link-arrow">{reach.link} <Icon name="arrow-right" /></Link>
          </ScrollReveal>
          <ScrollReveal className={styles.reachGlobe}>
            <Globe origin={exportOrigin} destinations={destinations} fallback="/images/globe-static.webp" label={reach.globeLabel} />
          </ScrollReveal>
        </div>
      </section>

      {/* Buyer reviews, once any are published in admin */}
      <BuyerReviews />
      <ReviewsSchema />

      {/* 6 — First questions */}
      <FaqSection
        faqs={HOME_FAQS}
        title="Before your first order"
        lead={<>More on lead times, documents and packing in the <Link href="/faq/" className="text-green">importer FAQ</Link>.</>}
      />

      {/* 7 — Get a quote */}
      <section className={styles.quoteSection}>
        <div className="container">
          <ScrollReveal className={styles.quote}>
            <h2 className={styles.title}>{quote.title}</h2>
            <p className={styles.text}>{quote.text}</p>
            <div className={styles.quoteActions}>
              <Link href="/contact/" className="btn btn-primary btn-lg">{quote.cta} <Icon name="arrow-right" /></Link>
              <Link href="/contact/?type=sample" className="btn btn-outline btn-lg">{quote.sample}</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={styles.quoteLink}>{quote.whatsapp}</a>
            </div>
            <p className={styles.text}>Email <EmailLinks sep=" or " />, or <a href="/downloads/sunita-agri-exports-catalogue.pdf" download>download the catalogue (PDF)</a>.</p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
