const {
    catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, precioPaquete
} = require("./src/dominio/catalogo.js");
const { simularManana, mostrarReporte, mostrarHistoriales } = require("./src/simulacion.js");

console.log("1. Catálogo de servicios");
listarCatalogo(catalogo);
console.log(contarServicios(catalogo) + " servicios en " + profundidad(catalogo) + " niveles.");

console.log("\n2. Simulación de la mañana con urgencias");
const { reporte, registro, correccion, reaplicada, salaVacia } = simularManana();
mostrarReporte(reporte);
if (salaVacia) console.log("Sala vacía. No hay turnos pendientes.");

console.log("\n3. Corrección con deshacer y rehacer");
if (correccion?.corregida) {
    console.log("Se deshizo la atención en " + correccion.registradaEn
        + " y se registró en " + correccion.corregidaEn + ".");
}
if (reaplicada) console.log("Se deshizo y se rehízo el registro correcto.");

console.log("\n4. Historiales finales");
mostrarHistoriales(registro);

console.log("\n5. Búsqueda y precio del paquete");
const nombre = "Gata";
const servicio = buscarServicio(catalogo, nombre);
const ruta = rutaDeServicio(catalogo, nombre);
const cirugias = catalogo.subcategorias.find(({ nombre }) => nombre === ruta[1]);
console.log(ruta.join(" → ") + " · $" + servicio.precio.toLocaleString("es-CO"));
console.log("Paquete de " + cirugias.nombre + " · $" + precioPaquete(cirugias).toLocaleString("es-CO"));
