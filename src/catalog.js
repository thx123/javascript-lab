// Looks up topics, lessons and exercises by slug, and builds links to them.
import { lessonsByTopic } from "../content/lessons.js";
import { searchWords } from "../content/search-words.js";
import { topics } from "../content/topics.js";
import { arrowRight, externalIcon } from "./icons.js";
import { escapeHtml } from "./text.js";

const parts = ["language", "browser", "more"];
export const partNames = ["The language", "The browser", "Additional topics"];
// The styles color anything with data-part="0", "1" or "2".
export const partOf = topic => parts.indexOf(topics[topic].part);

export const topicIndex = slug => topics.findIndex(topic => topic.slug === slug);

export const normalize = text =>
  text
    .toLowerCase()
    .replace(/[\s/:,_-]+/g, " ")
    .trim();

// One entry per page on javascript.info: { kind, slug, title, topic, lesson, terms }.
export const entries = [];
const entriesBySlug = new Map();

function addEntry(kind, topic, { slug, title }, lesson = "") {
  const label = kind === "Topic" ? topics[topic].label : "";
  const terms = normalize([title, slug, label, searchWords[slug] ?? ""].join(" "));
  const entry = { kind, slug, title, topic, lesson, terms };
  entries.push(entry);
  entriesBySlug.set(slug, entry);
}

lessonsByTopic.forEach((topic, index) => {
  addEntry("Topic", index, topic);
  for (const lesson of topic.lessons) {
    addEntry("Lesson", index, lesson);
    for (const exercise of lesson.exercises) addEntry("Exercise", index, exercise, lesson.title);
  }
});

export const findEntry = slug => entriesBySlug.get(slug);
export const partOfLesson = slug => partOf(findEntry(slug).topic);

export const lessonUrl = slug => `https://javascript.info/${slug}`;

const linkTo = (slug, html) =>
  `<a href="${lessonUrl(slug)}" target="_blank" rel="noopener noreferrer">${html}</a>`;

export const lessonLink = (slug, label, iconSize = 11) =>
  linkTo(slug, escapeHtml(label) + externalIcon(iconSize));

// A label is words, code and bold. A tip is a button, so it can't be in a link.
const linkOrCode =
  /<code>[^<]*<\/code>|\[((?:<code>[^<]*<\/code>|<\/?strong>|[^[\]|<])+)\|([a-z-]+)\]/g;

// Turns [label|slug] into a link, in HTML that paragraphs() made. Code keeps its brackets.
export const withLinks = html =>
  html.replace(linkOrCode, (found, label, slug) => (slug ? linkTo(slug, label) : found));

export const topicButton = (topic, className = "morelink", label = topics[topic].label) =>
  `<button class="${className}" data-go="${topic}" data-part="${partOf(topic)}">${escapeHtml(label)} ${arrowRight}</button>`;
