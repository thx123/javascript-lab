export default {
  id: "abort-signals",
  javascript: "Abort signals",
  browser: "Cancel button",
  title: "How do you stop work that has started?",
  intro:
    "Clicking Cancel can’t stop a promise directly. It sends a request, and `getGreeting()` stops its own timer.\n\n* `AbortController` :: sends the request when you call its `abort()`\n* `signal` :: carries the request to `getGreeting()`, which was given this signal when it started",
  flow: ["Cancel click", "`controller.abort()`", "`signal`", "`getGreeting()` stops"],
  tip: "Click Greet, then Cancel within two seconds. Click Greet again and let it finish.",
  readTogether: [
    { slug: "fetch-abort", label: "Abort" },
    { slug: "promise-error-handling", label: "Promise errors" },
    { slug: "settimeout-setinterval", label: "Timers" },
  ],
  quiz: {
    question: "Why make a new controller for every click?",
    answer:
      "A signal can be aborted only once, and it stays aborted. If you reused it, Cancel would do nothing the next time, because the abort event doesn’t come twice. `fetch` accepts the same kind of signal, and refuses to start with an aborted one.",
  },
  trace: ["Listener ready", "New controller", "Waiting at await", "Done or cancelled"],
  helper: {
    summary: "How `getGreeting()` listens for the signal",
    note: "On abort, it stops the timer and rejects the promise. `signal.reason` is the `AbortError`. `fetch` does this part for you.",
  },
  note: "After a cancel, `await` throws an `AbortError`, and `catch` shows “Cancelled”. Any other error is a real failure, so it’s thrown again.",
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
