import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from "astro:i18n";
import { defaultLocale, locales, ui, type Locale, type UiKey } from "./ui";

/** Translated slugs per page. Add a key here before creating a page. */
export const routes = {
  home: { es: "", en: "" },
  projects: { es: "proyectos", en: "projects" },
  about: { es: "sobre-mi", en: "about" },
  experience: { es: "experiencia", en: "experience" },
  contact: { es: "contacto", en: "contact" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

/** A page's address: a route key plus an optional sub-path (a project slug). */
export interface PageRef {
  route: RouteKey;
  slug?: string;
}

function pathFor(page: PageRef, locale: Locale): string {
  const base = routes[page.route][locale];
  return [base, page.slug].filter(Boolean).join("/");
}

export function localePath(page: PageRef, locale: Locale): string {
  return getRelativeLocaleUrl(locale, pathFor(page, locale));
}

export function absoluteLocaleUrl(page: PageRef, locale: Locale): string {
  return getAbsoluteLocaleUrl(locale, pathFor(page, locale));
}

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? "");
}

export function getLocale(currentLocale: string | undefined): Locale {
  return isLocale(currentLocale) ? currentLocale : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return (key: UiKey): string => ui[locale][key];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

/** Pages in the main navigation, in order. */
export const navRoutes = ["projects", "experience", "about", "contact"] as const satisfies readonly RouteKey[];
