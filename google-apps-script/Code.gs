/**
 * Code.gs
 * Recibe las confirmaciones de la invitacion y las agrega como filas
 * a la planilla de Google Sheets a la que esta vinculado este script.
 * Pasos de instalacion en README.md (misma carpeta).
 */

var HOJA = "Confirmaciones";
var MAX_PERSONAS = 6; // igual que confirmacion.maxPersonas en eventConfig.js
var ENCABEZADOS = [
  "Fecha de envío",
  "Asistencia",
  "Apellido",
  "Nombre",
  "Personas",
  "Acompañantes",
  "¿Restricciones alimenticias?",
  "Detalle de restricciones",
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000); // evita filas pisadas si dos personas envian a la vez
  try {
    var data = JSON.parse(e.postData.contents);

    // Campo trampa para bots: las personas reales lo dejan vacio.
    if (data.website) return respuesta({ ok: true });

    var error = validar(data);
    if (error) return respuesta({ ok: false, error: error });

    // Reintento de una confirmacion ya guardada: se confirma sin repetir la fila.
    var cache = CacheService.getScriptCache();
    var clave = data.id ? "rsvp-" + String(data.id).slice(0, 100) : "";
    if (clave && cache.get(clave)) return respuesta({ ok: true });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var hoja = ss.getSheetByName(HOJA) || ss.insertSheet(HOJA);
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(ENCABEZADOS);
      hoja.setFrozenRows(1);
      hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold");
    }

    hoja.appendRow([
      new Date(),
      limpiar(data.asistencia),
      limpiar(data.apellido),
      limpiar(data.nombre),
      data.asistencia === "Sí" ? Number(data.personas) : 0,
      limpiar(data.acompanantes),
      limpiar(data.tieneRestricciones),
      limpiar(data.restricciones),
    ]);
    SpreadsheetApp.flush(); // confirma recien cuando la fila quedo escrita
    if (clave) cache.put(clave, "1", 21600); // 6 horas, el maximo permitido
    return respuesta({ ok: true });
  } catch (err) {
    return respuesta({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Repite las reglas del formulario: la URL es publica y podria recibir datos
 * que no pasaron por el sitio. Devuelve el error o una cadena vacia.
 */
function validar(data) {
  if (!data || typeof data !== "object") return "Datos inválidos.";
  if (!texto(data.nombre) || !texto(data.apellido)) return "Falta el nombre o el apellido.";
  if (data.asistencia === "No") return "";
  if (data.asistencia !== "Sí") return "Falta indicar la asistencia.";

  var personas = Number(data.personas);
  if (Math.floor(personas) !== personas || personas < 1 || personas > MAX_PERSONAS) {
    return "Cantidad de personas inválida.";
  }
  if (personas > 1 && !texto(data.acompanantes)) return "Faltan los acompañantes.";
  if (data.tieneRestricciones !== "Sí" && data.tieneRestricciones !== "No") {
    return "Falta indicar si hay restricciones.";
  }
  if (data.tieneRestricciones === "Sí" && !texto(data.restricciones)) {
    return "Falta el detalle de las restricciones.";
  }
  return "";
}

function texto(valor) {
  return String(valor || "").trim();
}

/** Recorta el texto y evita que Sheets lo interprete como formula. */
function limpiar(valor) {
  var t = texto(valor).slice(0, 500);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
