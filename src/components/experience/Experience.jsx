import React from "react";
import "/src/components/experience/Experience.css";

function Experience({ job, children }) {
  return (
    <>
      <article
        className="experience"
        data-aos="zoom-in"
        data-aos-duration="2000"
        data-aos-delay="200"
        data-aos-once="true"
      >
        <h3>{job}</h3>
        <p>{children}</p>
      </article>
    </>
  );
}

export default Experience;
