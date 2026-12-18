const Recepcion = require("./Recepcion.js");

const turnosSabado = [
    { mascota: "Toby", horaLlegada: 480, tipo: "general", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: 485, tipo: "general", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: 490, tipo: "urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: 500, tipo: "general", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: 505, tipo: "urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: 520, tipo: "general", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: 540, tipo: "urgencia", motivo: "Dificultad para respirar" }
];

function simularAtencion(turnos, duracion = 20) {
    const llegadas = [...turnos].sort((a, b) => a.horaLlegada - b.horaLlegada);
    const recepcion = new Recepcion();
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
        atenciones.push({ ...turno, inicio: reloj, fin: reloj + duracion, minutosEspera });
        const grupo = esperas[turno.tipo];
        grupo.total += minutosEspera;
        grupo.cantidad++;
        reloj += duracion;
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

if (require.main === module) {
    mostrarReporte(simularAtencion(turnosSabado));
}

module.exports = { simularAtencion, mostrarReporte, turnosSabado };
