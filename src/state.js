// What the page is showing. Positions count from 0; links and labels count from 1.
export const state = {
  view: "lab", // "lab", "projects", "map" or "typescript"
  step: 0,
  project: 0,
  projectStep: 0,
  topic: 10,
  column: 1, // The map column shown on phones.
  mapFromProject: false, // Whether "Show on map" opened the map, so it can offer a way back.
  exerciseOpen: false, // Whether the TypeScript exercise in a lab step is open.
  openExercises: new Set(), // Lesson slugs with their exercises expanded.
};
