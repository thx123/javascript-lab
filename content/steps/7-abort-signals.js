export default {
  id: "abort-signals",
  javascript: "Abort signals",
  browser: "Cancel button",
  title: "How do you stop work that has started?",
  intro:
    "Clicking Cancel can’t stop a promise directly. Instead, the click calls <b>abort()</b> on an <b>AbortController</b>. We gave the controller’s <b>signal</b> to <b>getGreeting()</b> when it started, so it hears the request and stops its own timer.",
  flow: [
    "Cancel click",
    "<code>controller.abort()</code>",
    "<code>signal</code>",
    "<code>getGreeting()</code> stops",
  ],
  tip: "Click Greet, then Cancel within two seconds. Click Greet again and let it finish.",
  readTogether: [
    { slug: "fetch-abort", label: "Abort" },
    { slug: "promise-error-handling", label: "Promise errors" },
    { slug: "settimeout-setinterval", label: "Timers" },
  ],
  quiz: {
    question: "Why make a new controller for every click?",
    answer:
      "A signal can be aborted only once, and it stays aborted. Reusing it would mean the next greeting starts with a signal that has already been cancelled. fetch accepts the same kind of signal, so this pattern works for real requests too.",
  },
  trace: ["Listener ready", "New controller", "Waiting at await", "Done or cancelled"],
  helper: {
    summary: "How getGreeting() listens for the signal",
    note: "On abort, it stops the timer and rejects the promise. signal.reason is the AbortError. fetch does this part for you.",
  },
  note: "After a cancel, the promise rejects with an <code>AbortError</code>. <code>await</code> throws it, and <code>catch</code> shows “Cancelled”. Any other error is a real failure, so it’s thrown again.",
  foldSetup: true,
  hasCounter: true,
  hasCancel: true,
  run(trace) {
    const message = document.querySelector("#message");
    const button = document.querySelector("#go");
    const cancel = document.querySelector("#cancel");

    function getGreeting(signal) {
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve("Hello!"), 2000);
        signal.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(signal.reason);
        });
      });
    }

    let controller;

    async function start() {
      controller = new AbortController();
      button.disabled = true;
      cancel.disabled = false;
      message.textContent = "Waiting…";
      trace(2);
      try {
        message.textContent = await getGreeting(controller.signal);
      } catch (error) {
        if (error.name !== "AbortError") throw error;
        message.textContent = "Cancelled";
      } finally {
        button.disabled = false;
        cancel.disabled = true;
        trace(3);
      }
    }

    button.addEventListener("click", start);
    cancel.addEventListener("click", () => controller.abort());
  },
};
