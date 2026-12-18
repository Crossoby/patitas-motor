const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola.js");

const cola = new Cola();
const turnos = ["Lola", "Toby", "Mía", "Max", "Luna"].map((mascota, i) => ({
    mascota,
    tutor: "Tutor " + (i + 1),
    horaLlegada: 480 + i * 5,
    motivo: "Consulta general"
}));

assert.equal(cola.estaVacia(), true);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);

for (const turno of turnos) {
    cola.encolar(turno);
}
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente(), turnos[0]);
assert.equal(cola.tamanio(), 5);
for (const turno of turnos) {
    assert.equal(cola.desencolar(), turno);
}
assert.equal(cola.tamanio(), 0);
assert.equal(cola.estaVacia(), true);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
cola.encolar(turnos[0]);
assert.equal(cola.desencolar(), turnos[0]);
assert.equal(cola.desencolar(), null);
console.log("Pasaron las pruebas de Cola.");

if (process.argv.includes("--comparar")) {
    const cantidad = 100_000;
    const colaMedida = new Cola();
    const arreglo = [];
    console.time("Cola: encolar");
    for (let i = 0; i < cantidad; i++) colaMedida.encolar(i);
    console.timeEnd("Cola: encolar");
    console.time("Cola: desencolar");
    for (let i = 0; i < cantidad; i++) colaMedida.desencolar();
    console.timeEnd("Cola: desencolar");
    console.time("Arreglo: push");
    for (let i = 0; i < cantidad; i++) arreglo.push(i);
    console.timeEnd("Arreglo: push");
    console.time("Arreglo: shift");
    for (let i = 0; i < cantidad; i++) arreglo.shift();
    console.timeEnd("Arreglo: shift");
}
