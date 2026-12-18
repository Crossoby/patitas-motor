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
