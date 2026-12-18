const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [{
                nombre: "Especializada",
                servicios: [
                    { nombre: "Dermatología", precio: 110000 },
                    { nombre: "Cardiología", precio: 130000 }
                ],
                subcategorias: []
            }]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }
    return total;
}

function listarCatalogo(categoria, nivel = 0, escribir = console.log) {
    const sangria = " ".repeat(nivel * 2);
    escribir(sangria + categoria.nombre);
    for (const { nombre, precio } of categoria.servicios) {
        escribir(sangria + "  " + nombre + " · $" + precio.toLocaleString("es-CO"));
    }
    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1, escribir);
    }
}

function profundidad(categoria) {
    let niveles = 1;
    for (const subcategoria of categoria.subcategorias) {
        niveles = Math.max(niveles, 1 + profundidad(subcategoria));
    }
    return niveles;
}

// Cada resultado conserva su servicio. La búsqueda arma la ruta al volver.
function encontrarServicio(categoria, nombre, ruta) {
    const servicio = categoria.servicios.find((item) => item.nombre === nombre);
    if (servicio !== undefined) {
        ruta?.push(nombre, categoria.nombre);
        return servicio;
    }
    for (const subcategoria of categoria.subcategorias) {
        const encontrado = encontrarServicio(subcategoria, nombre, ruta);
        if (encontrado !== null) {
            ruta?.push(categoria.nombre);
            return encontrado;
        }
    }
    return null;
}

function buscarServicio(categoria, nombre) {
    return encontrarServicio(categoria, nombre);
}

function rutaDeServicio(categoria, nombre) {
    const ruta = [];
    return encontrarServicio(categoria, nombre, ruta) === null ? null : ruta.reverse();
}

function sumarPrecios(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }
    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }
    return total;
}

function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 9 / 10;
}

function serviciosEnRango(categoria, min, max) {
    const coincidencias = [];

    function recorrer(actual) {
        for (const servicio of actual.servicios) {
            if (servicio.precio >= min && servicio.precio <= max) {
                coincidencias.push(servicio);
            }
        }
        for (const subcategoria of actual.subcategorias) {
            recorrer(subcategoria);
        }
    }

    recorrer(categoria);
    return coincidencias;
}

module.exports = {
    catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
};
