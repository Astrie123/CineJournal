const THEME_KEY = "cinejournal_theme";

function applyTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem(THEME_KEY, themeName);

  const switcher = document.getElementById("theme-switcher");
  if (switcher) switcher.value = themeName;
}

const savedTheme = localStorage.getItem(THEME_KEY) || "default";
applyTheme(savedTheme);

document.addEventListener("DOMContentLoaded", () => {
  const switcher = document.getElementById("theme-switcher");
  if (switcher) {
    switcher.value = savedTheme;
    switcher.addEventListener("change", (e) => applyTheme(e.target.value));
  }
});
