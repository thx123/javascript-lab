export default {
  id: "async-await",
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
  typescript: {
    title: "Try this in TypeScript: what if you forget await?",
    intro:
      "TypeScript is JavaScript with types added. It looks for mistakes before your code runs. Your browser still runs the JavaScript above.",
    code: `function getGreeting() {
  return new Promise<string>(resolve => {
    setTimeout(() => resolve("Hello!"), 2000);
  });
}

async function start() {
  const text = await getGreeting();
  console.log(text.toUpperCase());
}

start();`,
    note: "<code>Promise&lt;string&gt;</code> means this promise will give you text.",
    question: "Predict first. If you delete <code>await</code>, will toUpperCase() still work?",
    mistake: {
      from: "await getGreeting()",
      to: "getGreeting()",
      error: "Property 'toUpperCase' does not exist on type 'Promise<string>'.",
    },
    answer:
      "No. Without await, text is the promise itself, and a promise has no toUpperCase(). JavaScript only fails when you run it. TypeScript tells you before that:",
    tryNext: "Put await back and press Run. After two seconds you’ll see HELLO! in the logs.",
    handbook: {
      path: "2/everyday-types.html#functions-which-return-promises",
      label: "Functions that return promises",
    },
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
