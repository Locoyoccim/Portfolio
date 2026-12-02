import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useForm } from "@formspree/react";
import { icons } from "../ui/icons";
import "./contact-form.css";

export interface ContactFormStrings {
  email: string;
  phone: string;
  business: string;
  optional: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  required: string;
  emailMissing: string;
  emailInvalid: string;
  messageMissing: string;
  success: string;
  failure: string;
  messageHint: string;
}

interface Props {
  formId: string;
  strings: ContactFormStrings;
  /** Labels the form; the visible heading lives in the page. */
  labelledBy: string;
}

type Field = "email" | "message";
type FieldErrors = Partial<Record<Field, string>>;

function Glyph({ name }: { name: keyof typeof icons }) {
  return (
    <svg className="cf-glyph" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={icons[name]} />
    </svg>
  );
}

/**
 * Ported from the v1 Footer form: same Formspree endpoint, a live region that
 * exists before it speaks, focus moved to the outcome, and a summary for
 * network failures that Formspree reports without a field.
 * New in v2: inline errors tied with aria-describedby, localized text instead of
 * Formspree's English field messages, and a honeypot.
 */
export default function ContactForm({ formId, strings: s, labelledBy }: Props) {
  const [state, submitToFormspree] = useForm(formId);
  const [errors, setErrors] = useState<FieldErrors>({});
  // Native validation stays on until the island hydrates, so the no-JS POST is checked too.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const uid = useId();
  const ids = {
    email: `${uid}-email`,
    phone: `${uid}-phone`,
    business: `${uid}-business`,
    message: `${uid}-message`,
    emailError: `${uid}-email-error`,
    messageHint: `${uid}-message-hint`,
    messageError: `${uid}-message-error`,
  };

  useEffect(() => {
    if (state.succeeded) statusRef.current?.focus();
  }, [state.succeeded]);

  // Field errors from the server are rare once the client validates; map any to our own text.
  const serverEmail = (state.errors?.getFieldErrors("email").length ?? 0) > 0;
  const serverMessage = (state.errors?.getFieldErrors("message").length ?? 0) > 0;
  const networkFailure = state.errors != null && !serverEmail && !serverMessage;

  useEffect(() => {
    if (serverEmail || serverMessage) {
      setErrors({
        email: serverEmail ? s.emailInvalid : undefined,
        message: serverMessage ? s.messageMissing : undefined,
      });
    }
    if (networkFailure) summaryRef.current?.focus();
  }, [serverEmail, serverMessage, networkFailure, s]);

  function validate(form: HTMLFormElement): FieldErrors {
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    const next: FieldErrors = {};
    if (email.validity.valueMissing) next.email = s.emailMissing;
    else if (email.validity.typeMismatch) next.email = s.emailInvalid;
    if (!message.value.trim()) next.message = s.messageMissing;
    return next;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    const next = validate(form);
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      e.preventDefault();
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    void submitToFormspree(e);
  }

  function clear(field: Field) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <form
      className="cf"
      // Works without JavaScript: a plain POST to the same endpoint.
      action={`https://formspree.io/f/${formId}`}
      method="POST"
      noValidate={hydrated}
      onSubmit={onSubmit}
      aria-labelledby={labelledBy}
    >
      {/* Mounted before it has anything to say: a live region injected at
          announcement time is unreliably announced, worst in VoiceOver. */}
      <p className="cf-status" role="status" ref={statusRef} tabIndex={-1}>
        {state.succeeded && (
          <>
            <Glyph name="check" />
            {s.success}
          </>
        )}
      </p>

      {!state.succeeded && (
        <div className="cf-fields">
          <div className="cf-field" data-invalid={errors.email ? "" : undefined}>
            <label htmlFor={ids.email}>
              {s.email} <span className="cf-required">({s.required})</span>
            </label>
            <input
              id={ids.email}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              required
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? ids.emailError : undefined}
              onChange={() => clear("email")}
            />
            {errors.email && (
              <p className="cf-error" id={ids.emailError}>
                <Glyph name="alert" />
                {errors.email}
              </p>
            )}
          </div>

          <div className="cf-row">
            <div className="cf-field">
              <label htmlFor={ids.phone}>
                {s.phone} <span className="cf-required">({s.optional})</span>
              </label>
              <input id={ids.phone} type="tel" name="phone" autoComplete="tel" inputMode="tel" />
            </div>
            <div className="cf-field">
              <label htmlFor={ids.business}>
                {s.business} <span className="cf-required">({s.optional})</span>
              </label>
              <input id={ids.business} type="text" name="business" autoComplete="organization" />
            </div>
          </div>

          <div className="cf-field" data-invalid={errors.message ? "" : undefined}>
            <label htmlFor={ids.message}>
              {s.message} <span className="cf-required">({s.required})</span>
            </label>
            {/* Visible guidance; the placeholder alone disappears as soon as someone types. */}
            <p className="cf-hint" id={ids.messageHint}>
              {s.messageHint}
            </p>
            <textarea
              id={ids.message}
              name="message"
              rows={5}
              placeholder={s.messagePlaceholder}
              required
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? `${ids.messageHint} ${ids.messageError}` : ids.messageHint}
              onChange={() => clear("message")}
            />
            {errors.message && (
              <p className="cf-error" id={ids.messageError}>
                <Glyph name="alert" />
                {errors.message}
              </p>
            )}
          </div>

          {/* Honeypot: Formspree drops submissions that fill _gotcha. */}
          <div className="cf-honeypot" aria-hidden="true">
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </div>

          <div>
            <button className="cf-submit" type="submit" disabled={state.submitting}>
              {state.submitting ? s.submitting : s.submit}
            </button>
          </div>
        </div>
      )}

      {networkFailure && (
        <p className="cf-summary" role="alert" ref={summaryRef} tabIndex={-1}>
          <Glyph name="alert" />
          {s.failure}
        </p>
      )}
    </form>
  );
}
