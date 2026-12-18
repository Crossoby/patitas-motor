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
