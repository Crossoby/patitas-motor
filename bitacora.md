# Bitácora de Patitas

## 1. La consulta cero (Minirreto 1)

Lola es una gata de cuatro años. Cada atención queda en el campo `dato` de un nodo. El campo `siguiente` permite pasar a la próxima atención.

### Historial de Lola

```mermaid
flowchart LR
    H["cabeza"] --> A["02/02 · Vacunación anual"]
    A --> B["15/03 · Control de peso"]
    B --> C["20/05 · Limpieza dental"]
    C --> N["null"]
```

| Fecha | Costo | Acumulado |
| --- | ---: | ---: |
| 02/02 | $85.000 | $85.000 |
| 15/03 | $40.000 | $125.000 |
| 20/05 | $150.000 | $275.000 |

### ¿Qué pasa si se pierde el primer enlace?

```mermaid
flowchart LR
    H["cabeza"] --> A["02/02 · Vacunación anual"]
    A --> N["null"]
    B["15/03 · Control de peso"] --> C["20/05 · Limpieza dental"]
    C --> F["null"]
```

Al asignar `cabeza.siguiente = null`, el recorrido termina después de la vacunación. Desde la cabeza solo se alcanzan $85.000. Las otras dos atenciones siguen conectadas entre sí y la prueba conserva una referencia al control de peso. Al recuperar el enlace, el total vuelve a $275.000.

---

## 2. El historial como lista enlazada (Minirreto 2)

### Enlaces al agregar un nodo

X representa la atención nueva. Cada flecha lleva al nodo siguiente. En la lista vacía, `cabeza` y `cola` valen `null`.

| Operación | Antes | Después | Cabeza | Cola | Tamaño |
| --- | --- | --- | --- | --- | ---: |
| Agregar al inicio | ∅ | X → null | X | X | 1 |
| Agregar al final | ∅ | X → null | X | X | 1 |
| Agregar al inicio | A → null | X → A → null | X | A | 2 |
| Agregar al final | A → null | A → X → null | A | X | 2 |
| Agregar al inicio | A → B → null | X → A → B → null | X | B | 3 |
| Agregar al final | A → B → null | A → B → X → null | A | X | 3 |

Al inicio, X apunta a la cabeza anterior y luego la cabeza pasa a ser X. Al final, la cola anterior apunta a X y después X queda como cola. Si la lista estaba vacía, ambos extremos apuntan al mismo nodo. Cada inserción aumenta el tamaño en uno.

### Complejidad

| Método | Tiempo | Explicación |
| --- | --- | --- |
| `agregarAlInicio` | O(1) | Cambia la cabeza y, si es el primer nodo, también la cola. |
| `agregarAlFinal` | O(1) | Usa la referencia a la cola para enlazar el nuevo nodo directamente. |
| `recorrer` | O(n) | Visita los n nodos una vez si el callback toma tiempo constante. |
| `aArreglo` | O(n) | Copia los datos en orden y usa O(n) de espacio para el resultado. |
| `estaVacia` | O(1) | Comprueba si la cabeza es nula. |
| `obtenerTamanio` | O(1) | Lee el contador de nodos. |

Las pruebas comparan el orden, los extremos y el tamaño de cada lista. El último enlace siempre debe ser `null`.

---

## 3. Corregir el historial (Minirreto 3)

### Enlaces antes y después de eliminar

| Caso | Antes | Después | Referencia que cambia |
| --- | --- | --- | --- |
| Eliminar la cabeza A | A → B → C → null | B → C → null | La cabeza pasa a B. |
| Eliminar el nodo intermedio B | A → B → C → null | A → C → null | El siguiente de A pasa a ser C. |
| Eliminar la cola C | A → B → C → null | A → B → null | B queda como cola y su siguiente queda en null. |
| Eliminar el único nodo A | A → null | ∅ | Cabeza y cola quedan en null. |

Al eliminar una atención, el tamaño baja en uno. Si la lista está vacía o no hay coincidencias, se devuelve `null` y la lista queda igual.

### Insertar entre dos atenciones

Para pasar de A → C → null a A → B → C → null, primero guardo en B el enlace a C y después conecto A con B. Si A era la cola, B pasa a ser la nueva cola.

