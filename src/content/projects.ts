import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n/ui";

import preveOrden from "../assets/projects/preveapp/orden-detalle.webp";
import preveOrdenes from "../assets/projects/preveapp/ordenes.webp";
import preveCotizaciones from "../assets/projects/preveapp/cotizaciones.webp";
import preveMovil from "../assets/projects/preveapp/movil-ordenes.webp";
import nexoFinanzas from "../assets/projects/nexomesa/finanzas-resumen.webp";
import nexoMesas from "../assets/projects/nexomesa/mesas.webp";
import nexoRecetas from "../assets/projects/nexomesa/recetas-costo.webp";
import nexoMovil from "../assets/projects/nexomesa/movil-mesas.webp";
import preveOrdenRecorte from "../assets/projects/preveapp/orden-detalle-recorte.webp";
import preveOrdenesRecorte from "../assets/projects/preveapp/ordenes-recorte.webp";
import preveCotizacionesRecorte from "../assets/projects/preveapp/cotizaciones-recorte.webp";
import nexoFinanzasRecorte from "../assets/projects/nexomesa/finanzas-resumen-recorte.webp";
import nexoMesasRecorte from "../assets/projects/nexomesa/mesas-recorte.webp";
import nexoRecetasRecorte from "../assets/projects/nexomesa/recetas-costo-recorte.webp";
import nexoFinanzasMovil from "../assets/projects/nexomesa/movil-finanzas-recorte.webp";
import webAroma from "../assets/projects/web/cafe-aroma.webp";
import webNexo from "../assets/projects/web/nexomesa-landing.webp";
import webPrevencion from "../assets/projects/web/prevencion-360.webp";
import webTuristeando from "../assets/projects/web/turisteando.webp";

type L10n = Record<Locale, string>;

export interface Media {
  src: ImageMetadata;
  /**
   * The same capture cut to the main area (sidebar and empty space removed, 16:10 kept), for small
   * slots where the full 1440px screen would shrink the UI text to under half size. It must still
   * show everything the alt text describes.
   */
  crop?: ImageMetadata;
  /** The same screen captured on a phone (from capturas/), shown under 48rem. Same alt rule as crop. */
  narrow?: ImageMetadata;
  alt: L10n;
  kind: "screenshot" | "diagram";
  /** Demo or public data only. A false value fails the build. */
  sanitized: boolean;
}

export interface Project {
  slug: string;
  kind: "product" | "web-experience";
  relatedProduct?: string;
  order: number;
  title: string;
  tagline: L10n;
  problem: L10n;
  role: L10n;
  team: "solo" | "team";
  /** partner: the owner is a partner in this business (owner's answer, 2 Dec 2026), so it is not shown as a client. */
  client?: { name: string; public: boolean; partner?: boolean };
  /** ISO "YYYY-MM"; no end means still active. */
  period?: { start: string; end?: string };
  stage: "in-development" | "deployed" | "archived";
  stack: string[];
  /** Hosting and deployment, kept apart from the application stack. */
  infra?: string[];
  code: { visibility: "public" | "private"; repos?: { label: string; url: string }[] };
  live?: { url: string; label: string; kind: "production" | "demo"; verifiedAt: string };
  /** Code-verified facts about size and testing. Not outcomes. */
  scope?: L10n[];
  features: { text: L10n; status: "verified" | "planned" }[];
  media: Media[];
  /** Outcomes. Each needs evidence or the build fails; none are published yet. */
  results?: { text: L10n; evidence: string }[];
}

