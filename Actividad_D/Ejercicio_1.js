alert (" ___ Sistema de Lógin ___");
// Se declara variable constante es decir (No cambia) usuario y Contraseña
const nombreUsuario ="admin";
const contraseñaUsuario ="1234";

let nombre = prompt ("Por favor ingrese el nombre de usuario:");
let contraseña = prompt ("Por favor ingrese la contraseña:");

if (nombre === nombreUsuario && contraseña === contraseñaUsuario) {
    alert ("!Hola  " + nombreUsuario + "  Accediendo...!");
} else {
    alert("Acceso Denegado");
}

alert(" ___ Finalización del sistema ___");
