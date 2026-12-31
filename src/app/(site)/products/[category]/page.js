import Link from '@/components/Link';
import { SPECIALIST_PAGES, specialistForCategory, specialistHref, labelInSentence } from '@/data/specialist';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { productCategories, getCategoryBySlug, FMCG_SCOPE } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import FmcgFamilyLinks from '@/components/FmcgFamilyLinks';
import { FMCG_FAMILY_LINKS } from '@/data/fmcg/familyLinks';
import Breadcrumb from '@/components/Breadcrumb';
import Icon from '@/components/Icon';
import KeyFacts from '@/components/KeyFacts';
import EnquirySection from '@/components/EnquirySection';
import { COMPANY, SITE_URL, whatsappLink } from '@/config/site';
import { faqSchema } from '@/lib/schemas';
import { categorySummaries } from '@/data/catalog/categorySummaries';
import styles from '../products.module.css';
import { seoTitle } from '@/lib/seoTitle';

export const dynamicParams = false;

export async function generateStaticParams() {
  return productCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat || cat.service) return { title: 'Category not found' };
  const url = `/products/${cat.slug}/`;
  const description = cat.slug === 'foodstuff-fmcg' ? `Packaged atta, masalas, snacks, sweets and tea: ${FMCG_SCOPE}.` : cat.metaDescription;
  return {
    title: seoTitle(cat.metaTitle),
    description,
    keywords: [`${cat.name} list`, `${cat.name} varieties`, `${cat.name} specifications`, `${cat.name} supplier in India`, `bulk ${cat.name}`],
    alternates: { canonical: url },
    openGraph: { type: 'website', title: cat.metaTitle, description, url, images: [{ url: cat.image }] },
  };
}

