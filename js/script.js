// ===== CONFIGURACIÓN INICIAL =====
document.addEventListener("DOMContentLoaded", function () {
  // Inicializar todas las funcionalidades
  initNavigation();
  initScrollAnimations();
  initContactForm();
  initSmoothScrolling();
  initMobileMenu();
});

// ===== NAVEGACIÓN RESPONSIVE =====
function initNavigation() {
  const navbar = document.querySelector(".navbar");

  // Efecto de transparencia en scroll
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.15)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    }
  });
}

// ===== MENÚ MÓVIL =====
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Toggle del menú hamburguesa
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Cerrar menú al hacer clic en un enlace
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Cerrar menú al hacer clic fuera
  document.addEventListener("click", function (event) {
    if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });
}

// ===== SCROLL SUAVE =====
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Ajuste para navbar fija

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===== ANIMACIONES AL SCROLL =====
function initScrollAnimations() {
  // Crear observer para animaciones
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
      }
    });
  }, observerOptions);

  // Elementos a animar
  const animatedElements = document.querySelectorAll(`
        .hero-content,
        .section-header,
        .about-text,
        .achievement-item,
        .project-card,
        .contact-form,
        .contact-info
    `);

  // Agregar clase de animación y observar
  animatedElements.forEach((element) => {
    element.classList.add("scroll-animation");
    observer.observe(element);
  });

  // Animación especial para las tarjetas de proyectos
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });
}

// ===== FORMULARIO DE CONTACTO =====
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const submitButton = contactForm.querySelector('button[type="submit"]');

  // Validación en tiempo real
  const inputs = contactForm.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      validateField(this);
    });

    input.addEventListener("input", function () {
      clearFieldError(this);
    });
  });

  // Envío del formulario
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
      submitForm();
    }
  });
}

// ===== VALIDACIÓN DE FORMULARIO =====
function validateForm() {
  const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll("input[required], textarea[required]");
  let isValid = true;

  inputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  return isValid;
}

function validateField(field) {
  const value = field.value.trim();
  const fieldName = field.name;
  let isValid = true;
  let errorMessage = "";

  // Validaciones específicas por campo
  switch (fieldName) {
    case "nombre":
      if (value.length < 2) {
        errorMessage = "El nombre debe tener al menos 2 caracteres";
        isValid = false;
      }
      break;

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        errorMessage = "Por favor, ingresa un email válido";
        isValid = false;
      }
      break;

    case "mensaje":
      if (value.length < 10) {
        errorMessage = "El mensaje debe tener al menos 10 caracteres";
        isValid = false;
      }
      break;
  }

  // Mostrar error si existe
  if (!isValid) {
    showFieldError(field, errorMessage);
  } else {
    clearFieldError(field);
  }

  return isValid;
}

function showFieldError(field, message) {
  clearFieldError(field);

  const errorDiv = document.createElement("div");
  errorDiv.className = "field-error";
  errorDiv.textContent = message;
  errorDiv.style.color = "#e74c3c";
  errorDiv.style.fontSize = "0.85rem";
  errorDiv.style.marginTop = "0.25rem";

  field.parentNode.appendChild(errorDiv);
  field.style.borderColor = "#e74c3c";
}

function clearFieldError(field) {
  const existingError = field.parentNode.querySelector(".field-error");
  if (existingError) {
    existingError.remove();
  }
  field.style.borderColor = "#e0e0e0";
}

// ===== ENVÍO DEL FORMULARIO =====
function submitForm() {
  const form = document.getElementById("contactForm");
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;

  // Mostrar estado de carga
  submitButton.classList.add("loading");
  submitButton.textContent = "Enviando...";
  submitButton.disabled = true;

  // Simular envío (aquí iría la lógica real de envío)
  setTimeout(() => {
    // Mostrar mensaje de éxito
    showSuccessMessage();

    // Restaurar botón
    submitButton.classList.remove("loading");
    submitButton.textContent = originalText;
    submitButton.disabled = false;

    // Limpiar formulario
    form.reset();

    // Mensaje en consola como solicitado
    console.log("Formulario enviado correctamente");
  }, 2000);
}

function showSuccessMessage() {
  // Crear mensaje de éxito
  const successDiv = document.createElement("div");
  successDiv.className = "success-message";
  successDiv.innerHTML = `
        <div style="
            background: linear-gradient(135deg, #27ae60, #2ecc71);
            color: white;
            padding: 1rem 2rem;
            border-radius: 12px;
            margin: 1rem 0;
            text-align: center;
            box-shadow: 0 4px 15px rgba(39, 174, 96, 0.3);
            animation: slideInDown 0.5s ease;
        ">
            <h4 style="margin: 0 0 0.5rem 0; font-size: 1.1rem;">¡Solicitud Enviada Exitosamente!</h4>
            <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">
                Gracias por tu interés en CANADEM. Nos pondremos en contacto contigo pronto.
            </p>
        </div>
    `;

  // Insertar mensaje después del formulario
  const form = document.getElementById("contactForm");
  form.parentNode.insertBefore(successDiv, form.nextSibling);

  // Remover mensaje después de 5 segundos
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

// ===== EFECTOS INTERACTIVOS =====
document.addEventListener("DOMContentLoaded", function () {
  // Efecto hover en tarjetas de proyectos
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Efecto parallax suave en hero
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector(".profile-image-container");

    if (heroImage) {
      const rate = scrolled * -0.5;
      heroImage.style.transform = `translateY(${rate}px)`;
    }
  });

  // Animación de contadores (si se agregan en el futuro)
  function animateCounters() {
    const counters = document.querySelectorAll(".counter");
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target"));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        counter.textContent = Math.floor(current);

        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        }
      }, 16);
    });
  }

  // Lazy loading para imágenes
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
});

// ===== UTILIDADES =====
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===== MANEJO DE ERRORES =====
window.addEventListener("error", function (e) {
  console.error("Error en la aplicación:", e.error);
});

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle para eventos de scroll
const throttledScrollHandler = debounce(function () {
  // Lógica de scroll optimizada
}, 16);

window.addEventListener("scroll", throttledScrollHandler);

// ===== ACCESIBILIDAD =====
document.addEventListener("keydown", function (e) {
  // Navegación con teclado
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-navigation");
  }
});

document.addEventListener("mousedown", function () {
  document.body.classList.remove("keyboard-navigation");
});

// ===== RESPONSIVE HELPERS =====
function isMobile() {
  return window.innerWidth <= 768;
}

function isTablet() {
  return window.innerWidth > 768 && window.innerWidth <= 1024;
}

// Ajustar comportamiento según dispositivo
window.addEventListener(
  "resize",
  debounce(function () {
    if (isMobile()) {
      // Comportamiento específico para móviles
      document.body.classList.add("mobile-device");
    } else {
      document.body.classList.remove("mobile-device");
    }
  }, 250)
);
