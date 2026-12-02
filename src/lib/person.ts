/** Verified public profile data, shared by JSON-LD, footer and contact page. */
export const person = {
  name: "Carlos Antonio Hernández Robles",
  shortName: "Carlos Hernández",
  jobTitle: "Product Engineer",
  email: "carlos_360@outlook.es",
  /** Public by the owner's decision (2 Dec 2026). */
  phone: { display: "374 107 7582", tel: "+523741077582" },
  /** Same number on WhatsApp (assumed; the owner confirms). */
  whatsapp: "https://wa.me/523741077582",
  /** Owner's CV, kept as is; its content predates v2. */
  cv: "/Hoja_de_Vida_Carlos.pdf",
  github: "https://github.com/Locoyoccim",
  linkedin: "https://www.linkedin.com/in/carlos-antonio-hernandez-robles-1990021a4/",
  /** Formspree form id; public by design (it is in the form action). */
  formspreeId: "xpzveawr",
};

export function personJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.jobTitle,
    url,
    sameAs: [person.github, person.linkedin],
  };
}
