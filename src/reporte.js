const ventas = require("./datos");
const f = require("./analitica");
const { generarVentas } = require("./generador");

const catalogo = require("./catalogo");
const { clientesRecurrentesSet } = require("./recurrentes");
const { comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico, mejorSemana } = require("./optimizadas");

const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
  480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
  710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

const ANCHO = 46;

const moneda = (n) => "$" + Math.round(n).toLocaleString("es-CO");

// Etiqueta a la izquierda y valor alineado a la derecha
function fila(etiqueta, valor) {
  const v = String(valor);
  const espacios = Math.max(1, ANCHO - etiqueta.length - v.length);
  return etiqueta + " ".repeat(espacios) + v;
}

function titulo(texto) {
  console.log("\n" + texto);
  console.log("-".repeat(ANCHO));
}

// Resumen de cualquier arreglo de ventas (todo el período o un solo día)
function resumen(datos) {
  console.log(fila("Ventas registradas", datos.length));
  console.log(fila("Total vendido", moneda(f.totalVendido(datos))));
  console.log(fila("Unidades vendidas", f.unidadesVendidas(datos)));
  console.log(fila("Ticket promedio", moneda(f.ticketPromedio(datos))));
  const mayor = f.ventaMayor(datos);
  console.log(
    mayor
      ? fila("Venta mayor", `#${mayor.id} ${moneda(mayor.cantidad * mayor.precio)}`)
      : fila("Venta mayor", "sin ventas")
  );
}

function resumenDia(datos, fecha) {
  const delDia = f.ventasDelDia(datos, fecha);
  titulo(`RESUMEN DEL DÍA ${fecha}`);
  if (delDia.length === 0) console.log("No hubo ventas este día.");
  resumen(delDia);
}

function reporte(datos) {
  console.log("=".repeat(ANCHO));
  console.log("REPORTE DE VENTAS: CAFÉ ORIGEN".padStart((ANCHO + 30) / 2));
  console.log("=".repeat(ANCHO));

  titulo("1. RESUMEN GENERAL");
  resumen(datos);

  titulo("2. VENTAS POR CIUDAD");
  const ciudades = Object.entries(f.totalPorCiudad(datos)).sort((a, b) => b[1] - a[1]);
  if (ciudades.length === 0) console.log("Sin ventas");
  for (const [ciudad, total] of ciudades) {
    console.log(fila(ciudad, moneda(total)));
  }

  titulo("3. UNIDADES POR PRODUCTO");
  const unidades = Object.entries(f.unidadesPorProducto(datos)).sort((a, b) => b[1] - a[1]);
  if (unidades.length === 0) console.log("Sin ventas");
  for (const [producto, cant] of unidades) {
    console.log(fila(producto, cant));
  }

  titulo("4. TOP 3 PRODUCTOS POR VALOR");
  const top = f.topProductosPorValor(datos, 3);
  if (top.length === 0) console.log("Sin ventas");
  top.forEach((producto, i) => {
    const valor = f.totalVendido(datos.filter((v) => v.producto === producto));
    console.log(fila(`${i + 1}. ${producto}`, moneda(valor)));
  });

  titulo("5. CLIENTES RECURRENTES");
  const recurrentes = clientesRecurrentesSet(datos);
  console.log(fila("Cantidad", recurrentes.length));

  titulo("6. PRODUCTO ESTRELLA POR CIUDAD");
  const estrellas = Object.entries(productoEstrellaPorCiudad(datos));
  if (estrellas.length === 0) console.log("Sin ventas");
  for (const [ciudad, producto] of estrellas) {
    console.log(fila(ciudad, producto));
  }

  titulo("7. COMBO DE REGALO ($87.000)");
  const combo = comboRegaloMap(catalogo, 87000);
  console.log(combo ? combo.join(" + ") : "No hay combinación posible");

  titulo("8. CLIENTE PARA CUPÓN DE REGRESO");
  const cupon = primerClienteUnico(datos);
  console.log(cupon ? cupon : "Todos los clientes repiten");

  titulo("9. MEJOR SEMANA DE SEPTIEMBRE");
  const semana = mejorSemana(ventasDiarias, 7);
  console.log(fila("Días", `${semana.inicio + 1} al ${semana.inicio + 7}`));
  console.log(fila("Total", moneda(semana.total * 1000)));

  resumenDia(datos, "2026-09-05"); // día con ventas
  resumenDia(datos, "2026-09-07"); // día sin ventas
  console.log("");
}

const n = Number(process.argv[2]);  

if (n > 0) {
  reporte(generarVentas(n));  
} else {
  reporte(ventas);             
}