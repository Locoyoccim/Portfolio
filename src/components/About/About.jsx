import "/src/components/About/about.css";
import SixPack from "../instruments/Instruments.jsx";
import { PROJECTS, PUBLIC_CODE_COUNT } from "../data/projects.js";
import { GithubIcon, LinkedinIcon, MailIcon, ResumeIcon } from "../icons/Icons.jsx";

const FRONT = ["React", "TypeScript", "JavaScript", "HTML5", "CSS"];
const BACK = ["Python", "Django", "PostgreSQL"];
const LEARNING = ["Angular", "Docker", "WebSocket"];

function About() {
  return (
    <>
      <section id="top" className="hero">
        <div className="hero_brief">
          <p className="placard hero_kicker">
            Desarrollador full-stack · Tequila, Jalisco
          </p>

          <h1 className="hero_name">
            <span>Carlos Antonio</span>
            <span>Hernández Robles</span>
          </h1>

          <p className="hero_body">
            Construyo aplicaciones completas: la interfaz en React y TypeScript,
            y detrás el servidor y la base de datos en Python y Django. Antes
            coordiné equipos y operación en hostelería, que es donde aprendí a
            sostener un servicio cuando algo falla.
          </p>

          <div className="hero_actions">
            <a className="btn btn--primary" href="#proyectos">
              <span className="btn_dot" aria-hidden="true" />
              Ver proyectos
            </a>
            <a
              className="btn btn--secondary"
              href="/Hoja_de_Vida_Carlos.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <ResumeIcon />
              Descargar CV
            </a>
          </div>

          <p className="hero_verify">
            <span className="verify_mark" aria-hidden="true" />
            {PROJECTS.length} aplicaciones full-stack · {PUBLIC_CODE_COUNT} con código público
          </p>

          <div className="hero_links">
            {/* the direct channel, in the first viewport: on a phone the form
                is two screens down and "Contacto" is behind the hamburger */}
            <a href="mailto:carlos_360@outlook.es" aria-label="Escribir a Carlos por correo">
              <MailIcon />
            </a>
            <a
              href="https://github.com/Locoyoccim"
              target="_blank"
              rel="noreferrer"
              aria-label="Perfil de GitHub de Carlos"
            >
              <GithubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/carlos-antonio-hernandez-robles-1990021a4/"
              target="_blank"
              rel="noreferrer"
              aria-label="Perfil de LinkedIn de Carlos"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="hero_cluster">
          <SixPack />
        </div>
      </section>

      {/* Detail the dials cannot hold, in the panel's own readout vocabulary */}
      <section className="band" aria-label="Lecturas detalladas">
        <article className="band_panel">
          <h2 className="placard">Stack en uso</h2>
          <dl className="readout">
            <div>
              <dt>Front-end</dt>
              <dd>{FRONT.join(" · ")}</dd>
            </div>
            <div>
              <dt>Back-end</dt>
              <dd>{BACK.join(" · ")}</dd>
            </div>
          </dl>
        </article>

        <article className="band_panel band_panel--caution">
          <h2 className="placard placard--caution">En formación</h2>
          <ul className="chip_row">
            {LEARNING.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="band_note">
            Rumbo, no posición: en aprendizaje, todavía no en producción.
          </p>
        </article>

        <article className="band_panel">
          <h2 className="placard">Contacto directo</h2>
          <dl className="readout">
            <div>
              <dt>Correo</dt>
              <dd>
                <a href="mailto:carlos_360@outlook.es">carlos_360@outlook.es</a>
              </dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>
                <a href="tel:+523741077582">374 107 7582</a>
              </dd>
            </div>
          </dl>
        </article>
      </section>
    </>
  );
}

export default About;
