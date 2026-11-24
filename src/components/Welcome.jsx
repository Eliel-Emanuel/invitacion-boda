/**
 * Welcome
 * Bienvenida breve. Explica en una frase que encontrara el invitado en
 * la pagina, para orientarlo desde el primer contacto. Dos fotos
 * verticales en grilla asimetrica (estilo editorial).
 */
import Picture from "./Picture";
import "./Welcome.css";

export default function Welcome() {
  return (
    <section id="bienvenida" className="section welcome">
      <div className="container welcome__grid">
        <div className="welcome__text">
          <h2 className="title">Queremos que seas parte</h2>
          <hr className="rule" />
          <p>
            Vamos a casarnos y nos gustaría que estés con nosotros. Acá vas a
            encontrar cuándo y dónde será, cómo vestirse y cómo confirmar tu
            lugar.
          </p>
        </div>

        <figure className="welcome__main">
          <Picture
            name="bienvenida"
            alt="Los novios abrazados bajo las columnas de una galería"
            sizes="(min-width: 900px) 40vw, 90vw"
          />
        </figure>

        <figure className="welcome__side">
          <Picture
            name="paseo"
            alt="Los novios caminando de la mano por un jardín"
            sizes="(min-width: 900px) 24vw, 45vw"
          />
        </figure>
      </div>
    </section>
  );
}
