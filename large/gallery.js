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

  var status = document.querySelector("[data-status]");
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var wanted = chip.getAttribute("data-filter");
      chips.forEach(function (other) { other.setAttribute("aria-pressed", String(other === chip)); });
      var shown = 0;
      tiles.forEach(function (tile) {
        var visible = wanted === "all" || tile.getAttribute("data-group") === wanted;
        tile.hidden = !visible;
        if (visible) { shown += 1; }
      });
      if (status) {
        status.textContent = "Showing " + shown + " of " + tiles.length + " tiles.";
      }
    });
  });

  var dialog = document.querySelector("[data-lightbox]");
  var large = dialog ? dialog.querySelector("img") : null;
  tiles.forEach(function (tile) {
    var button = tile.querySelector("button[data-large]");
    if (!button || !dialog || !large) { return; }
    button.addEventListener("click", function () {
      large.src = button.getAttribute("data-large");
      large.alt = button.querySelector("img").alt + " (expanded)";
      if (typeof dialog.showModal === "function") { dialog.showModal(); }
    });
  });
  if (dialog) {
    var close = dialog.querySelector("[data-close]");
    if (close) { close.addEventListener("click", function () { dialog.close(); }); }
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) { dialog.close(); }
    });
  }
}());
