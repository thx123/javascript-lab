// The topics on the map, in the same order as lessons.js.
//   part          "language", "browser" or "more". Sets the color.
//   parent        The topic it builds on.
//   summary       [label|slug] becomes a link to that lesson. README.md lists the other marks.
//   studyTogether Two lessons to combine, with a small task. It can lead to a lab step or a project.
export const topics = [
  {
    slug: "getting-started",
    label: "Introduction",
    part: "language",
    parent: null,
    summary:
      "Open the [developer console|devtools] and run a line of JavaScript. Keep it open for your [first script|hello-world] so you can see values and errors as you go.",
    related: ["first-steps", "code-quality"],
    studyTogether: {
      lessons: [
        { slug: "devtools", label: "Console" },
        { slug: "hello-world", label: "First script" },
      ],
      task: "Run the same line in the console and in a script. When does each one run?",
    },
  },
  {
    slug: "first-steps",
    label: "Fundamentals",
    part: "language",
    parent: "getting-started",
    summary:
      "* [Variables|variables] :: hold values\n* [Conditions|ifelse] :: decide what happens\n* [Loops|while-for] :: repeat it\n* [Functions|function-basics] :: give the whole procedure a name\n\nFrom here you can work with data or change a page.",
    related: ["object-basics", "advanced-functions", "document"],
    studyTogether: {
      lessons: [
        { slug: "variables", label: "Variables" },
        { slug: "searching-elements-dom", label: "DOM queries" },
      ],
      task: "Save a paragraph in a variable, then change the text you see on the page.",
      step: 1,
    },
  },
  {
    slug: "code-quality",
    label: "Code quality",
    part: "language",
    parent: "first-steps",
    summary:
      "Step through a [function|function-basics] in the [debugger|debugging-chrome] to find a bug. Then write a [test|testing-mocha] that fails if the bug returns.",
    related: ["error-handling", "modules"],
    studyTogether: {
      lessons: [
        { slug: "debugging-chrome", label: "Debugger" },
        { slug: "introduction-browser-events", label: "Click handlers" },
      ],
      task: "Pause inside a listener and inspect the event that triggered it.",
    },
  },
  {
    slug: "object-basics",
    label: "Objects",
    part: "language",
    parent: "first-steps",
    summary:
      "An object groups related values under names. Put a function on it and you have a [method|object-methods]. That same idea explains why a page element has both properties and actions.",
    related: ["data-types", "prototypes", "document"],
    studyTogether: {
      lessons: [
        { slug: "object", label: "Objects" },
        { slug: "dom-attributes-and-properties", label: "DOM properties" },
      ],
      task: "Compare a plain object’s title with a button’s title. Which change shows up on the page?",
    },
  },
  {
    slug: "data-types",
    label: "Data types",
    part: "language",
    parent: "object-basics",
    summary:
      "* [Arrays|array] :: keep values in order\n* [Maps|map-set] :: look them up by key\n* [JSON|json] :: turns [[most kinds of data | In an object, functions and `undefined` are left out. A `Map` turns into `{}`.]] into text, for storage or a network request",
    related: ["data-storage", "network", "generators-iterators"],
    studyTogether: {
      lessons: [
        { slug: "json", label: "JSON" },
        { slug: "localstorage", label: "Web Storage" },
      ],
      task: "Save an array as text, reload the page and reconstruct the array.",
      project: 3,
    },
  },
  {
    slug: "advanced-functions",
    label: "Functions & scope",
    part: "language",
    parent: "first-steps",
    summary:
      "A [closure|closure] lets a function remember the variables around it. That’s why [a timer|settimeout-setinterval] or an [event handler|introduction-browser-events] can still use a value after the outer function returns.",
    related: ["async", "events", "modules"],
    studyTogether: {
      lessons: [
        { slug: "closure", label: "Closures" },
        { slug: "events-change-input", label: "Input events" },
      ],
      task: "Create a search handler that remembers the list it needs to filter.",
      project: 2,
    },
  },
  {
    slug: "object-properties",
    label: "Properties",
    part: "language",
    parent: "object-basics",
    summary:
      "* [Property descriptors|property-descriptors] :: control whether a value can change or appear in a loop\n* A [getter|property-accessors] :: computes the value each time you read it",
    related: ["prototypes", "classes"],
    studyTogether: {
      lessons: [
        { slug: "property-accessors", label: "Getters" },
        { slug: "class", label: "Classes" },
      ],
      task: "Give a class a `fullName` getter computed from two fields.",
    },
  },
  {
    slug: "prototypes",
    label: "Prototypes",
    part: "language",
    parent: "object-basics",
    summary:
      "When a property is missing, JavaScript [looks up the prototype chain|prototype-inheritance]. This is how instances of a [class|class] can share a method without copying it onto every object.",
    related: ["classes", "object-properties"],
    studyTogether: {
      lessons: [
        { slug: "prototype-inheritance", label: "Prototypes" },
        { slug: "class", label: "Classes" },
      ],
      task: "Create two instances. Find their shared method on the prototype.",
    },
  },
  {
    slug: "classes",
    label: "Classes",
    part: "language",
    parent: "prototypes",
    summary:
      "* A [class|class] :: sets up instances and shared methods\n* [Inheritance|class-inheritance] :: adds behavior to an existing type, like extending `HTMLElement` to make a [custom element|custom-elements]",
    related: ["web-components", "error-handling"],
    studyTogether: {
      lessons: [
        { slug: "class-inheritance", label: "Inheritance" },
        { slug: "custom-elements", label: "Custom elements" },
      ],
      task: "Extend `HTMLElement` to turn a clock into a reusable tag.",
      project: 5,
    },
  },
  {
    slug: "error-handling",
    label: "Error handling",
    part: "language",
    parent: "advanced-functions",
    summary:
      "A thrown error interrupts a function. [try…catch|try-catch] gives you a place to recover. It also handles a rejected promise when you [await it|async-await] inside the `try` block.",
    related: ["async", "network"],
    studyTogether: {
      lessons: [
        { slug: "try-catch", label: "Error handling" },
        { slug: "fetch", label: "Fetch" },
      ],
      task: "Check `response.ok` and make a missing profile produce a useful message.",
      project: 1,
    },
  },
  {
    slug: "async",
    label: "Promises & async",
    part: "language",
    parent: "advanced-functions",
    summary:
      "* A [promise|promise-basics] :: represents a result you’ll get later\n* [fetch()|fetch] :: returns one for the response\n* [await|async-await] :: waits for the result\n* [try…catch|try-catch] :: catches a rejection when you `await` inside `try`",
    related: ["network", "ui-misc", "error-handling"],
    studyTogether: {
      lessons: [
        { slug: "callbacks", label: "Callbacks" },
        { slug: "basic-dom-node-properties", label: "DOM text" },
      ],
      task: "Pass a function to a button. When the browser calls it, let it change the paragraph.",
      step: 2,
    },
  },
  {
    slug: "generators-iterators",
    label: "Generators",
    part: "language",
    parent: "async",
    summary:
      "* A [generator|generators] :: produces values on demand, through the [iteration protocol|iterable]\n* An [async generator|async-iterators-generators] :: can also wait before a value, for example for a new page of results",
    related: ["data-types", "network"],
    studyTogether: {
      lessons: [
        { slug: "async-iterators-generators", label: "Async iteration" },
        { slug: "fetch", label: "Fetch" },
      ],
      task: "Yield one page of results at a time. Request the next page only when the loop needs it.",
    },
  },
  {
    slug: "modules",
    label: "Modules",
    part: "language",
    parent: "advanced-functions",
    summary:
      "Each [module|modules-intro] has its own scope.\n\n* [export|import-export] :: shares the functions other files need\n* [import()|modules-dynamic-imports] :: loads code on demand, and gives you a promise",
    related: ["async", "loading"],
    studyTogether: {
      lessons: [
        { slug: "modules-dynamic-imports", label: "Dynamic imports" },
        { slug: "introduction-browser-events", label: "Click events" },
      ],
      task: "Wait for the first click before importing a chart module.",
    },
  },
  {
    slug: "js-misc",
    label: "Language extras",
    heading: "Language extras",
    part: "language",
    parent: "advanced-functions",
    summary:
      "* [Currying|currying-partials] :: specializes a function\n* A [Proxy|proxy] :: intercepts an object’s operations\n\nThe other lessons cover independent topics, like [Unicode|unicode] and [BigInt|bigint].",
    related: ["object-basics", "data-types"],
    studyTogether: {
      lessons: [
        { slug: "currying-partials", label: "Currying" },
        { slug: "array-methods", label: "Array methods" },
      ],
      task: "Make a function that takes a minimum price and returns a test for `filter()`.",
    },
  },
  {
    slug: "document",
    label: "Document & DOM",
    part: "browser",
    parent: "first-steps",
    summary:
      "The browser represents HTML as a [tree of objects|dom-nodes]. [Find an element|searching-elements-dom] first. Then you can [change its content|modifying-document] or attach an event handler.",
    related: ["events", "object-basics", "loading"],
    studyTogether: {
      lessons: [
        { slug: "searching-elements-dom", label: "DOM queries" },
        { slug: "variables", label: "Variables" },
      ],
      task: "Find an element once. Keep the reference in a variable and update its text.",
      step: 1,
    },
  },
  {
    slug: "events",
    label: "Browser events",
    part: "browser",
    parent: "document",
    summary:
      "A [handler|introduction-browser-events] is a function attached to an event target. Many events [bubble|bubbling-and-capturing] up the DOM tree, so one parent can [handle clicks for its children|event-delegation].",
    related: ["event-details", "forms-controls", "advanced-functions"],
    studyTogether: {
      lessons: [
        { slug: "introduction-browser-events", label: "Click events" },
        { slug: "callbacks", label: "Callbacks" },
      ],
      task: "Register a function on a button. Predict which line runs at setup and which runs on click.",
      step: 2,
    },
  },
  {
    slug: "event-details",
    label: "UI events",
    part: "browser",
    parent: "events",
    summary:
      "* [Pointer events|pointer-events] :: cover mouse, touch and pen input\n* [Coordinates|coordinates] :: say where an element is, which you need for dragging\n* [Keyboard events|keyboard-events] :: offer another way to interact",
    related: ["animation", "forms-controls"],
    studyTogether: {
      lessons: [
        { slug: "onscroll", label: "Scroll events" },
        { slug: "call-apply-decorators", label: "Throttling" },
      ],
      task: "Count how often a scroll handler runs with and without a throttle.",
    },
  },
  {
    slug: "forms-controls",
    label: "Forms & controls",
    part: "browser",
    parent: "events",
    summary:
      "* [Input events|events-change-input] :: let you react while someone types\n* [Submit|forms-submit] :: lets you prevent navigation and pass a [FormData|formdata] object to `fetch`",
    related: ["network", "data-storage"],
    studyTogether: {
      lessons: [
        { slug: "events-change-input", label: "Input events" },
        { slug: "localstorage", label: "Web Storage" },
      ],
      task: "Save each edit to a draft and restore the text when the page reloads.",
      project: 3,
    },
  },
  {
    slug: "loading",
    label: "Page loading",
    part: "browser",
    parent: "document",
    summary:
      "A script can run before its target element exists. Compare when each of these runs your code.\n\n* [defer|script-async-defer] :: after the HTML has been read\n* [async|script-async-defer] :: as soon as the script has downloaded, ready or not\n* [DOMContentLoaded|onload-ondomcontentloaded] :: when the DOM is safe to query",
    related: ["modules", "events"],
    studyTogether: {
      lessons: [
        { slug: "script-async-defer", label: "Script loading" },
        { slug: "modules-intro", label: "Modules" },
      ],
      task: "Log when a classic script and a module first see the paragraph below them.",
    },
  },
  {
    slug: "ui-misc",
    label: "Event loop & DOM",
    heading: "Event loop & DOM tools",
    part: "browser",
    parent: "async",
    summary:
      "The [event loop|event-loop] runs queued [promise callbacks|microtask-queue] before the next task. This also helps explain when a [MutationObserver|mutation-observer] reports changes to the page.",
    related: ["document", "events", "animation"],
    studyTogether: {
      lessons: [
        { slug: "event-loop", label: "Event loop" },
        { slug: "microtask-queue", label: "Microtasks" },
      ],
      task: "Make a timer fulfill a promise and trace when its `.then` callback runs.",
      step: 4,
    },
  },
  {
    slug: "frames-and-windows",
    label: "Frames & windows",
    part: "more",
    parent: "events",
    summary:
      "A [popup|popup-windows] has its own window and document. [postMessage|cross-window-communication] lets it communicate with another window using message events.",
    related: ["document", "network"],
    studyTogether: {
      lessons: [
        { slug: "cross-window-communication", label: "Window messages" },
        { slug: "callbacks", label: "Callbacks" },
      ],
      task: "Have a second window send a greeting to a listener in the first. Check the sender’s origin.",
    },
  },
  {
    slug: "binary",
    label: "Binary data & files",
    part: "more",
    parent: "data-types",
    summary:
      "* [Typed arrays|arraybuffer-binary-arrays] :: expose bytes\n* A [Blob|blob] :: groups binary data\n* A [File|file] :: is a Blob with a name and metadata\n\nYou can upload these with a network request.",
    related: ["network", "forms-controls"],
    studyTogether: {
      lessons: [
        { slug: "file", label: "Files" },
        { slug: "formdata", label: "FormData" },
      ],
      task: "Attach the selected file to a form payload and inspect its name before sending.",
    },
  },
  {
    slug: "network",
    label: "Network requests",
    part: "more",
    parent: "async",
    summary:
      "* [fetch|fetch] :: returns a promise for one response. Reading its JSON is a second wait\n* [WebSocket|websocket] :: keeps a stream of messages open in both directions\n* [Server-sent events|server-sent-events] :: keep a stream open from the server to the page",
    related: ["async", "binary", "forms-controls"],
    studyTogether: {
      lessons: [
        { slug: "fetch", label: "Fetch" },
        { slug: "async-await", label: "Async/await" },
      ],
      task: "Wait for a response, read its JSON and put one field on the page.",
      project: 1,
    },
  },
  {
    slug: "data-storage",
    label: "Browser storage",
    part: "more",
    parent: "data-types",
    summary:
      "* [Web Storage|localstorage] :: stores strings in [[one of two places | `localStorage` is still there when the browser opens again. `sessionStorage` lasts as long as the tab.]]. Convert a list or object with [JSON.stringify|json], and read it back with `JSON.parse`\n* [IndexedDB|indexeddb] :: can store structured data directly",
    related: ["forms-controls", "network"],
    studyTogether: {
      lessons: [
        { slug: "localstorage", label: "Web Storage" },
        { slug: "events-change-input", label: "Input events" },
      ],
      task: "Write a draft on input and read it back when the page opens.",
      project: 3,
    },
  },
  {
    slug: "animation",
    label: "Animation",
    part: "more",
    parent: "events",
    summary:
      "* [CSS transitions|css-animations] :: animate a change for you, for example when an event handler switches a [CSS class|styles-and-classes]\n* [JavaScript|js-animation] :: calculates each frame itself, with `requestAnimationFrame`",
    related: ["event-details", "ui-misc"],
    studyTogether: {
      lessons: [
        { slug: "js-animation", label: "Animation" },
        { slug: "closure", label: "Closures" },
      ],
      task: "Remember a starting position in a closure and use it to place the element on each frame.",
    },
  },
  {
    slug: "web-components",
    label: "Web components",
    part: "more",
    parent: "events",
    summary:
      "* A [custom element|custom-elements] :: extends a browser class\n* Its [shadow DOM|shadow-dom] :: can keep markup and styles local\n* Its [events|shadow-dom-events] :: let it communicate with the page",
    related: ["classes", "document", "modules"],
    studyTogether: {
      lessons: [
        { slug: "custom-elements", label: "Custom elements" },
        { slug: "class-inheritance", label: "Inheritance" },
      ],
      task: "Give an element a timer that stops when the browser removes it.",
      project: 5,
    },
  },
  {
    slug: "regular-expressions",
    label: "Regular expressions",
    part: "more",
    parent: "data-types",
    summary:
      "Start with a [string|string] and a [pattern|regexp-introduction].\n\n* [Capture groups|regexp-groups] :: extract parts of a match\n* [String methods|regexp-methods] :: search or replace the text",
    related: ["forms-controls", "js-misc"],
    studyTogether: {
      lessons: [
        { slug: "regexp-anchors", label: "Anchors" },
        { slug: "events-change-input", label: "Input events" },
      ],
      task: "Check a whole field as someone types. See what changes when you remove the end anchor.",
    },
  },
];

