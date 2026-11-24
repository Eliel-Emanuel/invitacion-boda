/**
 * Picture
 * Imagen responsive: el navegador elige el tamano segun el dispositivo
 * (srcset + sizes) y reserva el espacio para evitar saltos al cargar.
 *
 * Props:
 *  - name:     nombre de la foto en config/photos.js (ej: "lugar")
 *  - alt:      descripcion para lectores de pantalla ("" si es decorativa)
 *  - sizes:    atributo sizes (ancho aproximado que ocupa la imagen)
 *  - priority: true para la imagen principal (carga inmediata)
 *  - className / style: clases y estilos opcionales (ej: object-position)
 */
import { srcSetOf, fallbackSrc, dimensionsOf } from "../config/photos";

export default function Picture({
  name,
  alt = "",
  sizes = "100vw",
  priority = false,
  className = "photo",
  style,
}) {
  const { width, height } = dimensionsOf(name);
  return (
    <img
      className={className}
      style={style}
      src={fallbackSrc(name)}
      srcSet={srcSetOf(name)}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}
