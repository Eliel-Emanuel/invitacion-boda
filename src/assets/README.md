# assets/

Archivos estaticos que Vite empaqueta con el sitio.

| Carpeta | Contenido |
| --- | --- |
| `images/` | Fotos en WebP, en tres tamanos cada una (`<nombre>-<ancho>.webp`). Se generan con `scripts/optimize_images.py`. Peso total aproximado: 2 MB en disco; el celular descarga solo una version por foto. |
| `fonts/` | Italianno (titulos, licencia OFL) y Athelas (cuerpo) en formato WOFF2. |
| `logo/` | `logo.png`: logo recortado, con fondo transparente. |

Nota sobre Athelas: es una tipografia comercial. Para publicarla en la web
conviene confirmar que la licencia adquirida incluya uso web (webfont).

Para cambiar una foto: editar `PHOTOS` en `scripts/optimize_images.py`, volver a
correr el script y, si la foto es vertical, agregarla a `PORTRAIT` en `src/config/photos.js`.
