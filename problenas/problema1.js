function calcularCostoEntrada(edad) {
  if (edad === "" || edad === null || Number.isNaN(Number(edad))) {
    return "Ingresa una edad válida.";
  }
  edad = Number(edad);

  if (edad > 0 && edad < 4) return "Entrada: GRATIS";
  if (edad >= 4 && edad <= 8) return "Entrada: $2";
  if (edad >= 9 && edad <= 16) return "Entrada: $5";
  if (edad >= 17 && edad <= 35) return "Entrada: $7";
  if (edad > 35) return "Entrada: $10";

  return "Edad no válida.";
}

document.getElementById("btnCalcular").addEventListener("click", () => {
  const edad = document.getElementById("edad").value;
  const res = calcularCostoEntrada(edad);
  document.getElementById("resultado").textContent = res;
});

// Permitir presionar Enter en el input
document.getElementById("edad").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("btnCalcular").click();
});