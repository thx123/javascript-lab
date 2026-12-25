// Draws the lines between topics on the map.
import { topics } from "../content/topics.js";
import { topicIndex } from "./catalog.js";
import { $, $$ } from "./dom.js";
import { state } from "./state.js";

const phone = matchMedia("(max-width:615px)");
const trunk = 1; // "Fundamentals", which the three columns hang from.

// litTopics: the topics whose incoming line is highlighted.
export function drawLines(litTopics) {
  const map = $("#rails");
  if ($("#explore").hidden || !map.clientWidth) return;
  const origin = map.getBoundingClientRect();
  const points = topicPositions(origin);
  const lit = [];
  const plain = [];

  function addLine(path, topic) {
    const isLit = litTopics.includes(topic);
    const color = isLit ? "lang" : "rail";
    const width = isLit ? 3.6 : 2.3;
    const line = `<path d="${path}" stroke="var(--${color})" stroke-width="${width}"/>`;
    (isLit ? lit : plain).push(line);
  }

  topics.forEach(({ parent }, topic) => {
    if (parent === null) return;
    const parentTopic = topicIndex(parent);
    const from = points[parentTopic];
    const to = points[topic];
    if (!from || !to) return; // Hidden on phones.

    if (topic <= 2) {
      const path = arrowAcross(from, to);
      if (path) addLine(path, topic);
    } else if (parentTopic === trunk && phone.matches) {
      addLine(lineFromTab(to, origin), topic);
    } else if (Math.abs(from.x - to.x) < 1) {
      addLine(`M${from.x} ${from.y} V${to.y}`, topic);
    } else if (parentTopic === trunk) {
      addLine(lineToColumn(from, to), topic);
    } else {
      addLine(lineToSideTopic(from, to), topic);
    }
  });

  // Highlighted lines go last, on top.
  $("#edges").innerHTML =
    `<g fill="none" stroke-linejoin="round" stroke-linecap="round">${plain.join("")}${lit.join("")}</g>`;
}

// The center of each visible topic's dot, and where its label ends.
function topicPositions(origin) {
  const points = [];
  for (const stop of $$(".stop")) {
    if (!stop.offsetWidth) continue;
    const dot = stop.querySelector(".node").getBoundingClientRect();
    const button = stop.querySelector("button").getBoundingClientRect();
    points[Number(stop.id.slice(1))] = {
      x: dot.left + dot.width / 2 - origin.left,
      y: dot.top + dot.height / 2 - origin.top,
      labelEnd: button.right - origin.left,
    };
  }
  return points;
}

// Along the top row, with an arrowhead.
function arrowAcross(from, to) {
  const start = phone.matches ? from.x : from.labelEnd + 4;
  const end = to.x - 12;
  return end - start > 10 ? `M${start} ${from.y} H${end} m-5 -5 5 5 -5 5` : null;
}

// On phones, from the selected column's tab to its first topic.
function lineFromTab(to, origin) {
  const tab = $(`[data-branch="${state.column}"]`).getBoundingClientRect();
  const x = tab.left + tab.width / 2 - origin.left;
  const y = tab.bottom - origin.top;
  const middle = (y + to.y) / 2 - 2;
  return `M${x} ${y} V${middle - 5} Q${x} ${middle} ${x - 5} ${middle} H${to.x + 6} Q${to.x} ${middle} ${to.x} ${middle + 6} V${to.y}`;
}

// Down, across and down again, with rounded corners.
function lineToColumn(from, to) {
  const middle = (from.y + to.y) / 2;
  const radius = 14 * Math.sign(to.x - from.x);
  return `M${from.x} ${from.y} V${middle - 14} Q${from.x} ${middle} ${from.x + radius} ${middle} H${to.x - radius} Q${to.x} ${middle} ${to.x} ${middle + 14} V${to.y}`;
}

// Down, then right to an indented topic.
function lineToSideTopic(from, to) {
  const radius = Math.min(13, to.x - from.x - 3);
  return `M${from.x} ${from.y} V${to.y - radius} Q${from.x} ${to.y} ${from.x + radius} ${to.y} H${to.x}`;
}
