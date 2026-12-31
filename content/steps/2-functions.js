export default {
  id: "functions",
  javascript: "Functions",
  browser: "Click events",
  title: "Who calls the function?",
  intro:
    "A <b>function</b> is code you can run by name. A <b>click event</b> is the browser’s signal that a button was clicked. Give the browser a function to call when it gets that signal. That function is a <b>callback</b>.",
  tip: "Click Greet. The browser calls greet, which changes the same paragraph as before.",
  readTogether: [
    { slug: "function-basics", label: "Functions" },
    { slug: "introduction-browser-events", label: "Browser events" },
    { slug: "callbacks", label: "Callbacks" },
  ],
  quiz: {
    question: "Why pass greet without parentheses?",
    answer:
      "greet passes the function itself, so the browser can call it later. Writing greet() would run it during setup and pass its return value, which here is undefined.",
  },
  trace: ["Listener ready", "Click", "Call greet()", "Hello! appears"],
  note: "<code>addEventListener</code> connects two things, the event to watch for and the function to call.",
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
