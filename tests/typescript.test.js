// Checks the TypeScript exercises with the real compiler, so the page never shows a wrong error.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { steps } from "../content/steps/index.js";

const compiler = fileURLToPath(new URL("../node_modules/typescript/bin/tsc", import.meta.url));

// Returns one line for each error, or an empty list.
function findErrors(code) {
  const folder = mkdtempSync(join(tmpdir(), "lab-typescript-"));
  try {
    writeFileSync(join(folder, "example.ts"), code);
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [compiler, "--strict", "--noEmit", "--target", "es2022", "--pretty", "false", "example.ts"],
      { cwd: folder, encoding: "utf8" },
    );
    const errors = stdout.split("\n").filter(line => line.includes(": error TS"));
    assert.equal(status === 0, errors.length === 0, stdout + stderr);
    return errors;
  } finally {
    rmSync(folder, { recursive: true });
  }
}

const withoutSpaces = text => text.replace(/\s/g, "");

const exercises = steps.filter(step => step.typescript);

test("step 5 has a TypeScript exercise", () => {
  assert.ok(steps[4].typescript);
});

for (const { title, run, typescript } of exercises) {
  const { code, mistake } = typescript;

  test(`TypeScript exercise: ${title}`, () => {
    assert.deepEqual(findErrors(code), []);

    assert.equal(code.split(mistake.from).length, 2, "the mistake must fit exactly one place");
    const errors = findErrors(code.replace(mistake.from, mistake.to));
    assert.equal(errors.length, 1);
    assert.ok(errors[0].endsWith(`: ${mistake.error}`), errors[0]);
  });

  test(`TypeScript exercise matches the JavaScript: ${title}`, () => {
    const [firstFunction] = stripTypeScriptTypes(code).split("\n\n");
    const javascript = withoutSpaces(run.toString());
    assert.ok(javascript.includes(withoutSpaces(firstFunction)));
    assert.ok(javascript.includes(withoutSpaces(mistake.from)));
  });
}
