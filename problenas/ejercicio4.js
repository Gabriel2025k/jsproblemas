function determinarClima(temp, humedad) {
  if (temp === "" || humedad === "" || Number.isNaN(Number(temp)) || Number.isNaN(Number(humedad)))
    return "Ingresa datos válidos.";

  temp = Number(temp);
  humedad = Number(humedad);

  if (humedad < 0 || humedad > 100) return "Humedad fuera de rango (0-100%).";

  if (temp < 10) return "Clima frío";
  if (temp >= 10 && temp <= 25)
    return humedad < 60 ? "Clima templado y seco" : "Clima templado y húmedo";
  if (temp >= 26 && temp <= 35) return "Clima cálido";
  if (temp > 35) return "Clima extremadamente caliente";

  return "Valores fuera de rango.";
}

document.getElementById("btnClima").addEventListener("click", () => {
  const r = determinarClima(
    document.getElementById("temp").value,
    document.getElementById("hum").value
  );
  document.getElementById("resultado4").textContent = r;
});

["temp","hum"].forEach(id => {
  document.getElementById(id).addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("btnClima").click();
  });
});
