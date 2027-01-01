export default {
  id: "async-generators",
  javascript: "Async generators",
  browser: "Streaming text",
  title: "How can a result arrive piece by piece?",
  intro:
    "A promise delivers one result. An <b>async generator</b> can deliver many, with a wait before each one. <b>yield</b> hands over a word, and <b>for await</b> adds it to the page as it arrives. AI chat apps show their replies in much the same way.",
  tip: "Click Greet and watch the words arrive. Try again and cancel halfway: the words you already have stay.",
  readTogether: [
    { slug: "async-iterators-generators", label: "Async generators" },
    { slug: "generators", label: "Generators" },
    { slug: "fetch-progress", label: "Reading a stream" },
  ],
  quiz: {
    question: "Does the generator prepare every word before the loop starts?",
    answer:
      "No. It runs until yield, hands over one word and pauses. The loop asks for the next word after it has added this one to the page. If the loop stops asking, the generator does no more work.",
  },
  trace: ["Listener ready", "Start the loop", "Words arriving", "Done or cancelled"],
  helper: {
    summary: "How wait() pauses and listens for the signal",
    note: "This is the cancellable timer from the last step, with the greeting taken out.",
  },
  foldSetup: true,
  hasCounter: true,
  hasCancel: true,
  run(trace) {
    const message = document.querySelector("#message");
    const button = document.querySelector("#go");
    const cancel = document.querySelector("#cancel");

    function wait(ms, signal) {
      return new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, ms);
        signal.addEventListener("abort", () => {
          clearTimeout(timer);
          reject(signal.reason);
        });
      });
    }

    async function* getGreeting(signal) {
      const words = ["Hello! ", "Nice ", "to ", "meet ", "you."];
      for (const word of words) {
        await wait(600, signal);
        yield word;
      }
    }

    let controller;

    async function start() {
      controller = new AbortController();
      button.disabled = true;
      cancel.disabled = false;
      message.textContent = "";
      try {
        for await (const word of getGreeting(controller.signal)) {
          message.textContent += word;
          trace(2);
        }
      } catch (error) {
        if (error.name !== "AbortError") throw error;
        message.textContent += "(cancelled)";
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
