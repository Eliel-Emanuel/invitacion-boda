"""
Optimiza las fotos originales para la web.

Uso (desde la raiz del proyecto):
    python3 scripts/optimize_images.py RUTA_FOTOS_ORIGINALES [nombre ...]

Sin nombres procesa todas las fotos de PHOTOS; con nombres, solo esas
(ej: python3 scripts/optimize_images.py ../recursos/fotos lugar cierre).

Genera, para cada foto, varias versiones WebP en src/assets/images/ con el
patron  <nombre>-<ancho>.webp  (por ejemplo lugar-800.webp). El navegador
elige la mas adecuada segun el dispositivo gracias al atributo srcset.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps

PORTRAIT = (480, 800, 1200, 1600)

# Curva tonal de la foto B/N de la mesa "Seccion 2" del PSD:
# (gris original, gris publicado). Entre puntos se interpola en linea recta.
CURVA_PSD = [
    (0, 35), (8, 40), (16, 49), (24, 61), (32, 70), (48, 83), (64, 93),
    (80, 118), (96, 146), (112, 169), (128, 184), (144, 201), (160, 218),
    (176, 233), (192, 243), (208, 248), (224, 250), (255, 251),
]

# Fondo del contador: lleva texto crema encima, por eso el punto mas claro de la
# foto se limita a este gris (contraste minimo con el texto: 5,3:1).
GRIS_MAXIMO = 100
# Mezcla de canales R, G, B: separa la piedra (calida) del cielo (azulado).
MEZCLA_PIEDRA = (1.2, 0.4, -0.6, 0)

# nombre -> archivo original, anchos, recorte (izq, arriba, der, abajo) y
# tratamiento: "color", "bn" (curva del PSD) o "bn-oscuro" (fondo con texto).
PHOTOS = {
    # "lugar": recorte simetrico respecto de la pareja (centro en x = 3035).
    # "regalo": recorte 4:5 sin el cielo ni la baranda clara, donde no se leian
    # los titulos crema.
    "etapa":          ("DSC_0784", PORTRAIT, None, "bn"),
    "lugar":          ("DSC_0788", PORTRAIT, (1716, 0, 4354, 3957), "bn"),
    "vestimenta":     ("DSC_0762", PORTRAIT, None, "color"),
    "regalo":         ("DSC_1068", PORTRAIT, (1828, 600, 3812, 3080), "color"),
    "cierre":         ("DSC_0714", PORTRAIT, None, "bn"),
    # Fondo del contador: solo arcos y capiteles, sin personas.
    "contador":       ("DSC_0750", (480, 800, 1200), (0, 0, 1430, 3178), "bn-oscuro"),
    "contador-ancho": ("DSC_0750", (1200, 1800, 2400), (0, 0, 4000, 2280), "bn-oscuro"),
}

# Zonas a tapar con el cielo de al lado, en coordenadas de la foto ya recortada:
# nombre -> (izq, arriba, der, abajo, desplazamiento horizontal del origen)
RETOQUES = {
    "contador-ancho": (2235, 1580, 2400, 2280, -190),  # poste de luz
}


def curva(v: int) -> float:
    """Aplica CURVA_PSD a un valor de gris de 0 a 255."""
    for (x0, y0), (x1, y1) in zip(CURVA_PSD, CURVA_PSD[1:]):
        if v <= x1:
            return y0 + (y1 - y0) * (v - x0) / (x1 - x0)
    return CURVA_PSD[-1][1]


def tratar(img: Image.Image, tratamiento: str) -> Image.Image:
    if tratamiento == "color":
        return img
    if tratamiento == "bn-oscuro":
        gris = ImageOps.autocontrast(img.convert("L", MEZCLA_PIEDRA), cutoff=(1, 0.5))
        return gris.point([round(8 + (GRIS_MAXIMO - 8) * (v / 255) ** 1.3) for v in range(256)])
    return img.convert("L").point([round(curva(v)) for v in range(256)])


def retocar(img: Image.Image, zona: tuple) -> Image.Image:
    izq, arriba, der, abajo, dx = zona
    corrida = img.transform(img.size, Image.AFFINE, (1, 0, dx, 0, 1, 0))
    # Mascara con bordes difuminados para que no se note la union
    mascara = Image.new("L", img.size, 0)
    ImageDraw.Draw(mascara).rectangle((izq, arriba, der, abajo + 60), fill=255)
    return Image.composite(corrida, img, mascara.filter(ImageFilter.GaussianBlur(12)))


def main(src_dir: str, names: list[str]) -> None:
    unknown = set(names) - set(PHOTOS)
    if unknown:
        sys.exit(f"Fotos desconocidas: {', '.join(sorted(unknown))}")

    src = Path(src_dir)
    out = Path(__file__).resolve().parent.parent / "src" / "assets" / "images"
    out.mkdir(parents=True, exist_ok=True)
    for name in names or PHOTOS:
        stem, widths, crop, tratamiento = PHOTOS[name]
        img = ImageOps.exif_transpose(Image.open(src / f"{stem}.jpg")).convert("RGB")
        if crop:
            img = img.crop(crop)
        if name in RETOQUES:
            img = retocar(img, RETOQUES[name])
        img = tratar(img, tratamiento)
        for w in widths:
            h = round(img.height * w / img.width)
            img.resize((w, h), Image.LANCZOS).save(
                out / f"{name}-{w}.webp", "WEBP", quality=76, method=6
            )
        print("ok", name)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "recursos/fotos", sys.argv[2:])
