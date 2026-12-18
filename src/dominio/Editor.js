const Pila = require("../estructuras/Pila.js");

function posicionBuscada(posicion) {
    let indice = 0;
    return () => indice++ === posicion;
}

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const historialAnterior = this.registro.obtenerHistorial(mascota);
        const posicion = historialAnterior?.obtenerTamanio() ?? 0;
        const aplicar = () => this.registro.registrarAtencion(mascota, atencion);

        aplicar();
        this.guardarAccion({
            aplicar,
            revertir: () => {
                this.registro.obtenerHistorial(mascota).eliminar(posicionBuscada(posicion));
                if (historialAnterior === null) {
                    this.registro.eliminarHistorialVacio(mascota);
                }
            }
        });
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        let posicion = -1;
        let encontrada = false;
        const atencion = historial.eliminar((dato) => {
            posicion++;
            encontrada = condicion(dato);
            return encontrada;
        });
        if (!encontrada) {
            return null;
        }

        this.guardarAccion({
            aplicar: () => this.registro.obtenerHistorial(mascota).eliminar(posicionBuscada(posicion)),
            revertir: () => {
                const actual = this.registro.obtenerHistorial(mascota);
                if (posicion === 0) {
                    actual.agregarAlInicio(atencion);
                } else {
                    actual.insertarDespuesDe(posicionBuscada(posicion - 1), atencion);
                }
            }
        });
        return atencion;
    }

    guardarAccion(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) {
            return false;
        }
        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) {
            return false;
        }
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }
}

module.exports = Editor;
