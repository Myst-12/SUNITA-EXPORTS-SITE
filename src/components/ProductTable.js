import Link from '@/components/Link';
import { getAllProducts, productUrl, shortName } from '@/data/products';
import styles from './ProductTable.module.css';

// A buyer's reference table on the "exporter in India" pages. Every value comes from the product catalogue, so it
// stays in step with the product pages; anything the catalogue does not hold shows a neutral fallback.
// Each group picks products by `slugs` (in that order) or by `category` / `subcategory` / `match`.
const list = (a, n) => (a && a.length ? a.slice(0, n).join(', ') : '');

function pick(all, g) {
  if (g.slugs) return g.slugs.map((s) => all.find((p) => p.slug === s)).filter(Boolean);
  return all.filter((p) => (!g.category || p.category === g.category || (p.also || []).some((a) => a.category === g.category))
    && (!g.subcategory || p.subcategory === g.subcategory)
    && (!g.match || g.match(p)));
}

export default function ProductTable({ id = 'specifications', eyebrow = 'Specifications at a glance', title, lead, groups, note }) {
  const all = getAllProducts();
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id={`${id}-title`}>{title}</h2>
            {lead && <p className="lead">{lead}</p>}
          </div>
        </div>

        {groups.map((g) => {
          const rows = pick(all, g);
          if (!rows.length) return null;
          return (
            <div key={g.title} className={styles.group}>
              {groups.length > 1 && <h3 className={styles.groupTitle}>{g.title}</h3>}
              <div className={styles.wrap} tabIndex={0} role="region" aria-label={`${g.title} table, scrolls sideways on small screens`}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col">Forms</th>
                      <th scope="col">Grades</th>
                      <th scope="col">Packing</th>
                      <th scope="col">Shelf life</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((p) => (
                      <tr key={p.slug}>
                        <th scope="row"><Link href={productUrl(p)}>{shortName(p.name)}</Link>{p.hsCode && <small>HS {p.hsCode}</small>}</th>
                        <td>{list(p.forms, 3) || 'On request'}</td>
                        <td>{list(p.grades, 4) || 'To your specification'}</td>
                        <td>{list(p.packaging, 2) || 'On request'}</td>
                        <td>{p.shelfLife || 'On request'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}

        {note !== false && (
          <p className={styles.note}>{note || 'Typical values, confirmed per contract and lot.'} Don’t see what you need? <Link href="/contact/">Send us the specification</Link> and we will check supply.</p>
        )}
      </div>
    </section>
  );
}
