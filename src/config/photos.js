/**
 * photos.js
 * Cataloga las imagenes WebP de src/assets/images y arma los atributos
 * srcset/sizes para que cada dispositivo descargue el tamano justo.
 *
 * Convencion de nombres: <nombre>-<ancho>.webp  (ej: hero-m-800.webp)
 * Las versiones se generan con scripts/optimize_images.py.
 */

// Vite resuelve cada archivo a su URL final (con hash para cache).
const files = import.meta.glob("../assets/images/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

// { "hero-m": [{ width: 480, url }, ...] } ordenado por ancho
const catalog = {};
Object.entries(files).forEach(([path, url]) => {
  const match = path.match(/\/([a-z-]+)-(\d+)\.webp$/);
  if (!match) return;
  const [, name, width] = match;
  (catalog[name] ||= []).push({ width: Number(width), url });
});
Object.values(catalog).forEach((list) => list.sort((a, b) => a.width - b.width));

// Fotos verticales; el resto son horizontales.
const PORTRAIT = new Set([
  "hero-m",
  "bienvenida",
  "paseo",
  "vestimenta",
  "detalle",
  "confirmar",
]);

/** Cadena srcset: "url 480w, url 800w, ..." */
export function srcSetOf(name) {
  return (catalog[name] || []).map((f) => `${f.url} ${f.width}w`).join(", ");
}

/** URL de una version intermedia, usada como src de respaldo. */
export function fallbackSrc(name) {
  const list = catalog[name] || [];
  return (list[1] || list[0] || {}).url;
}

/** Dimensiones intrinsecas (evitan saltos de diseno al cargar). */
export function dimensionsOf(name) {
  return PORTRAIT.has(name) ? { width: 800, height: 1200 } : { width: 1280, height: 853 };
}
