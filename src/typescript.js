// "TypeScript": what to learn after JavaScript, and the TypeScript exercise in a lab step.
import { typescriptStops } from "../content/typescript.js";
import { topicButton, topicIndex } from "./catalog.js";
import { $, announce, escapeHtml, highlight } from "./dom.js";
import { mountFeedback } from "./feedback.js";
import { arrowRight, externalIcon } from "./icons.js";
import { state } from "./state.js";
import { inline, paragraphs } from "./text.js";

const link = (url, label) =>
  `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}${externalIcon(12)}</a>`;

const handbookLink = ({ path, label }) =>
  link(`https://www.typescriptlang.org/docs/handbook/${path}`, label);

const playgroundLink = (code, label) =>
  link(
    `https://www.typescriptlang.org/play/?filetype=ts&strict=true#src=${encodeURIComponent(code)}`,
    label,
  );

const whatItIs = `TypeScript is JavaScript with types added.

* **Before your code runs** :: it looks for mistakes
* **When it runs** :: the types are gone, and the browser runs plain JavaScript`;

export function renderTypescript(openComments = false) {
  $("#next").innerHTML = `
    <h2>Next: TypeScript</h2>
    <div class="goal">${paragraphs(whatItIs)}</div>
    <p class="goal">Come here once JavaScript feels familiar. Each stop starts from something you already know. For a quick tour first, read ${handbookLink({ path: "typescript-in-5-minutes.html", label: "TypeScript for JavaScript programmers" })}.</p>
    <ol class="stops">${typescriptStops.map(stopRow).join("")}</ol>
    <p class="goal">Ready to use it on your own code? Put <code>// @ts-check</code> at the top of a JavaScript file, and editors like VS Code will check it as you type. ${handbookLink({ path: "intro-to-js-ts.html#ts-check", label: "How @ts-check works" })}</p>`;
  mountFeedback($("#next"), {
    title: "TypeScript",
    hash: "typescript",
    term: "typescript",
    autoOpen: openComments,
  });
  announce(`Next: TypeScript, ${typescriptStops.length} stops`);
}

function stopRow({ topic, title, known, adds, file, code, read, step }, index) {
  const shown = file ? `// ${file.name}\n${file.code}\n\n// app.ts\n${code}` : code;
  // The Playground has one file, so it can't open an example that imports another.
  const playground = file ? "" : playgroundLink(code, "Try it");
  const exercise = step
    ? `<button class="morelink" data-part="0" data-exercise="${step - 1}">Exercise in step ${step} ${arrowRight}</button>`
    : "";
  return `
    <li>
      <b>${index + 1}</b>
      <div>
        <h3>${escapeHtml(title)}</h3>
        ${paragraphs(`* **You know** :: ${known}\n* **New** :: ${adds}`)}
        <p>${topicButton(topicIndex(topic))}</p>
      </div>
      <div>
        <pre>${markErrors(highlight(shown))}</pre>
        <div class="stop-links">${handbookLink(read)}${playground}${exercise}</div>
      </div>
    </li>`;
}

const markErrors = html => html.replace(/\/\/ Error.*/g, comment => `<i>${comment}</i>`);

// The pointer at the end of a topic's lessons.
export function nextInTypescript(topicSlug) {
  const stop = typescriptStops.find(({ topic }) => topic === topicSlug);
  if (!stop) return "";
  return `
    <div class="pairing next-typescript">
      <div class="pair-title"><span class="mono">Next in TypeScript</span><button data-view="typescript">See all ${typescriptStops.length} ${arrowRight}</button></div>
      <p>${inline(stop.adds)}</p>
      <div class="pair-links">${handbookLink(stop.read)}</div>
    </div>`;
}

export function typescriptExercise(exercise) {
  const { title, intro, code, note, question, mistake, answer, tryNext, handbook } = exercise;
  return `
    <details class="quiz typescript" ${state.exerciseOpen ? "open" : ""}>
      <summary>${inline(title)}</summary>
      <p>${inline(intro)}</p>
      <pre>${highlight(code)}</pre>
      <p>${inline(note)}</p>
      <p>${inline(question)}</p>
      <p>${playgroundLink(code, "Try it in the TypeScript Playground")}</p>
      <details>
        <summary>Show answer</summary>
        <p>${inline(answer)}</p>
        <pre>${escapeHtml(mistake.error)}</pre>
        <p>${inline(tryNext)}</p>
      </details>
      <p>TypeScript Handbook: ${handbookLink(handbook)}</p>
      <button class="jumpPair" data-view="typescript">See what else TypeScript adds ${arrowRight}</button>
    </details>`;
}
