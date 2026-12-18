const assert = require("node:assert/strict");
const Recepcion = require("../src/dominio/Recepcion.js");
const { simularAtencion, turnosSabado } = require("../src/simulacion.js");

const recepcion = new Recepcion();
assert.equal(recepcion.llamarSiguiente(), null);
const [toby, max, luna] = turnosSabado;
for (const turno of [toby, max, luna]) {
    recepcion.registrarLlegada(turno);
}
for (const turno of [luna, toby, max]) {
    assert.equal(recepcion.llamarSiguiente(), turno);
}
assert.equal(recepcion.llamarSiguiente(), null);

const { atenciones, promedios } = simularAtencion(turnosSabado);
assert.deepEqual(atenciones.map(({ mascota, inicio, minutosEspera }) => [mascota, inicio, minutosEspera]), [
    ["Toby", 480, 0],
    ["Luna", 500, 10],
    ["Kira", 520, 15],
    ["Rocky", 540, 0],
    ["Max", 560, 75],
    ["Simón", 580, 80],
    ["Nala", 600, 80]
]);
assert.deepEqual(promedios, { urgencia: 25 / 3, general: 235 / 4 });
assert.ok(atenciones.every(({ inicio, horaLlegada, fin }) => inicio >= horaLlegada && fin === inicio + 20));

const conPausa = simularAtencion([turnosSabado[6], toby]);
assert.deepEqual(conPausa.atenciones.map(({ inicio }) => inicio), [480, 540]);
assert.deepEqual(simularAtencion([]), { atenciones: [], promedios: { urgencia: null, general: null } });
console.log("Pasaron las pruebas de recepción y tiempos de espera.");