// FMCG families open the matching part of the orderable product list instead of a details page.
const listLink = (p) => (p.category === 'foodstuff-fmcg' && FMCG_FAMILY_LINKS[p.slug] ? { href: FMCG_FAMILY_LINKS[p.slug], cta: 'See products' } : {});

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat || cat.service) notFound();

  const name = cat.name;
  const specialist = specialistForCategory(cat.slug);
  const lower = labelInSentence(name);
  const grouped = !cat.flat && cat.subcategories.length > 1;
  const isFmcg = cat.slug === 'foodstuff-fmcg';
  const faqs = [
    {
      question: `Which ${lower} do you export?`,
      answer: isFmcg
        ? `${cat.products.map((pr) => pr.name).join(', ')}. These are ${FMCG_SCOPE}. Each one opens our FMCG product list, where you can see every pack and order online.`
        : `${cat.listedCount} products${grouped ? ` across ${cat.subcategories.length} groups — ${cat.subcategories.map((s) => s.name).join('; ')}` : ''}. Each product page has a downloadable specification sheet and a quote button.`,
    },
    {
      question: `How can I get a price list for ${lower}?`,
      answer: 'Prices change with crop and market conditions, so we quote fresh for every enquiry. Send your product list, grades, quantities and destination port and we reply with FOB prices within 24 hours, and CFR or CIF on request.',
    },
    {
      question: `Can I combine ${lower} with other products in one container?`,
      answer: `Yes. Any product in this range can travel in a mixed 20 ft or 40 ft container with spices, rice, pulses and Indian groceries. We ship to ${COMPANY.countriesServed} countries.`,
    },
  ];
  const others = productCategories.filter((c) => c.slug !== cat.slug);
  const exporterPages = SPECIALIST_PAGES.filter((p) => p.category === cat.slug);
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${name} exported by ${COMPANY.name}`,
    ...(isFmcg ? { description: FMCG_SCOPE } : {}),
    numberOfItems: cat.listedCount,
    itemListElement: cat.products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}/products/${p.category}/${p.slug}/` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      <section className={styles.catHero}>
        <div className="container">
          <Breadcrumb inline items={[{ label: 'Products', href: '/products/' }, { label: name, href: `/products/${cat.slug}/` }]} />
          <div className={styles.catHeroGrid}>
            <div>
              <h1>{name}: full range and specifications</h1>
              <p className="lead">{cat.description}</p>
              <p className={styles.catCount}>{isFmcg
                ? <>{FMCG_SCOPE.charAt(0).toUpperCase() + FMCG_SCOPE.slice(1)} · <Link href="/fmcg/catalogue/">order online from the FMCG product list</Link></>
                : `${cat.productCount} products${cat.listedCount > cat.productCount ? `, plus ${cat.listedCount - cat.productCount} also listed in other ranges` : ''} · specification sheet and quote on every product`}</p>
              {specialist && (
                <p className={styles.catCount}>Buying in bulk or under your own brand? See our <Link href={specialist.href}>{labelInSentence(specialist.label)} page</Link>: grades, packing, certificates and terms.{cat.slug === 'herbs-botanicals' && <> For guar gum powder and splits, see our <Link href="/guar-gum-exporter-in-india/">guar gum exporter page</Link>.</>}{cat.slug === 'oilseeds' && <> For Java, Bold, blanched and roasted peanuts, see our <Link href="/groundnut-exporter-in-india/">groundnut exporter page</Link>.</>}{cat.slug === 'dehydrated-onion-garlic' && <> For tomato, beetroot, carrot, potato and other dried vegetables, see our <Link href="/dehydrated-vegetables-exporter-in-india/">dehydrated vegetables exporter page</Link>.</>}{cat.slug === 'flours-milling' && <> For ragi, jowar, bajra and the small millets, see our <Link href="/millets-exporter-in-india/">millets exporter page</Link>.</>}</p>
              )}
              {!isFmcg && (
                <div className="chip-row mt-2" aria-label="Cultivation">
                  {['Conventional', 'IPM', 'Organic'].map((t) => <span key={t} className="chip chip-lime">{t}</span>)}
                </div>
              )}
              <div className="btn-row mt-3">
                <Link rel="nofollow" href={`/contact/?product=${encodeURIComponent(name)}`} className="btn btn-primary">Request a quote <Icon name="arrow-right" /></Link>
                <a href={whatsappLink(`Hello, please share your ${lower} price list.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><Icon name="whatsapp" /> WhatsApp</a>
              </div>
              <KeyFacts path={`/products/${cat.slug}/`} />
            </div>
            <div className={styles.catHeroImg}>
              <Image src={cat.image} alt={`${name} exporter in India`} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {cat.note && <p className={styles.catNote}><Icon name="shield" size={16} /> {cat.note}</p>}
          {grouped && (
            <nav className={`chip-row ${styles.subNav}`} aria-label={`${name} groups`}>
              {cat.subcategories.map((s) => <a key={s.slug} href={`#${s.slug}`} className="chip">{s.name} <span className="text-muted">· {s.products.length}</span></a>)}
            </nav>
          )}
          {grouped ? (
            cat.subcategories.map((s, si) => (
              <div key={s.slug} id={s.slug} className={styles.subSection}>
                <h2 className={styles.subTitle}>{s.name}</h2>
                <div className="grid-4">
                  {s.products.map((p, i) => <ProductCard key={p.slug} product={p} priority={si === 0 && i < 4} {...listLink(p)} />)}
                </div>
              </div>
            ))
          ) : (
            <div className="grid-4">
              <h2 className="visually-hidden">{name} products</h2>
              {cat.products.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 4} {...listLink(p)} />)}
            </div>
          )}
        </div>
      </section>

      {isFmcg && <FmcgFamilyLinks />}

      {categorySummaries[cat.slug] && (
        <section className="section-sm" aria-labelledby="cat-summary">
          <div className={`container ${styles.catFaq}`}>
            <h2 id="cat-summary">{name} in short</h2>
            <p className={styles.catSummary}>{categorySummaries[cat.slug].replace('{count}', cat.productCount)}</p>
          </div>
        </section>
      )}

      <section className="section-sm section-soft">
        <div className={`container ${styles.catFaq}`}>
          <div>
            <h2>Questions importers ask</h2>
            <p className="lead">Need something that isn’t listed? Send us the product and specification and we will check supply.</p>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details key={f.question} className="faq-item" open={i === 0}>
                <summary>{f.question}</summary>
                <div className="faq-answer">{f.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {exporterPages.length > 0 && (
        <section className="section-sm">
          <div className="container">
            <h2 className={styles.otherTitle}>Export pages: grades, specifications and container loads</h2>
            <div className="chip-row">
              {exporterPages.map((p) => <Link key={p.slug} href={specialistHref(p.slug)} className="chip">{/^(?!indian ).* exporter$/i.test(p.crumb) ? `${p.crumb} in India` : p.crumb}</Link>)}
            </div>
          </div>
        </section>
      )}

      <EnquirySection product={name} title={`Get a quote for ${lower}`} />

      <section className="section-sm">
        <div className="container">
          <h2 className={styles.otherTitle}>Other categories</h2>
          <div className="chip-row">
            {others.map((c) => (
              <Link key={c.slug} href={`/products/${c.slug}/`} className="chip">{c.name} <span className="text-muted">· {c.productCount}</span></Link>
            ))}
            <Link href="/private-label/" className="chip">Private Label &amp; OEM</Link>
          </div>
        </div>
      </section>
    </>
  );
}
