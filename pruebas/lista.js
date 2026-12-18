const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

function verificarLista(lista, esperados) {
    assert.equal(lista.estaVacia(), esperados.length === 0);
    assert.equal(lista.obtenerTamanio(), esperados.length);

    if (esperados.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
    } else {
        assert.equal(lista.cabeza.dato, esperados[0]);
        assert.equal(lista.cola.dato, esperados.at(-1));
        assert.equal(lista.cola.siguiente, null);
    }

    let actual = lista.cabeza;
    for (const dato of esperados) {
        assert.equal(actual.dato, dato);
        if (actual.siguiente === null) {
            assert.equal(actual, lista.cola);
        }
        actual = actual.siguiente;
    }

    assert.equal(actual, null);
    assert.deepEqual(lista.aArreglo(), esperados);
}

function crearLista(datos) {
    const lista = new ListaEnlazada();
    verificarLista(lista, []);

    const esperados = [];
    for (const dato of datos) {
        lista.agregarAlFinal(dato);
        esperados.push(dato);
        verificarLista(lista, esperados);
    }

    return lista;
}

function probarInserciones() {
    for (const datos of [[], ["A"], ["A", "B"]]) {
        const inicio = crearLista(datos);
        inicio.agregarAlInicio("X");
        verificarLista(inicio, ["X", ...datos]);

        const final = crearLista(datos);
        final.agregarAlFinal("X");
        verificarLista(final, [...datos, "X"]);
    }
}

probarInserciones();
console.log("Pasaron los seis casos de inserción.");

function probarEliminaciones() {
    const casos = [
        { datos: [], quitar: "A", resultado: null, quedan: [] },
        { datos: ["A"], quitar: "A", resultado: "A", quedan: [] },
        { datos: ["A", "B", "C"], quitar: "A", resultado: "A", quedan: ["B", "C"] },
        { datos: ["A", "B", "C"], quitar: "B", resultado: "B", quedan: ["A", "C"] },
        { datos: ["A", "B", "C"], quitar: "C", resultado: "C", quedan: ["A", "B"] },
        { datos: ["A", "B"], quitar: "X", resultado: null, quedan: ["A", "B"] },
        { datos: ["A", "B", "A"], quitar: "A", resultado: "A", quedan: ["B", "A"] }
    ];

    for (const caso of casos) {
        const lista = crearLista(caso.datos);
        const eliminado = lista.eliminar((dato) => dato === caso.quitar);
        assert.equal(eliminado, caso.resultado);
        verificarLista(lista, caso.quedan);

        lista.agregarAlFinal("D");
        verificarLista(lista, [...caso.quedan, "D"]);
    }
}

function probarBusquedaEInsercion() {
    const lista = crearLista([]);
    const esA = (dato) => dato === "A";
    assert.equal(lista.buscar(esA), null);
    assert.equal(lista.insertarDespuesDe(esA, "B"), false);
    verificarLista(lista, []);

    lista.agregarAlInicio("A");
    verificarLista(lista, ["A"]);
    assert.equal(lista.insertarDespuesDe(esA, "C"), true);
    verificarLista(lista, ["A", "C"]);
    assert.equal(lista.insertarDespuesDe(esA, "B"), true);
    verificarLista(lista, ["A", "B", "C"]);

    assert.equal(lista.buscar((dato) => dato !== "A"), "B");
    assert.equal(lista.buscar((dato) => dato === "X"), null);
    assert.equal(lista.insertarDespuesDe((dato) => dato === "X", "D"), false);
    verificarLista(lista, ["A", "B", "C"]);

    const repetidos = crearLista(["A", "A"]);
    assert.equal(repetidos.insertarDespuesDe(esA, "X"), true);
    verificarLista(repetidos, ["A", "X", "A"]);
}

probarEliminaciones();
probarBusquedaEInsercion();
console.log("Pasaron las pruebas de búsqueda, inserción intermedia y eliminación.");
