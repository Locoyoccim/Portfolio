import React from "react";
import "/src/components/ProjectArticle/projectArticle.css";
import { GithubIcon, LinkIcon } from "../icons/Icons.jsx";

function ProjectArticle({
  imgProject,
  projectName,
  description,
  githubLink,
  webLink,
  skills = [],
  direction,
}) {
  return (
    <>
      {/* direction, "reverse", especifica el sentido que tomara el contenido e la tarjeta */}
      <article
        className={`article_container ${direction || ""}`.trim()}
      >
        <div className="project_preview_img">
          <img
            src={imgProject}
            alt={`Vista previa del proyecto ${projectName}`}
            loading="lazy"
          />
        </div>
        <div className="project_details">
          <h3 className="project_title">{projectName}</h3>
          <p className="project_description">{description}</p>
          <div className="skills_links_container">
            <div className="skills">
              {skills.map(({ img, name }) => (
                <img key={name} src={img} alt={name} loading="lazy" />
              ))}
            </div>
          </div>
          <div className="links">
            <a
              href={githubLink}
              target="_blank"
              aria-label={`Ver el código de ${projectName} en GitHub`}
            >
              <GithubIcon />
            </a>
            <a
              href={webLink}
              target="_blank"
              aria-label={`Ver ${projectName} en vivo`}
            >
              <LinkIcon />
            </a>
          </div>
        </div>
      </article>
    </>
  );
}

export default ProjectArticle;
