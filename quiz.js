document.addEventListener('DOMContentLoaded', () => {
    let form = document.getElementById('quizForm');
    let resultsDiv = document.getElementById('results');
    let btnSubmit = document.getElementById('btnSubmit');
    let btnReset = document.getElementById('btnReset');
  
    // Respuestas correctas
    const answers = {
      q1: 'b', q2: 'a', q3: 'c', q4: 'c', q5: 'c',
      q6: 'b', q7: 'a', q8: 'c', q9: 'a', q10: 'b'
    };
  
    // Al presionar "Corregir y ver resultados"
    btnSubmit.addEventListener('click', () => {
      let score = 0;
      let total = Object.keys(answers).length;
  
      for (let i = 1; i <= total; i++) {
        let questionName = 'q' + i;
        let selected = form.querySelector(`input[name="${questionName }"]:checked`);
        let questionBox = form.querySelector(`input [name="${questionName}"]`)?.closest('.q');
  
        // Limpia clases anteriores
        if (questionBox) {
          questionBox.classList.remove('correct', 'incorrect');
        }
  
        if (selected && selected.value === answers[questionName]) {
          score++;
          if (questionBox) questionBox.classList.add('correct');
        } else {
          if (questionBox) questionBox.classList.add('incorrect');
        }
      }
  
      let percent = Math.round((score / total) * 100);
      let mensaje = '';
  
      if (percent >= 80) {
        mensaje = '¡Excelente! Tienes un gran conocimiento financiero.';
      } else if (percent >= 50) {
        mensaje = 'Buen trabajo, pero puedes mejorar repasando algunos temas.';
      } else {
        mensaje = 'Sigue aprendiendo, vuelve a intentar el cuestionario.';
      }
  
      resultsDiv.innerHTML = `
        <h3>Resultado: ${score} / ${total} (${percent}%)</h3>
        <p>${mensaje}</p>
      `;
      resultsDiv.classList.remove('hidden');
      resultsDiv.scrollIntoView({ behavior: 'smooth' });
    });
  
    // Al presionar "Reiniciar"
    btnReset.addEventListener('click', () => {
      form.reset();
      resultsDiv.innerHTML = '';
      resultsDiv.classList.add('hidden');
      document.querySelectorAll('.q').forEach(q => q.classList.remove('correct', 'incorrect'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });