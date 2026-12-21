import { useRef } from "react";
import { Close, Lines, OtherSolutions, WhatsAppButton } from "../components/Blocks";
import { DataDemo } from "../components/demos/DataDemo";
import { DocsDemo } from "../components/demos/DocsDemo";
import { SupportDemo } from "../components/demos/SupportDemo";
import { TenderDemo } from "../components/demos/TenderDemo";
import { useContent, useLang } from "../i18n";
import { usePageMotion } from "../motion/hooks";
import { linkTo, type SolutionId } from "../router";

const DEMOS = { documents: DocsDemo, support: SupportDemo, tenders: TenderDemo, data: DataDemo };

export function SolutionPage({ id }: { id: SolutionId }) {
  const t = useContent();
  const lang = useLang();
  const p = t.solutionPages[id];
  const rootRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);
  const Demo = DEMOS[id];

  return (
    <div ref={rootRef}>
      <section className="page-hero">
        <div className="wrap">
          <div className="page-hero__grid">
            <h1 className="display display--page" data-split>
              <Lines lines={p.title} />
            </h1>
            <div className="page-hero__side">
              <p className="lead" data-intro>
                {p.text}
              </p>
              <div className="actions" data-intro>
                <a className="btn btn--primary" href={linkTo(lang, `${id}/try`)}>
                  {t.common.tryDemo}
                </a>
                <WhatsAppButton label={t.nav.cta} className="btn btn--ghost" />
              </div>
            </div>
          </div>
          <ul className="benefits" data-reveal-group>
            {p.benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="try" className="section section--panel">
        <div className="wrap">
          <h2 className="h2 demo-title" data-reveal>
            {p.demoTitle}
          </h2>
          <div data-reveal>
            <Demo />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2" data-reveal>
            {t.common.howItWorks}
          </h2>
          <ol className="flow" data-reveal-group>
            {p.how.map((s) => (
              <li key={s.t} className="flow__item">
                <h3 className="h3">{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2" data-reveal>
              {t.common.goodFor}
            </h2>
          </div>
          <div className="rows rows--two" data-reveal-group>
            {p.goodFor.map((g) => (
              <div className="row" key={g.t}>
                <h3 className="row__title">{g.t}</h3>
                <p className="row__text">{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OtherSolutions current={id} />

      <Close title={<Lines lines={p.close} />} long />
    </div>
  );
}
