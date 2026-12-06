"use strict";
const themeButton = document.querySelector(".theme");
const root = document.documentElement;
function applyTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
}
let saved;
try { saved = localStorage.getItem("portfolio-theme"); } catch (error) { console.debug(error.message); }
applyTheme(saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  applyTheme(dark);
  try { localStorage.setItem("portfolio-theme", root.dataset.theme); }
  catch (error) { console.debug(error.message); }
});