### Complejidad

| Método | Mejor caso | Peor caso | Motivo |
| --- | --- | --- | --- |
| `buscar` | O(1) | O(n) | Se detiene en la primera coincidencia. Puede llegar hasta el final. |
| `insertarDespuesDe` | O(1) | O(n) | Primero encuentra el nodo y después cambia los enlaces en tiempo constante. |
| `eliminar` | O(1) | O(n) | Conserva el nodo anterior para volver a conectar la cadena. |

Los tres métodos usan O(1) de espacio auxiliar y suponen que evaluar la condición cuesta O(1). Aunque la lista guarda la cola, desde ese nodo no se puede retroceder. Para eliminarla cuando hay varios nodos hay que recorrer la lista desde la cabeza hasta encontrar su antecesor.

### Casos de prueba

En `pruebas/lista.js` se revisan la lista vacía, el único nodo, la cabeza, un nodo intermedio, la cola y un dato inexistente. También se comprueba la inserción en medio y después de la cola, y que con datos repetidos solo se modifique la primera coincidencia.

---

## 4. Historiales completos (Minirreto 4)

### Composición de clases

`RegistroClinico` guarda un `Map` donde la clave es el nombre de la mascota y el valor es su `ListaEnlazada`. Cada lista contiene nodos con las atenciones en orden cronológico.

```mermaid
flowchart LR
    R["RegistroClinico (Map)"] --> L1["Lola (gata)"]
    R --> L2["Toby (perro)"]
    R --> L3["Mía (gata)"]
    L1 --> A1["02/02"] --> A2["15/03"] --> A3["20/05"] --> N1["null"]
    L2 --> B1["10/01"] --> B2["12/01"] --> B3["05/04"] --> N2["null"]
    L3 --> C1["18/02"] --> C2["25/02"] --> N3["null"]
```

### Resultados del reporte

| Mascota | Atenciones | Costo total | Última vacunación |
| --- | ---: | ---: | --- |
| Lola (gata) | 3 | $275.000 | 02/02 |
| Toby (perro) | 3 | $265.000 | 05/04 |
| Mía (gata) | 2 | $280.000 | sin registro |

### Casos borde

- Una mascota nueva crea su historial al registrar la primera atención.
- Una mascota sin historial devuelve `null` en `obtenerHistorial`.
- Mía no tiene vacunas, así que `buscar` devuelve `null` y el reporte escribe "sin registro".
- Una atención con costo 0 (control posquirúrgico de Mía) se registra y suma 0 al total.
- La última vacunación se obtiene con `buscar`: primero se cuentan las vacunas con `recorrer` y luego `buscar` se detiene en la última, sin usar índices.

### Lista enlazada vs. arreglo

`n` es el número de atenciones y `k` la posición buscada. La lista enlazada guarda `cabeza` y `cola`.

| Operación | Lista enlazada | Arreglo | Motivo |
| --- | --- | --- | --- |
| Agregar al final | O(1) | O(1) amortizado (`push`) | La lista usa la cola. El arreglo a veces debe crecer y copiar. |
| Agregar al inicio | O(1) | O(n) (`unshift`) | La lista solo cambia la cabeza. El arreglo desplaza todos los elementos. |
| Acceder a la atención k | O(k), hasta O(n) | O(1) | La lista debe recorrer desde la cabeza. El arreglo calcula la posición directamente. |
| Buscar por condición | O(n) | O(n) | En ambas hay que revisar los elementos hasta encontrar una coincidencia. |
| Eliminar la primera | O(1) | O(n) (`shift`) | La lista mueve la cabeza. El arreglo desplaza los demás elementos. |

La lista gana al insertar al inicio y eliminar la primera. El arreglo gana al acceder por posición. Para historiales que crecen al final y se recorren completos, ambas son adecuadas.

---

## 5. La sala de espera

| Operación | Frente → final | Frente | Final |
| --- | --- | --- | --- |
| Inicial | ∅ | null | null |
| Encolar a Lola | Lola → null | Lola | Lola |
| Encolar a Toby | Lola → Toby → null | Lola | Toby |
| Encolar a Mía | Lola → Toby → Mía → null | Lola | Mía |
| Desencolar a Lola | Toby → Mía → null | Toby | Mía |

