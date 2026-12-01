import Link from '@/components/Link';
import { getAllProducts, productUrl } from '@/data/products';

// Plain links to every Foodstuff & FMCG product-family page. On /products/foodstuff-fmcg/ the family cards open the
// product list instead, so without these links the family pages would be reachable only from the sitemap.
export default function FmcgFamilyLinks({ id = 'fmcg-families' }) {
  const families = getAllProducts().filter((p) => p.category === 'foodstuff-fmcg');
  if (!families.length) return null;
  return (
    <section className="section-sm" aria-labelledby={id}>
      <div className="container">
        <h2 id={id} style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Browse each product family</h2>
        <div className="chip-row">
          {families.map((p) => <Link key={p.slug} href={productUrl(p)} className="chip">{p.name}</Link>)}
        </div>
      </div>
    </section>
  );
}
