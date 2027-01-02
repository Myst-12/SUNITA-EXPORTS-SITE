import Link from '@/components/Link';
import { TEXT } from '@/data/i18n';
import { fitTitle } from '@/lib/seoTitle';
import { langProducts, rangeLine } from '@/lib/intlData';
import { langAlternates } from '@/lib/i18n';
import Crumbs from '../Crumbs';
import ProductCards from '../ProductCards';
import IntlTrust from '../IntlTrust';
import s from '../intl.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { meta, company } = TEXT[lang].ui;
  return { title: fitTitle(meta.productsTitle, company), description: meta.productsDesc, alternates: langAlternates(lang, '/products/') };
}

export default async function LangProducts({ params }) {
  const { lang } = await params;
  const { ui, home } = TEXT[lang];
  return (
    <section className={s.page}>
      <div className="container">
        <Crumbs lang={lang} items={[[ui.nav[1][1], '/products/']]} />
        <h1 className={s.h2}>{home.productsTitle}</h1>
        <p className={s.text}>{rangeLine(lang)}</p>
        <p className={s.text}>{ui.productsHubText}</p>
        <div className={s.actions} style={{ marginBottom: 28 }}>
          <Link href="/products/" hrefLang="en" className="btn btn-outline">{ui.fullCatalogue}</Link>
          <Link href={`/${lang}/contact/`} className="btn btn-primary">{ui.sendList}</Link>
        </div>
        <ProductCards lang={lang} products={langProducts(lang)} />
      </div>
      <IntlTrust lang={lang} />
    </section>
  );
}
