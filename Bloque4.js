// PUNTO 14 //
console.log("\n// PUNTO 14 //");
const frutas = ["Banana", "Manzana", "Pera", "Durazno", "Uva"];
console.log(frutas);

// PUNTO 15 //
console.log("\n// PUNTO 15 //");
const frutas_2 = ["Banana", "Manzana", "Pera", "Durazno", "Uva"];
for (let i = 0; i < frutas_2.length; i++) {
  console.log(frutas_2[i]);
}

// PUNTO 16 //
console.log("\n// PUNTO 16 //");
let numeros = [1, 2, 3, 4, 5];
let suma_array = 0;
for (let i = 0; i < numeros.length; i++) {
  suma_array += numeros[i];
}
console.log("El total es: " + suma_array);

// PUNTO 17 //
console.log("\n// PUNTO 17 //");
let num = prompt("Ingrese un numero para realizar la tabla: ");

for (let i = 1; i < 11; i++) {
  console.log(num + " x " + i + " = " + num * i);
}

// PUNTO 18 //
console.log("\n// PUNTO 18 //");

let i = 1;
while (i != 11) {
  console.log(i);
  i += 1;
}
