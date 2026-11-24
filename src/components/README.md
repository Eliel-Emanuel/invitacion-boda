# components/

Un componente por seccion de la pagina, cada uno con su archivo `.css`.
El orden en pantalla se define en `src/App.jsx`.

| Componente | Seccion | Que hace |
| --- | --- | --- |
| `Header` | Encabezado | Barra fija: boton "Menu", logo centrado y acceso "Confirmar". El menu es un panel a pantalla completa (cierra con Escape). |
| `Hero` | Portada | Foto a sangre, nombres, fecha, lugar y botones. Foto vertical en celular, horizontal en pantallas anchas. |
| `Welcome` | Bienvenida | Texto corto "Queremos que seas parte" y dos fotos en grilla asimetrica. |
| `EventDate` | Fecha y hora | Cuenta regresiva (hook `useCountdown`) y botones para agregar al calendario. Fondo verde. |
| `Venue` | Lugar | Direccion, mapa incrustado y botones a Google Maps / Apple Maps (destaca el del dispositivo). |
| `DressCode` | Vestimenta | Indicacion de vestimenta y dos fotos. |
| `Rsvp` | Confirmar asistencia | Formulario con validacion; envia a Google Sheets mediante `services/rsvpService.js`. |
| `Gift` | Luna de miel | Texto del regalo y boton que copia el alias al portapapeles. Fondo verde. |
| `Footer` | Cierre | Foto panoramica, despedida y logo. |
| `Picture` | (auxiliar) | Imagen responsive con srcset, tamanos reservados y carga diferida. |

## Como se estructura cada componente
- `NombreComponente.jsx`: marcado y logica. Arranca con un comentario que explica su funcion.
- `NombreComponente.css`: estilos de esa seccion, primero para celular y luego `@media (min-width: 900px)`.
- Los datos (fecha, lugar, alias) vienen de `src/config/eventConfig.js`.

## Orden de secciones y por que
Bienvenida -> Fecha -> Lugar -> Vestimenta -> Confirmar -> Regalo -> Cierre.
Sigue lo que el invitado necesita decidir: entender de que se trata, saber cuando
y donde, saber como ir vestido, responder y, al final y de forma opcional, el regalo.
El boton "Confirmar" esta siempre visible en el encabezado y en la portada.
