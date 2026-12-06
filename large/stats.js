(function () {
  "use strict";
  function count(selector) { return document.querySelectorAll(selector).length; }
  var values = { img: count(".tile img"), css: count("link[rel=stylesheet]"), js: count("script[src]") };
  Object.keys(values).forEach(function (key) {
    document.querySelectorAll('[data-count="' + key + '"]').forEach(function (node) {
      node.textContent = String(values[key]);
    });
  });
  var summary = document.querySelector("[data-status]");
  if (summary && !summary.textContent) {
    summary.textContent = "Rendered " + values.img + " images with " + values.css +
      " stylesheets and " + values.js + " scripts.";
  }
}());
