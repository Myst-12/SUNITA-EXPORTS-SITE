import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { TEXT } from '@/data/i18n';
import { fitTitle } from '@/lib/seoTitle';
import { langMarkets, langProducts, rangeLine } from '@/lib/intlData';
import { langAlternates } from '@/lib/i18n';
import Crumbs from '../../Crumbs';
import ProductCards from '../../ProductCards';
import IntlTrust from '../../IntlTrust';
import s from '../../intl.module.css';

// Only languages with market text (Arabic, for the Gulf and Egypt) have these pages. Every language is given the
// SAME list on purpose, and it must stay that way: asking each language for its own markets returns an empty array
// for the four without any, and under Cache Components one empty array stops Next prerendering the whole route, so
// even Arabic's pages disappear (tried on 28 December 2026; see node_modules/next/dist/docs/messages/
// empty-generate-static-params.md). The languages with no market text render a 404, which is what we want.
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(TEXT.ar.markets).map((country) => ({ country }));

const find = async (params) => {
  const { lang, country } = await params;
  return [lang, langMarkets(lang).find((m) => m.slug === country)];
};

export async function generateMetadata({ params }) {
  const [lang, m] = await find(params);
  if (!m) return {};
  return { title: fitTitle(m.t.title, TEXT[lang].ui.company), description: m.t.lead, alternates: langAlternates(lang, `/exports/${m.slug}/`) };
}

export default async function LangMarket({ params }) {
  const [lang, m] = await find(params);
  if (!m) notFound();
  const { ui, home } = TEXT[lang];
  return (
    <section className={s.page}>
      <div className="container" style={{ maxWidth: 960 }}>
        <Crumbs lang={lang} items={[[ui.nav[2][1], '/exports/'], [m.t.name, `/exports/${m.slug}/`]]} />
        <h1 className={s.h2}>{m.t.title}</h1>
        <p className={s.text}>{m.t.lead}</p>
        <p className={s.text}>{rangeLine(lang)}</p>
        <ul className={s.list}>{m.t.points.map((t) => <li key={t}>{t}</li>)}</ul>
        <h2 className={s.h2} style={{ marginTop: 32 }}>{ui.portsTitle}</h2>
        <p className={s.text} lang="en" dir="ltr">{m.shippingPorts.join(' · ')}</p>
        <h2 className={s.h2} style={{ marginTop: 32 }}>{home.productsTitle}</h2>
        <ProductCards lang={lang} products={langProducts(lang).slice(0, 8)} />
        <h2 className={s.h2} style={{ marginTop: 32 }}>{ui.nav[2][1]}</h2>
        <div className="chip-row">
          {langMarkets(lang).filter((x) => x.slug !== m.slug).map((x) => <Link key={x.slug} href={`/${lang}/exports/${x.slug}/`} className="chip">{x.t.name}</Link>)}
        </div>
        <p style={{ marginTop: 28 }}><Link href={`/${lang}/contact/`} className="btn btn-primary btn-lg">{ui.quote}</Link></p>
      </div>
      <IntlTrust lang={lang} markets={false} />
    </section>
  );
}
