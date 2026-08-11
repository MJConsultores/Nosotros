/* =========================================================
   JM · main.js
   Menú móvil, cierre de nav al navegar y validación de formulario.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Menú móvil ---------- */
  var menuToggle = document.getElementById("menuToggle");
  var mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    mobileNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMobileNav() {
    var isOpen = mobileNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", toggleMobileNav);

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    // Cierra el menú si se redimensiona a escritorio
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeMobileNav();
    });
  }

  /* ---------- Validación del formulario de contacto ---------- */
  var form = document.getElementById("contactForm");
  if (!form) return;

  var fields = {
    name: { el: document.getElementById("name"), error: document.getElementById("nameError") },
    email: { el: document.getElementById("email"), error: document.getElementById("emailError") },
    projectType: { el: document.getElementById("projectType"), error: document.getElementById("projectTypeError") },
    description: { el: document.getElementById("description"), error: document.getElementById("descriptionError") }
  };

  var messages = {
    name: "Indica tu nombre.",
    email: "Introduce un email válido.",
    projectType: "Selecciona el tipo de proyecto.",
    description: "Cuéntanos brevemente en qué consiste tu proyecto."
  };

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateField(key) {
    var field = fields[key];
    var value = field.el.value.trim();
    var valid = true;

    if (key === "email") {
      valid = value.length > 0 && isValidEmail(value);
    } else if (key === "description") {
      valid = value.length >= 10;
    } else {
      valid = value.length > 0;
    }

    var fieldWrapper = field.el.closest(".form-field");
    if (valid) {
      fieldWrapper.classList.remove("has-error");
      field.error.textContent = "";
    } else {
      fieldWrapper.classList.add("has-error");
      field.error.textContent = messages[key];
    }
    return valid;
  }

  Object.keys(fields).forEach(function (key) {
    var el = fields[key].el;
    el.addEventListener("blur", function () { validateField(key); });
    el.addEventListener("input", function () {
      if (el.closest(".form-field").classList.contains("has-error")) {
        validateField(key);
      }
    });
  });

  var successMessage = document.getElementById("formSuccess");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var allValid = Object.keys(fields).map(validateField).every(Boolean);

    if (!allValid) {
      successMessage.textContent = "";
      var firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
      if (firstError) firstError.focus();
      return;
    }

    // TODO: sustituir por el envío real a un backend / servicio de email.
    // Ver README.md → "Cómo conectar el formulario con un backend".
    console.log("Formulario listo para enviar:", {
      name: fields.name.el.value.trim(),
      company: document.getElementById("company").value.trim(),
      email: fields.email.el.value.trim(),
      phone: document.getElementById("phone").value.trim(),
      projectType: fields.projectType.el.value,
      budget: document.getElementById("budget").value,
      description: fields.description.el.value.trim()
    });

    form.reset();
    successMessage.textContent = "¡Gracias! Hemos recibido tu solicitud y te responderemos muy pronto.";
  });
})();
