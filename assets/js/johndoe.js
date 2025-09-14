/*!
=========================================================
* Landing page modo aplicación para DUVAN RIVERA
=========================================================
*/

// ===== EFECTO DE AGUA SOBRE LA IMAGEN DEL HEADER =====
const canvas = document.getElementById("water-canvas");
const ctx = canvas.getContext("2d");
let width, height, img, rippleArray = [];

function resizeCanvas() {
  width = canvas.width = canvas.offsetWidth;
  height = canvas.height = canvas.offsetHeight;

  img = new Image();
  img.src = "assets/imgs/header.jpg";
  img.onload = () => ctx.drawImage(img, 0, 0, width, height);
}

function Ripple(x, y) {
  this.x = x;
  this.y = y;
  this.radius = 0;
  this.alpha = 1;
}
Ripple.prototype.draw = function () {
  if (this.alpha <= 0) return;
  ctx.drawImage(img, 0, 0, width, height);
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
  ctx.strokeStyle = `rgba(255,255,255,${this.alpha})`;
  ctx.lineWidth = 2;
  ctx.stroke();
};

function animate() {
  ctx.drawImage(img, 0, 0, width, height);
  for (let i = 0; i < rippleArray.length; i++) {
    let r = rippleArray[i];
    r.radius += 1.5;
    r.alpha -= 0.01;
    r.draw();
    if (r.alpha <= 0) rippleArray.splice(i, 1);
  }
  requestAnimationFrame(animate);
}

canvas.addEventListener("mousemove", e => {
  const rect = canvas.getBoundingClientRect();
  rippleArray.push(new Ripple(e.clientX - rect.left, e.clientY - rect.top));
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animate();


// ===== CONTROL DE PÁGINAS (tipo SPA con URL hash) =====
document.addEventListener("DOMContentLoaded", () => {
  const menuLinks = document.querySelectorAll(".main-menu ul li a");   // menú normal
  const burgerLinks = document.querySelectorAll(".menu-dropdown li a"); // menú hamburguesa
  const pages = document.querySelectorAll(".page");
  const header = document.querySelector(".header");
  const backButtons = document.querySelectorAll(".back-btn");
  const hamburguesas = document.querySelectorAll(".menu-hamburguesa");

  // Mostrar sección según el id
  function showPage(pageId) {
    pages.forEach(p => p.classList.remove("show"));

    if (pageId === "home" || pageId === "") {
      header.style.display = "block";
    } else {
      header.style.display = "none";
      const target = document.getElementById(pageId);
      if (target) {
        target.classList.add("show");
      }
    }

    // ✅ actualizar URL
    window.location.hash = pageId;
  }

  // Eventos menú principal
  menuLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").replace("#", "");
      showPage(targetId);
    });
  });

  // Eventos menú hamburguesa
  burgerLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href").replace("#", "");
      showPage(targetId);

      // 🔥 cerrar el menú hamburguesa después del click
      document.querySelectorAll(".menu-dropdown").forEach(drop => {
        drop.classList.remove("active");
      });
    });
  });

  // Eventos botón atrás
  backButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      showPage(targetId);
    });
  });

  // Menús hamburguesa (abrir/cerrar)
  hamburguesas.forEach(menu => {
    const dropdown = menu.querySelector(".menu-dropdown");

    // toggle con click
    menu.addEventListener("click", e => {
      e.stopPropagation();
      dropdown.classList.toggle("active");
    });

    // cerrar al click afuera
    document.addEventListener("click", e => {
      if (!menu.contains(e.target)) {
        dropdown.classList.remove("active");
      }
    });
  });

  // Mostrar página según hash de la URL al cargar
  const initialPage = window.location.hash.replace("#", "") || "home";
  showPage(initialPage);
});


document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash-screen");

  // Espera 3 segundos y aplica animación de salida
  setTimeout(() => {
    splash.classList.add("fade-out");
  }, 2000);

  // Cuando termina la animación, lo quita de la vista
  splash.addEventListener("animationend", (e) => {
    if (e.animationName === "fadeOut") {
      splash.style.display = "none";
    }
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-hamburguesa i");
  const dropdown = document.querySelector(".menu-dropdown");

  menuBtn.addEventListener("click", () => {
    dropdown.classList.toggle("show");
  });
});
