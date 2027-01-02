// The steps of "Learn together", in order. To add one, copy a step file and list it here.
//
// Each step's run() is both the code that runs and the code shown on the page.
//   id          Stable identifier for comments (never rename once published).
//   trace(n)    Moves the diagram to item n of the step's trace. These lines are not shown.
//   runButton   A "Run code" button starts run(). Otherwise run() sets up the Greet button.
//   foldSetup   Folds the first block of run(), up to a blank line. It must find the elements.
//   hasCounter  Adds the "is the page frozen?" counter.
//   helper      The next block, up to a blank line, is shown folded with this summary and note.
//   hasCancel   Adds a Cancel button.
//   compare     Two { label, code } entries, shown side by side: two ways to do the same thing.
//   typescript  A folded TypeScript exercise. Its first function, up to a blank line, is the
//               step's own with types added. mistake is the edit to try and the error it gives.
import variables from "./1-variables.js";
import functions from "./2-functions.js";
import callbacks from "./3-callbacks.js";
import promises from "./4-promises.js";
import asyncAwait from "./5-async-await.js";
import errors from "./6-errors.js";
import abortSignals from "./7-abort-signals.js";
import asyncGenerators from "./8-async-generators.js";

export const steps = [
  variables,
  functions,
  callbacks,
  promises,
  asyncAwait,
  errors,
  abortSignals,
  asyncGenerators,
];
