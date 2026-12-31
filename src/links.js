// Keeps the address in step with the page, so that any view can be shared
// and the browser's Back button returns to the previous view:
//   #pair/5     step 5 of the lab
//   #path/2/3   project 2, step 3
//   #async      a topic on the map
//   #typescript what to learn next
import { projects } from "../content/projects.js";
import { steps } from "../content/steps/index.js";
import { topics } from "../content/topics.js";
import { topicIndex } from "./catalog.js";
import { columnOf } from "./map.js";
import { state } from "./state.js";

// The position for a number in a link, or the first one if there is no such item.
const position = (number, items) => (items[number - 1] ? number - 1 : 0);

// The view the address shows. A change of view adds to the browser's history.
let linkedView;

export function readLink() {
  const [name, first, second] = location.hash.slice(1).split("/");
  if (name === "pair") {
    state.view = "lab";
    state.step = position(first, steps);
  } else if (name === "path") {
    state.view = "projects";
    state.project = position(first, projects);
    state.projectStep = position(second, projects[state.project].steps);
  } else if (name === "typescript") {
    state.view = "typescript";
  } else if (topicIndex(name) >= 0) {
    selectTopic(topicIndex(name));
    state.view = "map";
  }
  // The project step that opened the map, saved by updateLink().
  const from = state.view === "map" ? history.state : null;
  state.mapFromProject = !!from;
  if (from) Object.assign(state, from);
  linkedView = state.view;
}

export function selectTopic(topic) {
  state.topic = topic;
  const column = columnOf(topic);
  if (column >= 0) state.column = column;
}

export function updateLink() {
  const links = {
    lab: () => `pair/${state.step + 1}`,
    projects: () => `path/${state.project + 1}/${state.projectStep + 1}`,
    map: () => topics[state.topic].slug,
    typescript: () => "typescript",
  };
  const link = `#${links[state.view]()}`;
  const { view, mapFromProject, project, projectStep } = state;
  const from = view === "map" && mapFromProject ? { project, projectStep } : null;
  try {
    if (view === linkedView) history.replaceState(from, "", link);
    else history.pushState(from, "", link);
  } catch {}
  linkedView = state.view;
}
