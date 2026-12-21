import { useEffect, useRef, useState } from "react";
import { useContent } from "../../i18n";
import { prefersReducedMotion } from "../../motion/setup";
import { useSwapIn } from "../../motion/hooks";
import { Screen, Thinking } from "./Screen";

/** Customer support on WhatsApp: send a message as a customer, see the reply. */
export function SupportDemo() {
  const t = useContent();
  const d = t.demos.support;
  const [index, setIndex] = useState(0);
  const [typing, setTyping] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const item = d.items[index];

  useSwapIn(screenRef, `${index}:${typing}`);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const pick = (i: number) => {
    if (i === index && !typing) return;
    setIndex(i);
    window.clearTimeout(timer.current);
    if (prefersReducedMotion()) {
      setTyping(false);
      return;
    }
    setTyping(true);
    timer.current = window.setTimeout(() => setTyping(false), 650);
  };

  return (
    <div className="demo">
      <div className="demo__controls">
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
        <Screen title={d.bar} className="screen--chat">
          <div className="chat chat--wa" aria-live="polite">
            <div className="bubble bubble--in" dir="auto" data-swap>
              {item.q}
            </div>
            {typing ? (
              <div className="bubble bubble--out bubble--soft" data-swap>
                <Thinking label="" />
              </div>
            ) : (
              <>
                <div className="bubble bubble--out bubble--soft" dir="auto" data-swap>
                  {item.a}
                </div>
                <p className="source source--end" data-swap>
                  {item.note}
                </p>
              </>
            )}
          </div>
        </Screen>
      </div>
    </div>
  );
}
