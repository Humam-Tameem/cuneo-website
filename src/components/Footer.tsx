import { WHATSAPP_DISPLAY } from "../content/en";
import { useContent, useLang, whatsappLink } from "../i18n";
import { linkTo, SOLUTION_IDS, type Route } from "../router";
import { Mark } from "./Logo";

export function Footer({ route }: { route: Route }) {
  const t = useContent();
  const lang = useLang();
  const other = lang === "ar" ? "en" : "ar";
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <a className="brand" href={linkTo(lang)}>
            <Mark size={24} />
            <span>{t.nav.name}</span>
          </a>
          <p className="footer__tag">{t.footer.tag}</p>
        </div>
        <div>
          <p className="footer__head">{t.footer.solutions}</p>
          <ul className="footer__list">
            {SOLUTION_IDS.map((id) => (
              <li key={id}>
                <a href={linkTo(lang, id)}>{t.solutionNames[id].name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer__head">{t.footer.pages}</p>
          <ul className="footer__list">
            <li>
              <a href={linkTo(lang)}>{t.nav.home}</a>
            </li>
            <li>
              <a href={linkTo(lang, "about")}>{t.nav.about}</a>
            </li>
            <li>
              <a href={linkTo(lang, "pricing")}>{t.nav.pricing}</a>
            </li>
            <li>
              <a href={linkTo(other, route.path)} lang={other}>
                {t.nav.otherLang}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer__head">{t.footer.contact}</p>
          <ul className="footer__list">
            <li>
              <a href={whatsappLink(t.nav.greeting)} target="_blank" rel="noopener noreferrer" dir="ltr">
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={linkTo(lang, "contact")}>{t.nav.contact}</a>
            </li>
            <li className="footer__muted">{t.footer.based}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>{t.footer.rights}</span>
      </div>
    </footer>
  );
}
