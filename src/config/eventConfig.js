/**
 * eventConfig.js
 * ---------------------------------------------------------------
 * Unico lugar donde viven los datos de la boda. Para cambiar un
 * texto, un horario o el alias, se edita aca y no en los componentes.
 *
 * Los valores marcados con "COMPLETAR" son datos que todavia hay
 * que cargar antes de publicar el sitio.
 */

export const eventConfig = {
  // ---- Novios -------------------------------------------------
  novios: {
    primero: "Nombre", // COMPLETAR: nombre de la novia
    segundo: "Eliel",
  },

  // ---- Fecha y hora -------------------------------------------
  // Zona horaria de Argentina (UTC-3, sin horario de verano).
  fechaISO: "2027-02-20T18:30:00-03:00",
  // Duracion estimada para el evento del calendario. COMPLETAR si se conoce.
  duracionHoras: 7,
  fechaLarga: "Sábado 20 de febrero de 2027",
  horaTexto: "18:30 horas",

  // ---- Lugar ---------------------------------------------------
  lugar: {
    nombre: "Rodizio Campo Luján",
    direccion: "Ruta Nacional 5, km 71",
    localidad: "Luján, Provincia de Buenos Aires",
    // Texto que se envia a Google Maps / Apple Maps para ubicar el lugar.
    consultaMapa: "Rodizio Campo Luján, Ruta Nacional 5 km 71, Luján, Buenos Aires",
  },

  // ---- Confirmacion de asistencia -----------------------------
  confirmacion: {
    // Fecha limite para responder, en texto. Dejar null si no hay.
    fechaLimite: null, // ej: "10 de enero de 2027"
    maxPersonas: 6,
  },

  // ---- Regalo --------------------------------------------------
  regalo: {
    alias: "COMPLETAR.ALIAS.BANCARIO", // COMPLETAR
    titular: "", // opcional: nombre del titular de la cuenta
  },
};
