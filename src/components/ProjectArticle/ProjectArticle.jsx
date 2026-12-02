import "/src/components/ProjectArticle/projectArticle.css";
import { GithubIcon, LinkIcon } from "../icons/Icons.jsx";

function ProjectArticle({
  imgProject,
  projectName,
  code,
  description,
  githubLink,
  webLink,
  skills = [],
  status,
  direction,
}) {
  const isLive = status === "live";
  return (
    <article className={`bay ${direction || ""}`.trim()}>
      <div className="bay_view">
        <img
          src={imgProject}
          alt={`Vista previa de ${projectName}`}
          loading="lazy"
          width="1200"
          height="750"
        />
        <span className="bay_code placard-plate">{code}</span>
      </div>

      <div className="bay_details">
        <div className="bay_head">
          <h3 className="bay_title">{projectName}</h3>
          <p className={`lamp ${isLive ? "" : "lamp--offline"}`.trim()}>
            <span className="lamp_light" aria-hidden="true" />
            {isLive ? "En línea" : "Demo fuera de servicio"}
          </p>
        </div>

        <p className="bay_description">{description}</p>

        <dl className="readout bay_readout">
          <div>
            <dt>Stack</dt>
            <dd>{skills.join(" · ")}</dd>
          </div>
          {!githubLink && (
            <div>
              <dt>Código</dt>
              <dd>No disponible públicamente</dd>
            </div>
          )}
        </dl>

        <div className="bay_actions">
          {isLive && (
            <a
              className="btn btn--primary"
              href={webLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir ${projectName} en vivo`}
            >
              <LinkIcon />
              Ver en vivo
            </a>
          )}
          {githubLink && (
            <a
              className={`btn ${isLive ? "btn--secondary" : "btn--primary"}`}
              href={githubLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ver el código de ${projectName} en GitHub`}
            >
              <GithubIcon />
              Código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectArticle;
