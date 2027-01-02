export default {
  id: "functions",
  javascript: "Functions",
  browser: "Click events",
  title: "Who calls the function?",
  intro:
    "You write the function, and the browser calls it.\n\n* **Function** :: code you can run by name\n* **Click event** :: the browser’s signal that a button was clicked\n* **Callback** :: a function you give the browser to call when it gets that signal",
  tip: "Click Greet. The browser calls `greet`, which changes the same paragraph as before.",
  readTogether: [
    { slug: "function-basics", label: "Functions" },
    { slug: "introduction-browser-events", label: "Browser events" },
    { slug: "callbacks", label: "Callbacks" },
  ],
  quiz: {
    question: "Why pass `greet` without parentheses?",
    answer:
      "Parentheses call a function right away.\n\n* `greet` :: passes the function itself, so the browser can call it later\n* `greet()` :: runs it during setup and passes its return value, here `undefined`",
  },
  trace: ["Listener ready", "Click", "Call greet()", "Hello! appears"],
  note: "`addEventListener` connects two things: the event to watch for and the function to call.",
  run(trace) {
    const message = document.querySelector("#message");
    const button = document.querySelector("#go");

    function greet() {
      trace(2);
      message.textContent = "Hello!";
      trace(3);
    }

    button.addEventListener("click", greet);
  },
};
