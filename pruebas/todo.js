const { spawnSync } = require("node:child_process");
const { join } = require("node:path");

const suites = [
    ["Nodo", "nodos.js"],
    ["Lista enlazada", "lista.js"],
    ["Registro clínico", "registro.js"],
    ["Cola", "cola.js"],
    ["Recepción", "recepcion.js"],
    ["Pila", "pila.js"],
    ["Editor", "editor.js"],
    ["Simulación", "simulacion.js"],
    ["Catálogo", "catalogo.js"],
    ["Búsqueda y paquetes", "busqueda-catalogo.js"],
    ["Lista recursiva", "recursion-lista.js"]
];

for (const [nombre, archivo] of suites) {
    const resultado = spawnSync(process.execPath, [join(__dirname, archivo)], { encoding: "utf8" });
    if (resultado.status === 0) {
        console.log("OK · " + nombre);
    } else {
        console.error("FALLA · " + nombre);
        console.error([resultado.error?.message, resultado.stderr, resultado.stdout].filter(Boolean).join("\n"));
        process.exitCode = 1;
    }
}
