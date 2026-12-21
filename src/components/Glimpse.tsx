import { useContent } from "../i18n";
import type { SolutionId } from "../router";
import { Screen } from "./demos/Screen";

/** A small still of each solution's demo, used in the home page tabs. */
export function Glimpse({ id }: { id: SolutionId }) {
  const t = useContent();

  if (id === "documents") {
    const d = t.demos.documents;
    const it = d.items[1];
    return (
      <Screen title={d.bar} className="screen--glimpse">
        <div className="chat">
          <div className="bubble bubble--out" dir="auto">{it.q}</div>
          <div className="bubble bubble--in">
            <p className="bubble__text" dir="auto">{it.a}</p>
            <p className="source">
              <span>{t.common.source}:</span> <span dir="auto">{it.src}</span>
            </p>
          </div>
        </div>
      </Screen>
    );
  }

  if (id === "support") {
    const d = t.demos.support;
    const it = d.items[0];
    return (
      <Screen title={d.bar} className="screen--glimpse screen--chat">
        <div className="chat chat--wa">
          <div className="bubble bubble--in" dir="auto">{it.q}</div>
          <div className="bubble bubble--out bubble--soft" dir="auto">{it.a}</div>
          <p className="source source--end">{it.note}</p>
        </div>
      </Screen>
    );
  }

  if (id === "tenders") {
    const d = t.demos.tenders;
    return (
      <Screen title={d.file} className="screen--glimpse screen--report">
        <div className="report">
          <section className="report__block">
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
          <section className="report__block">
            <h4>{d.risksLabel}</h4>
            <ul className="risks">
              <li>{d.risks[0]}</li>
            </ul>
          </section>
        </div>
      </Screen>
    );
  }

  const d = t.demos.data;
  const it = d.items[0];
  const max = Math.max(...it.bars.map((b) => b[1]));
  return (
    <Screen title={it.title} aside={d.unit} className="screen--glimpse screen--chart">
      <figure className="chart chart--small" aria-label={it.title}>
        <div className="chart__bars">
          {it.bars.map(([label, value], i) => (
            <div key={label} className={`bar${i === it.hi ? " bar--hi" : ""}`}>
              <span className="sr">{label}: </span>
              <span className="bar__value num">{value}</span>
              <span className="bar__track">
                <span className="bar__fill" style={{ height: `${(value / max) * 100}%` }} />
              </span>
            </div>
          ))}
        </div>
        <div className="chart__labels" aria-hidden="true">
          {it.bars.map(([label]) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <figcaption className="chart__insight">{it.insight}</figcaption>
      </figure>
    </Screen>
  );
}
