/**
 * Venue
 * Lugar del evento: direccion, mapa incrustado y botones para abrir el
 * destino en Google Maps o Apple Maps. En dispositivos Apple se destaca
 * Apple Maps; en el resto, Google Maps.
 */
import { eventConfig } from "../config/eventConfig";
import { googleMapsUrl, appleMapsUrl, mapEmbedUrl, isAppleDevice } from "../utils/maps";
import Picture from "./Picture";
import "./Venue.css";

export default function Venue() {
  const { lugar } = eventConfig;
  const apple = isAppleDevice();

  const google = (
    <a
      key="g"
      className={`btn ${apple ? "btn--ghost" : ""}`}
      href={googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Abrir en Google Maps
    </a>
  );
  const appleBtn = (
    <a
      key="a"
      className={`btn ${apple ? "" : "btn--ghost"}`}
      href={appleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Abrir en Apple Maps
    </a>
  );

  return (
    <section id="lugar" className="section venue">
      <div className="container venue__grid">
        <figure className="venue__photo">
          <Picture
            name="lugar"
            alt="Los novios junto a la balaustrada frente al río"
            sizes="(min-width: 900px) 50vw, 100vw"
          />
        </figure>

        <div className="venue__body">
          <h2 className="title">Lugar</h2>
          <hr className="rule" />
          <p className="venue__name">{lugar.nombre}</p>
          <p>
            {lugar.direccion}
            <br />
            {lugar.localidad}
          </p>
          <div className="btn-row venue__actions">
            {apple ? [appleBtn, google] : [google, appleBtn]}
          </div>
        </div>

        <div className="venue__map">
          <iframe
            title={`Mapa de ${lugar.nombre}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
