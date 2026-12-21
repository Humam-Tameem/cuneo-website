import { useRef, useState } from "react";
import { Lines } from "../components/Blocks";
import { useContent, whatsappLink } from "../i18n";
import { usePageMotion } from "../motion/hooks";

export function Contact() {
  const t = useContent();
  const c = t.contact;
  const f = c.form;
  const rootRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [need, setNeed] = useState(f.options.length - 1);
  const [message, setMessage] = useState("");

  const text =
    f.hello +
    (name.trim() || "...") +
    (company.trim() ? f.from + company.trim() : "") +
    f.interested +
    f.options[need] +
    ". " +
    message.trim();

  return (
    <div ref={rootRef}>
      <section className="page-hero page-hero--contact">
        <div className="wrap">
          <h1 className="display display--huge" data-split>
            <Lines lines={c.title} />
          </h1>
        </div>
      </section>

      <section className="section section--flush">
        <div className="wrap contact">
          <div className="contact__info" data-reveal>
            <p className="lead">{c.text}</p>
            <p className="contact__note">{c.note}</p>
            <dl className="ways">
              {c.ways.map((w) => (
                <div key={w.k}>
                  <dt>{w.k}</dt>
                  <dd dir={w.v.startsWith("+") ? "ltr" : undefined}>{w.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <form className="form" data-reveal onSubmit={(e) => e.preventDefault()}>
            <div className="form__row">
              <label className="field">
                <span>{f.name}</span>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={f.namePh} autoComplete="name" />
              </label>
              <label className="field">
                <span>{f.company}</span>
                <input className="input" value={company} onChange={(e) => setCompany(e.target.value)} placeholder={f.companyPh} autoComplete="organization" />
              </label>
            </div>
            <fieldset className="field field--choices">
              <legend>{f.interest}</legend>
              <div className="choices">
                {f.options.map((o, i) => (
                  <button key={o} type="button" className="chip chip--inline" aria-pressed={i === need} onClick={() => setNeed(i)}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="field">
              <span>{f.message}</span>
              <textarea className="input" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={f.messagePh} />
            </label>
            <div className="form__send">
              <a className="btn btn--primary btn--large" href={whatsappLink(text)} target="_blank" rel="noopener noreferrer">
                {f.send}
              </a>
              <span className="form__hint">{f.hint}</span>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