const projects: Project[] = [
  {
    slug: "nexomesa",
    kind: "product",
    order: 1,
    title: "NexoMesa",
    tagline: {
      es: "Punto de venta, inventario y costeo de recetas para restaurantes y cafeterías.",
      en: "Point of sale, inventory and recipe costing for restaurants and cafés.",
    },
    problem: {
      es: "Un restaurante independiente necesita saber, al momento, cuánto le cuesta cada platillo, cuánto le deja y qué tiene que comprar. NexoMesa une el punto de venta con el inventario y el costeo de recetas para responder esas tres preguntas.",
      en: "An independent restaurant needs to know, right now, what each dish costs, what it earns and what to buy next. NexoMesa joins the point of sale with inventory and recipe costing to answer those three questions.",
    },
    role: {
      es: "Todo el producto, solo: modelo de datos, API, interfaz, pruebas y despliegue.",
      en: "The whole product, solo: data model, API, interface, tests and deployment.",
    },
    team: "solo",
    period: { start: "2026-08" },
    stage: "deployed",
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Playwright"],
    infra: ["Docker", "Caddy"],
    code: { visibility: "private" },
    scope: [
      { es: "48 rutas y cerca de 290 componentes en el front", en: "48 routes and about 290 components on the front end" },
      {
        es: "Más de 1100 pruebas unitarias en el front, más de 1600 en el back y 34 specs E2E con Playwright",
        en: "More than 1,100 front-end unit tests, more than 1,600 back-end tests and 34 Playwright E2E specs",
      },
      {
        es: "CI con escaneo de secretos y E2E contra una base de datos real",
        en: "CI with secret scanning and E2E against a real database",
      },
    ],
    features: [
      {
        text: {
          es: "Mesas, cuentas, división y cambio de mesa, cobro con varias formas de pago y corte de caja por turno",
          en: "Tables and tabs, split and move, mixed payment methods and a cash count per shift",
        },
        status: "verified",
      },
      {
        text: {
          es: "Pantalla de cocina en tiempo real (SSE) con aviso sonoro",
          en: "Real-time kitchen display (SSE) with sound alerts",
        },
        status: "verified",
      },
      {
        text: {
          es: "Recetas y subrecetas con costo real; inventario con compras, producción y conteo físico",
          en: "Recipes and sub-recipes with real cost; inventory with purchasing, production and stock counts",
        },
        status: "verified",
      },
      {
        text: {
          es: "Finanzas: ventas, gastos, costos fijos, dinero en caja y banco, y análisis de menú",
          en: "Finance: sales, expenses, fixed costs, cash and bank balances, and menu analysis",
        },
        status: "verified",
      },
      {
        text: {
          es: "Cola sin conexión con llaves de idempotencia para no perder comandas si se cae la red",
          en: "Offline queue with idempotency keys so orders survive a dropped connection",
        },
        status: "verified",
      },
      {
        text: {
          es: "Multiempresa, 9 roles operativos, autorización con PIN y agente de impresión térmica ESC/POS",
          en: "Multi-company, 9 operational roles, PIN approvals and an ESC/POS thermal print agent",
        },
        status: "verified",
      },
    ],
    media: [
      {
        src: nexoFinanzas,
        crop: nexoFinanzasRecorte,
        narrow: nexoFinanzasMovil,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Resumen de finanzas de NexoMesa: de cada 100 pesos vendidos quedaron 78, con avisos de caja abierta y deuda con proveedores.",
          en: "NexoMesa finance summary: of every 100 pesos sold, 78 remained, with alerts for an open register and supplier debt.",
        },
      },
      {
        src: nexoMesas,
        crop: nexoMesasRecorte,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Vista de mesas de NexoMesa con mesas libres y ocupadas en salón y terraza, y un pedido a domicilio.",
          en: "NexoMesa table view with free and occupied tables in the dining room and terrace, plus a delivery order.",
        },
      },
      {
        src: nexoRecetas,
        crop: nexoRecetasRecorte,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Recetario de NexoMesa con precio, costo, porcentaje de costo y ganancia por platillo.",
          en: "NexoMesa recipe book showing price, cost, cost percentage and margin per dish.",
        },
      },
      {
        src: nexoMovil,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Vista de mesas de NexoMesa en un teléfono.",
          en: "NexoMesa table view on a phone.",
        },
      },
    ],
  },
  {
    slug: "preveapp",
    kind: "product",
    order: 2,
    title: "PreveApp",
    tagline: {
      es: "Sistema de operación para un taller de extintores: de la cotización al cobro.",
      en: "Operations system for a fire-extinguisher service shop, from quote to payment.",
    },
    problem: {
      es: "Prevención 360 vende, recarga y da mantenimiento a extintores. PreveApp reúne el ciclo completo del taller en una sola app: cotización, recepción del equipo, inspección, servicio, entrega y cobro, con su inventario y sus documentos.",
      en: "Prevención 360 sells, refills and services fire extinguishers. PreveApp brings the shop's full cycle into one app: quote, equipment intake, inspection, service, delivery and payment, with its inventory and documents.",
    },
    role: {
      es: "Todo el producto, solo: modelo de datos, API, interfaz y pruebas.",
      en: "The whole product, solo: data model, API, interface and tests.",
    },
    team: "solo",
    client: { name: "Prevención 360", public: true, partner: true },
    period: { start: "2026-10" },
    stage: "in-development",
    stack: ["React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "PWA", "Playwright"],
    code: { visibility: "private" },
    scope: [
      { es: "208 endpoints y 58 modelos de datos", en: "208 endpoints and 58 data models" },
      {
        es: "71 archivos de prueba en la API, más de 1100 pruebas unitarias en la web y 20 specs E2E",
        en: "71 API test files, more than 1,100 web unit tests and 20 E2E specs",
      },
    ],
    features: [
      {
        text: {
          es: "Ciclo de la orden: recepción, inspección con checklist, servicio, entrega y cierre",
          en: "Order lifecycle: intake, checklist inspection, service, delivery and close",
        },
        status: "verified",
      },
      {
        text: {
          es: "Cotizaciones con aceptación parcial, PDF y enlace para compartir con el cliente",
          en: "Quotes with partial acceptance, PDF and a shareable link for the customer",
        },
        status: "verified",
      },
      {
        text: {
          es: "Clientes con su parque de extintores y recordatorios de servicio",
          en: "Customers with their extinguisher fleet and service reminders",
        },
        status: "verified",
      },
      {
        text: {
          es: "Inventario con compras, reservas por orden, movimientos y proveedores",
          en: "Inventory with purchasing, per-order reservations, movements and suppliers",
        },
        status: "verified",
      },
      {
        text: {
          es: "Firmas digitales y cinco documentos PDF generados en el servidor",
          en: "Digital signatures and five server-generated PDF documents",
        },
        status: "verified",
      },
      {
        text: {
          es: "Pagos idempotentes, 6 roles de negocio y bitácora de auditoría",
          en: "Idempotent payments, 6 business roles and an audit log",
        },
        status: "verified",
      },
      {
        text: { es: "Despliegue en producción", en: "Production deployment" },
        status: "planned",
      },
      {
        text: { es: "Facturación electrónica (CFDI) y WhatsApp", en: "E-invoicing (CFDI) and WhatsApp" },
        status: "planned",
      },
    ],
    media: [
      {
        src: preveOrden,
        crop: preveOrdenRecorte,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Detalle de una orden en PreveApp: recibida, con pago pendiente y el siguiente paso, inspeccionar tres equipos.",
          en: "An order in PreveApp: received, payment pending, next step to inspect three units.",
        },
      },
      {
        src: preveOrdenes,
        crop: preveOrdenesRecorte,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Lista de órdenes de PreveApp con el siguiente paso de cada una y su saldo.",
          en: "PreveApp order list with each order's next step and balance.",
        },
      },
      {
        src: preveCotizaciones,
        crop: preveCotizacionesRecorte,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Lista de cotizaciones de PreveApp en borrador y autorizadas, con su orden vinculada.",
          en: "PreveApp quote list, draft and authorized, each linked to its order.",
        },
      },
      {
        src: preveMovil,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Lista de órdenes de PreveApp en un teléfono.",
          en: "PreveApp order list on a phone.",
        },
      },
    ],
  },
  {
    slug: "cafe-aroma",
    kind: "web-experience",
    order: 1,
    title: "Café Aroma",
    tagline: {
      es: "El sitio de la cafetería de especialidad de la que soy socio, en Tequila, Jalisco.",
      en: "The website of the specialty coffee shop I co-own in Tequila, Jalisco.",
    },
    problem: {
      es: "Menú, cenas de autor y juegos de mesa, con reservas por WhatsApp. Lo diseñé, lo construí y lo opero. Se prerenderiza para que los buscadores lean HTML real y tiene versión en inglés.",
      en: "Menu, chef's dinners and board games, with bookings over WhatsApp. I designed it, built it and run it. It is prerendered so search engines read real HTML, and it has an English version.",
    },
    role: { es: "Diseño, desarrollo y operación", en: "Design, development and operation" },
    team: "solo",
    period: { start: "2025-02" },
    stage: "deployed",
    stack: ["React", "TypeScript", "Vite", "SSR prerender", "JSON-LD"],
    code: { visibility: "private" },
    live: { url: "https://aromahrc.com/", label: "aromahrc.com", kind: "production", verifiedAt: "2026-12-02" },
    features: [],
    media: [
      {
        src: webAroma,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Portada de Café Aroma: «Descubre el aroma del café» sobre una ilustración de un grano de café.",
          en: "Café Aroma home page: “Descubre el aroma del café” over an illustrated coffee bean.",
        },
      },
    ],
  },
  {
    slug: "nexomesa-landing",
    kind: "web-experience",
    relatedProduct: "nexomesa",
    order: 2,
    title: "nexomesa.app",
    tagline: {
      es: "El sitio de marketing de NexoMesa.",
      en: "NexoMesa's marketing site.",
    },
    problem: {
      es: "Once páginas que explican el producto a dueños de restaurantes: funciones, precio, cómo funciona y una demostración, con un corte del día de ejemplo como portada.",
      en: "Eleven pages that explain the product to restaurant owners: features, pricing, how it works and a demo, opening with a sample end-of-day cash count.",
    },
    role: { es: "Diseño y desarrollo", en: "Design and development" },
    team: "solo",
    stage: "deployed",
    stack: ["Astro"],
    infra: ["Netlify"],
    code: { visibility: "private" },
    live: { url: "https://nexomesa.app/", label: "nexomesa.app", kind: "production", verifiedAt: "2026-12-02" },
    features: [],
    media: [
      {
        src: webNexo,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Portada del sitio de NexoMesa: «¿Cuánto te quedó hoy?» junto a un corte del día de ejemplo.",
          en: "NexoMesa site home: “¿Cuánto te quedó hoy?” next to a sample end-of-day report.",
        },
      },
    ],
  },
  {
    slug: "prevencion-360",
    kind: "web-experience",
    relatedProduct: "preveapp",
    order: 3,
    title: "Prevención 360",
    tagline: {
      es: "Sitio de una empresa de seguridad industrial en Tequila, Jalisco.",
      en: "Website for an industrial-safety company in Tequila, Jalisco.",
    },
    problem: {
      es: "Servicios, productos con catálogos en PDF y capacitación. El formulario arma la solicitud y la abre en WhatsApp. Es el mismo negocio, del que soy socio, para el que construyo PreveApp.",
      en: "Services, products with PDF catalogs and training. The form builds the request and opens it in WhatsApp. It is the same business PreveApp is built for, and I co-own it.",
    },
    role: { es: "Diseño y desarrollo", en: "Design and development" },
    team: "solo",
    client: { name: "Prevención 360", public: true, partner: true },
    stage: "deployed",
    stack: ["HTML", "CSS", "JavaScript", "JSON-LD"],
    code: { visibility: "private" },
    live: {
      url: "https://prevencion360.com/",
      label: "prevencion360.com",
      kind: "production",
      verifiedAt: "2026-12-02",
    },
    features: [],
    media: [
      {
        src: webPrevencion,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Portada de Prevención 360: «Seguridad industrial Jalisco» con botones para cotizar y ver servicios.",
          en: "Prevención 360 home page: “Seguridad industrial Jalisco” with buttons to request a quote and see services.",
        },
      },
    ],
  },
  {
    slug: "turisteando",
    kind: "web-experience",
    order: 4,
    title: "Turisteando con Dennis y Jenny",
    tagline: {
      es: "Sitio de tours en Tequila, Jalisco, con reservas y blog.",
      en: "Tour website in Tequila, Jalisco, with bookings and a blog.",
    },
    problem: {
      es: "Siete páginas y un blog. La reserva sale de un formulario que abre WhatsApp, y los tours llevan datos estructurados para buscadores.",
      en: "Seven pages and a blog. Bookings start from a form that opens WhatsApp, and the tours carry structured data for search engines.",
    },
    role: { es: "Diseño y desarrollo", en: "Design and development" },
    team: "solo",
    stage: "deployed",
    stack: ["Astro", "JSON-LD"],
    code: { visibility: "private" },
    live: {
      url: "https://turisteandocondeniss.com/",
      label: "turisteandocondeniss.com",
      kind: "production",
      verifiedAt: "2026-12-02",
    },
    features: [],
    media: [
      {
        src: webTuristeando,
        kind: "screenshot",
        sanitized: true,
        alt: {
          es: "Portada de Turisteando: «Tour en Tequila, Jalisco» con una foto de las dos guías.",
          en: "Turisteando home page: “Tour en Tequila, Jalisco” with a photo of the two guides.",
        },
      },
    ],
  },
];

