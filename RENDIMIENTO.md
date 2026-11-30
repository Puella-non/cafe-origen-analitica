# Rendimiento del motor de analítica (v1.0)

n = número de ventas (o de productos/días según la función). p = productos distintos (5). c = clientes recurrentes. k = clientes distintos (en `mejorSemana`, k = tamaño de la ventana). g = pares ciudad-producto distintos.
Espacio = memoria extra, sin contar el arreglo de entrada.

**Columna "Con 10.000 ventas":** *(medido)* sale de `node src/medir`; *(calculado)* sale de leer el código.

| Función | Qué hace | Tiempo | Espacio | Justificación | Con 10.000 ventas |
|---|---|---|---|---|---|
| totalVendido | Suma el valor de todas las ventas | O(n) | O(1) | Un ciclo y una variable | 10.000 operaciones (medido) |
| totalVendidoM | Igual, con `reduce` | O(n) | O(1) | Un `reduce`, sin arreglos nuevos | 10.000 pasos (calculado) |
| unidadesVendidas | Suma las unidades | O(n) | O(1) | Un ciclo y una variable | 10.000 pasos (calculado) |
| unidadesVendidasM | Igual, con `reduce` | O(n) | O(1) | Un `reduce`, sin arreglos nuevos | 10.000 pasos (calculado) |
| ventaMayor | Encuentra la venta de mayor valor | O(n) | O(1) | Un ciclo; guarda solo la mayor | 10.000 operaciones (medido) |
| ticketPromedio | Total ÷ ventas válidas | O(n) | O(1) | Un ciclo y dos variables | 10.000 pasos (calculado) |
| ventasPorCiudad | Total de una ciudad (ciclo) | O(n) | O(1) | Un ciclo y una variable | 10.000 pasos (calculado) |
| ventasPorCiudadM | Total de una ciudad (`filter` + `reduce`) | O(n) | O(n) | `filter` crea un arreglo de hasta n ventas | 2 recorridos, 1 arreglo (calculado) |
| totalCiudadCadena | Total de una ciudad con `map/filter/map/reduce` | O(n) | O(n) | 4 recorridos y 3 arreglos nuevos | 4 recorridos, 3 arreglos (calculado) |
| totalCiudadUnaPasada | Total de una ciudad en un solo ciclo | O(n) | O(1) | Un ciclo y dos variables | 10.000 pasos (calculado) |
| totalPorCiudad | Total vendido por cada ciudad | O(n) | O(1)* | Un ciclo; el objeto tiene 4 ciudades, no una por venta | 10.000 operaciones (medido) |
| unidadesPorProducto | Unidades por producto | O(n) | O(1)* | Un ciclo; el objeto tiene 5 productos | 10.000 pasos (calculado) |
| topProductosPorValor | Los k productos que más generan | O(n + p log p) | O(p) | Un ciclo para agrupar y luego ordena solo los p productos | 10.000 pasos + ordenar 5 productos (calculado) |
| ventasOrdenadasPorValor | Ventas de mayor a menor valor | O(n log n) | O(n) | Copia el arreglo y lo ordena | ≈ 130.000 pasos (calculado) |
| ventasDelDia | Ventas de una fecha | O(n) | O(n) | `filter` crea un arreglo nuevo | 10.000 pasos (calculado) |
| primeraVenta | Devuelve la primera venta | O(1) | O(1) | No tiene ciclo; solo mira la posición 0 | 1 operación (medido) |
| clientesRecurrentes | Clientes que compran más de una vez | O(n²) | O(c) | Ciclo dentro de ciclo; `includes` recorre otra lista | 49.995.000 comparaciones (calculado); ≈ 0,7 s (medido) |
| clientesRecurrentesSet | Clientes recurrentes con dos Set (vistos y recurrentes) | O(n) | O(k) | Un ciclo; `has` y `add` cuestan un paso | 10.000 pasos; 3,3 ms (medido) |
| comprasPorCliente | Cuántas compras hizo cada cliente (Map) | O(n) | O(k) | Un ciclo; `has`, `get` y `set` cuestan un paso | 10.000 pasos (calculado) |
| clientesRecurrentesMap | Clientes recurrentes a partir del Map | O(n) | O(k) | Un ciclo para contar y otro sobre el Map (k ≤ n) | 10.000 pasos; 3,3 ms (medido) |
| comboRegalo | Dos productos que suman el valor (fuerza bruta) | O(n²) | O(1) | Dos ciclos anidados sobre el catálogo. n = productos | 8 productos: 28 comparaciones (calculado) |
| comboRegaloMap | Dos productos que suman el valor (Map) | O(n) | O(n) | Un ciclo; busca el complemento con `has`. Guarda los precios vistos | 8 productos: máximo 8 pasos (calculado) |
| productoEstrellaPorCiudad | Producto más frecuente de cada ciudad | O(n) | O(g) | Un ciclo para contar y luego se recorren los conteos | 10.000 pasos (calculado) |
| primerClienteUnico | Primer cliente que compró una sola vez | O(n) | O(k) | Dos recorridos (2n) y un Map de conteos | 20.000 pasos (calculado) |
| mejorSemanaBruta | Mejor bloque de k días (suma cada bloque desde cero) | O(n · k) | O(1) | Cada bloque suma k días. n = días | 3,9 ms con 100.000 días y k = 7 (medido) |
| mejorSemana | Mejor bloque de k días (ventana deslizante) | O(n) | O(1) | Suma la primera ventana; luego suma el que entra y resta el que sale | 3,0 ms con 100.000 días y k = 7 (medido) |
| parMasCercano | Par de productos con la mayor suma sin pasar el presupuesto | O(n log n) | O(n) | Ordenar cuesta O(n log n); los dos punteros solo O(n). Copia el catálogo | 8 productos: ordenar y máximo 7 pasos (calculado) |

