export default {
  id: "callbacks",
  javascript: "Callbacks",
  browser: "Timers",
  title: "What runs now, and what runs later?",
  intro:
    "There are two callbacks now.\n\n* **Now** :: a click runs `start`, which changes the paragraph and sets a timer\n* **Meanwhile** :: the browser can handle other clicks\n* **Later** :: after [[at least two seconds | If the browser is busy when the time is up, `greet` waits for its turn.]], the browser calls `greet`",
  tip: "Click Greet, then the counter while the message says “Waiting…”. It still counts, because the browser is free until the timer ends.",
  readTogether: [
    { slug: "callbacks", label: "Callbacks" },
    { slug: "settimeout-setinterval", label: "Timers" },
    { slug: "event-loop", label: "Event loop" },
  ],
  quiz: {
    question: "Does `setTimeout` pause the whole page?",
    answer:
      "No. It schedules `greet` and returns. The click handler finishes, so the browser can show “Waiting…” and handle the counter before `greet` runs.",
  },
  trace: ["Listener ready", "Click → start()", "Timer pending", "Timer → greet()"],
  foldSetup: true,
  hasCounter: true,
  run(trace) {
    const message = document.querySelector("#message");
    const button = document.querySelector("#go");

    function greet() {
      message.textContent = "Hello!";
      trace(3);
    }

    function start() {
      message.textContent = "Waiting…";
      setTimeout(greet, 2000);
      trace(2);
    }

    button.addEventListener("click", start);
  },
};
