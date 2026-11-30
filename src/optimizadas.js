// Fuerza bruta: prueba todos los pares (i, j) con j > i
function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].producto, catalogo[j].producto];
      }
    }
  }
  return null;   // no hay pareja
}

// Optimizada: un solo recorrido con un Map precio -> producto
function comboRegaloMap(catalogo, valor) {
  const vistos = new Map();   // precios ya vistos y el producto que los tiene
  for (const item of catalogo) {
    const complemento = valor - item.precio;
    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item.producto];
    }
    vistos.set(item.precio, item.producto);
  }
  return null;   // no hay combinación
}

const normalizar = (texto) => texto.trim().toLowerCase();
const nombreCiudad = (texto) => {
  const t = normalizar(texto);
  return t[0].toUpperCase() + t.slice(1);
};

// Producto que más veces aparece en las ventas de cada ciudad
function productoEstrellaPorCiudad(ventas) {
  const porCiudad = new Map();   // ciudad -> Map(producto -> veces)

  for (const v of ventas) {
    const ciudad = nombreCiudad(v.ciudad);
    if (!porCiudad.has(ciudad)) porCiudad.set(ciudad, new Map());
    const conteo = porCiudad.get(ciudad);
    conteo.set(v.producto, (conteo.get(v.producto) || 0) + 1);
  }

  const estrellas = {};
  for (const [ciudad, conteo] of porCiudad) {
    let mejor = null;
    let max = 0;
    for (const [producto, veces] of conteo) {
      if (veces > max) {
        max = veces;
        mejor = producto;
      }
    }
    estrellas[ciudad] = mejor;
  }
  return estrellas;
}

// Primer cliente (en orden de las ventas) que aparece una sola vez
function primerClienteUnico(ventas) {
  const conteo = new Map();

  // Recorrido 1: contar cuántas veces aparece cada cliente
  for (const v of ventas) {
    conteo.set(v.cliente, (conteo.get(v.cliente) || 0) + 1);
  }

  // Recorrido 2: en orden, el primero con conteo 1
  for (const v of ventas) {
    if (conteo.get(v.cliente) === 1) return v.cliente;
  }
  return null;   // nadie compró una sola vez
}

// Fuerza bruta: suma cada bloque de k días desde cero
function mejorSemanaBruta(dias, k) {
  if (k <= 0 || dias.length < k) return null;   // no hay bloque posible
  let mejorTotal = -Infinity;
  let mejorInicio = -1;
  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma += dias[j];
    }
    if (suma > mejorTotal) {
      mejorTotal = suma;
      mejorInicio = i;
    }
  }
  return { inicio: mejorInicio, total: mejorTotal };
}

// Ventana deslizante: calcula la primera ventana y luego suma el que entra y resta el que sale
function mejorSemana(dias, k) {
  if (k <= 0 || dias.length < k) return null;

  let suma = 0;
  for (let i = 0; i < k; i++) suma += dias[i];   // primera ventana

  let mejorTotal = suma;
  let mejorInicio = 0;

  for (let i = k; i < dias.length; i++) {
    suma += dias[i] - dias[i - k];               // entra dias[i], sale dias[i - k]
    if (suma > mejorTotal) {
      mejorTotal = suma;
      mejorInicio = i - k + 1;                   // la ventana actual empieza aquí
    }
  }
  return { inicio: mejorInicio, total: mejorTotal };
}

// Dos punteros: el par con la mayor suma que no supere el presupuesto
function parMasCercano(catalogo, presupuesto) {
  const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);
  let izq = 0;
  let der = ordenado.length - 1;
  let mejor = null;
  let mejorSuma = -Infinity;

  while (izq < der) {
    const suma = ordenado[izq].precio + ordenado[der].precio;
    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejor = [ordenado[izq].producto, ordenado[der].producto];
      }
      izq++;      
    } else {
      der--;     
    }
  }
  return mejor === null ? null : { productos: mejor, suma: mejorSuma };
}

module.exports = { comboRegalo, comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico, mejorSemanaBruta, mejorSemana, parMasCercano };