\* Es O(1) porque las ciudades y los productos son pocos y fijos. Si cada venta tuviera un grupo distinto, sería O(n).

## Evidencia medida

Operaciones contadas con `node src/medir`:

| n | totalVendido | totalPorCiudad | ventaMayor | primeraVenta |
|---|---|---|---|---|
| 100 | 100 | 100 | 100 | 1 |
| 1.000 | 1.000 | 1.000 | 1.000 | 1 |
| 10.000 | 10.000 | 10.000 | 10.000 | 1 |
| 100.000 | 100.000 | 100.000 | 100.000 | 1 |

Tiempo de `clientesRecurrentes` (cada vez que n se duplica, el tiempo se multiplica por cerca de 4):

| n | Tiempo |
|---|---|
| 1.000 | 9,44 ms |
| 2.000 | 27,80 ms |
| 4.000 | 106,80 ms |
| 8.000 | 487,56 ms |
| 16.000 | 1.861 ms |
| 100.000 | 90,13 s |

Con 1.000.000 de ventas tardaría unas 2,5 horas (estimado: 90,13 s × 10²).

## Proyección: tiempo para 1.000.000 de ventas

Método: las funciones lineales (O(n)) tardan 10 veces más cuando n se multiplica por 10 (de 100.000 a 1.000.000). Base: tiempos medidos con 100.000 ventas.

| Sección del reporte | Función | Medido con 100.000 | Proyección con 1.000.000 |
|---|---|---|---|
| Resumen general | totalVendido | 13,72 ms | ≈ 137 ms |
| Resumen general | unidadesVendidas | 4,41 ms | ≈ 44 ms |
| Resumen general | ticketPromedio | 9,52 ms | ≈ 95 ms |
| Resumen general | ventaMayor | 10,48 ms | ≈ 105 ms |
| Ventas por ciudad | totalPorCiudad | 37,84 ms | ≈ 378 ms |
| Unidades por producto | unidadesPorProducto | 9,17 ms | ≈ 92 ms |
| Top 3 productos | topProductosPorValor | 10,06 ms | ≈ 101 ms |
| Resumen de un día | ventasDelDia | 3,34 ms | ≈ 33 ms |
| Clientes recurrentes | clientesRecurrentes | 90,13 s | ≈ 9.013 s (≈ 2,5 horas) |

**Conclusión:** las cuatro secciones del reporte tardarían menos de un segundo con 1.000.000 de ventas. `clientesRecurrentes` es la única que tardaría horas, así que es la que se debe optimizar primero.

## Riesgos: de mayor a menor cuando crecen los datos

