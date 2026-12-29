const saldoDisponible = 500;
const gasto = 200;

const saldoRestante = saldoDisponible - gasto;

if(gasto > saldoDisponible){
    console.log("No tienes suficiente dinero");
}else if(gasto === saldoDisponible){
    console.log("Has utilizado todo tu dinero");
}else{
    console.log("Compra autorizada");
    console.log("Su saldo actual es: " + saldoRestante);
}

