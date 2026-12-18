const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const { crearRegistroInicial } = require("../src/reporte.js");

const registro = crearRegistroInicial();
const esperado = [275000, 265000, 280000];
for (const [indice, mascota] of registro.obtenerMascotas().entries()) {
    const historial = registro.obtenerHistorial(mascota);
    let costo = 0;
    historial.recorrer((atencion) => { costo += atencion.costo; });
    assert.equal(historial.tamanioRecursivo(), historial.obtenerTamanio());
    assert.equal(historial.costoTotalRecursivo(), costo);
    assert.equal(costo, esperado[indice]);
    const objetivo = (atencion) => atencion.fecha === historial.cola.dato.fecha;
    assert.equal(historial.buscarRecursivo(objetivo), historial.buscar(objetivo));
    assert.equal(historial.buscarRecursivo(() => false), null);
    const salida = [];
    historial.imprimirAlReves((atencion) => salida.push(atencion));
    assert.deepEqual(salida, historial.aArreglo().reverse());
}

const vacia = new ListaEnlazada();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo(() => assert.fail("Lista vacía")), null);
vacia.imprimirAlReves(() => assert.fail("Lista vacía"));
vacia.agregarAlFinal({ costo: 0 });
vacia.agregarAlFinal({ motivo: "Atención sin costo informado" });
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo(() => true), vacia.cabeza.dato);

const larga = new ListaEnlazada();
for (let i = 0; i < 100_000; i++) {
    larga.agregarAlFinal({ costo: 1 });
}
assert.equal(larga.obtenerTamanio(), 100_000);
try {
    assert.equal(larga.tamanioRecursivo(), 100_000);
    console.log("OK · Este entorno completó las 100.000 llamadas");
} catch (error) {
    assert.ok(error instanceof RangeError && /call stack/i.test(error.message), String(error));
    console.log("OK · 100.000 nodos, " + error);
}
console.log("OK · Equivalencia entre lista iterativa y recursiva");
