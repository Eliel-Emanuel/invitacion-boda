/**
 * calendar.js
 * Genera los enlaces para agregar el evento al calendario del invitado.
 *  - Archivo .ics: lo abren Apple Calendar, Outlook y Android.
 *  - Enlace de Google Calendar: abre el evento ya cargado.
 */
import { eventConfig } from "../config/eventConfig";

const TITULO = "Boda";
const DESCRIPCION = `Sábado 20 de febrero de 2027, 18:30 h. ${eventConfig.lugar.nombre}.`;
const UBICACION = `${eventConfig.lugar.nombre}, ${eventConfig.lugar.direccion}, ${eventConfig.lugar.localidad}`;

/** Convierte una fecha a formato calendario UTC: 20270220T213000Z */
function toCalendarDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function getRange() {
  const start = new Date(eventConfig.fechaISO);
  const end = new Date(start.getTime() + eventConfig.duracionHoras * 3600 * 1000);
  return { start, end };
}

/** Descarga un archivo .ics con el evento. */
export function downloadIcs() {
  const { start, end } = getRange();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Invitacion de boda//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:boda-${toCalendarDate(start)}@invitacion`,
    `DTSTAMP:${toCalendarDate(new Date())}`,
    `DTSTART:${toCalendarDate(start)}`,
    `DTEND:${toCalendarDate(end)}`,
    `SUMMARY:${TITULO}`,
    `DESCRIPTION:${DESCRIPCION}`,
    `LOCATION:${UBICACION.replace(/,/g, "\\,")}`,
    // Recordatorio un dia antes
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Boda manana",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "boda-20-febrero-2027.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** URL para crear el evento en Google Calendar. */
export function googleCalendarUrl() {
  const { start, end } = getRange();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: TITULO,
    dates: `${toCalendarDate(start)}/${toCalendarDate(end)}`,
    details: DESCRIPCION,
    location: UBICACION,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
