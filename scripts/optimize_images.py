"""
Optimiza las fotos originales para la web.

Uso (desde la raiz del proyecto):
    python3 scripts/optimize_images.py RUTA_FOTOS_ORIGINALES

Genera, para cada foto de la lista PHOTOS, varias versiones WebP en
src/assets/images/ con el patron  <nombre>-<ancho>.webp
(por ejemplo hero-d-1920.webp). El navegador elige la mas adecuada
segun el dispositivo gracias al atributo srcset.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

PORTRAIT = (480, 800, 1200, 1600)
LANDSCAPE = PORTRAIT

# nombre -> (archivo original sin extension, anchos a generar)
# NOTA: "etapa", "lugar" y "cierre" se publican en blanco y negro con la
# misma curva tonal que la foto de la mesa "Seccion 2" del PSD, y
# "vestimenta" es DSC_0817 recortada (200, 1040, 3500, 5990) como en el PSD.
# Este script genera las versiones en color sin ese tratamiento.
PHOTOS = {
    "etapa":      ("DSC_0784", PORTRAIT),
    "lugar":      ("DSC_0760", PORTRAIT),
    "vestimenta": ("DSC_0817", PORTRAIT),
    "regalo":     ("DSC_0770", PORTRAIT),
    "cierre":     ("DSC_0996", PORTRAIT),
}

def main(src_dir: str) -> None:
    src = Path(src_dir)
    out = Path(__file__).resolve().parent.parent / "src" / "assets" / "images"
    out.mkdir(parents=True, exist_ok=True)
    for name, (stem, widths) in PHOTOS.items():
        img = ImageOps.exif_transpose(Image.open(src / f"{stem}.jpg")).convert("RGB")
        for w in widths:
            h = round(img.height * w / img.width)
            img.resize((w, h), Image.LANCZOS).save(
                out / f"{name}-{w}.webp", "WEBP", quality=76, method=6
            )
        print("ok", name)

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "recursos/fotos")
