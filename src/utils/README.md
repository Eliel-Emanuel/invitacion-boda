# utils/

Funciones puras, sin interfaz, que usan los componentes.

| Archivo | Que hace |
| --- | --- |
| `maps.js` | Arma los enlaces a Google Maps y Apple Maps, y la URL del mapa incrustado. Detecta si el dispositivo es de Apple. |
| `calendar.js` | Genera el archivo `.ics` (iPhone, Android, Outlook) y el enlace de Google Calendar con la fecha, hora y lugar del evento. |
| `clipboard.js` | Copia texto al portapapeles, con metodo alternativo para navegadores que no soportan la API moderna. |
| `validators.js` | Reglas de validacion del formulario de confirmacion. Devuelve mensajes de error en espanol. |

Todos leen los datos del evento desde `src/config/eventConfig.js`.
