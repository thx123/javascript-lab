// Remembers choices in this browser. Storage can be blocked, so nothing may depend on it.
const prefix = "js-info-atlas:";

export function remember(name, value) {
  try {
    localStorage.setItem(prefix + name, value);
  } catch {}
}

export function recall(name) {
  try {
    return localStorage.getItem(prefix + name);
  } catch {
    return null;
  }
}
