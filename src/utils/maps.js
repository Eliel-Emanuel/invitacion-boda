/**
 * maps.js
 * Enlaces para abrir el lugar del evento en aplicaciones de mapas.
 */
import { eventConfig } from "../config/eventConfig";

const consulta = encodeURIComponent(eventConfig.lugar.consultaMapa);

/** Abre la busqueda en Google Maps (app o web). */
export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${consulta}`;

/** Abre la busqueda en Apple Maps (iPhone, iPad y Mac). */
export const appleMapsUrl = `https://maps.apple.com/?q=${consulta}`;

/** Mapa incrustado (no requiere clave de API). */
export const mapEmbedUrl = `https://www.google.com/maps?q=${consulta}&output=embed`;

/** true si el dispositivo es de Apple; se usa para destacar Apple Maps. */
export function isAppleDevice() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  const touchMac = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod/i.test(ua) || touchMac;
}
