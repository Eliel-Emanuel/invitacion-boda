# styles/

Estilos globales. Los estilos de cada seccion estan junto a su componente
(`components/Hero.css`, `components/Venue.css`, etc.).

| Archivo | Que hace |
| --- | --- |
| `fonts.css` | Declara Italianno (titulos) y Athelas (cuerpo) desde `assets/fonts`. |
| `tokens.css` | Variables CSS: colores `#E5D4CA`, `#992D3C`, `#02403A`, tipografias, escala de texto, espacios y alto del encabezado. |
| `base.css` | Reset, estilos de elementos base, foco visible, contenedor, secciones, titulos, botones (`.btn`, `.btn--ghost`, `.btn--forest`, `.btn--sand`) y regla de movimiento reducido. |

## Criterios
- Mobile first: los estilos base son para celular; `@media (min-width: ...)` amplia para pantallas grandes.
- Texto de cuerpo de 18 px y botones de al menos 52 px de alto, pensados para todas las edades.
- Contraste: `#992D3C` sobre `#E5D4CA` cumple AA (5.2:1); sobre `#02403A` se usa `#E5D4CA`.
