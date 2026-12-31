import Link from '@/components/Link';
import { TEXT } from '@/data/i18n';
import { breadcrumbSchema } from '@/lib/schemas';
import s from './intl.module.css';

/** Breadcrumb of a translated page, with its BreadcrumbList. `items` are [label, path] pairs after Home; the last is this page. */
export default function Crumbs({ lang, items }) {
  const all = [[TEXT[lang].ui.nav[0][1], '/'], ...items];
  return (
    <nav className={s.crumbs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(all.map(([label, path]) => ({ label, href: `/${lang}${path}` })))) }} />
      {all.map(([label, path], i) => (i < all.length - 1 ? <span key={path}><Link href={`/${lang}${path}`}>{label}</Link> / </span> : <span key={path}>{label}</span>))}
    </nav>
  );
}
