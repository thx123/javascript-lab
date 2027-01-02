// Small projects, each explained one step at a time.
//   id        Stable identifier for comments (never rename once published).
//   lines     The lines of code a step highlights, counted from 1.
//   exercise  A practice task on javascript.info: task/<exercise>
export const projects = [
  {
    id: "fetch-data",
    name: "Fetch data",
    title: "Show a name from an API",
    goal: "Reading an answer from a server takes two waits.\n\n* First `await` :: gives you the response\n* Second `await` :: reads the JSON\n\nThis example assumes `/api/me` returns a user with a name.",
    fromLab:
      "In Learn together, a timer stood in for the server. Here, `fetch` makes the request. `await` and `catch` work the same way.",
    code: `async function showName(output) {
  try {
    const res = await fetch("/api/me");
    if (!res.ok) throw Error(res.status);
    const user = await res.json();
    output.textContent = user.name;
  } catch (error) {
    output.textContent = error.message;
  }
}`,
    steps: [
      {
        lesson: "async-await",
        title: "Start an async function",
        why: "Make it possible to wait for a result without blocking the page.",
        lines: [1],
      },
      {
        lesson: "fetch",
        title: "Request the profile",
        why: "Wait for the response headers. The body may still be arriving.",
        lines: [3],
      },
      {
        lesson: "try-catch",
        title: "Handle a failed request",
        why: "A 404 still produces a response. Throw on a bad status so the `catch` block can display it.",
        lines: [2, 4, 7, 8, 9],
      },
      {
        lesson: "json",
        title: "Read the response body",
        why: "The second `await` waits for the body to be read and parsed as JSON.",
        lines: [5],
      },
      {
        lesson: "basic-dom-node-properties",
        title: "Display the name",
        why: "Read a property from the resulting object and write it to a DOM node.",
        lines: [6],
      },
    ],
    exercise: "fetch-users",
  },
  {
    id: "filter-a-list",
    name: "Filter a list",
    title: "Filter a list as you type",
    goal: "Wire an input, a list of names and a result element together. The handler remembers all three between keystrokes.",
    code: `function wire(input, names, result) {
  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    const hits = names.filter(name =>
      name.toLowerCase().includes(query)
    );
    result.textContent = hits.join(", ");
  });
}`,
    steps: [
      {
        lesson: "closure",
        title: "Keep the list in scope",
        why: "The listener still has access to the outer function’s arguments after `wire` returns.",
        lines: [1, 2, 8],
      },
      {
        lesson: "events-change-input",
        title: "Listen for edits",
        why: "Run the handler on every `input` event, including paste.",
        lines: [2, 3],
      },
      {
        lesson: "string",
        title: "Match text consistently",
        why: "Lowercase both strings before looking for the query inside each name.",
        lines: [3, 5],
      },
      {
        lesson: "array-methods",
        title: "Keep only matches",
        why: "`filter` creates a new array, so clearing the search can show the full list again.",
        lines: [4, 5, 6],
      },
      {
        lesson: "basic-dom-node-properties",
        title: "Render the matches",
        why: "Join the names into one string and update the result element.",
        lines: [7],
      },
    ],
    exercise: "filter-range",
  },
  {
    id: "save-a-draft",
    name: "Save a draft",
    title: "Restore a draft after a reload",
    goal: "Keep a note in this browser. Use a text area with the ID `draft` on a page where local storage is available.",
    code: `const box = document.querySelector("#draft");
const key = "note";
box.value = localStorage.getItem(key) ?? "";
box.addEventListener("input", () => {
  localStorage.setItem(key, box.value);
});`,
    steps: [
      {
        lesson: "searching-elements-dom",
        title: "Find the text area",
        why: "Use a CSS selector once and keep the element for later edits.",
        lines: [1],
      },
      {
        lesson: "localstorage",
        title: "Read the last draft",
        why: "Look up the value under the same key each time the page opens.",
        lines: [2, 3],
      },
      {
        lesson: "nullish-coalescing-operator",
        title: "Handle the first visit",
        why: "`getItem` returns `null` for a missing key. Use an empty string in that case.",
        lines: [3],
      },
      {
        lesson: "events-change-input",
        title: "Save each change",
        why: "The `input` handler writes the latest text to the same storage key.",
        lines: [4, 5, 6],
      },
    ],
    exercise: "form-autosave",
  },
  {
    id: "live-messages",
    name: "Live messages",
    title: "Append messages as they arrive",
    goal: "Start with a WebSocket URL that sends JSON messages with a `text` field. Pass in a list element for the feed.",
    code: `function connect(url, list) {
  const socket = new WebSocket(url);
  socket.addEventListener("message", event => {
    const message = JSON.parse(event.data);
    const row = document.createElement("li");
    row.textContent = message.text;
    list.append(row);
  });
  return socket;
}`,
    steps: [
      {
        lesson: "websocket",
        title: "Open a connection",
        why: "One connection can deliver many messages. Keep the socket so you can close it later.",
        lines: [2, 9],
      },
      {
        lesson: "introduction-browser-events",
        title: "Listen for messages",
        why: "A socket is an event target, just like a button. Each message triggers the same handler.",
        lines: [3],
      },
      {
        lesson: "json",
        title: "Decode a message",
        why: "Turn the incoming JSON string into an object and read its `text` property.",
        lines: [4],
      },
      {
        lesson: "modifying-document",
        title: "Add a row",
        why: "Create one list item per message. `textContent` treats the message as plain text.",
        lines: [5, 6, 7],
      },
      {
        lesson: "closure",
        title: "Keep track of the feed",
        why: "Each handler remembers its own list, even after `connect` finishes.",
        lines: [1, 3, 7, 8],
      },
    ],
    exercise: "append-to-list",
  },
  {
    id: "custom-element",
    name: "Custom element",
    title: "Build a reusable clock",
    goal: "Define a `<live-clock>` element. Watch how the browser starts and stops its timer as the element enters and leaves the page.",
    code: `class LiveClock extends HTMLElement {
  connectedCallback() {
    const tick = () => {
      const now = new Date();
      this.textContent = now.toLocaleTimeString();
    };
    tick();
    this.timer = setInterval(tick, 1000);
  }
  disconnectedCallback() {
    clearInterval(this.timer);
  }
}
customElements.define("live-clock", LiveClock);`,
    steps: [
      {
        lesson: "class-inheritance",
        title: "Extend HTMLElement",
        why: "The clock inherits built-in element behavior and adds its own methods.",
        lines: [1],
      },
      {
        lesson: "custom-elements",
        title: "Register the element",
        why: "The browser calls these lifecycle methods when a clock is connected or removed.",
        lines: [2, 10, 14],
      },
      {
        lesson: "arrow-functions",
        title: "Keep the right receiver",
        why: "An arrow function uses the surrounding method’s `this`, which points to this clock.",
        lines: [3, 5, 6],
      },
      {
        lesson: "date",
        title: "Read the current time",
        why: "Create a fresh `Date` each time the display updates.",
        lines: [4, 5],
      },
      {
        lesson: "settimeout-setinterval",
        title: "Manage the timer",
        why: "Draw immediately, refresh once a second and stop the interval when the clock leaves the document.",
        lines: [7, 8, 11],
      },
    ],
    exercise: "live-timer",
  },
];
