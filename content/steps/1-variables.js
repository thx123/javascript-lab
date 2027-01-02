export default {
  id: "variables",
  javascript: "Variables",
  browser: "Document",
  title: "How does JavaScript change a page?",
  intro:
    "JavaScript can change a page after it loads.\n\n* **DOM** :: the tree of objects that the browser makes from your HTML\n* `document` :: finds things in that tree\n* `message` :: a variable that points to what was found, here a paragraph",
  tip: "Run the two lines. The first finds the paragraph by its ID. The second changes its text.",
  readTogether: [
    { slug: "variables", label: "Variables" },
    { slug: "dom-nodes", label: "DOM tree" },
    { slug: "searching-elements-dom", label: "Finding elements" },
  ],
  quiz: {
    question: "Why does the page change if we never edit the HTML file?",
    answer:
      "`message` points to the live paragraph in the browser. Setting its `textContent` changes that object, not the file. Reload the page and “Ready” is back.",
  },
  trace: ["HTML loaded", "Find #message", "Set textContent", "Hello! appears"],
  note: '`#message` means “find the element with `id="message"`”. Its `textContent` starts as “Ready”.',
  runButton: true,
  run(trace) {
    const message = document.querySelector("#message");
    trace(1);
    message.textContent = "Hello!";
    trace(2);
    trace(3);
  },
};
