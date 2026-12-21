import { useRef } from "react";
import { Close, Faq, Lines, SolutionsTabs, WhatsAppButton } from "../components/Blocks";
import { DocsDemo } from "../components/demos/DocsDemo";
import { HeroField } from "../components/HeroField";
import { useContent, useLang } from "../i18n";
import { usePageMotion, useStepsLine } from "../motion/hooks";
import { linkTo, type SolutionId } from "../router";

export function Home() {
  const t = useContent();
  const lang = useLang();
  const h = t.home;
  const rootRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);
  useStepsLine(stepsRef, lang === "ar");

  return (
    <div ref={rootRef}>
      <section className="hero">
        <HeroField />
        <div className="wrap hero__inner">
          <h1 className="display" data-split>
            <Lines lines={h.hero.title} />
          </h1>
          <p className="hero__text" data-intro>
            {h.hero.text}
          </p>
          <div className="actions" data-intro>
            <WhatsAppButton label={h.hero.primary} className="btn btn--primary btn--large" />
            <a className="btn btn--ghost btn--large" href={linkTo(lang, "demo")}>
              {h.hero.secondary}
            </a>
          </div>
        </div>
        <div className="wrap hero__foot" data-intro>
          <ul className="hero__facts">
            {h.hero.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="demo" className="section">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 className="h2">{h.demo.title}</h2>
            <p className="lead">{h.demo.text}</p>
          </div>
          <div data-reveal>
            <DocsDemo />
          </div>
          <p className="more" data-reveal>
            <a className="link" href={linkTo(lang, "documents")}>
              {h.demo.more}
            </a>
          </p>
        </div>
      </section>

      <section id="build" className="section section--rule">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2" data-reveal>
              {h.build.title}
            </h2>
            <p className="lead" data-reveal>
              {h.build.text}
            </p>
          </div>
          <div className="caps" data-reveal-group>
            {h.build.items.map((it) => (
              <article className="cap" key={it.name}>
                <h3 className="h3">{it.name}</h3>
                <p className="cap__text">{it.text}</p>
                <p className="cap__eg">{it.eg}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SolutionsTabs />

      <section id="about" className="section">
        <div className="wrap about">
          <h2 className="h2" data-reveal>
            {h.about.title}
          </h2>
          <p className="statement" data-reveal>
            {h.about.text}
          </p>
          <dl className="facts" data-reveal-group>
            {h.about.facts.map((f) => (
              <div className="fact" key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="how" className="section section--rule">
        <div className="wrap">
          <h2 className="h2 steps__title" data-reveal>
            {h.how.title}
          </h2>
          <div className="steps" ref={stepsRef}>
            <span className="steps__track" aria-hidden="true" />
            <span className="steps__line" data-steps-line aria-hidden="true" />
            <ol className="steps__list">
              {h.how.steps.map((s) => (
                <li className="step" data-step key={s.t}>
                  <h3 className="h3">{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="fit" className="section section--rule">
        <div className="wrap">
          <h2 className="h2" data-reveal>
            {h.fit.title}
          </h2>
          <div className="rows" data-reveal-group>
            {h.fit.rows.map((r) => (
              <article className="row" key={r.t}>
                <h3 className="row__title">{r.t}</h3>
                <p className="row__text">{r.d}</p>
                <ul className="row__links">
                  {r.links.map((id) => (
                    <li key={id}>
                      <a className="link" href={linkTo(lang, id)}>
                        {t.solutionNames[id as SolutionId].name}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="questions" className="section section--rule">
        <div className="wrap split">
          <div className="split__head">
            <h2 className="h2" data-reveal>
              {h.questions.title}
            </h2>
          </div>
          <Faq items={h.questions.items} />
        </div>
      </section>

      <Close title={h.close.title} text={h.close.text} />
    </div>
  );
}
