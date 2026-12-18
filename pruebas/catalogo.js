const assert = require("node:assert/strict");
const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/dominio/catalogo.js");

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
const lineas = [];
listarCatalogo(catalogo, 0, (linea) => lineas.push(linea));
assert.deepEqual(lineas.filter((linea) => linea.includes("·")).length, 9);
assert.ok(lineas.includes("    Especializada"));
assert.ok(lineas.includes("      Gata · $280.000"));

// Se amplía una copia para comprobar ambos catálogos en la misma prueba.
const ampliado = JSON.parse(JSON.stringify(catalogo));
const [consultas] = ampliado.subcategorias;
const [especializada] = consultas.subcategorias;
especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen ocular", precio: 160000 }],
    subcategorias: []
});
const ampliadoListado = [];
listarCatalogo(ampliado, 0, (linea) => ampliadoListado.push(linea));
assert.equal(contarServicios(ampliado), 10);
assert.equal(profundidad(ampliado), 4);
assert.ok(ampliadoListado.includes("      Oftalmología"));
assert.ok(ampliadoListado.includes("        Examen ocular · $160.000"));
assert.equal(contarServicios(catalogo), 9);
console.log("OK · Catálogo, sangría y profundidad");
