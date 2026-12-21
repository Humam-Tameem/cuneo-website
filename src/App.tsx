import { useEffect, useRef } from "react";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { contentFor, LangProvider } from "./i18n";
import { prefersReducedMotion, ScrollTrigger } from "./motion/setup";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Pricing } from "./pages/Pricing";
import { SolutionPage } from "./pages/SolutionPage";
import { linkTo, SOLUTION_IDS, useRoute, type Route, type SolutionId } from "./router";

function Page({ route }: { route: Route }) {
  if (route.page === "home") return <Home />;
  if ((SOLUTION_IDS as string[]).includes(route.page)) return <SolutionPage id={route.page as SolutionId} />;
  if (route.page === "pricing") return <Pricing />;
  if (route.page === "contact") return <Contact />;
  return <NotFound />;
}

export function App() {
  const route = useRoute();
  const t = contentFor(route.lang);
  const mainRef = useRef<HTMLElement>(null);
  const lastPage = useRef<string>("");

  // Language and direction of the whole document.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = route.lang;
    html.dir = route.lang === "ar" ? "rtl" : "ltr";
  }, [route.lang]);

  useEffect(() => {
    document.title = t.meta.titles[route.page];
  }, [t, route.page]);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  // Scroll to the top on a new page, or to the linked section.
  useEffect(() => {
    const pageKey = `${route.lang}:${route.page}`;
    const newPage = pageKey !== lastPage.current;
    lastPage.current = pageKey;
    const behavior: ScrollBehavior = prefersReducedMotion() || newPage ? "auto" : "smooth";
    const frame = requestAnimationFrame(() => {
      if (route.section) {
        const el = document.getElementById(route.section);
        if (el) el.scrollIntoView({ behavior, block: "start" });
      } else if (newPage) {
        window.scrollTo(0, 0);
      }
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [route.lang, route.page, route.section]);

  return (
    <LangProvider value={route.lang}>
      <a
        className="skip"
        href={linkTo(route.lang, route.path)}
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        {t.nav.skip}
      </a>
      <Nav route={route} />
      <main id="main" ref={mainRef} tabIndex={-1} key={`${route.lang}:${route.page}`}>
        <Page route={route} />
      </main>
      <Footer route={route} />
    </LangProvider>
  );
}
