# scripts/

Herramientas de apoyo; no forman parte del sitio.

| Archivo | Que hace |
| --- | --- |
| `optimize_images.py` | Toma las fotos originales, corrige la orientacion, las reduce y las guarda como WebP en `src/assets/images/` en tres anchos. Requiere Python 3 y Pillow (`pip install pillow`). |

Uso: `python3 scripts/optimize_images.py RUTA/A/recursos/fotos`
