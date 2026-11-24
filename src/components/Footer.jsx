/**
 * Footer
 * Cierre de la invitacion: foto panoramica, despedida breve y logo.
 */
import { eventConfig } from "../config/eventConfig";
import logo from "../assets/logo/logo.png";
import Picture from "./Picture";
import "./Footer.css";

export default function Footer() {
  const { novios } = eventConfig;
  return (
    <footer className="footer">
      <div className="footer__photo">
        <Picture
          name="cierre"
          alt="Los novios de pie junto a la balaustrada y el río"
          sizes="100vw"
          style={{ objectPosition: "62% 45%" }}
        />
      </div>
      <div className="footer__body">
        <img src={logo} alt="" width="86" height="90" className="footer__logo" />
        <p className="footer__bye">Nos vemos el 20 de febrero.</p>
        <p className="footer__names">
          {novios.primero} y {novios.segundo}
        </p>
      </div>
    </footer>
  );
}
