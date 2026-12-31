// "Learn together": one example that grows step by step.
import { steps } from "../content/steps/index.js";
import { lessonLink, partOfLesson } from "./catalog.js";
import { $, $$, announce, count, escapeHtml, focusQuietly, highlight } from "./dom.js";
import { arrowLeft, arrowRight, externalIcon, play, restart } from "./icons.js";
import { state } from "./state.js";

export function renderLab() {
  const step = steps[state.step];
  renderLadder();
  $("#workshop").innerHTML = `
    ${stepHeader(step)}
    <div class="livepair">
      ${sourcePanel(step)}
      <div class="live-side">
        <div id="sandbox"></div>
        <p class="hint">${step.tip}</p>
        <ol class="trace" aria-label="What happens in order">
          ${step.trace.map(label => `<li><i></i>${escapeHtml(label)}</li>`).join("")}
        </ol>
      </div>
    </div>
    <details class="quiz"><summary>${step.quiz.question}</summary><p>${step.quiz.answer}</p></details>
    ${step.typescript ? typescriptExercise(step.typescript) : ""}
    <div class="sources">
      <span>Read together</span>
      ${step.readTogether.map(({ slug, label }) => `<span data-part="${partOfLesson(slug)}">${lessonLink(slug, label, 12)}</span>`).join("")}
    </div>`;
  startExample();
  announce(`Step ${state.step + 1}. ${step.title}`);
}

function renderLadder() {
  const rungs = steps.map(
    ({ javascript, browser }, index) => `
      <button aria-pressed="${index === state.step}" aria-controls="workshop" data-stage="${index}" aria-label="Step ${index + 1}, ${javascript} and ${browser}">
        <span>${javascript}</span><span class="rungs"><i></i><b>${index + 1}</b><i></i></span><span>${browser}</span>
      </button>`,
  );
  $("#ladder").style.setProperty("--steps", steps.length);
  $("#ladder").innerHTML = `
    <div class="axes"><span>JavaScript</span><span>Browser</span></div>
    ${rungs.join("")}`;
}

function stepHeader(step) {
  const isFirst = state.step === 0;
  const isLast = state.step === steps.length - 1;
  const flow = step.flow?.map(item => `<li>${item}</li>`).join("");
  return `
    <div class="lab-actions">
      <span class="mono">Step ${state.step + 1} of ${steps.length}</span>
      <div>
        <button data-prev ${isFirst ? "disabled" : ""} aria-label="Previous step">${arrowLeft}</button>
        <button data-next>${isLast ? "Next: Fetch data project" : "Next step"} ${arrowRight}</button>
      </div>
    </div>
    <h2>${step.title}</h2>
    <p class="intro">${step.intro}</p>
    ${flow ? `<ol class="flow">${flow}</ol>` : ""}`;
}

// Shows the source of the step's run() function, without its trace() calls.
function sourcePanel(step) {
  const lines = sourceLines(step.run);
  const takeBlock = () => showCode(lines.splice(0, lines.indexOf("") + 1));
  const setup = step.foldSetup
    ? `<details><summary>Find the paragraph and button${step.hasCancel ? "s" : ""}</summary><pre>${takeBlock()}</pre></details>`
    : "";
  const helper = step.helper
    ? `<details><summary>${step.helper.summary}</summary><pre>${takeBlock()}</pre><p>${step.helper.note}</p></details>`
    : "";
  return `
    <div class="source">
      <div class="source-head">HTML</div>
      <pre>${exampleHtml(step)}</pre>
      <div class="source-head js-head">JavaScript</div>
      ${setup}${helper}
      <pre>${showCode(lines)}</pre>
      ${step.note ? `<p class="notation">${step.note}</p>` : ""}
    </div>`;
}

function sourceLines(run) {
  const body = run.toString().split("\n").slice(1, -1);
  const indent = body[0].search(/\S/);
  return body.filter(line => !line.includes("trace(")).map(line => line.slice(indent));
}

const showCode = lines => lines.map(highlight).join("\n").trim();

function exampleHtml(step) {
  const elements = ['<p id="message">Ready</p>'];
  if (!step.runButton) elements.push('<button id="go">Greet</button>');
  if (step.hasCancel) elements.push('<button id="cancel" disabled>Cancel</button>');
  return showCode(elements);
}

