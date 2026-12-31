import Icon from '@/components/Icon';
import InquiryForm from '@/components/InquiryForm';
import ContactBar from './ContactBar';
import x from './EnquirySection.module.css';

// Server-rendered quote form for the commercial pages that are not built on SpecialistLanding
// (grocery, mixed container, FMCG, private label). Same form and the same wording as the exporter pages.
export default function EnquirySection({ product, title }) {
  return (
    <section className={`section-sm section-soft ${x.anchor}`} id="enquiry">
      <div className={`container ${x.enquiry}`}>
        <div>
          <span className="eyebrow">Bulk &amp; export enquiries</span>
          <h2 className={x.enqTitle}>{title || `Get a quote for ${product}`}</h2>
          <p className={x.enqText}>Share the products, quantity, packing and destination. Our team replies within one business day with specifications and pricing.</p>
          <ul className={x.enqPoints} role="list">
            <li><Icon name="check" size={16} /> Reply within one business day</li>
            <li><Icon name="check" size={16} /> Private label and custom packing</li>
            <li><Icon name="check" size={16} /> Full containers or mixed loads</li>
          </ul>
        </div>
        <div className={x.enqForm}>
          <InquiryForm product={product} />
        </div>
      </div>
      <ContactBar product={product} />
    </section>
  );
}
