/**
 * Logos vectoriales extraidos del PSD (objetos inteligentes .ai):
 *  - Names: "Candela & Eliel" (mesa "Hero")
 *  - Monogram: "CE" (mesa "Queremos que seas parte")
 * Toman el color del texto que los rodea (currentColor).
 */
import namesSvg from "../assets/logo/nombres.svg?raw";
import monogramSvg from "../assets/logo/monograma.svg?raw";

export function Names({ className = "" }) {
  return (
    <span
      className={`logo ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: namesSvg }}
    />
  );
}

export function Monogram({ className = "" }) {
  return (
    <span
      className={`logo ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: monogramSvg }}
    />
  );
}
