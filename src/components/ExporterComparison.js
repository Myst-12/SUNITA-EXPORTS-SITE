import Link from '@/components/Link';
import { exportersFor, NP, VERIFIED } from '@/data/specialist/exporters';

// A named, alphabetical comparison of real Indian exporters for the "top / best exporter" pages.
// Every cell comes from the company's own website (the "Source" link); gaps say "Not published"
// rather than being guessed. We publish the page and are in the table, so the disclosure is on it.
export default function ExporterComparison({ tag = 'spices', what = 'Indian food', id = 'compare' }) {
  const rows = exportersFor(tag);
  if (rows.length < 2) return null;
  // `what` usually already begins with "Indian", so strip it where the sentence supplies its own.
  const bare = what.replace(/^Indian\s+/i, '');
  const COLS = [
    ['range', 'What they list'],
    ['based', 'Based in'],
    ['credentials', 'Certifications or recognition they publish'],
    ['markets', 'Markets they state'],
    ['mixed', 'Mixed containers'],
    ['moq', 'Smallest order they publish'],
  ];
  return (
    <section className="section-sm" aria-labelledby={`${id}-title`} id={id}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Named comparison</span>
            <h2 id={`${id}-title`}>{what} exporters in India, side by side</h2>
            <p className="lead">
              Listed alphabetically, not ranked. Every entry is a fact the company states on its own website,
              read on {VERIFIED}; where a company does not publish something, the cell says so. Published by
              Sunita Agri Exports, which is one of the companies in the table — so check each source yourself
              and ask every supplier on your shortlist the same questions.
            </p>
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="spec-table" style={{ width: '100%', minWidth: 720 }}>
            <caption className="visually-hidden">
              {what} exporters in India compared on range, location, certifications, markets, mixed containers and minimum order
            </caption>
            <thead>
              <tr>
                <th scope="col">Exporter</th>
                {COLS.map(([k, label]) => <th key={k} scope="col">{label}</th>)}
                <th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.name}>
                  <th scope="row">{e.us ? <><strong>{e.name}</strong> <span className="text-muted">(this site)</span></> : e.name}</th>
                  {COLS.map(([k]) => <td key={k}>{e[k]}</td>)}
                  <td>
                    {e.source.startsWith('/')
                      ? <Link href={e.source}>Company facts</Link>
                      : <a href={e.source} rel="nofollow noopener" target="_blank">Their site</a>}
                    {e.read && <><br /><small className="text-muted">read {e.read}</small></>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted" style={{ marginTop: '0.9rem', maxWidth: '72ch' }}>
          This is not a complete list of Indian {bare.toLowerCase()} exporters, and nothing here says one is
          better than another: the companies serve different buyers, sizes and markets. A blank in a column
          means the company does not state it publicly, not that it cannot do it — ask them.
        </p>
      </div>
    </section>
  );
}

/** ItemList markup for the same table, in the order it is rendered. */
export function exporterListSchema({ tag, name, path, siteUrl }) {
  const rows = exportersFor(tag);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: `${siteUrl}${path}`,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: rows.length,
    itemListElement: rows.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Organization',
        name: e.name,
        ...(e.source.startsWith('http') ? { url: e.source } : { url: siteUrl }),
        // A row whose company does not publish a base gets no address at all: "Not published" is a sentence for
        // a reader, never a place name for a machine.
        ...(e.based && e.based !== NP ? { address: { '@type': 'PostalAddress', addressLocality: e.based } } : {}),
      },
    })),
  };
}
