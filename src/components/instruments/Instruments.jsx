import "/src/components/instruments/instruments.css";
import { PROJECTS, LIVE_COUNT, PUBLIC_CODE_COUNT } from "../data/projects.js";

// Each instrument owns exactly one true reading. Nothing here is a metric:
// the six-pack reports state and orientation, the way a real panel does.
function Instrument({ label, reading, children, detail, tone, href }) {
  // An instrument reporting an open channel should also key the mic
  const Shell = href ? "a" : "div";

  return (
    <Shell
      className={`instrument ${href ? "instrument--link" : ""}`.trim()}
      href={href}
    >
      <div className="instrument_mount">
        <span className="screw screw--tl" aria-hidden="true" />
        <span className="screw screw--tr" aria-hidden="true" />
        <span className="screw screw--bl" aria-hidden="true" />
        <span className="screw screw--br" aria-hidden="true" />
        <div className="instrument_bezel">
          <div className="instrument_face">{children}</div>
        </div>
      </div>
      <span className="instrument_placard" aria-hidden="true">
        <span className="placard-plate">{label}</span>
        <span className={`instrument_reading ${tone === "caution" ? "is_caution" : ""}`.trim()}>
          {reading}
        </span>
      </span>
      <span className="visually_hidden">
        {label}: {reading}. {detail}
      </span>
    </Shell>
  );
}

const FACE = { viewBox: "0 0 100 100", "aria-hidden": "true", focusable: "false" };

/* Artificial horizon: front-end above the line, back-end below it. */
function AttitudeFace() {
  return (
    <svg className="face_art" {...FACE}>
      <defs>
        <clipPath id="dialClip">
          <circle cx="50" cy="50" r="38" />
        </clipPath>
      </defs>
      <g clipPath="url(#dialClip)">
        <rect x="0" y="0" width="100" height="50" fill="#171c20" />
        <rect x="0" y="50" width="100" height="50" fill="#0a0c0e" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="var(--radium)" strokeWidth="1.6" />
        {[38, 44, 56, 62].map((y) => (
          <line
            key={y}
            x1={y === 44 || y === 56 ? 40 : 43}
            y1={y}
            x2={y === 44 || y === 56 ? 60 : 57}
            y2={y}
            stroke="var(--lum)"
            strokeWidth="1.5"
            opacity="0.75"
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      {/* fixed aircraft symbol */}
      <path
        d="M32 50h10l8 6 8-6h10"
        fill="none"
        stroke="var(--radium)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M50 9l3 5.5h-6z" fill="var(--lum)" />
    </svg>
  );
}

/* One lamp per application. A lamp is lit only when its deployment answers —
   an unlit lamp is the honest reading, never a dimmed version of a claim. */
function SystemsFace() {
  return (
    <svg className="face_art" {...FACE}>
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      {[
        [50, 26],
        [30, 60],
        [70, 60],
      ].map(([cx, cy], i) => {
        const lit = PROJECTS[i]?.status === "live";
        return (
          <g key={i}>
            <circle
              cx={cx}
              cy={cy}
              r="7.5"
              fill={lit ? "var(--radium)" : "var(--caution)"}
              opacity={lit ? 0.16 : 0.1}
            />
            <circle
              cx={cx}
              cy={cy}
              r="4.2"
              fill={lit ? "var(--radium)" : "none"}
              stroke={lit ? "none" : "var(--caution)"}
              strokeWidth="1.6"
            />
          </g>
        );
      })}
      <path
        d="M50 33.5 34 53M50 33.5 66 53M36 60h28"
        stroke="var(--plate)"
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}

/* Repositories are open: the enclosure is drawn unlatched. */
function CodeFace() {
  return (
    <svg className="face_art" {...FACE}>
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      <path
        d="M40 32 24 50l16 18M60 32l16 18-16 18"
        fill="none"
        stroke="var(--radium)"
        strokeWidth="2.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <line x1="54" y1="28" x2="46" y2="72" stroke="var(--lum)" strokeWidth="1.8" opacity="0.55" />
    </svg>
  );
}

/* Heading: the direction of travel, not the position reached. */
function HeadingFace() {
  return (
    <svg className="face_art" {...FACE}>
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const long = i % 3 === 0;
        const r1 = long ? 24 : 27;
        return (
          <line
            key={i}
            x1={50 + r1 * Math.sin(a)}
            y1={50 - r1 * Math.cos(a)}
            x2={50 + 30 * Math.sin(a)}
            y2={50 - 30 * Math.cos(a)}
            stroke="var(--lum)"
            strokeWidth={long ? 2 : 1.5}
            opacity={long ? 0.9 : 0.7}
          />
        );
      })}
      {/* heading bug, offset off north: pointed somewhere new */}
      <path d="M50 14l4 6h-8z" fill="var(--caution)" transform="rotate(38 50 50)" />
      <path
        d="M50 66V34M50 34l-5 6M50 34l5 6"
        fill="none"
        stroke="var(--radium)"
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
        transform="rotate(38 50 50)"
      />
    </svg>
  );
}

/* Position fix. */
function PositionFace() {
  return (
    <svg className="face_art" {...FACE}>
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="14" fill="none" stroke="var(--radium-dim)" strokeWidth="1.5" />
      <line x1="50" y1="12" x2="50" y2="30" stroke="var(--lum)" strokeWidth="1.5" opacity="0.75" />
      <line x1="50" y1="70" x2="50" y2="88" stroke="var(--lum)" strokeWidth="1.5" opacity="0.75" />
      <line x1="12" y1="50" x2="30" y2="50" stroke="var(--lum)" strokeWidth="1.5" opacity="0.75" />
      <line x1="70" y1="50" x2="88" y2="50" stroke="var(--lum)" strokeWidth="1.5" opacity="0.75" />
      <circle cx="50" cy="50" r="5" fill="var(--radium)" />
      <circle cx="50" cy="50" r="10" fill="none" stroke="var(--radium)" strokeWidth="1.6" />
    </svg>
  );
}

/* Comm radio: the channel is open. */
function FrequencyFace() {
  return (
    <svg className="face_art" {...FACE}>
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--plate)" strokeWidth="1.5" />
      <circle cx="50" cy="62" r="4.5" fill="var(--radium)" />
      <line x1="50" y1="57" x2="50" y2="30" stroke="var(--radium)" strokeWidth="2" />
      {[13, 20, 27].map((r, i) => (
        <path
          key={r}
          d={`M${50 - r} ${62 - r * 0.35} A ${r} ${r} 0 0 1 ${50 + r} ${62 - r * 0.35}`}
          fill="none"
          stroke="var(--radium)"
          strokeWidth="1.8"
          opacity={0.85 - i * 0.25}
          transform="translate(0 -18)"
        />
      ))}
    </svg>
  );
}

