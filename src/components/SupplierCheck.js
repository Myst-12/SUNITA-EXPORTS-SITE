import { containerLoadText, ON_REQUEST } from '@/lib/productDetails';

// What buyers compare between exporters, and our answer for the product this page is about.
// Figures come from that product's catalogue entry; a row with no figure behind it is left out.
export default function SupplierCheck({ what, product }) {
  const specs = Object.entries(product?.specifications || {}).slice(0, 3).map(([k, v]) => `${k} ${v}`).join('; ');
  const load = product ? containerLoadText(product) : {};
  const rows = [
    ['Minimum order', 'What is the smallest order for one product?', '1 MT per product, or one mixed 20 ft container'],
    ['Mixed container', 'Can other products share the same container?', 'Yes: spices, rice, pulses, flours and groceries together in one 20 ft or 40 ft container'],
    ['Private label', 'Will you pack under my brand, and how long does it take?', 'Yes, from 50 g pouches to 50 kg bags with your artwork; 2–4 weeks'],
    specs && ['Specification', 'Which figures will be written into the contract?', `${product.shortName}: ${specs}. Your own specification can be agreed as well`],
    load.twenty && load.twenty !== ON_REQUEST && ['Container load', 'How much of this product fits in a container?', `${product.shortName}: ${load.twenty} in 20 ft${load.forty !== ON_REQUEST ? `, ${load.forty} in 40 ft` : ''}`],
    ['Quality check', 'Who tests the lot, and will I see the report?', 'Certificate of analysis with every lot; third-party lab reports arranged for your market’s limits'],
    ['Documents', 'Which papers come with the shipment?', 'Commercial invoice, packing list, bill of lading and certificate of origin; phytosanitary and fumigation certificates where needed'],
    ['Price and quote', 'What is the price based on, and how soon will I have it in writing?', 'A dated FOB Nhava Sheva (Mumbai) quote for your grade, packing and quantity within 24 hours, subject to final confirmation; CFR or CIF on request'],
  ].filter(Boolean);
  return (
    <section className="section-sm" aria-labelledby="supplier-check-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Compare suppliers</span>
            <h2 id="supplier-check-title">What should you compare before buying {what}?</h2>
            <p className="lead">Put the same questions to every exporter on your list. These are our answers.</p>
          </div>
        </div>
        <table className="spec-table" style={{ width: '100%' }}>
          <caption className="visually-hidden">Questions to ask any exporter of {what}, with the answers from Sunita Agri Exports</caption>
          <thead><tr><th scope="col">Ask any exporter</th><th scope="col">Sunita Agri Exports</th></tr></thead>
          <tbody>{rows.map(([k, ask, ours]) => <tr key={k}><th scope="row"><strong>{k}</strong><br />{ask}</th><td>{ours}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}
