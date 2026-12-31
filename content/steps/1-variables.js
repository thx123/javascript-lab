export default {
  id: "variables",
  javascript: "Variables",
  browser: "Document",
  title: "How does JavaScript change a page?",
  intro:
    "The browser turns HTML into a tree of objects called the <b>DOM</b>. The <b>document</b> object lets you find things in that tree. Here, the variable <b>message</b> points to a paragraph on the page.",
  tip: "Run the two lines. The first finds the paragraph by its ID. The second changes its text.",
  readTogether: [
    { slug: "variables", label: "Variables" },
    { slug: "dom-nodes", label: "DOM tree" },
    { slug: "searching-elements-dom", label: "Finding elements" },
  ],
  quiz: {
    question: "Why does the page change if we never edit the HTML file?",
    answer:
      "The variable points to the live paragraph in the browser. Setting its textContent changes that object. Reloading the original page would bring back “Ready”.",
  },
  trace: ["HTML loaded", "Find #message", "Set textContent", "Hello! appears"],
  note: '<code>#message</code> means “find the element with <code>id="message"</code>”. Its <code>textContent</code> starts as “Ready”.',
  runButton: true,
  run(trace) {
    const message = document.querySelector("#message");
    trace(1);
    message.textContent = "Hello!";
    trace(2);
    trace(3);
  },
};
