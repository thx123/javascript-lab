// "Topic map": which topics build on each other.
import { columns, topics, topRow } from "../content/topics.js";
import { lessonsByTopic } from "../content/lessons.js";
import { findEntry, partNames, partOf, topicIndex } from "./catalog.js";
import { $, $$, escapeHtml } from "./dom.js";
import { drawLines } from "./map-lines.js";
import { state } from "./state.js";

export const columnOf = topic =>
  columns.findIndex(column => column.topics.some(({ slug }) => slug === topics[topic].slug));

// The first topic in a column.
export const topOfColumn = column => topicIndex(columns[column].topics[0].slug);

// The topic and everything it builds on.
function pathTo(topic) {
  const { parent } = topics[topic];
  return parent === null ? [topic] : [...pathTo(topicIndex(parent)), topic];
}

// Adds the topics once. renderMap() then updates them.
export function buildMap() {
  const columnButtons = columns.map(
    ({ name }, index) => `<button data-branch="${index}">${name}</button>`,
  );
  const columnLists = columns.map(
    (column, index) =>
      `<div class="branch" id="branch${index}">${column.topics.map(({ slug, level }) => topicStop(slug, level)).join("")}</div>`,
  );
  $("#rails").insertAdjacentHTML(
    "beforeend",
    `${topRow.map(slug => topicStop(slug)).join("")}
     <div id="routes" role="group" aria-label="Map branches">${columnButtons.join("")}</div>
     ${columnLists.join("")}`,
  );
}

function topicStop(slug, level = 0) {
  const topic = topicIndex(slug);
  const label = escapeHtml(topics[topic].label);
  const part = partOf(topic);
  const emphasis = topRow.includes(slug) ? "trunk" : level === 0 ? "hub" : "";
  return `
    <div class="stop ${emphasis}" style="--level:${level}" data-part="${part}" id="s${topic}">
      <button data-node="${topic}" aria-pressed="false" aria-controls="detail" aria-label="${label}, ${partNames[part]}, ${lessonsByTopic[topic].lessons.length} lessons"><i class="node"></i><span>${label}</span></button>
    </div>`;
}

// Marks the selected topic, its path and its study partner.
export function renderMap() {
  const path = pathTo(state.topic);
  const partnerLesson = topics[state.topic].studyTogether.lessons[1].slug;
  const partner = findEntry(partnerLesson).topic;
  topics.forEach((_, topic) => {
    const stop = $(`#s${topic}`);
    stop.classList.toggle("onpath", path.includes(topic));
    stop.classList.toggle("paired", topic === partner);
    stop.querySelector("button").setAttribute("aria-pressed", topic === state.topic);
  });
  $$(".branch").forEach((column, index) =>
    column.classList.toggle("current", index === state.column),
  );
  $$("[data-branch]").forEach((button, index) =>
    button.setAttribute("aria-pressed", index === state.column),
  );
  redrawMapLines();
}

export const redrawMapLines = () => drawLines(pathTo(state.topic));
