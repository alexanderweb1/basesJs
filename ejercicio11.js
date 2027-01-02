const dineroDisponible = 500;
const gasto = 150;

function calcularSaldo(dineroDisponible, gasto) {
    const resultado = dineroDisponible - gasto
    return resultado
}

const saldoRestante = calcularSaldo(dineroDisponible, gasto)
console.log(`El saldo restante es: ${saldoRestante}`)