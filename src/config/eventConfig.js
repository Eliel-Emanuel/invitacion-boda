/**
 * eventConfig.js
 * ---------------------------------------------------------------
 * Unico lugar donde viven los datos de la boda. Para cambiar un
 * texto, un horario o el alias, se edita aca y no en los componentes.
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

  // ---- Itinerario -----------------------------------------------
  // Si cambia el horario de cierre, actualizar tambien DTEND en
  // public/boda-candela-eliel.ics.
  itinerario: [
    { hora: "18:30", momento: "Recepción" },
    { hora: "19:00", momento: "Ceremonia" },
    { hora: "20:30", momento: "Cena" },
    { hora: "21:30", momento: "Fiesta" },
    { hora: "02:30", momento: "Fin de fiesta" },
  ],

  // ---- Confirmacion de asistencia -----------------------------
  confirmacion: {
    fechaLimite: null, // ej: "10 de enero de 2027"
    maxPersonas: 6,
  },

  // ---- Regalo --------------------------------------------------
  regalo: {
    alias: "BODACANDEYELIEL",
    // Se muestran en este orden. No incluir DNI ni CUIL: el sitio es publico
    // y no hacen falta para transferir.
    datosCuenta: [
      { etiqueta: "Titular", valor: "Candela Magali Castro" },
      { etiqueta: "Banco", valor: "BBVA" },
      { etiqueta: "Tipo de cuenta", valor: "Caja de ahorro en pesos" },
      { etiqueta: "Número de cuenta", valor: "118-48288/2" },
      { etiqueta: "CBU", valor: "0170118640000004828822" },
    ],
  },
};
