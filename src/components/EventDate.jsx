/**
 * EventDate — mesa "Fecha y hora" del PSD.
 * Fecha, hora y cuenta regresiva (XX dias / XX horas / XX minutos /
 * XX segundos) sobre una foto B/N oscurecida de la galeria.
 * Agrega un boton para guardar el evento en la app de calendario
 * predeterminada del invitado (ver utils/calendar.js).
 */
import { eventConfig } from "../config/eventConfig";
import { useCountdown } from "../hooks/useCountdown";
import { srcSetOf, fallbackSrc } from "../config/photos";
import { calendarLinkProps } from "../utils/calendar";
import { CalendarIcon } from "./Icons";
import "./EventDate.css";

const pad = (n) => String(n).padStart(2, "0");

export default function EventDate() {
  const { days, hours, minutes, seconds, finished } = useCountdown(eventConfig.fechaISO);

  const units = [
    { value: pad(days), label: days === 1 ? "día" : "días" },
    { value: pad(hours), label: hours === 1 ? "hora" : "horas" },
    { value: pad(minutes), label: minutes === 1 ? "minuto" : "minutos" },
    { value: pad(seconds), label: seconds === 1 ? "segundo" : "segundos" },
  ];

  return (
    <section id="fecha" className="board board--foto date" aria-labelledby="date-title">
      {/* Fondo decorativo: recorte vertical en celulares, horizontal en pantallas anchas */}
      <picture className="date__bg" aria-hidden="true">
        <source media="(min-aspect-ratio: 4/5)" srcSet={srcSetOf("contador-ancho")} sizes="100vw" />
        <img
          src={fallbackSrc("contador")}
          srcSet={srcSetOf("contador")}
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </picture>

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
        <a className="btn" {...calendarLinkProps()}>
          <CalendarIcon />
          Agendar en mi calendario
        </a>
      </div>
    </section>
  );
}
