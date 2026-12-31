// Checks the TypeScript examples with the real compiler, so the page never shows a wrong error.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { steps } from "../content/steps/index.js";
import { topics } from "../content/topics.js";
import { typescriptStops } from "../content/typescript.js";

const compiler = fileURLToPath(new URL("../node_modules/typescript/bin/tsc", import.meta.url));

// Compiles each example as its own file. Returns { name, line, message } for each error.
// imported holds the other files that the examples use.
function findErrors(examples, imported = []) {
  const folder = mkdtempSync(join(tmpdir(), "lab-typescript-"));
  try {
    for (const { name, code } of imported) writeFileSync(join(folder, name), code);
    for (const [name, code] of Object.entries(examples)) {
      // Without the export, names in different files would clash.
      writeFileSync(join(folder, `${name}.ts`), `${code}\nexport {};\n`);
    }
    const options = ["--strict", "--noEmit", "--target", "es2022", "--pretty", "false"];
    const files = Object.keys(examples).map(name => `${name}.ts`);
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [compiler, ...options, ...files],
      { cwd: folder, encoding: "utf8" },
    );
    const errors = [...stdout.matchAll(/^(.+)\.ts\((\d+),\d+\): error TS\d+: (.*)$/gm)].map(
      ([, name, line, message]) => ({ name, line: Number(line), message }),
    );
    assert.equal(status === 0, errors.length === 0, stdout + stderr);
    return errors;
  } finally {
    rmSync(folder, { recursive: true });
  }
}

test("TypeScript rejects exactly the lines marked as errors", () => {
  const examples = Object.fromEntries(typescriptStops.map(({ topic, code }) => [topic, code]));
  const marked = typescriptStops.flatMap(({ topic, code }) =>
    code
      .split("\n")
      .flatMap((line, index) => (line.includes("// Error") ? [`${topic}:${index + 1}`] : [])),
  );
  const imported = typescriptStops.flatMap(({ file }) => file ?? []);
  const found = findErrors(examples, imported).map(({ name, line }) => `${name}:${line}`);
  assert.deepEqual(found.toSorted(), marked.toSorted());
});

test("each TypeScript stop continues a different topic on the map", () => {
  const slugs = topics.map(topic => topic.slug);
  const stopTopics = typescriptStops.map(({ topic }) => topic);
  assert.equal(new Set(stopTopics).size, stopTopics.length);
  for (const { topic, title, known, adds, code, read, step } of typescriptStops) {
    assert.ok(slugs.includes(topic), topic);
    assert.ok(title && known && adds && read.path && read.label, topic);
    assert.ok(code.includes("// Error"), topic);
    if (step) assert.ok(steps[step - 1].typescript, `step ${step} has no exercise`);
  }
});

const withoutSpaces = text => text.replace(/\s/g, "");

for (const { title, run, typescript } of steps.filter(step => step.typescript)) {
  const { code, mistake } = typescript;

  test(`TypeScript exercise: ${title}`, () => {
    assert.equal(code.split(mistake.from).length, 2, "the mistake must fit exactly one place");
    const errors = findErrors({ correct: code, wrong: code.replace(mistake.from, mistake.to) });
    assert.deepEqual(
      errors.map(({ name, message }) => [name, message]),
      [["wrong", mistake.error]],
    );
  });

  test(`TypeScript exercise matches the JavaScript: ${title}`, () => {
    const [firstFunction] = stripTypeScriptTypes(code).split("\n\n");
    const javascript = withoutSpaces(run.toString());
    assert.ok(javascript.includes(withoutSpaces(firstFunction)));
    assert.ok(javascript.includes(withoutSpaces(mistake.from)));
  });
}
