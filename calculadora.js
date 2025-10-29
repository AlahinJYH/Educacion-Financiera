window.addEventListener('DOMContentLoaded', function () {
    const btnAgregar = document.getElementById('agregarGasto');
    const btnCalcular = document.getElementById('calcular');
    const gastosDiv = document.getElementById('gastos');
    const resultado = document.getElementById('resultado');
  
    if (!btnAgregar || !btnCalcular || !gastosDiv || !resultado) {
      console.error("⚠️ Error: No se encontraron algunos elementos del HTML.");
      return;
    }
  
    // Agregar un nuevo campo de gasto
    btnAgregar.addEventListener('click', () => {
      const nuevoGasto = document.createElement('div');
      nuevoGasto.classList.add('gasto');
      nuevoGasto.innerHTML = `
        <input type="text" placeholder="Ej. Transporte">
        <input type="number" placeholder="Monto (Bs)">
      `;
      gastosDiv.appendChild(nuevoGasto);
    });
  
    // Calcular ahorro total
    btnCalcular.addEventListener('click', () => {
      const ingresoInput = document.getElementById('ingreso');
      const ingreso = parseFloat(ingresoInput.value);
  
      if (isNaN(ingreso) || ingreso <= 0) {
        resultado.innerHTML = "⚠️ Ingresa un monto de ingreso válido.";
        resultado.style.background = "#ffe3e3";
        return;
      }
  
      const gastos = gastosDiv.querySelectorAll('.gasto');
      let totalGastos = 0;
      let detalle = "";
  
      gastos.forEach((gasto) => {
        const nombreInput = gasto.querySelector('input[type="text"]');
        const montoInput = gasto.querySelector('input[type="number"]');
        const nombre = nombreInput.value.trim() || "Sin nombre";
        const monto = parseFloat(montoInput.value) || 0;
        totalGastos += monto;
        detalle += <li>${nombre}: ${monto.toFixed(2)} Bs</li>;
      });
  
      const ahorro = ingreso - totalGastos;
  
      if (ahorro < 0) {
        resultado.innerHTML = `
          <h3>Resultado</h3>
          <p>💸 Estás gastando más de lo que ganas. Revisa tus gastos y elimina lo que no sea necesario.</p>
          <ul>${detalle}</ul>
        `;
        resultado.style.background = "#ffd6d6";
      } else if (ahorro === 0) {
        resultado.innerHTML = `
          <h3>Resultado</h3>
          <p>⚠️ Estás gastando exactamente lo que ganas. Intenta reducir gastos y empieza a ahorrar.</p>
          <ul>${detalle}</ul>
        `;
        resultado.style.background = "#fff3cd";
      } else {
        resultado.innerHTML = `
          <h3>Resultado</h3>
          <p>✅ ¡Excelente! Ahorras ${ahorro.toFixed(2)} Bs al mes.</p>
          <p>Distribución de tus gastos:</p>
          <ul>${detalle}</ul>
          <p>💡 Consejo: Guarda al menos el 10% de tu ingreso en una cuenta de ahorro o inversión segura.</p>
        `;
        resultado.style.background = "#d4edda";
      }
    });
  });