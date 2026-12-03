import { products } from "../content/projects";

/** Verified public profile data, shared by JSON-LD, footer and contact page. */
export const person = {
  name: "Carlos Antonio Hernández Robles",
  shortName: "Carlos Hernández",
  jobTitle: "Product Engineer",
  email: "carlos_360@outlook.es",
  /** Public by the owner's decision (2 Dec 2026). */
  phone: { display: "374 107 7582", tel: "+523741077582" },
  /** Same number on WhatsApp (confirmed by the owner, 2 Dec 2026). */
  whatsapp: "https://wa.me/523741077582",
  github: "https://github.com/Locoyoccim",
  linkedin: "https://www.linkedin.com/in/carlos-antonio-hernandez-robles-1990021a4/",
  /** Formspree form id; public by design (it is in the form action). */
  formspreeId: "xpzveawr",
};

/** The site itself, with both languages; on the home page next to the Person. */
export function websiteJsonLd(url: string, inLanguage: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: person.shortName,
    url,
    inLanguage,
    author: { "@type": "Person", name: person.name },
  };
}

export function personJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: person.shortName,
    jobTitle: person.jobTitle,
    url,
    // The place the site already states on every page (footer, About).
    address: { "@type": "PostalAddress", addressLocality: "Tequila", addressRegion: "Jalisco", addressCountry: "MX" },
    // Only what the two products actually run on, same list as the About page.
    knowsAbout: [...new Set(products.flatMap((p) => [...p.stack, ...(p.infra ?? [])]))],
    sameAs: [person.github, person.linkedin],
  };
}
