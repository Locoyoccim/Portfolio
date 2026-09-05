import "./App.css";
import About from "/src/components/About/About.jsx";
import Navbar from "/src/components/navbar/Navbar.jsx";
import ProjectArticle from "./ProjectArticle/ProjectArticle.jsx";
import Experience from "/src/components/experience/Experience.jsx";
import Footer from "/src/components/footer/Footer.jsx";
import { PROJECTS, LIVE_COUNT } from "./data/projects.js";

function App() {
  return (
    <>
      <a className="skip_link" href="#top">
        Saltar al contenido
      </a>
      <Navbar />

      <main className="panel">
        <About />

        <section id="proyectos" className="section" aria-labelledby="proyectos_t">
          <header className="section_head">
            <p className="placard">Unidades en servicio</p>
            <h2 id="proyectos_t" className="section_title">
              Proyectos
            </h2>
            <p className="section_lead">
              {LIVE_COUNT === PROJECTS.length
                ? "Tres aplicaciones desplegadas en producción. Cada una se puede abrir y revisar por dentro, y su código es público."
                : "Tres aplicaciones full-stack, front y back construidos por mí. El código de las tres es público y se puede revisar; las demos desplegadas están fuera de servicio ahora mismo."}
            </p>
          </header>

          <div className="bay_stack">
            {PROJECTS.map((p) => (
              <ProjectArticle key={p.code} {...p} />
            ))}
          </div>
        </section>

        <section id="bitacora" className="section" aria-labelledby="bitacora_t">
          <header className="section_head">
            <p className="placard">Horas en mando</p>
            <h2 id="bitacora_t" className="section_title">
              Bitácora
            </h2>
            <p className="section_lead">
              Antes del software coordiné operaciones en hostelería. Es donde
              aprendí a sostener un servicio en marcha, con gente y plazos
              reales de por medio.
            </p>
          </header>

          <div className="log">
            <Experience
              code="BIT-01"
              role="Coordinador de banquetes y restaurante"
              place="Hacienda El Centenario"
            >
              Responsable de garantizar el éxito de los eventos según las
              solicitudes de los clientes, coordinando y supervisando equipos de
              entre 1 y 20 meseros, manteniendo una comunicación efectiva y
              constante con todas las áreas involucradas. Durante este periodo,
              también asumí funciones como coordinador de restaurante en Antigua
              Casona, Villa Tequila y la cafetería del centro cultural.
            </Experience>
            <Experience
              code="BIT-02"
              role="Recepcionista"
              place="Hotel Solar de las Ánimas"
            >
              Encargado de realizar procesos de check-in y check-out utilizando
              el sistema OPERA Full Service, así como de gestionar reservaciones.
              Brindé apoyo a distintas áreas del hotel, incluyendo el
              departamento de grupos. También desempeñé funciones de gerente
              auditor nocturno cubriendo vacaciones y días de descanso del
              titular.
            </Experience>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
