import Link from '@/components/Link';
import { TEXT } from '@/data/i18n';
import { fitTitle } from '@/lib/seoTitle';
import { langProducts } from '@/lib/intlData';
import { getAllProducts } from '@/data/products';
import { langAlternates } from '@/lib/i18n';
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
        <nav className={s.crumbs}><Link href={`/${lang}/`}>{ui.nav[0][1]}</Link> / <span>{ui.nav[1][1]}</span></nav>
        <h1 className={s.h2}>{home.productsTitle}</h1>
        <p className={s.text}>{ui.productsHubText.replace('{count}', String(getAllProducts().length))}</p>
        <div className={s.actions} style={{ marginBottom: 28 }}>
          <a href="/products/" hrefLang="en" className="btn btn-outline">{ui.fullCatalogue}</a>
          <Link href={`/${lang}/contact/`} className="btn btn-primary">{ui.sendList}</Link>
        </div>
        <ProductCards lang={lang} products={langProducts(lang)} />
      </div>
      <IntlTrust lang={lang} />
    </section>
  );
}
