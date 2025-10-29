document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.getElementById('videoOverlay');
  var video   = document.getElementById('introVideo');

  if (!overlay || !video) {
    console.warn('No se encontró #videoOverlay o #introVideo. Revisa los IDs.');
    return;
  }

  // Asegura autoplay silencioso
  try { video.muted = true; } catch(e){}

  // Intentamos reproducir (algunos navegadores bloquean autoplay)
  var playPromise = video.play && video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(function() {
      // Si autoplay está bloqueado, mostramos un botón de reproducir
      var btn = document.createElement('button');
      btn.textContent = 'Reproducir';
      btn.className = 'overlay-play';
      btn.addEventListener('click', function() {
        var p = video.play && video.play();
        if (p && typeof p.then === 'function') {
          p.then(function(){ btn.remove(); }).catch(function(err){ console.error(err); });
        } else {
          btn.remove();
        }
      });
      overlay.appendChild(btn);
    });
  }

  // Función para ocultar overlay
  function hideOverlay(){
    if (!overlay.classList.contains('fade-out')) {
      overlay.classList.add('fade-out');
      overlay.addEventListener('animationend', function(){
        overlay.style.display = 'none';
      }, { once: true });
    }
  }

  // Oculta al terminar el video
  video.addEventListener('ended', hideOverlay, { once: true });

  // Backup: si no dispara "ended", lo ocultamos tras X segundos
  setTimeout(hideOverlay, 10000);
});