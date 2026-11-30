function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente &&
          !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();        
  const recurrentes = new Set();   
  for (const v of ventas) {
    if (vistos.has(v.cliente)) {
      recurrentes.add(v.cliente);  
    } else {
      vistos.add(v.cliente);      
    }
  }
  return [...recurrentes];         
}

// Map: cliente -> cuántas compras hizo
function comprasPorCliente(ventas) {
  const compras = new Map();
  for (const v of ventas) {
    if (compras.has(v.cliente)) {
      compras.set(v.cliente, compras.get(v.cliente) + 1);
    } else {
      compras.set(v.cliente, 1);
    }
  }
  return compras;
}

// Recurrentes: los clientes con más de 1 compra en el Map
function clientesRecurrentesMap(ventas) {
  const recurrentes = [];
  for (const [cliente, cantidad] of comprasPorCliente(ventas)) {
    if (cantidad > 1) recurrentes.push(cliente);
  }
  return recurrentes;
}

module.exports = { clientesRecurrentes, clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap };
