import Link from '@/components/Link';
import { getAllProducts, productUrl, shortName } from '@/data/products';
import { guideFor } from '@/data/catalog/buyingGuides';
import { containerLoadText, ON_REQUEST } from '@/lib/productDetails';
import styles from './ProductTable.module.css';

// A buyer's reference table on the "exporter in India" pages. Every value comes from the product catalogue, so it
// stays in step with the product pages; anything the catalogue does not hold shows a neutral fallback.
// Each group picks products by `slugs` (in that order) or by `category` / `subcategory` / `match`.
const list = (a, n) => (a && a.length ? a.slice(0, n).join(', ') : '');

// What a buyer actually grades these goods by, most telling first. A product with no explicit `grades` list still has
// real values in the catalogue's typical specifications, so show those rather than a placeholder that tells nobody
// anything. Values are typical and confirmed per contract and lot, which the note under the table already says.
const GRADE_KEYS = ['Colour (ASTA)', 'Pungency (SHU)', 'Curcumin', 'Purity', 'Grain length', 'Average grain length',
  'Grain type', 'Protein', 'Piperine Content', 'Piperine', 'Marker', 'Oil content', 'Volatile Oil', 'Volatile oil',
  'Screen size', 'Particle size', 'Mesh', 'Count', 'Size', 'Whiteness (Kett)', 'Free Fatty Acid'];

// Microbiology and boilerplate are true but say nothing about grade, so they never fill this column.
const NOT_A_GRADE = new Set(['Total Plate Count', 'E. coli', 'Salmonella', 'Yeast & Mould', 'Reference standard',
  'Heavy metals', 'Identity', 'Plant part', 'Botanical source', 'Extraction solvent', 'Added colour', 'Extraneous dyes']);

function gradeFromSpecs(p, n = 2) {
  const specs = p.specifications || {};
  const usable = (k) => typeof specs[k] === 'string' && specs[k].trim() && !NOT_A_GRADE.has(k);
  // The grade-defining parameters first; after those, any other real value beats a placeholder that says nothing.
  const keys = [...GRADE_KEYS.filter(usable), ...Object.keys(specs).filter((k) => usable(k) && !GRADE_KEYS.includes(k))];
  return keys.slice(0, n).map((k) => `${k} ${specs[k]}`).join(' · ');
}

// When the crop comes in, from the product's own buying guide (sourced there). A row counts only when it names a
// month or season and is about harvest, not sowing; a product without one shows its origin alone.
const HARVEST = /harvest|arrivals|crop$|^season$|tapping|crushing season|collection|pod season/i;
const MONTH = /January|February|March|April|May\b|June|July|August|September|October|November|December|all year|winter|autumn|spring/i;
function harvest(p) {
  const row = (guideFor(p.slug)?.season || [])
    .map(([label, text]) => [label, text.split(/[.;](?:\s|$)/)[0]])
    .find(([label, text]) => HARVEST.test(label) && MONTH.test(text) && !(/^sown/i.test(text) && !/harvest|ready/i.test(text)));
  return row && `${/^harvest( and arrivals)?$/i.test(row[0]) ? 'Harvest' : row[0]}: ${row[1]}`;
}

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
                      <th scope="col">Origin and harvest</th>
                      <th scope="col">Packing</th>
                      <th scope="col">Container load</th>
                      <th scope="col">Shelf life</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((p) => {
                      const load = containerLoadText(p);
                      const crop = harvest(p);
                      return (
                      <tr key={p.slug}>
                        <th scope="row"><Link href={productUrl(p)}>{shortName(p.name)}</Link>{p.hsCode && <small>HS {p.hsCode}</small>}</th>
                        <td>{list(p.forms, 3) || 'On request'}</td>
                        <td>{list(p.grades, 4) || gradeFromSpecs(p) || 'Confirmed at quotation'}</td>
                        <td>{p.origin || 'Confirmed per lot'}{crop && <small>{crop}</small>}</td>
                        <td>{list(p.packaging, 2) || 'On request'}</td>
                        <td>{load.twenty === ON_REQUEST ? 'On request' : <>20 ft: {load.twenty}{load.forty !== ON_REQUEST && <small>40 ft: {load.forty}</small>}</>}</td>
                        <td>{p.shelfLife || 'On request'}</td>
                      </tr>
                      );
                    })}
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
