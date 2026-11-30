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

module.exports = { comboRegalo, comboRegaloMap, productoEstrellaPorCiudad, primerClienteUnico };
