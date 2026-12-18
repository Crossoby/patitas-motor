# Patitas

Motor en JavaScript para organizar los historiales clínicos y simular la recepción de la clínica veterinaria Patitas. Usa Node.js y módulos CommonJS. El código está en `src/`, las pruebas en `pruebas/` y las trazas y comparaciones en `bitacora.md`.

## v0.1 · Historiales clínicos

Cada mascota tiene una lista enlazada de atenciones. El reporte muestra el historial, la cantidad de atenciones, el costo total y la última vacunación registrada.

```sh
node src/reporte.js
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/registro.js
```

## v0.2 · Recepción

La recepción simula siete turnos de la mañana del sábado. El consultorio atiende primero las urgencias que ya llegaron y respeta el orden de llegada dentro de cada tipo. La simulación imprime las horas de atención, los tiempos de espera y los historiales actualizados. El editor clínico permite deshacer y rehacer cambios. El ejemplo deshace una atención guardada en la mascota equivocada y la registra en la correcta.

Desde la raíz del repositorio:

```sh
node src/simulacion.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/pila.js
node pruebas/editor.js
node pruebas/simulacion.js
```

Para reproducir la comparación de la cola enlazada y un arreglo con 100.000 turnos, ejecuta `node pruebas/cola.js --comparar`.