const SIX_PACK = [
  {
    label: "Actitud",
    reading: "FULL-STACK",
    Face: AttitudeFace,
    detail:
      "Sobre la línea de horizonte, front-end: React, TypeScript, JavaScript, HTML y CSS. Bajo la línea, back-end: Python, Django y PostgreSQL.",
  },
  {
    label: "Sistemas",
    reading: `${LIVE_COUNT}/${PROJECTS.length} EN LÍNEA`,
    Face: SystemsFace,
    tone: LIVE_COUNT === PROJECTS.length ? "live" : "caution",
    detail:
      LIVE_COUNT === PROJECTS.length
        ? "Todas las aplicaciones responden en línea."
        : `De ${PROJECTS.length} aplicaciones, ${LIVE_COUNT} ${LIVE_COUNT === 1 ? "responde" : "responden"} ahora mismo. Las demás están fuera de servicio.`,
  },
  {
    label: "Código",
    reading: `${PUBLIC_CODE_COUNT}/${PROJECTS.length} PÚBLICO`,
    Face: CodeFace,
    detail: `De ${PROJECTS.length} proyectos, ${PUBLIC_CODE_COUNT} tienen el repositorio público y se pueden revisar.`,
  },
  {
    label: "Rumbo",
    reading: "EN FORMACIÓN",
    Face: HeadingFace,
    detail:
      "Rumbo actual, no posición alcanzada: Angular, Docker y WebSocket están en aprendizaje.",
  },
  {
    label: "Posición",
    reading: "TEQUILA, JAL",
    Face: PositionFace,
    detail: "Tequila, Jalisco, México.",
  },
  {
    label: "Frecuencia",
    reading: "ABIERTA",
    Face: FrequencyFace,
    href: "#contacto",
    detail: "Disponible para contacto. Lleva al formulario de contacto.",
  },
];

function SixPack() {
  return (
    <div className="six_pack" role="group" aria-label="Panel de seis instrumentos">
      {SIX_PACK.map(({ label, reading, Face, detail, tone, href }) => (
        <Instrument
          key={label}
          label={label}
          reading={reading}
          detail={detail}
          tone={tone}
          href={href}
        >
          <Face />
        </Instrument>
      ))}
    </div>
  );
}

export default SixPack;
