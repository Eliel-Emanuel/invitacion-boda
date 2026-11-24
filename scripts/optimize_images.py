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

PORTRAIT = (480, 800, 1200)
LANDSCAPE = (800, 1280, 1920)

# nombre -> (archivo original sin extension, anchos a generar)
PHOTOS = {
    "hero-m":     ("DSC_0750", PORTRAIT),    # hero en celulares
    "hero-d":     ("DSC_1123", LANDSCAPE),   # hero en pantallas anchas
    "bienvenida": ("DSC_0770", PORTRAIT),
    "paseo":      ("DSC_0697", PORTRAIT),
    "fecha":      ("DSC_1100", LANDSCAPE),
    "lugar":      ("DSC_1090", LANDSCAPE),
    "vestimenta": ("DSC_0812", PORTRAIT),
    "detalle":    ("DSC_0978", PORTRAIT),
    "confirmar":  ("DSC_0996", PORTRAIT),
    "regalo":     ("DSC_1114", LANDSCAPE),
    "cierre":     ("DSC_1127", LANDSCAPE),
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
