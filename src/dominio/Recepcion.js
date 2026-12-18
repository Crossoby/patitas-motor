const Cola = require("../estructuras/Cola.js");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        const cola = turno.tipo === "urgencia" ? this.urgencias : this.generales;
        cola.encolar(turno);
    }

    llamarSiguiente() {
        return this.urgencias.estaVacia()
            ? this.generales.desencolar()
            : this.urgencias.desencolar();
    }
}

module.exports = Recepcion;