function typescriptExercise({ title, intro, code, note, question, mistake, answer, ...links }) {
  const playground = `https://www.typescriptlang.org/play/?filetype=ts&strict=true#src=${encodeURIComponent(code)}`;
  const handbook = `https://www.typescriptlang.org/docs/handbook/${links.handbook.path}`;
  const link = (url, label) =>
    `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}${externalIcon(12)}</a>`;
  return `
    <details class="quiz typescript">
      <summary>${title}</summary>
      <p>${intro}</p>
      <pre>${highlight(code)}</pre>
      <p>${note}</p>
      <p>${question}</p>
      <p>${link(playground, "Try it in the TypeScript Playground")}</p>
      <details>
        <summary>Show answer</summary>
        <p>${answer}</p>
        <pre>${escapeHtml(mistake.error)}</pre>
        <p>${links.tryNext}</p>
      </details>
      <p>TypeScript Handbook: ${link(handbook, links.handbook.label)}</p>
    </details>`;
}

// Draws a fresh live page and connects the step's code to it.
export function startExample() {
  const step = steps[state.step];
  const sandbox = $("#sandbox");
  sandbox.innerHTML = livePage(step);

  const mainButton = sandbox.querySelector("button.act");
  const counter = step.hasCounter ? startCounter(sandbox) : null;
  const trace = position => {
    // A timer from before a reset can still finish. Ignore it.
    if (!mainButton.isConnected) return;
    counter?.update(position);
    $$(".trace li").forEach((item, index) => {
      item.classList.toggle("passed", index < position);
      item.classList.toggle("now", index === position);
    });
  };

  trace(0);
  if (step.runButton) {
    mainButton.addEventListener("click", () => {
      if (mainButton.hasAttribute("data-again")) return restartExample();
      step.run(trace);
      mainButton.innerHTML = `Try again ${restart(14)}`;
      mainButton.setAttribute("data-again", "");
    });
  } else {
    mainButton.addEventListener("click", () => trace(1));
    step.run(trace);
  }
}

export function restartExample() {
  startExample();
  focusQuietly($("#sandbox .act"));
}

function livePage(step) {
  const mainButton = step.runButton
    ? `<button class="act" data-play>Run code ${play}</button>`
    : '<button class="act" id="go">Greet</button>';
  const cancel = step.hasCancel
    ? '<button class="counter" id="cancel" disabled>Cancel</button>'
    : "";
  const counter = step.hasCounter
    ? `<div class="probe">
        <p><strong>Is the page frozen while it waits?</strong><span role="status"></span></p>
        <button class="counter" data-counter>Counter <b>0</b> +</button>
      </div>`
    : "";
  return `
    <div class="windowbar">
      <span><i></i><i></i><i></i></span>Live page<button data-restart aria-label="Reset example">${restart(15)} Reset</button>
    </div>
    <div class="windowbody">
      <p id="message" aria-live="polite">Ready</p>
      ${mainButton}
      ${cancel}
    </div>
    ${counter}`;
}

// The counter is not part of the lesson's code. It lets the learner test that the page still
// responds during a wait. Trace positions 1 and 2 are the wait.
function startCounter(sandbox) {
  const probe = sandbox.querySelector(".probe");
  const status = probe.querySelector("span");
  const button = probe.querySelector("[data-counter]");
  const total = button.querySelector("b");
  let waiting = false;
  let clicks = 0;

  function update(position) {
    if (position === 1) clicks = 0;
    waiting = position === 1 || position === 2;
    probe.classList.toggle("waiting", waiting);
    status.textContent = statusText(position);
  }

  function statusText(position) {
    const worked = `${count(clicks, "click")} worked during the wait.`;
    if (position === 0) return "Click Greet, then click the counter to find out.";
    if (waiting) return clicks ? `${worked} Not frozen!` : "Waiting now. Click the counter!";
    return clicks
      ? `${worked} The page never froze.`
      : "No clicks this time. Click Greet, then the counter.";
  }

  button.addEventListener("click", () => {
    total.textContent = Number(total.textContent) + 1;
    if (!waiting) return;
    clicks++;
    update(2);
  });

  return { update };
}
