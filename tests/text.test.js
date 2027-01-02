// Checks the marks that the texts in content/ use, and how they become HTML.
import assert from "node:assert/strict";
import { test } from "node:test";
import { projects } from "../content/projects.js";
import { steps } from "../content/steps/index.js";
import { topics } from "../content/topics.js";
import { typescriptStops } from "../content/typescript.js";
import { inline, paragraphs, plain } from "../src/text.js";

test("text is escaped, and code keeps its marks", () => {
  assert.equal(inline("a `<b>` & c"), "a <code>&#60;b&#62;</code> &#38; c");
  assert.equal(inline("`a | [[b]] **c**`"), "<code>a | [[b]] **c**</code>");
  assert.equal(inline("**all `x**2`**"), "<strong>all <code>x**2</code></strong>");
  assert.equal(inline("x**2 and y**2"), "x**2 and y**2");
});

test("a tip is a button with a hidden box that describes it", () => {
  const html = inline("An [[empty `{}` | Like `a | b` <now>]].");
  const [, id] = html.match(/aria-describedby="(tip-\d+)"/);
  assert.equal(
    html,
    `An <span class="tip"><button type="button" class="tip-btn" aria-expanded="false" aria-describedby="${id}">empty <code>{}</code></button><span class="tip-box" id="${id}" role="tooltip" hidden>Like <code>a | b</code> &#60;now&#62;</span></span>.`,
  );
  assert.ok(!inline("[[a | b]]").includes(`id="${id}"`), "two tips share an id");
});

test("blocks become paragraphs, bullet lists and pairs", () => {
  assert.equal(paragraphs("one\n\ntwo"), "<p>one</p><p>two</p>");
  assert.equal(
    paragraphs("* **a**\n* `b :: c`"),
    '<ul class="points"><li><strong>a</strong></li><li><code>b :: c</code></li></ul>',
  );
  assert.equal(
    paragraphs("* `k` :: v\n* x :: y"),
    '<ul class="pairs"><li><span class="pair-key"><code>k</code></span><span class="pair-val">v</span></li><li><span class="pair-key">x</span><span class="pair-val">y</span></li></ul>',
  );
});

test("plain text drops the marks and keeps the words", () => {
  assert.equal(plain("* `a` :: a **list**, [[not `b` | c]]"), "a: a list, not b (c)");
});

// Every text that can use marks. Tips are buttons, so they work in body text only, and not in
// another button, a summary or a label.
const body = [
  ...steps.flatMap(({ intro, tip, note, quiz, helper, typescript }) => [
    intro,
    tip,
    note,
    quiz.answer,
    helper?.note,
    typescript?.intro,
    typescript?.note,
    typescript?.question,
    typescript?.answer,
    typescript?.tryNext,
  ]),
  ...topics.flatMap(({ summary, studyTogether }) => [summary, studyTogether.task]),
  ...projects.flatMap(({ goal, fromLab }) => [goal, fromLab]),
  ...typescriptStops.flatMap(({ known, adds }) => [known, adds]),
].filter(Boolean);
const withoutTips = [
  ...steps.flatMap(({ quiz, helper, flow = [], compare = [], typescript }) => [
    quiz.question,
    helper?.summary,
    ...flow,
    ...compare.map(({ label }) => label),
    typescript?.title,
  ]),
  ...projects.flatMap(project => project.steps.map(({ why }) => why)),
].filter(Boolean);
// Shown as they are.
const unmarked = [
  ...steps.flatMap(({ javascript, browser, title, trace, readTogether }) => [
    javascript,
    browser,
    title,
    ...trace,
    ...readTogether.map(({ label }) => label),
  ]),
  ...topics.flatMap(({ label, studyTogether }) => [
    label,
    ...studyTogether.lessons.map(lesson => lesson.label),
  ]),
  ...projects.flatMap(({ name, title, steps }) => [name, title, ...steps.map(step => step.title)]),
  ...typescriptStops.flatMap(({ title, read }) => [title, read.label]),
];

test("marks are complete, and tips stay in the body text", () => {
  for (const text of [...body, ...withoutTips]) {
    assert.equal(text.split("`").length % 2, 1, `unmatched code mark: ${text}`);
    const words = paragraphs(text.replace(/\[([^\]|]+)\|([a-z-]+)\]/g, "$1"))
      .replace(/<code>.*?<\/code>/g, "code")
      .replace(/<[^>]*>/g, "\n");
    // What is left of a broken mark, or of an HTML tag, which the page would show as text.
    assert.doesNotMatch(words, /[[\]]|\*\*|^\* | :: |&#60;|&[a-z]+;/m, text);
  }
  for (const text of withoutTips) assert.ok(!paragraphs(text).includes("tip-btn"), text);
  for (const text of unmarked) assert.doesNotMatch(text, /[`[\]<>]|\*\*| :: /);
});

test("both sides of a comparison do the same", async () => {
  const AsyncFunction = (async () => {}).constructor;
  const compared = steps.filter(({ compare }) => compare);
  assert.ok(compared.length);
  for (const { title, compare } of compared) {
    const results = [];
    for (const { code } of compare) {
      const message = { textContent: "Ready" };
      const getGreeting = async () => "Hello!";
      await new AsyncFunction("message", "getGreeting", code)(message, getGreeting);
      await new Promise(resolve => setTimeout(resolve));
      results.push(message.textContent);
    }
    assert.deepEqual(results, ["Hello!", "Hello!"], title);
  }
});
