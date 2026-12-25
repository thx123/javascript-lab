// Keeps the address in step with the page, so that any view can be shared:
//   #pair/5     step 5 of the lab
//   #path/2/3   project 2, step 3
//   #async      a topic on the map
import { projects } from "../content/projects.js";
import { steps } from "../content/steps/index.js";
import { topics } from "../content/topics.js";
import { topicIndex } from "./catalog.js";
import { columnOf } from "./map.js";
import { state } from "./state.js";

// The position for a number in a link, or the first one if there is no such item.
const position = (number, items) => (items[number - 1] ? number - 1 : 0);

export function readLink() {
  const [name, first, second] = location.hash.slice(1).split("/");
  if (name === "pair") {
    state.view = "lab";
    state.step = position(first, steps);
  } else if (name === "path") {
    state.view = "projects";
    state.project = position(first, projects);
    state.projectStep = position(second, projects[state.project].steps);
  } else if (topicIndex(name) >= 0) {
    selectTopic(topicIndex(name));
    state.view = "map";
  }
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
  };
  try {
    history.replaceState(null, "", `#${links[state.view]()}`);
  } catch {}
}
