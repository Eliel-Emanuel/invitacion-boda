# Invitación de boda · Candela & Eliel

Sitio de una sola página (React + Vite) con la invitación digital de la boda
del **20 de febrero de 2027, 18:30 hs.** Pensado para abrirse desde el celular
(link o QR) y ser fácil de usar para invitados de todas las edades.

## Qué cambió en el rediseño

El diseño reproduce las mesas de trabajo del archivo `modelo invitacion.psd`
(carpeta `invitacionWeb/recursos`).

### Estilo tomado del PSD
- **Colores** (convertidos del CMYK del PSD con su perfil Coated FOGRA39):
  bordó `#861816` (textos), bordó oscuro `#4A1111` (fondos), crema `#FBF5E5`
  (texto sobre bordó) y blanco `#FFFFFF`.
- **Tipografías:** Italianno (títulos caligráficos) y Athelas Italic / Bold
  Italic (textos). Se agregó `athelas-bolditalic.woff2`, que faltaba.
- **Logos vectoriales** extraídos del PSD: `src/assets/logo/nombres.svg`
  ("Candela & Eliel") y `src/assets/logo/monograma.svg` ("CE").
- **Medidas:** la variable CSS `--u` equivale a 1 px de la mesa de 1080 × 1920.
  Todas las medidas se escriben como `calc(N * var(--u))` con los valores del
  PSD, así la proporción se mantiene en celulares, tablets y computadoras.
- **Fotos:** en blanco y negro sobre blanco (con la misma curva tonal que la
  foto de "Sección 2") y en color sobre bordó, como en "Dress code".

### Secciones
| Sección | Origen | Qué hace |
|---|---|---|
| Hero | Mesa "Hero" | Logo Candela & Eliel y flecha para deslizar |
| El inicio de una nueva etapa | Mesa "Sección 2" | Foto B/N con epígrafe |
| Queremos que seas parte | Mesa homónima | Bienvenida y monograma |
| Fecha y hora | Mesa homónima | Cuenta regresiva con segundos sobre foto B/N + **Agendar en mi calendario** |
| Lugar | Nueva | Dirección + **Cómo llegar** (abre la app de mapas) |
| Itinerario | Nueva | Horarios del evento (`eventConfig.js` → `itinerario`) |
| Dress code | Mesa "Lugar" del PSD (contiene el dress code) | Elegante |
| Confirmar asistencia | Nueva | Formulario que guarda en Google Sheets |
| Regalos | Nueva | Alias con botón **Copiar** y datos de la cuenta |
| Cierre | Nueva | Foto B/N, "Nos vemos el 20 de febrero" y monograma |

### Funciones (todo a un toque)
- **Menú** fijo arriba a la derecha con acceso directo a cada sección.
- **Calendario:** un único botón con el archivo `public/boda-candela-eliel.ics`,
  que se abre con la app de calendario predeterminada. En iPhone/Mac se abre
  directamente; en Android y computadoras se descarga y hay que tocarlo.
- **Mapas:** iPhone → Apple Maps; Android → la app de mapas del usuario
  (enlace `geo:`); computadora → Google Maps.
- **Copiar** el alias al portapapeles.
- Accesibilidad: textos de 16–19 px como mínimo, botones de 54 px de alto,
  foco visible, lectores de pantalla y movimiento reducido respetados.

## ⚠️ Falta completar antes de publicar

1. **Planilla de confirmaciones:** ya está conectada. La URL vive en `.env`, que
   no se sube a GitHub: para compilar en otra computadora hay que volver a crearlo
   (ver `.env.example` y `google-apps-script/README.md`).
2. **Opcional:** `confirmacion.fechaLimite` (fecha límite para confirmar).
3. **Si cambia la fecha, el horario de inicio o cierre, o el lugar:** actualizar `eventConfig.js`
   **y también** `public/boda-candela-eliel.ics` (el archivo del calendario).
4. **Publicar** el sitio y generar el QR con la dirección final (ver abajo).

## Comandos
```bash
npm install        # una sola vez
npm run dev        # servidor local en http://localhost:5173
npm run build      # genera la carpeta dist/ lista para publicar
npm run preview    # prueba local de dist/ (agregar --host para verlo en el celular)
```

## Estructura
```
src/
  App.jsx            orden de las secciones
  components/        una sección por archivo (JSX + CSS), Nav, Logo, Icons
  config/            datos del evento (eventConfig.js) y catálogo de fotos
  hooks/             useCountdown, useReveal
  services/          envío de la confirmación a Google Sheets
  utils/             calendario, mapas, dispositivo, portapapeles, validaciones
  styles/            fuentes, variables (tokens.css) y estilos base
  assets/            fotos WebP, fuentes y logos SVG
google-apps-script/  código que guarda las respuestas en la planilla
scripts/             optimización de fotos
public/              favicon y archivo .ics del calendario
```

## Publicar (GitHub Pages u otro hosting estático)
1. `npm run build`.
2. Subir el contenido de `dist/` al hosting. `base: "./"` permite usar un
   dominio propio o una subcarpeta (`usuario.github.io/invitacion-boda`).
3. Probar el QR con el celular antes de imprimir y no cambiar la dirección después.
4. `VITE_SHEETS_URL` se incorpora al compilar: si cambia, volver a ejecutar `npm run build`.
