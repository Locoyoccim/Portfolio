import { useForm, ValidationError } from "@formspree/react";
import React from "react";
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

  // Formspree reports connection and server failures as form-level errors; without
  // this the button just re-enables and the sender assumes the message went through.
  const matchedFieldErrors =
    (state.errors?.getFieldErrors("email").length ?? 0) +
    (state.errors?.getFieldErrors("message").length ?? 0);
  const showErrorSummary = state.errors != null && matchedFieldErrors === 0;

  return (
    <form id="contacto" onSubmit={handleSubmit} aria-labelledby="contacto_titulo">
      <h2 id="contacto_titulo" className="sub_tittles form_title">
        CONTÁCTAME
      </h2>
      {state.succeeded ? (
        <p className="form_success" role="status">
          ¡Gracias! Tu mensaje fue enviado correctamente.
        </p>
      ) : (
        <div className="input_container">
          <div className="email_input">
            <label className="field_label" htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              onInvalid={handleInvalidEmail}
              onChange={clearCustomValidity}
            />
          </div>
          <ValidationError
            className="form_error"
            prefix="Email"
            field="email"
            errors={state.errors}
          />
          <div className="email_input">
            <label className="field_label" htmlFor="message">Mensaje:</label>
            <textarea
              id="message"
              name="message"
              placeholder="Escríbeme..."
              required
              onInvalid={handleInvalidMessage}
              onChange={clearCustomValidity}
            />
          </div>
          <ValidationError
            className="form_error"
            prefix="Message"
            field="message"
            errors={state.errors}
          />
          <button className="btn" type="submit" disabled={state.submitting}>
            {state.submitting ? "Enviando…" : "Enviar"}
          </button>
        </div>
      )}
      {showErrorSummary && (
        <p className="form_error_summary" role="alert">
          No pude enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo, o
          escríbeme directo a carlos_360@outlook.es.
        </p>
      )}
      <div className="carlos_mail">
        <p>carlos_360@outlook.es</p>
      </div>
    </form>
  );
}

export default Footer;
