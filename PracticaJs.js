var nombre = prompt("¿Cuál es tu nombre?");
var nacimiento = prompt("¿En qué año naciste?");

var añoActual = 2025;

var edad = añoActual - nacimiento;

document.getElementById("mensaje").innerHTML =
    "Hola, " + nombre + ". Tienes " + edad + " años.";
