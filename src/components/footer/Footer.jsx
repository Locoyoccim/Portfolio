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

  return (
    <form id="contacto" onSubmit={handleSubmit}>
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
            Enviar
          </button>
        </div>
      )}
      <div className="carlos_mail">
        <p>carlos_360@outlook.es</p>
      </div>
    </form>
  );
}

export default Footer;
