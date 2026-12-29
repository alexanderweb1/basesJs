const usuarioActivo = true;
const saldo = 300;
const gasto = 200;
const gastoBloqueado = false;

if(usuarioActivo && saldo >= gasto && !gastoBloqueado){
    console.log("compra autorizada")
}else{
    console.log("Compra rechazada")
}
