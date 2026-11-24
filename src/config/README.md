# config/

Datos y catalogos que usa toda la aplicacion.

## eventConfig.js
Objeto `eventConfig` con: nombres de los novios, fecha y hora (ISO con zona
horaria), datos del lugar, ajustes de la confirmacion y alias bancario.

- Los componentes importan este objeto; ninguno tiene datos del evento escritos a mano.
- Los textos que acompanan cada seccion (copy) viven en cada componente, para
  poder ajustarlos junto con su diseno.
- Los valores con la marca `COMPLETAR` hay que reemplazarlos antes de publicar:
  nombre de la novia y alias bancario.

## photos.js
Lee las imagenes de `src/assets/images` y expone tres funciones:
`srcSetOf(nombre)`, `fallbackSrc(nombre)` y `dimensionsOf(nombre)`.
Las usa el componente `Picture`.
