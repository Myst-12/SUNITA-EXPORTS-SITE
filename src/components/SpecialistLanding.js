import Image from 'next/image';
import Link from '@/components/Link';
import PageHero from '@/components/PageHero';
import ContactBar from '@/components/ContactBar';
import ProductCard from '@/components/ProductCard';
import ProductTable from '@/components/ProductTable';
import FactoryProof from '@/components/FactoryProof';
import BuyerReviews from '@/components/BuyerReviews';
import ReviewsSchema from '@/components/ReviewsSchema';
import FaqSection from '@/components/FaqSection';
import Icon from '@/components/Icon';
import VideoEmbed from '@/components/VideoEmbed';
import InquiryForm from '@/components/InquiryForm';
import { getAllProducts, getCategoryBySlug, productUrl } from '@/data/products';
import { exportDestinations } from '@/data/countries';
import { certificates } from '@/data/certificates';
import { blogPosts } from '@/data/blog';
import { getSpecialist, specialistHref, labelInSentence } from '@/data/specialist';
import { whatsappLink, flagCode } from '@/config/site';
import { seoTitle } from '@/lib/seoTitle';
import { landingProductSchema, speakableSchema, itemListSchema } from '@/lib/schemas';
import ExporterComparison, { exporterListSchema } from '@/components/ExporterComparison';
import SupplierCheck from '@/components/SupplierCheck';
import { SITE_URL } from '@/config/site';
import s from '@/app/(site)/pages.module.css';
import x from './SpecialistLanding.module.css';

// One page per buyer search ("cumin seeds exporter in India", "basmati rice exporter in India"…). The words live in
// src/data/specialist/; the product table, cards, certificates and markets come from the shared site data.

export function specialistMetadata(slug) {
  const p = getSpecialist(slug);
  const url = specialistHref(slug);
  return {
    title: seoTitle(p.metaTitle),
    description: p.description,
    keywords: [...p.keywords, p.crumb.replace(/exporter$/i, 'manufacturer in India')],
    alternates: { canonical: url },
    openGraph: { type: 'website', title: p.metaTitle, description: p.description, url, images: [{ url: p.image }] },
  };
}

const BROAD_HUBS = ['indian-spices-exporter', 'indian-rice-exporter', 'food-exporters-in-mumbai'];
const CERT_KEYS = ['spices-board', 'iso-22000', 'fssai', 'apeda-rcmc', 'kosher', 'star-export-house'];

function Section({ sec }) {
  return (
    <div className={x.block}>
      <h2>{sec.title}</h2>
      {sec.paras?.map((para) => <p key={para.slice(0, 48)}>{para}</p>)}
      {sec.list && (
        <ul className={x.list}>
          {sec.list.map((li) => <li key={li.slice(0, 48)}><Icon name="check" size={16} /><span>{li}</span></li>)}
        </ul>
      )}
      {sec.link && <p><Link href={sec.link.href}>{sec.link.text}</Link></p>}
    </div>
  );
}

