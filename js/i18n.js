document.documentElement.classList.add("js");
(function () {
  "use strict";
  var I18N = window.I18N || {};
  var SUPPORTED = ["en", "ru", "kk"];
  var currentLang = "en";

  function getInitialLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q && SUPPORTED.indexOf(q) !== -1) return q;
    var stored = null;
    try { stored = localStorage.getItem("lang"); } catch (e) {}
    if (stored && SUPPORTED.indexOf(stored) !== -1) return stored;
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("kk") === 0) return "kk";
    if (nav.indexOf("ru") === 0) return "ru";
    return "en";
  }

  function t(key, lang) {
    var dict = I18N[lang] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var en = I18N.en || {};
    if (Object.prototype.hasOwnProperty.call(en, key)) {
      if (lang !== "en") console.warn('Missing i18n key "' + key + '" for lang "' + lang + '"');
      return en[key];
    }
    console.warn('Missing i18n key "' + key + '"');
    return "";
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    document.documentElement.lang = lang;

    var titleKey = document.body.getAttribute("data-title-key");
    if (titleKey) {
      var name = t("site.name", lang);
      var title = titleKey === "home" ? name : t(titleKey, lang) + " — " + name;
      document.title = title;
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", title);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = t(key, lang);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var spec = el.getAttribute("data-i18n-attr");
      spec.split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var attr = parts[0].trim();
        var key = parts[1].trim();
        if (attr && key) el.setAttribute(attr, t(key, lang));
      });
    });

    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href) return;
      if (a.getAttribute("target") === "_blank") return;
      if (/^(https?:|mailto:|tel:|#)/i.test(href)) return;
      if (!a.hasAttribute("data-base-href")) {
        a.setAttribute("data-base-href", href);
      }
      var base = a.getAttribute("data-base-href");
      try {
        var u = new URL(base, location.href);
        u.searchParams.set("lang", lang);
        var rel = u.pathname.substring(u.pathname.lastIndexOf("/") + 1) + u.search + u.hash;
        a.setAttribute("href", rel);
      } catch (e) {
        a.setAttribute("href", base);
      }
    });

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      var isOn = btn.getAttribute("lang") === lang;
      btn.setAttribute("aria-pressed", isOn ? "true" : "false");
    });

    try { localStorage.setItem("lang", lang); } catch (e) {}

    history.replaceState(null, "", "?lang=" + lang + location.hash);

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  function switchLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    applyLang(lang);
    var nav = document.getElementById("primary-nav");
    var toggle = document.querySelector(".nav-toggle");
    if (nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.classList.remove("open");
      }
    }
  }

  function init() {
    var lang = getInitialLang();
    applyLang(lang);

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchLang(btn.getAttribute("lang"));
      });
    });
  }

  window.I18NApply = applyLang;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
