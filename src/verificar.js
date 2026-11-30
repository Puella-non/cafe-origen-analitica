const ventas = require("./datos");
const funciones = require("./analitica");
const { generarVentas } = require("./generador");
const { clientesRecurrentes, clientesRecurrentesSet, clientesRecurrentesMap } = require("./recurrentes");
const { mejorSemanaBruta, mejorSemana } = require("./optimizadas");

function comparar(nombre, resultadoCiclo, resultadoMetodo) {
  const estado = resultadoCiclo === resultadoMetodo ? "OK" : "DIFERENTE";
  console.log(`${nombre}: ${estado} (ciclo=${resultadoCiclo}, métodos=${resultadoMetodo})`);
}

const casos = [
  { etiqueta: "completo", datos: ventas },
  { etiqueta: "un elemento", datos: [ventas[2]] },
  { etiqueta: "vacío", datos: [] },
];

for (const caso of casos) {
  console.log(`--- Entrada: ${caso.etiqueta} ---`);
  comparar("totalVendido", funciones.totalVendido(caso.datos), funciones.totalVendidoM(caso.datos));
  comparar("unidadesVendidas", funciones.unidadesVendidas(caso.datos), funciones.unidadesVendidasM(caso.datos));
  comparar("ventasPorCiudad", funciones.ventasPorCiudad(caso.datos, "medellín"), funciones.ventasPorCiudadM(caso.datos, "medellín"));
  
  comparar(
  "totalCiudadCadena",                                       // nombre que se muestra en pantalla
  funciones.ventasPorCiudad(caso.datos, "medellín"),         // resultado de la versión con ciclo (la de referencia)
  funciones.totalCiudadCadena(caso.datos, "medellín")        // resultado de la versión con cadena (la nueva)
  );

  comparar("totalCiudadUnaPasada", funciones.ventasPorCiudad(caso.datos, "medellín"), funciones.totalCiudadUnaPasada(caso.datos, "medellín"));
}

// Comprobar que ventas conserva su orden original
const idsAntes = ventas.map(v => v.id).join(",");

funciones.topProductosPorValor(ventas, 3);
funciones.ventasOrdenadasPorValor(ventas);

const idsDespues = ventas.map(v => v.id).join(",");
console.log(`Orden de ventas conservado: ${idsAntes === idsDespues ? "OK" : "DIFERENTE"}`);    

// Comprobación con 10.000 ventas generadas
const grandes = generarVentas(10000);
for (const ciudad of ["Medellín", "Bogotá", "Cali", "Pereira"]) {
  comparar(
    `cadena vs una pasada (${ciudad}, n=10000)`,
    funciones.totalCiudadCadena(grandes, ciudad),
    funciones.totalCiudadUnaPasada(grandes, ciudad)
  );
}

// Las tres versiones de clientes recurrentes, con resultados ordenados
const texto = (arr) => [...arr].sort().join(",");

const conjuntos = [
  { etiqueta: "Día 1 (12 ventas)", datos: ventas },
  { etiqueta: "5.000 generadas", datos: generarVentas(5000) },
];

for (const caso of conjuntos) {
  console.log(`--- Recurrentes: ${caso.etiqueta} ---`);
  const original = texto(clientesRecurrentes(caso.datos));
  const conSet = texto(clientesRecurrentesSet(caso.datos));
  const conMap = texto(clientesRecurrentesMap(caso.datos));
  const cantidad = original === "" ? 0 : original.split(",").length;
  console.log(`original vs Set: ${original === conSet ? "OK" : "DIFERENTE"} (${cantidad} clientes)`);
  console.log(`original vs Map: ${original === conMap ? "OK" : "DIFERENTE"} (${cantidad} clientes)`);
}

// Mejor semana: bruta vs ventana deslizante
const septiembre = [320,410,280,390,510,620,700,300,290,450,480,530,610,680,350,330,420,470,560,640,710,380,360,440,500,590,650,720,400,370];
const azarDias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000) + 100);

for (const [etiqueta, dias] of [["septiembre", septiembre], ["100.000 días", azarDias]]) {
  const a = mejorSemanaBruta(dias, 7);
  const b = mejorSemana(dias, 7);
  comparar(`mejorSemana (${etiqueta})`, `${a.inicio}/${a.total}`, `${b.inicio}/${b.total}`);
}