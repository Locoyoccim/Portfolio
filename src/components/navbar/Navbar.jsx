import { useEffect, useState } from "react";
import "/src/components/navbar/navbar.css";

const LINKS = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#bitacora", label: "Bitácora" },
  { href: "#contacto", label: "Contacto" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="nav_bar">
      <a className="nav_logo" href="#top" aria-label="Inicio">
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <circle cx="16" cy="16" r="13" fill="var(--face)" stroke="var(--plate)" strokeWidth="1.5" />
          <path d="M4 16h24" stroke="var(--radium)" strokeWidth="1.5" />
          <path
            d="M10 16h4l2 3 2-3h4"
            fill="none"
            stroke="var(--radium)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
        <span className="nav_wordmark">CAHR</span>
        <span className="nav_sub">Desarrollo</span>
      </a>

      <button
        className="nav_toggle"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isOpen}
        aria-controls="nav_menu"
      >
        <span className="placard">{isOpen ? "Cerrar" : "Menú"}</span>
      </button>

      <nav
        id="nav_menu"
        className={`nav_menu ${isOpen ? "is_open" : ""}`}
        aria-label="Secciones"
      >
        <ul>
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={() => setIsOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className="nav_cta"
          href="/Hoja_de_Vida_Carlos.pdf"
          target="_blank"
          rel="noreferrer"
          onClick={() => setIsOpen(false)}
        >
          <span className="nav_cta_dot" aria-hidden="true" />
          Descargar CV
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
