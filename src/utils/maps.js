/**
 * maps.js
 * Enlaces para abrir el lugar del evento en la app de mapas del invitado.
 *  - iPhone / Mac: Apple Maps.
 *  - Android: enlace "geo:", que abre la app de mapas elegida por el usuario
 *    (Google Maps, Waze, etc.).
 *  - Computadoras: Google Maps en el navegador.
 */
import { eventConfig } from "../config/eventConfig";
import { isApple, isAndroid } from "./device";

const consulta = encodeURIComponent(eventConfig.lugar.consultaMapa);

export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${consulta}`;
export const appleMapsUrl = `https://maps.apple.com/?q=${consulta}`;
export const geoUrl = `geo:0,0?q=${consulta}`;

/** Enlace principal segun el dispositivo. */
export function primaryMapUrl() {
  if (isApple()) return appleMapsUrl;
  if (isAndroid()) return geoUrl;
  return googleMapsUrl;
}
