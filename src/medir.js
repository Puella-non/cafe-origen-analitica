const { generarVentas } = require("./generador");
const f = require("./instrumentadas");
const { clientesRecurrentes, clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap} = require("./recurrentes");
const { mejorSemanaBruta, mejorSemana, comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico } = require("./optimizadas");
const an = require("./analitica");
const catalogo = require("./catalogo");

const funciones = ["totalVendido", "totalPorCiudad", "ventaMayor", "primeraVenta"];
const tamanos = [100, 1000, 10000, 100000];
const filas = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const fila = { n };
  for (const nombre of funciones) {
    const c = { ops: 0 };
    f[nombre](ventas, c);
    fila[nombre] = c.ops;
  }
  filas.push(fila);
}

console.log("Operaciones por función");
console.table(filas);

// Factor de crecimiento: operaciones actuales ÷ operaciones del tamaño anterior
const factores = [];
for (let i = 1; i < filas.length; i++) {
  const fila = { "de n": filas[i - 1].n, "a n": filas[i].n };
  for (const nombre of funciones) {
    fila[nombre] = "× " + filas[i][nombre] / filas[i - 1][nombre];
  }
  factores.push(fila);
}

console.log("Factor de crecimiento al multiplicar n por 10");
console.table(factores);

for (const n of [1000, 2000, 4000, 8000, 16000]) {
  const ventas = generarVentas(n);
  console.time(`n = ${n}`);
  clientesRecurrentes(ventas);
  console.timeEnd(`n = ${n}`);
}

// Tiempo de las funciones lineales con n = 100000 (base para proyectar)
const grandes = generarVentas(100000);
const base = require("./analitica");
for (const nombre of ["totalVendido", "unidadesVendidas", "ticketPromedio", "ventaMayor", "totalPorCiudad", "unidadesPorProducto", "ventasDelDia"]) {
  console.time(nombre);
  base[nombre](grandes, "2026-09-05");   // el 2º argumento solo lo usa ventasDelDia
  console.timeEnd(nombre);
}
console.time("topProductosPorValor");
base.topProductosPorValor(grandes, 3);
console.timeEnd("topProductosPorValor");

const datos = require("./datos");
console.log(clientesRecurrentesSet(datos));
console.log("Clientes distintos:", comprasPorCliente(datos).size);
console.log(comprasPorCliente(datos));
console.log(clientesRecurrentesMap(datos));

// Tiempo de las tres versiones de clientes recurrentes
console.log("\nTiempo de clientes recurrentes");
for (const n of [1000, 10000, 100000]) {
  const datos = generarVentas(n);
  console.log(`--- n = ${n} ---`);

  if (n <= 10000) {
    console.time("original");
    clientesRecurrentes(datos);
    console.timeEnd("original");
  }

  console.time("Set");
  clientesRecurrentesSet(datos);
  console.timeEnd("Set");

  console.time("Map");
  clientesRecurrentesMap(datos);
  console.timeEnd("Map");
}

// Tiempo: bruta vs ventana deslizante con 100.000 días
const dias100k = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000) + 100);
console.time("mejorSemanaBruta");
mejorSemanaBruta(dias100k, 7);
console.timeEnd("mejorSemanaBruta");
console.time("mejorSemana");
mejorSemana(dias100k, 7);
console.timeEnd("mejorSemana");

// Comparación del reporte completo: v0.1 vs v1.0
const diarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

function calculosBase(ventas) {
  an.totalVendido(ventas);
  an.unidadesVendidas(ventas);
  an.ticketPromedio(ventas);
  an.ventaMayor(ventas);
  an.totalPorCiudad(ventas);
  an.unidadesPorProducto(ventas);
  an.topProductosPorValor(ventas, 3);
  an.ventasDelDia(ventas, "2026-09-05");
  an.ventasDelDia(ventas, "2026-09-07");
}

function reporteV01(ventas) {
  calculosBase(ventas);
  clientesRecurrentes(ventas);          
}

function reporteV10(ventas) {
  calculosBase(ventas);
  clientesRecurrentesSet(ventas);      
  productoEstrellaPorCiudad(ventas);
  comboRegaloMap(catalogo, 87000);
  primerClienteUnico(ventas);
  mejorSemana(diarias, 7);
}

console.log("\nReporte completo: v0.1 vs v1.0");
for (const n of [10000, 100000]) {
  const ventasN = generarVentas(n);
  console.time(`v0.1 n = ${n}`);
  reporteV01(ventasN);
  console.timeEnd(`v0.1 n = ${n}`);
  console.time(`v1.0 n = ${n}`);
  reporteV10(ventasN);
  console.timeEnd(`v1.0 n = ${n}`);
}