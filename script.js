let sexo = prompt("Ingresá tu sexo (mujer / hombre):").toLowerCase().trim();
let edad = Number(prompt("Ingresá tu edad:"));

if ((sexo === "mujer" && edad >= 60) || (sexo === "hombre" && edad >= 65)) {
  alert("Estás en edad de jubilarte.");
} else {
  alert("Aún no estás en edad de jubilarte.");
}