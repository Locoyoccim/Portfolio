import "/src/components/experience/Experience.css";

function Experience({ code, role, place, children }) {
  return (
    <article className="log_entry">
      <p className="log_code placard">{code}</p>
      <div className="log_body">
        <h3 className="log_role">{role}</h3>
        <p className="log_place">{place}</p>
        <p className="log_note">{children}</p>
      </div>
    </article>
  );
}

export default Experience;
