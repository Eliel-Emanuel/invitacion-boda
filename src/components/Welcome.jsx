/**
 * Welcome — mesa "Queremos que seas parte" del PSD.
 * Titulo Italianno, texto Athelas Italic y monograma CE.
 */
import { Monogram } from "./Logo";
import "./Welcome.css";

export default function Welcome() {
  return (
    <section id="bienvenida" className="board welcome" aria-labelledby="welcome-title">
      <h2 id="welcome-title" className="t-script-xl welcome__title reveal">
        Queremos que
        <br />
        seas parte
      </h2>
      <p className="t-body welcome__text reveal">
        Vamos a casarnos y nos gustaría que estés con nosotros. Acá vas a encontrar cuándo y
        dónde será, cómo vestirse y cómo confirmar tu lugar.
      </p>
      <Monogram className="welcome__mono reveal" />
    </section>
  );
}
