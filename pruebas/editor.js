const assert = require("node:assert/strict");
const Editor = require("../src/dominio/Editor.js");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const [a, b, c] = ["A", "B", "C"].map((motivo) => ({ motivo }));
const lola = "Lola";
const datos = () => registro.obtenerHistorial(lola)?.aArreglo() ?? [];

function comprobar(historial, deshacer, rehacer) {
    assert.deepEqual(datos(), historial);
    assert.equal(editor.pilaDeshacer.tamanio(), deshacer);
    assert.equal(editor.pilaRehacer.tamanio(), rehacer);
}

assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);
editor.agregar(lola, a);
comprobar([a], 1, 0);
editor.agregar(lola, b);
comprobar([a, b], 2, 0);
assert.equal(editor.eliminar(lola, (atencion) => atencion === a), a);
comprobar([b], 3, 0);
assert.equal(editor.deshacer(), true);
comprobar([a, b], 2, 1);
assert.equal(editor.deshacer(), true);
comprobar([a], 1, 2);
assert.equal(editor.rehacer(), true);
comprobar([a, b], 2, 1);
editor.agregar(lola, c);
comprobar([a, b, c], 3, 0);
assert.equal(editor.rehacer(), false);
comprobar([a, b, c], 3, 0);

// La misma referencia puede aparecer dos veces: se restaura su posición exacta.
editor.agregar(lola, a);
assert.equal(editor.eliminar(lola, (atencion) => atencion === b), b);
assert.deepEqual(datos(), [a, c, a]);
editor.deshacer();
assert.deepEqual(datos(), [a, b, c, a]);
assert.equal(editor.eliminar(lola, () => false), null);
editor.rehacer();
assert.deepEqual(datos(), [a, c, a]);

editor.agregar("Toby", b);
editor.deshacer();
assert.equal(registro.obtenerHistorial("Toby"), null);
editor.rehacer();
assert.deepEqual(registro.obtenerHistorial("Toby").aArreglo(), [b]);
console.log("Pasaron las pruebas del editor clínico.");
