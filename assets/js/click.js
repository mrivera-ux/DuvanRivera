document.addEventListener("click", e => {
      const wave = document.createElement("div");
      wave.classList.add("wave");
      wave.style.left = e.clientX + "px";
      wave.style.top = e.clientY + "px";
      document.body.appendChild(wave);
      setTimeout(() => wave.remove(), 1000);
    });