**Criterio:** una función es más riesgosa si su tiempo o su memoria crecen más rápido que los datos. Primero va el tiempo (cuadrático antes que lineal), y a igualdad de tiempo, la que usa más memoria (crece con n antes que constante). Las que no dependen de n son las de menor riesgo.

| Orden | Función | Riesgo | Por qué |
|---|---|---|---|
| 1 | clientesRecurrentes | Muy alto | O(n²): con 100.000 ventas tardó 90 s y con 1.000.000 tardaría horas |
| 2 | ventasOrdenadasPorValor | Medio-alto | O(n log n) en tiempo y copia todo el arreglo (O(n) de memoria) |
| 3 | totalCiudadCadena | Medio | O(n), pero hace 4 recorridos y crea 3 arreglos que crecen con n |
| 4 | ventasPorCiudadM | Medio | O(n), crea un arreglo con `filter` |
| 5 | ventasDelDia | Medio | O(n), crea un arreglo con `filter` (hasta n ventas) |
| 6 | topProductosPorValor | Bajo | O(n) para agrupar; ordena solo los productos (5) |
| 7 | totalPorCiudad, unidadesPorProducto | Bajo | O(n) en tiempo; memoria fija mientras haya pocas ciudades y productos |
| 8 | totalVendido, totalVendidoM, unidadesVendidas, unidadesVendidasM, ticketPromedio, ventaMayor, ventasPorCiudad, totalCiudadUnaPasada | Bajo | O(n) en tiempo y O(1) en memoria |
| 9 | primeraVenta | Mínimo | O(1): no depende de n |

**Nota:** `totalPorCiudad` y `unidadesPorProducto` subirían de riesgo si hubiera muchísimas ciudades o productos distintos, porque su memoria crecería.

## Plan de optimización: clientesRecurrentes

**Función de mayor riesgo:** `clientesRecurrentes` (O(n²): 90 s con 100.000 ventas, unas 2,5 horas con 1.000.000).

**¿Qué trabajo se repite?**
- Cada venta se compara con todas las que vienen después, solo para saber si el cliente ya apareció antes.
- Cada vez que hay una coincidencia, `includes` vuelve a recorrer la lista `recurrentes` desde el principio para ver si el cliente ya estaba.
- Un mismo cliente se busca una y otra vez, cuando bastaría con saberlo una sola vez.

**¿Qué información se podría guardar para no buscarla de nuevo?**
- Una "libreta" (un objeto) que anote cuántas veces ha comprado cada cliente: `{ C01: 3, C02: 2, C03: 2, ... }`.
- Se recorren las ventas una sola vez: por cada venta se suma 1 a la cuenta de su cliente. Buscar o actualizar un cliente en el objeto cuesta un solo paso, sin recorrer listas.
- Al final, los clientes recurrentes son los que tienen una cuenta mayor que 1.

**Mejora esperada (sin implementar todavía):**
- Tiempo: de O(n²) a O(n), un solo recorrido.
- Memoria: crece con el número de clientes distintos, pero ya no hay recorridos escondidos.
- Con 100.000 ventas pasaría de 90 s a una fracción de segundo.

**Cómo comprobaré que sirvió:** la nueva versión debe devolver los mismos clientes (C01, C02 y C03 con los datos del Día 1) y se medirá con los mismos tamaños (1.000 a 16.000 y 100.000), esperando que al duplicar n el tiempo también se duplique, no se cuadruplique.
--------------------------------------------------------------------------------------------------------------------------------------------------

## Comparación v0.1 vs v1.0 (reporte completo)

| Ventas | v0.1 | v1.0 | Mejora |
|---|---|---|---|
| 10.000 | 741,50 ms | 16,65 ms | ≈ 45 veces |
| 100.000 | 86.322 ms (1 min 26 s) | 150,26 ms | ≈ 575 veces |

La v0.1 usa `clientesRecurrentes` por fuerza bruta (O(n²)). La v1.0 la reemplaza por la versión con Set (O(n)) y además calcula cuatro análisis nuevos (estrella por ciudad, combo de regalo, cupón y mejor semana). Aun así es mucho más rápida: con 100.000 ventas tarda 150 ms, menos de 1 segundo, como exige el marketplace.
