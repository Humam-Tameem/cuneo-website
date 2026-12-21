import { useEffect, useRef, useState } from "react";
import { useContent } from "../../i18n";
import { gsap, prefersReducedMotion } from "../../motion/setup";
import { useSwapIn } from "../../motion/hooks";
import { Screen } from "./Screen";

const PAGES = 86;

type Phase = "idle" | "reading" | "done";

/** Tender analyzer: "read" a sample tender, then show the report. */
export function TenderDemo() {
  const t = useContent();
  const d = t.demos.tenders;
  const [phase, setPhase] = useState<Phase>("idle");
  const [runs, setRuns] = useState(0);
  const reportRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useSwapIn(reportRef, `${phase}:${runs}`, "[data-swap]");
  useEffect(() => () => void tween.current?.kill(), []);

  useEffect(() => {
    if (phase !== "reading") return;
    const progress = { page: 1 };
    tween.current = gsap.to(progress, {
      page: PAGES,
      duration: 1.6,
      ease: "power1.inOut",
      onUpdate: () => {
        const page = Math.round(progress.page);
        if (countRef.current) countRef.current.textContent = String(page);
        if (barRef.current) barRef.current.style.transform = `scaleX(${page / PAGES})`;
      },
      onComplete: () => setPhase("done"),
    });
    return () => void tween.current?.kill();
  }, [phase, runs]);

  const run = () => {
    tween.current?.kill();
    setRuns((r) => r + 1);
    setPhase(prefersReducedMotion() ? "done" : "reading");
  };

  return (
    <div className="demo">
      <div className="demo__controls">
        <p className="label">{d.fileLabel}</p>
        <div className="filecard">
          <svg width="28" height="34" viewBox="0 0 14 16" aria-hidden="true">
            <path d="M1 1h8l4 4v10H1z" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <path d="M9 1v4h4" fill="none" stroke="currentColor" strokeWidth="0.9" />
          </svg>
          <span>
            <span className="filecard__name" dir="ltr">{d.file}</span>
            <span className="filecard__meta">{d.fileMeta}</span>
          </span>
        </div>
        <button type="button" className="btn btn--primary" onClick={run} disabled={phase === "reading"}>
          {phase === "done" ? d.again : d.run}
        </button>
        <p className="note">{d.realUse}</p>
      </div>

      <div ref={reportRef}>
        <Screen title={d.file} className="screen--report">
          <div className="report" aria-live="polite">
            {phase === "idle" && <p className="report__idle">{d.idle}</p>}
            {phase === "reading" && (
              <div className="reading" role="status">
                <p>
                  {d.reading} <span ref={countRef} className="num">1</span> {d.of} {PAGES}
                </p>
                <span className="reading__track">
                  <span ref={barRef} className="reading__bar" />
                </span>
              </div>
            )}
            {phase === "done" && (
              <>
                <section className="report__block" data-swap>
                  <h4>{d.scopeLabel}</h4>
                  <p>{d.scope}</p>
                </section>
                <div className="report__cols">
                  <section className="report__block" data-swap>
                    <h4>{d.datesLabel}</h4>
                    <dl className="kv">
                      {d.dates.map((x) => (
                        <div key={x.k}>
                          <dt>{x.k}</dt>
                          <dd className="num">{x.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                  <section className="report__block" data-swap>
                    <h4>{d.docsLabel}</h4>
                    <ul className="checks">
                      {d.docs.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </section>
                </div>
                <section className="report__block" data-swap>
                  <h4>{d.risksLabel}</h4>
                  <ul className="risks">
                    {d.risks.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
              </>
            )}
          </div>
        </Screen>
      </div>
    </div>
  );
}
