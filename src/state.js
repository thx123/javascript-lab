// What the page is showing. Positions count from 0; links and labels count from 1.
export const state = {
  view: "lab", // "lab", "projects" or "map"
  step: 0,
  project: 0,
  projectStep: 0,
  topic: 10,
  column: 1, // The map column shown on phones.
  openExercises: new Set(), // Lesson slugs with their exercises expanded.
};