La cola reutiliza `Nodo`. Encolar enlaza directamente desde el final y desencolar mueve el frente al siguiente nodo. Al sacar el último turno quedan ambas referencias en `null`. FIFO significa que sale primero el turno que entró primero.

### Medición con 100.000 turnos

Una ejecución de `node pruebas/cola.js --comparar` con Node.js v26.13.0 produjo estos resultados. Los tiempos varían entre ejecuciones.

| Operación | Cola enlazada | Arreglo |
| --- | --- | --- |
| Insertar 100.000 turnos | 9,367 ms · O(1) por operación | 2,083 ms · O(1) amortizado con `push` |
| Retirar 100.000 turnos | 1,353 ms · O(1) por operación | 513,599 ms · O(n) por operación con `shift` |

`shift` desplaza los elementos restantes. Retirar todos los elementos así cuesta O(n²), mientras que vaciar la cola enlazada cuesta O(n). Consultar el primer elemento, el tamaño y si está vacía cuesta O(1) en ambas representaciones. Ambas almacenan O(n) datos.

---

## 6. Urgencias primero

Cálculo manual para un consultorio con atenciones de 20 minutos. En cada inicio se registran primero todas las llegadas de esa hora o anteriores, y se toma el frente de urgencias si está disponible. Las llegadas durante una consulta esperan hasta que esta termina.

| Inicio | Llegada | Mascota | Tipo | Espera (min) |
| --- | --- | --- | --- | ---: |
| 8:00 | 8:00 | Toby | General | 0 |
| 8:20 | 8:10 | Luna | Urgencia | 10 |
| 8:40 | 8:25 | Kira | Urgencia | 15 |
| 9:00 | 9:00 | Rocky | Urgencia | 0 |
| 9:20 | 8:05 | Max | General | 75 |
| 9:40 | 8:20 | Simón | General | 80 |
| 10:00 | 8:40 | Nala | General | 80 |

A las 8:20 esperan Luna en urgencias y Max y Simón en generales. Sale Luna y los dos turnos generales siguen en su cola. A las 9:00 se registra a Rocky antes de elegir el siguiente turno, por lo que se atiende antes de Max, Simón y Nala.

Promedio de urgencias: 25 / 3 = 8,33 min. Promedio de generales: 235 / 4 = 58,75 min. Las pruebas de `pruebas/recepcion.js` comparan el orden, el inicio y la espera de cada turno con el cálculo manual.

---

## 7. Deshacer y rehacer

La pila usa nodos para leer y cambiar el tope en O(1), incluso al apilar. Con un arreglo, `push` es O(1) amortizado. Las acciones guardan la atención y la forma de restaurar su posición original. Cuando una acción nueva tiene éxito, se reemplaza la pila de rehacer por una vacía en O(1).

La traza muestra las pilas de abajo hacia arriba. `+A` significa agregar A y `−A` significa eliminar A.

| Paso | Historial (primero → último) | Deshacer (tope al final) | Rehacer (tope al final) |
| --- | --- | --- | --- |
| Agregar A | A | +A | ∅ |
| Agregar B | A, B | +A, +B | ∅ |
| Eliminar A | B | +A, +B, −A | ∅ |
| Deshacer | A, B | +A, +B | −A |
| Deshacer | A | +A | −A, +B |
| Rehacer | A, B | +A, +B | −A |
| Agregar C | A, B, C | +A, +B, +C | ∅ |
| Rehacer | A, B, C | +A, +B, +C | ∅ |

Mover una acción entre pilas cuesta O(1). Aplicarla o revertirla puede requerir un recorrido O(n) del historial de una mascota para eliminar o restaurar una atención en la posición correcta.

---

## 8. Recepción completa (v0.2)

Cada atención dura 20 minutos y se registra al terminar. Se conservan las atenciones de la v0.1. En la primera consulta, la atención de Toby se agrega por error al historial de Max; deshacer la retira de Max y un registro nuevo la incorpora al historial de Toby. Max recibe su atención de revisión de piel cuando le llega el turno. Al terminar hay siete atenciones nuevas en los historiales correctos y un intento adicional de llamar al siguiente muestra que la sala está vacía.

