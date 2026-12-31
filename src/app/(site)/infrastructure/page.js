import { brandTitle } from '@/lib/seoTitle';
import Image from 'next/image';
import Link from '@/components/Link';
import Breadcrumb from '@/components/Breadcrumb';
import KeyFacts from '@/components/KeyFacts';
import { COMPANY } from '@/config/site';
import { BY_UNIT, GALLERY, UNITS, VIDEO } from '@/data/infrastructure';
import { getRelatedProducts, productUrl } from '@/data/products';
import VideoEmbed from '@/components/VideoEmbed';
import x from './infrastructure.module.css';

export const metadata = {
  title: brandTitle('Factories: Unjha, Guntur, Nizamabad'),
  description:
    'Two factories at Unjha, Gujarat and units at Guntur and Nizamabad, with machinery for cleaning, Sortex sorting, hulling, grinding and packing.',
  alternates: { canonical: '/infrastructure/' },
};


const WHAT = { unjha: 'cumin, fennel, coriander, fenugreek, mustard and sesame', guntur: 'dried red chillies', nizamabad: 'turmeric' };

// What each stage does to a lot, for buyers comparing processors. General process facts; no capacity figures.
const STAGES = [
  ['Pre-cleaning', 'Sieves and air remove dust, straw, stalks and light seed.', 'All seeds, whole spices and grains'],
  ['Destoning', 'A vibrating air table separates stones, glass and mud balls, which are heavier than the crop.', 'All seeds, whole spices and grains'],
  ['Gravity separation', 'Grades by weight, so hollow, shrivelled and insect-damaged seed is taken out.', 'Seed spices and sesame'],
  ['Sortex optical colour sorting', 'Cameras find discoloured and foreign particles and air jets remove them.', 'Export and European grades'],
  ['Hulling', 'Removes the outer skin of the seed; the kernels are then dried and sorted again.', 'White hulled sesame'],
  ['Temperature-controlled grinding and sieving', 'Keeping the mill cool protects colour and volatile oil; sieving sets the mesh.', 'Chilli, turmeric, cumin and coriander powder'],
  ['Blending', 'Mixes ground spices to one recipe, so each lot matches the approved sample.', 'Masala blends and curry powder'],
  ['Steam sterilisation, on request', 'Steam lowers the bacteria count without chemicals.', 'Markets with strict microbiological limits'],
  ['Packing', 'Bulk bags of 25 and 50 kg, retail pouches from 50 g, or your own label.', 'Every product'],
];

export default function InfrastructurePage() {
  return (
    <>
      <section className={x.head}>
        <div className="container">
          <Breadcrumb inline items={[{ label: 'Infrastructure', href: '/infrastructure/' }]} />
          <h1>Our factories at Unjha, Guntur and Nizamabad</h1>
          <KeyFacts path="/infrastructure/" />
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className={x.intro}>
            <p className="lead">
              Sunita Agri Exports processes what it ships. Since {COMPANY.foundingYear} we have built our own processing base in the towns where
              India’s spices are grown and traded: two factories at Unjha in Gujarat, the country’s largest seed-spice market, and processing
              units at Guntur in Andhra Pradesh for chillies and at Nizamabad in Telangana for turmeric.
            </p>
            <p>
              Working next to the market yards means produce is cleaned and graded within days of harvest, while its colour, aroma and oil
              content are at their best. Each unit runs modern machinery for every stage of the work — pre-cleaning and destoning, gravity
              separation, Sortex optical colour sorting, hulling, temperature-controlled grinding and sieving, blending, and packing in bulk,
              retail and private-label formats. Steam sterilisation is available for markets that require it.
            </p>
            <p>
              Quality is checked at every step. Lots are sampled when they arrive and again before dispatch, and our own checks are backed by
              reports from internationally accredited laboratories for moisture, purity, colour, aflatoxins, pesticide residues and
              microbiology — so the product in the container matches the agreed specification from the first bag to the last.
            </p>
          </div>
        </div>
      </section>

      {VIDEO && (
        <section className="section-sm">
          <div className="container"><VideoEmbed {...VIDEO} /></div>
        </section>
      )}

      <section className="section-sm section-soft">
        <div className={`container ${x.units}`}>
          {Object.entries(UNITS).map(([key, u]) => (
            <div key={key}>
              <h2 className={x.title}>{u.place}</h2>
              <p>{u.text(WHAT[key])}</p>
              <div className="chip-row">
                {getRelatedProducts(BY_UNIT[key]).map((p) => <Link key={p.slug} href={productUrl(p)} className="chip">{p.name}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <h2 className={x.title}>What happens to a lot, stage by stage</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="spec-table" style={{ minWidth: 640 }}>
              <thead><tr><th scope="col">Stage</th><th scope="col">What it does</th><th scope="col">Used for</th></tr></thead>
              <tbody>{STAGES.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <h2 className={x.title}>Inside our units</h2>
          <div className={x.gallery}>
            {GALLERY.map((g) => (
              <div key={g.img} className={x.shot}>
                <Image src={g.img} alt={g.alt} fill sizes="(max-width: 700px) 50vw, 25vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <p className={x.closing}>Our strength is quality — from the market yard to the sealed container.</p>
        </div>
      </section>
    </>
  );
}
