/**
 * rsvpService.js
 * Envia las confirmaciones de asistencia a una planilla de Google Sheets
 * a traves de una aplicacion web de Google Apps Script
 * (ver google-apps-script/README.md).
 *
 * La URL se configura en el archivo .env  ->  VITE_SHEETS_URL
 */
const SHEETS_URL = import.meta.env.VITE_SHEETS_URL;
const TIMEOUT_MS = 30_000; // Apps Script puede tardar varios segundos en arrancar

/**
 * @param {object} data Datos ya validados del formulario.
 * @throws Error si el envio falla o la planilla no confirma que guardo.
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

  // text/plain evita la solicitud previa de verificacion (preflight), que
  // Apps Script no soporta. La respuesta si se puede leer: solo se da por
  // enviada si la planilla confirma que guardo la fila.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(SHEETS_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
      signal: controller.signal,
    });
    // Si el script falla, Google responde una pagina HTML: json() lanza error.
    const result = await response.json();
    if (result.ok !== true) throw new Error(result.error || "La planilla rechazó los datos.");
  } finally {
    clearTimeout(timer);
  }
}
