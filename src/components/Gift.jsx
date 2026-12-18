/**
 * Gift — seccion "Regalos" (sin mesa en el PSD).
 * Replica la composicion de "Dress code": fondo bordo, foto color y
 * titulos crema superpuestos a la foto. Debajo, alias y CBU con botones
 * para copiarlos en un toque.
 */
import { useEffect, useRef, useState } from "react";
import { eventConfig } from "../config/eventConfig";
import { copyToClipboard } from "../utils/clipboard";
import Picture from "./Picture";
import { CopyIcon, CheckIcon } from "./Icons";
import "./DressCode.css";
import "./Gift.css";

function CopyRow({ label, value }) {
  const [state, setState] = useState("idle"); // idle | copied | failed
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const ok = await copyToClipboard(value);
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 3500);
  };

  return (
    <div className="gift__row">
      <p className="gift__label">{label}</p>
      <p className="gift__value">{value}</p>
      <button type="button" className="btn" onClick={copy}>
        {state === "copied" ? <CheckIcon /> : <CopyIcon />}
        {state === "copied" ? "¡Copiado!" : `Copiar ${label === "Alias" ? "alias" : label}`}
      </button>
      <p className="gift__feedback" role="status" aria-live="polite">
        {state === "failed" && "No pudimos copiarlo. Mantené presionado el número para copiarlo."}
      </p>
    </div>
  );
}

export default function Gift() {
  const { alias, cbu, titular, banco } = eventConfig.regalo;

  return (
    <section id="regalos" className="board board--bordo gift" aria-labelledby="gift-title">
      <div className="dress__stack gift__stack reveal">
        <h2 id="gift-title" className="dress__title">
          Regalos
        </h2>
        <div className="dress__photo gift__photo">
          <Picture
            name="regalo"
            alt="Candela y Eliel abrazados entre columnas"
            sizes="(min-width: 600px) 370px, 56vw"
          />
        </div>
        <p className="dress__word">Luna de miel</p>
      </div>

      <p className="t-body gift__text reveal">
        Tu presencia es nuestro mejor regalo. Si además querés ayudarnos con la luna de miel,
        podés hacerlo por transferencia.
      </p>

      <div className="gift__card reveal">
        <CopyRow label="Alias" value={alias} />
        <CopyRow label="CBU" value={cbu} />
        {(titular || banco) && (
          <p className="gift__holder">
            {titular}
            {titular && banco && " · "}
            {banco}
          </p>
        )}
      </div>
    </section>
  );
}