export default function SpecialistLanding({ slug }) {
  const p = getSpecialist(slug);
  const href = specialistHref(slug);
  const all = getAllProducts();
  const featured = (p.featured || []).map((f) => all.find((q) => q.slug === f)).filter(Boolean);
  const guides = (p.guides || []).map((g) => blogPosts.find((b) => b.slug === g)).filter(Boolean);
  const related = (p.related || []).map((r) => getSpecialist(r) && { slug: r, ...getSpecialist(r) }).filter(Boolean);
  const cat = p.category ? getCategoryBySlug(p.category) : null;
  const certs = CERT_KEYS.map((k) => certificates.find((c) => c.key === k)).filter(Boolean);
  const half = Math.ceil(p.sections.length / 2);

  // The broadest pages (all spices, all rice, the Mumbai office) are not one product, so they get no Product markup.
  const productSchema = BROAD_HUBS.includes(slug) ? null : landingProductSchema({
    name: p.quote, description: p.description, image: p.image, path: href, category: cat?.name, facts: p.facts,
  });

  // The guides show a general scene, not the product, so their alt text stays a plain description.
  const heroAlt = p.compare || !/exporter$/.test(p.crumb) ? p.imageAlt : `${p.imageAlt} - ${p.crumb}${/^indian/i.test(p.crumb) ? '' : ' in India'}, Sunita Agri Exports`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema({ path: href, name: p.metaTitle || p.h1 })) }} />
      {BROAD_HUBS.includes(slug) && featured.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema({ name: p.featuredTitle || p.h1, path: href, items: featured.map((q) => ({ name: q.name, path: productUrl(q) })) })) }} />}
      {productSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />}
      {p.compare && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(exporterListSchema({ tag: p.compare, name: p.h1, path: href, siteUrl: SITE_URL })) }} />}
      <PageHero crumbs={[{ label: p.crumb, href }]} eyebrow={p.eyebrow} title={p.h1} lead={p.lead} image={p.image} imageAlt={heroAlt}>
        <Link rel="nofollow" href={`/contact/?product=${encodeURIComponent(p.quote)}`} className="btn btn-primary btn-lg">Get a quote <Icon name="arrow-right" /></Link>
        <a href={whatsappLink(`Hello, I am interested in: ${p.quote}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg"><Icon name="whatsapp" /> WhatsApp</a>
      </PageHero>

      {p.facts && (
        <section className="section-sm" aria-label="Key facts">
          <div className="container">
            <dl className={x.facts}>
              {p.facts.map((f) => <div key={f.label} className={x.fact}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          </div>
        </section>
      )}

      <section className="section">
        <div className={`container ${x.prose}`}>
          {p.sections.slice(0, half).map((sec) => <Section key={sec.title} sec={sec} />)}
        </div>
      </section>

      {p.compare && <ExporterComparison tag={p.compare} what={p.compareWhat || p.quote} />}

      <SupplierCheck what={labelInSentence(p.quote)} product={featured[0]} />

      {p.units && <FactoryProof units={p.units} what={p.quote} />}

      {p.table && <ProductTable id="specifications" {...p.table} />}

      <section className={`section ${s.tintLime}`} aria-labelledby="quality-title">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Quality you can check</span>
              <h2 id="quality-title">{p.qualityTitle || 'Registered exporter, tested per lot'}</h2>
              <p className="lead">A specification sheet is on every product page, a certificate of analysis comes with every lot, and third-party lab reports are arranged against your market’s limits. Certificates can be downloaded on the <Link href="/certifications/">certifications page</Link>.</p>
            </div>
          </div>
          <div className={s.badges}>
            {certs.map((c) => (
              <div key={c.key} className={s.badge}>
                <span className="icon-tile lime"><Icon name="shield" /></span>
                <div><strong>{c.short}</strong><small>{c.what}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {p.sections.length > half && (
        <section className="section">
          <div className={`container ${x.prose}`}>
            {p.sections.slice(half).map((sec) => <Section key={sec.title} sec={sec} />)}
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className={`section ${s.tintWarm}`}>
          <div className="container">
            <div className="section-head">
              <div><span className="eyebrow">Specification sheet on each</span><h2>{p.featuredTitle || 'Products on this page'}</h2></div>
              {cat && <Link href={`/products/${cat.slug}/`} className="link-arrow">All {labelInSentence(cat.name)} <Icon name="arrow-right" /></Link>}
            </div>
            <div className="grid-4">{featured.map((q) => <ProductCard key={q.slug} product={q} />)}</div>
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div><span className="eyebrow">Buyer guides</span><h2>Read before you buy</h2></div>
              <Link href="/blog/" className="link-arrow">All guides <Icon name="arrow-right" /></Link>
            </div>
            <div className={s.cards}>
              {guides.map((g) => (
                <Link key={g.slug} href={`/blog/${g.slug}/`} className={s.imgCard}>
                  <div className={s.cardImg}><Image src={g.image} alt={g.title} fill sizes="(max-width: 700px) 100vw, 30vw" /></div>
                  <div className={s.cardBody}><h3>{g.title}</h3><p>{g.excerpt}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className={`section-sm ${s.tintLime}`}>
          <div className="container">
            <h2 className={x.smallHead}>Related export pages</h2>
            <div className="chip-row">
              {related.map((r) => <Link key={r.slug} href={specialistHref(r.slug)} className="chip">{r.crumb}</Link>)}
              {cat && <Link href={`/products/${cat.slug}/`} className="chip">{cat.name}: full range</Link>}
              <Link href="/mixed-container/" className="chip">Mixed container</Link>
              <Link href="/private-label/" className="chip">Private label</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-sm">
        <div className="container">
          <h2 className={x.smallHead}>Markets we ship to from Mumbai</h2>
          <div className="chip-row">
            {exportDestinations.map((d) => <Link key={d.slug} href={`/exports/${d.slug}/`} className="chip"><b style={{ fontSize: '0.7rem' }}>{flagCode(d.flag)}</b> {d.name}</Link>)}
          </div>
        </div>
      </section>

      {/* Optional: add a `video` object (title, description, thumbnailUrl, uploadDate, duration, contentUrl or embedUrl) to a page in src/data/specialist/ and it appears here with its VideoObject markup. */}
      {p.video && (
        <section className="section-sm">
          <div className={`container ${x.prose}`}><VideoEmbed {...p.video} /></div>
        </section>
      )}

      <section className={`section-sm section-soft ${x.anchor}`} id="enquiry">
        <div className={`container ${x.enquiry}`}>
          <div>
            <span className="eyebrow">Bulk & export enquiries</span>
            <h2 className={x.enqTitle}>Get a quote for {labelInSentence(p.quote)}</h2>
            <p className={x.enqText}>Share the grade, quantity, packing and destination. Our team replies within one business day with specifications and pricing.</p>
            <ul className={x.enqPoints} role="list">
              <li><Icon name="check" size={16} /> Conventional, IPM and organic</li>
              <li><Icon name="check" size={16} /> Samples and lab reports on request</li>
              <li><Icon name="check" size={16} /> Private label and custom packing</li>
              <li><Icon name="check" size={16} /> Full containers or mixed loads</li>
            </ul>
          </div>
          <div className={x.enqForm}>
            <InquiryForm product={p.quote} />
          </div>
        </div>
      </section>

      <BuyerReviews />
      <ReviewsSchema />

      <FaqSection faqs={p.faqs} eyebrow="Buyer FAQ" title={p.faqTitle || `${p.crumb}: questions buyers ask`} />

      <ContactBar product={p.quote} />
    </>
  );
}
