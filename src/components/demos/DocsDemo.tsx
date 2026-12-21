import { useEffect, useRef, useState } from "react";
import { useContent } from "../../i18n";
import { prefersReducedMotion } from "../../motion/setup";
import { useSwapIn } from "../../motion/hooks";
import { Screen, Thinking } from "./Screen";

/** Chat with your documents: pick a question, get the answer with its source. */
export function DocsDemo() {
  const t = useContent();
  const d = t.demos.documents;
  const [index, setIndex] = useState(0);
  const [thinking, setThinking] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const item = d.items[index];

  useSwapIn(screenRef, `${index}:${thinking}`);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (i: number) => {
    if (i === index && !thinking) return;
    setIndex(i);
    window.clearTimeout(timer.current);
    if (prefersReducedMotion()) {
      setThinking(false);
      return;
    }
    setThinking(true);
    timer.current = window.setTimeout(() => setThinking(false), 700);
  };

  return (
    <div className="demo">
      <div className="demo__controls">
        <p className="label">{d.filesLabel}</p>
        <ul className="files">
          {d.files.map((f) => (
            <li key={f} className="file">
              <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
                <path d="M1 1h8l4 4v10H1z" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <path d="M9 1v4h4" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <p className="label">{d.pickLabel}</p>
        <div className="chips" role="group" aria-label={d.pickLabel}>
          {d.items.map((it, i) => (
            <button key={it.q} type="button" className="chip" dir="auto" aria-pressed={i === index} onClick={() => pick(i)}>
              {it.q}
            </button>
          ))}
        </div>
        <p className="note">{t.common.sampleNote}</p>
      </div>

      <div ref={screenRef}>
        <Screen title={d.bar}>
          <div className="chat" aria-live="polite">
            <div className="bubble bubble--out" dir="auto" data-swap>
              {item.q}
            </div>
            {thinking ? (
              <div className="bubble bubble--in" data-swap>
                <Thinking label={t.common.thinking} />
              </div>
            ) : (
              <div className="bubble bubble--in" data-swap>
                <p className="bubble__text" dir="auto">{item.a}</p>
                <p className="source">
                  <span>{t.common.source}:</span> <span dir="auto">{item.src}</span>
                </p>
              </div>
            )}
          </div>
        </Screen>
      </div>
    </div>
  );
}
