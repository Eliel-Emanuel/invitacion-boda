/**
 * calendar.js
 * Agregar la boda al calendario del invitado con un solo toque.
 *  - iPhone / Mac: archivo .ics (public/boda-candela-eliel.ics). Safari lo
 *    abre directamente en la app Calendario con "Agregar".
 *  - Android y computadoras: Google Calendar con el evento ya cargado.
 *
 * IMPORTANTE: si cambia la fecha, la hora o el lugar, actualizar tambien
 * public/boda-candela-eliel.ics.
 */
import { eventConfig } from "../config/eventConfig";
import { isApple } from "./device";

const { novios, lugar } = eventConfig;
const TITULO = `Boda de ${novios.primero} y ${novios.segundo}`;
const DESCRIPCION = `${eventConfig.fechaLarga}, ${eventConfig.horaTexto} Dress code: elegante.`;
const UBICACION = `${lugar.nombre}, ${lugar.direccion}, ${lugar.localidad}`;

export const icsUrl = `${import.meta.env.BASE_URL}boda-candela-eliel.ics`;

/** Convierte una fecha a formato calendario UTC: 20270220T213000Z */
function toCalendarDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function googleCalendarUrl() {
  const start = new Date(eventConfig.fechaISO);
  const end = new Date(start.getTime() + eventConfig.duracionHoras * 3600 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: TITULO,
    dates: `${toCalendarDate(start)}/${toCalendarDate(end)}`,
    details: DESCRIPCION,
    location: UBICACION,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Enlace principal segun el dispositivo. */
export function primaryCalendarUrl() {
  return isApple() ? icsUrl : googleCalendarUrl();
}
