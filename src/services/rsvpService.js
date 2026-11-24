/**
 * rsvpService.js
 * Envia las confirmaciones de asistencia a una planilla de Google Sheets
 * a traves de una aplicacion web de Google Apps Script
 * (ver google-apps-script/README.md).
 *
 * La URL se configura en el archivo .env  ->  VITE_SHEETS_URL
 */
const SHEETS_URL = import.meta.env.VITE_SHEETS_URL;

/**
 * @param {object} data Datos ya validados del formulario.
 * @throws Error si el envio falla.
 */
export async function sendRsvp(data) {
  // Sin URL configurada: en desarrollo se simula el envio para poder probar el diseno.
  if (!SHEETS_URL) {
    if (import.meta.env.DEV) {
      console.warn("VITE_SHEETS_URL no esta configurada. Envio simulado:", data);
      await new Promise((r) => setTimeout(r, 900));
      return;
    }
    throw new Error("El envío no está configurado.");
  }

  // Apps Script no devuelve cabeceras CORS, por eso se usa "no-cors" y
  // text/plain (evita la solicitud previa de verificacion). La respuesta
  // es opaca: si la solicitud no falla en la red, se da por enviada.
  await fetch(SHEETS_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...data, enviadoEn: new Date().toISOString() }),
  });
}
