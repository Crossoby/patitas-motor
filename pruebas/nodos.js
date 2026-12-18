const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo.js");

const vacunacion = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const control = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

const limpieza = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

const cabeza = vacunacion;
vacunacion.siguiente = control;
control.siguiente = limpieza;

function costoTotal(primero) {
    let total = 0;
    let actual = primero;

    while (actual !== null) {
        total += actual.dato.costo;
        actual = actual.siguiente;
    }

    return total;
}

console.log("Historial de Lola");
let actual = cabeza;
while (actual !== null) {
    const { fecha, motivo, veterinario, costo } = actual.dato;
    console.log(fecha, motivo, veterinario, "$" + costo.toLocaleString("es-CO"));
    actual = actual.siguiente;
}

const total = costoTotal(cabeza);
assert.equal(total, 275000);
console.log("Costo total $" + total.toLocaleString("es-CO"));

cabeza.siguiente = null;
assert.equal(costoTotal(cabeza), 85000);

cabeza.siguiente = control;
assert.equal(costoTotal(cabeza), 275000);
