import { useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import "/src/components/footer/footer.css";

const handleInvalidEmail = (e) => {
  const field = e.target;
  if (field.validity.valueMissing) {
    field.setCustomValidity("Escribe tu correo para que pueda responderte.");
  } else if (field.validity.typeMismatch) {
    field.setCustomValidity(
      "Ese correo no parece válido. Revisa el formato, por ejemplo: nombre@dominio.com"
    );
  }
};

const handleInvalidMessage = (e) => {
  e.target.setCustomValidity("Escribe un mensaje antes de enviarlo.");
};

const clearCustomValidity = (e) => e.target.setCustomValidity("");

function Footer() {
  const [state, handleSubmit] = useForm("xpzveawr");
  const successRef = useRef(null);

  // The submit button unmounts on success, so focus would otherwise land nowhere
  useEffect(() => {
    if (state.succeeded) successRef.current?.focus();
  }, [state.succeeded]);

  // Formspree reports connection and server failures as form-level errors; without
  // this the button just re-enables and the sender assumes the message went through.
  const matchedFieldErrors =
    (state.errors?.getFieldErrors("email").length ?? 0) +
    (state.errors?.getFieldErrors("message").length ?? 0);
  const showErrorSummary = state.errors != null && matchedFieldErrors === 0;

  return (
    <footer className="dispatch">
      <div className="dispatch_inner">
        <div className="dispatch_intro">
          <h2 className="placard">Frecuencia abierta</h2>
          <p className="dispatch_lead">
            Escríbeme y te respondo. Si prefieres el canal directo, el correo y
            el teléfono están arriba.
          </p>
          <dl className="readout">
            <div>
              <dt>Correo</dt>
              <dd>
                <a href="mailto:carlos_360@outlook.es">carlos_360@outlook.es</a>
              </dd>
            </div>
            <div>
              <dt>Ubicación</dt>
              <dd>Tequila, Jalisco, México</dd>
            </div>
          </dl>
        </div>

        <form id="contacto" onSubmit={handleSubmit} aria-labelledby="contacto_titulo">
          <h2 id="contacto_titulo" className="placard form_title">
            Nota de contacto
          </h2>

          {/* Mounted before it has anything to say: a live region injected at
              announcement time is unreliably announced, worst in VoiceOver. */}
          <p className="form_success" role="status" aria-live="polite" ref={successRef} tabIndex={-1}>
            {state.succeeded && (
              <>
                <span className="lamp_light" aria-hidden="true" />
                Mensaje recibido. Te respondo en cuanto lo lea.
              </>
            )}
          </p>

          {state.succeeded ? null : (
            <div className="field_stack">
              <div className="field">
                <label className="field_label" htmlFor="email">
                  Tu correo
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  onInvalid={handleInvalidEmail}
                  onChange={clearCustomValidity}
                />
                <ValidationError
                  className="form_error"
                  prefix="Correo:"
                  field="email"
                  errors={state.errors}
                />
              </div>

              <div className="field">
                <label className="field_label" htmlFor="message">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Cuéntame qué necesitas…"
                  required
                  onInvalid={handleInvalidMessage}
                  onChange={clearCustomValidity}
                />
                <ValidationError
                  className="form_error"
                  prefix="Mensaje:"
                  field="message"
                  errors={state.errors}
                />
              </div>

              <button className="btn btn--primary" type="submit" disabled={state.submitting}>
                <span className="btn_dot" aria-hidden="true" />
                {state.submitting ? "Enviando…" : "Enviar"}
              </button>
            </div>
          )}

          {showErrorSummary && (
            <p className="form_error_summary" role="alert">
              No pude enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo,
              o escríbeme directo a carlos_360@outlook.es.
            </p>
          )}
        </form>
      </div>

      <p className="dispatch_foot">
        Carlos Antonio Hernández Robles · Tequila, Jalisco, México
      </p>
    </footer>
  );
}

export default Footer;
