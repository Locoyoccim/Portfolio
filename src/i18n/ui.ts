export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** BCP 47 tags for <html lang>, hreflang and og:locale. */
export const localeTag: Record<Locale, { lang: string; hreflang: string; og: string }> = {
  es: { lang: "es-MX", hreflang: "es-MX", og: "es_MX" },
  en: { lang: "en", hreflang: "en", og: "en_US" },
};

export const ui = {
  es: {
    "skip.main": "Saltar al contenido",
    "nav.home": "Inicio",
    "lang.switch": "English",
    "lang.label": "Idioma",
    "theme.toDark": "Cambiar a tema oscuro",
    "theme.toLight": "Cambiar a tema claro",
    "role": "Product Engineer · Full-Stack",
    "home.title": "Carlos Hernández · Product Engineer | Full-Stack",
    "home.description":
      "Portfolio de Carlos Hernández, Product Engineer full-stack en México.",
    "404.title": "Página no encontrada",
    "404.body": "Esta dirección no existe o cambió de lugar.",
    "404.home": "Volver al inicio",
  },
  en: {
    "skip.main": "Skip to content",
    "nav.home": "Home",
    "lang.switch": "Español",
    "lang.label": "Language",
    "theme.toDark": "Switch to dark theme",
    "theme.toLight": "Switch to light theme",
    "role": "Product Engineer · Full-Stack",
    "home.title": "Carlos Hernández · Product Engineer | Full-Stack",
    "home.description":
      "Portfolio of Carlos Hernández, a full-stack Product Engineer based in Mexico.",
    "404.title": "Page not found",
    "404.body": "This address does not exist or has moved.",
    "404.home": "Back to home",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)["es"];
