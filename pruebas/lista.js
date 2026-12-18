const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada.js");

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
