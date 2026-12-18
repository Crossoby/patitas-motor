const assert = require("node:assert/strict");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");

const registro = new RegistroClinico();
assert.equal(registro.obtenerHistorial("Lola"), null);

registro.registrarAtencion("Lola", { fecha: "02/02", costo: 85000 });
registro.registrarAtencion("Toby", { fecha: "10/01", costo: 60000 });
registro.registrarAtencion("Lola", { fecha: "15/03", costo: 40000 });

assert.deepEqual(registro.obtenerMascotas(), ["Lola", "Toby"]);
assert.equal(registro.obtenerHistorial("Lola").obtenerTamanio(), 2);
assert.equal(registro.obtenerHistorial("Toby").obtenerTamanio(), 1);
assert.deepEqual(
    registro.obtenerHistorial("Lola").aArreglo().map((a) => a.fecha),
    ["02/02", "15/03"]
);

console.log("Pasaron las pruebas del registro clínico.");