// Build-time rules from the audit (section 6.2): fail loudly instead of publishing a wrong claim.
for (const p of projects) {
  if (p.code.visibility === "public" && !p.code.repos?.length)
    throw new Error(`${p.slug}: public code needs at least one repository link.`);
  if (p.media.some((m) => !m.sanitized)) throw new Error(`${p.slug}: unsanitized media.`);
  if (p.results?.some((r) => !r.evidence.trim())) throw new Error(`${p.slug}: a result has no evidence.`);
  if (p.relatedProduct && !projects.some((q) => q.slug === p.relatedProduct))
    throw new Error(`${p.slug}: unknown related product ${p.relatedProduct}.`);
  if (p.live && !/^\d{4}-\d{2}-\d{2}$/.test(p.live.verifiedAt))
    throw new Error(`${p.slug}: live link needs a verification date.`);
}

const byOrder = (a: Project, b: Project) => a.order - b.order;
export const products = projects.filter((p) => p.kind === "product").sort(byOrder);
export const webExperiences = projects.filter((p) => p.kind === "web-experience").sort(byOrder);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** "2025-02" → "feb 2025" / "Feb 2025". Rendered as <time> by components/ui/Period.astro. */
export function formatMonth(iso: string, locale: Locale): string {
  const fmt = new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", { month: "short", year: "numeric" });
  return fmt.format(new Date(`${iso}-15T12:00:00Z`));
}
