/**
 * EventDate
 * Fecha, hora y cuenta regresiva. Incluye los botones para agregar el
 * evento al calendario (archivo .ics y Google Calendar).
 * Fondo verde para marcar el dato mas importante de la pagina.
 */
import { eventConfig } from "../config/eventConfig";
import { useCountdown } from "../hooks/useCountdown";
import { downloadIcs, googleCalendarUrl } from "../utils/calendar";
import Picture from "./Picture";
import "./EventDate.css";

const pad = (n) => String(n).padStart(2, "0");

export default function EventDate() {
  const { days, hours, minutes, seconds, finished } = useCountdown(
    eventConfig.fechaISO
  );

  const units = [
    { value: days, label: days === 1 ? "día" : "días" },
    { value: pad(hours), label: "horas" },
    { value: pad(minutes), label: "minutos" },
    { value: pad(seconds), label: "segundos" },
  ];

  return (
    <section id="fecha" className="section on-dark date">
      <div className="container date__grid">
        <div className="date__body">
          <h2 className="title">Fecha y hora</h2>
          <hr className="rule" />
          <p className="date__when">{eventConfig.fechaLarga}</p>
          <p className="date__time">{eventConfig.horaTexto}</p>

          {finished ? (
            <p className="date__today">Hoy es el día.</p>
          ) : (
            <>
              {/* Texto estable para lectores de pantalla (la cuenta visual cambia cada segundo) */}
              <p className="sr-only">
                Faltan {days} {days === 1 ? "día" : "días"} para la boda.
              </p>
              <div className="countdown" role="timer" aria-hidden="true">
                {units.map((u) => (
                  <div className="countdown__cell" key={u.label}>
                    <span className="countdown__value">{u.value}</span>
                    <span className="countdown__label">{u.label}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="btn-row date__actions">
            <button type="button" className="btn btn--sand" onClick={downloadIcs}>
              Agregar al calendario
            </button>
            <a
              className="btn btn--sand-ghost"
              href={googleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Calendar
            </a>
          </div>
        </div>

        <figure className="date__photo">
          <Picture
            name="fecha"
            alt="Los novios abrazados junto al río"
            sizes="(min-width: 900px) 45vw, 100vw"
            style={{ objectPosition: "72% 50%" }}
          />
        </figure>
      </div>
    </section>
  );
}
