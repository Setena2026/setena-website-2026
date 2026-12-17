
document.addEventListener("DOMContentLoaded", function () {

  // MENÚ DE NAVEGACIÓN PARA CELULARES
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // CAMBIO DE ESTILO DEL MENÚ AL DESPLAZARSE
  const header = document.querySelector(".site-header");

  function updateHeader() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader);

  // CIERRE DE VENTANAS EMERGENTES
  document.querySelectorAll("[data-popup-close]").forEach(function (button) {
    button.addEventListener("click", function () {
      const popup = button.closest(".offer-popup");

      if (popup) {
        popup.classList.remove("show");
      }
    });
  });

  // CERRAR VENTANA AL HACER CLIC FUERA DEL CONTENIDO
  document.querySelectorAll(".offer-popup").forEach(function (popup) {
    popup.addEventListener("click", function (event) {
      if (event.target === popup) {
        popup.classList.remove("show");
      }
    });
  });

  // CARRUSELES AUTOMÁTICOS CON CONTROLES
  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    const slides = carousel.querySelectorAll("[data-slide]");
    const previous = carousel.querySelector("[data-previous]");
    const next = carousel.querySelector("[data-next]");

    if (!slides.length) return;

    let currentSlide = 0;

    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;

      slides.forEach(function (slide, i) {
        slide.style.display = i === currentSlide ? "block" : "none";
      });
    }

    if (previous) {
      previous.addEventListener("click", function () {
        showSlide(currentSlide - 1);
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        showSlide(currentSlide + 1);
      });
    }

    showSlide(0);

    if (carousel.hasAttribute("data-autoplay")) {
      const interval = Number(carousel.getAttribute("data-interval")) || 4500;

      window.setInterval(function () {
        showSlide(currentSlide + 1);
      }, interval);
    }
  });

  // BOTONES PARA ABRIR Y CERRAR VENTANAS
  document.querySelectorAll("[data-popup-open]").forEach(function (button) {
    button.addEventListener("click", function () {
      const selector = button.getAttribute("data-popup-open");
      const popup = document.querySelector(selector);

      if (popup) {
        popup.classList.add("show");
      }
    });
  });

});
