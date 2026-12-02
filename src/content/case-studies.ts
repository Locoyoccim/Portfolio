import type { Locale } from "../i18n/ui";

type L10n = Record<Locale, string>;

export interface DiagramNode {
  id: string;
  label: L10n;
  sub?: L10n;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Highlights the piece the case study is about. */
  key?: boolean;
}
export interface DiagramEdge {
  from: string;
  to: string;
  label?: L10n;
  both?: boolean;
  dashed?: boolean;
  dx?: number;
  dy?: number;
}
export interface Diagram {
  id: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  groups?: { label: L10n; x: number; y: number; w: number; h: number }[];
  /**
   * Vertical drawing for screens under 48rem: new positions for the same nodes and groups, and
   * label offsets for edges keyed "from-to". Everything else comes from the wide drawing.
   */
  narrow?: {
    width: number;
    height: number;
    nodes: Record<string, { x: number; y: number; w: number; h: number }>;
    groups?: { x: number; y: number; w: number; h: number }[];
    edges?: Record<string, { dx?: number; dy?: number }>;
  };
}

export interface CaseStudy {
  slug: string;
  overview: L10n[];
  context: L10n[];
  role: L10n[];
  process: { title: L10n; body: L10n }[];
  architecture: { title: L10n; diagram: Diagram; notes: L10n[] };
  solutionIntro?: L10n;
  /** Each decision states the reason written in the project's own docs; tradeoff when one is documented. */
  decisions: { title: L10n; body: L10n; tradeoff?: L10n }[];
  /** Lessons backed by the project's own records (ADRs, audits, incident notes). */
  learnings: { title: L10n; body: L10n }[];
}

const s = (es: string, en: string): L10n => ({ es, en });

