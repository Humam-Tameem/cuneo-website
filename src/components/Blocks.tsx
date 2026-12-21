import { Fragment, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { WHATSAPP_DISPLAY } from "../content/en";
import { useContent, useLang, whatsappLink } from "../i18n";
import { useSwapIn } from "../motion/hooks";
import { linkTo, SOLUTION_IDS, type SolutionId } from "../router";
import { Glimpse } from "./Glimpse";

/** Heading lines joined with <br>, so each line is set on purpose. */
export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

export function WhatsAppButton({ label, className = "btn btn--primary" }: { label: string; className?: string }) {
  const t = useContent();
  return (
    <a className={className} href={whatsappLink(t.nav.greeting)} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq" data-reveal-group>
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            <span>{item.q}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing band with the main action. */
export function Close({ title, text, long = false }: { title: ReactNode; text?: string; long?: boolean }) {
  const t = useContent();
  return (
    <section className="close">
      <div className="wrap close__inner">
        <h2 className={`close__title${long ? " close__title--long" : ""}`} data-reveal>
          {title}
        </h2>
        <div className="close__side" data-reveal>
          {text && <p className="close__text">{text}</p>}
          <WhatsAppButton label={t.common.message} className="btn btn--light btn--large" />
          <p className="close__alt">
            {t.contact.ways[0].k}{" "}
            <a href={whatsappLink(t.nav.greeting)} target="_blank" rel="noopener noreferrer" dir="ltr">
              {WHATSAPP_DISPLAY}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Tabs that switch between the four ready-made solutions on the home page. */
export function SolutionsTabs() {
  const t = useContent();
  const lang = useLang();
  const s = t.home.solutions;
  const [active, setActive] = useState<SolutionId>("documents");
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  useSwapIn(panelRef, active);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = SOLUTION_IDS.indexOf(active);
    const forward = lang === "ar" ? "ArrowLeft" : "ArrowRight";
    const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    let next = i;
    if (e.key === forward) next = (i + 1) % SOLUTION_IDS.length;
    else if (e.key === back) next = (i - 1 + SOLUTION_IDS.length) % SOLUTION_IDS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = SOLUTION_IDS.length - 1;
    else return;
    e.preventDefault();
    const id = SOLUTION_IDS[next];
    setActive(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <section id="solutions" className="section section--panel">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <h2 className="h2">{s.title}</h2>
          <p className="lead">{s.text}</p>
        </div>
        <div className="tabs" role="tablist" aria-label={s.tabsLabel} data-reveal>
          {SOLUTION_IDS.map((id) => (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls="solution-panel"
              tabIndex={active === id ? 0 : -1}
              className="tab"
              onClick={() => setActive(id)}
              onKeyDown={onKey}
            >
              {t.solutionNames[id].short}
            </button>
          ))}
        </div>
        <div id="solution-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="tabpanel" ref={panelRef} data-reveal>
          <div className="tabpanel__text" data-swap>
            <h3 className="tabpanel__name">{t.solutionNames[active].name}</h3>
            <p className="tabpanel__desc">{s.items[active].text}</p>
            <ul className="ticks">
              {s.items[active].points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a className="btn btn--primary" href={linkTo(lang, active)}>
              {t.common.openDemo}
            </a>
          </div>
          <div className="tabpanel__glimpse" data-swap>
            <Glimpse id={active} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Links to the other solutions at the end of a solution page. */
export function OtherSolutions({ current }: { current: SolutionId }) {
  const t = useContent();
  const lang = useLang();
  const others = SOLUTION_IDS.filter((id) => id !== current);
  return (
    <section className="section section--rule section--tight">
      <div className="wrap">
        <ul className="others" data-reveal-group>
          {others.map((id) => (
            <li key={id}>
              <a className="others__link" href={linkTo(lang, id)}>
                <span className="others__name">{t.solutionNames[id].name}</span>
                <span className="others__line">{t.solutionNames[id].line}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
