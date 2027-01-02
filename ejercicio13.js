function validarCompra(usuarioActivo, saldoDisponible, gasto, gastoBloqueado) {
    if (!usuarioActivo) {
        return "Usuario inactivo"
    } else if (gasto <= 0) {
        return "Gasto no válido"
    } else if (gasto > saldoDisponible) {
        return "Saldo Insuficiente"
    } else if (gastoBloqueado === true) {
        return "Gasto bloqueado"
    } else {
        return "Compra autorizada"
    }
}

const resultadoCompra = validarCompra(true, 500, 250, true)
console.log(resultadoCompra)

