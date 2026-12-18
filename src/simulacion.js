const Recepcion = require("./dominio/Recepcion.js");
const Editor = require("./dominio/Editor.js");
const { crearRegistroInicial } = require("./reporte.js");

const turnosSabado = [
    { mascota: "Toby", horaLlegada: 480, tipo: "general", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: 485, tipo: "general", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: 490, tipo: "urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: 500, tipo: "general", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: 505, tipo: "urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: 520, tipo: "general", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: 540, tipo: "urgencia", motivo: "Dificultad para respirar" }
];

function simularAtencion(turnos, duracion = 20, {
    recepcion = new Recepcion(),
    alTerminar = () => {}
} = {}) {
    const llegadas = [...turnos].sort((a, b) => a.horaLlegada - b.horaLlegada);
    const atenciones = [];
    const esperas = {
        urgencia: { total: 0, cantidad: 0 },
        general: { total: 0, cantidad: 0 }
    };
    let indice = 0;
    let reloj = llegadas[0]?.horaLlegada ?? 0;
    let pendientes = 0;

    while (indice < llegadas.length || pendientes > 0) {
        if (pendientes === 0 && indice < llegadas.length) {
            reloj = Math.max(reloj, llegadas[indice].horaLlegada);
        }
        while (indice < llegadas.length && llegadas[indice].horaLlegada <= reloj) {
            recepcion.registrarLlegada(llegadas[indice]);
            indice++;
            pendientes++;
        }

        const turno = recepcion.llamarSiguiente();
        pendientes--;
        const minutosEspera = reloj - turno.horaLlegada;
        const atencion = { ...turno, inicio: reloj, fin: reloj + duracion, minutosEspera };
        atenciones.push(atencion);
        const grupo = esperas[turno.tipo];
        grupo.total += minutosEspera;
        grupo.cantidad++;
        reloj = atencion.fin;
        alTerminar(atencion);
    }

    const promedios = {};
    for (const [tipo, { total, cantidad }] of Object.entries(esperas)) {
        promedios[tipo] = cantidad === 0 ? null : total / cantidad;
    }

    return { atenciones, promedios };
}

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = String(minutos % 60).padStart(2, "0");
    return horas + ":" + resto;
}

function mostrarReporte({ atenciones, promedios }) {
    console.log("Orden de atención y tiempos de espera");
    console.table(atenciones.map(({ mascota, tipo, horaLlegada, inicio, fin, minutosEspera }) => ({
        mascota,
        tipo,
        llegada: formatearHora(horaLlegada),
        inicio: formatearHora(inicio),
        fin: formatearHora(fin),
        minutosEspera
    })));
    for (const [tipo, promedio] of Object.entries(promedios)) {
        const texto = promedio === null ? "sin atenciones" : promedio.toFixed(2) + " min";
        console.log("Espera promedio (" + tipo + "): " + texto);
    }
}

function nombreHistorial(mascota) {
    return mascota === "Toby" ? "Toby (perro)" : mascota;
}

function simularManana() {
    const registro = crearRegistroInicial();
    const recepcion = new Recepcion();
    const editor = new Editor(registro);
    let correccion;
    let reaplicada = false;

    const reporte = simularAtencion(turnosSabado, 20, {
        recepcion,
        alTerminar(turno) {
            const { mascota, ...atencion } = turno;
            // Toby ya tiene historial en la v0.1 bajo este nombre.
            const historial = nombreHistorial(mascota);
            if (mascota === "Toby") {
                editor.agregar("Max", atencion);
                const corregida = editor.deshacer();
                correccion = { registradaEn: "Max", corregidaEn: historial, corregida };
            }
            editor.agregar(historial, atencion);
            if (mascota === "Toby" && editor.deshacer()) {
                reaplicada = editor.rehacer();
            }
        }
    });

    const salaVacia = recepcion.llamarSiguiente() === null;
    return { reporte, registro, correccion, reaplicada, salaVacia };
}

function mostrarHistoriales(registro, atenciones) {
    const nombres = atenciones
        ? atenciones.map(({ mascota }) => nombreHistorial(mascota))
        : registro.obtenerMascotas();
    for (const nombre of new Set(nombres)) {
        console.log("Historial de " + nombre);
        registro.obtenerHistorial(nombre).recorrer(({ fecha, inicio, fin, motivo }) => {
            const momento = fecha ?? formatearHora(inicio) + "–" + formatearHora(fin);
            console.log("  " + momento + " · " + motivo);
        });
    }
}

if (require.main === module) {
    const { reporte, registro, correccion, salaVacia } = simularManana();
    mostrarReporte(reporte);
    if (correccion?.corregida) {
        console.log("Corrección: se deshizo el registro en " + correccion.registradaEn
            + " y se guardó en " + correccion.corregidaEn + ".");
    }
    mostrarHistoriales(registro, reporte.atenciones);
    if (salaVacia) {
        console.log("Sala vacía: no hay turnos pendientes.");
    }
}

module.exports = { simularAtencion, simularManana, mostrarReporte, mostrarHistoriales, turnosSabado };
