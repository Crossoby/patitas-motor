const assert = require("node:assert/strict");
const Pila = require("../src/estructuras/Pila.js");

const pila = new Pila();
assert.equal(pila.estaVacia(), true);
assert.equal(pila.verTope(), null);
assert.equal(pila.desapilar(), null);
pila.apilar("A");
pila.apilar("B");
pila.apilar("C");
assert.equal(pila.estaVacia(), false);
assert.equal(pila.verTope(), "C");
assert.equal(pila.tamanio(), 3);
assert.deepEqual([pila.desapilar(), pila.desapilar(), pila.desapilar()], ["C", "B", "A"]);
assert.equal(pila.tamanio(), 0);
assert.equal(pila.tope, null);
assert.equal(pila.desapilar(), null);
console.log("Pasaron las pruebas de Pila.");
