// PUNTO 19 //
console.log("\n// PUNTO 19 //");
let persona = {
  nombre: "Juan",
  edad: 15,
  ciudad: "La Plata",
};
console.log(persona);

// PUNTO 20 //
console.log("\n// PUNTO 20 //");
console.log("El nombre de la persona es: " + persona.nombre);
console.log("Tiene " + persona.edad + " años de edad");
console.log("Vive en " + persona.ciudad);

// PUNTO 21 //
console.log("\n// PUNTO 21 //");
let personas = [
  { nombre: "Jose", edad: 43 },
  { nombre: "Manuel", edad: 13 },
  { nombre: "Ciro", edad: 26 },
];
for (let i = 0; i < personas.length; i++) {
  console.log("Nombre de la " + (i + 1) + " persona: " + personas[i].nombre);
}

// PUNTO 22 //
console.log("\n// PUNTO 22 //");

const p1 = { nombre: "Juana", edad: 18 };
const p2 = { nombre: "Nicolas", edad: 23 };

function saludo(persona) {
  console.log(
    "Hola!, soy " + persona.nombre + " y tengo " + persona.edad + " años"
  );
}
saludo(p1);
