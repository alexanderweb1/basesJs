//Guardad dinero disponible
const dineroDisponible = 300;
const gastoAliementacion = 200;

const saldoRestante = dineroDisponible - gastoAliementacion;

if (gastoAliementacion <= dineroDisponible) {
    console.log("Compra autorizada");
    console.log("Saldo restante: " + saldoRestante);
} else {
    console.log("Saldo insuficiente");
}
