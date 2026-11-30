import Image from 'next/image';
import Breadcrumb from '@/components/Breadcrumb';
import { COMPANY } from '@/config/site';
import { GALLERY, VIDEO } from '@/data/infrastructure';
import VideoEmbed from '@/components/VideoEmbed';
import x from './infrastructure.module.css';

export const metadata = {
  title: 'Factories at Unjha, Guntur & Nizamabad',
  description:
    'Two factories at Unjha, Gujarat and units at Guntur and Nizamabad, with machinery for cleaning, Sortex sorting, hulling, grinding and packing.',
  alternates: { canonical: '/infrastructure/' },
};


export default function InfrastructurePage() {
  return (
    <>
      <section className={x.head}>
        <div className="container">
          <Breadcrumb inline items={[{ label: 'Infrastructure', href: '/infrastructure/' }]} />
          <h1>Infrastructure</h1>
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
