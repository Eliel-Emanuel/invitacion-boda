# services/

Comunicacion con servicios externos.

| Archivo | Que hace |
| --- | --- |
| `rsvpService.js` | `sendRsvp(datos)` envia la confirmacion a la planilla de Google Sheets mediante Google Apps Script. Lee la URL desde `VITE_SHEETS_URL`. En desarrollo, si no hay URL, simula el envio. |

Para preparar la planilla, seguir `google-apps-script/README.md`.
