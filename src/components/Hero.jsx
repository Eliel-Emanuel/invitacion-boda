/**
 * Hero — mesa "Hero" del PSD.
 * Fondo blanco y el logo "Candela & Eliel" centrado (719 x 417 px).
 */
import { eventConfig } from "../config/eventConfig";
import { Names } from "./Logo";
import { ArrowDown } from "./Icons";
import "./Hero.css";

export default function Hero() {
  const { novios } = eventConfig;
  return (
    <header id="inicio" className="board hero">
      <h1 className="hero__names">
        <Names className="hero__logo" />
        <span className="sr-only">
          {novios.primero} y {novios.segundo}. Invitación a nuestra boda, 20 de febrero de 2027.
        </span>
      </h1>

      <a href="#historia" className="hero__scroll" aria-label="Ver la invitación">
        <ArrowDown />
      </a>
    </header>
  );
}
