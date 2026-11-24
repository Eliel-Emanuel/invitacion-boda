/**
 * DressCode
 * Codigo de vestimenta. Una palabra grande, una indicacion concreta y
 * dos fotos que muestran la estetica del evento.
 */
import Picture from "./Picture";
import "./DressCode.css";

export default function DressCode() {
  return (
    <section id="vestimenta" className="section dress">
      <div className="container dress__grid">
        <div className="dress__body">
          <h2 className="title">Vestimenta</h2>
          <hr className="rule" />
          <p className="dress__word">Elegante</p>
          <p>
            Trajes oscuros y vestidos largos o de cóctel. Te pedimos evitar el
            blanco y los tonos marfil.
          </p>
        </div>

        <figure className="dress__a">
          <Picture
            name="vestimenta"
            alt="Los novios bailando en la galería"
            sizes="(min-width: 900px) 28vw, 45vw"
          />
        </figure>
        <figure className="dress__b">
          <Picture
            name="detalle"
            alt="Retrato de los novios frente a la arquitectura del lugar"
            sizes="(min-width: 900px) 24vw, 45vw"
          />
        </figure>
      </div>
    </section>
  );
}
