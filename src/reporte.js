const RegistroClinico = require("./dominio/RegistroClinico.js");

const formatoPesos = (valor) => "$" + valor.toLocaleString("es-CO");

const datos = [
    ["Lola (gata)", "02/02", "Vacunación anual", "Dra. Ríos", 85000],
    ["Lola (gata)", "15/03", "Control de peso", "Dr. Gómez", 40000],
    ["Lola (gata)", "20/05", "Limpieza dental", "Dra. Ríos", 150000],
    ["Toby (perro)", "10/01", "Consulta por cojera", "Dr. Gómez", 60000],
    ["Toby (perro)", "12/01", "Radiografía de pata", "Dr. Gómez", 120000],
    ["Toby (perro)", "05/04", "Vacunación anual", "Dra. Ríos", 85000],
    ["Mía (gata)", "18/02", "Esterilización", "Dra. Ríos", 280000],
    ["Mía (gata)", "25/02", "Control posquirúrgico", "Dra. Ríos", 0]
];

function crearRegistroInicial() {
    const registro = new RegistroClinico();
    for (const [mascota, fecha, motivo, veterinario, costo] of datos) {
        registro.registrarAtencion(mascota, { fecha, motivo, veterinario, costo });
    }
    return registro;
}

const esVacuna = (atencion) => atencion.motivo === "Vacunación anual";

// Devuelve la última vacunación usando buscar, sin índices.
function ultimaVacuna(historial) {
    let total = 0;
    historial.recorrer((atencion) => {
        if (esVacuna(atencion)) total++;
    });

    let vistas = 0;
    return historial.buscar((atencion) => esVacuna(atencion) && ++vistas === total);
}

function generarReporte(registro) {
    for (const mascota of registro.obtenerMascotas()) {
        const historial = registro.obtenerHistorial(mascota);
        let costoTotal = 0;

        console.log("Historial de " + mascota);
        historial.recorrer(({ fecha, motivo, veterinario, costo }) => {
            console.log("  " + fecha, motivo, veterinario, formatoPesos(costo));
            costoTotal += costo;
        });

        const vacuna = ultimaVacuna(historial);
        console.log("  Atenciones: " + historial.obtenerTamanio());
        console.log("  Costo total: " + formatoPesos(costoTotal));
        console.log("  Última vacunación: " + (vacuna ? vacuna.fecha : "sin registro"));
        console.log();
    }
}

if (require.main === module) {
    generarReporte(crearRegistroInicial());
}

module.exports = { crearRegistroInicial };
