/**
 * Hero
 * Primera pantalla: foto a sangre completa, nombres, fecha, lugar y la
 * accion principal (confirmar asistencia). Usa una foto vertical en
 * celulares y una horizontal en pantallas anchas (direccion de arte).
 */
import { eventConfig } from "../config/eventConfig";
import { srcSetOf, fallbackSrc } from "../config/photos";
import "./Hero.css";

export default function Hero() {
  const { novios, lugar } = eventConfig;

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <picture className="hero__picture">
        <source
          media="(min-width: 900px)"
          srcSet={srcSetOf("hero-d")}
          sizes="100vw"
        />
        <img
          className="hero__img"
          src={fallbackSrc("hero-m")}
          srcSet={srcSetOf("hero-m")}
          sizes="100vw"
          width="800"
          height="1200"
          alt="Los novios abrazados frente al río"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <h1 id="hero-title" className="hero__names">
          <span>{novios.primero}</span>
          <span className="hero__amp" aria-hidden="true">
            &amp;
          </span>
          <span className="sr-only"> y </span>
          <span>{novios.segundo}</span>
        </h1>

        <p className="hero__date">20 de febrero de 2027</p>
        <p className="hero__place">
          {lugar.nombre}, Luján
        </p>

        <div className="btn-row hero__actions">
          <a className="btn btn--sand" href="#confirmar">
            Confirmar asistencia
          </a>
          <a className="btn btn--sand-ghost" href="#fecha">
            Ver detalles
          </a>
        </div>
      </div>
    </section>
  );
}