// Sources: inventarios_app/docs/architecture/DECISIONS.md (ADR-001…014), inventario_BE/README.md,
// inventario_BE/docs/DB_ROLES.md, inventario_BE/src/realtime/*, GastronyHub/README.md, print-agent/README.md, git history.
const nexomesa: CaseStudy = {
  slug: "nexomesa",
  overview: [
    s(
      "NexoMesa es un punto de venta con inventario, costeo de recetas y finanzas para restaurantes y cafeterías independientes. Funciona en el navegador, se instala como app y varias empresas comparten la plataforma con sus datos separados.",
      "NexoMesa is a point of sale with inventory, recipe costing and finance for independent restaurants and cafés. It runs in the browser, installs as an app, and several businesses share the platform with their data kept apart.",
    ),
    s(
      "Está en producción como piloto desde el 9 de octubre de 2026, en Railway, con respaldos diarios fuera de esa plataforma.",
      "It has been in production as a pilot since 9 October 2026, on Railway, with daily backups stored outside that platform.",
    ),
  ],
  context: [
    s(
      "Un restaurante independiente cobra todo el día, pero no sabe al momento cuánto le cuesta cada platillo, cuánto le deja ni qué tiene que comprar. Las ventas viven en un sistema, las recetas en una libreta y las compras en notas sueltas.",
      "An independent restaurant takes payments all day, yet cannot tell right away what each dish costs, what it earns or what to buy next. Sales live in one system, recipes in a notebook and purchases on loose notes.",
    ),
    s(
      "NexoMesa une las tres piezas: el punto de venta descuenta inventario según la receta y las finanzas leen esas mismas ventas. No es procesador de pagos ni sistema de facturación; registra el cobro, pero el pago y la factura viven fuera.",
      "NexoMesa joins the three pieces: the point of sale draws down inventory by recipe, and finance reads those same sales. It is not a payment processor or an invoicing system; it records the payment, while the payment itself and the invoice live elsewhere.",
    ),
    s(
      "Mesero, caja y cocina trabajan a la vez desde tabletas, celulares y la PC de caja. El sistema tiene que aguantar cortes de red y hablar con impresoras térmicas que el navegador no puede controlar.",
      "Waiters, cashier and kitchen work at the same time from tablets, phones and the register PC. The system has to survive network drops and talk to thermal printers a browser cannot drive.",
    ),
  ],
  role: [
    s("Producto y diseño de pantallas", "Product and screen design"),
    s("Front-end: React, TypeScript, PWA", "Front end: React, TypeScript, PWA"),
    s("Back-end y base de datos: Node.js, Express y PostgreSQL", "Back end and database: Node.js, Express and PostgreSQL"),
    s(
      "Infraestructura: Railway, Caddy, Docker, respaldos en Cloudflare R2 y entorno de staging",
      "Infrastructure: Railway, Caddy, Docker, Cloudflare R2 backups and a staging environment",
    ),
    s("Agente de impresión para Windows", "Windows print agent"),
    s("Pruebas, CI y auditorías de seguridad", "Testing, CI and security reviews"),
  ],
  process: [
    {
      title: s("Primero, el núcleo", "Core first"),
      body: s(
        "El front arrancó el 10 de agosto de 2026 sobre un backend de inventario y recetas que ya existía. En septiembre el ritmo fue bajo; en octubre y noviembre pasó de 300 commits al mes entre los dos repositorios.",
        "The front end started on 10 August 2026 on top of an existing inventory and recipe back end. September was slow; October and November each passed 300 commits across both repositories.",
      ),
    },
    {
      title: s("Revisar antes de salir", "Review before launch"),
      body: s(
        "El 5 de octubre hice una revisión que confirmó o descartó cada hallazgo y los ordenó en fases 0 a 6. Cada decisión de fondo quedó en un ADR con contexto, decisión, costos y un disparador para revisarla.",
        "On 5 October I ran a review that confirmed or dismissed each finding and ordered the work into phases 0 to 6. Every significant decision went into an ADR with context, decision, costs and a trigger for revisiting it.",
      ),
    },
    {
      title: s("Piloto en producción", "Pilot in production"),
      body: s(
        "Salida el 9 de octubre. El 11, una auditoría de cierre con pruebas de concurrencia; el 14, dominio propio.",
        "Launch on 9 October. On the 11th, a closing audit with concurrency tests; on the 14th, a custom domain.",
      ),
    },
    {
      title: s("Cada cambio, por pull request", "Every change through a pull request"),
      body: s(
        "Ramas por tipo de cambio y commits que citan el hallazgo que resuelven. Cerca de 330 PR fusionados entre front y back, más specs y planes escritos para las funciones grandes, como pedidos a domicilio y finanzas.",
        "Branches by change type and commits that cite the finding they resolve. About 330 merged PRs across front and back, plus written specs and plans for large features such as delivery orders and finance.",
      ),
    },
    {
      title: s("Staging y pruebas de presión", "Staging and pressure tests"),
      body: s(
        "Desde el 17 de noviembre hay un staging con secretos propios y el correo bloqueado. Ahí corrí un pentest, pruebas de carga con k6 y un turno simulado.",
        "Since 17 November there is a staging environment with its own secrets and outgoing mail blocked. There I ran a penetration test, k6 load tests and a simulated shift.",
      ),
    },
  ],
  architecture: {
    title: s(
      "Arquitectura de NexoMesa: el navegador y el agente de impresión hablan solo con Caddy; Caddy reenvía a la API privada, que usa PostgreSQL, envía correo con Resend; un cron respalda la base en Cloudflare R2.",
      "NexoMesa architecture: the browser and the print agent talk only to Caddy; Caddy forwards to the private API, which uses PostgreSQL and sends mail through Resend; a cron job backs the database up to Cloudflare R2.",
    ),
    diagram: {
      id: "nexomesa",
      width: 960,
      height: 470,
      groups: [{ label: s("Railway", "Railway"), x: 250, y: 20, w: 470, h: 330 }],
      nodes: [
        { id: "browser", label: s("Navegador · PWA", "Browser · PWA"), sub: s("mesero, caja, cocina", "waiter, cashier, kitchen"), x: 10, y: 60, w: 170, h: 60 },
        { id: "caddy", label: s("web · Caddy", "web · Caddy"), sub: s("única URL pública", "only public URL"), x: 280, y: 60, w: 180, h: 60, key: true },
        { id: "api", label: s("api · Express", "api · Express"), sub: s("red privada", "private network"), x: 510, y: 60, w: 180, h: 60, key: true },
        { id: "db", label: s("PostgreSQL 18", "PostgreSQL 18"), sub: s("rol gh_app · LISTEN/NOTIFY", "gh_app role · LISTEN/NOTIFY"), x: 495, y: 160, w: 210, h: 60 },
        { id: "cron", label: s("cron diario", "daily cron"), sub: s("respaldo y purga", "backup and purge"), x: 510, y: 260, w: 180, h: 60 },
        { id: "mail", label: s("Resend", "Resend"), sub: s("correo transaccional", "transactional email"), x: 770, y: 60, w: 170, h: 60 },
        { id: "r2", label: s("Cloudflare R2", "Cloudflare R2"), sub: s("respaldos", "backups"), x: 770, y: 260, w: 170, h: 60 },
        { id: "agent", label: s("Agente de impresión", "Print agent"), sub: s("PC de caja · Windows", "register PC · Windows"), x: 10, y: 280, w: 195, h: 60 },
        { id: "printer", label: s("Impresora térmica", "Thermal printer"), sub: s("ESC/POS · red o USB", "ESC/POS · LAN or USB"), x: 10, y: 395, w: 195, h: 60 },
      ],
      edges: [
        { from: "browser", to: "caddy", label: s("HTTPS + SSE", "HTTPS + SSE"), both: true },
        { from: "caddy", to: "api", label: s("/api", "/api") },
        { from: "api", to: "db", label: s("SQL", "SQL"), both: true, dx: 22, dy: 4 },
        { from: "api", to: "mail", label: s("HTTPS", "HTTPS") },
        { from: "cron", to: "db", label: s("pg_dump", "pg_dump"), dashed: true, dx: 34, dy: 4 },
        { from: "cron", to: "r2", label: s("diario", "daily") },
        { from: "agent", to: "caddy", label: s("consulta cada ~2 s", "polls every ~2 s"), dx: -6, dy: -10 },
        { from: "agent", to: "printer", label: s("ESC/POS", "ESC/POS"), dx: 36, dy: 4 },
      ],
      narrow: {
        width: 392,
        height: 666,
        groups: [{ x: 1, y: 96, w: 390, h: 352 }],
        nodes: {
          browser: { x: 10, y: 0, w: 170, h: 56 },
          mail: { x: 214, y: 0, w: 166, h: 56 },
          caddy: { x: 10, y: 136, w: 170, h: 56 },
          api: { x: 214, y: 136, w: 166, h: 56 },
          db: { x: 209, y: 248, w: 176, h: 56 },
          cron: { x: 214, y: 360, w: 166, h: 56 },
          agent: { x: 10, y: 490, w: 170, h: 56 },
          r2: { x: 214, y: 490, w: 166, h: 56 },
          printer: { x: 10, y: 606, w: 170, h: 56 },
        },
        edges: {
          "browser-caddy": { dx: 52, dy: -10 },
          "caddy-api": { dy: -8 },
          "api-db": { dx: 24, dy: 4 },
          "api-mail": { dx: 32, dy: -6 },
          "cron-db": { dx: 36, dy: 4 },
          "cron-r2": { dx: 28, dy: 4 },
          "agent-caddy": { dy: 4 },
          "agent-printer": { dx: 36, dy: 4 },
        },
      },
    },
    notes: [
      s(
        "Caddy sirve la app y reenvía /api por la red privada de Railway. La API no tiene URL pública.",
        "Caddy serves the app and forwards /api over Railway's private network. The API has no public URL.",
      ),
      s(
        "Tiempo real: cada cambio emite pg_notify al confirmarse la transacción; la API escucha y lo reparte por SSE solo a la empresa que corresponde. Viajan identificadores, no datos: el cliente vuelve a pedir el estado. Si el canal se cae, hay consulta periódica de respaldo.",
        "Real time: each change emits pg_notify when its transaction commits; the API listens and fans it out over SSE only to the matching business. Only ids travel, not data: the client re-fetches state. If the channel drops, periodic polling takes over.",
      ),
      s(
        "Multiempresa en la aplicación: empresa_id en cada consulta y un guardia en cada ruta. No uso RLS por ahora; el ADR deja escritas las condiciones para adoptarla, y lo compensan más de 140 casos de ataque entre empresas y una auditoría estática del SQL.",
        "Multi-tenancy in the application: business id on every query and a guard on every route. No RLS for now; the ADR writes down when to adopt it, and more than 140 cross-business attack tests plus a static SQL audit cover the gap.",
      ),
      s(
        "Dos roles de base de datos: gh_app solo lee y escribe datos; gh_migrador es dueño del esquema. La API se niega a arrancar en producción si la conexión es de superusuario.",
        "Two database roles: gh_app only reads and writes data; gh_migrador owns the schema. The API refuses to start in production on a superuser connection.",
      ),
    ],
  },
  solutionIntro: s(
    "Las decisiones que más pesan, con la razón que quedó escrita en el proyecto.",
    "The decisions that matter most, with the reason recorded in the project.",
  ),
  decisions: [
    {
      title: s("Una sola URL pública", "One public URL"),
      body: s(
        "Con front y API en dos dominios, la cookie de sesión tendría que ser SameSite=None, y Safari en iPhone la bloquea: el login fallaría en los celulares. Con Caddy delante de todo, la cookie queda en Lax, no hace falta CORS y la API sale de internet.",
        "With front end and API on two domains, the session cookie would need SameSite=None, and Safari on iPhone blocks it: login would fail on phones. With Caddy in front of everything, the cookie stays Lax, CORS is not needed and the API leaves the public internet.",
      ),
      tradeoff: s(
        "Un proxy más que contar al leer la IP del cliente.",
        "One more proxy to account for when reading the client IP.",
      ),
    },
    {
      title: s("Tiempo real con LISTEN/NOTIFY y SSE", "Real time with LISTEN/NOTIFY and SSE"),
      body: s(
        "La cocina ve las comandas al instante. El aviso sale de la base al confirmar la transacción, así que nunca anuncia algo que se revirtió y funciona aunque haya más de una instancia de la API.",
        "The kitchen sees orders instantly. The signal leaves the database when the transaction commits, so it never announces something that rolled back, and it works with more than one API instance.",
      ),
      tradeoff: s(
        "Cada aviso cuesta una petición extra del cliente para leer el estado.",
        "Each signal costs the client one extra request to read the state.",
      ),
    },
    {
      title: s("Cola sin conexión, solo donde no se puede esperar", "Offline queue only where waiting is not an option"),
      body: s(
        "Agregar productos y mandar a cocina se encolan si se cae la red, cada paso con su llave de idempotencia: el reintento usa la misma llave y no duplica nada. Abrir cuenta, cobrar y editar renglones piden conexión.",
        "Adding items and sending to the kitchen queue up when the network drops, each step with its idempotency key: a retry reuses the key and duplicates nothing. Opening a tab, charging and editing lines require a connection.",
      ),
      tradeoff: s(
        "No se puede cobrar mientras haya pasos en cola.",
        "Charging is blocked while steps are still queued.",
      ),
    },
    {
      title: s("Un agente de impresión local", "A local print agent"),
      body: s(
        "El navegador no habla ESC/POS. Un servicio de Windows en la PC de caja consulta al sistema, imprime por red o USB y manda la señal para abrir el cajón (aún sin probar con un cajón real). Las tabletas no tienen que conectarse a ninguna impresora, y como la conexión siempre sale del agente, no hay que abrir puertos ni tocar el router.",
        "Browsers cannot speak ESC/POS. A Windows service on the register PC polls the system, prints over LAN or USB and sends the open-drawer pulse (not yet tested with a real drawer). Tablets never connect to a printer, and since the connection always starts at the agent, no ports or router changes are needed.",
      ),
      tradeoff: s(
        "Un programa instalado que mantener; se actualiza solo y verifica el hash antes.",
        "An installed program to maintain; it updates itself and checks the hash first.",
      ),
    },
    {
      title: s("La app no es superusuario", "The app is not a superuser"),
      body: s(
        "Con el usuario postgres, una inyección SQL equivalía a ejecutar comandos en el servidor, leer archivos y apagar triggers. Separé un rol que solo maneja datos de otro dueño del esquema; además es requisito para una futura RLS.",
        "As the postgres user, an SQL injection meant running commands on the server, reading files and disabling triggers. I split a role that only handles data from one that owns the schema; it is also a prerequisite for future RLS.",
      ),
    },
    {
      title: s("Concurrencia: decidir dentro de la transacción", "Concurrency: decide inside the transaction"),
      body: s(
        "Toda lectura que decide una escritura ocurre dentro de la transacción, los bloqueos se toman en orden de id y las escrituras críticas son condicionales.",
        "Every read that decides a write happens inside the transaction, locks are taken in id order and critical writes are conditional.",
      ),
      tradeoff: s(
        "Reintentar ante un interbloqueo habría sido más corto, pero taparía el síntoma.",
        "Retrying on deadlock would have been shorter, but it would hide the symptom.",
      ),
    },
  ],
  learnings: [
    {
      title: s("Provocar la concurrencia a propósito", "Provoke concurrency on purpose"),
      body: s(
        "Las pruebas de concurrencia de la auditoría de cierre encontraron tres defectos reales: un interbloqueo al confirmar producciones, la doble anulación de un gasto y un ticket que podía imprimirse dos veces. Los tres venían de leer y decidir fuera de la transacción.",
        "The closing audit's concurrency tests found three real defects: a deadlock when confirming production runs, a double void of an expense and a ticket that could print twice. All three came from reading and deciding outside the transaction.",
      ),
    },
    {
      title: s("Medir antes de arreglar", "Measure before fixing"),
      body: s(
        "Una prueba E2E «inestable por zona horaria» era en realidad una colisión de puertos. Y medir el impacto descartó reformatear unas 18 000 líneas de golpe: el formato ahora se aplica solo a los archivos que cambian.",
        "An E2E test that looked “flaky because of time zones” was really a port collision. Measuring the impact also ruled out reformatting about 18,000 lines at once: formatting now applies only to changed files.",
      ),
    },
    {
      title: s("Atacar el propio sistema", "Attack your own system"),
      body: s(
        "El pentest en staging mostró que el login revelaba qué correos existían por el tiempo de respuesta, y que cerrar sesión no revocaba el token. Los dos quedaron corregidos.",
        "The staging penetration test showed that login revealed which emails existed through response timing, and that logging out did not revoke the token. Both were fixed.",
      ),
    },
    {
      title: s("El CI también se cae", "CI goes down too"),
      body: s(
        "El 18 de noviembre GitHub Actions dejó de correr por un problema de pago y un PR se fusionó sin pruebas. Lo registré en la auditoría de pendientes para revisarlo, en lugar de suponer que el verde seguía valiendo.",
        "On 18 November GitHub Actions stopped running over a billing problem and a PR merged without tests. I logged it in the pending-items audit for review instead of assuming the green check still held.",
      ),
    },
  ],
};

