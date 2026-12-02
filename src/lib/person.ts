/** Verified public profile data, reused by JSON-LD and (later) contact links. */
export const person = {
  name: "Carlos Antonio Hernández Robles",
  jobTitle: "Product Engineer",
  github: "https://github.com/Locoyoccim",
  linkedin: "https://www.linkedin.com/in/carlos-antonio-hernandez-robles-1990021a4/",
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
