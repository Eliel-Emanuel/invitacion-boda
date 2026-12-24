# google-apps-script/

Codigo que corre dentro de Google (no dentro del sitio). Recibe las
confirmaciones y las guarda en una planilla de Google Sheets que tu pareja
puede abrir desde su celular.

## Archivos
- `Code.gs`: funcion `doPost`. Valida los datos, ignora bots (campo trampa) y
  reintentos repetidos, crea la hoja
  "Confirmaciones" con sus encabezados y agrega una fila por respuesta.

## Instalacion (una sola vez, unos 5 minutos)
1. Crear una planilla nueva en Google Sheets (por ejemplo "Invitados boda").
2. Menu **Extensiones > Apps Script**.
3. Borrar el contenido del editor, pegar el contenido de `Code.gs` y guardar.
4. Clic en **Implementar > Nueva implementacion**.
   - Tipo: **Aplicacion web**.
   - Ejecutar como: **Yo**.
   - Quien tiene acceso: **Cualquier persona**.
5. Autorizar los permisos que pide Google.
6. Copiar la **URL de la aplicacion web** (termina en `/exec`).
7. En la raiz del proyecto, copiar `.env.example` como `.env` y pegar la URL en
   `VITE_SHEETS_URL=`.
8. Volver a generar el sitio (`npm run build`).
9. Compartir la planilla con tu pareja desde el boton **Compartir** de Sheets.

## Si se cambia el codigo
Hay que crear una **nueva version** desde Implementar > Administrar
implementaciones > Editar > Version nueva. La URL no cambia.

## Columnas de la planilla
Fecha de envio, Asistencia, Apellido, Nombre, Personas, Acompanantes,
¿Restricciones alimenticias? (Si/No), Detalle de restricciones.

Los encabezados se escriben solo cuando la hoja "Confirmaciones" esta vacia. Si
la planilla ya se habia usado con una version anterior, corregirlos a mano.