// Sources: preveapp-api/docs (FINAL_IMPLEMENTATION_HANDOFF_V1.0.md, DECISIONS_OPEN_*.md, DOCUMENTS_API.md,
// ALERTS_AND_JOBS.md, CONCURRENCY_B3, SECURITY_B1), src/orders/order-transitions.ts, src/auth/login-throttle.service.ts,
// src/sharing/*, both repos' CI workflows and git history. "Owner" in those docs means the shop's owner, the author's business partner (owner's answer, 2 Dec 2026).
const preveapp: CaseStudy = {
  slug: "preveapp",
  overview: [
    s(
      "PreveApp es el sistema de operación de Prevención 360, un taller del que soy socio, que vende, recarga y da mantenimiento a extintores. Lleva cada equipo desde la cotización hasta la entrega y el cobro, con inventario, firmas y documentos en PDF.",
      "PreveApp is the operations system for Prevención 360, a shop I co-own that sells, refills and services fire extinguishers. It carries each unit from quote to delivery and payment, with inventory, signatures and PDF documents.",
    ),
    s(
      "La API y la web están completas y probadas; falta el despliegue a producción, que espera el almacenamiento de archivos y la configuración de correo.",
      "The API and the web app are complete and tested; the production deployment is still pending, waiting on file storage and email configuration.",
    ),
  ],
  context: [
    s(
      "Un extintor entra al taller, se inspecciona, a veces necesita autorización del cliente antes del servicio y sale con una nota firmada y un certificado. Cada paso deja un documento que el cliente y la autoridad pueden pedir después.",
      "An extinguisher enters the shop, gets inspected, sometimes needs the customer's approval before service, and leaves with a signed note and a certificate. Every step leaves a document the customer or an inspector may ask for later.",
    ),
    s(
      "El sistema replica los formatos que el taller ya usaba (bitácora de servicio, certificado NOM-154 y su folio) y parte de sus datos reales: la lista de precios 2026 y sus reglas de intervalo y vida útil del equipo.",
      "The system reproduces the formats the shop already used (service log, NOM-154 certificate and its numbering) and starts from its real data: the 2026 price list and its rules for service intervals and equipment lifespan.",
    ),
  ],
  role: [
    s("Especificación y modelo de datos", "Specification and data model"),
    s("API: NestJS, Prisma y PostgreSQL", "API: NestJS, Prisma and PostgreSQL"),
    s("Interfaz: React, TypeScript y PWA", "Interface: React, TypeScript and PWA"),
    s("Documentos PDF, firmas y envío de correo", "PDF documents, signatures and email delivery"),
    s("Pruebas, CI y auditorías por bloques", "Testing, CI and block-by-block reviews"),
  ],
  process: [
    {
      title: s("Especificación antes del código", "Specification before code"),
      body: s(
        "El 3 de octubre de 2026 cerré un documento de implementación con reglas, estados y fases. Su regla principal: no inventar reglas de negocio. Lo que falta se marca como decisión abierta, se propone una alternativa y solo se detiene esa parte.",
        "On 3 October 2026 I closed an implementation document with rules, states and phases. Its main rule: never invent business rules. Anything missing is marked as an open decision, an alternative is proposed and only that part stops.",
      ),
    },
    {
      title: s("Decisiones abiertas con el taller", "Open decisions with the shop"),
      body: s(
        "La especificación dejó tres decisiones abiertas; al implementar aparecieron diecisiete más. Cada una quedó en un documento con el hueco, la propuesta y la respuesta de mi socio, el dueño del taller.",
        "The specification left three open decisions; implementation surfaced seventeen more. Each one went into a document with the gap, the proposal and the answer from my partner, the shop's owner.",
      ),
    },
    {
      title: s("Fases de la API", "API phases"),
      body: s(
        "Base, autenticación y permisos, catálogos, clientes y equipos, cotizaciones, órdenes, inspecciones, inventario, pagos, documentos y trabajos programados. El primer commit fue el 7 de octubre; hoy son 143 commits en la API y 381 en la web.",
        "Foundation, authentication and permissions, catalogs, customers and equipment, quotes, orders, inspections, inventory, payments, documents and scheduled jobs. The first commit was on 7 October; today there are 143 commits in the API and 381 in the web app.",
      ),
    },
    {
      title: s("Revisión por bloques", "Block-by-block review"),
      body: s(
        "En noviembre revisé el sistema en siete bloques: seguridad, reglas de negocio, concurrencia, base de datos, rendimiento y operación. Cada corrección trae una prueba que falla con el código anterior.",
        "In November I reviewed the system in seven blocks: security, business rules, concurrency, database, performance and operations. Every fix ships with a test that fails on the old code.",
      ),
    },
  ],
  architecture: {
    title: s(
      "Arquitectura de PreveApp: la PWA llama a la API NestJS, que usa PostgreSQL con Prisma, guarda firmas y PDF en almacenamiento de objetos y envía correo con Resend; trabajos programados vencen cotizaciones y entregan documentos; el cliente del taller abre su documento con una liga sin sesión.",
      "PreveApp architecture: the PWA calls the NestJS API, which uses PostgreSQL through Prisma, stores signatures and PDFs in object storage and sends email through Resend; scheduled jobs expire quotes and deliver documents; the shop's customer opens a document through a link without signing in.",
    ),
    diagram: {
      id: "preveapp",
      width: 960,
      height: 400,
      nodes: [
        { id: "pwa", label: s("PWA del taller", "Shop PWA"), sub: s("React · cookie de sesión", "React · session cookie"), x: 20, y: 60, w: 190, h: 60 },
        { id: "customer", label: s("Cliente del taller", "Shop customer"), sub: s("liga sin sesión", "link, no sign-in"), x: 20, y: 300, w: 190, h: 60 },
        { id: "api", label: s("API NestJS", "NestJS API"), sub: s("reglas, permisos, PDF", "rules, permissions, PDF"), x: 340, y: 60, w: 200, h: 60, key: true },
        { id: "jobs", label: s("Trabajos programados", "Scheduled jobs"), sub: s("diario y cada minuto", "daily and every minute"), x: 340, y: 300, w: 200, h: 60 },
        { id: "db", label: s("PostgreSQL 16", "PostgreSQL 16"), sub: s("Prisma · triggers", "Prisma · triggers"), x: 340, y: 180, w: 200, h: 60 },
        { id: "storage", label: s("Almacenamiento S3", "S3 storage"), sub: s("firmas y PDF", "signatures and PDFs"), x: 740, y: 60, w: 200, h: 60 },
        { id: "mail", label: s("Resend", "Resend"), sub: s("envío de documentos", "document delivery"), x: 740, y: 180, w: 200, h: 60 },
      ],
      edges: [
        { from: "pwa", to: "api", label: s("REST /api/v1", "REST /api/v1"), both: true },
        { from: "customer", to: "api", label: s("token de 256 bits", "256-bit token"), dx: 10, dy: 20 },
        { from: "api", to: "db", label: s("SQL", "SQL"), both: true, dx: 22, dy: 4 },
        { from: "api", to: "storage", label: s("archivos", "files") },
        { from: "api", to: "mail", label: s("HTTPS", "HTTPS"), dx: -10, dy: 26 },
        { from: "jobs", to: "db", label: s("vencer y entregar", "expire and deliver"), dx: 58, dy: 4 },
      ],
      narrow: {
        width: 392,
        height: 578,
        nodes: {
          pwa: { x: 2, y: 0, w: 178, h: 56 },
          customer: { x: 212, y: 0, w: 178, h: 56 },
          api: { x: 96, y: 130, w: 200, h: 56 },
          storage: { x: 2, y: 260, w: 178, h: 56 },
          mail: { x: 212, y: 260, w: 178, h: 56 },
          db: { x: 96, y: 390, w: 200, h: 56 },
          jobs: { x: 96, y: 520, w: 200, h: 56 },
        },
        edges: {
          "pwa-api": { dx: -18, dy: 0 },
          "customer-api": { dx: 20, dy: 0 },
          "api-db": { dy: 4 },
          "api-storage": { dx: -16, dy: 0 },
          "api-mail": { dx: 16, dy: 0 },
          "jobs-db": { dy: 4 },
        },
      },
    },
    notes: [
      s(
        "La API es la autoridad de las reglas: el front nunca decide permisos y cada operación protegida se verifica en el servidor. Las escrituras solo aceptan JSON y revisan el origen contra CSRF.",
        "The API is the authority on rules: the front end never decides permissions, and every protected operation is checked on the server. Writes accept JSON only and check the origin against CSRF.",
      ),
      s(
        "Una orden pasa por once estados, de programada a cerrada o cancelada. Las transiciones viven en una tabla única con pruebas; solo cinco son manuales y el resto las dispara el sistema, como pasar a lista para entrega cuando ya hay firma y documento final.",
        "An order moves through eleven states, from scheduled to closed or cancelled. Transitions live in a single tested table; only five are manual and the system drives the rest, such as moving to ready for delivery once there is a signature and a final document.",
      ),
      s(
        "Los trabajos programados corren como servicios cron, sin colas externas: uno diario vence cotizaciones y purga sesiones; otro cada minuto reintenta entregas de documentos.",
        "Scheduled jobs run as cron services, with no external queue: a daily one expires quotes and purges sessions; another runs every minute to retry document deliveries.",
      ),
    ],
  },
  solutionIntro: s(
    "Decisiones con la razón que quedó escrita en el proyecto.",
    "Decisions with the reason recorded in the project.",
  ),
  decisions: [
    {
      title: s("Una máquina de estados explícita", "An explicit state machine"),
      body: s(
        "Las transiciones de orden y cotización están en tablas, no repartidas en pantallas. Una orden no se puede cerrar con saldo pendiente, pero sí entregarse; una cotización enviada vence sola con el trabajo diario.",
        "Order and quote transitions live in tables, not scattered across screens. An order cannot close with a balance due, but it can be delivered; a sent quote expires on its own through the daily job.",
      ),
    },
    {
      title: s("Archivos fuera del contenedor", "Files outside the container"),
      body: s(
        "En Railway el disco del contenedor se borra en cada despliegue, y con él se perderían firmas y PDF. Los archivos pasan por un puerto de almacenamiento con adaptador S3, y el servidor se niega a arrancar en producción sin él.",
        "On Railway the container disk is wiped on every deploy, and signatures and PDFs would go with it. Files go through a storage port with an S3 adapter, and the server refuses to start in production without it.",
      ),
      tradeoff: s(
        "El despliegue espera a que exista el bucket.",
        "Deployment waits until the bucket exists.",
      ),
    },
    {
      title: s("Mutaciones idempotentes", "Idempotent mutations"),
      body: s(
        "Las operaciones críticas llevan una llave de idempotencia; en pagos la llave queda tomada 24 horas para que un reintento no repita el cobro. Desde el 7 de noviembre es obligatoria.",
        "Critical operations carry an idempotency key; for payments the key stays taken for 24 hours so a retry never charges twice. It has been mandatory since 7 November.",
      ),
    },
    {
      title: s("Ligas que no exponen nada de más", "Links that expose nothing extra"),
      body: s(
        "El cliente del taller abre su cotización o nota con una liga sin sesión. El token es aleatorio de 256 bits, la base guarda solo su hash y vence a los 30 días.",
        "The shop's customer opens a quote or note through a link without signing in. The token is a random 256-bit value, the database stores only its hash, and it expires after 30 days.",
      ),
    },
    {
      title: s("Producción falla cerrada", "Production fails closed"),
      body: s(
        "Si falta la configuración que exige firmas en las órdenes, o el almacenamiento de archivos, la API no arranca en producción. Un descuido de configuración se detecta al desplegar, no con el taller ya operando.",
        "If the setting that requires signatures on orders is missing, or file storage is, the API does not start in production. A configuration slip shows up at deploy time, not once the shop is already working.",
      ),
    },
  ],
  learnings: [
    {
      title: s("Un control de seguridad, quitado y repuesto mejor", "A security control, removed and brought back better"),
      body: s(
        "El 18 de octubre quité el bloqueo de intentos de login. Tres días después volvió como límite por IP y por cuenta desde una misma IP, nunca solo por cuenta: así nadie puede bloquear a un compañero desde otro lugar. También limité cuántas verificaciones de contraseña corren a la vez.",
        "On 18 October I removed the login attempt lockout. Three days later it came back as a limit per IP and per account from the same IP, never per account alone, so nobody can lock out a colleague from elsewhere. I also capped how many password checks run at once.",
      ),
    },
    {
      title: s("Las pruebas también tocan datos", "Tests touch data too"),
      body: s(
        "Una prueba de purga corría con fecha de 2030 y borraba todas las sesiones de la base de desarrollo compartida. La purga es global, así que la prueba ahora usa la fecha de hoy.",
        "A purge test ran with a 2030 date and wiped every session in the shared development database. The purge is global, so the test now uses today's date.",
      ),
    },
    {
      title: s("Quitar lo que no se usa", "Remove what goes unused"),
      body: s(
        "La especificación pedía recetas versionadas; en la práctica pasé a edición directa y dejé el versionado solo en la lista de precios. El cargador de catálogo por CSV también salió: mi socio, el dueño, prefirió capturar los precios en la app.",
        "The specification asked for versioned recipes; in practice I moved to direct editing and kept versioning only for the price list. The CSV catalog importer went too: my partner, the owner, preferred entering prices in the app.",
      ),
    },
    {
      title: s("El canal lo elige quien lo usa", "The channel is the user's call"),
      body: s(
        "La nota se compartía por WhatsApp como liga. El 22 de octubre cambió a enviar el PDF: el teléfono comparte el archivo y el mensaje ya no lleva enlace.",
        "The service note used to go out over WhatsApp as a link. On 22 October it switched to sending the PDF: the phone shares the file and the message no longer carries a link.",
      ),
    },
  ],
};

const caseStudies: CaseStudy[] = [nexomesa, preveapp];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const caseStudySlugs = () => caseStudies.map((c) => c.slug);
