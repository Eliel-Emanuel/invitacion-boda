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
    primero: "Candela",
    segundo: "Eliel",
  },

  // ---- Fecha y hora -------------------------------------------
  // Zona horaria de Argentina (UTC-3, sin horario de verano).
  fechaISO: "2027-02-20T18:30:00-03:00",
  duracionHoras: 7,
  fechaLarga: "Sábado 20 de febrero de 2027",
  horaTexto: "18:30 hs.",

  // ---- Lugar ---------------------------------------------------
  lugar: {
    nombre: "Rodizio Campo Luján",
    direccion: "Ruta Nacional 5, km 71",
    localidad: "Luján, Provincia de Buenos Aires",
    // Texto que se envia a la app de mapas para ubicar el lugar.
    consultaMapa: "Rodizio Campo Luján, Ruta Nacional 5 km 71, Luján, Buenos Aires",
  },

  // ---- Confirmacion de asistencia -----------------------------
  confirmacion: {
    fechaLimite: null, // ej: "10 de enero de 2027"
    maxPersonas: 6,
  },

  // ---- Regalo --------------------------------------------------
  regalo: {
    alias: "COMPLETAR.ALIAS", // COMPLETAR
    cbu: "0000000000000000000000", // COMPLETAR (22 digitos)
    titular: "", // COMPLETAR: nombre del titular de la cuenta
    banco: "", // opcional
  },
};
