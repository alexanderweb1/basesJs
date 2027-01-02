const dineroDisponible = 500;
const gasto = 499;

function validarCompra(dineroDisponible, gasto) {
    if (gasto > dineroDisponible) {
        return "Saldo insuficiente"
    } else if (gasto === dineroDisponible) {
        return "Has utilizado todo tu dinero"
    } else {
        return "Compra autorizada"
    }
}

// const resultado = validarCompra(dineroDisponible, gasto)
console.log(validarCompra(dineroDisponible, gasto))



