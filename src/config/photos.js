/**
 * photos.js
 * Cataloga las imagenes WebP de src/assets/images y arma los atributos
 * srcset/sizes para que cada dispositivo descargue el tamano justo.
 *
 * Convencion de nombres: <nombre>-<ancho>.webp  (ej: etapa-800.webp)
 * Todas las fotos son verticales 2:3, igual que en el PSD.
 * Las versiones se generan con scripts/optimize_images.py.
 */
const files = import.meta.glob("../assets/images/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});

const catalog = {};
Object.entries(files).forEach(([path, url]) => {
  const match = path.match(/\/([a-z-]+)-(\d+)\.webp$/);
  if (!match) return;
  const [, name, width] = match;
  (catalog[name] ||= []).push({ width: Number(width), url });
});
Object.values(catalog).forEach((list) => list.sort((a, b) => a.width - b.width));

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
export function dimensionsOf() {
  return { width: 800, height: 1200 };
}
