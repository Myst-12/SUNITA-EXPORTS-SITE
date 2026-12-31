import Link from '@/components/Link';
import { TEXT } from '@/data/i18n';
import { fitTitle } from '@/lib/seoTitle';
import { exportDestinations } from '@/data/countries';
import { langMarkets, rangeLine } from '@/lib/intlData';
import { langAlternates } from '@/lib/i18n';
import Crumbs from '../Crumbs';
import IntlTrust from '../IntlTrust';
import s from '../intl.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { meta, company } = TEXT[lang].ui;
  return { title: fitTitle(meta.exportsTitle, company), description: meta.exportsDesc, alternates: langAlternates(lang, '/exports/') };
}

// Languages with their own market pages list those; the others point to the English market guides.
export default async function LangMarkets({ params }) {
  const { lang } = await params;
  const { ui, home } = TEXT[lang];
  const markets = langMarkets(lang);
  return (
    <section className={s.page}>
      <div className="container">
        <Crumbs lang={lang} items={[[ui.nav[2][1], '/exports/']]} />
        <h1 className={s.h2}>{home.marketsTitle}</h1>
        <p className={s.text}>{ui.exportsLead}</p>
        <p className={s.text}>{rangeLine(lang)}</p>
        <h2 className={s.h2}>{ui.nav[2][1]}</h2>
        <div className={s.cards}>
          {markets.length
            ? markets.map((m) => <Link key={m.slug} href={`/${lang}/exports/${m.slug}/`} className={s.card}><h3>{m.t.name}</h3><p>{m.t.lead}</p></Link>)
            : exportDestinations.map((d) => (
              <a key={d.slug} href={`/exports/${d.slug}/`} hrefLang="en" className={s.card}>
                <h3 lang="en">{d.name}</h3>
                <p lang="en" dir="ltr">{d.shippingPorts.join(' · ')}</p>
              </a>
            ))}
        </div>
        <p style={{ marginTop: 28 }}><Link href={`/${lang}/contact/`} className="btn btn-primary btn-lg">{ui.quote}</Link></p>
      </div>
      <IntlTrust lang={lang} markets={false} />
    </section>
  );
}
