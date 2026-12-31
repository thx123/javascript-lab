// The color theme. index.html applies a remembered theme early, to avoid a flash.
import { $ } from "./dom.js";
import { themeIcons } from "./icons.js";
import { recall, remember } from "./storage.js";

const chooser = $("#appearance");
const listeners = new Set();

export const currentTheme = () => document.documentElement.dataset.theme || "system";

export function onThemeChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function applyTheme(name) {
  const theme = name === "dark" || name === "light" ? name : "system";
  chooser.value = theme;
  $("#themeIcon").innerHTML = themeIcons[theme];
  if (theme === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = theme;
}

export function startTheme() {
  applyTheme(recall("theme") || "dark");
  chooser.addEventListener("change", () => {
    applyTheme(chooser.value);
    remember("theme", chooser.value);
    const theme = currentTheme();
    for (const listener of listeners) listener(theme);
  });
}
