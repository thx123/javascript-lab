export default {
  javascript: "Async / await",
  browser: "Button state",
  title: "What exactly does await pause?",
  intro:
    "Use the same promise with <b>await</b>. It suspends this <b>async</b> function until the result is ready. We disable Greet while it waits and enable it again when the greeting arrives. The rest of the page stays responsive.",
  tip: "Click Greet, then the counter. await pauses only start(), so the counter still works. Greet is off because the code disabled it.",
  readTogether: [
    { slug: "async-await", label: "Async/await" },
    { slug: "dom-attributes-and-properties", label: "DOM properties" },
    { slug: "fetch", label: "Explore fetch" },
  ],
  quiz: {
    question: "What would change if the result came from a server?",
    answer:
      "You could replace getGreeting() with a function that fetches the text. A real request can fail. Handle the error with try…catch and enable the button in finally so it always works again.",
  },
  trace: ["Listener ready", "Disable Greet", "Waiting at await", "Update & enable"],
  helper: {
    summary: "How getGreeting() makes the promise",
    note: "resolve gives the promise a result. The arrow creates a function that the timer runs after two seconds.",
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

    async function start() {
      button.disabled = true;
      message.textContent = "Waiting…";
      trace(2);
      const text = await getGreeting();
      message.textContent = text;
      button.disabled = false;
      trace(3);
    }

    button.addEventListener("click", start);
  },
};
