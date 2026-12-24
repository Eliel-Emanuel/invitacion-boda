/**
 * Rsvp
 * Formulario de confirmacion de asistencia.
 *
 * Campos: asistencia (si/no), nombre, apellido y, si asiste: cantidad
 * de personas, nombres de quienes acompanan y si hay restricciones
 * alimenticias (al responder "Si" se pide el detalle por escrito).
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
import { SendIcon } from "./Icons";
import "./Rsvp.css";

const INITIAL = {
  asistencia: "",
  nombre: "",
  apellido: "",
  personas: "1",
  acompanantes: "",
  tieneRestricciones: "",
  restricciones: "",
  website: "", // campo trampa
};

// Identifica una confirmacion: se repite en los reintentos para que la planilla
// no la guarde dos veces si se corto la conexion despues de guardar.
const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

// Validacion de un solo campo (se usa al salir del campo)
function validateField(name, values) {
  switch (name) {
    case "nombre":
      return validateNombre(values.nombre, "nombre");
    case "apellido":
      return validateNombre(values.apellido, "apellido");
    case "restricciones":
      return validateRestricciones(values.restricciones, values.tieneRestricciones);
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
  const lastTry = useRef({ id: "", data: "" });
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [sent, setSent] = useState(null); // datos enviados, para el mensaje final

  const attending = values.asistencia === "si";
  const hasRestrictions = attending && values.tieneRestricciones === "si";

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
    const order = [
      "asistencia",
      "nombre",
      "apellido",
      "acompanantes",
      "tieneRestricciones",
      "restricciones",
    ];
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
      tieneRestricciones: attending ? (hasRestrictions ? "Sí" : "No") : "",
      restricciones: hasRestrictions ? values.restricciones.trim() : "",
      website: values.website,
    };
    // Mismos datos = reintento (mismo id); si algo cambio, es otra confirmacion.
    const data = JSON.stringify(payload);
    if (lastTry.current.data !== data) lastTry.current = { id: newId(), data };
    try {
      await sendRsvp({ ...payload, id: lastTry.current.id });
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
    lastTry.current = { id: "", data: "" };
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
    <section id="confirmar" className="board rsvp" aria-labelledby="rsvp-title">
      <h2 id="rsvp-title" className="t-script-xl rsvp__title reveal">
        Confirmá tu
        <br />
        asistencia
      </h2>

      <div className="rsvp__body">
        {status === "done" ? (
          <div className="rsvp__done" role="status">
            <p className="t-display rsvp__done-title">
              {sent.asistencia === "Sí" ? `¡Gracias, ${sent.nombre}!` : `Gracias, ${sent.nombre}`}
            </p>
            <p className="t-body">
              {sent.asistencia === "Sí"
                ? "Recibimos tu confirmación. Nos vemos el 20 de febrero."
                : "Recibimos tu respuesta. Lamentamos que no puedas acompañarnos."}
            </p>
            <button type="button" className="btn btn--outline" onClick={reset}>
              Enviar otra respuesta
            </button>
          </div>
        ) : (
          <>
            <p className="t-body rsvp__intro reveal">
              Respondé desde acá en menos de un minuto. Con una respuesta por familia alcanza.
              {confirmacion.fechaLimite &&
                ` Te pedimos hacerlo antes del ${confirmacion.fechaLimite}.`}
            </p>

            <form ref={formRef} className="form reveal" onSubmit={handleSubmit} noValidate>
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

              {attending && (
                <>
                  <div className="field">
                    <label htmlFor="personas">¿Cuántas personas son, contándote?</label>
                    <select
                      id="personas"
                      name="personas"
                      value={values.personas}
                      onChange={handleChange}
                    >
                      {Array.from({ length: confirmacion.maxPersonas }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {i === 0 ? "persona" : "personas"}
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

                  <fieldset className="field choice">
                    <legend>¿Hay alguna restricción alimenticia?</legend>
                    <div className="choice__options">
                      <label className="choice__option">
                        <input
                          type="radio"
                          name="tieneRestricciones"
                          value="si"
                          checked={values.tieneRestricciones === "si"}
                          onChange={handleChange}
                          aria-describedby={
                            errors.tieneRestricciones ? "tieneRestricciones-error" : undefined
                          }
                        />
                        <span>Sí</span>
                      </label>
                      <label className="choice__option">
                        <input
                          type="radio"
                          name="tieneRestricciones"
                          value="no"
                          checked={values.tieneRestricciones === "no"}
                          onChange={handleChange}
                        />
                        <span>No</span>
                      </label>
                    </div>
                    <ErrorMsg name="tieneRestricciones" />
                  </fieldset>

                  {hasRestrictions && (
                    <div className="field">
                      <label htmlFor="restricciones">Contanos cuáles y de quién</label>
                      <textarea
                        id="restricciones"
                        rows={2}
                        maxLength={300}
                        placeholder="Ej.: vegetariano, celíaco"
                        {...fieldProps("restricciones")}
                      />
                      <ErrorMsg name="restricciones" />
                    </div>
                  )}
                </>
              )}

              {status === "error" && (
                <p className="form__error" role="alert">
                  No pudimos enviar tu respuesta. Revisá tu conexión e intentá de nuevo.
                </p>
              )}

              <button type="submit" className="btn form__submit" disabled={status === "sending"}>
                {status === "sending" ? "Enviando…" : "Enviar confirmación"}
                {status !== "sending" && <SendIcon />}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
