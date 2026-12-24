/**
 * calendar.js
 * Agregar la boda al calendario del invitado con un solo boton.
 *
 * Se usa un archivo .ics (public/boda-candela-eliel.ics) porque es el unico
 * formato que cada sistema abre con la app de calendario predeterminada del
 * usuario. Un enlace a Google Calendar obligaria a usar esa app.
 *  - iPhone / Mac: Safari lo abre directamente en Calendario.
 *  - Android y computadoras: se descarga y, al abrirlo, el sistema usa la app
 *    de calendario predeterminada.
 *
 * IMPORTANTE: si cambia la fecha, la hora o el lugar, actualizar
 * public/boda-candela-eliel.ics.
 */
import { isApple } from "./device";

const ICS_FILE = "boda-candela-eliel.ics";

/**
 * Atributos del enlace. En Apple no se usa "download": con ese atributo
 * Safari guardaria el archivo en lugar de abrir Calendario.
 */
export function calendarLinkProps() {
  return {
    href: `${import.meta.env.BASE_URL}${ICS_FILE}`,
    download: isApple() ? undefined : ICS_FILE,
  };
}
