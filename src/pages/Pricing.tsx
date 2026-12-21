import { useRef } from "react";
import { Close, Faq, Lines } from "../components/Blocks";
import { useContent, useLang } from "../i18n";
import { usePageMotion } from "../motion/hooks";
import { linkTo } from "../router";

export function Pricing() {
  const t = useContent();
  const lang = useLang();
  const p = t.pricing;
  const rootRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);

  return (
    <div ref={rootRef}>
      <section className="page-hero">
        <div className="wrap page-hero__grid">
          <h1 className="display display--page" data-split>
            <Lines lines={p.title} />
          </h1>
          <div className="page-hero__side">
            <p className="lead" data-intro>
              {p.text}
            </p>
          </div>
        </div>
      </section>

      <section className="section section--flush">
        <div className="wrap">
          <div className="plans" data-reveal-group>
            {p.plans.map((plan) => (
              <article key={plan.name} className={`plan${plan.featured ? " plan--featured" : ""}`}>
                <p className="plan__tag">{plan.tag}</p>
                <h2 className="plan__name">{plan.name}</h2>
                <p className="plan__text">{plan.text}</p>
                <div className="plan__price">
                  <span className="plan__amount">{plan.price}</span>
                  <span className="plan__sub">{plan.sub}</span>
                </div>
                <ul className="ticks">
                  {plan.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <a className={`btn ${plan.featured ? "btn--light" : "btn--ghost"} plan__cta`} href={linkTo(lang, "contact")}>
                  {plan.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2" data-reveal>
              {p.faqTitle}
            </h2>
          </div>
          <Faq items={p.faq} />
        </div>
      </section>

      <Close title={t.home.close.title} text={t.home.close.text} />
    </div>
  );
}
