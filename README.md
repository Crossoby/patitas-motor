# Patitas v1.0

Motor de consola para gestionar historiales de una clínica veterinaria, atender turnos con prioridad, corregir registros y consultar un catálogo de servicios. Funciona con JavaScript, Node.js 16 o posterior y módulos CommonJS. El proyecto usa únicamente módulos nativos de Node.js.

## Ejecutar desde cero

```sh
git clone https://github.com/Crossoby/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

La demostración muestra las cinco secciones del lanzamiento. Las pruebas imprimen `OK` por suite y devuelven un código distinto de cero si aparece `FALLA`.

| Versión | Funcionalidad | Comando |
| --- | --- | --- |
| v0.1 | Historiales clínicos y reporte de costos y vacunas | `node src/reporte.js` |
| v0.2 | Recepción prioritaria y corrección de registros | `node src/simulacion.js` |
| v1.0 | Catálogo recursivo y demostración integrada | `node demo.js` |

`src/estructuras/` contiene Nodo, ListaEnlazada, Cola y Pila. `src/dominio/` contiene RegistroClinico, Recepcion, Editor y el catálogo. Los comandos de reporte y simulación permanecen en `src/`. La [bitácora](bitacora.md) reúne las trazas, las decisiones y los casos borde de los 12 minirretos.

## Estructuras y complejidad

`n` es el tamaño de un historial, `m` el número de mascotas, `c` las categorías del catálogo, `s` los servicios, `h` la profundidad y `k` las coincidencias devueltas. El análisis supone que las condiciones y las operaciones locales tienen costo constante.

| Estructura | Uso en Patitas | Operaciones principales y tiempo | Memoria auxiliar |
| --- | --- | --- | --- |
| Nodo | Guarda un dato y su enlace siguiente. | Crear o cambiar un enlace O(1). | O(1) por nodo. |
| ListaEnlazada | Mantiene el orden de las atenciones. | Agregar en los extremos, leer tamaño y comprobar si está vacía O(1). Recorrer, buscar, insertar después de una coincidencia y eliminar O(n) en el peor caso. | O(1) auxiliar en las operaciones iterativas. Convertir a arreglo usa O(n). |
| ListaEnlazada recursiva | Compara el uso de la pila de llamadas. | Contar, sumar costos, buscar e imprimir al revés O(n) en el peor caso. | O(n) en la pila en el peor caso. |
| Cola | Atiende cada fila en orden de llegada (FIFO). | Encolar, desencolar, mirar el frente, leer tamaño y comprobar si está vacía O(1). | O(1) por operación. |
| Pila | Guarda acciones en orden inverso al de registro (LIFO). | Apilar, desapilar, mirar el tope, leer tamaño y comprobar si está vacía O(1). | O(1) por operación. |
| RegistroClinico (Map) | Encuentra el historial por mascota. | Obtener o registrar O(1) promedio. Enumerar mascotas O(m). | O(m) si se genera el arreglo de mascotas. |
| Recepcion | Atiende primero la cola de urgencias. | Registrar y llamar al siguiente O(1). | O(1) por operación. |
| Editor | Deshace y rehace cambios sin perder su posición. | Agregar O(1) promedio. Eliminar, deshacer o rehacer O(n) en el peor caso. | O(1) auxiliar por acción; el historial de acciones crece con las operaciones guardadas. |
| Catálogo jerárquico | Agrupa servicios y calcula rutas y paquetes. | Contar y calcular profundidad O(c). Buscar, obtener ruta, sumar, filtrar y listar O(c + s) visitas más el texto generado al listar. | O(h) de pila; la ruta usa O(h) de salida y el filtro O(k). |
