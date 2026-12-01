import { ITEMS, CONTAINERS } from '@/data/containerLoad';

// Server-rendered version of the numbers behind the container planner, so the load estimates are in the page HTML.
// One product alone in a container is limited by weight or by volume, whichever is reached first.
const fullLoad = (item, c) => Math.min(c.maxT, c.maxV / item.vol);

export default function ContainerLoadTable() {
  return (
    <section className="section-sm" aria-labelledby="container-load-table">
      <div className="container" style={{ maxWidth: 860 }}>
        <h2 id="container-load-table" style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>How much fits in one container</h2>
        <p className="text-muted" style={{ marginBottom: '1rem' }}>
          Planning estimates for each product packed alone in a {CONTAINERS['20'].label} ({CONTAINERS['20'].maxT} MT, {CONTAINERS['20'].maxV} m³ usable) or a {CONTAINERS['40'].label} ({CONTAINERS['40'].maxT} MT, {CONTAINERS['40'].maxV} m³ usable) container. Mixed loads share the same weight and volume limits. We confirm the final load plan with your quote.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="spec-table" style={{ width: '100%' }}>
            <caption className="visually-hidden">Approximate container capacity by product</caption>
            <thead>
              <tr><th scope="col">Product</th><th scope="col">Volume per MT (m³)</th><th scope="col">Full {CONTAINERS['20'].label} (MT)</th><th scope="col">Full {CONTAINERS['40'].label} (MT)</th></tr>
            </thead>
            <tbody>
              {ITEMS.map((i) => (
                <tr key={i.id}>
                  <th scope="row">{i.name}</th>
                  <td>{i.vol.toFixed(1)}</td>
                  <td>{fullLoad(i, CONTAINERS['20']).toFixed(1)}</td>
                  <td>{fullLoad(i, CONTAINERS['40']).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
