// Checks the lessons themselves: every link has a target and every step has all its parts.
import assert from "node:assert/strict";
import { test } from "node:test";
import { lessonsByTopic } from "../content/lessons.js";
import { projects } from "../content/projects.js";
import { searchWords } from "../content/search-words.js";
import { steps } from "../content/steps/index.js";
import { columns, topics, topRow } from "../content/topics.js";
import { withLinks } from "../src/catalog.js";
import { paragraphs } from "../src/text.js";

const topicSlugs = topics.map(topic => topic.slug);
const lessonSlugs = lessonsByTopic.flatMap(topic => topic.lessons.map(lesson => lesson.slug));
const exerciseSlugs = lessonsByTopic.flatMap(topic =>
  topic.lessons.flatMap(lesson => lesson.exercises.map(exercise => exercise.slug)),
);
const allSlugs = new Set([...topicSlugs, ...lessonSlugs, ...exerciseSlugs]);

const assertKnown = (slug, where) => assert.ok(allSlugs.has(slug), `${where}: no page "${slug}"`);

test("topics.js and lessons.js list the same topics in the same order", () => {
  assert.deepEqual(
    topicSlugs,
    lessonsByTopic.map(topic => topic.slug),
  );
});

test("no two pages share a slug", () => {
  assert.equal(allSlugs.size, topicSlugs.length + lessonSlugs.length + exerciseSlugs.length);
});

test("every topic appears on the map once", () => {
  const onMap = [...topRow, ...columns.flatMap(column => column.topics.map(topic => topic.slug))];
  assert.deepEqual(onMap.toSorted(), topicSlugs.toSorted());
});

for (const topic of topics) {
  test(`topic: ${topic.label}`, () => {
    assert.ok(["language", "browser", "more"].includes(topic.part));
    if (topic.parent !== null) assert.ok(topicSlugs.includes(topic.parent), topic.parent);
    for (const slug of topic.related) assert.ok(topicSlugs.includes(slug), slug);
    const summary = withLinks(paragraphs(topic.summary));
    for (const [, slug] of summary.matchAll(/<a href="https:\/\/javascript\.info\/([^"]+)"/g)) {
      assertKnown(slug, "summary");
    }
    const { lessons, task, step, project } = topic.studyTogether;
    assert.equal(lessons.length, 2);
    for (const { slug } of lessons) assertKnown(slug, "studyTogether");
    assert.ok(task);
    if (step) assert.ok(steps[step - 1], `no step ${step}`);
    if (project) assert.ok(projects[project - 1], `no project ${project}`);
  });
}

steps.forEach((step, index) => {
  test(`step ${index + 1}: ${step.title}`, () => {
    for (const part of ["id", "javascript", "browser", "title", "intro", "tip"]) {
      assert.ok(step[part], `${part} is missing`);
    }
    assert.ok(step.quiz.question && step.quiz.answer);
    for (const { slug } of step.readTogether) assertKnown(slug, "readTogether");

    const source = step.run.toString();
    const positions = [...source.matchAll(/trace\((\d+)\)/g)].map(match => Number(match[1]));
    assert.ok(positions.length > 0, "run() never calls trace()");
    for (const position of positions) assert.ok(step.trace[position], `no trace item ${position}`);
    assert.equal(
      Math.max(...positions),
      step.trace.length - 1,
      "the last trace item is not reached",
    );
    assert.equal(source.includes("#cancel"), !!step.hasCancel);

    // Folded blocks end at a blank line.
    const blankLines = source.split("\n").filter(line => !line.trim()).length;
    assert.ok(blankLines >= Number(!!step.foldSetup) + Number(!!step.helper));
  });
});

for (const project of projects) {
  test(`project: ${project.name}`, () => {
    assert.ok(project.id, "id is missing");
    const lineCount = project.code.split("\n").length;
    assertKnown(`task/${project.exercise}`, "exercise");
    for (const { lesson, title, why, lines } of project.steps) {
      assertKnown(lesson, title);
      assert.ok(why);
      for (const line of lines) assert.ok(line >= 1 && line <= lineCount, `${title}: line ${line}`);
    }
  });
}

test("step and project ids are unique", () => {
  assert.equal(new Set(steps.map(step => step.id)).size, steps.length);
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length);
});

test("search words belong to real pages", () => {
  for (const slug of Object.keys(searchWords)) assertKnown(slug, "searchWords");
});
