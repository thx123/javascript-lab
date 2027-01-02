export default {
  id: "promises",
  javascript: "Promises",
  browser: "Event loop",
  title: "How does the result get back to the page?",
  intro:
    "A **promise** represents a future result. Here a timer supplies “Hello!” after two seconds.\n\n* `.then(show)` :: registers a callback to receive the result\n* **Event loop** :: runs that callback after the timer code finishes, before the next task",
  tip: "Click Greet, then the counter. A pending promise doesn’t block the page. When it resolves, `show` puts the text there.",
  readTogether: [
    { slug: "promise-basics", label: "Promises" },
    { slug: "microtask-queue", label: "Microtasks" },
    { slug: "event-loop", label: "Event loop" },
  ],
  quiz: {
    question: "If the promise already had a value, would `show` run immediately?",
    answer:
      "No, it would still wait until the current code finishes. Promise callbacks join a queue of small jobs called **microtasks**. The event loop empties that queue before it starts the next task.",
  },
  trace: ["Listener ready", "Click → start()", "Promise pending", ".then → show()"],
  helper: {
    summary: "How `getGreeting()` makes the promise",
    note: "`resolve` gives the promise a result. The arrow creates a function that the timer runs after two seconds.",
  },
  foldSetup: true,
  hasCounter: true,
  run(trace) {
    const message = document.querySelector("#message");
    const button = document.querySelector("#go");

    function getGreeting() {
      return new Promise(resolve => {
        setTimeout(() => resolve("Hello!"), 2000);
      });
    }

    function show(text) {
      message.textContent = text;
      trace(3);
    }

    function start() {
      message.textContent = "Waiting…";
      getGreeting().then(show);
      trace(2);
    }

    button.addEventListener("click", start);
  },
};
