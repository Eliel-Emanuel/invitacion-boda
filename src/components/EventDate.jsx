/**
 * EventDate — mesa "Fecha y hora" del PSD.
 * Fecha, hora y cuenta regresiva (XX dias / XX horas / XX minutos).
 * Agrega el boton para guardar el evento en el calendario del invitado:
 * en iPhone abre la app Calendario; en Android, Google Calendar.
 */
import { eventConfig } from "../config/eventConfig";
import { useCountdown } from "../hooks/useCountdown";
import { primaryCalendarUrl, googleCalendarUrl, icsUrl } from "../utils/calendar";
import { isApple } from "../utils/device";
import { CalendarIcon } from "./Icons";
import "./EventDate.css";

const pad = (n) => String(n).padStart(2, "0");

export default function EventDate() {
  const { days, hours, minutes, finished } = useCountdown(eventConfig.fechaISO);
  const apple = isApple();

  const units = [
    { value: pad(days), label: days === 1 ? "día" : "días" },
    { value: pad(hours), label: hours === 1 ? "hora" : "horas" },
    { value: pad(minutes), label: minutes === 1 ? "minuto" : "minutos" },
  ];

  return (
    <section id="fecha" className="board date" aria-labelledby="date-title">
      <p className="t-script date__kicker reveal">Reservá este día</p>
      <h2 id="date-title" className="t-display date__day reveal">
        <span className="sr-only">Sábado </span>20 de febrero
        <br />
        de 2027
      </h2>
      <p className="date__time reveal">18:30 hs.</p>

      {finished ? (
        <p className="t-script-xl date__today">¡Hoy es el día!</p>
      ) : (
        <>
          <p className="sr-only">
            Faltan {days} días, {hours} horas y {minutes} minutos.
          </p>
          <dl className="countdown reveal" aria-hidden="true">
            {units.map((u) => (
              <div className="countdown__row" key={u.label}>
                <dt className="countdown__value">{u.value}</dt>
                <dd className="countdown__label">{u.label}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      <div className="date__actions reveal">
        <a
          className="btn"
          href={primaryCalendarUrl()}
          target={apple ? undefined : "_blank"}
          rel="noopener noreferrer"
        >
          <CalendarIcon />
          Agendar en mi calendario
        </a>
        <a
          className="link"
          href={apple ? googleCalendarUrl() : icsUrl}
          target={apple ? "_blank" : undefined}
          rel="noopener noreferrer"
          download={apple ? undefined : "boda-candela-eliel.ics"}
        >
          {apple ? "Prefiero Google Calendar" : "Otro calendario (Outlook, Apple)"}
        </a>
      </div>
    </section>
  );
}
