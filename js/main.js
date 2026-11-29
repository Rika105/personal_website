(function () {
  "use strict";
  var I18N = window.I18N || {};

  function tt(key, lang) {
    var dict = I18N[lang] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var en = I18N.en || {};
    return Object.prototype.hasOwnProperty.call(en, key) ? en[key] : "";
  }

  function currentLang() {
    return document.documentElement.lang || "en";
  }

  // Mobile navigation toggle
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Fade-in on scroll
  function initReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  // Skills tags (Projects page)
  function renderSkills() {
    var box = document.getElementById("skills-tags");
    if (!box) return;
    var lang = document.documentElement.lang || "en";
    var dict = window.I18N || {};
    var skills = (dict[lang] && dict[lang]["skills"]) || (dict.en && dict.en["skills"]) || "";
    while (box.firstChild) box.removeChild(box.firstChild);
    skills.split(",").forEach(function (s) {
      var span = document.createElement("span");
      span.className = "tag";
      span.textContent = s.trim();
      box.appendChild(span);
    });
  }

  // Contact form validation + mailto
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var nameEl = document.getElementById("field-name");
    var emailEl = document.getElementById("field-email");
    var messageEl = document.getElementById("field-message");
    var notice = document.getElementById("form-notice");
    var recipient = form.getAttribute("data-recipient");

    function setError(field, errId, msg) {
      var err = document.getElementById(errId);
      if (err) {
        err.textContent = msg;
        err.classList.add("show");
      }
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", errId);
    }

    function clearError(field, errId) {
      var err = document.getElementById(errId);
      if (err) {
        err.textContent = "";
        err.classList.remove("show");
      }
      field.removeAttribute("aria-invalid");
    }

    function validEmail(v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    }

    [nameEl, emailEl, messageEl].forEach(function (el) {
      el.addEventListener("input", function () {
        if (el.getAttribute("aria-invalid") === "true") {
          clearError(el, el.getAttribute("data-err"));
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = currentLang();
      var firstInvalid = null;

      if (!nameEl.value.trim()) {
        setError(nameEl, "err-name", tt("err.name", lang));
        firstInvalid = firstInvalid || nameEl;
      } else {
        clearError(nameEl, "err-name");
      }

      if (!emailEl.value.trim() || !validEmail(emailEl.value.trim())) {
        setError(emailEl, "err-email", tt("err.email", lang));
        firstInvalid = firstInvalid || emailEl;
      } else {
        clearError(emailEl, "err-email");
      }

      if (!messageEl.value.trim()) {
        setError(messageEl, "err-message", tt("err.message", lang));
        firstInvalid = firstInvalid || messageEl;
      } else {
        clearError(messageEl, "err-message");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var message = messageEl.value.trim();
      var subject = "Message from website — " + name;
      var body = message + "\n\n" + email;
      window.location.href =
        "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (notice) {
        notice.textContent = tt("form.opened", lang);
        notice.classList.add("show");
      }
      form.reset();
    });
  }

  function init() {
    initNav();
    initReveal();
    initContactForm();
    renderSkills();
    document.addEventListener("langchange", renderSkills);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
