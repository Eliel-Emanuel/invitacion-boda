/**
 * Venue — seccion "Lugar" (no tiene mesa propia en el PSD).
 * Se arma con el lenguaje de "Fecha y hora" (antetitulo Italianno +
 * titulo Athelas Bold Italic) y la foto B/N enmarcada de "Seccion 2".
 * El boton, la foto y la direccion abren la app de mapas del invitado.
 */
import { eventConfig } from "../config/eventConfig";
import { primaryMapUrl, googleMapsUrl } from "../utils/maps";
import { isApple } from "../utils/device";
import Picture from "./Picture";
import { PinIcon } from "./Icons";
import "./Venue.css";

export default function Venue() {
  const { lugar } = eventConfig;
  const mapUrl = primaryMapUrl();
  const apple = isApple();

  return (
    <section id="lugar" className="board venue" aria-labelledby="venue-title">
      <p className="t-script venue__kicker reveal">Te esperamos en</p>
      <h2 id="venue-title" className="t-display venue__name reveal">
        Rodizio
        <br />
        Campo Luján
      </h2>

      <a
        className="frame venue__photo reveal"
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir ${lugar.nombre} en el mapa`}
      >
        <Picture
          name="lugar"
          alt=""
          sizes="(min-width: 600px) 360px, 60vw"
        />
      </a>

      <address className="t-body venue__address reveal">
        {lugar.direccion}
        <br />
        {lugar.localidad}
      </address>

      <div className="venue__actions reveal">
        <a className="btn" href={mapUrl} target="_blank" rel="noopener noreferrer">
          <PinIcon />
          Cómo llegar
        </a>
        {apple && (
          <a className="link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
            Prefiero Google Maps
          </a>
        )}
      </div>
    </section>
  );
}
