/* =========================================================
   JM · animations.js
   Revelado al hacer scroll, header sticky y contador de stats.
   ========================================================= */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header sticky ---------- */
  var header = document.getElementById("header");
  function updateHeaderState() {
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ---------- Revelado al hacer scroll ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Contador de estadísticas (Sobre nosotros) ---------- */
  var counters = document.querySelectorAll(".stat-card__value[data-count]");
  if (counters.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    var targets = { 0: 120, 1: 45 }; // Placeholders: proyectos entregados / soluciones desarrolladas

    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var index = Array.prototype.indexOf.call(counters, el);
          var target = targets[index] !== undefined ? targets[index] : 50;
          animateCount(el, target);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  function animateCount(el, target) {
    var duration = 1400;
    var start = performance.now();

    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(eased * target);
      el.textContent = "+" + value;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = "+" + target;
      }
    }
    requestAnimationFrame(step);
  }
})();
