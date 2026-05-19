alert("____ Inicio del sistema de calculo de velocidad ____");

let velocidad = prompt("Ingrese la velocidad del vehiculo: ");

if (velocidad < 30) {
    alert("Muy lento");
}
else if (velocidad >= 30 && velocidad <= 60) {
    alert("Velocidad moderada");
}
else if (velocidad > 60 && velocidad <= 100) {
    alert("Rapido");
}
else {
    alert("Muy rapido");
}

alert("____ Fin del sistema de calculo de velocidad ____");
