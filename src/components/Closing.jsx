/**
 * Closing — cierre de la invitacion (sin mesa en el PSD).
 * Repite la composicion de "Seccion 2" (foto B/N + epigrafe a la derecha)
 * y termina con el monograma CE, como "Queremos que seas parte".
 */
import { eventConfig } from "../config/eventConfig";
import Picture from "./Picture";
import { Monogram } from "./Logo";
import "./Story.css";
import "./Closing.css";

export default function Closing() {
  const { novios } = eventConfig;
  return (
    <footer id="cierre" className="board closing">
      <figure className="story__figure closing__figure reveal">
        <div className="frame">
          <Picture
            name="cierre"
            alt="Candela y Eliel abrazados frente a un edificio histórico"
            sizes="(min-width: 600px) 460px, 70vw"
          />
        </div>
        <figcaption className="t-caption story__caption">Nos vemos el 20 de febrero</figcaption>
      </figure>

      <Monogram className="welcome__mono closing__mono reveal" />
      <p className="sr-only">
        {novios.primero} y {novios.segundo}
      </p>
    </footer>
  );
}
