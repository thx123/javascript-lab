// The panel beside the map: a topic's summary, study pair, lessons and exercises.
import { lessonsByTopic } from "../content/lessons.js";
import { projects } from "../content/projects.js";
import { topics } from "../content/topics.js";
import {
  lessonLink,
  lessonUrl,
  partNames,
  partOf,
  partOfLesson,
  topicButton,
  topicIndex,
} from "./catalog.js";
import { $, announce, count, escapeHtml } from "./dom.js";
import { mountFeedback } from "./feedback.js";
import { arrowLeft, arrowRight, arrowUp, book, chevronDown, externalIcon } from "./icons.js";
import { state } from "./state.js";
import { inline, paragraphs } from "./text.js";
import { nextInTypescript } from "./typescript.js";

export function renderTopicDetails(openComments = false) {
  const topic = topics[state.topic];
  const { slug, title, lessons } = lessonsByTopic[state.topic];
  const heading = topic.heading ?? title;
  const part = partOf(state.topic);
  const lessonCount = count(lessons.length, "lesson");
  const exercises = lessons.reduce((total, lesson) => total + lesson.exercises.length, 0);
  const exerciseCount = count(exercises, "exercise");

  $("#back").innerHTML = backLabel();
  $("#detail").dataset.part = part;
  $("#detail").innerHTML = `
    ${state.mapFromProject ? `<button class="back" data-return>${backLabel()}</button>` : ""}
    <div class="brow">
      <span>Part ${part + 1} &nbsp; / &nbsp; ${partNames[part]}</span>
      <button data-top>${arrowUp} Back to map</button>
    </div>
    <h2>${lessonLink(slug, heading, 17)}</h2>
    <div class="explain">${withLinks(paragraphs(topic.summary))}</div>
    <div class="related">
      <span>Related</span>
      ${topic.related.map(related => topicButton(topicIndex(related))).join("")}
    </div>
    ${studyPair(topic.studyTogether)}
    <div class="meta">
      <span>${lessonCount}</span>
      ${exercises ? `<small>${book} ${exerciseCount}</small>` : ""}
    </div>
    <ol class="lessons">${lessons.map(lessonRow).join("")}</ol>
    ${nextInTypescript(slug)}`;
  mountFeedback($("#detail"), {
    title: topic.label,
    hash: slug,
    term: `topic/${slug}`,
    autoOpen: openComments,
  });
  announce(`${heading}, ${lessonCount}, ${exerciseCount}`);
}

// The way back to a project is beside the tabs on wide screens, and otherwise in this panel.
const backLabel = () =>
  `${arrowLeft} Back to ${escapeHtml(projects[state.project].name)}, step ${state.projectStep + 1}`;

// Turns [label|slug] into a link.
const withLinks = text =>
  text.replace(/\[([^\]|]+)\|([a-z-]+)\]/g, (_, label, slug) => lessonLink(slug, label, 0));

function studyPair({ lessons, task, step, project }) {
  const [first, second] = lessons.map(
    ({ slug, label }) =>
      `<span data-part="${partOfLesson(slug)}">${lessonLink(slug, label, 11)}</span>`,
  );
  let action = "";
  if (step) action = `<button data-stage="${step - 1}">Try it live ${arrowRight}</button>`;
  if (project) {
    const { name } = projects[project - 1];
    action = `<button data-build="${project - 1}">${escapeHtml(name)} ${arrowRight}</button>`;
  }
  return `
    <div class="pairing">
      <div class="pair-title"><span class="mono">Study together</span>${action}</div>
      <div class="pair-links">${first} <i>+</i> ${second}</div>
      <p>${inline(task)}</p>
    </div>`;
}

function lessonRow({ slug, title, exercises }, index) {
  const number = String(index + 1).padStart(2, "0");
  return `
    <li>
      <div class="lessonrow">
        <a href="${lessonUrl(slug)}" target="_blank" rel="noopener noreferrer"><span class="idx">${number}</span><span>${escapeHtml(title)}${externalIcon(10)}</span></a>
        ${exercises.length ? exerciseToggle(slug, title, exercises) : ""}
      </div>
      ${exercises.length ? exerciseList(slug, exercises) : ""}
    </li>`;
}

const exerciseToggle = (slug, title, exercises) =>
  `<button class="tasktoggle" data-tasks="${slug}" aria-label="${count(exercises.length, "exercise")} for ${escapeHtml(title)}" aria-expanded="${state.openExercises.has(slug)}" aria-controls="tasks-${slug}">${book}${exercises.length}${chevronDown}</button>`;

const exerciseList = (slug, exercises) => `
  <ul class="tasklist" id="tasks-${slug}" ${state.openExercises.has(slug) ? "" : "hidden"}>
    ${exercises.map(exercise => `<li>${lessonLink(exercise.slug, exercise.title)}</li>`).join("")}
  </ul>`;

export function toggleExercises(button) {
  const slug = button.dataset.tasks;
  const open = !state.openExercises.has(slug);
  if (open) state.openExercises.add(slug);
  else state.openExercises.delete(slug);
  button.setAttribute("aria-expanded", open);
  $(`#tasks-${slug}`).hidden = !open;
}
