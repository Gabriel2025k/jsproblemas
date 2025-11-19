function contarPares(codigo) {
  // Validación sencilla — nada de regex
  if (codigo.length !== 3) {
    return -1;
  }

  for (let i = 0; i < codigo.length; i++) {
    if (codigo[i] < '0' || codigo[i] > '9') {
      return -1; // No es número
    }
  }

  let pares = 0;
  for (let i = 0; i < codigo.length; i++) {
    if (Number(codigo[i]) % 2 === 0) {
      pares++;
    }
  }

  return pares;
}

function categoria(codigo) {
  const pares = contarPares(codigo);

  if (pares === -1) return "Código inválido. Debe tener exactamente 3 números.";

  if (pares === 3) return "Categoría: Director General";
  if (pares === 2) return "Categoría: Directivo";
  if (pares === 1) return "Categoría: Staff";
  return "Categoría: Seguridad";
}

document.getElementById("btnCategoria").addEventListener("click", () => {
  const codigo = document.getElementById("codigo").value.trim();
  document.getElementById("resultado2").textContent = categoria(codigo);
});
