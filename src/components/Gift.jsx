/**
 * Gift
 * Seccion de regalo. Texto cuidado: informa para que sirve el aporte
 * (la luna de miel), aclara que es opcional y ofrece un boton que copia
 * el alias bancario al portapapeles.
 */
import { useEffect, useRef, useState } from "react";
import { eventConfig } from "../config/eventConfig";
import { copyToClipboard } from "../utils/clipboard";
import Picture from "./Picture";
import "./Gift.css";

export default function Gift() {
  const { alias, titular } = eventConfig.regalo;
  const [state, setState] = useState("idle"); // idle | copied | failed
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(alias);
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 3500);
  };

  return (
    <section id="regalo" className="section on-dark gift">
      <div className="container gift__grid">
        <figure className="gift__photo">
          <Picture
            name="regalo"
            alt="Los novios abrazados frente al río"
            sizes="(min-width: 900px) 50vw, 100vw"
            style={{ objectPosition: "62% 50%" }}
          />
        </figure>

        <div className="gift__body">
          <h2 className="title">Luna de miel</h2>
          <hr className="rule" />
          <p>
            Estamos armando nuestra casa y también nuestra luna de miel. Si
            querés ayudarnos a que el viaje sea posible, podés hacer un aporte
            por transferencia. Es una opción, nunca una obligación, y cualquier
            monto nos suma.
          </p>
          <p className="gift__thanks">Gracias por pensar en nosotros.</p>

          <div className="gift__box">
            <p className="gift__label">Alias</p>
            <p className="gift__alias" id="alias-value">
              {alias}
            </p>
            {titular && <p className="gift__holder">{titular}</p>}
            <button
              type="button"
              className="btn btn--sand"
              onClick={handleCopy}
              aria-describedby="alias-value"
            >
              Copiar alias
            </button>
            <p className="gift__feedback" role="status" aria-live="polite">
              {state === "copied" && "Alias copiado."}
              {state === "failed" && "No pudimos copiarlo. Mantené presionado el alias para copiarlo."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