La consigna del sábado aporta horas, motivos y tipos de atención. Los historiales de la simulación muestran esos datos junto con los registros clínicos ya existentes.

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| Nodo | Enlace secuencial | Guarda el dato y la referencia siguiente | Crear o cambiar un enlace: O(1) |
| ListaEnlazada | Secuencial | Historial de una mascota | Agregar al inicio o final: O(1); buscar, eliminar por condición o recorrer: O(n) |
| Cola | FIFO | Turnos de urgencias o generales | Encolar, desencolar, consultar el frente y tamaño: O(1) |
| Pila | LIFO | Acciones de deshacer y rehacer | Apilar, desapilar, consultar el tope y tamaño: O(1) |
| RegistroClinico | Acceso por clave y listas secuenciales | Asocia cada mascota con su historial | Acceso por clave y registro al final: O(1) en promedio; listar m mascotas: O(m) |
| Recepcion | Prioridad entre dos colas FIFO | Decide a quién llamar | Registrar y llamar: O(1) |
| Editor | Dos pilas LIFO | Revierte y vuelve a aplicar cambios | Agregar: O(1) en promedio; eliminar por condición o restaurar una posición: O(n) en el peor caso |

Aquí `n` es la cantidad de atenciones del historial de una mascota. Mover una acción entre pilas cuesta O(1); el costo total de deshacer o rehacer depende de la operación sobre la lista. La simulación ordena `t` turnos por llegada en O(t log t) y procesa sus eventos en O(t), sin contar las operaciones del editor.

---

## 9. Catálogo anidado

| Función | Caso base (sin subcategorías) | Reducción | Combinación |
| --- | --- | --- | --- |
| `contarServicios` | Devuelve la cantidad local. | Cuenta cada subcategoría. | Suma los resultados a la cantidad local. |
| `listarCatalogo` | Imprime el nombre y los servicios locales. | Llama a la función para cada hija con un nivel más. | Imprime la categoría actual antes de sus hijas. |
| `profundidad` | Devuelve 1. | Calcula la profundidad desde cada hija. | Toma el máximo y suma el nivel actual. |

Traza de `contarServicios(Cirugías)`. La última columna va desde la primera llamada hasta la que está activa.

| Evento | Resultado parcial | Pila de llamadas |
| --- | ---: | --- |
| Entra a Cirugías | 0 | Cirugías |
| Entra a Esterilización | 2 | Cirugías → Esterilización |
| Regresa de Esterilización | 2 | Cirugías |
| Entra a Limpieza dental | 1 | Cirugías → Limpieza dental |
| Regresa de Limpieza dental | 3 | Cirugías |
| Regresa de Cirugías | 3 | Vacía |

El catálogo original tiene 9 servicios y 3 niveles contando la raíz. La prueba agrega Oftalmología dentro de Especializada en una copia y comprueba que aparecen 10 servicios, 4 niveles y la sangría del nuevo servicio.

---

## 10. Rutas y paquetes

La búsqueda visita primero los servicios locales y luego cada rama en profundidad. Al hallar Gata, devuelve el servicio y la ruta queda `Patitas → Cirugías → Esterilización → Gata`. Peluquería devuelve `null`. El filtro incluye los límites de precio y produce cinco resultados entre $80.000 y $150.000.

Cirugías suma $280.000 + $350.000 + $150.000 = $780.000. Con un descuento al final, el paquete cuesta $702.000. Si cada llamada aplica el descuento, Esterilización baja a $567.000 y Limpieza dental a $135.000. El descuento vuelve a aplicarse sobre $702.000 al regresar a Cirugías y deja un total incorrecto de $631.800.

Con `c` categorías, `s` servicios y profundidad `h`, la búsqueda, la suma y el filtro tardan O(c + s) en el peor caso y usan O(h) cuadros de llamada. La ruta usa O(h) para el resultado y el filtro usa O(k) adicional para devolver sus k coincidencias.

---

## 11. Historial recursivo

