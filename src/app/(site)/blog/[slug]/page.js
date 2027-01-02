import Link from '@/components/Link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/Breadcrumb';
import Icon from '@/components/Icon';
import { blogPosts } from '@/data/blog';
import { BLOG_PRODUCTS } from '@/data/blogProducts';
import { getAllProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { articleSchema, speakableSchema } from '@/lib/schemas';
import { CONTACT, whatsappLink } from '@/config/site';
import styles from './post.module.css';
import { seoTitle } from '@/lib/seoTitle';
import { OG_BASE, ogImage } from '@/lib/openGraph';
import { BLOG_SEO_TITLES } from '@/data/blog/seoTitles';
import { specialistForProduct, labelInSentence } from '@/data/specialist';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: 'Article not found' };
  return {
    title: seoTitle(BLOG_SEO_TITLES[post.slug] || post.title),
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { ...OG_BASE, type: 'article', title: post.title, description: post.excerpt, images: [await ogImage(post.image, post.title)], publishedTime: post.date },
  };
}

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  // Guides that share a tag first, newest first, then the newest of the rest: six in all.
  const others = [...blogPosts].filter((p) => p.slug !== post.slug).sort((a, b) => (a.date < b.date ? 1 : -1));
  const shares = (p) => p.tags?.some((t) => post.tags?.includes(t));
  const more = [...others.filter(shares), ...others.filter((p) => !shares(p))].slice(0, 6);
  const all = getAllProducts();
  const products = (BLOG_PRODUCTS[post.slug] || []).map((s) => all.find((p) => p.slug === s)).filter(Boolean);
  const specs = products.filter((p) => Object.keys(p.specifications || {}).length > 0).slice(0, 4);
  const supplier = products[0] ? specialistForProduct(products[0]) : [];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({ ...post, publishedDate: post.date, url: `/blog/${post.slug}/` })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema({ path: `/blog/${post.slug}/`, name: post.title, selectors: ['h1', 'article h2 + p'] })) }} />
      <article>
        <header className={styles.head}>
          <div className="container container-narrow">
            <Breadcrumb inline items={[{ label: 'Blog', href: '/blog/' }, { label: post.title.split(':')[0], href: `/blog/${post.slug}/` }]} />
            <div className="chip-row">{post.tags?.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.meta}><time dateTime={post.date}>{fmt(post.date)}</time> · {post.readTime} read · {post.author} · Reviewed by Alok Dhanuka, Director</p>
          </div>
        </header>
        <div className="container container-narrow">
          <div className={styles.cover}><Image src={post.image} alt={post.title} fill priority fetchPriority="high" sizes="(max-width: 900px) 100vw, 860px" /></div>
          <div className={`prose ${styles.body}`} dangerouslySetInnerHTML={{ __html: post.content }} />
          {specs.length > 0 && (
            <section className={`prose ${styles.body}`}>
              <h2>Typical specifications and HS codes</h2>
              {specs.map((p) => (
                <div key={p.slug}>
                  <h3><Link href={`/products/${p.category}/${p.slug}/`}>{p.name}</Link>{p.hsCode && ` (HS ${p.hsCode})`}</h3>
                  <table className="spec-table">
                    <tbody>
                      {Object.entries(p.specifications).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                    </tbody>
                  </table>
                </div>
              ))}
              <p>Values are typical. A certificate of analysis goes with each shipment. Need a tighter limit? Send it with your enquiry and we quote against it.</p>
            </section>
          )}
          <aside className={styles.cta}>
            <div>
              <strong>Planning your next shipment from India?</strong>
              <p>Send your product list — we reply with FOB prices within 24 hours.{supplier.length > 0 && <> See our {supplier.map((sp, i) => <span key={sp.href}>{i > 0 && ' and '}<Link href={sp.href}>{labelInSentence(sp.label)}</Link></span>)} page{supplier.length > 1 ? 's' : ''}.</>}</p>
            </div>
            <div className="btn-row">
              <Link href="/contact/" className="btn btn-primary">Get a quote <Icon name="arrow-right" /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"><Icon name="whatsapp" /> {CONTACT.whatsappDisplay}</a>
            </div>
          </aside>
        </div>
      </article>

      {products.length > 0 && (
        <section className="section-sm">
          <div className="container">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Related products</h2>
            <div className="grid-4">{products.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="section-sm section-soft">
          <div className="container container-narrow">
            <h2 style={{ fontSize: '1.4rem' }}>More guides</h2>
            <div className={styles.more}>
              {more.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className={styles.moreItem}>
                  <span className={styles.moreImg}><Image src={p.image} alt={`Cover image: ${p.title}`} fill sizes="96px" /></span>
                  <span><strong>{p.title}</strong><small>{p.readTime} read</small></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
