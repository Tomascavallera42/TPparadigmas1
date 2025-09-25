import { sumar, restar, multiplicar, dividir } from "./calculadora.js";

function main() {
  console.log("=== Calculadora ===");
  console.log(sumar(8, 5));
  console.log(restar(9, 5));
  console.log( multiplicar(2, 5));
  console.log( dividir(25, 5));
}

main();
