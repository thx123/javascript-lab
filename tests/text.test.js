// Checks the marks that the texts in content/ use, and how they become HTML.
import assert from "node:assert/strict";
import { test } from "node:test";
import { projects } from "../content/projects.js";
import { steps } from "../content/steps/index.js";
import { topics } from "../content/topics.js";
import { typescriptStops } from "../content/typescript.js";
import { withLinks } from "../src/catalog.js";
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

// Body text. Tips are buttons, so they can't be in another button, a link, a summary or a label.
const summaries = topics.map(({ summary }) => summary);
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
  ...topics.map(({ studyTogether }) => studyTogether.task),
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
  ...steps.flatMap(({ javascript, browser, title, trace, readTogether, typescript }) => [
    javascript,
    browser,
    title,
    ...trace,
    ...readTogether.map(({ label }) => label),
    typescript?.handbook.label ?? "",
  ]),
  ...topics.flatMap(({ label, heading = "", studyTogether }) => [
    label,
    heading,
    ...studyTogether.lessons.map(lesson => lesson.label),
  ]),
  ...projects.flatMap(({ name, title, steps }) => [name, title, ...steps.map(step => step.title)]),
  ...typescriptStops.flatMap(({ title, read }) => [title, read.label]),
];

const emptyPart =
  /<(a|code|li|button)\b[^>]*>\s*<\/\1>|(?:"pair-key"|"pair-val"|hidden)>\s*<\/span>/;

function assertComplete(html) {
  assert.doesNotMatch(html, emptyPart);
  // What is left of a broken mark, or of HTML, which the page would show as text.
  const words = html.replace(/<code>.*?<\/code>/gs, "code").replace(/<[^>]*>/g, "\n");
  assert.doesNotMatch(words, /[[\]`]|\*\*|^\* | :: |&#60;|&#38;#?\w+;/m, html);
}

test("marks are complete, and tips stay in the body text", () => {
  for (const text of [...body, ...withoutTips]) assertComplete(paragraphs(text));
  for (const text of summaries) assertComplete(withLinks(paragraphs(text)));
  for (const text of withoutTips) assert.ok(!paragraphs(text).includes("tip-btn"), text);
  for (const text of unmarked) assert.doesNotMatch(text, /[`[\]<>]|\*\*| :: |&#?\w+;/);
});

test("lesson links keep their label, and code keeps its brackets", () => {
  const link = (slug, html) =>
    `<a href="https://javascript.info/${slug}" target="_blank" rel="noopener noreferrer">${html}</a>`;
  assert.equal(withLinks(inline("[A & B|array]")), link("array", "A &#38; B"));
  assert.equal(withLinks(inline("[`fetch()`|fetch]")), link("fetch", "<code>fetch()</code>"));
  assert.equal(withLinks(inline("[`a[0]`|array]")), link("array", "<code>a[0]</code>"));
  assert.equal(withLinks(inline("`[a|b]`")), "<code>[a|b]</code>");
});

test("both sides of a comparison do the same", async () => {
  const AsyncFunction = (async () => {}).constructor;
  const compared = steps.filter(({ compare }) => compare);
  assert.ok(compared.length);
  for (const { title, compare } of compared) {
    assert.equal(compare.length, 2, title);
    for (const { label, code } of compare) {
      for (const greeting of ["Hello!", "Goodbye!"]) {
        const message = { textContent: "Ready" };
        const getGreeting = async () => greeting;
        await new AsyncFunction("message", "getGreeting", code)(message, getGreeting);
        await new Promise(resolve => setTimeout(resolve));
        assert.equal(message.textContent, greeting, `${title} ${label}`);
      }
    }
  }
});
