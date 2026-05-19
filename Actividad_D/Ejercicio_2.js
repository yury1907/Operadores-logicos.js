alert("__ Sistema de entradas a cine ___")
let edad = parseInt(prompt ("Para poder ingresar al cine, ingrese su edad:"));
let estudiante = prompt ("¿ Es estudiante? (si / no)") .toLocaleLowerCase().trim();
let precio;

if (edad <= 12) {
    precio =5000;
} else if (edad > 12 && edad <= 18) {
    precio= 8000;
} else {
    precio=10000;
}

if (estudiante === "si") {
precio = precio * 0.8;
}

alert("El valor de la entrda al cine es de: $" + precio);
alert(" ____ Finalización del sistema de entradas al cine ____")


