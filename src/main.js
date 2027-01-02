// Starts the page, and turns clicks and keys into changes of view.
import { steps } from "../content/steps/index.js";
import { $, $$, focusQuietly, scrollIntoViewIfNeeded } from "./dom.js";
import { consumeSignIn, updateCommentsTheme } from "./feedback.js";
import { startGuide } from "./guide.js";
import { renderLab, restartExample } from "./lab.js";
import { readLink, selectTopic, updateLink } from "./links.js";
import { buildMap, redrawMapLines, renderMap, topOfColumn } from "./map.js";
import { renderProject, renderProjectStep } from "./projects.js";
import { renderSearch, searchBox } from "./search.js";
import { state } from "./state.js";
import { startTheme } from "./theme.js";
import { startTips } from "./tips.js";
import { renderTopicDetails, toggleExercises } from "./topic-details.js";
import { renderTypescript } from "./typescript.js";

const sections = { lab: "#lab", projects: "#paths", map: "#explore", typescript: "#next" };

function render(openComments = false) {
  if (state.view === "lab") renderLab(openComments);
  if (state.view === "projects") renderProject(openComments);
  if (state.view === "map") renderTopicDetails(openComments);
  if (state.view === "typescript") renderTypescript(openComments);
  showCurrentSection();
  // The map's lines need its size, so it must be visible first.
  if (state.view === "map") renderMap();
}

// Shows search results while there is a search, and otherwise the current view.
function showCurrentSection() {
  const query = searchBox.value.trim();
  $("#matches").hidden = !query;
  $("#back").hidden = state.view !== "map" || !state.mapFromProject;
  for (const [view, section] of Object.entries(sections)) {
    $(section).hidden = !!query || view !== state.view;
  }
  $$(".tabs [data-view]").forEach(tab =>
    tab.setAttribute("aria-pressed", !query && tab.dataset.view === state.view),
  );
  if (query) return renderSearch(query);
  $("#matches").replaceChildren();
  if (state.view === "map") redrawMapLines();
}

function show(view) {
  state.view = view;
  searchBox.value = "";
  render();
}

function showStep(step) {
  if (step === steps.length) return showProject(0);
  if (!steps[step]) return;
  state.step = step;
  show("lab");
  focusQuietly($(`[data-stage="${step}"]`));
  scrollIntoViewIfNeeded($("#ladder"));
}

// Opens the TypeScript exercise in a lab step.
function showExercise(step) {
  state.exerciseOpen = true;
  showStep(step);
  const exercise = $("#workshop .typescript");
  exercise.scrollIntoView({ block: "start" });
  focusQuietly(exercise.querySelector("summary"));
}

function showProject(project) {
  state.project = project;
  state.projectStep = 0;
  show("projects");
  scrollIntoViewIfNeeded($(".viewbar"));
}

function showTopic(topic) {
  const searching = searchBox.value.trim() !== "";
  if (state.view !== "map") state.mapFromProject = state.view === "projects" && !searching;
  selectTopic(topic);
  show("map");
  // On narrow screens the details are below the map.
  if (matchMedia("(max-width:1009px)").matches) {
    scrollIntoViewIfNeeded($("#detail"));
    focusQuietly($("#detail button"));
  } else {
    scrollIntoViewIfNeeded($("#explore"));
    focusSelectedTopic();
  }
}

// Returns to the button that opened the map.
function returnToProject() {
  show("projects");
  const button = $(".project-links button");
  scrollIntoViewIfNeeded(button);
  focusQuietly(button);
}

const focusSelectedTopic = () => focusQuietly($(`#s${state.topic} button`));

function clearSearch() {
  searchBox.value = "";
  showCurrentSection();
  searchBox.focus();
}

// What a button does depends on its data attribute: <button data-stage="4"> shows step 5.
// Each action gets the attribute's value and the button.
const actions = {
  stage: step => showStep(Number(step)),
  exercise: step => showExercise(Number(step)),
  next: () => showStep(state.step + 1),
  prev: () => showStep(state.step - 1),
  restart: restartExample,
  view(view) {
    state.mapFromProject = false;
    show(view);
    // The button can be far down the page and gone from it now.
    scrollIntoViewIfNeeded($(".viewbar"));
    focusQuietly($(`.tabs [data-view="${view}"]`));
  },
  return: returnToProject,
  node: topic => showTopic(Number(topic)),
  go: topic => showTopic(Number(topic)),
  branch(column) {
    selectTopic(topOfColumn(Number(column)));
    show("map");
  },
  tasks: (_, button) => toggleExercises(button),
  top() {
    $(".viewbar").scrollIntoView({ block: "start" });
    focusSelectedTopic();
  },
  build: project => showProject(Number(project)),
  project(project) {
    state.project = Number(project);
    state.projectStep = 0;
    renderProject();
    focusQuietly($(`[data-project="${project}"]`));
  },
  step(step) {
    state.projectStep = Number(step);
    renderProjectStep();
    if (matchMedia("(max-width:615px)").matches) scrollIntoViewIfNeeded($("#example"));
  },
  clear: clearSearch,
};

document.getElementById("atlas").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const name = Object.keys(actions).find(action => action in button.dataset);
  if (name) actions[name](button.dataset[name], button);
  updateLink();
});

searchBox.addEventListener("input", showCurrentSection);

document.addEventListener("keydown", event => {
  const hasModifier = event.ctrlKey || event.metaKey || event.altKey;
  if (event.key === "/" && event.target !== searchBox && !hasModifier) {
    event.preventDefault();
    searchBox.focus();
    searchBox.select();
  }
  if (event.key === "Escape" && searchBox.value) {
    event.preventDefault();
    clearSearch();
  }
});

window.addEventListener("hashchange", () => {
  readLink();
  render();
});

startTheme(updateCommentsTheme);
startGuide();
startTips();
buildMap();
const openComments = consumeSignIn();
readLink();
updateLink(); // So that Back also works when the page was opened without a link.
render(openComments);
// The comments are far down the page, and not every browser scrolls to them.
if (openComments) $(".topic-feedback")?.scrollIntoView();

// The lines depend on where the topics are, so redraw them when that changes.
new ResizeObserver(redrawMapLines).observe($("#rails"));
window.addEventListener("resize", redrawMapLines);
document.fonts?.ready.then(redrawMapLines);
