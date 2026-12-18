/**
 * Story — mesa "Seccion 2" del PSD.
 * Foto en blanco y negro (866 x 1300 px) con epigrafe alineado a la derecha.
 */
import Picture from "./Picture";
import "./Story.css";

export default function Story() {
  return (
    <section id="historia" className="board story" aria-label="El inicio de una nueva etapa">
      <figure className="story__figure reveal">
        <div className="frame">
          <Picture
            name="etapa"
            alt="Candela y Eliel abrazados bajo una araña antigua"
            sizes="(min-width: 600px) 540px, 80vw"
          />
        </div>
        <figcaption className="t-caption story__caption">El inicio de una nueva etapa</figcaption>
      </figure>
    </section>
  );
}
