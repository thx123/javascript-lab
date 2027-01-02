// "Project paths": the code of small projects, explained one step at a time.
import { projects } from "../content/projects.js";
import { steps as labSteps } from "../content/steps/index.js";
import { findEntry, lessonLink, partOf, partOfLesson, topicButton } from "./catalog.js";
import { $, $$, announce, escapeHtml, highlight } from "./dom.js";
import { activeTerm, mountFeedback, topicUrl, updateFeedbackTarget } from "./feedback.js";
import { siteUrl } from "./feedback-config.js";
import { arrowRight } from "./icons.js";
import { state } from "./state.js";
import { inline, paragraphs } from "./text.js";

export function renderProject(openComments = false) {
  const project = projects[state.project];
  const exercise = findEntry(`task/${project.exercise}`);
  $("#choices").innerHTML = projects
    .map(
      ({ name }, index) =>
        `<button data-project="${index}" aria-pressed="${index === state.project}">${escapeHtml(name)}</button>`,
    )
    .join("");
  const term = `project/${project.id}`;
  if (activeTerm() === term) {
    renderProjectStep();
    return;
  }
  $("#project").innerHTML = `
    <h2>${escapeHtml(project.title)}</h2>
    <div class="goal">${paragraphs(project.goal)}</div>
    ${project.fromLab ? linkToLab(project.fromLab) : ""}
    <div class="project-grid">
      <ol class="steps">${project.steps.map(projectStep).join("")}</ol>
      <div class="demo">
        <figure class="example" id="example">
          <figcaption>Example.js <span>Select a step to trace the code</span></figcaption>
          <code class="code">${project.code.split("\n").map(codeLine).join("")}</code>
          <div class="project-links"></div>
        </figure>
        <div class="try"><span class="mono">Practice</span>${lessonLink(exercise.slug, exercise.title, 13)}</div>
        ${state.project === projects.length - 1 ? nextButton : ""}
      </div>
    </div>`;
  mountFeedback($("#project"), {
    title: project.name,
    hash: `path/${state.project + 1}/${state.projectStep + 1}`,
    term,
    backlink: topicUrl(siteUrl, `path/${state.project + 1}/1`),
    autoOpen: openComments,
  });
  renderProjectStep();
}

const nextButton = `<button class="jumpPair" data-view="typescript">Next: TypeScript ${arrowRight}</button>`;

const linkToLab = text => `
  <p class="goal">${inline(text)}</p>
  <button class="jumpPair" data-stage="${labSteps.length - 1}">Back to Learn together, step ${labSteps.length}</button>`;

const projectStep = ({ lesson, title, why }, index) => `
  <li>
    <button class="step" data-step="${index}" data-part="${partOfLesson(lesson)}" aria-controls="example">
      <b>${index + 1}</b><strong>${escapeHtml(title)}</strong><span>${inline(why)}</span>
    </button>
  </li>`;

const codeLine = (line, index) =>
  `<div><i aria-hidden="true">${index + 1}</i>${highlight(line)}</div>`;

// Highlights the lines of the selected step.
export function renderProjectStep() {
  const { lesson, title, lines } = projects[state.project].steps[state.projectStep];
  const entry = findEntry(lesson);
  $$("[data-step]").forEach((button, index) =>
    button.setAttribute("aria-pressed", index === state.projectStep),
  );
  $$(".code div").forEach((line, index) =>
    line.classList.toggle("active", lines.includes(index + 1)),
  );
  $("#example").dataset.part = partOf(entry.topic);
  $(".project-links").innerHTML =
    lessonLink(lesson, entry.title, 13) + topicButton(entry.topic, "pick", "Show on map");
  updateFeedbackTarget({ hash: `path/${state.project + 1}/${state.projectStep + 1}` });
  announce(`${title}. ${entry.title}, lines ${lines.join(", ")}`);
}
