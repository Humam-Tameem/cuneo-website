import { useRef, useState } from "react";
import { useContent } from "../../i18n";
import { gsap, MOTION_OK, useGSAP } from "../../motion/setup";
import { Screen } from "./Screen";

/** Data analysis: ask a question, get a chart and a plain-language answer. */
export function DataDemo() {
  const t = useContent();
  const d = t.demos.data;
  const [index, setIndex] = useState(0);
  const chartRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const item = d.items[index];
  const max = Math.max(...item.bars.map((b) => b[1]));

  // Bars grow when the chart first scrolls into view, then on every new question.
  useGSAP(
    () => {
      const root = chartRef.current;
      if (!root) return;
      const first = firstRun.current;
      firstRun.current = false;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(root.querySelectorAll(".bar__fill"), { scaleY: 0 }, {
          scaleY: 1,
          duration: 0.8,
          stagger: 0.05,
          ease: "power3.out",
          overwrite: true,
          ...(first ? { scrollTrigger: { trigger: root, start: "top 80%", once: true } } : {}),
        });
        if (!first) {
          gsap.fromTo(root.querySelectorAll("[data-swap]"), { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, delay: 0.2, overwrite: true });
        }
      });
    },
    { scope: chartRef, dependencies: [index], revertOnUpdate: true },
  );

  return (
    <div className="demo">
      <div className="demo__controls">
        <p className="label">{d.connected}</p>
        <p className="label">{d.pickLabel}</p>
        <div className="chips" role="group" aria-label={d.pickLabel}>
          {d.items.map((it, i) => (
            <button key={it.q} type="button" className="chip" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {it.q}
            </button>
          ))}
        </div>
        <p className="note">{t.common.sampleNote}</p>
      </div>

      <div ref={chartRef}>
        <Screen title={item.title} aside={d.unit} className="screen--chart">
          <figure className="chart" aria-label={item.title}>
            <div className="chart__bars">
              {item.bars.map(([label, value], i) => (
                <div key={`${index}-${label}`} className={`bar${i === item.hi ? " bar--hi" : ""}`}>
                  <span className="sr">{label}: </span>
                  <span className="bar__value num">{value}</span>
                  <span className="bar__track">
                    <span className="bar__fill" style={{ height: `${(value / max) * 100}%` }} />
                  </span>
                </div>
              ))}
            </div>
            <div className="chart__labels" aria-hidden="true">
              {item.bars.map(([label]) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <figcaption className="chart__insight" aria-live="polite" data-swap>
              {item.insight}
            </figcaption>
          </figure>
        </Screen>
      </div>
    </div>
  );
}
