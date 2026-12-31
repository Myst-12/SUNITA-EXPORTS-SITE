import SeoLanding from '@/components/SeoLanding';
import ContainerPlanner from '@/components/ContainerPlanner';
import ContainerLoadTable from '@/components/ContainerLoadTable';
import SupplierCheck from '@/components/SupplierCheck';
import { COMPANY } from '@/config/site';
import { FMCG_SCOPE } from '@/data/products';
import { PAGE_FAQS } from '@/data/pageFaqs';

export const metadata = {
  title: { absolute: 'Indian Grocery Exporter: Mixed Containers from Mumbai' },
  description: `Indian grocery exporter since ${COMPANY.foundingYear}: rice, atta, dals, spices, snacks, sweets, tea and branded FMCG in mixed containers from Mumbai to 40+ countries.`,
  keywords: ['Indian grocery exporter', 'Indian grocery exporters in India', 'Indian grocery supplier', 'Indian FMCG exporter', 'Indian grocery wholesale export', 'mixed container Indian groceries'],
  alternates: { canonical: '/indian-grocery-exporter/' },
};

const SECTIONS = [
  {
    title: 'A complete Indian grocery range from one exporter',
    paras: [
      `Sunita Agri Exports is a Mumbai-based Indian grocery exporter and Govt. recognised Star Export House, supplying importers, wholesalers, supermarkets and restaurant suppliers since ${COMPANY.foundingYear}. Instead of buying rice from one supplier, spices from another and packaged foods from a third, our buyers send one list and receive one container.`,
      'The range covers everything on an Indian grocery shelf: basmati and regional rice, atta and flours, every everyday dal, whole and ground spices, ready masalas, snacks and namkeen, biscuits, sweets, tea and coffee, pickles, papad, ghee, plus personal and home care. Products are sourced from established Indian manufacturers — branded where export availability allows, or packed under your own label.',
      `Snacks, biscuits, sweets, instant food and household goods are ${FMCG_SCOPE}.`,
    ],
  },
  {
    title: 'Mixed containers built around your shelf',
    paras: [
      'Most grocery importers buy from us as a mixed 20 ft or 40 ft container. We combine cartons of 50+ FMCG SKUs with bulk or retail packs of rice, pulses and spices, check manufacturing dates before stuffing so products arrive with the longest shelf life, and send one packing list and one set of export documents.',
      'Prices are quoted FOB Nhava Sheva (Mumbai), with CFR or CIF to your port on request. Send your product list on the quote form or WhatsApp and we reply within 24 hours.',
    ],
  },
  {
    title: 'Indian grocery supplier for the Middle East',
    paras: [
      'The Gulf is our biggest market. Mumbai to Jebel Ali, Dammam, Hamad, Shuwaikh, Sohar and Khalifa Bin Salman are short sea routes, so Gulf buyers can order smaller, more frequent mixed loads. We supply Arabic/English labelling or Arabic stickers for GCC rules, halal certificates where required, and the full document set your clearing agent needs.',
    ],
  },
];

const RANGE = [
  { title: 'Rice', text: '1121, 1509 and traditional basmati, sella rice, sona masoori, ponni and more.', href: '/products/rice/' },
  { title: 'Pulses & dals', text: 'Chana, toor, moong, urad, masoor, rajma, kabuli chana and every split dal.', href: '/products/pulses-legumes/' },
  { title: 'Spices & masalas', text: 'Whole spices, powders and blended masalas in bulk or retail packs.', href: '/products/indian-spices/' },
  { title: 'Flours', text: 'Chakki atta, maida, besan, sooji, rice and millet flours.', href: '/products/flours-milling/' },
  { title: 'Packaged Indian FMCG', text: 'Snacks, biscuits, sweets, instant food, pickles, papad, tea, ghee.', href: '/fmcg/' },
  { title: 'Private label', text: 'Your brand on rice, atta, dals and spices, packed in Mumbai.', href: '/private-label/' },
];

const FAQS = PAGE_FAQS['indian-grocery-exporter'];

export default function Page() {
  return (
    <SeoLanding
      crumb="Indian Grocery Exporter" href="/indian-grocery-exporter/"
      eyebrow="Indian grocery export · Mumbai"
      title="Indian grocery exporter — mixed containers for importers and supermarkets"
      lead="Rice, dals, spices, flours and branded Indian FMCG — consolidated in one container from Mumbai to the Gulf and 40+ countries."
      image="/images/scenes/grocery-store.webp" imageAlt="Indian grocery store shelves"
      quote="Indian grocery mixed container"
      sections={SECTIONS} range={RANGE} rangeTitle="Everything for an Indian grocery aisle"
      featured={['1121-basmati-rice', 'chakki-atta', 'chana-dal', 'turmeric-powder', 'snacks-namkeen', 'biscuits-bakery', 'pickles-chutneys', 'tea-instant-beverages']}
      faqs={FAQS} faqTitle="Importing Indian groceries" enquiry itemList
    >
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Plan your grocery container</h2>
              <p className="lead">Pick the products you need and see how much of a 20 ft or 40 ft container they fill, then send the list to us for a quote.</p>
            </div>
          </div>
          <ContainerPlanner />
        </div>
      </section>
      <ContainerLoadTable />
      <SupplierCheck what="Indian groceries" />
    </SeoLanding>
  );
}
