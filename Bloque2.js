// PUNTO 6 //
console.log("\n// PUNTO 6 //");
let num1 = prompt("Ingrese el primer numero: ");
let num2 = prompt("Ingrese el segundo numero: ");
n1 = Number(num1);
n2 = Number(num2);

if (n1 > n2) {
  console.log("El primer numero es el mayor");
} else if (n1 < n2) {
  console.log("El segundo numero es el mayor");
} else {
  console.log("Los numeros son iguales");
}

// PUNTO 7 //
console.log("\n// PUNTO 7 //");
let edad = prompt("Ingrese su edad: ");
if (edad >= 18) {
  console.log("Usted es mayor de edad");
} else {
  console.log("Usted no es mayor de edad");
}

// PUNTO 8 //
console.log("\n// PUNTO 8 //");
let dia = prompt("Escriba el dia de la semana (minusculas): ");
if (
  dia == "lunes" ||
  dia == "martes" ||
  dia == "miercoles" ||
  dia == "jueves" ||
  dia == "viernes"
) {
  console.log("El dia " + dia + " es dia laboral");
} else {
  console.log("El dia " + dia + " es fin de semana");
}

// PUNTO 9 //
console.log("\n// PUNTO 9 //");
let numero1 = prompt("Ingrese el primer numero: ");
let numero2 = prompt("Ingrese el segundo numero: ");
let accion = prompt(
  "Ingrese la accion a realizar \n-1 = suma \n-2 = resta \n-3 = multiplicacion \n-4 = division"
);
accion = Number(accion);

let resultado = 0;
if (accion == 1) {
  resultado = numero1 + numero2;
} else if (accion == 2) {
  resultado = numero1 - numero2;
} else if (accion == 3) {
  resultado = numero1 * numero2;
} else {
  resultado = numero1 / numero2;
}
console.log("El resultado es " + resultado);
