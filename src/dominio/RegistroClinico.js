const ListaEnlazada = require("../estructuras/ListaEnlazada.js");

class RegistroClinico {
    constructor() {
        // Clave: nombre de la mascota. Valor: ListaEnlazada con sus atenciones.
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }

        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    eliminarHistorialVacio(mascota) {
        const historial = this.obtenerHistorial(mascota);
        return historial !== null && historial.estaVacia() && this.historiales.delete(mascota);
    }

    obtenerMascotas() {
        return [...this.historiales.keys()];
    }
}

module.exports = RegistroClinico;
