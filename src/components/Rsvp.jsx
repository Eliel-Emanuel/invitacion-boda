/**
 * Rsvp
 * Formulario de confirmacion de asistencia.
 *
 * Campos: asistencia (si/no), nombre, apellido y, si asiste: cantidad
 * de personas, nombres de quienes acompanan y restricciones alimenticias.
 * Como una sola persona por familia recibe el enlace, el formulario
 * permite responder por todo el grupo.
 *
 * - Validacion al salir de cada campo y al enviar (utils/validators.js).
 * - Al fallar, el foco pasa al primer campo con error.
 * - El envio va a Google Sheets (services/rsvpService.js).
 * - Campo trampa "website" (oculto) para filtrar bots.
 */
import { useRef, useState } from "react";
import { eventConfig } from "../config/eventConfig";
import { sendRsvp } from "../services/rsvpService";
import {
  validateForm,
  validateNombre,
  validateRestricciones,
  validateAcompanantes,
} from "../utils/validators";
import Picture from "./Picture";
import "./Rsvp.css";

const INITIAL = {
  asistencia: "",
  nombre: "",
  apellido: "",
  personas: "1",
  acompanantes: "",
  restricciones: "",
  website: "", // campo trampa
};

// Validacion de un solo campo (se usa al salir del campo)
function validateField(name, values) {
  switch (name) {
    case "nombre":
      return validateNombre(values.nombre, "nombre");
    case "apellido":
      return validateNombre(values.apellido, "apellido");
    case "restricciones":
      return validateRestricciones(values.restricciones);
    case "acompanantes":
      return values.asistencia === "si"
        ? validateAcompanantes(values.acompanantes, Number(values.personas))
        : "";
    default:
      return "";
  }
}

export default function Rsvp() {
  const { confirmacion } = eventConfig;
  const formRef = useRef(null);
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [sent, setSent] = useState(null); // datos enviados, para el mensaje final

  const attending = values.asistencia === "si";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Si el campo tenia error, se vuelve a evaluar mientras se corrige
    if (errors[name]) {
      const next = validateField(name, { ...values, [name]: value });
      setErrors((er) => ({ ...er, [name]: next }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setErrors((er) => ({ ...er, [name]: validateField(name, values) }));
  };

  const focusFirstError = (errs) => {
    const order = ["asistencia", "nombre", "apellido", "acompanantes", "restricciones"];
    const first = order.find((k) => errs[k]);
    if (!first) return;
    const el = formRef.current.elements[first];
    (el?.length ? el[0] : el)?.focus(); // radios: primer elemento del grupo
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const errs = validateForm(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }

    setStatus("sending");
    const payload = {
      asistencia: attending ? "Sí" : "No",
      nombre: values.nombre.trim(),
      apellido: values.apellido.trim(),
      personas: attending ? Number(values.personas) : 0,
      acompanantes: attending ? values.acompanantes.trim() : "",
      restricciones: attending ? values.restricciones.trim() : "",
      website: values.website,
    };
    try {
      await sendRsvp(payload);
      setSent(payload);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setSent(null);
    setStatus("idle");
  };

  // Mensajes de error accesibles
  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const ErrorMsg = ({ name }) =>
    errors[name] ? (
      <p className="field__error" id={`${name}-error`} role="alert">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section id="confirmar" className="section rsvp">
      <div className="container rsvp__grid">
        <figure className="rsvp__photo">
          <Picture
            name="confirmar"
            alt="Los novios abrazados frente al edificio"
            sizes="(min-width: 900px) 38vw, 100vw"
            style={{ objectPosition: "50% 30%" }}
          />
        </figure>

        <div className="rsvp__body">
          <h2 className="title">Confirmar asistencia</h2>
          <hr className="rule" />

          {status === "done" ? (
            <div className="rsvp__done" role="status">
              <p className="rsvp__done-title">
                {sent.asistencia === "Sí"
                  ? `Gracias, ${sent.nombre}.`
                  : `Gracias por avisarnos, ${sent.nombre}.`}
              </p>
              <p>
                {sent.asistencia === "Sí"
                  ? "Recibimos tu confirmación. Nos vemos el 20 de febrero."
                  : "Recibimos tu respuesta. Lamentamos que no puedas acompañarnos."}
              </p>
              <button type="button" className="btn btn--ghost" onClick={reset}>
                Enviar otra respuesta
              </button>
            </div>
          ) : (
            <>
              <p className="rsvp__intro">
                Respondé desde acá en menos de un minuto. Con una respuesta por
                familia alcanza.
                {confirmacion.fechaLimite &&
                  ` Te pedimos hacerlo antes del ${confirmacion.fechaLimite}.`}
              </p>

              <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
                {/* Campo trampa: invisible para personas, los bots lo completan */}
                <div className="form__trap" aria-hidden="true">
                  <label>
                    No completar
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <fieldset className="field choice">
                  <legend>¿Vas a asistir?</legend>
                  <div className="choice__options">
                    <label className="choice__option">
                      <input
                        type="radio"
                        name="asistencia"
                        value="si"
                        checked={values.asistencia === "si"}
                        onChange={handleChange}
                        aria-describedby={errors.asistencia ? "asistencia-error" : undefined}
                      />
                      <span>Sí, asistiré</span>
                    </label>
                    <label className="choice__option">
                      <input
                        type="radio"
                        name="asistencia"
                        value="no"
                        checked={values.asistencia === "no"}
                        onChange={handleChange}
                      />
                      <span>No podré asistir</span>
                    </label>
                  </div>
                  <ErrorMsg name="asistencia" />
                </fieldset>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                      id="nombre"
                      type="text"
                      autoComplete="given-name"
                      maxLength={60}
                      {...fieldProps("nombre")}
                    />
                    <ErrorMsg name="nombre" />
                  </div>
                  <div className="field">
                    <label htmlFor="apellido">Apellido</label>
                    <input
                      id="apellido"
                      type="text"
                      autoComplete="family-name"
                      maxLength={60}
                      {...fieldProps("apellido")}
                    />
                    <ErrorMsg name="apellido" />
                  </div>
                </div>

                {attending && (
                  <>
                    <div className="field">
                      <label htmlFor="personas">
                        Cantidad de personas, incluyéndote
                      </label>
                      <select
                        id="personas"
                        name="personas"
                        value={values.personas}
                        onChange={handleChange}
                      >
                        {Array.from({ length: confirmacion.maxPersonas }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </select>
                    </div>

                    {Number(values.personas) > 1 && (
                      <div className="field">
                        <label htmlFor="acompanantes">Nombre y apellido de quienes te acompañan</label>
                        <textarea
                          id="acompanantes"
                          rows={3}
                          maxLength={400}
                          {...fieldProps("acompanantes")}
                        />
                        <ErrorMsg name="acompanantes" />
                      </div>
                    )}

                    <div className="field">
                      <label htmlFor="restricciones">
                        Restricciones alimenticias <span className="field__opt">(opcional)</span>
                      </label>
                      <textarea
                        id="restricciones"
                        rows={3}
                        maxLength={300}
                        {...fieldProps("restricciones")}
                      />
                      <p className="field__hint">
                        Indicá a quién corresponde cada una si respondés por más de una persona.
                      </p>
                      <ErrorMsg name="restricciones" />
                    </div>
                  </>
                )}

                {status === "error" && (
                  <p className="form__error" role="alert">
                    No pudimos enviar tu respuesta. Revisá tu conexión e intentá de nuevo.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--forest form__submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Enviando…" : "Enviar confirmación"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
