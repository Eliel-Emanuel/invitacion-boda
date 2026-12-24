/**
 * Nav
 * Boton "Menú" fijo arriba a la derecha (visible en toda la pagina) que
 * abre un panel con todas las secciones: cualquier dato de la invitacion
 * queda a un toque de distancia.
 */
import { useEffect, useRef, useState } from "react";
import { Monogram } from "./Logo";
import "./Nav.css";

export const LINKS = [
  { href: "#fecha", label: "Fecha y hora" },
  { href: "#lugar", label: "Lugar" },
  { href: "#itinerario", label: "Itinerario" },
  { href: "#dress-code", label: "Dress code" },
  { href: "#confirmar", label: "Confirmar asistencia" },
  { href: "#regalos", label: "Regalos" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const button = useRef(null);
  const firstLink = useRef(null);

  // Bloquea el scroll del fondo, cierra con Escape y mueve el foco.
  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    if (open) firstLink.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // El boton cambia a crema cuando pasa sobre una seccion oscura.
  useEffect(() => {
    const dark = document.querySelectorAll(".board--bordo, .board--foto");
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setOnDark(visible.size > 0);
      },
      { rootMargin: "-20px 0px -92% 0px" } // franja superior donde esta el boton
    );
    dark.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <button
        ref={button}
        type="button"
        className={`nav-toggle ${onDark && !open ? "nav-toggle--light" : ""} ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav-toggle__icon" aria-hidden="true">
          <span />
          <span />
        </span>
        {open ? "Cerrar" : "Menú"}
      </button>

      <nav
        id="menu"
        className={`menu ${open ? "is-open" : ""}`}
        aria-label="Secciones de la invitación"
        hidden={!open}
      >
        <Monogram className="menu__mono" />
        <p className="t-script menu__title">Todo lo que necesitás saber</p>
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
    </>
  );
}
