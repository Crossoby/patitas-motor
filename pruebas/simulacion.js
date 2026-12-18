const assert = require("node:assert/strict");
const { simularManana } = require("../src/simulacion.js");

const { reporte, registro, correccion, reaplicada, salaVacia } = simularManana();
assert.deepEqual(correccion, { registradaEn: "Max", corregidaEn: "Toby (perro)", corregida: true });
assert.equal(reaplicada, true);
assert.equal(salaVacia, true);
assert.equal(reporte.atenciones.length, 7);

const nuevas = [];
for (const mascota of registro.obtenerMascotas()) {
    registro.obtenerHistorial(mascota).recorrer(({ inicio, motivo, fin }) => {
        if (inicio !== undefined) {
            nuevas.push({ mascota, inicio, motivo, fin });
        }
    });
}

assert.deepEqual(nuevas.sort((a, b) => a.inicio - b.inicio), reporte.atenciones.map((atencion) => ({
    mascota: atencion.mascota === "Toby" ? "Toby (perro)" : atencion.mascota,
    inicio: atencion.inicio,
    motivo: atencion.motivo,
    fin: atencion.fin
})));
assert.equal(registro.obtenerHistorial("Max").obtenerTamanio(), 1);
assert.equal(registro.obtenerHistorial("Toby (perro)").obtenerTamanio(), 4);
assert.equal(registro.obtenerHistorial("Lola (gata)").obtenerTamanio(), 3);
assert.equal(registro.obtenerHistorial("Mía (gata)").obtenerTamanio(), 2);
console.log("Pasaron las pruebas de la simulación integrada.");
