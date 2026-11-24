/**
 * Header
 * Encabezado fijo y siempre visible: boton de menu a la izquierda,
 * logo centrado y acceso directo a "Confirmar" a la derecha.
 * El menu se abre como panel a pantalla completa con las secciones.
 */
import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo/logo.png";
import "./Header.css";

const LINKS = [
  { href: "#bienvenida", label: "Bienvenida" },
  { href: "#fecha", label: "Fecha y hora" },
  { href: "#lugar", label: "Lugar" },
  { href: "#vestimenta", label: "Vestimenta" },
  { href: "#confirmar", label: "Confirmar asistencia" },
  { href: "#regalo", label: "Regalo" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const firstLink = useRef(null);
  const menuButton = useRef(null);

  // Bloquea el scroll del fondo, cierra con Escape y mueve el foco al abrir.
  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    if (open) firstLink.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    };
  }, [open]);

  return (
    <header className="header">
      <div className="header__bar">
        <button
          ref={menuButton}
          type="button"
          className="header__action header__action--left"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>

        <a href="#inicio" className="header__logo" aria-label="Ir al inicio">
          <img src={logo} alt="" width="86" height="90" />
        </a>

        <a href="#confirmar" className="header__action header__action--right">
          Confirmar
        </a>
      </div>

      <nav
        id="menu"
        className={`menu ${open ? "is-open" : ""}`}
        aria-label="Secciones de la invitación"
        hidden={!open}
      >
        <ul className="menu__list">
          {LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                ref={i === 0 ? firstLink : null}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
