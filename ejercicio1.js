const nombreGasto = "Alimentacion";

let precio = 15;
let cantidad = 4;
let pagado = true;

let totalGato = precio * cantidad;

console.log("Nombre de gasto: " + nombreGasto);
console.log("Precio: " + precio);
console.log("Cantidad: " + cantidad);
console.log("Total: " + totalGato);

console.log("El gasto esta: " + !pagado);

console.log("\n")

console.log(`El nombre de gasto: ${nombreGasto} \nPrecio: ${precio} \nCantidad: $${cantidad}\nTotal: ${totalGato} \nEstado: ${!pagado}`);
