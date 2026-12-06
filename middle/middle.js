(function () {
  "use strict";
  var root = document.documentElement;
  var stored = null;
  try { stored = window.localStorage.getItem("csi205-theme"); } catch (error) { stored = null; }
  if (stored === "dark") { root.setAttribute("data-theme", "dark"); }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    var dark = root.getAttribute("data-theme") === "dark";
    button.setAttribute("aria-pressed", String(dark));
    button.addEventListener("click", function () {
      dark = !dark;
      if (dark) { root.setAttribute("data-theme", "dark"); }
      else { root.removeAttribute("data-theme"); }
      button.setAttribute("aria-pressed", String(dark));
      try { window.localStorage.setItem("csi205-theme", dark ? "dark" : "light"); }
      catch (error) { /* storage may be blocked; the theme still applies */ }
    });
  });

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
}());
