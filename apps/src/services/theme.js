const KEY = "gc.theme"; // "light" | "dark" | "system"

function apply(theme) {
  const root = document.documentElement;
  if (theme === "light") root.setAttribute("data-theme", "light");
  else if (theme === "dark") root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme"); // system (usa media query)
}

export function getTheme() {
  return localStorage.getItem(KEY) || "system";
}

export function setTheme(value) {
  localStorage.setItem(KEY, value);
  apply(value);
}

export function toggleTheme() {
  const cur = getTheme();
  const next = cur === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

// inicializa al cargar el bundle
apply(getTheme());
