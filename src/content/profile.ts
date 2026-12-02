import type { Locale } from "../i18n/ui";

type L10n = Record<Locale, string>;
const s = (es: string, en: string): L10n => ({ es, en });

/**
 * Personal content. Sources: the owner's CV (no longer published), the v1 site text
 * and the owner's answers of 2 Dec 2026. Nothing here goes beyond those three.
 */
export interface Role {
  title: L10n;
  org: L10n;
  period: { start: string; end?: string };
  points: L10n[];
  /** Project slugs shown as links under the role. */
  projects?: string[];
}

export const roles: Role[] = [
  {
    title: s("Product Engineer", "Product Engineer"),
    org: s("Independiente", "Independent"),
    period: { start: "2025-02" },
    points: [
      s(
        "Dos productos construidos de punta a punta: NexoMesa, en piloto en producción, y PreveApp, para Prevención 360, el taller del que soy socio.",
        "Two products built end to end: NexoMesa, in a production pilot, and PreveApp, for Prevención 360, the service shop I co-own.",
      ),
      s(
        "Cuatro sitios web en producción, entre ellos el de Café Aroma, la cafetería de la que soy socio.",
        "Four production websites, including the one for Café Aroma, the café I co-own.",
      ),
    ],
    projects: ["nexomesa", "preveapp"],
  },
  {
    // Owner's answer (2 Dec 2026): between the hospitality job and software he started an
    // adventure tourism business. Dates are that gap; name and exact months still to confirm.
    title: s("Fundador", "Founder"),
    org: s("Negocio propio de turismo de aventura", "Own adventure tourism business"),
    period: { start: "2022-10", end: "2025-02" },
    points: [],
  },
  {
    title: s("Coordinador de banquetes y restaurante", "Banquet and restaurant coordinator"),
    org: s("Hacienda El Centenario", "Hacienda El Centenario"),
    period: { start: "2018-03", end: "2022-10" },
    points: [
      s(
        "Planeación y ejecución de eventos de hasta 500 asistentes, con equipos de 1 a 20 personas.",
        "Planned and ran events of up to 500 guests, with teams of 1 to 20 people.",
      ),
      s(
        "Logística y comunicación entre áreas para sostener la calidad del servicio.",
        "Logistics and coordination between departments to keep service quality steady.",
      ),
      s(
        "También coordiné los restaurantes Antigua Casona, Villa Tequila y la cafetería del centro cultural.",
        "Also coordinated the Antigua Casona and Villa Tequila restaurants and the cultural center café.",
      ),
    ],
  },
  {
    title: s("Recepcionista", "Front desk agent"),
    org: s("Hotel Solar de las Ánimas", "Hotel Solar de las Ánimas"),
    period: { start: "2016-09", end: "2017-04" },
    points: [
      s("Check-in, check-out y reservaciones en OPERA Full Service.", "Check-in, check-out and reservations in OPERA Full Service."),
      s(
        "Apoyo al departamento de grupos y auditoría nocturna cubriendo al titular.",
        "Supported the groups department and covered the night auditor role.",
      ),
    ],
  },
];

export const education: { title: L10n; org: string; note: L10n }[] = [
  {
    title: s("Ingeniería en Sistemas Computacionales", "B.Eng. in Computer Systems"),
    org: "Universidad Tecnológica Latinoamericana en Línea (UTEL)",
    note: s("Egresado, con enfoque en administración de proyectos.", "Graduate, with a focus on project management."),
  },
  {
    title: s("Bootcamp de Desarrollo Full Stack", "Full Stack Development Bootcamp"),
    org: "AcademiaX",
    note: s("Desarrollo web front-end y back-end.", "Front-end and back-end web development."),
  },
];

/** Draft adapted from the v1 site; the owner reviews the wording. */
export const story: L10n[] = [
  s(
    "Construyo software para negocios que operan todos los días: la interfaz, el servidor y la base de datos. Hoy son dos productos, NexoMesa y PreveApp, y cuatro sitios web en producción.",
    "I build software for businesses that run every day: the interface, the server and the database. Today that means two products, NexoMesa and PreveApp, and four websites in production.",
  ),
  s(
    "Antes de programar trabajé en hostelería: recepción de hotel y, después, coordinación de banquetes y restaurantes. Luego emprendí un negocio de turismo de aventura. Ahí aprendí a sostener un servicio en marcha, con gente y plazos reales de por medio, también cuando algo falla.",
    "Before writing code I worked in hospitality: hotel front desk, then banquet and restaurant coordination. After that I started an adventure tourism business. That is where I learned to keep a service running with real people and real deadlines, including when something breaks.",
  ),
  s(
    "Hoy construyo para ese mismo tipo de negocio: restaurantes, cafeterías y un taller de servicio.",
    "Today I build for that same kind of business: restaurants, cafés and a service shop.",
  ),
];
