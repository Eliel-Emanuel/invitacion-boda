/**
 * validators.js
 * Reglas de validacion del formulario de confirmacion.
 * Cada funcion recibe el valor y devuelve un mensaje de error
 * o una cadena vacia si el valor es correcto.
 */

// Letras (con acentos y ñ), espacios, apostrofes y guiones.
const NOMBRE_VALIDO = /^[\p{L}][\p{L}\s'’-]*$/u;

export function validateNombre(value, etiqueta = "nombre") {
  const v = value.trim();
  if (!v) return `Ingresá tu ${etiqueta}.`;
  if (v.length < 2) return `El ${etiqueta} es demasiado corto.`;
  if (v.length > 60) return `El ${etiqueta} es demasiado largo.`;
  if (!NOMBRE_VALIDO.test(v)) return `Usá solo letras en el ${etiqueta}.`;
  return "";
}

export function validateRestricciones(value) {
  if (value.length > 300) return "Máximo 300 caracteres.";
  return "";
}

export function validateAcompanantes(value, personas) {
  if (personas > 1 && !value.trim()) return "Indicá quiénes te acompañan.";
  if (value.length > 400) return "Máximo 400 caracteres.";
  return "";
}

/** Valida todo el formulario. Devuelve un objeto { campo: mensaje }. */
export function validateForm(values) {
  const errors = {
    asistencia: values.asistencia ? "" : "Elegí una opción.",
    nombre: validateNombre(values.nombre, "nombre"),
    apellido: validateNombre(values.apellido, "apellido"),
    restricciones: validateRestricciones(values.restricciones),
    acompanantes:
      values.asistencia === "si"
        ? validateAcompanantes(values.acompanantes, Number(values.personas))
        : "",
  };
  // Quita los campos sin error
  Object.keys(errors).forEach((k) => !errors[k] && delete errors[k]);
  return errors;
}
