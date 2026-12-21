import { useEffect, useMemo, useState } from "react";

export type Lang = "en" | "ar";
export type SolutionId = "documents" | "support" | "tenders" | "data";
export type PageId = "home" | SolutionId | "pricing" | "contact" | "notfound";

export const SOLUTION_IDS: SolutionId[] = ["documents", "support", "tenders", "data"];

// Sections of the home page that can be linked to directly, e.g. #/about
export const HOME_SECTIONS = ["demo", "build", "solutions", "about", "how", "fit", "questions"] as const;

export interface Route {
  lang: Lang;
  page: PageId;
  /** Element id to scroll to after the page renders. */
  section: string | null;
  /** Path without the language prefix, e.g. "pricing" or "" for home. */
  path: string;
}

export function parseHash(raw: string): Route {
  const clean = raw.replace(/^#!?/, "").split("?")[0];
  const parts = clean.split("/").filter(Boolean);
  let lang: Lang = "en";
  if (parts[0] === "ar" || parts[0] === "en") lang = parts.shift() as Lang;
  const head = parts[0] ?? "";
  const path = parts.join("/");

  if (head === "") return { lang, page: "home", section: null, path: "" };
  if ((HOME_SECTIONS as readonly string[]).includes(head)) return { lang, page: "home", section: head, path };
  if ((SOLUTION_IDS as string[]).includes(head)) {
    return { lang, page: head as SolutionId, section: parts[1] ?? null, path };
  }
  if (head === "pricing" || head === "contact") return { lang, page: head, section: null, path };
  return { lang, page: "notfound", section: null, path };
}

/** Build a hash link for a language and a path such as "pricing" or "documents/try". */
export function linkTo(lang: Lang, path = ""): string {
  const p = path.replace(/^\/+/, "");
  return "#/" + (lang === "ar" ? "ar/" : "") + p;
}

export function useRoute(): Route {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return useMemo(() => parseHash(hash), [hash]);
}

export const WHATSAPP_BASE = "https://wa.me/";
