const page = document.getElementById("atlas");

export const $ = selector => page.querySelector(selector);
export const $$ = selector => [...page.querySelectorAll(selector)];

export const escapeHtml = text =>
  String(text).replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);

export const count = (number, noun) => `${number} ${noun}${number === 1 ? "" : "s"}`;

// Tells screen readers what changed.
export function announce(text) {
  $("#live").textContent = text;
}

export function scrollIntoViewIfNeeded(element) {
  const { top } = element.getBoundingClientRect();
  if (top < 0 || top > window.innerHeight * 0.6) element.scrollIntoView({ block: "start" });
}

export const focusQuietly = element => element.focus({ preventScroll: true });

const keywords =
  "async|await|catch|class|const|else|extends|finally|for|function|if|let|new|of|return|this|throw|try|yield|true|false|2000|600";
const stringOrKeyword = new RegExp(`(&#34;.*?&#34;)|\\b(${keywords})\\b`, "g");

// Marks strings with <strong> and keywords with <em>.
export const highlight = code =>
  escapeHtml(code).replace(stringOrKeyword, (match, string) =>
    string ? `<strong>${match}</strong>` : `<em>${match}</em>`,
  );