// The map starts with a row of three topics. The rest hang below them in three columns.
// A higher level is indented further.
export const topRow = ["getting-started", "first-steps", "code-quality"];
export const columns = [
  {
    name: "Objects",
    topics: [
      { slug: "object-basics", level: 0 },
      { slug: "object-properties", level: 1 },
      { slug: "prototypes", level: 1 },
      { slug: "classes", level: 2 },
      { slug: "data-types", level: 0 },
      { slug: "regular-expressions", level: 1 },
      { slug: "binary", level: 1 },
      { slug: "data-storage", level: 1 },
    ],
  },
  {
    name: "Functions",
    topics: [
      { slug: "advanced-functions", level: 0 },
      { slug: "modules", level: 1 },
      { slug: "js-misc", level: 1 },
      { slug: "error-handling", level: 1 },
      { slug: "async", level: 0 },
      { slug: "ui-misc", level: 1 },
      { slug: "generators-iterators", level: 1 },
      { slug: "network", level: 1 },
    ],
  },
  {
    name: "DOM",
    topics: [
      { slug: "document", level: 0 },
      { slug: "loading", level: 1 },
      { slug: "events", level: 0 },
      { slug: "event-details", level: 1 },
      { slug: "forms-controls", level: 1 },
      { slug: "frames-and-windows", level: 1 },
      { slug: "animation", level: 1 },
      { slug: "web-components", level: 1 },
    ],
  },
];
