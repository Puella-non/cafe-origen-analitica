# Café Origen: Motor de analítica de ventas (v1.0)

## Descripción

Motor de análisis de ventas para Café Origen, hecho en JavaScript (Node.js). Lee un registro de ventas y genera un reporte legible en la consola, sin abrir ni modificar el código. Con 100.000 ventas responde en menos de un segundo (cerca de 150 ms), como exige el marketplace.

Cada venta tiene: `id`, `fecha`, `cliente`, `producto`, `ciudad`, `cantidad` y `precio` (precio por unidad en pesos colombianos).

## Cómo ejecutarlo

Requisito: tener [Node.js](https://nodejs.org) instalado. Desde la carpeta del proyecto:

```bash
node src/reporte.js            # reporte con los datos reales del Día 1 (12 ventas)
node src/reporte.js 100000     # reporte con 100.000 ventas generadas al azar
```

Otros comandos:

```bash
node src/verificar.js   # comprueba que las versiones de cada función den el mismo resultado (OK / DIFERENTE)
node src/medir.js       # mide operaciones y tiempos, y compara la v0.1 con la v1.0
node src/explorar.js    # muestra los datos originales en una tabla
node src/depurar.js     # reproduce los errores reportados por la gerente y su corrección
```

## ¿Qué preguntas responde?

- ¿Cuánto se vendió en total, cuántas unidades y cuál es el ticket promedio?
- ¿Cuál fue la venta de mayor valor?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué dos productos suman exactamente una tarjeta regalo de $87.000?
- ¿A qué cliente enviar un cupón de regreso (el primero que compró una sola vez)?
- ¿Cuál fue la mejor semana de ventas del mes?
- ¿Cómo le fue a un día específico (incluso un día sin ventas)?

## Estructura del proyecto

```
cafe-origen-analitica/
  README.md          Documentación del producto
  RENDIMIENTO.md     Informe técnico: complejidad, mediciones, riesgos y comparación v0.1 vs v1.0
  bitacora.md        Decisiones, pruebas, trazas y depuración
  src/
    datos.js           Registro de ventas reales (Día 1)
    catalogo.js        Catálogo de 8 productos con su precio
    generador.js       Genera n ventas al azar para pruebas de volumen
    analitica.js       Funciones base: totales, grupos, top, ventas del día
    recurrentes.js     Clientes recurrentes: fuerza bruta, con Set y con Map
    optimizadas.js     Combo de regalo, producto estrella, cliente para cupón, mejor semana, par más cercano
    instrumentadas.js  Versiones que cuentan operaciones
    reporte.js         Reporte final por consola
    verificar.js       Comprueba que las versiones coincidan
    medir.js           Mediciones de operaciones y tiempo
    explorar.js        Muestra los datos tal cual
    depurar.js         Reproduce y demuestra la corrección de los errores reportados
```

## Decisiones de diseño

- **Sin ventas:** los totales y el ticket promedio devuelven `0`, `ventaMayor` devuelve `null`, las agrupaciones devuelven `{}` y el top devuelve `[]`.
- **Ciudades:** se normalizan (sin espacios ni diferencias de mayúsculas), así que "Bogotá" y "Bogotá " son el mismo grupo.
- **Empates:** en el producto estrella gana el que apareció primero.
- **Datos originales:** ninguna función modifica el arreglo `ventas`.

## Limitaciones

- Las fechas se comparan como texto exacto en formato `AAAA-MM-DD`.
- La sección "Mejor semana" usa siempre los totales diarios fijos de septiembre.
- Con datos generados, los resultados cambian en cada ejecución porque son aleatorios.