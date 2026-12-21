import { useEffect, useRef, useState } from "react";
import { useContent, useLang, whatsappLink } from "../i18n";
import { linkTo, SOLUTION_IDS, type Route } from "../router";
import { Mark } from "./Logo";

export function Nav({ route }: { route: Route }) {
  const t = useContent();
  const lang = useLang();
  const other = lang === "ar" ? "en" : "ar";
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setSolutionsOpen(false);
    setMenuOpen(false);
  }, [route.lang, route.path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setSolutionsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  const isSolution = (SOLUTION_IDS as string[]).includes(route.page);
  const current = (page: string) => (route.page === page ? "page" : undefined);
  const chat = whatsappLink(t.nav.greeting);

  return (
    <>
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap nav__inner">
        <a className="brand" href={linkTo(lang)} aria-label={t.nav.home}>
          <Mark size={24} />
          <span>{t.nav.name}</span>
        </a>

        <nav className="nav__links" aria-label={t.nav.menu}>
          <div className="drop" ref={dropRef}>
            <button
              type="button"
              className={`nav__link${isSolution ? " is-current" : ""}`}
              aria-expanded={solutionsOpen}
              aria-controls="solutions-menu"
              onClick={() => setSolutionsOpen((v) => !v)}
            >
              {t.nav.solutions}
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="drop__caret">
                <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <div id="solutions-menu" className="drop__panel" hidden={!solutionsOpen} onClick={() => setSolutionsOpen(false)}>
              {SOLUTION_IDS.map((id) => (
                <a key={id} href={linkTo(lang, id)} aria-current={current(id)} className="drop__item">
                  <span className="drop__name">{t.solutionNames[id].name}</span>
                  <span className="drop__line">{t.solutionNames[id].line}</span>
                </a>
              ))}
            </div>
          </div>
          <a className="nav__link" href={linkTo(lang, "about")}>
            {t.nav.about}
          </a>
          <a className="nav__link" href={linkTo(lang, "pricing")} aria-current={current("pricing")}>
            {t.nav.pricing}
          </a>
          <a className="nav__link" href={linkTo(lang, "contact")} aria-current={current("contact")}>
            {t.nav.contact}
          </a>
        </nav>

        <div className="nav__end">
          <a className="nav__lang" href={linkTo(other, route.path)} lang={other} aria-label={t.nav.otherLangLabel}>
            {t.nav.otherLang}
          </a>
          <a className="btn btn--primary btn--small nav__cta" href={chat} target="_blank" rel="noopener noreferrer">
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="nav__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>

    </header>
    <div id="mobile-menu" className="mnav" hidden={!menuOpen} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMenuOpen(false); }}>
      <div className="wrap mnav__inner">
        <p className="mnav__label">{t.nav.solutions}</p>
        {SOLUTION_IDS.map((id) => (
          <a key={id} className="mnav__item" href={linkTo(lang, id)} aria-current={current(id)}>
            {t.solutionNames[id].name}
          </a>
        ))}
        <div className="mnav__rule" />
        <a className="mnav__item" href={linkTo(lang)} aria-current={current("home")}>
          {t.nav.home}
        </a>
        <a className="mnav__item" href={linkTo(lang, "about")}>
          {t.nav.about}
        </a>
        <a className="mnav__item" href={linkTo(lang, "pricing")} aria-current={current("pricing")}>
          {t.nav.pricing}
        </a>
        <a className="mnav__item" href={linkTo(lang, "contact")} aria-current={current("contact")}>
          {t.nav.contact}
        </a>
        <a className="btn btn--primary mnav__cta" href={chat} target="_blank" rel="noopener noreferrer">
          {t.common.message}
        </a>
      </div>
    </div>
    </>
  );
}
