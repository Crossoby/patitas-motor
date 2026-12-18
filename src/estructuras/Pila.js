const Nodo = require("./Nodo.js");

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nodo = new Nodo(dato);
        nodo.siguiente = this.tope;
        this.tope = nodo;
        this.cantidad++;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }
        const { dato, siguiente } = this.tope;
        this.tope = siguiente;
        this.cantidad--;
        return dato;
    }

    verTope() {
        return this.tope === null ? null : this.tope.dato;
    }

    estaVacia() {
        return this.tope === null;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Pila;
