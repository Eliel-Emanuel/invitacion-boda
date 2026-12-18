/**
 * device.js
 * Deteccion simple del sistema, para abrir la aplicacion nativa
 * correcta (Calendario / Mapas) con un solo toque.
 */
const ua = () => (typeof navigator === "undefined" ? "" : navigator.userAgent || "");

/** iPhone, iPad o Mac. */
export function isApple() {
  if (typeof navigator === "undefined") return false;
  const touchMac = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod|Macintosh/i.test(ua()) || touchMac;
}

export function isAndroid() {
  return /Android/i.test(ua());
}
