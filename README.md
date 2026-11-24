# Invitacion de boda

Sitio de una sola pagina (React + Vite), pensado para abrirse desde un codigo QR
impreso. Mobile first, con estetica editorial: colores `#E5D4CA`, `#992D3C` y
`#02403A`; tipografias Italianno y Athelas.

## Antes de publicar: datos a completar
Todo esta en `src/config/eventConfig.js`:
1. `novios.primero`: nombre de la novia (hoy dice "Nombre").
2. `regalo.alias`: alias bancario (hoy dice "COMPLETAR...").
3. Opcionales: `regalo.titular`, `confirmacion.fechaLimite`, `duracionHoras`.
4. Planilla de Google Sheets: seguir `google-apps-script/README.md` y pegar la URL en `.env`.

## Comandos
```bash
npm install        # una sola vez
npm run dev        # servidor local en http://localhost:5173
npm run build      # genera la carpeta dist/ lista para publicar
npm run preview    # prueba local de dist/
```

## Estructura
```
src/
  App.jsx            orden de las secciones
  main.jsx           punto de entrada
  components/        una carpeta de archivos por seccion (JSX + CSS)
  config/            datos del evento y catalogo de fotos
  hooks/             useCountdown
  services/          envio de la confirmacion a Google Sheets
  utils/             calendario, mapas, portapapeles, validaciones
  styles/            fuentes, variables y estilos base
  assets/            fotos WebP, fuentes y logo
google-apps-script/  codigo que guarda las respuestas en la planilla
scripts/             optimizacion de fotos
public/              favicon
```
Cada carpeta tiene su propio README.

## Publicar (GitHub Pages u otro hosting estatico)
1. `npm run build`.
2. Subir el contenido de `dist/` al hosting. La configuracion `base: "./"` permite
   usar tanto un dominio propio como una subcarpeta (`usuario.github.io/invitacion`).
3. El QR debe apuntar a la direccion final. Conviene probarlo con el celular
   antes de imprimir y no cambiar la direccion despues.
4. La variable `VITE_SHEETS_URL` se incorpora al compilar: si se cambia, hay que
   volver a ejecutar `npm run build`.

## Decisiones de diseno y UX
- Orden: bienvenida, fecha, lugar, vestimenta, confirmar, regalo. El regalo va
  al final y con tono opcional; "Confirmar" siempre esta a un toque.
- Accesibilidad: texto de 18 px, botones de 52 px o mas, contraste AA, foco visible,
  etiquetas y errores asociados a cada campo, movimiento reducido respetado.
- Formulario: ademas de nombre, apellido y restricciones alimenticias incluye
  "asiste / no asiste" y cantidad de personas con sus nombres, porque una sola
  persona por familia recibe el enlace. Si no asiste, solo pide nombre y apellido.
- Movimiento: una sola entrada suave en la portada y transiciones breves en
  botones y menu. Nada brusco.
- Peso: las fotos pasan de ~1 MB cada una (6000 px) a 40-180 KB en WebP, y el
  navegador elige el tamano segun la pantalla.
