export default {
  id: "errors",
  javascript: "Errors",
  browser: "Recovery",
  title: "What happens when the result never arrives?",
  intro:
    "A promise can also fail, or **reject**.\n\n* `await` :: turns a rejection into a thrown error\n* `catch` :: shows the problem on the page\n* `finally` :: runs either way, so Greet always works again",
  tip: "Click Greet twice. This example fails on the first try and works on the second.",
  readTogether: [
    { slug: "try-catch", label: "try…catch" },
    { slug: "promise-error-handling", label: "Promise errors" },
    { slug: "async-await", label: "Async/await" },
  ],
  quiz: {
    question: "Why enable the button in `finally` instead of right after `await`?",
    answer:
      "When the promise rejects, the function jumps from `await` straight to `catch`.\n\n* After `await` :: the line would be skipped, and Greet would stay disabled\n* In `finally` :: the line runs after success and after failure",
  },
  trace: ["Listener ready", "Disable Greet", "Waiting at await", "finally → enable"],
  helper: {
    summary: "How `getGreeting()` fails every other time",
    note: "`reject` makes the promise fail with an error. Here we choose when that happens. With a real server, a lost connection would do it.",
  },
  foldSetup: true,
  hasCounter: true,
  run(trace) {
    const message = document.querySelector("#message");
    const button = document.querySelector("#go");

    let attempts = 0;
    function getGreeting() {
      attempts++;
      const fails = attempts % 2 === 1;
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (fails) reject(new Error("Offline. Try again."));
          else resolve("Hello!");
        }, 2000);
      });
    }

    async function start() {
      button.disabled = true;
      message.textContent = "Waiting…";
      trace(2);
      try {
        message.textContent = await getGreeting();
      } catch (error) {
        message.textContent = error.message;
      } finally {
        button.disabled = false;
        trace(3);
      }
    }

    button.addEventListener("click", start);
  },
};
