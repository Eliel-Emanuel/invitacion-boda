/**
 * Code.gs
 * Recibe las confirmaciones de la invitacion y las agrega como filas
 * a la planilla de Google Sheets a la que esta vinculado este script.
 * Pasos de instalacion en README.md (misma carpeta).
 */

var HOJA = "Confirmaciones";
var ENCABEZADOS = [
  "Fecha de envío",
  "Asistencia",
  "Apellido",
  "Nombre",
  "Personas",
  "Acompañantes",
  "Restricciones alimenticias",
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000); // evita filas pisadas si dos personas envian a la vez
  try {
    var data = JSON.parse(e.postData.contents);

    // Campo trampa para bots: las personas reales lo dejan vacio.
    if (data.website) return respuesta({ ok: true });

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
      data.asistencia === "Sí" ? Number(data.personas) || 1 : 0,
      limpiar(data.acompanantes),
      limpiar(data.restricciones),
    ]);
    return respuesta({ ok: true });
  } catch (err) {
    return respuesta({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Recorta el texto y evita que Sheets lo interprete como formula. */
function limpiar(valor) {
  var t = String(valor || "").trim().slice(0, 500);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
