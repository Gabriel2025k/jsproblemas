function calcularPendiente(x1, y1, x2, y2) {
  if ([x1, y1, x2, y2].some(v => v === "" || Number.isNaN(Number(v)))) {
    return "Todos los valores deben ser números.";
  }

  x1 = Number(x1);
  y1 = Number(y1);
  x2 = Number(x2);
  y2 = Number(y2);

  const dx = x2 - x1;
  const dy = y2 - y1;

  if (dx === 0) return "Pendiente indefinida (recta vertical).";

  return "Pendiente m = " + (dy / dx).toFixed(4);
}

document.getElementById("btnPendiente").addEventListener("click", () => {
  const res = calcularPendiente(
    document.getElementById("x1").value,
    document.getElementById("y1").value,
    document.getElementById("x2").value,
    document.getElementById("y2").value
  );
  document.getElementById("resultado3").textContent = res;
});

// Permitir Enter desde cualquiera de los inputs
["x1","y1","x2","y2"].forEach(id => {
  document.getElementById(id).addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("btnPendiente").click();
  });
});