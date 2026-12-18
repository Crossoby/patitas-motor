const Nodo = require("./Nodo.js");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nodo = new Nodo(dato);
        if (this.final === null) {
            this.frente = nodo;
        } else {
            this.final.siguiente = nodo;
        }
        this.final = nodo;
        this.cantidad++;
    }

    desencolar() {
        if (this.estaVacia()) {
            return null;
        }
        const { dato, siguiente } = this.frente;
        this.frente = siguiente;
        if (this.frente === null) {
            this.final = null;
        }
        this.cantidad--;
        return dato;
    }

    verFrente() {
        return this.frente === null ? null : this.frente.dato;
    }

    estaVacia() {
        return this.frente === null;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
