import { steps } from "../content/steps/index.js";
import { entries, lessonLink, normalize, partOf, topicButton } from "./catalog.js";
import { $, announce, count, escapeHtml } from "./dom.js";
import { arrowRight, cross } from "./icons.js";

export const searchBox = $("#q");

export function renderSearch(query) {
  const results = findEntries(query);
  const typescript = suggestedTypescript(query);
  const total = count(results.length + (typescript ? 1 : 0), "result");
  $("#matches").innerHTML = `
    <div class="project-head">
      <h2>${total}</h2>
      <button class="reset" data-clear>Clear search ${cross}</button>
    </div>
    ${suggestedStep(query)}
    ${typescript}
    ${
      results.length || typescript
        ? results.map(resultRow).join("")
        : '<p class="goal">Try a broader term, like “events”, “array” or “fetch”.</p>'
    }`;
  announce(total);
}

const hasEveryWord = (text, query) =>
  normalize(query)
    .split(/\s+/)
    .every(word => text.includes(word));

// Exact titles come first, then topics, lessons and exercises.
function findEntries(query) {
  const kinds = ["Topic", "Lesson", "Exercise"];
  const rank = ({ title, kind }) =>
    normalize(title) === normalize(query) ? -1 : kinds.indexOf(kind);
  return entries
    .filter(({ terms }) => hasEveryWord(terms, query))
    .sort((a, b) => rank(a) - rank(b));
}

function suggestedStep(query) {
  const index = steps.findIndex(({ javascript, browser, title, readTogether }) => {
    const lessons = readTogether.flatMap(({ slug, label }) => [slug, label]);
    return hasEveryWord(normalize([javascript, browser, title, ...lessons].join(" ")), query);
  });
  if (index < 0) return "";
  const { javascript, browser } = steps[index];
  return `<button class="jumpPair" data-stage="${index}">Try ${javascript} + ${browser} ${arrowRight}</button>`;
}

// The TypeScript page is not a lesson, so it has no result of its own.
function suggestedTypescript(query) {
  const start = normalize(query);
  if (start.length < 4 || !"typescript".startsWith(start)) return "";
  return `<button class="jumpPair" data-view="typescript">Next: TypeScript ${arrowRight}</button>`;
}

const resultRow = ({ kind, slug, title, topic, lesson }) => `
  <div class="result" data-part="${partOf(topic)}">
    <div>
      <span class="mono">${kind}</span>${lessonLink(slug, title, 12)}
      ${lesson ? `<small>${escapeHtml(lesson)}</small>` : ""}
    </div>
    ${topicButton(topic, "pick")}
  </div>`;