Cada auxiliar avanza por `siguiente`; al llegar a `null`, el conteo y la suma devuelven 0, la búsqueda devuelve `null` y la impresión termina. La búsqueda también termina en la primera coincidencia. Para imprimir al revés, cada llamada espera a que termine la siguiente y solo entonces imprime su atención. La pila de llamadas conserva los nodos pendientes.

En Lola, las llamadas de costo avanzaron de $85.000 a $40.000 y después a $150.000. Desde el nodo nulo regresaron 0 → $150.000 → $190.000 → $275.000. La impresión usó el mismo descenso y mostró las fechas 20/05, 15/03 y 02/02 en el regreso. Los resultados coinciden con los iterativos en Lola, Toby y Mía.

En Node.js v26.13.0, la lista de 100.000 nodos devolvió 100.000 con `obtenerTamanio()`. Al ejecutar `tamanioRecursivo()`, Node.js lanzó `RangeError: Maximum call stack size exceeded` antes de poder volver desde el último nodo. El auxiliar deja una llamada pendiente por nodo visitado, por lo que la profundidad crece en O(n) y supera la pila disponible.

| Operación | Iterativa (tiempo / memoria auxiliar) | Recursiva (tiempo / memoria auxiliar) | Versión usada por el motor |
| --- | --- | --- | --- |
| Tamaño | O(1) / O(1), con contador | O(n) / O(n) | Contador mantenido al insertar y eliminar. |
| Costo total | O(n) / O(1), con acumulador | O(n) / O(n) | Recorrido iterativo para historiales arbitrariamente largos. |
| Búsqueda | O(n) / O(1) | O(n) / O(n) | Búsqueda iterativa con salida temprana. |
| Imprimir al revés | O(n) / O(n), con un arreglo auxiliar | O(n) / O(n), con la pila de llamadas | El recorrido normal del motor sigue siendo iterativo. El método inverso de este ejercicio es recursivo para historiales cortos. |

La tabla usa el peor caso en las búsquedas. La alternativa iterativa inversa conserva el orden de los enlaces del historial.

---

## 12. Cierre de Patitas v1.0

| Minirreto | Resultado | Estructura y motivo |
| --- | --- | --- |
| 1 | Enlacé las atenciones de Lola. | Cada nodo guarda el dato y el enlace a la siguiente atención. |
| 2 | Implementé inserción y recorrido. | La lista guarda cabeza y cola para insertar en ambos extremos en O(1). |
| 3 | Agregué búsqueda, inserción intermedia y eliminación con casos borde. | La lista conserva el nodo anterior durante la eliminación para volver a unir la cadena. |
| 4 | Integré el registro y el reporte de los historiales. | Un Map encuentra el historial por mascota y cada lista mantiene el orden de sus atenciones. |
| 5 | Implementé y medí la cola de turnos. | FIFO respeta la llegada y el nodo de frente permite retirar sin desplazar datos. |
| 6 | Simulé urgencias y consultas con tiempos de espera. | Dos colas conservan el orden de cada grupo mientras la recepción da prioridad a urgencias. |
| 7 | Guardé acciones reversibles. | Dos pilas recuperan primero la acción más reciente y una acción nueva limpia la pila de rehacer. |
| 8 | Integré atención, corrección e historiales. | Recepción, editor y lista mantienen la prioridad, la reversibilidad y el historial de cada mascota. |
| 9 | Recorrí el catálogo y medí sus niveles. | Las categorías anidadas representan una jerarquía que se recorre con llamadas recursivas. |
| 10 | Obtuve rutas, paquetes y servicios por rango. | La búsqueda en profundidad se detiene al encontrar el servicio y la suma combina cada rama antes del descuento. |
| 11 | Comparé iteración y recursión sobre los historiales. | La lista ya forma una cadena recursiva y el experimento de 100.000 nodos muestra el límite práctico de la pila. |
| 12 | Reuní la demostración, la documentación y las pruebas. | Los módulos separan las estructuras reutilizables del dominio de la clínica. |

La demostración imprime los cinco bloques. Registra las siete atenciones en los historiales correctos, comprueba el salón vacío y muestra el paquete Cirugías por $702.000. La suite final reúne las pruebas de los tres días.
