import { Fragment } from 'react';
import Link from '@/components/Link';
import { TEXT } from '@/data/i18n';
import { CERTIFICATIONS } from '@/config/site';
import { langMarkets } from '@/lib/intlData';
import s from './intl.module.css';

// The translated product, hub, contact and country pages each carried a page's worth of facts and not much
// else, so a visitor who does not read English had no reason to stay. This repeats the home page's own
// blocks — already written and checked in every language, nothing machine-translated and nothing new
// invented — so those pages answer "why you" and "what happens next" in the reader's language.
/** Price basis, payment, packing and documents: the same firm terms as /company-facts/, in the reader's language. */
export function Terms({ lang }) {
  const { ui } = TEXT[lang];
  return (
    <>
      <h2 className={s.h2} style={{ marginTop: 32 }}>{ui.termsTitle}</h2>
      <dl className={s.meta} style={{ maxWidth: 760 }}>{ui.terms.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
    </>
  );
}

export default function IntlTrust({ lang, steps = true, markets = true }) {
  const { home } = TEXT[lang];
  const mk = langMarkets(lang);
  return (
    <>
      <section className={`${s.section} ${s.soft}`}>
        <div className="container">
          <h2 className={s.h2}>{home.whyTitle}</h2>
          <div className={s.cards}>{home.why.map(([h, p]) => <div key={h} className={s.card}><h3>{h}</h3><p>{p}</p></div>)}</div>
        </div>
      </section>

      {steps && (
        <section className={s.section}>
          <div className="container">
            <h2 className={s.h2}>{home.stepsTitle}</h2>
            <ol className={s.steps}>{home.steps.map((t) => <li key={t}>{t}</li>)}</ol>
            <Terms lang={lang} />
            <div className={s.facts} style={{ marginTop: 28, borderBottom: 0 }}>
              {home.facts.map(([b, t]) => <div key={b}><b>{b}</b><span>{t}</span></div>)}
            </div>
          </div>
        </section>
      )}

      {markets && (
        <section className={`${s.section} ${s.soft}`}>
          <div className="container">
            {/* Only where the markets are translated. Falling back to all 36 English country pages, as the
                home page does, would hang 36 outbound English links off every product page in that language. */}
            {mk.length > 0 && (
              <>
                <h2 className={s.h2}>{home.marketsTitle}</h2>
                <div className={s.chips}>
                  {mk.map((m) => <Link key={m.slug} href={`/${lang}/exports/${m.slug}/`}>{m.t.name}</Link>)}
                </div>
              </>
            )}
            <h2 className={s.h2} style={{ marginTop: mk.length ? 36 : 0 }}>{home.certsTitle}</h2>
            <p className={s.text} lang="en" dir="ltr">{CERTIFICATIONS.map((c) => c.short || c.name).join(' · ')}</p>
          </div>
        </section>
      )}
    </>
  );
}
