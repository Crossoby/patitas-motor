const assert = require("node:assert/strict");
const { catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require("../src/dominio/catalogo.js");

const [, cirugias, vacunas] = catalogo.subcategorias;
const [esterilizacion] = cirugias.subcategorias;
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };

assert.equal(buscarServicio(catalogo, "Consulta general").precio, 60000);
assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.equal(buscarServicio(vacia, "Gata"), null);
assert.deepEqual(rutaDeServicio(catalogo, "Consulta general"), ["Patitas", "Consultas", "Consulta general"]);
assert.deepEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
assert.equal(rutaDeServicio(vacia, "Gata"), null);
assert.equal(precioPaquete(vacunas), 117000);
assert.equal(precioPaquete(esterilizacion), 567000);
assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete(vacia), 0);
assert.deepEqual(serviciosEnRango(catalogo, 80000, 150000).map(({ nombre }) => nombre),
    ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"]);
assert.deepEqual(serviciosEnRango(catalogo, 280000, 280000).map(({ nombre }) => nombre), ["Gata"]);
assert.deepEqual(serviciosEnRango(catalogo, 1, 10), []);
assert.deepEqual(serviciosEnRango(vacia, 0, 100), []);

const conRetornoTemprano = {
    nombre: "Raíz",
    servicios: [{ nombre: "Primero", precio: 10 }],
    get subcategorias() {
        assert.fail("La búsqueda debía terminar en la raíz");
    }
};
assert.equal(buscarServicio(conRetornoTemprano, "Primero").precio, 10);
assert.deepEqual(rutaDeServicio(conRetornoTemprano, "Primero"), ["Raíz", "Primero"]);
console.log("OK · Búsqueda, rutas, paquetes y precios");
