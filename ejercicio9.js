const usuarioActivo = true;
const saldoDisponible = 500;
const gasto = 150;
const gastoBloqueado = false;

const saldoRestante = saldoDisponible - gasto;

if(!usuarioActivo){
    console.log("Usuario inactivo");

}else if(gasto <=0){
    console.log("Gasto no válido");

}else if(gasto > saldoDisponible){
    console.log("Saldo insuficiente");

}else if(gastoBloqueado){
    console.log("Gasto bloqueado");

}else{
    console.log(`Compra autorizada.
    Su saldo restante es: " + ${saldoRestante}`);
}
