import { createContext, useContext } from "react";
import { en, WHATSAPP_NUMBER, type Content } from "./content/en";
import { ar } from "./content/ar";
import type { Lang } from "./router";

const CONTENT: Record<Lang, Content> = { en, ar };

const LangContext = createContext<Lang>("en");

export const LangProvider = LangContext.Provider;

export function useLang(): Lang {
  return useContext(LangContext);
}

export function useContent(): Content {
  return CONTENT[useContext(LangContext)];
}

export function contentFor(lang: Lang): Content {
  return CONTENT[lang];
}

/** WhatsApp link with a message ready to send. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
