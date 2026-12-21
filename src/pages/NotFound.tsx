import { useContent, useLang } from "../i18n";
import { linkTo } from "../router";

export function NotFound() {
  const t = useContent();
  const lang = useLang();
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1 className="display display--page">{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <p>
          <a className="btn btn--primary" href={linkTo(lang)}>
            {t.common.backHome}
          </a>
        </p>
      </div>
    </section>
  );
}
