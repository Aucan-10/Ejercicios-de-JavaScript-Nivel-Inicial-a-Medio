// Punto 10 //
console.log("\n// PUNTO 10 //");
function saludar() {
  console.log("Hola mundo");
}
saludar();

// PUNTO 11 //
console.log("\n// PUNTO 11 //");
const sumar = (a, b) => {
  return a + b;
};
console.log(sumar(3, 5));

// PUNTO 12 //
console.log("\n// PUNTO 12 //");

function saludo_personalizado(nombre) {
  return console.log("Hola " + nombre);
}
let nombre = prompt("Ingrese un nombre: ");
saludo_personalizado(nombre);

// PUNTO 13 //
console.log("\n// PUNTO 13 //");
let n1 = prompt("Ingrese el primer numero: ");
let n2 = prompt("Ingrese el segundo numero: ");
n1 = Number(n1);
n2 = Number(n2);
// function sumar(n1, n2) {
//     return n1 + n2;
// }
const suma = (n1, n2) => n1 + n2;
console.log(suma(n1, n2));
