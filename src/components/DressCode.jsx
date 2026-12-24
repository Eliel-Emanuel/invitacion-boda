/**
 * DressCode — mesa del PSD con "Dress code" / "Elegante"
 * (en el archivo la mesa se llama "Lugar", pero su contenido es el dress code).
 * Fondo bordo, foto color 693 x 1041 px y titulos crema que se superponen
 * a los bordes superior e inferior de la foto.
 */
import Picture from "./Picture";
import "./DressCode.css";

export default function DressCode() {
  return (
    <section id="dress-code" className="board board--bordo dress" aria-labelledby="dress-title">
      <div className="dress__stack reveal">
        <h2 id="dress-title" className="dress__title">
          Dress code
        </h2>
        <div className="dress__photo">
          <Picture
            name="vestimenta"
            alt="Candela y Eliel tomados de la mano en una galería de columnas"
            sizes="(min-width: 600px) 430px, 64vw"
          />
        </div>
        <p className="dress__word">Elegante</p>
      </div>
    </section>
  );
}
