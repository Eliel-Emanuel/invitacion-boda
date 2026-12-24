/**
 * Itinerary — seccion "Itinerario" (sin mesa en el PSD).
 * Distribucion de la referencia "itinerario de boda": titulo caligrafico en
 * vertical a la izquierda y lista de horarios ("hora | momento").
 */
import { eventConfig } from "../config/eventConfig";
import "./Itinerary.css";

export default function Itinerary() {
  return (
    <section id="itinerario" className="board itinerary" aria-labelledby="itinerary-title">
      <div className="itinerary__layout reveal">
        <h2 id="itinerary-title" className="t-script-xl itinerary__title">
          Itinerario
        </h2>
        <ol className="t-body itinerary__list">
          {eventConfig.itinerario.map(({ hora, momento }) => (
            <li className="itinerary__item" key={hora}>
              <time className="itinerary__time" dateTime={hora}>
                {hora}
              </time>
              <span aria-hidden="true">|</span>
              <span>{momento}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
