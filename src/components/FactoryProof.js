import Image from 'next/image';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { UNITS, PROOF_PHOTOS } from '@/data/infrastructure';
import s from './FactoryProof.module.css';

// "Processed at our unit" block: shows buyers (and search engines) that we process this product ourselves, where,
// and how, with photos from our units. `units` is one unit key or several (the main spices page shows all three).
export default function FactoryProof({ units, what }) {
  const list = [].concat(units).map((u) => UNITS[u]).filter(Boolean);
  if (!list.length) return null;
  const one = list.length === 1;

  return (
    <section className={`section-sm ${s.wrap}`} aria-labelledby="factory-title">
      <div className={`container ${s.grid}`}>
        <div>
          <span className="eyebrow">Our own processing</span>
          <h2 id="factory-title" className={s.title}>{one ? list[0].title : 'Processed in our own units at Unjha, Guntur and Nizamabad'}</h2>
          {one
            ? <p className={s.text}>{list[0].text(what)}</p>
            : list.map((u) => <p key={u.place} className={s.text}><b>{u.place}:</b> {u.text(what).split('. ').slice(0, 1).join('')}.</p>)}
          <Link href="/infrastructure/" className="link-arrow">See our factories and machinery <Icon name="arrow-right" /></Link>
        </div>
        <div className={s.photos}>
          {PROOF_PHOTOS.map((p) => (
            <figure key={p.img} className={s.photo}>
              <Image src={p.img} alt={`${p.alt} at a Sunita Agri Exports processing unit`} fill sizes="(max-width: 860px) 33vw, 18vw" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
