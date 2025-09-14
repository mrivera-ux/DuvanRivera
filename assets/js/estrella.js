function createStar() {
    const star = document.createElement("div");
    star.classList.add("star");

    // ⭐ posición aleatoria en el ancho de la pantalla
    star.style.left = Math.random() * 100 + "vw";

    // ⭐ tamaño aleatorio (1px a 3px, parecen más reales)
    const size = Math.random() * 2 + 1;
    star.style.width = size + "px";
    star.style.height = size + "px";

    // ⭐ velocidad de movimiento aleatoria (entre 4s y 10s)
    star.style.animationDuration = (Math.random() * 6 + 4) + "s, 2s";

    document.body.appendChild(star);

    // elimina después de 12s
    setTimeout(() => star.remove(), 12000);
  }

  // muchas más estrellas → cada 100ms (10 por segundo)
  setInterval(createStar, 100);